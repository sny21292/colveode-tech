"""
Renders a laptop on a white studio floor, with a few objects from a client's trade beside
it, for the home page's Selected work section. The screen is left dark: the page lays the
client's site over it (see SCREEN in Marketing/Home/work-reel.tsx), so it can move.

  blender --background --python brand-source/blender/build_laptop.py -- [--draft] [slug ...]

Outputs public/work/laptop/<slug>.png for every slug in PROPS (or only those named);
convert with `node scripts/posters.mjs public/work/laptop/`. Also prints the screen's four
corners as fractions of the picture: paste them into SCREEN if the camera or laptop changes.
"""
import bpy, math, os, sys
from mathutils import Vector

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
ARGS = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
DRAFT = "--draft" in ARGS
ONLY = [a for a in ARGS if not a.startswith("--")]
OUT = os.path.join(ROOT, "public", "work", "laptop")
os.makedirs(OUT, exist_ok=True)

W, D, T = 3.2, 2.2, 0.11          # base: width, depth, thickness
LID_T, BEZEL = 0.05, 0.07         # lid thickness, bezel around the screen
SCREEN_W = W - 2 * BEZEL
SCREEN_H = SCREEN_W / 1.6         # 16:10
LID_H = SCREEN_H + 2 * BEZEL
OPEN = math.radians(104)          # lid angle from the base

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene


def lin(h):
    c = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    return tuple(x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4 for x in c) + (1,)


def material(name, colour, metallic=0.0, rough=0.5):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = lin(colour)
    b.inputs["Metallic"].default_value = metallic
    b.inputs["Roughness"].default_value = rough
    return m


alu = material("aluminium", "#c4c5c9", 1, .34)
dark = material("bezel", "#0b0b0c", 0, .18)
key = material("key", "#161618", 0, .55)
pad = material("trackpad", "#b4b5b9", 1, .28)

# the screen is dark glass; the site is laid over it in the browser
screen_mat = bpy.data.materials.new("screen")
screen_mat.use_nodes = True
nt = screen_mat.node_tree
nt.nodes.clear()
out = nt.nodes.new("ShaderNodeOutputMaterial")
emit = nt.nodes.new("ShaderNodeEmission")
emit.inputs["Color"].default_value = lin("#0b0b0c")
nt.links.new(emit.outputs["Emission"], out.inputs["Surface"])


def box(name, size, loc, mat, bevel=0.0, parent=None):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc)
    o = bpy.context.object
    o.name = name
    o.scale = size
    bpy.ops.object.transform_apply(scale=True)
    if bevel:
        mod = o.modifiers.new("bevel", "BEVEL")
        mod.width, mod.segments = bevel, 8
        bpy.ops.object.shade_smooth()
    o.data.materials.append(mat)
    if parent:
        o.parent = parent
    return o


# ---------- base ----------
base = box("base", (W, D, T), (0, 0, T / 2), alu, bevel=0.045)
box("keyboard-well", (W - 0.5, 1.02, 0.006), (0, 0.38, T + 0.001), key)
COLS, ROWS = 14, 5
kw, kd = (W - 0.56) / COLS, 0.98 / ROWS
for r in range(ROWS):
    for c in range(COLS):
        box(f"key-{r}-{c}", (kw - 0.03, kd - 0.03, 0.02),
            (-(W - 0.56) / 2 + kw * (c + .5), 0.38 + 0.49 - kd * (r + .5), T + 0.012), key, bevel=0.006)
box("trackpad", (1.15, 0.72, 0.004), (0, -0.62, T + 0.001), pad)

# ---------- lid, hinged along the back edge ----------
hinge = bpy.data.objects.new("hinge", None)
scene.collection.objects.link(hinge)
hinge.location = (0, D / 2 - 0.02, T)
# built lying flat and pointing back (+Y), then swung up
lid = box("lid", (W, LID_H, LID_T), (0, LID_H / 2, LID_T / 2), alu, bevel=0.022, parent=hinge)
box("glass", (W - 0.02, LID_H - 0.02, 0.004), (0, LID_H / 2, LID_T + 0.001), dark, parent=hinge)

bpy.ops.mesh.primitive_plane_add(size=1, location=(0, LID_H / 2, LID_T + 0.0045))
screen = bpy.context.object
screen.name = "screen"
screen.scale = (SCREEN_W, SCREEN_H, 1)
bpy.ops.object.transform_apply(scale=True)
screen.data.materials.append(screen_mat)
screen.parent = hinge
hinge.rotation_euler = (math.pi - OPEN, 0, 0)  # pi would be shut, face down on the keys


# ---------- props: a few things from each client's trade, set beside the laptop ----------
gold = material("gold", "#d9a441", 1, .18)
red = material("red", "#b3121f", 0, .35)
black = material("black", "#101012", 0, .4)
rubber = material("rubber", "#0c0c0d", 0, .85)
steel = material("steel", "#9a9ca1", 1, .3)
stone = material("stone", "#8b8378", 0, .95)
bottle_glass = material("bottle", "#12301c", 0, .08)
grape = material("grape", "#5b2a6b", 0, .3)
paper = material("paper", "#f1efe9", 0, .8)
blue = material("blue", "#2f5fb0", 0, .45)
gem = bpy.data.materials.new("gem")
gem.use_nodes = True
_g = gem.node_tree.nodes["Principled BSDF"]
_g.inputs["Base Color"].default_value = lin("#e9f3ff")
_g.inputs["Roughness"].default_value = 0.0
_g.inputs["IOR"].default_value = 2.4
_g.inputs["Transmission Weight"].default_value = 1.0


def done(o, mat, smooth=True):
    o.data.materials.append(mat)
    if smooth:
        bpy.ops.object.shade_smooth()
    o["prop"] = True
    return o


def cyl(r, h, loc, mat, rot=(0, 0, 0), verts=64):
    bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=h, location=loc, rotation=rot, vertices=verts)
    o = done(bpy.context.object, mat)
    m = o.modifiers.new("bevel", "BEVEL")
    m.width, m.segments, m.limit_method = min(r, h) * .12, 4, "ANGLE"
    return o


def ball(r, loc, mat, scale=(1, 1, 1)):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r, location=loc, segments=48, ring_count=24)
    o = done(bpy.context.object, mat)
    o.scale = scale
    return o


def ring(R, r, loc, mat, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_torus_add(major_radius=R, minor_radius=r, location=loc, rotation=rot, major_segments=96, minor_segments=24)
    return done(bpy.context.object, mat)


def cube(size, loc, mat, bevel=0.02, rot=(0, 0, 0)):
    o = box("prop", size, loc, mat, bevel=bevel)
    o.rotation_euler = rot
    o["prop"] = True
    return o


def rock(r, loc, seed):
    bpy.ops.mesh.primitive_ico_sphere_add(radius=r, location=loc, subdivisions=3)
    o = done(bpy.context.object, stone, smooth=False)
    t = bpy.data.textures.new(f"rock{seed}", "VORONOI")
    t.noise_scale = r * 1.4
    d = o.modifiers.new("displace", "DISPLACE")
    d.texture, d.strength = t, r * .7
    o.scale = (1.2, 1, .75)
    o.rotation_euler = (0, 0, seed)
    return o


def jewellery():
    cube((.8, .8, .34), (-2.35, -.55, .17), red, bevel=.05, rot=(0, 0, .3))
    ring(.2, .035, (-2.35, -.55, .52), gold, rot=(math.radians(78), 0, .3))
    bpy.ops.mesh.primitive_cone_add(vertices=8, radius1=.11, radius2=0, depth=.13, location=(-2.35, -.55, .775), rotation=(math.pi, 0, .3))
    done(bpy.context.object, gem, smooth=False)
    ring(.26, .04, (2.35, -.7, .045), gold)
    ring(.2, .032, (2.55, -.45, .035), gold)


def fitness():
    cyl(.3, 1.0, (-2.4, .3, .5), black)
    cyl(.31, .22, (-2.4, .3, 1.1), red)
    cyl(.1, .12, (-2.4, .3, 1.27), red)
    for x in (-.42, .42):
        cyl(.3, .22, (2.5 + x, -.6, .3), black, rot=(0, math.pi / 2, 0), verts=6)
    cyl(.07, .9, (2.5, -.6, .3), steel, rot=(0, math.pi / 2, 0))


def offroad():
    ring(.48, .24, (-2.5, .2, .72), rubber, rot=(math.pi / 2, 0, .5))
    cyl(.3, .2, (-2.5, .2, .72), steel, rot=(math.pi / 2, 0, .5))
    rock(.32, (2.4, -.7, .2), 1)
    rock(.2, (2.85, -.3, .12), 2)
    rock(.16, (-1.95, -1.25, .1), 3)


def wine():
    cyl(.2, 1.15, (-2.4, .25, .575), bottle_glass)
    cyl(.075, .55, (-2.4, .25, 1.42), bottle_glass)
    cyl(.082, .16, (-2.4, .25, 1.66), red)
    cube((.42, .02, .5), (-2.4, .045, .6), paper, bevel=0)
    for i in range(14):
        a, layer = i * 2.4, i // 5
        ball(.085, (2.45 + math.cos(a) * (.2 - layer * .05), -.6 + math.sin(a) * (.2 - layer * .05), .085 + layer * .13), grape)


def calculator():
    cube((.85, 1.2, .09), (-2.4, -.4, .045), blue, bevel=.04, rot=(0, 0, .25))
    cube((.66, .26, .02), (-2.49, -.02, .1), black, bevel=.01, rot=(0, 0, .25))
    for r_ in range(4):
        for c in range(3):
            x, y = -.2 + c * .2, -.42 + r_ * .2
            cube((.15, .15, .04), (-2.4 + x * math.cos(.25) - (y - .22) * math.sin(.25), -.4 + x * math.sin(.25) + (y - .22) * math.cos(.25), .1), paper, bevel=.02, rot=(0, 0, .25))
    cube((1.0, .72, .07), (2.45, -.6, .035), paper, bevel=.01, rot=(0, 0, -.2))
    cyl(.035, .95, (2.4, -.2, .11), red, rot=(0, math.pi / 2, .5), verts=12)


PROPS = {
    "davidas-jewelry-replatform": jewellery,
    "vshred-shopify-upsells": fitness,
    "turnoffroad-ai-automation": offroad,
    "taste-marketplace": wine,
    "aged-care-cost-calculator": calculator,
}


def clear_props():
    for o in [o for o in bpy.data.objects if o.get("prop")]:
        bpy.data.objects.remove(o, do_unlink=True)

# ---------- a white studio floor that runs past the horizon, so the picture has no edge ----------
bpy.ops.mesh.primitive_plane_add(size=600, location=(0, 0, 0))
ground = bpy.context.object
floor = bpy.data.materials.new("floor")
floor.use_nodes = True
fn = floor.node_tree
fn.nodes.clear()
f_out = fn.nodes.new("ShaderNodeOutputMaterial")
f_add = fn.nodes.new("ShaderNodeAddShader")
f_diff = fn.nodes.new("ShaderNodeBsdfDiffuse")
f_glow = fn.nodes.new("ShaderNodeEmission")
f_diff.inputs["Color"].default_value = (1, 1, 1, 1)
# a little light of its own lifts the unshaded floor to pure white even far from the lamps; shadows still show
f_glow.inputs["Strength"].default_value = 0.45
fn.links.new(f_diff.outputs["BSDF"], f_add.inputs[0])
fn.links.new(f_glow.outputs["Emission"], f_add.inputs[1])
fn.links.new(f_add.outputs["Shader"], f_out.inputs["Surface"])
ground.data.materials.append(floor)

# ---------- light ----------
world = bpy.data.worlds.new("world")
world.use_nodes = True
wn = world.node_tree
wn.nodes.clear()
w_out = wn.nodes.new("ShaderNodeOutputWorld")
w_mix = wn.nodes.new("ShaderNodeMixShader")
w_light = wn.nodes.new("ShaderNodeBackground")
w_seen = wn.nodes.new("ShaderNodeBackground")
w_path = wn.nodes.new("ShaderNodeLightPath")
w_light.inputs["Strength"].default_value = 0.72
w_seen.inputs["Strength"].default_value = 1.0  # what the camera sees above the horizon: pure white
wn.links.new(w_path.outputs["Is Camera Ray"], w_mix.inputs["Fac"])
wn.links.new(w_light.outputs["Background"], w_mix.inputs[1])
wn.links.new(w_seen.outputs["Background"], w_mix.inputs[2])
wn.links.new(w_mix.outputs["Shader"], w_out.inputs["Surface"])
scene.world = world


def area(name, loc, size, power, colour="#ffffff"):
    d = bpy.data.lights.new(name, "AREA")
    d.size, d.energy, d.color = size, power, lin(colour)[:3]
    o = bpy.data.objects.new(name, d)
    scene.collection.objects.link(o)
    o.location = loc
    o.rotation_euler = (Vector((0, 0.3, 0.9)) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()
    return o


area("key", (-3.5, -4.5, 6), 6, 900)
area("rim", (5, 3, 4), 4, 500, "#ffd9cf")

# ---------- camera ----------
cam_data = bpy.data.cameras.new("camera")
cam_data.lens = 46
cam_data.shift_x = -0.15  # puts the laptop right of centre
cam = bpy.data.objects.new("camera", cam_data)
scene.collection.objects.link(cam)
cam.location = (3.4, -9.6, 3.5)
cam.rotation_euler = (Vector((0.0, 0.0, 0.8)) - cam.location).to_track_quat("-Z", "Y").to_euler()
scene.camera = cam

# ---------- render ----------
r = scene.render
r.engine = "CYCLES"
try:
    pr = bpy.context.preferences.addons["cycles"].preferences
    pr.compute_device_type = "METAL"
    pr.get_devices()
    for d in pr.devices:
        d.use = True
    scene.cycles.device = "GPU"
except Exception:
    pass
scene.cycles.samples = 24 if DRAFT else 128
scene.cycles.use_denoising = True
r.film_transparent = False
r.resolution_x, r.resolution_y = (1200, 520) if DRAFT else (2400, 1040)
r.image_settings.file_format = "PNG"
r.image_settings.color_mode = "RGB"
scene.view_settings.view_transform = "Standard"

from bpy_extras.object_utils import world_to_camera_view

bpy.context.view_layer.update()
# plane vertices: 0 near-left, 1 near-right, 2 far-left, 3 far-right; the far edge is the top of the screen
corners = [world_to_camera_view(scene, cam, screen.matrix_world @ screen.data.vertices[i].co) for i in (2, 3, 1, 0)]
print("SCREEN", [[round(c.x, 4), round(1 - c.y, 4)] for c in corners], "(top-left, top-right, bottom-right, bottom-left)")

for slug, make in PROPS.items():
    if ONLY and slug not in ONLY:
        continue
    clear_props()
    make()
    r.filepath = os.path.join(OUT, slug + ".png")
    bpy.ops.render.render(write_still=True)
    print("rendered", slug)
