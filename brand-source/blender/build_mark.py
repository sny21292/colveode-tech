"""
Builds the site's 3D forms from the Cloveode logo: the whole mark, and each of its three shapes on its own.

  blender --background --python brand-source/blender/build_mark.py -- [--no-render | --draft] [name ...]

Outputs public/3d/<name>.glb and public/3d/<name>.png (posters, converted to webp by scripts/posters.mjs).
Blender is Z-up; the camera looks along +Y, so an object's front faces -Y.
"""
import bpy, math, os, sys
import numpy as np
from mathutils import Matrix, Vector

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
ARGS = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
RENDER = "--no-render" not in ARGS
DRAFT = "--draft" in ARGS  # quick low-sample posters for review
ONLY = [a for a in ARGS if not a.startswith("--")]
OUT = os.path.join(ROOT, "public", "3d")
FPS, LOOP = 30, 240  # every loop is 8 seconds
os.makedirs(OUT, exist_ok=True)

# ---------- scene ----------
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.render.fps = FPS
scene.frame_start, scene.frame_end = 0, LOOP


def lin(h):
    c = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    return tuple(x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4 for x in c) + (1,)


chrome = bpy.data.materials.new("chrome")
chrome.use_nodes = True
_b = chrome.node_tree.nodes["Principled BSDF"]
_b.inputs["Base Color"].default_value = lin("#c9c9cf")
_b.inputs["Metallic"].default_value = 1
_b.inputs["Roughness"].default_value = .09

current = None  # collection objects are linked to


def link(o):
    current.objects.link(o)
    if not o.data.materials:
        o.data.materials.append(chrome)
    return o


def bake(o):
    """Apply every modifier so what is exported is what is seen."""
    bpy.context.view_layer.update()
    me = bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get()))
    o.modifiers.clear()
    o.data = me
    for p in me.polygons:
        p.use_smooth = True


def key(o, path, frames, ease="SINE", idx=-1):
    """frames: [(frame, value)]. SINE in-out by default, so loops settle rather than snap."""
    for f, v in frames:
        setattr(o, path, v) if idx < 0 else getattr(o, path).__setitem__(idx, v)
        o.keyframe_insert(path, index=idx, frame=f)
    act = o.animation_data.action
    for fc in act.layers[0].strips[0].channelbag(o.animation_data.action_slot).fcurves:
        if fc.data_path == path:
            for k in fc.keyframe_points:
                k.interpolation = ease
                k.easing = "EASE_IN_OUT"


# ---------- objects ----------
def sculpt():
    """The Cloveode logo, inflated: solving a Poisson equation inside the outline turns its circles into spheres."""
    import openvdb
    img = bpy.data.images.load(os.path.join(ROOT, "brand-source", "logo.png"))
    W, H = img.size
    img.scale(W // 12, H // 12)
    w, h = img.size
    a = np.array(img.pixels[:], dtype=np.float32).reshape(h, w, 4)[..., 3]
    pad = 10
    a = np.pad(a, pad)
    mask = a > .5
    # label the three separate shapes by flood fill
    lab = np.zeros(mask.shape, int)
    n = 0
    for sy, sx in zip(*np.nonzero(mask)):
        if lab[sy, sx]:
            continue
        n += 1
        st = [(sy, sx)]
        lab[sy, sx] = n
        while st:
            y, x = st.pop()
            for q in ((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)):
                if mask[q] and not lab[q]:
                    lab[q] = n
                    st.append(q)
    S = 4.6 / w  # world units per pixel
    out = []
    for i in range(1, n + 1):
        sel = lab == i
        if sel.sum() < 350:
            continue
        u = np.zeros(sel.shape)
        lap = lambda f: (np.roll(f, 1, 0) + np.roll(f, -1, 0) + np.roll(f, 1, 1) + np.roll(f, -1, 1))
        # red/black SOR, on the shape's own pixels only
        yy, xx = np.nonzero(sel)
        idx, wd = yy * sel.shape[1] + xx, sel.shape[1]
        sets = [idx[(yy + xx) % 2 == k] for k in (0, 1)]
        f1 = u.ravel()
        for _ in range(700):
            for m in sets:
                f1[m] += 1.95 * ((f1[m + 1] + f1[m - 1] + f1[m + wd] + f1[m - wd] + 4.0) / 4 - f1[m])
        # carry the field below zero just outside, so the zero level sits on the outline
        ext = u.copy()
        d = np.where(sel, 0, 1e6)
        for _ in range(6):
            nb = np.minimum.reduce([np.roll(d, 1, 0), np.roll(d, -1, 0), np.roll(d, 1, 1), np.roll(d, -1, 1)]) + 1
            d = np.minimum(d, nb)
        edge = 14.0
        ext[~sel] = -edge * np.minimum(d[~sel], 7)
        # soften the pixel staircase
        for _ in range(3):
            ext = ext * .5 + lap(ext) * .125
        R = int(np.sqrt(u.max())) + 4
        z = np.arange(-R, R + 1, 1.0)
        vol = ext.T[:, ::1, None] - (z ** 2)[None, None, :]
        g = openvdb.FloatGrid()
        g.background = 100.0
        g.copyFromArray(np.clip(-vol, -400, 100).astype(np.float32, order="C"))  # openvdb assumes C order
        pts, tris, quads = g.convertToPolygons(isovalue=0.0, adaptivity=0.0)
        P = np.array(pts)
        P = np.stack([(P[:, 0] - pad - w / 2) * S, (P[:, 2] - R) * S, (P[:, 1] - pad - h / 2) * S], 1)
        me = bpy.data.meshes.new(f"mark{i}")
        me.from_pydata(P.tolist(), [], [list(q)[::-1] for q in quads] + [list(t)[::-1] for t in tris])
        me.update()
        o = link(bpy.data.objects.new(f"mark{i}", me))
        # chrome shows every ripple, so smooth hard before thinning the mesh
        sm = o.modifiers.new("s", "LAPLACIANSMOOTH")
        sm.lambda_factor, sm.iterations, sm.use_volume_preserve = 3, 6, True
        s1 = o.modifiers.new("s1", "SMOOTH")
        s1.factor, s1.iterations = .5, 40
        dc = o.modifiers.new("d", "DECIMATE")
        dc.ratio = min(1, 15000 / len(o.data.polygons) / 2)
        s2 = o.modifiers.new("s2", "SMOOTH")
        s2.factor, s2.iterations = .5, 6
        bake(o)
        xs = np.array([v.co.x for v in o.data.vertices])
        lo, hi = xs.min(), xs.max()
        # origin to the shape's own centre, so pieces turn about themselves
        ctr = Vector((float(lo + hi) / 2, 0, float(np.mean([min(v.co.z for v in o.data.vertices), max(v.co.z for v in o.data.vertices)]))))
        o.data.transform(Matrix.Translation(-ctr))
        o.location = ctr
        out.append(o)
    out.sort(key=lambda o: o.location.x)
    return out


_cache = []


def shapes():
    """The three shapes, sculpted once and copied into each collection that uses them."""
    if not _cache:
        _cache.extend((o.data, o.location.copy()) for o in sculpt())
        for o in list(current.objects):
            bpy.data.objects.remove(o)
    out = []
    for me, at in _cache:
        o = link(bpy.data.objects.new(me.name, me.copy()))
        o.location = at
        out.append(o)
    return out


def mark():
    """All three shapes, breathing apart and settling back, slightly out of step."""
    drift = [((-.10, -.12, -.05), (0, .22, .10)), ((.02, -.22, .12), (.12, -.10, 0)), ((.05, .12, -.08), (-.08, .06, .05))]
    for o, (d, r) in zip(shapes(), drift):
        at = tuple(o.location)
        key(o, "location", [(0, at), (LOOP // 2, tuple(a + b for a, b in zip(at, d))), (LOOP, at)])
        key(o, "rotation_euler", [(0, (0, 0, 0)), (LOOP // 2, r), (LOOP, (0, 0, 0))])


def solo(i, turn):
    """One shape on its own, scaled to fill the frame and turning slowly."""
    def build():
        all_ = shapes()
        o = all_[i]
        for x in all_:
            if x is not o:
                bpy.data.objects.remove(x)
        k = 3.7 / max(o.dimensions)
        o.data.transform(Matrix.Scale(k, 4))
        o.location = (0, 0, 0)
        key(o, "rotation_euler", [(0, turn), (LOOP // 2, tuple(a + b for a, b in zip(turn, (.22, .5, .35)))), (LOOP, turn)])
        key(o, "location", [(0, (0, 0, -.08)), (LOOP // 2, (0, 0, .1)), (LOOP, (0, 0, -.08))])
    return build


BUILD = {"mark": mark, "shape-1": solo(0, (.2, .4, -.3)), "shape-2": solo(1, (.1, -.2, .3)), "shape-3": solo(2, (-.1, .3, -.2))}

# ---------- camera and light, mirrored in src/components/Shared/Model/stage.ts ----------
cam = bpy.data.objects.new("cam", bpy.data.cameras.new("cam"))
scene.collection.objects.link(cam)
cam.data.sensor_fit = "VERTICAL"
cam.data.angle = math.radians(26)
cam.location = (0, -11, 1.1)
cam.rotation_euler = (Vector((0, 0, 0)) - cam.location).to_track_quat("-Z", "Y").to_euler()
scene.camera = cam


def studio():
    """The room the chrome reflects: soft white from the upper left, brand pink from the right, orange from below.

    Written to public/3d/studio.png so the website lights the live model with the same picture.
    """
    W, H = 2048, 1024
    u, v = np.meshgrid((np.arange(W) + .5) / W, (np.arange(H) + .5) / H)
    phi, th = (u - .5) * 2 * np.pi, (v - .5) * np.pi  # three.js layout: +Y up, camera on +Z
    d = np.stack([np.cos(th) * np.cos(phi), np.sin(th), np.cos(th) * np.sin(phi)], -1)

    def glow(at, spread, color, power, up=1.):
        """A soft lamp; `up` stretches it vertically."""
        a = np.array(at, float) / np.linalg.norm(at)
        q = d - a
        q = q * np.array([1, 1 / up, 1])
        return np.exp(-(q ** 2).sum(-1) / spread ** 2)[..., None] * np.array(lin(color)[:3]) * power

    sky = np.clip(d[..., 1:2], 0, 1) ** 2
    img = np.array(lin("#0e0e10")[:3]) + sky * np.array(lin("#8f97a6")[:3]) * .45
    img = img + glow((-.62, .62, .5), .27, "#ffffff", 1.6) + glow((-1, -.1, -.05), .2, "#c3cfff", .6, 2.6)
    img = img + glow((1, .1, .2), .22, "#ff2a68", 1.25, 2.6) + glow((.45, -.85, .1), .34, "#ff7438", .9)
    img = img + glow((.2, .5, -1), .42, "#ffffff", 1.4) + glow((.15, .85, .75), .1, "#ffffff", 1.2, .5)
    img = img + glow((-.1, -.95, .6), .3, "#aab4d6", .16)
    img = np.clip(img / 1.6, 0, 1)  # exposure 1.6 is put back when it is used
    srgb = np.where(img <= .0031308, img * 12.92, 1.055 * img ** (1 / 2.4) - .055)
    out = bpy.data.images.new("studio", W, H)
    out.pixels.foreach_set(np.concatenate([srgb, np.ones((H, W, 1))], -1).astype(np.float32).ravel())
    out.filepath_raw, out.file_format = os.path.join(OUT, "studio.png"), "PNG"
    out.save()
    return out


world = bpy.data.worlds.new("w")
scene.world = world
world.use_nodes = True
_w = world.node_tree
_t = _w.nodes.new("ShaderNodeTexEnvironment")
_t.image = studio()
_w.links.new(_t.outputs["Color"], _w.nodes["Background"].inputs[0])
_w.nodes["Background"].inputs[1].default_value = 1.6

r = scene.render
r.engine = "CYCLES"
pr = bpy.context.preferences.addons["cycles"].preferences
pr.compute_device_type = "METAL"
pr.get_devices()
for d in pr.devices:
    d.use = d.type == "METAL"
scene.cycles.device = "GPU"
scene.cycles.samples = 24 if DRAFT else 128
scene.cycles.use_denoising = True
r.film_transparent = True
r.resolution_x = r.resolution_y = 500 if DRAFT else 1200
r.image_settings.file_format = "PNG"
r.image_settings.color_mode = "RGBA"
scene.view_settings.view_transform = "Khronos PBR Neutral"

report = {}
cols = {}
for name, fn in BUILD.items():
    if ONLY and name not in ONLY:
        continue
    current = bpy.data.collections.new(name)
    scene.collection.children.link(current)
    scene.frame_set(0)
    fn()
    cols[name] = current

for name, c in cols.items():
    for other in cols.values():
        other.hide_render = other.hide_viewport = other is not c
    bpy.context.view_layer.update()
    path = os.path.join(OUT, name + ".glb")
    bpy.ops.object.select_all(action="DESELECT")
    for o in c.objects:
        o.select_set(True)
    bpy.ops.export_scene.gltf(
        filepath=path, export_format="GLB", use_selection=True, export_yup=True, export_apply=False,
        export_animations=True, export_animation_mode="SCENE", export_frame_range=True, export_force_sampling=True,
        export_optimize_animation_size=True, export_texcoords=False, export_tangents=False,
        export_vertex_color="NONE",
    )
    report[name] = {"kb": os.path.getsize(path) // 1024, "tris": sum(len(p.vertices) - 2 for o in c.objects if o.type == "MESH" for p in o.data.polygons)}
    if RENDER:
        scene.frame_set(0)
        r.filepath = os.path.join(OUT, name + ".png")
        bpy.ops.render.render(write_still=True)

print("REPORT", report)
