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


def lathe(prof, n=96, close=False, skip=()):
    """turn a profile [(r, z), ...] round the z axis. skip lists profile indices j whose band (from point j to j + 1) is
    left out: where a profile passes along the axis from one surface to another, that band has no area and must not exist"""
    v, uv, f = [], [], []; zt = max(p[1] for p in prof) or 1
    for (r, z) in prof:
        for i in range(n):
            a = 2 * math.pi * i / n; v.append((r * math.cos(a), r * math.sin(a), z)); uv.append((i / n, z / zt))
    for j in range(len(prof) - 1):
        if j in skip: continue
        for i in range(n):
            k = (i + 1) % n; f.append((j * n + i, j * n + k, (j + 1) * n + k, (j + 1) * n + i))
    return v, f, uv


def turned(name, prof, material, loc=(0, 0, 0), rot=(0, 0, 0), n=96, smooth=True, flip=False, skip=()):
    """a turned solid. Its faces look outward when the profile runs up the outside (from the axis at the bottom, out, up
    and back to the axis); a profile that runs up the inside and down the outside, as a vessel's does, needs flip"""
    v, f, uv = lathe(prof, n, skip=skip)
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


def liquid(name, color=(1, 1, 1), density=0.0, ior=1.333, against=1.0, haze=0.0, haze_color=(1, 1, 1), walls=None):
    """the surface of water or a solution, colored by how far light travels through it. `against` is the refractive index
    of what lies on the other side of the surface: 1 for air (the liquid's free top), the glass's index for the wall it
    wets. There the surface bends light as glass to water does, so no layer of air shows between glass and liquid.

    One body of liquid must be one material: its color is a volume, and a ray that enters through one material and leaves
    through another is never counted as having left, so everything beyond takes the liquid's color. walls names a face
    attribute (1 on the wetted wall, 0 on the free top) that picks the index per face inside the one material."""
    m, N, L = mat(name); g = N.new('ShaderNodeBsdfGlass'); g.inputs['IOR'].default_value = ior / against; g.inputs['Roughness'].default_value = 0.0
    if walls:
        at = N.new('ShaderNodeAttribute'); at.attribute_name = walls; mr = maprange(N, L, at.outputs['Fac'], ior, ior / 1.47, 0.0, 1.0); L.new(mr.outputs[0], g.inputs['IOR'])
    t = N.new('ShaderNodeBsdfTransparent'); sc = tuple(0.5 + 0.45 * c for c in color) if density else (0.93, 0.96, 0.97); t.inputs['Color'].default_value = (*sc, 1)
    lp = N.new('ShaderNodeLightPath'); mx = N.new('ShaderNodeMixShader'); L.new(lp.outputs['Is Shadow Ray'], mx.inputs[0]); L.new(g.outputs[0], mx.inputs[1]); L.new(t.outputs[0], mx.inputs[2])
    vol = None
    if density:
        va = N.new('ShaderNodeVolumeAbsorption'); va.inputs['Color'].default_value = (*color, 1); va.inputs['Density'].default_value = density; vol = va.outputs[0]
    if haze:  # a suspended solid: the liquid scatters light, so it looks cloudy
        vs = N.new('ShaderNodeVolumeScatter'); vs.inputs['Color'].default_value = (*haze_color, 1); vs.inputs['Density'].default_value = haze
        if vol is None: vol = vs.outputs[0]
        else:
            ad = N.new('ShaderNodeAddShader'); L.new(vol, ad.inputs[0]); L.new(vs.outputs[0], ad.inputs[1]); vol = ad.outputs[0]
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


def vessel(name, inner, wall=0.0014, base=0.003, lip=0.0, loc=(0, 0, 0), material=None, n=96, wet=None, color=(1, 1, 1), density=0.0, ior=1.333, meniscus=0.001, haze=0.0, haze_color=(1, 1, 1)):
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
    me.materials.append(liquid(name + '_liquid', color, density, ior, haze=haze, haze_color=haze_color, walls='wall')); wa = me.attributes.new('wall', 'FLOAT', 'FACE')
    for pi in range(len(me.polygons)): wa.data[pi].value = 1.0 if pi // n < len(side) - 1 else 0.0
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


def tank(name, size, wall=0.005, wet=None, loc=(0, 0, 0), color=(1, 1, 1), density=0.0, haze=0.0, haze_color=(1, 1, 1)):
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
        me.materials.append(liquid(name + '_water', color, density, haze=haze, haze_color=haze_color, walls='wall')); wa = me.attributes.new('wall', 'FLOAT', 'FACE')
        for pi in range(len(me.polygons)): wa.data[pi].value = 1.0 if pi // 4 < 2 else 0.0
        lo = obj(name + '_water', me, loc); w = lo.modifiers.new('weld', 'WELD'); w.merge_threshold = 1e-6
    return o


def can_profile(r=0.033, h=0.1222, rings=0):
    """a 12 fl oz drinks can: a domed foot, a straight wall, a necked top with a rolled rim and a recessed lid"""
    p = [(0.0, 0.0105), (0.016, 0.0085), (0.0235, 0.0030), (0.0250, 0.0), (0.0268, 0.0008), (0.0300, 0.0065), (r, 0.0125)]
    p += [(r, 0.0125 + (h - 0.0295) * i / (rings + 1)) for i in range(1, rings + 1)] + [(r, h - 0.0170)]   # rings: extra rows up the wall, for a wall that will be bent
    p += [(r - 0.0016, h - 0.0115), (0.0288, h - 0.0050), (0.0278, h - 0.0018), (0.0284, h - 0.0004), (0.0276, h), (0.0262, h - 0.0006), (0.0256, h - 0.0060), (0.0235, h - 0.0066), (0.0, h - 0.0062)]
    return p


def can(name, body, loc=(0, 0, 0), rot=(0, 0, 0), band=None, crush=None):
    """a sealed drinks can in a plain livery: a painted wall between a bare aluminum foot and top.
    crush = (height of the waist, its half-width, depth 0..1, lobes, twist, seed): the wall caved in by the air outside,
    as a can does when the steam in it condenses: a few deep dents with sharp ridges between them, twisted a little"""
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
    if not crush: return turned(name, can_profile(), m, loc, rot, n=96)
    o = turned(name, can_profile(rings=64), m, loc, rot, n=192); zc, w, depth, lobes, twist, seed = crush
    for v in o.data.vertices:
        x, y, z = v.co
        if math.hypot(x, y) < 1e-6: continue
        th = math.atan2(y, x); c = math.exp(-((z - zc) / w) ** 2); u = lobes / 2 * th + twist * (z - zc) / w + seed
        k = 1 - c * depth * (0.24 + 0.76 * abs(math.sin(u)) ** 0.75) + 0.022 * c * math.sin(13 * th + 3 * seed) * math.sin(230 * z + seed)
        v.co.x, v.co.y = x * k, y * k
    return o


def lcd(name, text, size=(0.060, 0.026), unit='', px=420):
    """the picture of a meter's display: dark digits on a gray-green panel, as a reflective LCD shows them"""
    from PIL import Image, ImageDraw, ImageFont
    Wp = px; Hp = int(px * size[1] / size[0]); im = Image.new('RGB', (Wp, Hp), (118, 130, 108)); d = ImageDraw.Draw(im)
    fu = ImageFont.truetype(FONT, int(Hp * 0.24)); uw = fu.getlength(unit) + (Hp * 0.08 if unit else 0); k = 0.70
    while True:
        f = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf', int(Hp * k)); tw = f.getlength(text)
        if tw + uw <= Wp * 0.92 or k < 0.3: break
        k -= 0.03
    x = (Wp - tw - uw) / 2; y = Hp * (0.5 - k * 0.58)
    d.text((x + 3, y + 3), text, font=f, fill=(100, 112, 92)); d.text((x, y), text, font=f, fill=(10, 14, 12))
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
    m, N, L = mat(name + '_d'); t = N.new('ShaderNodeTexImage'); t.image = tex; bb = N.new('ShaderNodeBsdfPrincipled'); bb.inputs['Roughness'].default_value = 0.7; bb.inputs['Coat Weight'].default_value = 0.0; bb.inputs['Specular IOR Level'].default_value = 0.04  # a matte display: no veil of glare over the digits
    L.new(t.outputs[0], bb.inputs['Base Color']); L.new(t.outputs[0], bb.inputs['Emission Color']); bb.inputs['Emission Strength'].default_value = 0.12; out_node(N, L, bb.outputs[0])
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


# ------------------------------------------------------------------ minerals, bottles, bubbles, stands, balloons
def stone(name, c0, c1, rough=0.55, metal=0.0, scale=60.0, bumpy=0.5, patch=None, coat=0.0):
    """a mineral surface: two shades mixed by a broken noise, fine pitting; patch = (color, amount) adds stains of a third shade"""
    m, N, L = mat(name); tc = N.new('ShaderNodeTexCoord'); b = N.new('ShaderNodeBsdfPrincipled')
    n1 = noise(N, L, tc.outputs['Object'], scale, 8, 0.62, 0.6); n2 = noise(N, L, tc.outputs['Object'], scale * 9, 4, 0.7)
    r = ramp(N, L, n1.outputs['Fac'], [(0.32, c0), (0.68, c1)]); last = r.outputs[0]
    if patch:
        n3 = noise(N, L, tc.outputs['Object'], scale * 0.45, 6, 0.7, 1.2); c = 0.5 + (0.5 - patch[1]) * 0.3; k = ramp(N, L, n3.outputs['Fac'], [(c - 0.05, (0, 0, 0)), (c + 0.05, (1, 1, 1))])
        mx = N.new('ShaderNodeMixRGB'); L.new(k.outputs[0], mx.inputs[0]); L.new(last, mx.inputs[1]); mx.inputs[2].default_value = (*patch[0], 1); last = mx.outputs[0]
    L.new(last, b.inputs['Base Color']); b.inputs['Metallic'].default_value = metal; b.inputs['Coat Weight'].default_value = coat
    rr = maprange(N, L, n2.outputs['Fac'], rough * 0.75, min(1.0, rough * 1.3), 0.3, 0.7); L.new(rr.outputs[0], b.inputs['Roughness'])
    bp = bump(N, L, n2.outputs['Fac'], bumpy, 0.0008); L.new(bp.outputs[0], b.inputs['Normal'])
    out_node(N, L, b.outputs[0]); return m


def rock(name, material, r, loc=(0, 0, 0), scale=(1, 1, 1), seed=1, rough=0.18, freq=1.6, sub=5, flat=0.0):
    """a lump: a sphere pushed in and out by a few octaves of noise. flat presses its underside onto the bench"""
    from mathutils import noise as mn
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=sub, radius=1.0, location=loc); o = bpy.context.object; o.name = name
    off = Vector((seed * 7.31, seed * 3.17, seed * 5.71))
    for v in o.data.vertices:
        p = v.co.copy(); d = 0.0; a = 1.0; fq = freq
        for _ in range(5): d += a * mn.noise(p * fq + off); a *= 0.5; fq *= 2.1
        q = p * (1 + rough * d); q = Vector((q.x * scale[0], q.y * scale[1], q.z * scale[2])) * r
        if flat and q.z < -r * scale[2] * (1 - flat): q.z = -r * scale[2] * (1 - flat)
        v.co = q
    o.data.shade_smooth(); o.data.materials.append(material); return o


def octahedron(name, material, a, loc=(0, 0, 0), rot=(0, 0, 0), bevel=0.0006, squash=1.0):
    """an eight-sided crystal with edge a, flat faces and slightly worn edges"""
    h = a / math.sqrt(2)
    v = [(h, 0, 0), (-h, 0, 0), (0, h, 0), (0, -h, 0), (0, 0, h * squash), (0, 0, -h * squash)]
    f = [(0, 2, 4), (2, 1, 4), (1, 3, 4), (3, 0, 4), (2, 0, 5), (1, 2, 5), (3, 1, 5), (0, 3, 5)]
    me = mesh(name, v, f, False); me.materials.append(material); o = obj(name, me, loc, rot)
    b = o.modifiers.new('b', 'BEVEL'); b.width = bevel; b.segments = 2; return o


def air(name='air_in_water'):
    """the wall of a bubble under water: light passes from water (1.333) into air"""
    m, N, L = mat(name); g = N.new('ShaderNodeBsdfGlass'); g.inputs['IOR'].default_value = 1.0 / 1.333; g.inputs['Roughness'].default_value = 0.0
    t = N.new('ShaderNodeBsdfTransparent'); lp = N.new('ShaderNodeLightPath'); mx = N.new('ShaderNodeMixShader')
    L.new(lp.outputs['Is Shadow Ray'], mx.inputs[0]); L.new(g.outputs[0], mx.inputs[1]); L.new(t.outputs[0], mx.inputs[2]); out_node(N, L, mx.outputs[0]); return m


def spheres(name, material, pts, seg=16):
    """many small spheres in one mesh: pts = [(x, y, z, r), ...]"""
    v, f = [], []
    for (x, y, z, r) in pts:
        b0 = len(v); rg = seg // 2
        for j in range(rg + 1):
            ph = math.pi * j / rg
            for i in range(seg): th = 2 * math.pi * i / seg; v.append((x + r * math.sin(ph) * math.cos(th), y + r * math.sin(ph) * math.sin(th), z + r * math.cos(ph)))
        for j in range(rg):
            for i in range(seg):
                k = (i + 1) % seg; f.append((b0 + j * seg + i, b0 + (j + 1) * seg + i, b0 + (j + 1) * seg + k, b0 + j * seg + k))
    me = mesh(name, v, f, True); me.materials.append(material); o = obj(name, me); w = o.modifiers.new('weld', 'WELD'); w.merge_threshold = 1e-7; return o


def bubbles(name, center, r, z0, z1, n, size=(0.0006, 0.0022), seed=4, top=0, rise=1.0):
    """bubbles in a liquid that stands in a round vessel: n scattered between z0 and z1 (more of them low when rise > 1),
    and `top` more floating in a ring at the surface z1"""
    g = np.random.default_rng(seed); pts = []
    for _ in range(n):
        a = g.uniform(0, 6.28); d = r * math.sqrt(g.uniform(0, 0.85)); s = g.uniform(*size); z = z0 + (z1 - z0 - 2 * s) * g.uniform(0, 1) ** rise + s
        pts.append((center[0] + d * math.cos(a), center[1] + d * math.sin(a), z, s))
    for _ in range(top):
        a = g.uniform(0, 6.28); d = r * (0.99 - abs(g.normal(0, 0.10))); s = g.uniform(size[0], size[1] * 0.8)
        pts.append((center[0] + d * math.cos(a), center[1] + d * math.sin(a), z1 - s * 0.35, s))
    return spheres(name, air(name + '_air'), pts)


def tinted(name, color, density=60.0, ior=1.47):
    """colored glass (an amber reagent bottle): clear at the surface, colored by the thickness the light crosses"""
    m, N, L = mat(name); g = N.new('ShaderNodeBsdfGlass'); g.inputs['IOR'].default_value = ior; g.inputs['Roughness'].default_value = 0.02
    t = N.new('ShaderNodeBsdfTransparent'); t.inputs['Color'].default_value = (*[0.25 + 0.5 * c for c in color], 1)
    lp = N.new('ShaderNodeLightPath'); mx = N.new('ShaderNodeMixShader'); L.new(lp.outputs['Is Shadow Ray'], mx.inputs[0]); L.new(g.outputs[0], mx.inputs[1]); L.new(t.outputs[0], mx.inputs[2])
    va = N.new('ShaderNodeVolumeAbsorption'); va.inputs['Color'].default_value = (*color, 1); va.inputs['Density'].default_value = density
    out_node(N, L, mx.outputs[0], va.outputs[0]); return m


def bottle_profile(r, h, neck_r, neck_h, shoulder=0.022, corner=0.006):
    """a reagent bottle: straight wall, round shoulder, short neck"""
    p = [(r - corner, 0.0)] + arc((r - corner, corner), corner, -math.pi / 2, 0, 8)[1:]; zs = h - neck_h - shoulder
    p.append((r, zs))
    for i in range(1, 13):
        t = i / 12; a = t * math.pi / 2; p.append((neck_r + (r - neck_r) * math.cos(a) ** 0.8, zs + shoulder * math.sin(a)))
    p.append((neck_r, h)); return p


def label(name, lines, r, z0, z1, loc=(0, 0, 0), span=0.22, yaw=0.0, px=640, ink=(26, 28, 30), bg=(246, 243, 234), border=True):
    """a paper label wrapped on a round bottle. lines = [(text, relative size, bold), ...]; they are printed as given, so
    what the label says is exactly what the scene script says"""
    from PIL import Image, ImageDraw, ImageFont
    arcw = 2 * math.pi * r * span; Wp = px; Hp = max(8, int(px * (z1 - z0) / arcw)); im = Image.new('RGB', (Wp, Hp), bg); d = ImageDraw.Draw(im)
    if border: d.rectangle([10, 10, Wp - 11, Hp - 11], outline=ink, width=4)
    tot = sum(s for _, s, _ in lines) * 1.25; y = (Hp - tot * Hp * 0.2) / 2
    for text, s, bold in lines:
        k = s * Hp * 0.2
        while True:
            f = ImageFont.truetype(FONT if bold else FONT.replace('Bold', 'Medium'), int(k))
            if f.getlength(text) <= Wp * 0.86 or k < 10: break
            k *= 0.94
        d.text(((Wp - f.getlength(text)) / 2, y), text, font=f, fill=ink); y += s * Hp * 0.2 * 1.25
    img = image(name + '_label', im); m = paper(name + '_paper', img)
    seg = 28; v, f2, uv = [], [], []; a0 = -math.pi / 2 - span * math.pi + yaw; a1 = -math.pi / 2 + span * math.pi + yaw
    for j, z in enumerate((z0, z1)):
        for i in range(seg + 1):
            a = a0 + (a1 - a0) * i / seg; v.append((r * math.cos(a), r * math.sin(a), z)); uv.append((i / seg, j))
    for i in range(seg): f2.append((i, i + 1, seg + 1 + i + 1, seg + 1 + i))
    me = mesh(name, v, f2, True, uv); me.materials.append(m); return obj(name, me, loc)


def cap(name, r, h, loc, color=(0.03, 0.03, 0.035), ribs=True):
    """a screw cap"""
    m = pbr(name + '_m', color, 0.42)
    o = turned(name, [(0.0, 0.0), (r, 0.0), (r, h - 0.0015), (r - 0.0015, h), (0.0, h)], m, loc, n=64)
    if ribs:
        for i in range(36):
            a = 2 * math.pi * i / 36; box(m, (0.0009, 0.0012, h * 0.78), (loc[0] + (r + 0.0002) * math.cos(a), loc[1] + (r + 0.0002) * math.sin(a), loc[2] + h * 0.08), (0, 0, a), bevel=0.0)
    return o


def stand(name, loc, h=0.62, arm=0.12, arm_z=0.42, rod_r=0.005, base=(0.14, 0.22, 0.012)):
    """a retort stand: a heavy base, a rod at its back, and a clamp arm reaching forward-right to hold a burette"""
    steel = metal(name + '_steel', (0.62, 0.63, 0.64), 0.32); iron = pbr(name + '_base', (0.045, 0.05, 0.055), 0.5, 0.0, 0.2)
    x, y, z = loc
    box(iron, base, (x, y, z), bevel=0.003)
    prim('cylinder', steel, (x, y + base[1] / 2 - 0.02, z + base[2] + h / 2), (0, 0, 0), (rod_r, rod_r, h / 2), vertices=32, radius=1, depth=2)
    # the boss on the rod and the arm
    box(iron, (0.022, 0.022, 0.022), (x, y + base[1] / 2 - 0.02, z + arm_z - 0.011), bevel=0.002)
    prim('cylinder', steel, (x, y + base[1] / 2 - 0.02 - arm / 2, z + arm_z), (math.pi / 2, 0, 0), (0.004, 0.004, arm / 2), vertices=24, radius=1, depth=2)
    return (x, y + base[1] / 2 - 0.02 - arm, z + arm_z)


def rubber(name, color, thin=0.0):
    """balloon rubber: glossy, a little light comes through where it is stretched"""
    return pbr(name, color, 0.28, 0.0, 0.3, **{'Subsurface Weight': 0.35 + thin, 'Subsurface Radius': (0.02, 0.008, 0.008), 'Subsurface Scale': 0.5})


def balloon(name, color, r, mouth, neck_r, drop=0.012):
    """a balloon stretched over a flask's mouth: a collar gripping the neck, a short stem, and a body of radius r above it
    (r small: a limp balloon that has barely filled)"""
    x, y, z = mouth; p = [(neck_r + 0.0012, -drop), (neck_r + 0.0016, -drop * 0.3), (neck_r + 0.0012, 0.0)]
    stem = max(0.012, r * 0.35); zc = stem + r * 0.98
    for i in range(1, 9): t = i / 8; p.append((neck_r + 0.0012 + (r * 0.34 - neck_r) * t ** 2.2 * 0.9, stem * t))
    r0 = p[-1][0]; a0 = -math.acos(min(1.0, r0 / r)) if r0 < r else 0
    for i in range(1, 33):
        a = a0 + (math.pi / 2 - a0) * i / 32; k = 1.0 + 0.10 * max(0.0, -math.sin(a))
        p.append((r * math.cos(a), zc + r * math.sin(a) * (1.06 if a > 0 else k)))
    p[-1] = (0.0, p[-1][1])
    # the roll of rubber at the collar's edge
    m = rubber(name + '_m', color); o = turned(name, p, m, (x, y, z), n=72)
    prim('torus', m, (x, y, z - drop), major_radius=neck_r + 0.0016, minor_radius=0.0011, major_segments=48, minor_segments=8)
    return o


def nail(name, material, length=0.06, r=0.0017, loc=(0, 0, 0), rot=(0, 0, 0)):
    """an iron nail lying along its own z axis: a flat head, a shank, a point"""
    p = [(0.0, 0.0), (r * 2.3, 0.0), (r * 2.3, 0.0012), (r, 0.0018), (r, length - 0.006), (0.0, length)]
    return turned(name, p, material, loc, rot, n=24)


def cubes(name, material, pts, seed=3):
    """small crystals as tumbled cubes in one mesh: pts = [(x, y, z, edge), ...]"""
    g = np.random.default_rng(seed); v, f = [], []
    for (x, y, z, s) in pts:
        R = _rot(g); base = len(v); c = np.array([x, y, z])
        for sx in (-1, 1):
            for sy in (-1, 1):
                for sz in (-1, 1): v.append(tuple(c + R @ (np.array([sx, sy, sz]) * s * 0.5)))
        for q in ((0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)): f.append(tuple(base + i for i in q))
    me = mesh(name, v, f, False); me.materials.append(material); return obj(name, me)


def clear_glass():
    """the shared clear glass material"""
    return _glass()


# ------------------------------------------------------------------ gases and vapors, balances, cups, cloth, coins
def gas(name, inner, loc=(0, 0, 0), base=0.003, color=(0.75, 0.95, 0.35), density=8.0, inset=0.0006, top=None):
    """a colored gas filling a vessel: a body just inside the glass with no surface of its own, only a color that deepens
    with the depth of gas the light crosses. inner is the vessel's inner profile; top cuts it off (under a stopper)"""
    pr = [(max(r - inset, 0.0), z + base + inset) for r, z in inner if top is None or z <= top]
    if top is not None: pr.append((max(_cut([(r, z) for r, z in inner], top)[1][0] - inset, 0.0), top + base))
    m, N, L = mat(name + '_m'); t = N.new('ShaderNodeBsdfTransparent'); va = N.new('ShaderNodeVolumeAbsorption'); va.inputs['Color'].default_value = (*color, 1); va.inputs['Density'].default_value = density
    out_node(N, L, t.outputs[0], va.outputs[0])
    return turned(name, [(0.0, pr[0][1])] + pr + [(0.0, pr[-1][1])], m, loc, n=64)


def vapor(name, center, size, color=(1, 1, 1), density=18.0, scale=22.0, seed=0.0, lift=1.0, core=0.55, bell=False):
    """steam or smoke: a box of scattering medium whose density follows a soft noise, thickest in the middle and thinning
    to nothing at the sides and upward (lift > 1 thins it faster with height). bell: a cloud that hangs in the air, thinning
    to nothing above and below its middle"""
    m, N, L = mat(name + '_m'); tc = N.new('ShaderNodeTexCoord'); mp = N.new('ShaderNodeMapping'); mp.inputs['Location'].default_value = (seed, seed * 0.7, seed * 1.3); L.new(tc.outputs['Object'], mp.inputs[0])
    n = noise(N, L, mp.outputs[0], scale, 5, 0.62, 1.6)  # object coordinates run -1..1, so scale is in features per box
    # object coordinates run -1..1 in the box: fall off from the vertical axis and with height
    sep = N.new('ShaderNodeSeparateXYZ'); L.new(tc.outputs['Object'], sep.inputs[0])
    def math_node(op, a, b=None):
        q = N.new('ShaderNodeMath'); q.operation = op
        for i, v in enumerate((a, b)):
            if v is None: continue
            if isinstance(v, (int, float)): q.inputs[i].default_value = v
            else: L.new(v, q.inputs[i])
        return q.outputs[0]
    r2 = math_node('ADD', math_node('MULTIPLY', sep.outputs[0], sep.outputs[0]), math_node('MULTIPLY', sep.outputs[1], sep.outputs[1]))
    if bell: r2 = math_node('ADD', r2, math_node('MULTIPLY', sep.outputs[2], sep.outputs[2]))  # a round cloud: distance from its middle
    rr = math_node('SQRT', r2)
    sm = N.new('ShaderNodeMapRange'); sm.interpolation_type = 'SMOOTHSTEP'; sm.inputs['From Min'].default_value = core * 0.25; sm.inputs['From Max'].default_value = 1.0
    sm.inputs['To Min'].default_value = 1.0; sm.inputs['To Max'].default_value = 0.0; L.new(rr, sm.inputs['Value']); side = sm.outputs[0]
    up = math_node('POWER', math_node('SUBTRACT', 1.0, math_node('MULTIPLY', math_node('ADD', sep.outputs[2], 1.0), 0.5)), lift)
    if bell: up = 1.0
    cut = ramp(N, L, n.outputs['Fac'], [(0.36, (0, 0, 0)), (0.66, (1, 1, 1))])
    d = math_node('MULTIPLY', math_node('MULTIPLY', math_node('MULTIPLY', cut.outputs[0], side), up), density)
    vs = N.new('ShaderNodeVolumeScatter'); vs.inputs['Color'].default_value = (*color, 1); vs.inputs['Anisotropy'].default_value = 0.3; L.new(d, vs.inputs['Density'])
    out_node(N, L, None, vs.outputs[0])
    o = prim('cube', m, center, scale=(size[0] / 2, size[1] / 2, size[2] / 2), smooth=False, size=2); o.visible_shadow = False; return o


def balance(name, reading, loc=(0, 0, 0), pan_r=0.062, size=(0.170, 0.200, 0.040), yaw=0.0):
    """a digital balance: a low case, a round steel pan, a display on the sloped front that shows `reading`.
    Returns the height of the pan's top above loc"""
    e = bpy.data.objects.new(name, None); col.objects.link(e); e.location = loc; e.rotation_euler = (0, 0, yaw)
    w, dp, h = size; case = pbr(name + '_case', (0.30, 0.31, 0.32), 0.42); dark = pbr(name + '_dark', (0.03, 0.032, 0.035), 0.4)
    front = 0.052; hf = 0.014
    v = [(-w / 2, -dp / 2, 0), (w / 2, -dp / 2, 0), (w / 2, dp / 2, 0), (-w / 2, dp / 2, 0), (-w / 2, -dp / 2, hf), (w / 2, -dp / 2, hf), (w / 2, -dp / 2 + front, h), (-w / 2, -dp / 2 + front, h), (w / 2, dp / 2, h), (-w / 2, dp / 2, h)]
    f = [(0, 3, 2, 1), (0, 1, 5, 4), (4, 5, 6, 7), (7, 6, 8, 9), (1, 2, 8, 6, 5), (3, 0, 4, 7, 9), (2, 3, 9, 8)]
    me = mesh(name + '_c', v, f, False); me.materials.append(case); c = obj(name + '_c', me, parent=e); b = c.modifiers.new('b', 'BEVEL'); b.width = 0.003; b.segments = 3
    sl = math.atan2(h - hf, front); dw, dh = 0.074, 0.030; tex = lcd(name + '_lcd', reading, size=(dw, dh))
    m, N, L = mat(name + '_d'); t = N.new('ShaderNodeTexImage'); t.image = tex; bb = N.new('ShaderNodeBsdfPrincipled'); bb.inputs['Roughness'].default_value = 0.7; bb.inputs['Specular IOR Level'].default_value = 0.04
    L.new(t.outputs[0], bb.inputs['Base Color']); L.new(t.outputs[0], bb.inputs['Emission Color']); bb.inputs['Emission Strength'].default_value = 0.12; out_node(N, L, bb.outputs[0])
    yc = -dp / 2 + front / 2; zc = (hf + h) / 2
    for nm, ww, hh, mm, lift, uv in ((name + '_bz', dw + 0.010, dh + 0.010, dark, 0.0006, None), (name + '_lcdo', dw, dh, m, 0.0012, [(0, 0), (1, 0), (1, 1), (0, 1)])):
        dm = mesh(nm, [(-ww / 2, -hh / 2, 0), (ww / 2, -hh / 2, 0), (ww / 2, hh / 2, 0), (-ww / 2, hh / 2, 0)], [(0, 1, 2, 3)], False, uv); dm.materials.append(mm)
        obj(nm, dm, (0, yc - lift * math.sin(sl), zc + lift * math.cos(sl)), (sl, 0, 0), parent=e)
    steel = metal(name + '_pan', (0.74, 0.75, 0.76), 0.22, brushed=0.4)
    py = front / 2
    pn = turned(name + '_pan', [(0.0, 0.0), (pan_r - 0.002, 0.0), (pan_r, 0.0016), (pan_r, 0.0032), (pan_r - 0.0012, 0.0042), (0.0, 0.0042)], steel, (0, py, h + 0.006), n=96); pn.parent = e
    st = prim('cylinder', dark, (0, py, h + 0.003), (0, 0, 0), (0.012, 0.012, 0.003), vertices=24, radius=1, depth=2); st.parent = e
    bpy.context.view_layer.update()
    return h + 0.006 + 0.0042, tuple(e.matrix_world @ Vector((0, py, h + 0.0102)))


def handle(name, material, top, bottom, out=0.03, r=0.004, axis=(1, 0, 0)):
    """a jug or mug handle: a thick loop from top to bottom, standing out from the wall along axis"""
    a = Vector(axis).normalized(); t = Vector(top); b = Vector(bottom); mid = (t + b) / 2
    return tube(name, [tuple(t - a * 0.002), tuple(t + a * out * 0.85 + Vector((0, 0, 0.004))), tuple(mid + a * out), tuple(b + a * out * 0.7), tuple(b - a * 0.002)], r, material, res=8)


def ice(name, pts, seed=1):
    """ice cubes: pts = [(x, y, z, edge, tilt), ...]. Clear at the faces, clouded toward the middle"""
    m, N, L = mat(name + '_m'); tc = N.new('ShaderNodeTexCoord'); g = N.new('ShaderNodeBsdfGlass'); g.inputs['IOR'].default_value = 1.31; g.inputs['Roughness'].default_value = 0.04
    n = noise(N, L, tc.outputs['Object'], 60, 4, 0.6); bp = bump(N, L, n.outputs['Fac'], 0.25, 0.0006); L.new(bp.outputs[0], g.inputs['Normal'])
    t = N.new('ShaderNodeBsdfTransparent'); t.inputs['Color'].default_value = (0.9, 0.93, 0.95, 1); lp = N.new('ShaderNodeLightPath'); mx = N.new('ShaderNodeMixShader')
    L.new(lp.outputs['Is Shadow Ray'], mx.inputs[0]); L.new(g.outputs[0], mx.inputs[1]); L.new(t.outputs[0], mx.inputs[2])
    vs = N.new('ShaderNodeVolumeScatter'); n2 = noise(N, L, tc.outputs['Object'], 25, 4, 0.6); d = maprange(N, L, n2.outputs['Fac'], 0.0, 55.0, 0.45, 0.8); L.new(d.outputs[0], vs.inputs['Density'])
    out_node(N, L, mx.outputs[0], vs.outputs[0]); g2 = np.random.default_rng(seed); out = []
    for i, (x, y, z, s, tilt) in enumerate(pts):
        o = prim('cube', m, (x, y, z), (g2.uniform(-tilt, tilt), g2.uniform(-tilt, tilt), g2.uniform(0, 3.14)), (s / 2, s / 2, s / 2 * g2.uniform(0.8, 1.0)), bevel=s * 0.16, segs=4, size=2); o.name = '%s%d' % (name, i); out.append(o)
    return out


def cloth(name, color, weave=900.0, depth=0.0004, print_im=None, print_size=(0.08, 0.03), print_at=(0, 0), ink=(0.03, 0.05, 0.16)):
    """canvas: a matte woven surface. print_im (a white-on-black picture of the lettering) is stamped on the side that
    faces the camera (the -y side), print_size wide and tall in meters, centered at print_at (x, z) of the object"""
    m, N, L = mat(name); tc = N.new('ShaderNodeTexCoord'); b = N.new('ShaderNodeBsdfPrincipled'); b.inputs['Roughness'].default_value = 0.92; b.inputs['Sheen Weight'].default_value = 0.3
    w1 = N.new('ShaderNodeTexWave'); w1.inputs['Scale'].default_value = weave; w1.bands_direction = 'X'; L.new(tc.outputs['Object'], w1.inputs['Vector'])
    w2 = N.new('ShaderNodeTexWave'); w2.inputs['Scale'].default_value = weave; w2.bands_direction = 'Z'; L.new(tc.outputs['Object'], w2.inputs['Vector'])
    mxw = N.new('ShaderNodeMath'); mxw.operation = 'MAXIMUM'; L.new(w1.outputs['Fac'], mxw.inputs[0]); L.new(w2.outputs['Fac'], mxw.inputs[1])
    n = noise(N, L, tc.outputs['Object'], 40, 5, 0.6); r = ramp(N, L, n.outputs['Fac'], [(0.3, tuple(c * 0.82 for c in color)), (0.7, tuple(min(1, c * 1.08) for c in color))]); last = r.outputs[0]
    if print_im is not None:
        sx = N.new('ShaderNodeSeparateXYZ'); L.new(tc.outputs['Object'], sx.inputs[0]); cx = N.new('ShaderNodeCombineXYZ')
        def lin(src, c0, size):
            q = N.new('ShaderNodeMapRange'); q.clamp = False; q.inputs['From Min'].default_value = c0 - size / 2; q.inputs['From Max'].default_value = c0 + size / 2; L.new(src, q.inputs['Value']); return q.outputs[0]
        L.new(lin(sx.outputs[0], print_at[0], print_size[0]), cx.inputs[0]); L.new(lin(sx.outputs[2], print_at[1], print_size[1]), cx.inputs[1])
        t = N.new('ShaderNodeTexImage'); t.image = print_im; t.extension = 'CLIP'; L.new(cx.outputs[0], t.inputs['Vector'])
        front = N.new('ShaderNodeMath'); front.operation = 'LESS_THAN'; front.inputs[1].default_value = 0.0; L.new(sx.outputs[1], front.inputs[0])
        k = N.new('ShaderNodeMath'); k.operation = 'MULTIPLY'; L.new(t.outputs[0], k.inputs[0]); L.new(front.outputs[0], k.inputs[1])
        mx = N.new('ShaderNodeMixRGB'); L.new(k.outputs[0], mx.inputs[0]); L.new(last, mx.inputs[1]); mx.inputs[2].default_value = (*ink, 1); last = mx.outputs[0]
    L.new(last, b.inputs['Base Color']); bp = bump(N, L, mxw.outputs[0], 0.5, depth); L.new(bp.outputs[0], b.inputs['Normal'])
    out_node(N, L, b.outputs[0]); return m


def lettering(name, text, px=(1024, 384)):
    """white lettering on black, for cloth(print_im=...)"""
    from PIL import Image, ImageDraw, ImageFont
    im = Image.new('RGB', px, (0, 0, 0)); d = ImageDraw.Draw(im); k = px[1] * 0.8
    while True:
        f = ImageFont.truetype(FONT, int(k))
        if f.getlength(text) <= px[0] * 0.94 or k < 12: break
        k *= 0.95
    bb = d.textbbox((0, 0), text, font=f); d.text(((px[0] - (bb[2] - bb[0])) / 2 - bb[0], (px[1] - (bb[3] - bb[1])) / 2 - bb[1]), text, font=f, fill=(255, 255, 255))
    return image(name, im)


def coin(name, material, r=0.010605, t=0.00195, loc=(0, 0, 0), rot=(0, 0, 0)):
    """a coin (a US nickel by default: 21.21 mm across, 1.95 mm thick): a raised rim round a slightly sunk field"""
    rim = r * 0.93
    return turned(name, [(0.0, 0.0003), (rim, 0.0003), (rim + 0.0002, 0.0), (r - 0.0002, 0.0), (r, 0.0002), (r, t - 0.0002), (r - 0.0002, t), (rim + 0.0002, t), (rim, t - 0.0003), (0.0, t - 0.0003)], material, loc, rot, n=96)


# ------------------------------------------------------------------ out of doors
def outdoors(elev=5.0, turn=200.0, strength=0.05, dust=1.0, ground=(0.030, 0.026, 0.016), fill=0.0, level=0.0):
    """open country in place of the laboratory: a physical sky with the sun elev degrees up and turn degrees round, and
    flat ground to the horizon at height level. fill: a weak soft light from the camera's side, as the bright half of the sky gives"""
    w = bpy.data.worlds.new('Sky'); w.use_nodes = True; S.world = w; wn, wl = w.node_tree.nodes, w.node_tree.links; wn.clear()
    sky = wn.new('ShaderNodeTexSky'); sky.sky_type = 'MULTIPLE_SCATTERING'; sky.sun_elevation = math.radians(elev); sky.sun_rotation = math.radians(turn); sky.aerosol_density = dust
    bg = wn.new('ShaderNodeBackground'); bg.inputs['Strength'].default_value = strength; wl.new(sky.outputs[0], bg.inputs['Color'])
    wo = wn.new('ShaderNodeOutputWorld'); wl.new(bg.outputs[0], wo.inputs['Surface'])
    m, N, L = mat('ground'); tc = N.new('ShaderNodeTexCoord'); b = N.new('ShaderNodeBsdfPrincipled'); b.inputs['Roughness'].default_value = 0.95
    n = noise(N, L, tc.outputs['Object'], 0.9, 8, 0.65); r = ramp(N, L, n.outputs['Fac'], [(0.3, tuple(c * 0.6 for c in ground)), (0.7, tuple(min(1, c * 1.5) for c in ground))]); L.new(r.outputs[0], b.inputs['Base Color'])
    n2 = noise(N, L, tc.outputs['Object'], 90, 5, 0.7); bp = bump(N, L, n2.outputs['Fac'], 0.8, 0.01); L.new(bp.outputs[0], b.inputs['Normal']); out_node(N, L, b.outputs[0])
    prim('plane', m, (0, 0, level), size=1, scale=(4000, 4000, 1), smooth=False)
    if fill: area('skyfill', (-1.5, -4.0, 2.5), (0, 0, 0.2), (4.0, 3.0), fill, (0.75, 0.85, 1.0))


def extrude(name, outline, x0, x1, material, loc=(0, 0, 0), rot=(0, 0, 0), smooth=False):
    """a bar of constant section: outline is the section's (y, z) points in order round it, run from x0 to x1"""
    n = len(outline); v = [(x0, y, z) for y, z in outline] + [(x1, y, z) for y, z in outline]
    f = [(i, (i + 1) % n, n + (i + 1) % n, n + i) for i in range(n)] + [tuple(range(n - 1, -1, -1)), tuple(range(n, 2 * n))]
    me = mesh(name, v, f, smooth); me.materials.append(material); return obj(name, me, loc, rot)


def rail_section(h=0.168, base=0.070, head=0.035, web=0.008):
    """the section of a flat-bottomed rail (about 115 lb/yd: 168 mm tall, 140 mm foot, 70 mm head)"""
    half = [(base, 0.0), (base, 0.011), (0.022, 0.026), (web, 0.042), (web, h - 0.048), (head, h - 0.036), (head, h - 0.009), (head - 0.007, h - 0.002), (0.0, h)]
    return half + [(-y, z) for y, z in reversed(half[:-1])]


def gravel(name, material, n, box_, size=(0.02, 0.045), seed=5, height=None):
    """crushed stone: n angular lumps scattered over the rectangle box_ = (x0, x1, y0, y1), each resting at height(x, y)
    (a function; 0 if none) and sunk a third into it. One mesh, so thousands cost little"""
    g = np.random.default_rng(seed); bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1, radius=1.0); o = bpy.context.object
    bv = np.array([tuple(p.co) for p in o.data.vertices]); bf = [tuple(p.vertices) for p in o.data.polygons]; bpy.data.objects.remove(o)
    v, f = [], []
    for _ in range(n):
        x = g.uniform(box_[0], box_[1]); y = g.uniform(box_[2], box_[3]); s = g.uniform(*size) / 2; R = _rot(g)
        p = bv * (1 + g.normal(0, 0.16, (len(bv), 1))) * (np.array([1.0, g.uniform(0.6, 1.0), g.uniform(0.45, 0.85)]) * s)
        z = (height(x, y) if height else 0.0) + s * 0.25 * g.uniform(0.2, 1.4)
        base = len(v); v.extend(map(tuple, p @ R.T + np.array([x, y, z]))); f.extend(tuple(base + i for i in q) for q in bf)
    me = mesh(name, v, f, False); me.materials.append(material); return obj(name, me)


def glowing(name, color=(1.0, 0.42, 0.08), strength=60.0):
    """white-hot or red-hot material: it gives off its own light"""
    m, N, L = mat(name); e = N.new('ShaderNodeEmission'); e.inputs['Color'].default_value = (*color, 1); e.inputs['Strength'].default_value = strength; out_node(N, L, e.outputs[0]); return m


def fire(name, center, size, color=(1.0, 0.45, 0.10), strength=30.0, smoke=6.0, scale=1.4, seed=0.0, lift=1.2):
    """flame and lit smoke: a box of medium that glows where it is dense and scatters light everywhere, thinning upward"""
    m, N, L = mat(name + '_m'); tc = N.new('ShaderNodeTexCoord'); mp = N.new('ShaderNodeMapping'); mp.inputs['Location'].default_value = (seed, seed * 0.7, seed * 1.3); L.new(tc.outputs['Object'], mp.inputs[0])
    n = noise(N, L, mp.outputs[0], scale, 6, 0.65, 2.2); sep = N.new('ShaderNodeSeparateXYZ'); L.new(tc.outputs['Object'], sep.inputs[0])
    def mn(op, a, b=None):
        q = N.new('ShaderNodeMath'); q.operation = op
        for i, x in enumerate((a, b)):
            if x is None: continue
            if isinstance(x, (int, float)): q.inputs[i].default_value = x
            else: L.new(x, q.inputs[i])
        return q.outputs[0]
    rr = mn('SQRT', mn('ADD', mn('MULTIPLY', sep.outputs[0], sep.outputs[0]), mn('MULTIPLY', sep.outputs[1], sep.outputs[1])))
    h = mn('MULTIPLY', mn('ADD', sep.outputs[2], 1.0), 0.5)                                   # 0 at the bottom of the box, 1 at its top
    wide = mn('ADD', 0.30, mn('MULTIPLY', h, 0.70))                                           # the plume widens as it rises
    sm = N.new('ShaderNodeMapRange'); sm.interpolation_type = 'SMOOTHSTEP'; sm.inputs['From Min'].default_value = 0.15; sm.inputs['From Max'].default_value = 1.0
    sm.inputs['To Min'].default_value = 1.0; sm.inputs['To Max'].default_value = 0.0; L.new(mn('DIVIDE', rr, wide), sm.inputs['Value'])
    cut = ramp(N, L, n.outputs['Fac'], [(0.34, (0, 0, 0)), (0.68, (1, 1, 1))])
    body = mn('MULTIPLY', mn('MULTIPLY', cut.outputs[0], sm.outputs[0]), mn('POWER', mn('SUBTRACT', 1.0, h), lift))
    hot = mn('MULTIPLY', body, mn('POWER', mn('SUBTRACT', 1.0, h), 3.0))                      # only the base burns
    vs = N.new('ShaderNodeVolumeScatter'); vs.inputs['Color'].default_value = (0.72, 0.70, 0.68, 1); vs.inputs['Anisotropy'].default_value = 0.2; L.new(mn('MULTIPLY', body, smoke), vs.inputs['Density'])
    em = N.new('ShaderNodeEmission'); em.inputs['Color'].default_value = (*color, 1); L.new(mn('MULTIPLY', hot, strength), em.inputs['Strength'])
    ad = N.new('ShaderNodeAddShader'); L.new(vs.outputs[0], ad.inputs[0]); L.new(em.outputs[0], ad.inputs[1]); out_node(N, L, None, ad.outputs[0])
    o = prim('cube', m, center, scale=(size[0] / 2, size[1] / 2, size[2] / 2), smooth=False, size=2); o.visible_shadow = False; return o


def sparks(name, origin, n, speed=(0.25, 0.9), cone=(20, 80), size=0.0022, color=(1.0, 0.55, 0.15), strength=140.0, seed=2, turn=(0, 360)):
    """sparks thrown from a point: short bright streaks along the arcs they fly (cone: degrees up from level, lowest to highest)"""
    g = np.random.default_rng(seed); m = glowing(name + '_m', color, strength); pts = []
    for _ in range(n):
        az = math.radians(g.uniform(*turn)); el = math.radians(g.uniform(*cone)); sp = g.uniform(*speed); t = g.uniform(0.05, 1.0)
        vx, vy, vz = sp * math.cos(el) * math.cos(az), sp * math.cos(el) * math.sin(az), sp * math.sin(el)
        r = size * g.uniform(0.6, 1.2); nb = int(g.uniform(0.012, 0.030) * sp / r) + 2   # a streak: the spark's path during the exposure, as overlapping beads thinning to the tail
        for k in range(nb):
            tt = t * 0.45 - k * r * 0.9 / max(sp, 0.2)
            if tt <= 0: break
            pts.append((origin[0] + vx * tt, origin[1] + vy * tt, max(0.004, origin[2] + vz * tt - 4.9 * tt * tt), r * (1 - 0.75 * k / nb)))
    return spheres(name, m, pts, seg=6)


def bent_tube(name, pts, r, material, bend=0.012, res=8):
    """a tube run through pts in straight lengths with a tight rounded bend at each corner, as glass tube is bent"""
    P = [Vector(p) for p in pts]; out = [P[0]]
    for a, b, c in zip(P, P[1:], P[2:]):
        d0 = min(bend, (b - a).length * 0.45); d1 = min(bend, (c - b).length * 0.45); p0 = b + (a - b).normalized() * d0; p1 = b + (c - b).normalized() * d1
        out += [p0] + [((1 - t) ** 2) * p0 + 2 * t * (1 - t) * b + (t ** 2) * p1 for t in (0.25, 0.5, 0.75)] + [p1]
    out.append(P[-1])
    cu = bpy.data.curves.new(name, 'CURVE'); cu.dimensions = '3D'; sp = cu.splines.new('POLY'); sp.points.add(len(out) - 1)
    for p, c in zip(sp.points, out): p.co = (*c, 1.0)
    cu.bevel_depth = r; cu.bevel_resolution = res; cu.use_fill_caps = True; o = bpy.data.objects.new(name, cu); col.objects.link(o); cu.materials.append(material); return o


def night(sky=(0.0035, 0.0055, 0.013), stars=0.5, water=True, shore=1000.0, seed=3):
    """a clear night over still water: a dark sky with stars, a lake to the far shore, and a line of trees there, all of
    it lit only by what the scene itself gives off"""
    w = bpy.data.worlds.new('Night'); w.use_nodes = True; S.world = w; N, L = w.node_tree.nodes, w.node_tree.links; N.clear()
    tc = N.new('ShaderNodeTexCoord'); n = noise(N, L, tc.outputs['Generated'], 420, 2, 0.5); r = ramp(N, L, n.outputs['Fac'], [(0.735, (0, 0, 0)), (0.76, (1, 1, 1))])
    sp = N.new('ShaderNodeSeparateXYZ'); L.new(tc.outputs['Generated'], sp.inputs[0]); up = maprange(N, L, sp.outputs[2], 1.9, 0.55, 0.0, 1.0)   # the sky is a little lighter toward the horizon
    mul = N.new('ShaderNodeMath'); mul.operation = 'MULTIPLY'; L.new(r.outputs[0], mul.inputs[0]); mul.inputs[1].default_value = stars
    b1 = N.new('ShaderNodeBackground'); b1.inputs['Color'].default_value = (*sky, 1); L.new(up.outputs[0], b1.inputs['Strength'])
    b2 = N.new('ShaderNodeBackground'); b2.inputs['Color'].default_value = (0.85, 0.9, 1.0, 1); L.new(mul.outputs[0], b2.inputs['Strength'])
    ad = N.new('ShaderNodeAddShader'); L.new(b1.outputs[0], ad.inputs[0]); L.new(b2.outputs[0], ad.inputs[1]); wo = N.new('ShaderNodeOutputWorld'); L.new(ad.outputs[0], wo.inputs['Surface'])
    if water:
        m, N, L = mat('lake'); tc = N.new('ShaderNodeTexCoord'); mp = N.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (0.05, 0.6, 1.0); L.new(tc.outputs['Object'], mp.inputs[0])
        b = N.new('ShaderNodeBsdfPrincipled'); b.inputs['Base Color'].default_value = (0.002, 0.004, 0.007, 1); b.inputs['Roughness'].default_value = 0.035; b.inputs['IOR'].default_value = 1.333
        nn = noise(N, L, mp.outputs[0], 1.0, 4, 0.55, 0.4); bp = bump(N, L, nn.outputs['Fac'], 0.55, 0.25); L.new(bp.outputs[0], b.inputs['Normal']); out_node(N, L, b.outputs[0])
        prim('plane', m, (0, 0, 0), size=1, scale=(60000, 60000, 1), smooth=False)
    if not shore: return
    g = np.random.default_rng(seed); dark = pbr('trees', (0.0035, 0.005, 0.003), 0.95); pts = []; x = -shore * 1.1
    while x < shore * 1.1:
        r_ = g.uniform(5.0, 11.0); pts.append((x, shore + g.uniform(0, 30), g.uniform(4.0, 13.0), r_)); x += r_ * g.uniform(0.5, 1.2)
    spheres('treeline', dark, pts, seg=10); box(dark, (shore * 2.4, 60.0, 6.0), (0, shore + 20, 0), bevel=0.0)


def burst(name, center, radius, color, n=110, stage=1.0, droop=0.18, trail=0.42, head=0.9, strength=38.0, seed=1, cut=0.0):
    """one firework shell after it opens: n stars flung out evenly in all directions, each a bright head with the trail
    it has drawn behind it. stage: how far open (0..1.3; past 1 the stars have slowed and begun to fall, so droop shows).
    cut: the share of stars that have already burned out"""
    g = np.random.default_rng(seed); heads, tails = [], []
    for i in range(n):
        if g.uniform() < cut: continue
        z = 1 - 2 * (i + 0.5) / n; rr = math.sqrt(1 - z * z); a = i * 2.399963 + g.normal(0, 0.05); d = np.array([rr * math.cos(a), rr * math.sin(a), z]); k = g.uniform(0.86, 1.06)
        def at(s): return np.array(center) + d * radius * k * (1 - math.exp(-2.2 * s)) / (1 - math.exp(-2.2)) - np.array([0, 0, droop * radius * s * s])
        s1 = stage; s0 = max(0.02, stage - trail * g.uniform(0.75, 1.1)); m_ = 26
        tails.append([(*at(s0 + (s1 - s0) * j / m_), head * (0.06 + 0.50 * (j / m_) ** 1.6)) for j in range(m_ + 1)])   # the trail: thin where it began, widest at the star
        p = at(s1); heads.append((p[0], p[1], p[2], head * 0.80))
    spheres(name + '_h', glowing(name + '_hm', tuple(min(1.0, c * 0.6 + 0.4) for c in color), strength * 2.0), heads, seg=6)
    cu = bpy.data.curves.new(name + '_t', 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = 1.0; cu.bevel_resolution = 1
    for tl in tails:
        sp = cu.splines.new('POLY'); sp.points.add(len(tl) - 1)
        for q, (x, y, z, r_) in zip(sp.points, tl): q.co = (x, y, z, 1.0); q.radius = r_
    o = bpy.data.objects.new(name + '_t', cu); col.objects.link(o); cu.materials.append(glowing(name + '_tm', color, strength))


def blades(name, material, clumps, seed=1):
    """water plants with ribbon leaves: clumps = [(x, y, z, leaves, height, width), ...]; each leaf rises from the clump's
    foot, leans outward and curls a little at its tip"""
    g = np.random.default_rng(seed); v, f = [], []; K = 14
    for (x, y, z, n, h, w) in clumps:
        for _ in range(n):
            a = g.uniform(0, 6.28); lean = g.uniform(0.05, 0.42) * h; hh = h * g.uniform(0.55, 1.05); ww = w * g.uniform(0.7, 1.2); ph = g.uniform(0, 6.28); tw = g.uniform(-1.2, 1.2)
            bx, by = x + g.normal(0, 0.006), y + g.normal(0, 0.006); base = len(v)
            for k in range(K + 1):
                t = k / K; cx = bx + lean * math.cos(a) * t * t + 0.004 * math.sin(5 * t + ph); cy = by + lean * math.sin(a) * t * t + 0.004 * math.cos(4 * t + ph); cz = z + hh * (t - 0.12 * t ** 3)
                q = a + math.pi / 2 + tw * t; half = ww / 2 * (1 - 0.75 * t ** 2.5)
                v += [(cx - half * math.cos(q), cy - half * math.sin(q), cz), (cx + half * math.cos(q), cy + half * math.sin(q), cz)]
            f += [(base + 2 * k, base + 2 * k + 1, base + 2 * k + 3, base + 2 * k + 2) for k in range(K)]
    me = mesh(name, v, f, True); me.materials.append(material); return obj(name, me)


def sun(direction, strength=6.0, color=(1.0, 0.97, 0.92), angle=0.6):
    """sunlight arriving along direction (a vector from the sun toward the scene)"""
    ld = bpy.data.lights.new('sun', 'SUN'); ld.energy = strength; ld.color = color; ld.angle = math.radians(angle); o = bpy.data.objects.new('sun', ld); col.objects.link(o)
    o.rotation_euler = Vector(direction).normalized().to_track_quat('-Z', 'Y').to_euler(); return o


def planet(name, center, radius, c_light, c_dark, cap=(0.80, 0.80, 0.78), air=(0.85, 0.55, 0.36), air_depth=0.012, air_density=1.0, seed=0.0):
    """a rocky planet seen from orbit: light plains and darker regions in broad irregular patches, finer mottling, a pale
    polar cap, and a thin dusty atmosphere that shows as a soft bright rim"""
    m, N, L = mat(name + '_m'); tc = N.new('ShaderNodeTexCoord'); mp = N.new('ShaderNodeMapping'); mp.inputs['Location'].default_value = (seed, seed * 1.7, seed * 0.6); L.new(tc.outputs['Object'], mp.inputs[0])
    b = N.new('ShaderNodeBsdfPrincipled'); b.inputs['Roughness'].default_value = 0.9
    n1 = noise(N, L, mp.outputs[0], 1.7, 9, 0.62, 1.4); n2 = noise(N, L, mp.outputs[0], 15.0, 8, 0.7, 0.5)   # object coordinates: the sphere's radius is 1
    mxn = N.new('ShaderNodeMath'); mxn.operation = 'MULTIPLY_ADD'; mxn.inputs[1].default_value = 0.72; L.new(n1.outputs['Fac'], mxn.inputs[0]); mu = N.new('ShaderNodeMath'); mu.operation = 'MULTIPLY'; mu.inputs[1].default_value = 0.28
    L.new(n2.outputs['Fac'], mu.inputs[0]); L.new(mu.outputs[0], mxn.inputs[2]); r = ramp(N, L, mxn.outputs[0], [(0.36, c_dark), (0.50, tuple((a + b_) / 2 for a, b_ in zip(c_light, c_dark))), (0.62, c_light)])
    sp = N.new('ShaderNodeSeparateXYZ'); L.new(tc.outputs['Object'], sp.inputs[0]); pole = maprange(N, L, sp.outputs[2], 0.0, 1.0, 0.90, 0.955)
    pn = N.new('ShaderNodeMath'); pn.operation = 'MULTIPLY'; L.new(pole.outputs[0], pn.inputs[0]); L.new(maprange(N, L, n2.outputs['Fac'], 0.55, 1.0, 0.3, 0.6).outputs[0], pn.inputs[1])
    mx = N.new('ShaderNodeMixRGB'); L.new(pn.outputs[0], mx.inputs[0]); L.new(r.outputs[0], mx.inputs[1]); mx.inputs[2].default_value = (*cap, 1); L.new(mx.outputs[0], b.inputs['Base Color'])
    bp = bump(N, L, n2.outputs['Fac'], 0.25, radius * 0.003); L.new(bp.outputs[0], b.inputs['Normal']); out_node(N, L, b.outputs[0])
    prim('uv_sphere', m, center, scale=(radius, radius, radius), radius=1, segments=256, ring_count=128)
    am, N, L = mat(name + '_air'); vs = N.new('ShaderNodeVolumeScatter'); vs.inputs['Color'].default_value = (*air, 1); vs.inputs['Density'].default_value = air_density / radius * 0.9; vs.inputs['Anisotropy'].default_value = 0.35
    tr = N.new('ShaderNodeBsdfTransparent'); out_node(N, L, tr.outputs[0], vs.outputs[0]); ra = radius * (1 + air_depth)
    o = prim('uv_sphere', am, center, scale=(ra, ra, ra), radius=1, segments=256, ring_count=128); o.visible_shadow = False


def frame_point(cam_pos, look, fov_deg, u, v, depth, aspect=2.0):
    """the point in the scene that lies at frame position (u, v) (fractions from the left and from the top) and at the
    given distance along the camera's axis"""
    C = Vector(cam_pos); f = (Vector(look) - C).normalized(); r = f.cross(Vector((0, 0, 1))).normalized(); up = r.cross(f); t = math.tan(math.radians(fov_deg) / 2)
    return C + depth * (f + (2 * u - 1) * t * aspect * r + (1 - 2 * v) * t * up)


def revolve(name, section, a0, a1, material, n=96, loc=(0, 0, 0), smooth=True):
    """a turned part with a piece cut out of it: the closed section [(r, z), ...] swept round the axis from angle a0 to
    a1 (degrees), with a flat face at each cut"""
    k = len(section); v, f = [], []
    for i in range(n + 1):
        a = math.radians(a0 + (a1 - a0) * i / n)
        for r, z in section: v.append((r * math.cos(a), r * math.sin(a), z))
    for i in range(n):
        for j in range(k): f.append((i * k + j, i * k + (j + 1) % k, (i + 1) * k + (j + 1) % k, (i + 1) * k + j))
    f += [tuple(range(k - 1, -1, -1)), tuple(n * k + j for j in range(k))]
    me = mesh(name, v, f, smooth); me.materials.append(material); o = obj(name, me, loc)
    e = o.modifiers.new('e', 'EDGE_SPLIT'); e.split_angle = math.radians(40); return o


def tiles(name, size=0.10, color=(0.24, 0.24, 0.23), grout=(0.10, 0.10, 0.095), axis='xz'):
    """glazed wall tiles in a square grid"""
    m, N, L = mat(name); tc = N.new('ShaderNodeNewGeometry'); mp = N.new('ShaderNodeMapping'); L.new(tc.outputs['Position'], mp.inputs[0])   # by position in the scene, so the grid is in meters whatever carries it
    if axis == 'xz': mp.inputs['Rotation'].default_value = (math.pi / 2, 0, 0)
    br = N.new('ShaderNodeTexBrick'); br.offset = 0.0; br.inputs['Scale'].default_value = 1.0; br.inputs['Mortar Size'].default_value = size * 0.02; br.inputs['Mortar Smooth'].default_value = 0.3
    br.inputs['Brick Width'].default_value = size; br.inputs['Row Height'].default_value = size; br.inputs['Color1'].default_value = (*color, 1); br.inputs['Color2'].default_value = (*color, 1); br.inputs['Mortar'].default_value = (*grout, 1)
    L.new(mp.outputs[0], br.inputs['Vector']); b = N.new('ShaderNodeBsdfPrincipled'); L.new(br.outputs['Color'], b.inputs['Base Color'])
    rr = maprange(N, L, br.outputs['Fac'], 0.07, 0.8); L.new(rr.outputs[0], b.inputs['Roughness']); b.inputs['Coat Weight'].default_value = 0.5
    bp = bump(N, L, br.outputs['Fac'], 0.6, -0.0008); L.new(bp.outputs[0], b.inputs['Normal']); out_node(N, L, b.outputs[0]); return m


def pond(name, rings=(), color=(0.008, 0.013, 0.010), size=400.0, wavelength=0.11, reach=0.55, height=0.006):
    """still water seen from its bank: a dark mirror, with rings spreading from each point in rings = [(x, y, phase)]"""
    m, N, L = mat(name); geo = N.new('ShaderNodeNewGeometry'); b = N.new('ShaderNodeBsdfPrincipled'); b.inputs['Base Color'].default_value = (*color, 1); b.inputs['Roughness'].default_value = 0.015; b.inputs['IOR'].default_value = 1.333
    def mn(op, a, b_=None):
        q = N.new('ShaderNodeMath'); q.operation = op
        for i, x in enumerate((a, b_)):
            if x is None: continue
            if isinstance(x, (int, float)): q.inputs[i].default_value = x
            else: L.new(x, q.inputs[i])
        return q.outputs[0]
    total = None
    for (x, y, ph) in rings:
        d = N.new('ShaderNodeVectorMath'); d.operation = 'DISTANCE'; L.new(geo.outputs['Position'], d.inputs[0]); d.inputs[1].default_value = (x, y, 0.0)
        wave = mn('MULTIPLY', mn('SINE', mn('SUBTRACT', mn('MULTIPLY', d.outputs['Value'], 2 * math.pi / wavelength), ph)), mn('POWER', 2.718, mn('MULTIPLY', d.outputs['Value'], -1.0 / reach)))
        total = wave if total is None else mn('ADD', total, wave)
    n = noise(N, L, geo.outputs['Position'], 0.6, 3, 0.5); slow = mn('MULTIPLY', n.outputs['Fac'], 0.25)       # the faint swell any pond has
    h = slow if total is None else mn('ADD', total, slow)
    bp = N.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = 1.0; bp.inputs['Distance'].default_value = height; L.new(h, bp.inputs['Height']); L.new(bp.outputs[0], b.inputs['Normal'])
    out_node(N, L, b.outputs[0]); return prim('plane', m, (0, 0, 0), size=1, scale=(size, size, 1), smooth=False)
