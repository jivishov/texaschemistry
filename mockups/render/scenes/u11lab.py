"""Lesson 1.1, the safety scene of "Spot the safety equipment and the hazards": a school chemistry laboratory seen from
the aisle. Left to right, as the lesson's drawing has them: a safety shower with its pull handle, a fire extinguisher on
the wall, an eyewash station at the end of the bench, a hot plate that is on with an uncapped bottle of ethanol beside
it, a student behind the bench pouring into a beaker of blue liquid with the splash goggles pushed up on the forehead, a
drink on the bench, a backpack on the floor of the aisle, and a fume hood. Sizes are real, with the equipment at the
large end of what a school buys so that it shows: bench 0.95 m high, shower head at 2.0 to 2.1 m, a 1 m hood 2.27 m tall, a 20 lb extinguisher, a 2.5 L bottle, a 2 L beaker,
student 1.69 m. The room is kept narrow (4.3 m across the frame) for the same reason. The anchors s1 to s8 are where the page puts its eight numbered spots."""
import sys, os, math
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
from studio import *
from PIL import Image, ImageDraw, ImageFont
from mathutils import Matrix

WALL_Y, CEIL, BT = 2.40, 2.85, 0.95          # back wall, ceiling, bench top
g = np.random.default_rng(7)


def nodes_pos(N, L, scale=(1, 1, 1), rot=(0, 0, 0)):
    ge = N.new('ShaderNodeNewGeometry'); mp = N.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = scale; mp.inputs['Rotation'].default_value = rot
    L.new(ge.outputs['Position'], mp.inputs[0]); return mp.outputs[0]


def wall_paint():
    """painted concrete block: 40 x 20 cm blocks in running bond under a coat of semi-gloss paint"""
    m, N, L = mat('wall'); p = nodes_pos(N, L, rot=(math.pi / 2, 0, 0)); b = N.new('ShaderNodeBsdfPrincipled')
    br = N.new('ShaderNodeTexBrick'); br.offset = 0.5; br.inputs['Scale'].default_value = 1.0; br.inputs['Mortar Size'].default_value = 0.006; br.inputs['Mortar Smooth'].default_value = 0.6
    br.inputs['Brick Width'].default_value = 0.40; br.inputs['Row Height'].default_value = 0.20; L.new(p, br.inputs['Vector'])
    n = noise(N, L, p, 3.0, 5, 0.6); r = ramp(N, L, n.outputs['Fac'], [(0.3, (0.36, 0.44, 0.44)), (0.7, (0.42, 0.50, 0.495))]); L.new(r.outputs[0], b.inputs['Base Color'])
    b.inputs['Roughness'].default_value = 0.42
    n2 = noise(N, L, p, 260, 4, 0.7); mx = N.new('ShaderNodeMath'); mx.operation = 'MULTIPLY_ADD'; mx.inputs[1].default_value = -3.0; L.new(br.outputs['Fac'], mx.inputs[0]); L.new(n2.outputs['Fac'], mx.inputs[2])
    bp = bump(N, L, mx.outputs[0], 0.5, 0.0012); L.new(bp.outputs[0], b.inputs['Normal']); out_node(N, L, b.outputs[0]); return m


def floor_vct():
    """vinyl composition tile, 30.5 cm, speckled, waxed"""
    m, N, L = mat('floor'); p = nodes_pos(N, L); b = N.new('ShaderNodeBsdfPrincipled')
    br = N.new('ShaderNodeTexBrick'); br.offset = 0.0; br.inputs['Scale'].default_value = 1.0; br.inputs['Mortar Size'].default_value = 0.0012; br.inputs['Mortar Smooth'].default_value = 0.2
    br.inputs['Brick Width'].default_value = 0.305; br.inputs['Row Height'].default_value = 0.305; br.inputs['Color1'].default_value = (0.50, 0.48, 0.43, 1); br.inputs['Color2'].default_value = (0.44, 0.43, 0.39, 1)
    br.inputs['Mortar'].default_value = (0.10, 0.10, 0.09, 1); L.new(p, br.inputs['Vector'])
    n = noise(N, L, p, 900, 2, 0.5); r = ramp(N, L, n.outputs['Fac'], [(0.35, (0.55, 0.55, 0.55)), (0.5, (1, 1, 1)), (0.68, (1.25, 1.2, 1.1))])
    mu = N.new('ShaderNodeMixRGB'); mu.blend_type = 'MULTIPLY'; mu.inputs[0].default_value = 1.0; L.new(br.outputs['Color'], mu.inputs[1]); L.new(r.outputs[0], mu.inputs[2]); L.new(mu.outputs[0], b.inputs['Base Color'])
    n3 = noise(N, L, p, 6, 4, 0.6); rr = maprange(N, L, n3.outputs['Fac'], 0.16, 0.34, 0.3, 0.7); L.new(rr.outputs[0], b.inputs['Roughness']); b.inputs['Coat Weight'].default_value = 0.35; b.inputs['Coat Roughness'].default_value = 0.12
    bp = bump(N, L, br.outputs['Fac'], 0.25, -0.0004); L.new(bp.outputs[0], b.inputs['Normal']); out_node(N, L, b.outputs[0]); return m


def maple(name='maple'):
    """cabinet fronts: maple veneer with the grain running up, under a clear coat"""
    m, N, L = mat(name); tc = N.new('ShaderNodeTexCoord'); mp = N.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (9.0, 9.0, 0.7); L.new(tc.outputs['Object'], mp.inputs[0])
    n = noise(N, L, mp.outputs[0], 3.0, 7, 0.62, 1.6); b = N.new('ShaderNodeBsdfPrincipled')
    r = ramp(N, L, n.outputs['Fac'], [(0.28, (0.40, 0.25, 0.115)), (0.55, (0.52, 0.34, 0.165)), (0.8, (0.60, 0.42, 0.22))]); L.new(r.outputs[0], b.inputs['Base Color'])
    b.inputs['Roughness'].default_value = 0.34; b.inputs['Coat Weight'].default_value = 0.3; b.inputs['Coat Roughness'].default_value = 0.15
    bp = bump(N, L, n.outputs['Fac'], 0.06, 0.0003); L.new(bp.outputs[0], b.inputs['Normal']); out_node(N, L, b.outputs[0]); return m


def sheet(name, tint=(1, 1, 1), gloss=0.10, rough=0.03, body=0.0, body_color=(0.8, 0.88, 0.95)):
    """a thin clear sheet with one surface: mostly see-through, a little mirror, and (body) some milky plastic"""
    m, N, L = mat(name); t = N.new('ShaderNodeBsdfTransparent'); t.inputs['Color'].default_value = (*tint, 1); gl = N.new('ShaderNodeBsdfGlossy'); gl.inputs['Roughness'].default_value = rough
    fr = N.new('ShaderNodeFresnel'); fr.inputs['IOR'].default_value = 1.5; ad = N.new('ShaderNodeMath'); ad.operation = 'ADD'; ad.inputs[1].default_value = gloss; ad.use_clamp = True; L.new(fr.outputs[0], ad.inputs[0])
    mx = N.new('ShaderNodeMixShader'); L.new(ad.outputs[0], mx.inputs[0]); L.new(t.outputs[0], mx.inputs[1]); L.new(gl.outputs[0], mx.inputs[2]); last = mx.outputs[0]
    if body:
        d = N.new('ShaderNodeBsdfPrincipled'); d.inputs['Base Color'].default_value = (*body_color, 1); d.inputs['Roughness'].default_value = 0.3
        m2 = N.new('ShaderNodeMixShader'); m2.inputs[0].default_value = body; L.new(last, m2.inputs[1]); L.new(d.outputs[0], m2.inputs[2]); last = m2.outputs[0]
    out_node(N, L, last); return m


def glow(name, color, strength):
    m, N, L = mat(name); e = N.new('ShaderNodeEmission'); e.inputs['Color'].default_value = (*color, 1); e.inputs['Strength'].default_value = strength; out_node(N, L, e.outputs[0]); return m


def cyl(material, a, b, r, verts=32, bevel=0.0):
    """a cylinder from point a to point b"""
    a, b = Vector(a), Vector(b); d = b - a; o = prim('cylinder', material, tuple((a + b) / 2), scale=(r, r, d.length / 2), bevel=bevel, vertices=verts, radius=1, depth=2)
    o.rotation_euler = d.to_track_quat('Z', 'Y').to_euler(); return o


def ball(material, loc, scale, rot=(0, 0, 0), seg=32):
    return prim('uv_sphere', material, loc, rot, scale, segments=seg, ring_count=seg // 2, radius=1)


def wrapped(name, im, r, z0, z1, loc, span=0.3, yaw=0.0):
    """a printed label wrapped on a round body, facing the camera"""
    m = paper(name + '_paper', image(name, im)); seg = 28; v, f2, uv = [], [], []; a0 = -math.pi / 2 - span * math.pi + yaw; a1 = -math.pi / 2 + span * math.pi + yaw
    for j, z in enumerate((z0, z1)):
        for i in range(seg + 1):
            a = a0 + (a1 - a0) * i / seg; v.append((r * math.cos(a), r * math.sin(a), z)); uv.append((i / seg, j))
    for i in range(seg): f2.append((i, i + 1, seg + 1 + i + 1, seg + 1 + i))
    me = mesh(name, v, f2, True, uv); me.materials.append(m); return obj(name, me, loc)


def flame_diamond(d, cx, cy, s):
    """the GHS flame pictogram, drawn here: a red diamond, a black flame over a bar"""
    d.polygon([(cx, cy - s), (cx + s, cy), (cx, cy + s), (cx - s, cy)], fill=(255, 255, 255), outline=(216, 35, 31), width=max(3, int(s * 0.15)))
    k = s / 50
    fl = [(1, -30), (6, -18), (14, -8), (15, 4), (10, 12), (0, 13), (-10, 12), (-15.5, 4), (-13, -6), (-9, -12), (-6, -7), (-4, -18)]
    d.polygon([(cx + x * k, cy + y * k) for x, y in fl], fill=(0, 0, 0))
    d.ellipse([cx - 6 * k, cy - 2 * k, cx + 7 * k, cy + 12.5 * k], fill=(255, 255, 255)); d.polygon([(cx - 5.5 * k, cy + 4 * k), (cx - 1 * k, cy - 8 * k), (cx + 6 * k, cy + 3 * k)], fill=(255, 255, 255))
    d.rectangle([cx - 16 * k, cy + 16 * k, cx + 16 * k, cy + 21 * k], fill=(0, 0, 0))


def made(): return set(col.objects)


def grow(start, pivot, k):
    """everything made since start grows by the factor k about the point pivot (the place where it stands or hangs)"""
    e = bpy.data.objects.new('grow', None); col.objects.link(e); e.location = pivot
    for o in [o for o in col.objects if o not in start and o is not e and o.parent is None and o.type != 'LIGHT']:
        o.parent = e; o.matrix_parent_inverse = Matrix.Translation(-Vector(pivot))
    e.scale = (k, k, k)


# ------------------------------------------------------------------ the room
steel = metal('steel', (0.62, 0.63, 0.64), 0.30); chrome = metal('chrome', (0.80, 0.81, 0.82), 0.10, scratch=0.05)
black = pbr('black', (0.012, 0.012, 0.014), 0.45); epoxy = bench_material('slate'); wood = maple()
green = pbr('green', (0.012, 0.26, 0.055), 0.32, coat=0.3); red = pbr('red', (0.52, 0.012, 0.010), 0.22, coat=0.6)
white_metal = pbr('white_metal', (0.60, 0.59, 0.55), 0.42, coat=0.2); liner = pbr('liner', (0.74, 0.74, 0.72), 0.6)

prim('plane', floor_vct(), (0, -3.0, 0), size=1, scale=(9, 12, 1), smooth=False)
prim('plane', wall_paint(), (0, WALL_Y, CEIL / 2), (math.pi / 2, 0, 0), size=1, scale=(9, CEIL, 1), smooth=False)
plain = pbr('plain_wall', (0.60, 0.63, 0.61), 0.6)
for sx in (-1, 1): prim('plane', plain, (sx * 4.0, -3.0, CEIL / 2), (math.pi / 2, 0, math.pi / 2), size=1, scale=(12, CEIL, 1), smooth=False)
fw = prim('plane', plain, (0, -6.0, CEIL / 2), (math.pi / 2, 0, 0), size=1, scale=(9, CEIL, 1), smooth=False); fw.visible_camera = False
prim('plane', pbr('ceil', (0.72, 0.72, 0.70), 0.9), (0, -3.0, CEIL), (math.pi, 0, 0), size=1, scale=(9, 12, 1), smooth=False)
box(black, (8.0, 0.012, 0.10), (0, WALL_Y - 0.006, 0), bevel=0.003)                       # rubber base along the wall
# a surface raceway with outlets along the back wall
race = pbr('raceway', (0.50, 0.50, 0.47), 0.45); box(race, (2.15, 0.03, 0.07), (0.075, WALL_Y - 0.015, 1.20), bevel=0.004)
for x in (-0.75, -0.2, 0.33, 1.0): box(pbr('outlet%d' % int(x * 10), (0.72, 0.72, 0.68), 0.4), (0.07, 0.006, 0.045), (x, WALL_Y - 0.033, 1.2125), bevel=0.002)

# light: ceiling panels (out of frame) and daylight from windows in the left wall
for x in (-2.6, -0.9, 0.9, 2.6):
    for y in (-4.2, -1.6, 1.0):
        area('ceil%d%d' % (x * 10, y * 10), (x, y, CEIL - 0.02), (x, y, 0), (0.6, 1.2), 13, (1.0, 0.97, 0.92), spread=2.6)
area('window', (-3.95, -1.2, 1.75), (0.0, 0.6, 1.2), (4.5, 1.6), 190, (0.92, 0.96, 1.0), spread=2.4)
area('front', (0.4, -5.6, 1.9), (0.3, 1.0, 1.2), (4.0, 1.6), 26, (1.0, 0.97, 0.93), spread=2.0).visible_camera = False
w = bpy.data.worlds.new('W'); w.use_nodes = True; S.world = w; wn, wl = w.node_tree.nodes, w.node_tree.links; wn.clear()
bg = wn.new('ShaderNodeBackground'); bg.inputs['Color'].default_value = (0.5, 0.55, 0.6, 1); bg.inputs['Strength'].default_value = 0.02; wl.new(bg.outputs[0], wn.new('ShaderNodeOutputWorld').inputs['Surface'])

# ------------------------------------------------------------------ 1. the safety shower
XS, YS = -1.70, 1.50
galv = metal('galv', (0.55, 0.57, 0.58), 0.38, scratch=0.4)
cyl(galv, (XS, YS, 2.13), (XS, YS, CEIL), 0.024)
box(galv, (0.07, 0.07, 0.09), (XS, YS, 2.50), bevel=0.006)                                   # the valve
cyl(steel, (XS, YS, 2.545), (XS + 0.24, YS, 2.545), 0.007); ball(steel, (XS + 0.24, YS, 2.545), (0.011, 0.011, 0.011))   # its lever
g0 = made(); turned('shower_head', [(0.0, 0.095), (0.030, 0.095), (0.042, 0.075), (0.140, 0.010), (0.152, 0.0), (0.143, 0.0), (0.035, 0.040), (0.0, 0.040)], green, (XS, YS, 2.04), flip=True); grow(g0, (XS, YS, 2.135), 1.3)
cyl(steel, (XS + 0.24, YS, 2.545), (XS + 0.24, YS, 1.66), 0.006)                            # the pull rod
tri = [(XS + 0.24, YS, 1.66), (XS + 0.145, YS, 1.47), (XS + 0.335, YS, 1.47), (XS + 0.24, YS, 1.66)]
for a, b in zip(tri, tri[1:]): cyl(steel, a, b, 0.008)
for p in tri[:3]: ball(steel, p, (0.008, 0.008, 0.008))
box(pbr('zone', (0.03, 0.30, 0.09), 0.5), (1.0, 1.0, 0.002), (XS, YS, 0.0), bevel=0.0)          # the marked floor under it
cyl(steel, (XS, YS, 0.0), (XS, YS, 0.006), 0.075)                                            # the drain
anchor('s1', (XS, YS, 2.225))

# ------------------------------------------------------------------ 2. the fire extinguisher on the wall
XE, YE, ZE = -1.18, WALL_Y - 0.095, 0.92; g0 = made()
turned('ext', [(0.0, 0.0), (0.056, 0.0), (0.070, 0.012), (0.070, 0.355), (0.066, 0.385), (0.046, 0.42), (0.024, 0.438), (0.024, 0.452), (0.0, 0.452)], red, (XE, YE, ZE))
cyl(black, (XE, YE, ZE + 0.452), (XE, YE, ZE + 0.492), 0.024)                                 # the valve head
box(steel, (0.022, 0.13, 0.008), (XE, YE - 0.055, ZE + 0.492), bevel=0.002)                   # carrying handle
box(black, (0.024, 0.14, 0.008), (XE, YE - 0.06, ZE + 0.522), (math.radians(-12), 0, 0), bevel=0.002)   # the lever
cyl(pbr('gauge', (0.85, 0.85, 0.80), 0.3), (XE, YE - 0.022, ZE + 0.470), (XE, YE - 0.030, ZE + 0.470), 0.017)
tube('ext_hose', [(XE + 0.022, YE, ZE + 0.470), (XE + 0.085, YE - 0.01, ZE + 0.440), (XE + 0.098, YE - 0.02, ZE + 0.30), (XE + 0.086, YE - 0.03, ZE + 0.13)], 0.011, pbr('hose', (0.015, 0.015, 0.017), 0.5))
cyl(black, (XE + 0.086, YE - 0.03, ZE + 0.14), (XE + 0.080, YE - 0.035, ZE + 0.06), 0.015)
im = Image.new('RGB', (520, 620), (238, 236, 226)); d = ImageDraw.Draw(im); f = ImageFont.truetype(FONT, 120)
d.rectangle([0, 0, 519, 150], fill=(206, 34, 28)); d.text((260 - f.getlength('ABC') / 2, 8), 'ABC', font=f, fill=(255, 255, 255))
for i, c in enumerate(((60, 120, 60), (200, 60, 40), (50, 90, 170))):   # the three class pictograms as plain blocks
    d.rounded_rectangle([40 + i * 155, 190, 170 + i * 155, 320], 14, fill=c)
for i in range(5): d.rectangle([40, 360 + i * 46, 480 - (i % 2) * 90, 376 + i * 46], fill=(60, 62, 64))
wrapped('ext_label', im, 0.0706, ZE + 0.10, ZE + 0.30, (XE, YE, 0), span=0.26)
box(steel, (0.05, 0.02, 0.50), (XE, WALL_Y - 0.012, ZE + 0.0), bevel=0.002)                   # the wall bracket
cyl(steel, (XE, YE, ZE + 0.33), (XE, YE, ZE + 0.35), 0.0725)                                  # its strap
grow(g0, (XE, WALL_Y, ZE), 1.3)
anchor('s2', (XE, WALL_Y, ZE + 0.55 * 1.3 + 0.13))

# ------------------------------------------------------------------ the bench
BX0, BX1, BY0, BY1 = -0.95, 1.08, 0.45, 1.20; BXC = (BX0 + BX1) / 2; BYC = (BY0 + BY1) / 2
box(epoxy, (BX1 - BX0 + 0.06, BY1 - BY0 + 0.05, 0.03), (BXC, BYC, BT - 0.03), bevel=0.004)
box(wood, (BX1 - BX0, BY1 - BY0 - 0.03, BT - 0.13), (BXC, BYC, 0.10), bevel=0.002)
box(black, (BX1 - BX0 - 0.02, BY1 - BY0 - 0.12, 0.10), (BXC, BYC, 0.0), bevel=0.0)             # the toe space
nu = 3; uw = (BX1 - BX0) / nu
for i in range(nu):
    xc = BX0 + uw * (i + 0.5); yf = BY0 + 0.015 - 0.011
    box(wood, (uw - 0.008, 0.02, 0.145), (xc, yf, 0.765), bevel=0.003)                         # a drawer
    cyl(steel, (xc - 0.05, yf - 0.035, 0.84), (xc + 0.05, yf - 0.035, 0.84), 0.0045)
    for sx in (-1, 1): cyl(steel, (xc + sx * 0.05, yf - 0.01, 0.84), (xc + sx * 0.05, yf - 0.035, 0.84), 0.0045)
    for sx in (-1, 1):                                                                         # two doors
        box(wood, (uw / 2 - 0.007, 0.02, 0.635), (xc + sx * uw / 4, yf, 0.12), bevel=0.003)
        cyl(steel, (xc + sx * 0.03, yf - 0.035, 0.60), (xc + sx * 0.03, yf - 0.035, 0.70), 0.0045)
        for z in (0.60, 0.70): cyl(steel, (xc + sx * 0.03, yf - 0.01, z), (xc + sx * 0.03, yf - 0.035, z), 0.0045)

# ------------------------------------------------------------------ 3. the eyewash station at the end of the bench
EX, EY = -0.83, 0.86; g0 = made()
cyl(chrome, (EX, EY, BT), (EX, EY, BT + 0.012), 0.036); tube('eye_post', [(EX, EY, BT), (EX, EY, BT + 0.15), (EX + 0.025, EY, BT + 0.205), (EX + 0.10, EY, BT + 0.215)], 0.0125, chrome)
cyl(chrome, (EX, EY - 0.02, BT + 0.10), (EX, EY - 0.06, BT + 0.10), 0.008); box(steel, (0.06, 0.004, 0.075), (EX, EY - 0.062, BT + 0.065), bevel=0.001)   # the push flag
turned('eye_bowl', [(0.0, 0.0), (0.03, 0.0), (0.13, 0.045), (0.136, 0.052), (0.128, 0.052), (0.03, 0.012), (0.0, 0.012)], green, (EX + 0.19, EY, BT + 0.165), flip=True)
cyl(chrome, (EX + 0.10, EY, BT + 0.215), (EX + 0.28, EY, BT + 0.215), 0.011)                  # the yoke
for hx in (EX + 0.125, EX + 0.255):
    cyl(chrome, (hx, EY, BT + 0.215), (hx, EY, BT + 0.245), 0.011); cyl(green, (hx, EY, BT + 0.245), (hx, EY, BT + 0.262), 0.027, bevel=0.004)
    ball(pbr('eyecap%d' % int(hx * 1000), (0.80, 0.62, 0.02), 0.35, coat=0.3), (hx, EY, BT + 0.262), (0.026, 0.026, 0.012))   # dust caps
grow(g0, (EX, EY, BT), 1.25)
anchor('s3', (EX + 0.19 * 1.25, EY, BT + 0.275 * 1.25 + 0.13))

# ------------------------------------------------------------------ 4. the hot plate, on, and the open ethanol bottle
HX, HY = -0.27, 0.84; g0 = made()
box(pbr('hp_body', (0.63, 0.63, 0.60), 0.4, coat=0.2), (0.21, 0.24, 0.085), (HX, HY, BT), bevel=0.01)
box(pbr('hp_top', (0.80, 0.80, 0.78), 0.18, coat=0.5), (0.18, 0.18, 0.012), (HX, HY + 0.02, BT + 0.085), bevel=0.003)
box(black, (0.19, 0.004, 0.055), (HX, HY - 0.121, BT + 0.012), bevel=0.001)                    # the control panel
cyl(pbr('knob', (0.03, 0.03, 0.035), 0.35), (HX + 0.045, HY - 0.123, BT + 0.04), (HX + 0.045, HY - 0.145, BT + 0.04), 0.019, bevel=0.003)
cyl(pbr('knob2', (0.03, 0.03, 0.035), 0.35), (HX - 0.01, HY - 0.123, BT + 0.04), (HX - 0.01, HY - 0.145, BT + 0.04), 0.019, bevel=0.003)
ball(glow('hp_lamp', (1.0, 0.10, 0.03), 8.0), (HX - 0.065, HY - 0.124, BT + 0.04), (0.007, 0.004, 0.007))                # the red "hot" lamp
box(glow('hp_hot', (1.0, 0.25, 0.08), 0.12), (0.10, 0.10, 0.0006), (HX, HY + 0.02, BT + 0.0972), bevel=0.0)                 # the surface, glowing a little
tube('hp_cord', [(HX + 0.06, HY + 0.12, BT + 0.03), (HX + 0.15, HY + 0.30, BT + 0.006), (HX + 0.4, HY + 0.33, BT + 0.006)], 0.004, black)
grow(g0, (HX, HY, BT), 1.25)
ETX, ETY = 0.01, 0.80; g0 = made()
vessel('ethanol', bottle_profile(0.036, 0.165, 0.0135, 0.022), wall=0.0016, loc=(ETX, ETY, BT), wet=0.092, color=(0.97, 0.98, 1.0), density=0.4, ior=1.361)
im = Image.new('RGB', (640, 520), (250, 249, 244)); d = ImageDraw.Draw(im); f1 = ImageFont.truetype(FONT, 104); f2 = ImageFont.truetype(FONT, 56)
d.rectangle([8, 8, 631, 511], outline=(30, 32, 34), width=5); d.text((320 - f1.getlength('ETHANOL') / 2, 26), 'ETHANOL', font=f1, fill=(22, 24, 26))
flame_diamond(d, 170, 320, 118); d.text((320, 240), '95%', font=f1, fill=(22, 24, 26)); d.text((320, 370), 'DANGER', font=f2, fill=(200, 30, 26))
wrapped('eth_label', im, 0.0378, BT + 0.028, BT + 0.118, (ETX, ETY, 0), span=0.30)
cap('eth_cap', 0.0165, 0.02, (ETX + 0.085, ETY - 0.07, BT), color=(0.75, 0.75, 0.72))        # its cap, lying off
grow(g0, (ETX, ETY, BT), 1.7)
anchor('s4', (ETX, ETY, BT + 0.165 * 1.7 + 0.13))

# ------------------------------------------------------------------ 5. the student, pouring, goggles pushed up
PX, PY = 0.66, 1.50
skin = pbr('skin', (0.40, 0.225, 0.14), 0.50, **{'Subsurface Weight': 1.0, 'Subsurface Radius': (1.0, 0.36, 0.20), 'Subsurface Scale': 0.006})
coat = cloth('coat', (0.80, 0.80, 0.78), weave=1500.0, depth=0.00025); shirt = cloth('shirt', (0.10, 0.20, 0.42), weave=1500.0, depth=0.0002)
hairm = pbr('hair', (0.018, 0.012, 0.009), 0.38, **{'Sheen Weight': 0.6}); dark = pbr('lash', (0.02, 0.012, 0.01), 0.3)
SQ = 0.60                                                                                      # the torso is this deep, front to back, for its width
torso_prof = [(0.0, 0.70), (0.195, 0.70), (0.200, 0.90), (0.198, 1.10), (0.196, 1.24), (0.190, 1.31), (0.176, 1.350), (0.140, 1.386), (0.095, 1.412), (0.064, 1.432), (0.058, 1.455), (0.0, 1.455)]
t = turned('torso', torso_prof, coat, (PX, PY, 0)); t.scale = (1.0, SQ, 1.0)
def chest(x, z, out=0.0):
    """a point on the front of the coat"""
    r = np.interp(z, [p[1] for p in torso_prof[1:-1]], [p[0] for p in torso_prof[1:-1]]); dx = max(-0.98, min(0.98, (x - PX) / r)); return (x, PY - SQ * r * math.sqrt(1 - dx * dx) - out, z)
def patch(name, pts, material, thick=0.005):
    me = mesh(name, pts, [tuple(range(len(pts)))], smooth=False); me.materials.append(material); o = obj(name, me); so = o.modifiers.new('s', 'SOLIDIFY'); so.thickness = thick; so.offset = 1.0; return o
patch('shirt_v', [chest(PX - 0.066, 1.428, 0.004), chest(PX, 1.215, 0.004), chest(PX + 0.066, 1.428, 0.004)], shirt, 0.004)
for sx in (-1, 1):   # the lapels and the collar
    patch('lapel%d' % sx, [chest(PX + sx * 0.064, 1.430, 0.010), chest(PX + sx * 0.004, 1.205, 0.012), chest(PX + sx * 0.100, 1.325, 0.010)], coat, 0.006)
tube('placket', [chest(PX + 0.008, 1.225, 0.002), chest(PX + 0.008, 1.10, 0.002), chest(PX + 0.008, 0.96, 0.002)], 0.0022, pbr('seam', (0.52, 0.52, 0.50), 0.8))
for z in (1.17, 1.07): cyl(pbr('button%d' % int(z * 100), (0.70, 0.70, 0.67), 0.3, coat=0.4), chest(PX - 0.012, z, 0.001), chest(PX - 0.012, z, 0.006), 0.008)
patch('pocket', [chest(PX + 0.075, 1.250, 0.003), chest(PX + 0.075, 1.165, 0.003), chest(PX + 0.150, 1.165, 0.003), chest(PX + 0.150, 1.250, 0.003)], coat, 0.003)
cyl(skin, (PX - 0.008, PY - 0.012, 1.40), (PX - 0.026, PY - 0.040, 1.530), 0.046)                 # the neck

# the pouring arm (the student's right, on the left of the picture) and the small beaker in its hand
BKX, BKY = 0.25, 1.03                                                                           # the beaker on the bench
tilt = math.radians(62); ax = Vector((-math.sin(tilt), 0.0, math.cos(tilt)))                   # the small beaker's axis, mouth to the left
Bc = Vector((BKX + 0.075, BKY, BT + 0.265)); e_back = Vector((0, 1, 0)); e_up = ax.cross(Vector((0, -1, 0))).normalized(); RB = 0.026
sm = vessel('pour_beaker', beaker_profile(RB - 0.0014, 0.062), lip=0.0015, wet=None)
sm.rotation_euler = ax.to_track_quat('Z', 'Y').to_euler(); sm.location = tuple(Bc - ax * 0.031)
lip = Bc + ax * 0.031 - e_up * (RB * 0.95)                                                     # where it pours from
blue = liquid('pour', (0.10, 0.36, 0.95), 55.0)
tube('stream', [tuple(lip + ax * 0.002), tuple(lip + Vector((-0.012, 0, -0.03))), (BKX + 0.030, BKY, BT + 0.19), (BKX + 0.028, BKY, BT + 0.10)], 0.0030, blue)
wrist = Bc + e_back * (RB + 0.034) + Vector((0.055, 0.02, -0.012)); elbow = Vector((PX - 0.235, PY - 0.18, 1.105)); shoulder = Vector((PX - 0.150, PY - 0.01, 1.335))
def limb(a, b, c, r=0.046):   # upper arm, elbow, forearm: a sleeve with a joint, not a hose
    cyl(coat, tuple(a), tuple(b), r); ball(coat, tuple(b), (r, r, r)); cyl(coat, tuple(b), tuple(c), r * 0.92); ball(coat, tuple(a), (r * 1.06, r * 1.06, r * 1.0))
limb(shoulder, elbow, wrist)
palm = Bc + e_back * (RB + 0.017) + Vector((0.012, 0, 0))
ball(skin, tuple(palm), (0.045, 0.020, 0.042)); ball(skin, tuple((palm + wrist) / 2), (0.030, 0.026, 0.028))
for k, s in enumerate((-0.021, -0.007, 0.007, 0.021)):   # four fingers round the front of the beaker, the thumb underneath
    pts = [tuple(Bc + ax * s + (RB + 0.0075) * (math.cos(a) * e_back + math.sin(a) * e_up)) for a in np.radians(np.linspace(25, 205 - 6 * abs(k - 1.5), 7))]
    tube('finger%d' % k, pts, 0.0082, skin)
tube('thumb', [tuple(Bc + ax * -0.012 + (RB + 0.008) * (math.cos(a) * e_back + math.sin(a) * e_up)) for a in np.radians(np.linspace(-20, -150, 6))], 0.0095, skin)
# the other arm, the hand resting on the bench
sh2 = Vector((PX + 0.150, PY - 0.01, 1.335)); el2 = Vector((PX + 0.215, PY - 0.12, 1.115)); wr2 = Vector((PX + 0.19, PY - 0.375, 0.995))
limb(sh2, el2, wr2)
hand2 = wr2 + Vector((-0.012, -0.07, -0.022)); ball(skin, tuple(hand2), (0.043, 0.052, 0.017)); ball(skin, tuple((hand2 + wr2) / 2 + Vector((0, 0, 0.004))), (0.030, 0.035, 0.024))
for k in range(4):
    fx = hand2.x - 0.03 + k * 0.02; tube('finger2%d' % k, [(fx, hand2.y - 0.035, hand2.z + 0.004), (fx - 0.002, hand2.y - 0.075, hand2.z + 0.004), (fx - 0.003, hand2.y - 0.105 + 0.006 * abs(k - 1.5), BT + 0.009)], 0.0085, skin)
tube('thumb2', [(hand2.x - 0.035, hand2.y + 0.0, hand2.z), (hand2.x - 0.062, hand2.y - 0.04, hand2.z - 0.004), (hand2.x - 0.066, hand2.y - 0.075, BT + 0.010)], 0.0095, skin)

# the head: one surface shaped from an ellipsoid (jaw, chin, nose, eye sockets, brow, lips), looking down at the pour
HA, HB, HC = 0.0755, 0.094, 0.109
def gauss(a, s): return math.exp(-(a / s) ** 2)
def r_head(d):
    dx, dy, dz = d; tj = min(1.0, max(0.0, -dz) / 0.9); a = HA * (1 - 0.13 * tj ** 1.8); b = HB * (1 - (0.10 * tj if dy < 0 else 0.0))
    r = 1 / math.sqrt((dx / a) ** 2 + (dy / b) ** 2 + (dz / HC) ** 2)
    if dy < 0:
        r += 0.0150 * gauss(dx, 0.115) * gauss(dz + 0.14, 0.20) + 0.0085 * gauss(dx, 0.075) * gauss(dz + 0.25, 0.085)          # the nose and its tip
        r -= 0.0065 * gauss(abs(dx) - 0.37, 0.16) * gauss(dz - 0.10, 0.105)                                              # the eye sockets
        r += 0.0030 * gauss(dz - 0.27, 0.075) * gauss(dx, 0.55) + 0.0040 * gauss(dx, 0.20) * gauss(dz + 0.50, 0.065)       # brow, lips
        r += 0.0030 * gauss(dx, 0.42) * gauss(dz + 0.78, 0.20) + 0.0030 * gauss(abs(dx) - 0.50, 0.2) * gauss(dz + 0.12, 0.2)   # chin, cheekbones
    return r
def hairline(d):
    """the hair covers every direction above this dz: high over the forehead, down to the ears and the nape"""
    dx, dy, dz = d; front = max(0.0, -dy); return 0.56 * front ** 1.6 - 0.42 * max(0.0, dy) ** 0.8 - 0.02
def r_hair(d):
    w_ = min(1.0, max(0.0, (d[2] - hairline(d)) / 0.10)); w_ = w_ * w_ * (3 - 2 * w_); return r_head(d) - 0.003 + (0.021 + 0.010 * max(0.0, d[2])) * w_
def shaped(name, rf, material, nlat=80, nlon=112, uvs=False):
    v, f = [], []
    for i in range(nlat + 1):
        th = math.pi * i / nlat
        for j in range(nlon):
            ph = 2 * math.pi * j / nlon; d = (math.sin(th) * math.cos(ph), math.sin(th) * math.sin(ph), math.cos(th)); r = rf(d); v.append((d[0] * r, d[1] * r, d[2] * r))
    for i in range(nlat):
        for j in range(nlon):
            k = (j + 1) % nlon; f.append((i * nlon + j, (i + 1) * nlon + j, (i + 1) * nlon + k, i * nlon + k))
    me = mesh(name, v, f, True); me.materials.append(material); return me
head = bpy.data.objects.new('head', None); col.objects.link(head); head.location = (PX - 0.028, PY - 0.045, 1.568)
head.rotation_euler = (math.radians(-13), math.radians(4), math.radians(-13))                  # chin down, turned toward the beaker
obj('skull', shaped('skull', r_head, skin), parent=head)
hm_, HN, HL = mat('hair_strands'); tc = HN.new('ShaderNodeTexCoord'); hb = HN.new('ShaderNodeBsdfPrincipled'); hb.inputs['Base Color'].default_value = (0.020, 0.013, 0.010, 1); hb.inputs['Roughness'].default_value = 0.36; hb.inputs['Sheen Weight'].default_value = 0.4
mp = HN.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (60.0, 60.0, 4.0); HL.new(tc.outputs['Object'], mp.inputs[0]); hn = noise(HN, HL, mp.outputs[0], 9.0, 4, 0.7, 0.6)
hbp = bump(HN, HL, hn.outputs['Fac'], 0.9, 0.003); HL.new(hbp.outputs[0], hb.inputs['Normal']); out_node(HN, HL, hb.outputs[0])
obj('hair', shaped('hair', r_hair, hm_), parent=head)
def on_face(dx, dz, out=0.0):
    """the point of the face in direction (dx, front, dz), out from the skin"""
    dy = -math.sqrt(max(1e-6, 1 - dx * dx - dz * dz)); d = (dx, dy, dz); r = r_head(d) + out; return (d[0] * r, d[1] * r, d[2] * r)
def child(o): o.parent = head; return o
for sx in (-1, 1):
    child(ball(skin, (sx * 0.0765, 0.006, -0.004), (0.010, 0.019, 0.031), (0, 0, sx * 0.25)))                       # an ear
    child(ball(pbr('eye%d' % sx, (0.03, 0.018, 0.012), 0.12), on_face(sx * 0.37, 0.085, -0.0012), (0.0125, 0.005, 0.0048), (0, 0, sx * -0.38)))   # eyes, lowered
    child(tube('lash%d' % sx, [on_face(sx * 0.23, 0.10, 0.0002), on_face(sx * 0.37, 0.125, 0.0006), on_face(sx * 0.50, 0.095, 0.0002)], 0.0017, dark))
    child(tube('brow%d' % sx, [on_face(sx * 0.17, 0.235, 0.0006), on_face(sx * 0.36, 0.275, 0.0012), on_face(sx * 0.56, 0.225, 0.0004)], 0.0032, hairm))
child(tube('mouth', [on_face(-0.20, -0.495, 0.0008), on_face(-0.07, -0.515, 0.0014), on_face(0.07, -0.515, 0.0014), on_face(0.20, -0.495, 0.0008)], 0.0026, pbr('lips', (0.23, 0.085, 0.07), 0.4)))

# the splash goggles, pushed up on the forehead: a clear soft frame, one wide lens, an elastic strap round the head
def gdir(u, v, e0=0.40, ew=0.185, yaw=1.0):
    al = u * yaw; be = e0 + v * ew; return (math.cos(be) * math.sin(al), -math.cos(be) * math.cos(al), math.sin(be))
def gpt(u, v, out): d = gdir(u, v); r = max(r_hair(d), r_head(d)) + out; return (d[0] * r, d[1] * r, d[2] * r)
NO = 64; ring_o, ring_i = [], []
for i in range(NO):
    a = 2 * math.pi * i / NO; cu, su = math.cos(a), math.sin(a); u = math.copysign(abs(cu) ** 0.55, cu); v = math.copysign(abs(su) ** 0.62, su)
    if v < 0: v += 0.42 * gauss(u, 0.16)                                                       # the notch for the nose
    ring_o.append((u, v))
gv, gf = [], []
for out, k in ((0.001, 1.10), (0.016, 1.04), (0.029, 0.93)):                                   # the skirt, from the face out to the lens
    gv += [gpt(u * k, v * k, out) for u, v in ring_o]
for a_ in range(2):
    for i in range(NO): j = (i + 1) % NO; gf.append((a_ * NO + i, a_ * NO + j, (a_ + 1) * NO + j, (a_ + 1) * NO + i))
me = mesh('goggle_frame', gv, gf, True); me.materials.append(sheet('goggle_pvc', (0.86, 0.93, 0.97), gloss=0.10, rough=0.12, body=0.42, body_color=(0.72, 0.84, 0.93))); child(obj('goggle_frame', me))
lv, lf = [], []; steps = (0.93, 0.70, 0.46, 0.22)
for k in steps: lv += [gpt(u * k, v * k, 0.029 + 0.004 * (1 - k)) for u, v in ring_o]
lv.append(gpt(0, 0, 0.034))
for a_ in range(len(steps) - 1):
    for i in range(NO): j = (i + 1) % NO; lf.append((a_ * NO + i, a_ * NO + j, (a_ + 1) * NO + j, (a_ + 1) * NO + i))
for i in range(NO): lf.append(((len(steps) - 1) * NO + i, (len(steps) - 1) * NO + (i + 1) % NO, len(steps) * NO))
me = mesh('goggle_lens', lv, lf, True); me.materials.append(sheet('goggle_lens', (0.93, 0.97, 1.0), gloss=0.16, rough=0.02)); child(obj('goggle_lens', me))
child(tube('goggle_rim', [gpt(u * 0.93, v * 0.93, 0.0295) for u, v in ring_o[::4]] + [gpt(ring_o[0][0] * 0.93, ring_o[0][1] * 0.93, 0.0295)], 0.0028, pbr('goggle_rim', (0.42, 0.62, 0.78), 0.3, **{'Transmission Weight': 0.5})))
sv, sf = [], []; NS = 48
for i in range(NS + 1):                                                                        # the strap, from one side of the frame round the back
    al = 1.0 + (2 * math.pi - 2.0) * i / NS; e = 0.40 - 0.16 * math.sin(math.pi * i / NS)
    for de in (-0.085, 0.085):
        d = (math.cos(e + de) * math.sin(al), -math.cos(e + de) * math.cos(al), math.sin(e + de)); r = max(r_hair(d), r_head(d)) + 0.0035; sv.append((d[0] * r, d[1] * r, d[2] * r))
for i in range(NS): sf.append((2 * i, 2 * i + 2, 2 * i + 3, 2 * i + 1))
me = mesh('goggle_strap', sv, sf, True); me.materials.append(cloth('strap', (0.05, 0.09, 0.16), weave=2500.0, depth=0.0003)); so = obj('goggle_strap', me, parent=head).modifiers.new('s', 'SOLIDIFY'); so.thickness = 0.002
anchor('s5', (PX + 0.215, PY - 0.05, 1.650))

# the beaker of blue liquid the student pours into
g0 = made(); vessel('beaker', beaker_profile(0.0385, 0.112), lip=0.002, loc=(BKX, BKY, BT), wet=0.066, color=(0.10, 0.36, 0.95), density=55.0); grow(g0, (BKX, BKY, BT), 1.6)

# ------------------------------------------------------------------ 6. the drink on the bench
DX, DY = 0.98, 0.84; g0 = made()
turned('cup', [(0.0, 0.0), (0.030, 0.0), (0.031, 0.002), (0.0425, 0.128), (0.0, 0.128)], pbr('cup', (0.80, 0.77, 0.70), 0.55), (DX, DY, BT))
turned('cup_sleeve', [(0.0338, 0.035), (0.0395, 0.092), (0.0388, 0.092), (0.0331, 0.035)], pbr('sleeve', (0.36, 0.23, 0.12), 0.8), (DX, DY, BT))
turned('cup_lid', [(0.0, 0.128), (0.0445, 0.128), (0.0450, 0.134), (0.040, 0.137), (0.036, 0.146), (0.0, 0.147)], pbr('lid', (0.50, 0.03, 0.025), 0.3, coat=0.4), (DX, DY, BT))
cyl(pbr('straw', (0.62, 0.04, 0.03), 0.3, coat=0.3), (DX + 0.004, DY, BT + 0.10), (DX + 0.040, DY - 0.012, BT + 0.255), 0.0042)
grow(g0, (DX, DY, BT), 1.45)
anchor('s6', (DX + 0.03, DY, BT + 0.255 * 1.45 + 0.12))

# ------------------------------------------------------------------ 7. the backpack in the aisle
KX, KY = -0.05, 0.08; g0 = made()
pack = cloth('pack', (0.035, 0.10, 0.30), weave=700.0, depth=0.0006); pack2 = cloth('pack2', (0.025, 0.065, 0.20), weave=700.0, depth=0.0006)
o = box(pack, (0.31, 0.19, 0.43), (KX, KY, 0.0), (math.radians(4), 0, math.radians(8)), bevel=0.075, segs=8); o.scale = (1.0, 1.0, 1.0)
box(pack2, (0.235, 0.075, 0.215), (KX - 0.01, KY - 0.092, 0.035), (math.radians(4), 0, math.radians(8)), bevel=0.034, segs=6)
tube('zip', [(KX - 0.125, KY - 0.085, 0.30), (KX - 0.06, KY - 0.108, 0.385), (KX + 0.05, KY - 0.098, 0.385), (KX + 0.118, KY - 0.062, 0.30)], 0.003, black)
tube('zip2', [(KX - 0.10, KY - 0.133, 0.205), (KX - 0.01, KY - 0.142, 0.218), (KX + 0.085, KY - 0.118, 0.205)], 0.0025, black)
tube('pack_handle', [(KX - 0.045, KY + 0.02, 0.425), (KX - 0.03, KY + 0.01, 0.475), (KX + 0.03, KY + 0.01, 0.475), (KX + 0.045, KY + 0.02, 0.425)], 0.007, black)
tube('strap1', [(KX + 0.10, KY + 0.085, 0.38), (KX + 0.19, KY + 0.05, 0.20), (KX + 0.22, KY - 0.03, 0.012), (KX + 0.30, KY - 0.10, 0.010)], 0.011, pack2)
grow(g0, (KX, KY, 0.0), 1.12)
anchor('s7', (KX, KY - 0.1, 0.475 * 1.12 + 0.13))

# ------------------------------------------------------------------ 8. the fume hood
FX0, FX1, FY0 = 1.22, 2.22, 1.56; FXC = (FX0 + FX1) / 2; FD = WALL_Y - FY0; FYC = (FY0 + WALL_Y) / 2; FW = FX1 - FX0; PW = 0.115
box(white_metal, (FW, FD - 0.04, 0.80), (FXC, FYC + 0.02, 0.10), bevel=0.003); box(black, (FW - 0.02, FD - 0.12, 0.10), (FXC, FYC + 0.04, 0.0), bevel=0.0)
for sx in (-1, 1):
    box(white_metal, (FW / 2 - 0.012, 0.02, 0.74), (FXC + sx * FW / 4, FY0 + 0.03, 0.13), bevel=0.003)
    cyl(steel, (FXC + sx * 0.035, FY0 - 0.005, 0.62), (FXC + sx * 0.035, FY0 - 0.005, 0.74), 0.0045)
box(epoxy, (FW + 0.02, FD + 0.03, 0.035), (FXC, FYC - 0.005, 0.90), bevel=0.004)                # the work surface
for sx in (-1, 1): box(white_metal, (PW, FD, 1.095), (FXC + sx * (FW / 2 - PW / 2), FYC, 0.935), bevel=0.004)   # the two posts
box(white_metal, (FW, FD, 0.24), (FXC, FYC, 2.03), bevel=0.004)                                 # the head, with its louvers
for i in range(5): box(black, (FW - 0.34, 0.006, 0.012), (FXC, FY0 - 0.001, 2.075 + i * 0.034), bevel=0.0)
box(liner, (FW - 2 * PW, 0.02, 1.10), (FXC, WALL_Y - 0.05, 0.935), bevel=0.0)                   # inside: the back baffle and its slots
for z in (1.02, 1.50, 1.93): box(pbr('slot%d' % int(z * 100), (0.10, 0.10, 0.10), 0.6), (FW - 2 * PW - 0.20, 0.004, 0.018), (FXC, WALL_Y - 0.062, z), bevel=0.0)
box(liner, (FW - 2 * PW, FD - 0.02, 0.012), (FXC, FYC, 2.02), bevel=0.0)
area('hood_lamp', (FXC, FYC - 0.05, 2.00), (FXC, FYC, 0.9), (0.6, 0.12), 5, (1.0, 0.98, 0.94), spread=2.4)
box(steel, (FW - 2 * PW + 0.02, 0.07, 0.022), (FXC, FY0 + 0.01, 0.936), (math.radians(-18), 0, 0), bevel=0.003)   # the airfoil sill
SZ = 1.30                                                                                       # the sash, half raised
box(glass('sash', (0.93, 0.97, 0.95)), (FW - 2 * PW, 0.006, 2.03 - SZ), (FXC, FY0 + 0.035, SZ), bevel=0.0)
box(steel, (FW - 2 * PW, 0.03, 0.05), (FXC, FY0 + 0.035, SZ - 0.05), bevel=0.004); cyl(steel, (FXC - 0.2, FY0 + 0.012, SZ - 0.03), (FXC + 0.2, FY0 + 0.012, SZ - 0.03), 0.008)
box(black, (0.07, 0.006, 0.13), (FX1 - PW / 2, FY0 - 0.002, 1.45), bevel=0.002)                 # the airflow monitor on the post
ball(glow('hood_led', (0.1, 1.0, 0.25), 4.0), (FX1 - PW / 2, FY0 - 0.006, 1.545), (0.005, 0.003, 0.005))
box(pbr('plate', (0.80, 0.80, 0.77), 0.4), (0.07, 0.005, 0.11), (FX0 + PW / 2, FY0 - 0.002, 1.25), bevel=0.002)   # switches on the other post
cyl(galv, (FXC, FYC + 0.1, 2.27), (FXC, FYC + 0.1, CEIL), 0.15)                                 # the exhaust duct
anchor('s8', (FXC, FY0, 1.66))

# ------------------------------------------------------------------ the camera: far down the aisle, level, the frame shifted down
CY, CZ = -14.0, 1.40; T0, T1 = -0.106, 0.062                                                  # the frame's bottom and top, as slopes from the camera
cam = camera((0.17, CY, CZ), (0.17, 0.0, CZ), math.degrees(2 * math.atan((T1 - T0) / 2)))
cam.data.shift_y = ((T1 + T0) / 2) / (T1 - T0); cam.data.clip_end = 100   # with a vertical sensor fit the shift is counted in frame heights
crop = os.environ.get('CROP')   # x0,x1,y0,y1 as fractions of the frame, from the top left: a close look at one part
if crop:
    x0, x1, y0, y1 = map(float, crop.split(',')); S.render.use_border = True; S.render.use_crop_to_border = True
    S.render.border_min_x, S.render.border_max_x, S.render.border_min_y, S.render.border_max_y = x0, x1, 1 - y1, 1 - y0
shoot(bounces=10, clamp=6.0)
