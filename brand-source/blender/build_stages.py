"""
Renders one object for each stage of "How a project runs": a compass (Discover), a
magnifier over a chart (Research), stacked blocks (Build) and a rocket (Launch).

  blender --background --python brand-source/blender/build_stages.py -- [--draft]

Outputs public/process/stage-1.png .. stage-4.png (transparent); convert to WebP with
`node scripts/posters.mjs public/process/`.
"""
import bpy, math, os, sys
from mathutils import Vector

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
ARGS = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
DRAFT = "--draft" in ARGS
OUT = os.path.join(ROOT, "public", "process")

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene


def lin(h):
    c = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    return tuple(x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4 for x in c) + (1,)


def material(name, colour, metallic=0.0, rough=0.3):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = lin(colour)
    b.inputs["Metallic"].default_value = metallic
    b.inputs["Roughness"].default_value = rough
    return m


ink = material("ink", "#0d0d10", 0, .12)       # glossy black, the site's dark
coral = material("coral", "#ff4f5e", 0, .25)   # the accent
steel = material("steel", "#c9cacf", 1, .22)
white = material("white", "#f4f4f2", 0, .35)
glass = bpy.data.materials.new("glass")
glass.use_nodes = True
_g = glass.node_tree.nodes["Principled BSDF"]
_g.inputs["Roughness"].default_value = 0.02
_g.inputs["Transmission Weight"].default_value = 1.0
_g.inputs["IOR"].default_value = 1.45


def finish(o, mat, smooth=True, bevel=0.0):
    o.data.materials.append(mat)
    if smooth:
        bpy.ops.object.shade_smooth()
    if bevel:
        m = o.modifiers.new("bevel", "BEVEL")
        m.width, m.segments, m.limit_method = bevel, 6, "ANGLE"
    return o


def cyl(r, h, loc, mat, rot=(0, 0, 0), bevel=0.03, verts=96):
    bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=h, location=loc, rotation=rot, vertices=verts)
    return finish(bpy.context.object, mat, bevel=bevel)


def cone(r1, r2, h, loc, mat, rot=(0, 0, 0), verts=96):
    bpy.ops.mesh.primitive_cone_add(radius1=r1, radius2=r2, depth=h, location=loc, rotation=rot, vertices=verts)
    return finish(bpy.context.object, mat)


def box(size, loc, mat, rot=(0, 0, 0), bevel=0.06):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc, rotation=rot)
    o = bpy.context.object
    o.scale = size
    bpy.ops.object.transform_apply(scale=True)
    return finish(o, mat, bevel=bevel)


def torus(R, r, loc, mat, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_torus_add(major_radius=R, minor_radius=r, location=loc, rotation=rot, major_segments=128, minor_segments=32)
    return finish(bpy.context.object, mat)


def ball(r, loc, mat):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r, location=loc, segments=64, ring_count=32)
    return finish(bpy.context.object, mat)


def group(objs, rot):
    """Parents a stage's parts to one empty and tilts the whole thing toward the camera."""
    e = bpy.data.objects.new("stage", None)
    scene.collection.objects.link(e)
    for o in objs:
        o.parent = e
    e.rotation_euler = rot
    return e


def compass():
    parts = [
        cyl(1.0, .22, (0, 0, 0), ink, bevel=.05),
        torus(1.0, .07, (0, 0, .11), steel),
        cyl(.86, .02, (0, 0, .12), white, bevel=0),
        cone(.13, 0, .7, (0, .35, .16), coral, rot=(-math.pi / 2, 0, 0), verts=4),
        cone(.13, 0, .7, (0, -.35, .16), ink, rot=(math.pi / 2, 0, 0), verts=4),
        cyl(.07, .08, (0, 0, .18), steel, bevel=.01),
    ]
    parts += [box((.03, .12, .02), (math.sin(a) * .72, math.cos(a) * .72, .135), ink, rot=(0, 0, -a), bevel=0)
              for a in [i * math.pi / 4 for i in range(8)]]
    return group(parts, (math.radians(58), 0, math.radians(-25)))


def research():
    parts = [box((.3, .3, h), (x, .15, h / 2 - .8), m, bevel=.04)
             for x, h, m in [(-.75, .7, ink), (-.35, 1.05, ink), (.05, 1.45, coral), (.45, .9, ink)]]
    parts += [
        torus(.62, .075, (.35, -.45, .25), steel, rot=(math.pi / 2, 0, 0)),
        cyl(.6, .05, (.35, -.45, .25), glass, rot=(math.pi / 2, 0, 0), bevel=0),
        cyl(.085, .85, (.92, -.45, -.52), ink, rot=(0, math.radians(-42), 0), bevel=.03),
    ]
    return group(parts, (math.radians(-8), 0, math.radians(-28)))


def build():
    parts = [
        box((.8, .8, .8), (-.42, 0, -.55), ink),
        box((.8, .8, .8), (.42, 0, -.55), steel),
        box((.8, .8, .8), (-.05, 0, .28), coral),
        box((.42, .42, .42), (.62, -.05, .08), ink, rot=(0, 0, .5)),
    ]
    for x in (-.25, .15):
        for y in (-.2, .2):
            parts.append(cyl(.12, .1, (x, y, .72), coral, bevel=.02, verts=32))
    return group(parts, (0, 0, math.radians(-32)))


def rocket():
    parts = [
        cyl(.38, 1.25, (0, 0, 0), white, bevel=.02),
        cone(.38, 0, .7, (0, 0, .97), coral),
        cone(.3, .38, .28, (0, 0, -.76), ink),
        torus(.17, .045, (0, -.38, .22), steel, rot=(math.pi / 2, 0, 0)),
        cyl(.15, .04, (0, -.37, .22), ink, rot=(math.pi / 2, 0, 0), bevel=0),
        cone(.2, .05, .5, (0, 0, -1.1), coral),
    ]
    for a in (0, 2 * math.pi / 3, 4 * math.pi / 3):
        parts.append(box((.06, .5, .6), (math.sin(a) * .5, -math.cos(a) * .5, -.55), coral, rot=(0, 0, a), bevel=.02))
    parts += [ball(r, (x, 0, z), steel) for r, x, z in [(.16, -.25, -1.5), (.22, .1, -1.62), (.13, .38, -1.48)]]
    return group(parts, (0, math.radians(-32), math.radians(-18)))


# ---------- light ----------
world = bpy.data.worlds.new("world")
world.use_nodes = True
world.node_tree.nodes["Background"].inputs["Color"].default_value = (1, 1, 1, 1)
world.node_tree.nodes["Background"].inputs["Strength"].default_value = 0.5
scene.world = world


def area(name, loc, size, power, colour="#ffffff"):
    d = bpy.data.lights.new(name, "AREA")
    d.size, d.energy, d.color = size, power, lin(colour)[:3]
    o = bpy.data.objects.new(name, d)
    scene.collection.objects.link(o)
    o.location = loc
    o.rotation_euler = (Vector((0, 0, 0)) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()


area("key", (-3, -4, 5), 5, 700)
area("rim", (4, 2, 3), 3, 500, "#ff8a7a")  # a warm edge in the accent's family
area("under", (0, -3, -3), 4, 150)

cam_data = bpy.data.cameras.new("camera")
cam_data.lens = 85
cam = bpy.data.objects.new("camera", cam_data)
scene.collection.objects.link(cam)
cam.location = (0, -9, 1.6)
cam.rotation_euler = (Vector((0, 0, -.1)) - cam.location).to_track_quat("-Z", "Y").to_euler()
scene.camera = cam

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
scene.cycles.samples = 24 if DRAFT else 160
scene.cycles.use_denoising = True
r.film_transparent = True
r.resolution_x = r.resolution_y = 500 if DRAFT else 1000
r.image_settings.file_format = "PNG"
r.image_settings.color_mode = "RGBA"
scene.view_settings.view_transform = "Standard"

for i, make in enumerate([compass, research, build, rocket]):
    stage = make()
    r.filepath = os.path.join(OUT, f"stage-{i + 1}.png")
    bpy.ops.render.render(write_still=True)
    for o in list(stage.children) + [stage]:
        bpy.data.objects.remove(o, do_unlink=True)
    print("rendered stage", i + 1)
