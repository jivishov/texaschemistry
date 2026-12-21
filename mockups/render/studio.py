"""A small studio for the lesson pictures: a lab bench in a room, lit like a product photograph, with the glassware, liquids,
metals and powders a chemistry lesson needs. Every picture is computed from a scene built here and path traced with Blender
Cycles. Nothing is taken from the web and nothing is a photograph.

A scene script imports this module, builds its objects on the bench (meters, z up, the bench top at z = 0, the camera looks
toward +y), names the points its labels point at, and calls shoot(). shoot() writes the linear render (EXR) and a JSON file
of the label anchors as fractions of the frame, so the page can draw the labels itself, sharp and readable, over the picture.

    python scenes/u52.py OUT.exr [W H SPP]
"""
import bpy, sys, math, os, json, warnings
import numpy as np
from mathutils import Vector
warnings.simplefilter('ignore')

A = [a for a in sys.argv[1:] if not a.startswith('-')]
OUT = A[0] if A else '/tmp/out.exr'
W = int(A[1]) if len(A) > 1 else 760
H = int(A[2]) if len(A) > 2 else 380
SPP = int(A[3]) if len(A) > 3 else 64
TMP = os.path.dirname(os.path.abspath(OUT))
FONT = '/usr/share/fonts/opentype/inter/Inter-Bold.otf'
rng = np.random.default_rng(7)

bpy.ops.wm.read_factory_settings(use_empty=True)
S = bpy.context.scene
col = S.collection
ANCHORS = {}


# ------------------------------------------------------------------ basics
def obj(name, me, loc=(0, 0, 0), rot=(0, 0, 0), parent=None):
    o = bpy.data.objects.new(name, me); col.objects.link(o); o.location = loc; o.rotation_euler = rot
    if parent: o.parent = parent
    return o


def mesh(name, v, f, smooth=True, uv=None):
    m = bpy.data.meshes.new(name); m.from_pydata([tuple(map(float, p)) for p in v], [], f); m.update()
    if smooth: m.shade_smooth()
    if uv is not None:
        ul = m.uv_layers.new(name='UVMap')
        for li, l in enumerate(m.loops): ul.data[li].uv = uv[l.vertex_index]
    return m


def mat(name):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear(); return m, nt.nodes, nt.links


def out_node(N, L, surface=None, volume=None, displacement=None):
    o = N.new('ShaderNodeOutputMaterial')
    if surface is not None: L.new(surface, o.inputs['Surface'])
    if volume is not None: L.new(volume, o.inputs['Volume'])
    if displacement is not None: L.new(displacement, o.inputs['Displacement'])
    return o


def noise(N, L, coord, scale, detail=6.0, rough=0.55, dist=0.0):
    n = N.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = scale; n.inputs['Detail'].default_value = detail
    n.inputs['Roughness'].default_value = rough; n.inputs['Distortion'].default_value = dist
    if coord is not None: L.new(coord, n.inputs['Vector'])
    return n


def maprange(N, L, src, lo, hi, a=0.0, b=1.0):
    r = N.new('ShaderNodeMapRange'); r.inputs['From Min'].default_value = a; r.inputs['From Max'].default_value = b
    r.inputs['To Min'].default_value = lo; r.inputs['To Max'].default_value = hi; L.new(src, r.inputs['Value']); return r


def ramp(N, L, src, stops):
    r = N.new('ShaderNodeValToRGB'); e = r.color_ramp.elements
    while len(e) < len(stops): e.new(0.5)
    for i, (p, c) in enumerate(stops): e[i].position = p; e[i].color = (*c, 1.0)
    L.new(src, r.inputs['Fac']); return r


def bump(N, L, height, strength=0.2, distance=0.001):
    b = N.new('ShaderNodeBump'); b.inputs['Strength'].default_value = strength; b.inputs['Distance'].default_value = distance
    L.new(height, b.inputs['Height']); return b


def image(name, im):
    p = os.path.join(TMP, name + '.png'); im.save(p); return bpy.data.images.load(p)


def prim(kind, material, loc=(0, 0, 0), rot=(0, 0, 0), scale=(1, 1, 1), bevel=0.0, smooth=True, segs=3, **kw):
    getattr(bpy.ops.mesh, 'primitive_' + kind + '_add')(location=loc, rotation=rot, **kw); o = bpy.context.object; o.scale = scale
    if bevel:
        bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
        b = o.modifiers.new('b', 'BEVEL'); b.width = bevel; b.segments = segs; b.limit_method = 'ANGLE'
    if smooth:
        o.data.shade_smooth()
        for p in o.data.polygons: p.use_smooth = True
        try: o.data.use_auto_smooth = True
        except Exception: pass
        m = o.modifiers.new('n', 'WEIGHTED_NORMAL'); m.keep_sharp = True
    if material is not None: o.data.materials.append(material)
    return o


def box(material, size, loc=(0, 0, 0), rot=(0, 0, 0), bevel=0.0008, segs=3):
    """a box sitting with its bottom face at loc.z"""
    sx, sy, sz = size
    return prim('cube', material, (loc[0], loc[1], loc[2] + sz / 2), rot, (sx / 2, sy / 2, sz / 2), bevel=bevel, segs=segs, size=2)


def lathe(prof, n=96, close=False):
    """turn a profile [(r, z), ...] round the z axis"""
    v, uv, f = [], [], []; zt = max(p[1] for p in prof) or 1
    for (r, z) in prof:
        for i in range(n):
            a = 2 * math.pi * i / n; v.append((r * math.cos(a), r * math.sin(a), z)); uv.append((i / n, z / zt))
    for j in range(len(prof) - 1):
        for i in range(n):
            k = (i + 1) % n; f.append((j * n + i, j * n + k, (j + 1) * n + k, (j + 1) * n + i))
    return v, f, uv


def turned(name, prof, material, loc=(0, 0, 0), rot=(0, 0, 0), n=96, smooth=True, flip=False):
    """a turned solid. Its faces look outward when the profile runs up the outside (from the axis at the bottom, out, up
    and back to the axis); a profile that runs up the inside and down the outside, as a vessel's does, needs flip"""
    v, f, uv = lathe(prof, n)
    if flip: f = [q[::-1] for q in f]
    me = mesh(name, v, f, smooth, uv); me.materials.append(material)
    o = obj(name, me, loc, rot)
    w = o.modifiers.new('weld', 'WELD'); w.merge_threshold = 1e-6
    return o


def tube(name, pts, r, material, res=6):
    cu = bpy.data.curves.new(name, 'CURVE'); cu.dimensions = '3D'; sp = cu.splines.new('BEZIER'); sp.bezier_points.add(len(pts) - 1)
    for p, c in zip(sp.bezier_points, pts): p.co = c; p.handle_left_type = p.handle_right_type = 'AUTO'
    cu.bevel_depth = r; cu.bevel_resolution = res; cu.use_fill_caps = True; o = bpy.data.objects.new(name, cu); col.objects.link(o); cu.materials.append(material); return o


def arc(c, r, a0, a1, n=8):
    """points of a circular arc in the (r, z) plane, for rounded profile corners"""
    return [(c[0] + r * math.cos(a0 + (a1 - a0) * i / n), c[1] + r * math.sin(a0 + (a1 - a0) * i / n)) for i in range(n + 1)]


# ------------------------------------------------------------------ materials
def pbr(name, color, rough=0.5, metal=0.0, coat=0.0, **kw):
    m, N, L = mat(name); b = N.new('ShaderNodeBsdfPrincipled'); b.inputs['Base Color'].default_value = (*color, 1)
    b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal; b.inputs['Coat Weight'].default_value = coat
    for k, v in kw.items(): b.inputs[k].default_value = v
    out_node(N, L, b.outputs[0]); return m


def metal(name, color, rough=0.25, brushed=0.0, scratch=0.25, grain=260):
    """a machined metal: micro-roughness that varies a little, fine tool marks, a faint edge bump"""
    m, N, L = mat(name); tc = N.new('ShaderNodeTexCoord')
    b = N.new('ShaderNodeBsdfPrincipled'); b.inputs['Base Color'].default_value = (*color, 1); b.inputs['Metallic'].default_value = 1.0
    n1 = noise(N, L, tc.outputs['Object'], 38, 5, 0.6); r = maprange(N, L, n1.outputs['Fac'], rough * 0.75, rough * 1.35, 0.3, 0.7); L.new(r.outputs[0], b.inputs['Roughness'])
    mp = N.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (1, 1, 0.012); L.new(tc.outputs['Object'], mp.inputs[0])
    n2 = noise(N, L, mp.outputs[0], grain * 6, 3, 0.7); n3 = noise(N, L, tc.outputs['Object'], grain * 3, 2, 0.5)
    mx = N.new('ShaderNodeMath'); mx.operation = 'MULTIPLY_ADD'; mx.inputs[1].default_value = 0.6; L.new(n2.outputs['Fac'], mx.inputs[0]); L.new(n3.outputs['Fac'], mx.inputs[2])
    bp = bump(N, L, mx.outputs[0], scratch * 0.12, 0.0002); L.new(bp.outputs[0], b.inputs['Normal'])
    b.inputs['Anisotropic'].default_value = brushed
    out_node(N, L, b.outputs[0]); return m


def glass(name='glass', tint=(1, 1, 1), ior=1.47, rough=0.0):
    """clear borosilicate. A shadow ray passes mostly through, so the glass does not cast a solid black shadow."""
    m, N, L = mat(name); g = N.new('ShaderNodeBsdfGlass'); g.inputs['Color'].default_value = (*tint, 1); g.inputs['IOR'].default_value = ior; g.inputs['Roughness'].default_value = rough
    t = N.new('ShaderNodeBsdfTransparent'); t.inputs['Color'].default_value = (0.86 * tint[0], 0.9 * tint[1], 0.88 * tint[2], 1)
    lp = N.new('ShaderNodeLightPath'); mx = N.new('ShaderNodeMixShader'); L.new(lp.outputs['Is Shadow Ray'], mx.inputs[0]); L.new(g.outputs[0], mx.inputs[1]); L.new(t.outputs[0], mx.inputs[2])
    out_node(N, L, mx.outputs[0]); return m


def liquid(name, color=(1, 1, 1), density=0.0, ior=1.333, against=1.0):
    """the surface of water or a solution, colored by how far light travels through it. `against` is the refractive index
    of what lies on the other side of the surface: 1 for air (the liquid's free top), the glass's index for the wall it
    wets. There the surface bends light as glass to water does, so no layer of air shows between glass and liquid"""
    m, N, L = mat(name); g = N.new('ShaderNodeBsdfGlass'); g.inputs['IOR'].default_value = ior / against; g.inputs['Roughness'].default_value = 0.0
    t = N.new('ShaderNodeBsdfTransparent'); sc = tuple(0.5 + 0.45 * c for c in color) if density else (0.93, 0.96, 0.97); t.inputs['Color'].default_value = (*sc, 1)
    lp = N.new('ShaderNodeLightPath'); mx = N.new('ShaderNodeMixShader'); L.new(lp.outputs['Is Shadow Ray'], mx.inputs[0]); L.new(g.outputs[0], mx.inputs[1]); L.new(t.outputs[0], mx.inputs[2])
    vol = None
    if density:
        va = N.new('ShaderNodeVolumeAbsorption'); va.inputs['Color'].default_value = (*color, 1); va.inputs['Density'].default_value = density; vol = va.outputs[0]
    out_node(N, L, mx.outputs[0], vol); return m


def powder(name, color, grain=900.0, rough=0.9, sparkle=0.0, sss=0.0):
    """a heap of fine powder: a matte surface broken up by grain-sized bumps and small shade differences"""
    m, N, L = mat(name); tc = N.new('ShaderNodeTexCoord'); b = N.new('ShaderNodeBsdfPrincipled')
    n1 = noise(N, L, tc.outputs['Object'], grain, 3, 0.7); n2 = noise(N, L, tc.outputs['Object'], grain / 14, 5, 0.6)
    c0 = tuple(c * 0.72 for c in color); c1 = tuple(min(1, c * 1.12) for c in color)
    r = ramp(N, L, n2.outputs['Fac'], [(0.3, c0), (0.7, c1)]); mixc = N.new('ShaderNodeMixRGB'); mixc.blend_type = 'MULTIPLY'; mixc.inputs[0].default_value = 0.5
    r2 = ramp(N, L, n1.outputs['Fac'], [(0.25, (0.55, 0.55, 0.55)), (0.75, (1, 1, 1))]); L.new(r.outputs[0], mixc.inputs[1]); L.new(r2.outputs[0], mixc.inputs[2]); L.new(mixc.outputs[0], b.inputs['Base Color'])
    b.inputs['Roughness'].default_value = rough
    if sparkle:
        v = N.new('ShaderNodeTexVoronoi'); v.inputs['Scale'].default_value = grain * 1.6; L.new(tc.outputs['Object'], v.inputs['Vector'])
        rr = maprange(N, L, v.outputs['Color'], rough, 0.08, 1.0 - sparkle, 1.0); L.new(rr.outputs[0], b.inputs['Roughness'])
    if sss:
        b.inputs['Subsurface Weight'].default_value = sss; b.inputs['Subsurface Radius'].default_value = (0.004, 0.004, 0.004); b.inputs['Subsurface Scale'].default_value = 1.0
    bp = bump(N, L, n1.outputs['Fac'], 0.9, 0.0006); L.new(bp.outputs[0], b.inputs['Normal'])
    out_node(N, L, b.outputs[0]); return m


def crystal(name, color=(1, 1, 1), ior=1.544, cloud=0.35, density=6.0):
    """a clear crystal with internal haze (rock salt): glass at the surface, a faint scattering volume inside"""
    m, N, L = mat(name); tc = N.new('ShaderNodeTexCoord'); g = N.new('ShaderNodeBsdfGlass'); g.inputs['IOR'].default_value = ior; g.inputs['Roughness'].default_value = 0.06; g.inputs['Color'].default_value = (*color, 1)
    n = noise(N, L, tc.outputs['Object'], 160, 4, 0.6); bp = bump(N, L, n.outputs['Fac'], 0.08, 0.0003); L.new(bp.outputs[0], g.inputs['Normal'])
    t = N.new('ShaderNodeBsdfTransparent'); t.inputs['Color'].default_value = (0.8, 0.8, 0.8, 1)
    lp = N.new('ShaderNodeLightPath'); mx = N.new('ShaderNodeMixShader'); L.new(lp.outputs['Is Shadow Ray'], mx.inputs[0]); L.new(g.outputs[0], mx.inputs[1]); L.new(t.outputs[0], mx.inputs[2])
    vs = N.new('ShaderNodeVolumeScatter'); vs.inputs['Color'].default_value = (1, 1, 1, 1)
    n2 = noise(N, L, tc.outputs['Object'], 55, 5, 0.65); d = maprange(N, L, n2.outputs['Fac'], density * (1 - cloud), density * (1 + 2.5 * cloud), 0.35, 0.75); L.new(d.outputs[0], vs.inputs['Density'])
    out_node(N, L, mx.outputs[0], vs.outputs[0]); return m


def paper(name, im=None, color=(0.93, 0.93, 0.9)):
    m, N, L = mat(name); b = N.new('ShaderNodeBsdfPrincipled'); b.inputs['Roughness'].default_value = 0.6
    if im is not None:
        t = N.new('ShaderNodeTexImage'); t.image = im; L.new(t.outputs[0], b.inputs['Base Color'])
    else: b.inputs['Base Color'].default_value = (*color, 1)
    out_node(N, L, b.outputs[0]); return m


def emitter(name, im, strength=1.6):
    """a lit display: the picture glows"""
    m, N, L = mat(name); t = N.new('ShaderNodeTexImage'); t.image = im; b = N.new('ShaderNodeBsdfPrincipled'); b.inputs['Roughness'].default_value = 0.12
    b.inputs['Base Color'].default_value = (0.01, 0.01, 0.01, 1); L.new(t.outputs[0], b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value = strength
    out_node(N, L, b.outputs[0]); return m


METALS = {'copper': ((0.96, 0.57, 0.40), 0.20), 'aluminum': ((0.912, 0.914, 0.920), 0.30), 'gold': ((1.0, 0.766, 0.336), 0.2),
          'iron': ((0.56, 0.57, 0.58), 0.38), 'nickel': ((0.66, 0.609, 0.526), 0.3), 'steel': ((0.72, 0.73, 0.74), 0.24), 'zinc': ((0.664, 0.824, 0.850), 0.4),
          'silver': ((0.972, 0.960, 0.915), 0.18), 'brass': ((0.83, 0.62, 0.25), 0.25), 'lead': ((0.42, 0.43, 0.46), 0.5), 'magnesium': ((0.82, 0.82, 0.81), 0.42)}


def metal_of(kind, **kw):
    c, r = METALS[kind]; return metal(kind, c, kw.pop('rough', r), **kw)


# ------------------------------------------------------------------ the room
def bench_material(kind='slate'):
    m, N, L = mat('bench'); tc = N.new('ShaderNodeTexCoord'); b = N.new('ShaderNodeBsdfPrincipled')
    if kind == 'wood':
        mp = N.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (1.0, 14.0, 1.0); L.new(tc.outputs['Object'], mp.inputs[0])
        n = noise(N, L, mp.outputs[0], 3.2, 8, 0.62, 1.4); w = N.new('ShaderNodeTexWave'); w.inputs['Scale'].default_value = 5.0; w.inputs['Distortion'].default_value = 7.0; w.inputs['Detail'].default_value = 3.0; w.inputs['Detail Scale'].default_value = 2.0
        L.new(mp.outputs[0], w.inputs['Vector']); mx = N.new('ShaderNodeMath'); mx.operation = 'MULTIPLY_ADD'; mx.inputs[1].default_value = 0.45; L.new(w.outputs['Fac'], mx.inputs[0]); L.new(n.outputs['Fac'], mx.inputs[2])
        r = ramp(N, L, mx.outputs[0], [(0.25, (0.19, 0.105, 0.05)), (0.6, (0.36, 0.21, 0.105)), (0.9, (0.47, 0.30, 0.16))]); L.new(r.outputs[0], b.inputs['Base Color'])
        rr = maprange(N, L, n.outputs['Fac'], 0.28, 0.46); L.new(rr.outputs[0], b.inputs['Roughness']); b.inputs['Coat Weight'].default_value = 0.25; b.inputs['Coat Roughness'].default_value = 0.2
        bp = bump(N, L, mx.outputs[0], 0.12, 0.0004); L.new(bp.outputs[0], b.inputs['Normal'])
    else:
        base = {'slate': (0.022, 0.024, 0.027), 'stone': (0.30, 0.31, 0.30), 'white': (0.70, 0.70, 0.68)}[kind]
        n = noise(N, L, tc.outputs['Object'], 5.0, 8, 0.6); n2 = noise(N, L, tc.outputs['Object'], 420, 3, 0.6)
        r = ramp(N, L, n.outputs['Fac'], [(0.3, tuple(c * 0.82 for c in base)), (0.7, tuple(c * 1.25 for c in base))]); L.new(r.outputs[0], b.inputs['Base Color'])
        rr = maprange(N, L, n.outputs['Fac'], 0.14, 0.30, 0.3, 0.7); L.new(rr.outputs[0], b.inputs['Roughness'])
        bp = bump(N, L, n2.outputs['Fac'], 0.05, 0.0002); L.new(bp.outputs[0], b.inputs['Normal'])
    out_node(N, L, b.outputs[0]); return m


def area(name, loc, look, size, power, color=(1, 1, 1), spread=math.pi):
    ld = bpy.data.lights.new(name, 'AREA'); ld.shape = 'RECTANGLE'; ld.size = size[0]; ld.size_y = size[1]; ld.energy = power; ld.color = color; ld.spread = spread
    o = bpy.data.objects.new(name, ld); col.objects.link(o); o.location = loc
    d = Vector(look) - Vector(loc); o.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler(); return o


def window_panel(loc, look, size=(1.6, 1.2), strength=9.0, color=(1.0, 0.97, 0.92)):
    """a window out of frame: bright panes between dark bars. It lights nothing much by itself (the key light does) but it
    is what glass, liquid and polished metal reflect, so their highlights have the shape of a real window"""
    m, N, L = mat('window'); tc = N.new('ShaderNodeTexCoord'); br = N.new('ShaderNodeTexBrick'); br.offset = 0.0
    br.inputs['Scale'].default_value = 1.0; br.inputs['Mortar Size'].default_value = 0.035; br.inputs['Brick Width'].default_value = 0.5; br.inputs['Row Height'].default_value = 0.5
    br.inputs['Color1'].default_value = (1, 1, 1, 1); br.inputs['Color2'].default_value = (1, 1, 1, 1); br.inputs['Mortar'].default_value = (0, 0, 0, 1); L.new(tc.outputs['UV'], br.inputs['Vector'])
    e = N.new('ShaderNodeEmission'); e.inputs['Color'].default_value = (*color, 1); mu = N.new('ShaderNodeMath'); mu.operation = 'MULTIPLY'; mu.inputs[1].default_value = strength
    sp = N.new('ShaderNodeSeparateColor'); L.new(br.outputs['Color'], sp.inputs[0]); L.new(sp.outputs[0], mu.inputs[0]); L.new(mu.outputs[0], e.inputs['Strength']); out_node(N, L, e.outputs[0])
    o = prim('plane', m, loc, size=1, scale=(size[0], size[1], 1), smooth=False)
    d = Vector(look) - Vector(loc); o.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler(); o.visible_camera = False; return o


def backdrop(depth, seed=2, tone=(0.085, 0.10, 0.11)):
    """what stands behind the bench, far out of focus: a wall, a shelf with bottles and jars, two small lamps. Blurred by
    the lens it reads as a laboratory and gives the picture depth"""
    g = np.random.default_rng(seed)
    m, N, L = mat('wall'); tc = N.new('ShaderNodeTexCoord'); b = N.new('ShaderNodeBsdfPrincipled'); n = noise(N, L, tc.outputs['Object'], 2.0, 6, 0.6)
    r = ramp(N, L, n.outputs['Fac'], [(0.3, tuple(c * 0.85 for c in tone)), (0.7, tuple(min(1, c * 1.15) for c in tone))]); L.new(r.outputs[0], b.inputs['Base Color']); b.inputs['Roughness'].default_value = 0.8
    out_node(N, L, b.outputs[0])
    prim('plane', m, (0, depth, 1.5), (math.pi / 2, 0, 0), size=1, scale=(8, 3, 1), smooth=False)
    shelf = pbr('shelf', (0.10, 0.075, 0.05), 0.45)
    # bottles and jars standing at the back of the bench, and a low shelf of them above
    for z, y in ((0.0, depth - 0.30), (0.215, depth - 0.14)):
        if z: box(shelf, (3.6, 0.22, 0.02), (0, y, z - 0.02), bevel=0.002)
        x = -1.2
        while x < 1.2:
            w = g.uniform(0.05, 0.095); h = g.uniform(0.09, 0.19); kind = int(g.integers(0, 6))
            # reagent bottles: amber glass, clear glass, white plastic, with the odd dark one
            c = [(0.20, 0.085, 0.02), (0.55, 0.58, 0.57), (0.20, 0.085, 0.02), (0.46, 0.45, 0.41), (0.05, 0.10, 0.09), (0.16, 0.07, 0.02)][kind]
            bm = pbr('btl%d' % g.integers(1e6), c, 0.08, 0.0, **{'Transmission Weight': 0.0 if kind == 3 else 0.75, 'IOR': 1.5, 'Coat Weight': 0.3})
            prim('cylinder', bm, (x + w / 2, y + g.uniform(-0.03, 0.03), z + h / 2), scale=(w / 2, w / 2, h / 2), bevel=0.006, vertices=28, radius=1, depth=2)
            if g.uniform() < 0.7:
                prim('cylinder', pbr('cap%d' % g.integers(1e6), (0.04, 0.04, 0.04) if g.uniform() < 0.5 else (0.78, 0.78, 0.74), 0.4), (x + w / 2, y, z + h + 0.012), scale=(w * 0.28, w * 0.28, 0.014), vertices=20, radius=1, depth=2)
            x += w + g.uniform(0.02, 0.16)
    # small lights of instruments on the back bench: out of focus they become soft discs
    for x, z, c, e_ in ((-0.62, 0.105, (1.0, 0.70, 0.38), 90), (0.82, 0.15, (1.0, 0.78, 0.5), 70), (0.27, 0.06, (0.35, 1.0, 0.55), 30), (-0.2, 0.30, (1.0, 0.74, 0.44), 50)):
        lm = mat('lamp'); e = lm[1].new('ShaderNodeEmission'); e.inputs['Color'].default_value = (*c, 1); e.inputs['Strength'].default_value = e_; out_node(lm[1], lm[2], e.outputs[0])
        prim('uv_sphere', lm[0], (x, depth - 0.42, z), scale=(0.006, 0.006, 0.006), radius=1)


def card(loc, look, size, strength, color=(1, 1, 1)):
    """a large softly glowing card out of frame, as a photographer sets one up: it is what the faces of polished metal and
    glass toward the camera reflect. Brighter at one end, so the reflection has a gradient"""
    m, N, L = mat('card'); tc = N.new('ShaderNodeTexCoord'); sp = N.new('ShaderNodeSeparateXYZ'); L.new(tc.outputs['UV'], sp.inputs[0])
    r = maprange(N, L, sp.outputs[0], strength * 0.15, strength); e = N.new('ShaderNodeEmission'); e.inputs['Color'].default_value = (*color, 1); L.new(r.outputs[0], e.inputs['Strength']); out_node(N, L, e.outputs[0])
    o = prim('plane', m, loc, size=1, scale=(size[0], size[1], 1), smooth=False)
    d = Vector(look) - Vector(loc); o.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler(); o.visible_camera = False; return o


def room(bench='slate', depth=1.5, key=1.0, warm=0.35, back=1.0, mood='day', seed=2, tone=(0.085, 0.10, 0.11)):
    """the bench, the laboratory behind it, and the light: a large soft window from the upper left (and the window itself,
    for reflections), a weak cool fill from the right, a strip above and behind for the bright edge on glass, and a dim
    room all round"""
    prim('plane', bench_material(bench), (0, depth / 2 - 1.2, 0), size=1, scale=(6, depth + 2.4, 1), smooth=False)
    # the bench's far edge: the top ends 0.75 m back, with a rounded front lip on the far side
    backdrop(depth, seed, tone)
    wk = (1.0, 0.95 - 0.08 * warm, 0.88 - 0.2 * warm)
    k = {'day': 1.0, 'dim': 0.5}[mood] * key
    area('key', (-0.95, -0.55, 0.95), (0.0, 0.0, 0.03), (0.95, 0.75), 62 * k, wk, spread=2.2)
    window_panel((-1.35, -0.25, 0.85), (0.0, 0.0, 0.1), (1.3, 1.1), 5.0 * k, wk)
    card((0.5, -1.5, 0.55), (0.0, 0.0, 0.05), (2.6, 1.3), 3.2 * k, (1.0, 0.96, 0.90))
    area('fill', (1.5, -1.0, 0.55), (0.0, 0.0, 0.06), (1.0, 1.0), 9 * k, (0.80, 0.90, 1.0))
    area('rim', (0.5, 0.75, 0.80), (0.0, 0.0, 0.05), (1.5, 0.12), 26 * k, (1, 0.98, 0.95), spread=1.6)
    area('wallwash', (-0.5, depth - 0.6, 0.95), (0.2, depth, 0.12), (1.6, 0.3), 30 * back * k, (1.0, 0.80, 0.58), spread=1.8)
    w = bpy.data.worlds.new('W'); w.use_nodes = True; S.world = w; wn, wl = w.node_tree.nodes, w.node_tree.links; wn.clear()
    bg = wn.new('ShaderNodeBackground'); bg.inputs['Color'].default_value = (0.42, 0.47, 0.52, 1); bg.inputs['Strength'].default_value = 0.035 * k
    wo = wn.new('ShaderNodeOutputWorld'); wl.new(bg.outputs[0], wo.inputs['Surface'])
    prim('plane', pbr('ceil', (0.55, 0.55, 0.53), 0.9), (0, 0, 2.6), (math.pi, 0, 0), size=1, scale=(8, 8, 1), smooth=False)


def camera(pos, look, fov_deg, fstop=None, focus=None):
    """fov_deg is the vertical field of view"""
    cd = bpy.data.cameras.new('C'); cd.sensor_fit = 'VERTICAL'; cd.sensor_height = 24; cd.lens = 12 / math.tan(math.radians(fov_deg) / 2); cd.clip_start = 0.005; cd.clip_end = 1e4
    o = bpy.data.objects.new('C', cd); col.objects.link(o); S.camera = o; o.location = pos
    d = np.array(look, float) - np.array(pos, float); dist = float(np.linalg.norm(d)); d /= dist
    o.rotation_euler = Vector(d).to_track_quat('-Z', 'Y').to_euler()
    if fstop: cd.dof.use_dof = True; cd.dof.focus_distance = focus or dist; cd.dof.aperture_fstop = fstop
    return o


# ------------------------------------------------------------------ glassware
GLASS = None


def _glass():
    global GLASS
    if GLASS is None: GLASS = glass()
    return GLASS


def _cut(inn, top):
    """the inner profile split at height top: (points below, the point on the wall at top, points above)"""
    j = next((i for i, (r, z) in enumerate(inn) if z >= top), len(inn) - 1); (ra, za), (rb, zb) = inn[max(j - 1, 0)], inn[j]
    rt = ra + (rb - ra) * ((top - za) / (zb - za) if zb != za else 0)
    return [(r, z) for r, z in inn if z < top], (rt, top), [(r, z) for r, z in inn if z > top]


def vessel(name, inner, wall=0.0014, base=0.003, lip=0.0, loc=(0, 0, 0), material=None, n=96, wet=None, color=(1, 1, 1), density=0.0, ior=1.333, meniscus=0.001):
    """a glass vessel turned from its inner profile [(r, z), ...] (z measured from the inside floor, bottom to top). The
    wall has real thickness, the floor is thicker, the rim is rounded; lip rolls the rim outward (a beaker's rim).

    wet is the depth of liquid in it. The glass then has no inner surface where the liquid touches it: that surface belongs
    to the liquid and bends light as glass to water does. (Two separate surfaces there, or one pushed into the other, show
    as a mirror band round the liquid, which no real flask has.) Returns the glass object."""
    inn = [(r, z + base) for r, z in inner]
    r_top, z_top = inn[-1]
    outer = [(r + wall, z) for r, z in reversed(inn)]
    rim = arc((r_top + wall / 2, z_top), wall / 2, math.pi, 0, 8) if not lip else \
        [(r_top, z_top)] + arc((r_top + wall / 2, z_top + lip * 0.4), wall / 2 + lip * 0.5, math.pi, 0, 8)
    foot = [(outer[-1][0], 0.0008), (outer[-1][0] - 0.0008, 0.0), (0.0, 0.0)]
    gm = material or _glass()
    if wet is None:
        return turned(name, [(0.0, base)] + inn + rim[1:-1] + outer + foot, gm, loc, n=n, flip=True)
    top = base + wet; below, (rt, _), above = _cut(inn, top)
    o = turned(name, [(rt, top + meniscus)] + above + rim[1:-1] + outer + foot, gm, loc, n=n, flip=True)
    # the liquid: the wetted wall and floor (glass on the other side), then its free top with a small rise at the wall
    side = [(0.0, base)] + below + [(rt, top + meniscus)]
    cap = [(rt * (1 - 0.16 * i / 6), top + meniscus * (1 - i / 6) ** 2) for i in range(1, 7)] + [(rt * 0.5, top), (0.0, top)]
    v, f, uv = lathe(side + cap, n); me = mesh(name + '_liquid', v, f, True, uv)
    me.materials.append(liquid(name + '_wet', color, density, ior, against=1.47)); me.materials.append(liquid(name + '_top', color, density, ior))
    for pi, poly in enumerate(me.polygons): poly.material_index = 0 if pi // n < len(side) - 1 else 1
    lo = obj(name + '_liquid', me, loc); w = lo.modifiers.new('weld', 'WELD'); w.merge_threshold = 1e-6
    return o


def beaker_profile(r, h, corner=0.006):
    return [(r - corner, 0.0)] + arc((r - corner, corner), corner, -math.pi / 2, 0, 8)[1:] + [(r, h)]


def flask_profile(r, h, neck_r, neck_h, corner=0.006, n=14):
    """an Erlenmeyer flask: a cone from the base to a straight neck"""
    p = [(r - corner, 0.0)] + arc((r - corner, corner), corner, -math.pi / 2, 0.25, 8)[1:]
    r0, z0 = p[-1]; zc = h - neck_h
    for i in range(1, n + 1):
        t = i / n; s = t * t * (3 - 2 * t) * 0.25 + t * 0.75; p.append((r0 + (neck_r - r0) * s, z0 + (zc - z0) * t))
    p.append((neck_r, h)); return p


def volumetric_profile(r, neck_r, h, n=20):
    """a volumetric flask: a round bulb with a flat floor and a long narrow neck"""
    p = [(r * 0.45, 0.0)]; zc = r * 0.92
    for i in range(1, n + 1):
        a = -math.pi / 2 + 0.5 + (math.pi - 0.5 - 0.32) * i / n; p.append((r * math.cos(a), zc + r * math.sin(a)))
    r1, z1 = p[-1]
    for i in range(1, 7):
        t = i / 6; p.append((r1 + (neck_r - r1) * (1 - (1 - t) ** 2), z1 + 0.018 * t))
    p.append((neck_r, h)); return p


def cyl_profile(r, h, corner=0.003):
    return [(r - corner, 0.0)] + arc((r - corner, corner), corner, -math.pi / 2, 0, 6)[1:] + [(r, h)]


def marks(name, r, z0, z1, n_major, minor=5, loc=(0, 0, 0), span=0.42, text=None, color=(1, 1, 1), alpha=0.92, font_px=46):
    """printed graduations on glass: a thin shell just outside the wall that carries white lines (and numbers) and is clear
    elsewhere. text maps a major-mark index to its label."""
    from PIL import Image, ImageDraw, ImageFont
    Wp, Hp = 512, 1024; im = Image.new('RGBA', (Wp, Hp), (0, 0, 0, 0)); d = ImageDraw.Draw(im); f = ImageFont.truetype(FONT, font_px)
    c = tuple(int(255 * x) for x in color) + (int(255 * alpha),); steps = n_major * minor
    for i in range(steps + 1):
        y = Hp - 1 - int(round(i * (Hp - 40) / steps)) - 20; major = i % minor == 0
        d.rectangle([20, y - (3 if major else 2), 20 + (230 if major else 130), y + (3 if major else 2)], fill=c)
        if major and text and (i // minor) in text: d.text((270, y - font_px * 0.62), str(text[i // minor]), font=f, fill=c)
    img = image(name + '_marks', im)
    m, N, L = mat(name + '_m'); t = N.new('ShaderNodeTexImage'); t.image = img; t.extension = 'CLIP'
    b = N.new('ShaderNodeBsdfPrincipled'); b.inputs['Roughness'].default_value = 0.5; L.new(t.outputs[0], b.inputs['Base Color'])
    tr = N.new('ShaderNodeBsdfTransparent'); mx = N.new('ShaderNodeMixShader'); L.new(t.outputs['Alpha'], mx.inputs[0]); L.new(tr.outputs[0], mx.inputs[1]); L.new(b.outputs[0], mx.inputs[2]); out_node(N, L, mx.outputs[0])
    seg = 40; v, f2, uv = [], [], []; a0 = -math.pi / 2 - span * math.pi; a1 = -math.pi / 2 + span * math.pi
    for j, z in enumerate((z0, z1)):
        for i in range(seg + 1):
            a = a0 + (a1 - a0) * i / seg; v.append((r * math.cos(a), r * math.sin(a), z)); uv.append((i / seg, j))
    for i in range(seg): f2.append((i, i + 1, seg + 1 + i + 1, seg + 1 + i))
    me = mesh(name, v, f2, True, uv); me.materials.append(m); o = obj(name, me, loc); o.visible_shadow = False; return o


def heap(name, material, r, h, loc=(0, 0, 0), rough=0.35, seed=1, n=72, rings=22):
    """a poured heap: a low cone with a rounded top and an uneven skirt"""
    g = np.random.default_rng(seed); v, f = [], []
    ph = g.uniform(0, 6.28, 6); am = g.uniform(0.3, 1.0, 6)
    for j in range(rings + 1):
        t = j / rings
        for i in range(n):
            a = 2 * math.pi * i / n; wob = 1 + rough * 0.22 * sum(am[k] * math.sin((k + 2) * a + ph[k]) for k in range(6)) / 3
            rr = r * t * (1 + (wob - 1) * t); z = h * (1 - t) ** 1.25 * (0.55 + 0.45 * math.cos(t * math.pi / 2)) + g.normal(0, h * 0.012 * rough)
            v.append((rr * math.cos(a), rr * math.sin(a), max(z, 0.0) if j < rings else 0.0))
    for j in range(rings):
        for i in range(n):
            k = (i + 1) % n; f.append((j * n + i, j * n + k, (j + 1) * n + k, (j + 1) * n + i))
    me = mesh(name, v, f, True); me.materials.append(material); o = obj(name, me, loc)
    w = o.modifiers.new('weld', 'WELD'); w.merge_threshold = 1e-6; return o


def grains(name, material, n, center, spread, size, seed=3, flat=0.0):
    """loose grains scattered on the bench round a heap"""
    g = np.random.default_rng(seed); v, f = [], []
    for _ in range(n):
        a = g.uniform(0, 6.28); d = abs(g.normal(0, 1)) * spread[1] + spread[0]; s = size * g.uniform(0.5, 1.4)
        c = np.array([center[0] + d * math.cos(a), center[1] + d * math.sin(a) * (1 - flat), center[2] + s * 0.5]); R = _rot(g)
        base = len(v)
        for sx in (-1, 1):
            for sy in (-1, 1):
                for sz in (-1, 1): v.append(tuple(c + R @ (np.array([sx, sy, sz]) * s * 0.5)))
        for q in ((0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)): f.append(tuple(base + i for i in q))
    me = mesh(name, v, f, False); me.materials.append(material); return obj(name, me)


def _rot(g):
    a, b, c = g.uniform(0, 6.28, 3); ca, sa, cb, sb, cc, sc = math.cos(a), math.sin(a), math.cos(b), math.sin(b), math.cos(c), math.sin(c)
    return np.array([[cb * cc, -cb * sc, sb], [sa * sb * cc + ca * sc, -sa * sb * sc + ca * cc, -sa * cb], [-ca * sb * cc + sa * sc, ca * sb * sc + sa * cc, ca * cb]])


# ------------------------------------------------------------------ labels and output
def anchor(key, point):
    """name a point in the scene; shoot() writes where it lands in the frame"""
    ANCHORS[key] = tuple(float(c) for c in point)


def _project(p):
    from bpy_extras.object_utils import world_to_camera_view
    bpy.context.view_layer.update(); c = world_to_camera_view(S, S.camera, Vector(p)); return round(float(c.x), 4), round(1 - float(c.y), 4)


def shoot(exposure=0.0, bounces=12, clamp=8.0, threshold=0.015):
    S.render.engine = 'CYCLES'; c = S.cycles; c.device = 'CPU'; c.samples = SPP; c.use_adaptive_sampling = True; c.adaptive_threshold = threshold
    c.use_denoising = True; c.denoiser = 'OPENIMAGEDENOISE'; c.max_bounces = bounces; c.transmission_bounces = bounces; c.glossy_bounces = 6; c.transparent_max_bounces = 24
    c.sample_clamp_indirect = clamp; c.volume_bounces = 2; c.caustics_reflective = False; c.caustics_refractive = False; c.blur_glossy = 0.6
    S.render.resolution_x = W; S.render.resolution_y = H; S.render.resolution_percentage = 100
    S.render.image_settings.file_format = 'OPEN_EXR'; S.render.image_settings.color_depth = '32'; S.view_settings.view_transform = 'Standard'; S.render.filepath = OUT
    S.view_settings.exposure = exposure
    json.dump({k: _project(p) for k, p in ANCHORS.items()}, open(os.path.splitext(OUT)[0] + '.anchors.json', 'w'))
    bpy.ops.render.render(write_still=True); print('DONE', OUT)


# ------------------------------------------------------------------ more parts
def _rings(prof, hx, hy):
    """a rectangular vessel from a profile [(inset from the outer wall, z), ...]: four corners per profile point"""
    v, f = [], []
    for d, z in prof:
        for sx, sy in ((-1, -1), (1, -1), (1, 1), (-1, 1)): v.append((sx * (hx - d), sy * (hy - d), z))
    for j in range(len(prof) - 1):
        for i in range(4):
            k = (i + 1) % 4; f.append((j * 4 + i, j * 4 + k, (j + 1) * 4 + k, (j + 1) * 4 + i))
    return v, f


def tank(name, size, wall=0.005, wet=None, loc=(0, 0, 0), color=(1, 1, 1), density=0.0):
    """a glass tank (outer size x, y, z) holding water `wet` deep. As with vessel(), the glass has no inner surface where
    the water touches it; that surface belongs to the water"""
    hx, hy, hz = size[0] / 2, size[1] / 2, size[2]
    top = wall + (wet or 0)
    # glass: from the waterline up the inside, over the rim, down the outside, across the bottom
    gp = [(wall, top), (wall, hz), (0.0, hz), (0.0, 0.0), (min(hx, hy), 0.0)]
    v, f = _rings(gp, hx, hy); f = [q[::-1] for q in f]
    me = mesh(name, v, f, False); me.materials.append(_glass()); o = obj(name, me, loc)
    if wet:
        wp = [(min(hx, hy), wall), (wall, wall), (wall, top), (min(hx, hy), top)]
        v, f = _rings(wp, hx, hy); me = mesh(name + '_water', v, f, False)
        me.materials.append(liquid(name + '_wet', color, density, against=1.47)); me.materials.append(liquid(name + '_top', color, density))
        for pi, poly in enumerate(me.polygons): poly.material_index = 0 if pi // 4 < 2 else 1
        lo = obj(name + '_water', me, loc); w = lo.modifiers.new('weld', 'WELD'); w.merge_threshold = 1e-6
    return o


def can_profile(r=0.033, h=0.1222):
    """a 12 fl oz drinks can: a domed foot, a straight wall, a necked top with a rolled rim and a recessed lid"""
    p = [(0.0, 0.0105), (0.016, 0.0085), (0.0235, 0.0030), (0.0250, 0.0), (0.0268, 0.0008), (0.0300, 0.0065), (r, 0.0125), (r, h - 0.0170)]
    p += [(r - 0.0016, h - 0.0115), (0.0288, h - 0.0050), (0.0278, h - 0.0018), (0.0284, h - 0.0004), (0.0276, h), (0.0262, h - 0.0006), (0.0256, h - 0.0060), (0.0235, h - 0.0066), (0.0, h - 0.0062)]
    return p


def can(name, body, loc=(0, 0, 0), rot=(0, 0, 0), band=None):
    """a sealed drinks can in a plain livery: a painted wall between a bare aluminum foot and top"""
    m, N, L = mat(name + '_m'); tc = N.new('ShaderNodeTexCoord'); sp = N.new('ShaderNodeSeparateXYZ'); L.new(tc.outputs['Object'], sp.inputs[0])
    alu = N.new('ShaderNodeBsdfPrincipled'); alu.inputs['Base Color'].default_value = (0.86, 0.87, 0.88, 1); alu.inputs['Metallic'].default_value = 1.0; alu.inputs['Roughness'].default_value = 0.26
    pt = N.new('ShaderNodeBsdfPrincipled'); pt.inputs['Roughness'].default_value = 0.22; pt.inputs['Coat Weight'].default_value = 0.6; pt.inputs['Coat Roughness'].default_value = 0.08
    pt.inputs['Metallic'].default_value = body.get('metal', 0.55)
    if band:
        st = N.new('ShaderNodeMath'); st.operation = 'GREATER_THAN'; st.inputs[1].default_value = band[1]; L.new(sp.outputs['Z'], st.inputs[0])
        en = N.new('ShaderNodeMath'); en.operation = 'LESS_THAN'; en.inputs[1].default_value = band[2]; L.new(sp.outputs['Z'], en.inputs[0])
        mm = N.new('ShaderNodeMath'); mm.operation = 'MULTIPLY'; L.new(st.outputs[0], mm.inputs[0]); L.new(en.outputs[0], mm.inputs[1])
        cm = N.new('ShaderNodeMixRGB'); cm.inputs[1].default_value = (*body['color'], 1); cm.inputs[2].default_value = (*band[0], 1); L.new(mm.outputs[0], cm.inputs[0]); L.new(cm.outputs[0], pt.inputs['Base Color'])
    else: pt.inputs['Base Color'].default_value = (*body['color'], 1)
    lo = N.new('ShaderNodeMath'); lo.operation = 'GREATER_THAN'; lo.inputs[1].default_value = 0.0128; L.new(sp.outputs['Z'], lo.inputs[0])
    hi = N.new('ShaderNodeMath'); hi.operation = 'LESS_THAN'; hi.inputs[1].default_value = 0.1222 - 0.0172; L.new(sp.outputs['Z'], hi.inputs[0])
    mk = N.new('ShaderNodeMath'); mk.operation = 'MULTIPLY'; L.new(lo.outputs[0], mk.inputs[0]); L.new(hi.outputs[0], mk.inputs[1])
    mx = N.new('ShaderNodeMixShader'); L.new(mk.outputs[0], mx.inputs[0]); L.new(alu.outputs[0], mx.inputs[1]); L.new(pt.outputs[0], mx.inputs[2]); out_node(N, L, mx.outputs[0])
    return turned(name, can_profile(), m, loc, rot, n=96)


def lcd(name, text, size=(0.060, 0.026), unit='', px=420):
    """the picture of a meter's display: dark digits on a gray-green panel, as a reflective LCD shows them"""
    from PIL import Image, ImageDraw, ImageFont
    Wp = px; Hp = int(px * size[1] / size[0]); im = Image.new('RGB', (Wp, Hp), (150, 162, 140)); d = ImageDraw.Draw(im)
    fu = ImageFont.truetype(FONT, int(Hp * 0.24)); uw = fu.getlength(unit) + (Hp * 0.08 if unit else 0); k = 0.70
    while True:
        f = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf', int(Hp * k)); tw = f.getlength(text)
        if tw + uw <= Wp * 0.92 or k < 0.3: break
        k -= 0.03
    x = (Wp - tw - uw) / 2; y = Hp * (0.5 - k * 0.58)
    d.text((x + 3, y + 3), text, font=f, fill=(128, 140, 120)); d.text((x, y), text, font=f, fill=(22, 28, 24))
    if unit: d.text((x + tw + Hp * 0.08, y + Hp * k * 0.62), unit, font=fu, fill=(22, 28, 24))
    return image(name, im)


def meter(name, reading, loc=(0, 0, 0), yaw=0.0, unit='', label=''):
    """a bench meter: a sloped case with a display that shows `reading`. Returns the point its probe lead leaves from"""
    from PIL import Image, ImageDraw, ImageFont
    e = bpy.data.objects.new(name, None); col.objects.link(e); e.location = loc; e.rotation_euler = (0, 0, yaw)
    case = pbr(name + '_case', (0.20, 0.215, 0.22), 0.40); dark = pbr(name + '_dark', (0.035, 0.037, 0.04), 0.4)
    w, dpt, hb, hf = 0.105, 0.085, 0.052, 0.022
    v = [(-w / 2, -dpt / 2, 0), (w / 2, -dpt / 2, 0), (w / 2, dpt / 2, 0), (-w / 2, dpt / 2, 0), (-w / 2, -dpt / 2, hf), (w / 2, -dpt / 2, hf), (w / 2, dpt / 2, hb), (-w / 2, dpt / 2, hb)]
    f = [(0, 3, 2, 1), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)]
    me = mesh(name + '_c', v, f, False); me.materials.append(case); c = obj(name + '_c', me, parent=e); b = c.modifiers.new('b', 'BEVEL'); b.width = 0.004; b.segments = 4
    me.shade_smooth(); c.modifiers.new('n', 'WEIGHTED_NORMAL')
    # the display, lying on the sloped top
    sl = math.atan2(hb - hf, dpt); tex = lcd(name + '_lcd', reading, unit=unit)
    m, N, L = mat(name + '_d'); t = N.new('ShaderNodeTexImage'); t.image = tex; bb = N.new('ShaderNodeBsdfPrincipled'); bb.inputs['Roughness'].default_value = 0.42; bb.inputs['Coat Weight'].default_value = 0.0
    L.new(t.outputs[0], bb.inputs['Base Color']); L.new(t.outputs[0], bb.inputs['Emission Color']); bb.inputs['Emission Strength'].default_value = 0.35; out_node(N, L, bb.outputs[0])
    dw, dh = 0.066, 0.0286; zc = (hf + hb) / 2 + 0.0012
    dv = [(-dw / 2, -dh / 2, 0), (dw / 2, -dh / 2, 0), (dw / 2, dh / 2, 0), (-dw / 2, dh / 2, 0)]
    dm = mesh(name + '_lcdm', dv, [(0, 1, 2, 3)], False, [(0, 0), (1, 0), (1, 1), (0, 1)]); dm.materials.append(m)
    obj(name + '_lcdo', dm, (0.004, -0.004, zc + 0.0006), (sl, 0, 0), parent=e)
    bz = mesh(name + '_bz', [(-dw / 2 - 0.005, -dh / 2 - 0.005, 0), (dw / 2 + 0.005, -dh / 2 - 0.005, 0), (dw / 2 + 0.005, dh / 2 + 0.005, 0), (-dw / 2 - 0.005, dh / 2 + 0.005, 0)], [(0, 1, 2, 3)], False); bz.materials.append(dark)
    obj(name + '_bzo', bz, (0.004, -0.004, zc + 0.0001), (sl, 0, 0), parent=e)
    bpy.context.view_layer.update()
    return tuple(e.matrix_world @ Vector((w / 2 - 0.012, dpt / 2 - 0.004, hb * 0.55)))


def probe(name, tip, top, lead_to, r=0.006, body=(0.06, 0.06, 0.065)):
    """an electrode: a glass stem with a dark cap, standing in a liquid from tip up to top, and its lead to a meter"""
    d = Vector(top) - Vector(tip); ln = d.length; rot = d.to_track_quat('Z', 'Y').to_euler()
    stem = pbr(name + '_stem', (0.72, 0.76, 0.78), 0.08, **{'Transmission Weight': 0.75, 'IOR': 1.47})
    prim('cylinder', stem, tuple(Vector(tip) + d * 0.36), rot, (r, r, ln * 0.36), vertices=32, radius=1, depth=2, bevel=0.0012)
    prim('cylinder', pbr(name + '_cap', body, 0.38), tuple(Vector(tip) + d * 0.86), rot, (r * 1.25, r * 1.25, ln * 0.14), vertices=32, radius=1, depth=2, bevel=0.002)
    a = Vector(top); b = Vector(lead_to); mid = (a + b) / 2; mid.z = max(a.z, b.z) + 0.035
    p1 = a + d.normalized() * 0.03; pts = [tuple(a), tuple(p1), tuple(mid), (b.x, b.y, b.z + 0.012), tuple(b)]
    return tube(name + '_lead', pts, 0.0019, pbr(name + '_wire', (0.03, 0.03, 0.032), 0.5))
