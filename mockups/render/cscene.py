"""Path-traced stills for the Unit 7 case file. Generated imagery only: scenes are built here, labels are drawn here.
usage: python cscene.py <shot> <out.exr> [W H spp]
shots: hero cf1 cf4 cf5 cf6 (boat deck) | cf2 cf3 (underwater)"""
import bpy, sys, math, warnings, os, numpy as np
warnings.simplefilter('ignore')
from PIL import Image, ImageDraw, ImageFont
A = sys.argv[1:]; SHOT = A[0]; OUT = A[1]
W = int(A[2]) if len(A) > 2 else 600; H = int(A[3]) if len(A) > 3 else 400; SPP = int(A[4]) if len(A) > 4 else 48
TMP = os.path.dirname(os.path.abspath(OUT))
rng = np.random.default_rng(11)
bpy.ops.wm.read_factory_settings(use_empty=True)
S = bpy.context.scene; col = S.collection
FONT = '/usr/share/fonts/opentype/inter/Inter-Bold.otf'

def obj(name, me, loc=(0, 0, 0), rot=(0, 0, 0), parent=None):
    o = bpy.data.objects.new(name, me); col.objects.link(o); o.location = loc; o.rotation_euler = rot
    if parent: o.parent = parent
    return o
def mesh(name, v, f, smooth=True, uv=None):
    m = bpy.data.meshes.new(name); m.from_pydata([tuple(map(float, p)) for p in v], [], f); m.update()
    if smooth: m.shade_smooth()
    if uv is not None:
        ul = m.uv_layers.new(name='UVMap');
        for li, l in enumerate(m.loops): ul.data[li].uv = uv[l.vertex_index]
    return m
def mat(name):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear(); return m, nt.nodes, nt.links
def pbr(name, color, rough=0.5, metal=0.0, coat=0.0, **kw):
    m, N, L = mat(name); b = N.new('ShaderNodeBsdfPrincipled'); b.inputs['Base Color'].default_value = (*color, 1)
    b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal; b.inputs['Coat Weight'].default_value = coat
    for k, v in kw.items(): b.inputs[k].default_value = v
    o = N.new('ShaderNodeOutputMaterial'); L.new(b.outputs[0], o.inputs['Surface']); m['bsdf'] = b.name; return m
def noise(N, L, coord, scale, detail=6.0, rough=0.55, dist=0.0):
    n = N.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = scale; n.inputs['Detail'].default_value = detail
    n.inputs['Roughness'].default_value = rough; n.inputs['Distortion'].default_value = dist
    if coord is not None: L.new(coord, n.inputs['Vector'])
    return n
def ramp(N, L, src, stops):
    r = N.new('ShaderNodeValToRGB'); e = r.color_ramp.elements
    while len(e) < len(stops): e.new(0.5)
    for i, (p, c) in enumerate(stops): e[i].position = p; e[i].color = (*c, 1.0)
    L.new(src, r.inputs['Fac']); return r
def lathe(prof, n=72):
    v = []; uv = []; f = []; zt = max(p[1] for p in prof)
    for (r, z) in prof:
        for i in range(n):
            a = 2 * math.pi * i / n; v.append((r * math.cos(a), r * math.sin(a), z)); uv.append((i / n, z / zt))
    for j in range(len(prof) - 1):
        for i in range(n):
            k = (i + 1) % n; f.append((j * n + i, j * n + k, (j + 1) * n + k, (j + 1) * n + i))
    return v, f, uv
def tube(name, pts, r, material, res=5):
    cu = bpy.data.curves.new(name, 'CURVE'); cu.dimensions = '3D'; sp = cu.splines.new('BEZIER'); sp.bezier_points.add(len(pts) - 1)
    for p, c in zip(sp.bezier_points, pts): p.co = c; p.handle_left_type = p.handle_right_type = 'AUTO'
    cu.bevel_depth = r; cu.bevel_resolution = res; cu.use_fill_caps = True; o = bpy.data.objects.new(name, cu); col.objects.link(o); cu.materials.append(material); return o
def prim(kind, material, loc=(0, 0, 0), rot=(0, 0, 0), scale=(1, 1, 1), bevel=0.0, smooth=True, **kw):
    getattr(bpy.ops.mesh, 'primitive_' + kind + '_add')(location=loc, rotation=rot, **kw); o = bpy.context.object; o.scale = scale
    if bevel: b = o.modifiers.new('b', 'BEVEL'); b.width = bevel; b.segments = 3
    if smooth: o.data.shade_smooth()
    o.data.materials.append(material); return o
def image(name, im):
    p = os.path.join(TMP, name + '.png'); im.save(p); return bpy.data.images.load(p)
def camera(pos, look, fov_deg, fstop=None, focus=None):
    cd = bpy.data.cameras.new('C'); cd.sensor_fit = 'VERTICAL'; cd.sensor_height = 24; cd.lens = 12 / math.tan(math.radians(fov_deg) / 2); cd.clip_start = 0.01; cd.clip_end = 1e5
    o = bpy.data.objects.new('C', cd); col.objects.link(o); S.camera = o; o.location = pos
    d = np.array(look, float) - np.array(pos, float); dist = np.linalg.norm(d); d /= dist
    from mathutils import Vector
    o.rotation_euler = Vector(d).to_track_quat('-Z', 'Y').to_euler()
    if fstop: cd.dof.use_dof = True; cd.dof.focus_distance = focus or dist; cd.dof.aperture_fstop = fstop
    return o

# ---------------- textures drawn here ----------------
def band_tex():
    w, h = 2048, 320; im = Image.new('RGB', (w, h), (22, 122, 52)); d = ImageDraw.Draw(im)
    d.rectangle([0, 0, w, 34], fill=(246, 208, 22)); d.rectangle([0, h - 34, w, h], fill=(246, 208, 22))
    f = ImageFont.truetype(FONT, 150); f2 = ImageFont.truetype(FONT, 58)
    for x in (70, 1094):
        d.text((x, 62), 'NITROX', font=f, fill=(246, 208, 22)); d.text((x + 640, 78), 'ENRICHED', font=f2, fill=(246, 208, 22)); d.text((x + 640, 150), 'AIR · 32% O', font=f2, fill=(246, 208, 22))
        d.text((x + 640 + f2.getlength('AIR · 32% O'), 172), '2', font=ImageFont.truetype(FONT, 38), fill=(246, 208, 22))
    return image('band', im)
def dial_tex(psi):
    s = 1024; im = Image.new('RGB', (s, s), (240, 240, 236)); d = ImageDraw.Draw(im); c = s / 2
    ang = lambda v: math.radians(225 - 270 * v / 5000)
    d.arc([70, 70, s - 70, s - 70], 360 - math.degrees(ang(0)), 360 - math.degrees(ang(500)), fill=(200, 30, 24), width=46)
    f = ImageFont.truetype(FONT, 84); f2 = ImageFont.truetype(FONT, 58)
    for v in range(0, 5001, 100):
        a = ang(v); r0 = 440; r1 = 372 if v % 1000 == 0 else (392 if v % 500 == 0 else 412)
        d.line([c + r0 * math.cos(a), c - r0 * math.sin(a), c + r1 * math.cos(a), c - r1 * math.sin(a)], fill=(15, 15, 15), width=12 if v % 500 == 0 else 5)
        if v % 1000 == 0:
            t = str(v // 1000); tw = f.getlength(t); d.text((c + 300 * math.cos(a) - tw / 2, c - 300 * math.sin(a) - 50), t, font=f, fill=(15, 15, 15))
    d.text((c - f2.getlength('psi × 1000') / 2, c + 150), 'psi × 1000', font=f2, fill=(60, 60, 60))
    a = ang(psi); nx, ny = math.cos(a), -math.sin(a)
    d.polygon([(c + 400 * nx, c + 400 * ny), (c - 18 * ny - 70 * nx, c + 18 * nx - 70 * ny), (c + 18 * ny - 70 * nx, c - 18 * nx - 70 * ny)], fill=(12, 12, 12))
    d.ellipse([c - 44, c - 44, c + 44, c + 44], fill=(12, 12, 12)); d.ellipse([c - 12, c - 12, c + 12, c + 12], fill=(170, 170, 170))
    return image('dial%d' % psi, im)
def tag_tex(text):
    im = Image.new('RGB', (512, 256), (244, 244, 238)); d = ImageDraw.Draw(im); f = ImageFont.truetype(FONT, 170)
    d.rectangle([8, 8, 503, 247], outline=(20, 20, 20), width=10); d.text(((512 - f.getlength(text)) / 2, 30), text, font=f, fill=(20, 20, 20)); return image('tag', im)

# ---------------- parts ----------------
CH = 0.66
def cyl_profile():
    R = 0.092; p = [(0.0, 0.0), (0.06, 0.0)]
    for i in range(1, 7): a = math.pi / 2 * i / 6; p.append((0.06 + 0.032 * math.sin(a), 0.032 * (1 - math.cos(a))))
    p.append((R, 0.50))
    for i in range(1, 13): a = math.pi / 2 * i / 12; p.append((0.03 + (R - 0.03) * math.cos(a), 0.50 + 0.085 * math.sin(a)))
    p += [(0.03, 0.625), (0.033, 0.628), (0.033, 0.64), (0.0, 0.64)]; return p
M = {}
def materials():
    m, N, L = mat('alu'); tc = N.new('ShaderNodeTexCoord'); mp = N.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (1, 1, 0.02); L.new(tc.outputs['Object'], mp.inputs[0])
    n = noise(N, L, mp.outputs[0], 900, 4, 0.6); n2 = noise(N, L, tc.outputs['Object'], 9, 6, 0.7)
    b = N.new('ShaderNodeBsdfPrincipled'); b.inputs['Base Color'].default_value = (0.80, 0.81, 0.82, 1); b.inputs['Metallic'].default_value = 1.0
    rr = N.new('ShaderNodeMapRange'); rr.inputs['To Min'].default_value = 0.22; rr.inputs['To Max'].default_value = 0.5; L.new(n2.outputs['Fac'], rr.inputs['Value']); L.new(rr.outputs[0], b.inputs['Roughness'])
    bp = N.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = 0.05; bp.inputs['Distance'].default_value = 0.002; L.new(n.outputs['Fac'], bp.inputs['Height']); L.new(bp.outputs[0], b.inputs['Normal'])
    b.inputs['Anisotropic'].default_value = 0.5
    # the band: a printed wrap around the shoulder, only where requested through the 'band' object property
    uv = N.new('ShaderNodeUVMap'); sp = N.new('ShaderNodeSeparateXYZ'); L.new(uv.outputs[0], sp.inputs[0])
    v2 = N.new('ShaderNodeMapRange'); v2.inputs['From Min'].default_value = 0.46; v2.inputs['From Max'].default_value = 0.70; L.new(sp.outputs[1], v2.inputs['Value'])
    cb = N.new('ShaderNodeCombineXYZ'); L.new(sp.outputs[0], cb.inputs[0]); L.new(v2.outputs[0], cb.inputs[1])
    it = N.new('ShaderNodeTexImage'); it.image = band_tex(); it.extension = 'REPEAT'; L.new(cb.outputs[0], it.inputs[0])
    g1 = N.new('ShaderNodeMath'); g1.operation = 'GREATER_THAN'; g1.inputs[1].default_value = 0.46; L.new(sp.outputs[1], g1.inputs[0])
    g2 = N.new('ShaderNodeMath'); g2.operation = 'LESS_THAN'; g2.inputs[1].default_value = 0.70; L.new(sp.outputs[1], g2.inputs[0])
    at = N.new('ShaderNodeAttribute'); at.attribute_type = 'OBJECT'; at.attribute_name = 'band'
    mk = N.new('ShaderNodeMath'); mk.operation = 'MULTIPLY'; L.new(g1.outputs[0], mk.inputs[0]); L.new(g2.outputs[0], mk.inputs[1])
    mk2 = N.new('ShaderNodeMath'); mk2.operation = 'MULTIPLY'; L.new(mk.outputs[0], mk2.inputs[0]); L.new(at.outputs['Fac'], mk2.inputs[1])
    lb = N.new('ShaderNodeBsdfPrincipled'); lb.inputs['Roughness'].default_value = 0.38; lb.inputs['Coat Weight'].default_value = 0.3; L.new(it.outputs[0], lb.inputs['Base Color'])
    # painted bodies: 'paint' object property 0 = bare metal, 1 = painted with 'tint'
    pa = N.new('ShaderNodeAttribute'); pa.attribute_type = 'OBJECT'; pa.attribute_name = 'paint'; ti = N.new('ShaderNodeAttribute'); ti.attribute_type = 'OBJECT'; ti.attribute_name = 'tint'
    pb = N.new('ShaderNodeBsdfPrincipled'); pb.inputs['Roughness'].default_value = 0.32; pb.inputs['Coat Weight'].default_value = 0.6; pb.inputs['Coat Roughness'].default_value = 0.15; L.new(ti.outputs['Color'], pb.inputs['Base Color'])
    x0 = N.new('ShaderNodeMixShader'); L.new(pa.outputs['Fac'], x0.inputs[0]); L.new(b.outputs[0], x0.inputs[1]); L.new(pb.outputs[0], x0.inputs[2])
    x1 = N.new('ShaderNodeMixShader'); L.new(mk2.outputs[0], x1.inputs[0]); L.new(x0.outputs[0], x1.inputs[1]); L.new(lb.outputs[0], x1.inputs[2])
    o = N.new('ShaderNodeOutputMaterial'); L.new(x1.outputs[0], o.inputs['Surface']); M['alu'] = m
    M['chrome'] = pbr('chrome', (0.9, 0.9, 0.9), 0.14, 1.0); M['rubber'] = pbr('rubber', (0.015, 0.015, 0.015), 0.62); M['steel'] = pbr('steel', (0.75, 0.76, 0.77), 0.22, 1.0)
    M['brass'] = pbr('brass', (0.83, 0.62, 0.25), 0.25, 1.0)
materials()
CYL = None
def cylinder(loc=(0, 0, 0), rot=(0, 0, 0), band=0.0, paint=0.0, tint=(0.9, 0.62, 0.05), boot=True):
    global CYL
    if CYL is None: v, f, uv = lathe(cyl_profile()); CYL = mesh('cyl', v, f, True, uv); CYL.materials.append(M['alu'])
    e = bpy.data.objects.new('cylinder', None); col.objects.link(e); e.location = loc; e.rotation_euler = rot
    b = obj('body', CYL, parent=e); b['band'] = float(band); b['paint'] = float(paint); b['tint'] = (*tint, 1.0)
    # valve: chrome body, rubber handwheel, outlet
    for args in ((0.022, 0.085, (0, 0, 0.68), (0, 0, 0), 'chrome'), (0.026, 0.03, (0.05, 0, 0.69), (0, math.pi / 2, 0), 'rubber'), (0.008, 0.035, (0.03, 0, 0.69), (0, math.pi / 2, 0), 'chrome'), (0.017, 0.03, (0, -0.03, 0.69), (math.pi / 2, 0, 0), 'chrome')):
        bpy.ops.mesh.primitive_cylinder_add(vertices=28, radius=args[0], depth=args[1], location=args[2], rotation=args[3]); o = bpy.context.object; o.data.shade_smooth()
        bv = o.modifiers.new('b', 'BEVEL'); bv.width = 0.003; bv.segments = 2; o.data.materials.append(M[args[4]]); o.parent = e
    if boot:
        v, f, uv = lathe([(0.0, -0.012), (0.085, -0.012), (0.098, 0.0), (0.098, 0.075), (0.093, 0.078)]); o = obj('boot', mesh('boot', v, f), parent=e); o.data.materials.append(M['rubber'])
    return e
def gauge(loc, rot, psi, parent=None):
    e = bpy.data.objects.new('gauge', None); col.objects.link(e); e.location = loc; e.rotation_euler = rot
    if parent: e.parent = parent
    bpy.ops.mesh.primitive_cylinder_add(vertices=48, radius=0.034, depth=0.03, location=(0, 0, 0)); o = bpy.context.object; o.data.shade_smooth(); bv = o.modifiers.new('b', 'BEVEL'); bv.width = 0.006; bv.segments = 4; o.data.materials.append(M['rubber']); o.parent = e
    m, N, L = mat('dial'); it = N.new('ShaderNodeTexImage'); it.image = dial_tex(psi); b = N.new('ShaderNodeBsdfPrincipled'); b.inputs['Roughness'].default_value = 0.55; L.new(it.outputs[0], b.inputs['Base Color']); oo = N.new('ShaderNodeOutputMaterial'); L.new(b.outputs[0], oo.inputs['Surface'])
    bpy.ops.mesh.primitive_circle_add(vertices=64, radius=0.0275, fill_type='NGON', location=(0, 0, 0.0158)); d = bpy.context.object; d.parent = e; d.data.materials.append(m)
    ul = d.data.uv_layers.new(name='UVMap')
    for li, l in enumerate(d.data.loops): c = d.data.vertices[l.vertex_index].co; ul.data[li].uv = (0.5 + c.x / 0.055, 0.5 + c.y / 0.055)
    gm, N, L = mat('glass'); g = N.new('ShaderNodeBsdfGlass'); g.inputs['Roughness'].default_value = 0.0; g.inputs['IOR'].default_value = 1.5; t = N.new('ShaderNodeBsdfTransparent'); lp = N.new('ShaderNodeLightPath')
    mx = N.new('ShaderNodeMixShader'); L.new(lp.outputs['Is Shadow Ray'], mx.inputs[0]); L.new(g.outputs[0], mx.inputs[1]); L.new(t.outputs[0], mx.inputs[2]); oo = N.new('ShaderNodeOutputMaterial'); L.new(mx.outputs[0], oo.inputs['Surface'])
    bpy.ops.mesh.primitive_cylinder_add(vertices=48, radius=0.0285, depth=0.003, location=(0, 0, 0.0195)); gl = bpy.context.object; gl.parent = e; gl.data.materials.append(gm)
    return e

def render():
    S.render.engine = 'CYCLES'; c = S.cycles; c.device = 'CPU'; c.samples = SPP; c.use_adaptive_sampling = True; c.adaptive_threshold = 0.02
    c.use_denoising = True; c.denoiser = 'OPENIMAGEDENOISE'; c.max_bounces = 8; c.transparent_max_bounces = 12; c.sample_clamp_indirect = 6.0; c.volume_bounces = 1
    c.caustics_reflective = False; c.caustics_refractive = False
    S.render.resolution_x = W; S.render.resolution_y = H; S.render.resolution_percentage = 100
    S.render.image_settings.file_format = 'OPEN_EXR'; S.render.image_settings.color_depth = '32'; S.view_settings.view_transform = 'Standard'; S.render.filepath = OUT
    bpy.ops.render.render(write_still=True); print('DONE', OUT)

# =========================== the boat deck ===========================
if SHOT in ('hero', 'cf1', 'cf4', 'cf5', 'cf6'):
    w = bpy.data.worlds.new('W'); w.use_nodes = True; S.world = w; wn, wl = w.node_tree.nodes, w.node_tree.links; wn.clear()
    sk = wn.new('ShaderNodeTexSky'); sk.sky_type = 'MULTIPLE_SCATTERING'; sk.sun_elevation = math.radians({'hero': 30, 'cf4': 62, 'cf5': 40, 'cf6': 34, 'cf1': 26}[SHOT]); sk.sun_rotation = math.radians({'hero': 215, 'cf4': 150, 'cf5': 220, 'cf6': 230, 'cf1': 205}[SHOT])
    sk.altitude = 3; sk.aerosol_density = 1.2; bg = wn.new('ShaderNodeBackground'); bg.inputs['Strength'].default_value = 0.12; wo = wn.new('ShaderNodeOutputWorld'); wl.new(sk.outputs[0], bg.inputs['Color']); wl.new(bg.outputs[0], wo.inputs['Surface'])
    # sea
    m, N, L = mat('sea'); tc = N.new('ShaderNodeTexCoord'); b = N.new('ShaderNodeBsdfPrincipled'); b.inputs['Base Color'].default_value = (0.006, 0.045, 0.075, 1); b.inputs['Roughness'].default_value = 0.04; b.inputs['IOR'].default_value = 1.33
    n1 = noise(N, L, tc.outputs['Object'], 0.35, 8, 0.62, 0.6); n2 = noise(N, L, tc.outputs['Object'], 2.6, 5, 0.6); ad = N.new('ShaderNodeMath'); ad.operation = 'MULTIPLY_ADD'; ad.inputs[1].default_value = 0.25; L.new(n2.outputs['Fac'], ad.inputs[0]); L.new(n1.outputs['Fac'], ad.inputs[2])
    bp = N.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = 0.6; bp.inputs['Distance'].default_value = 0.6; L.new(ad.outputs[0], bp.inputs['Height']); L.new(bp.outputs[0], b.inputs['Normal'])
    o = N.new('ShaderNodeOutputMaterial'); L.new(b.outputs[0], o.inputs['Surface'])
    prim('plane', m, (0, 4000, -1.6), size=1, scale=(20000, 9000, 1), smooth=False)
    # deck: teak planks with dark caulking
    m, N, L = mat('deck'); tc = N.new('ShaderNodeTexCoord'); br = N.new('ShaderNodeTexBrick'); br.inputs['Scale'].default_value = 1.0; br.inputs['Mortar Size'].default_value = 0.006; br.inputs['Brick Width'].default_value = 2.4; br.inputs['Row Height'].default_value = 0.11
    br.inputs['Color1'].default_value = (0.36, 0.22, 0.11, 1); br.inputs['Color2'].default_value = (0.27, 0.165, 0.085, 1); br.inputs['Mortar'].default_value = (0.02, 0.018, 0.016, 1); br.offset = 0.37; L.new(tc.outputs['Object'], br.inputs['Vector'])
    mp = N.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (3, 60, 3); L.new(tc.outputs['Object'], mp.inputs[0]); gn = noise(N, L, mp.outputs[0], 6, 7, 0.65, 1.5)
    gc = N.new('ShaderNodeMixRGB'); gc.blend_type = 'MULTIPLY'; gc.inputs['Fac'].default_value = 0.75; L.new(br.outputs['Color'], gc.inputs[1]); gr = ramp(N, L, gn.outputs['Fac'], [(0.3, (0.55, 0.55, 0.55)), (0.7, (1.25, 1.2, 1.15))]); L.new(gr.outputs[0], gc.inputs[2])
    b = N.new('ShaderNodeBsdfPrincipled'); L.new(gc.outputs[0], b.inputs['Base Color']); b.inputs['Roughness'].default_value = 0.5
    bh = N.new('ShaderNodeMath'); bh.operation = 'MULTIPLY_ADD'; bh.inputs[1].default_value = 0.12; L.new(gn.outputs['Fac'], bh.inputs[0]); L.new(br.outputs['Fac'], bh.inputs[2])
    bp = N.new('ShaderNodeBump'); bp.invert = True; bp.inputs['Strength'].default_value = 0.5; bp.inputs['Distance'].default_value = 0.004; L.new(bh.outputs[0], bp.inputs['Height']); L.new(bp.outputs[0], b.inputs['Normal'])
    o = N.new('ShaderNodeOutputMaterial'); L.new(b.outputs[0], o.inputs['Surface'])
    prim('plane', m, (0, 0, 0), rot=(0, 0, math.pi / 2), size=1, scale=(9, 14, 1), smooth=False)
    # gunwale and rail
    white = pbr('gel', (0.86, 0.86, 0.83), 0.3, 0.0, 0.5)
    prim('cube', white, (0, 4.5, 0.1), size=1, scale=(14, 0.16, 0.2), bevel=0.02)
    for x in np.arange(-6, 6.1, 1.5): prim('cylinder', M['steel'], (x, 4.5, 0.72), vertices=20, radius=0.016, depth=0.66)
    for z in (0.72, 1.05): prim('cylinder', M['steel'], (0, 4.5, z), rot=(0, math.pi / 2, 0), vertices=20, radius=0.016 if z < 1 else 0.02, depth=14)
    if SHOT == 'hero':
        cylinder((-0.16, 1.2, 0), (0, 0, 0.5)); cylinder((0.16, 1.32, 0), (0, 0, 3.5), band=1.0)
        g = gauge((0.52, 0.95, 0.036), (0, 0, 0.6), 3000); tube('hose', [(0.5, 0.98, 0.02), (0.62, 1.25, 0.012), (0.42, 1.5, 0.012), (0.2, 1.42, 0.3), (0.16, 1.35, 0.66)], 0.006, M['rubber'])
        camera((0.9, -1.25, 0.78), (0.04, 1.25, 0.38), 26, 4.0, 2.6)
    if SHOT == 'cf6':
        cylinder((0, 1.2, 0), (0, 0, 3.75), band=1.0); cylinder((-0.34, 1.75, 0), (0, 0, 0.3))
        camera((0.42, 0.42, 0.52), (0.0, 1.2, 0.46), 30, 2.8)
    if SHOT == 'cf4':
        e = cylinder((0, 1.2, 0.093), (0, math.pi / 2, 0.35), paint=0.0, boot=False)
        camera((0.75, -0.35, 0.34), (0.05, 1.15, 0.08), 30, 4.0)
    if SHOT == 'cf5':
        tints = [(0.9, 0.62, 0.05), (0.8, 0.8, 0.8), (0.05, 0.22, 0.5), (0.9, 0.62, 0.05), (0.8, 0.8, 0.8), (0.9, 0.62, 0.05), (0.05, 0.22, 0.5), (0.8, 0.8, 0.8)]
        for i in range(8): cylinder((-0.85 + i * 0.235, 3.95 + (i % 2) * 0.012, 0), (0, 0, rng.random() * 6.28), paint=0.0 if i in (1, 4, 7) else 1.0, tint=tints[i])
        prim('cube', M['steel'], (0, 3.78, 0.4), size=1, scale=(2.1, 0.03, 0.05), bevel=0.006)
        camera((-1.5, 1.3, 0.75), (0.0, 3.9, 0.36), 24, 4.0)
    if SHOT == 'cf1':
        e = cylinder((0, 1.2, 0), (0, 0, 1.2))
        prim('cube', M['brass'], (0, 1.165, 0.69), size=1, scale=(0.05, 0.03, 0.04), bevel=0.004)
        tube('whip', [(0, 1.14, 0.69), (0.0, 0.98, 0.72), (-0.18, 0.86, 0.62), (-0.42, 0.9, 0.3), (-0.55, 1.2, 0.02), (-0.9, 1.6, 0.014), (-1.5, 1.7, 0.014)], 0.009, pbr('whip', (0.02, 0.02, 0.02), 0.45))
        g = gauge((-0.02, 1.085, 0.80), (math.radians(68), 0, 0.0), 1500); prim('cylinder', M['brass'], (-0.02, 1.12, 0.745), rot=(math.radians(-22), 0, 0), vertices=16, radius=0.006, depth=0.1)
        camera((0.36, 0.42, 0.82), (-0.01, 1.14, 0.66), 26, 3.2)
    render()

# =========================== underwater ===========================
if SHOT in ('cf2', 'cf3'):
    w = bpy.data.worlds.new('W'); w.use_nodes = True; S.world = w; wn, wl = w.node_tree.nodes, w.node_tree.links; wn.clear()
    tcw = wn.new('ShaderNodeTexCoord'); sp = wn.new('ShaderNodeSeparateXYZ'); wl.new(tcw.outputs['Generated'], sp.inputs[0])
    r = wn.new('ShaderNodeValToRGB'); e = r.color_ramp.elements; e[0].position = 0.35; e[0].color = (0.0, 0.012, 0.03, 1); e[1].position = 1.0; e[1].color = (0.08, 0.5, 0.7, 1); wl.new(sp.outputs[2], r.inputs['Fac'])
    bg = wn.new('ShaderNodeBackground'); bg.inputs['Strength'].default_value = 1.0; wo = wn.new('ShaderNodeOutputWorld'); wl.new(r.outputs[0], bg.inputs['Color']); wl.new(bg.outputs[0], wo.inputs['Surface'])
    # the water itself: absorbs red first, scatters a little
    m, N, L = mat('water'); va = N.new('ShaderNodeVolumeAbsorption'); va.inputs['Color'].default_value = (0.25, 0.78, 0.95, 1); va.inputs['Density'].default_value = 0.055
    vs = N.new('ShaderNodeVolumeScatter'); vs.inputs['Color'].default_value = (0.55, 0.85, 0.95, 1); vs.inputs['Density'].default_value = 0.022; vs.inputs['Anisotropy'].default_value = 0.55
    ad = N.new('ShaderNodeAddShader'); L.new(va.outputs[0], ad.inputs[0]); L.new(vs.outputs[0], ad.inputs[1]); o = N.new('ShaderNodeOutputMaterial'); L.new(ad.outputs[0], o.inputs['Volume'])
    prim('cube', m, (0, 20, 8), size=1, scale=(120, 120, 30), smooth=False)
    # sunlight broken up by the surface, which gives shafts and dapples
    sd = bpy.data.lights.new('sun', 'SUN'); sd.energy = 16.0; sd.angle = math.radians(1.2); so = bpy.data.objects.new('sun', sd); col.objects.link(so); so.rotation_euler = (math.radians(18), math.radians(-12), 0)
    m, N, L = mat('gobo'); tc = N.new('ShaderNodeTexCoord'); vo = N.new('ShaderNodeTexVoronoi'); vo.feature = 'DISTANCE_TO_EDGE'; vo.inputs['Scale'].default_value = 1.6; nd = noise(N, L, tc.outputs['Object'], 0.9, 3, 0.5)
    mxv = N.new('ShaderNodeMixRGB'); mxv.inputs['Fac'].default_value = 0.35; L.new(tc.outputs['Object'], mxv.inputs[1]); L.new(nd.outputs['Color'], mxv.inputs[2]); L.new(mxv.outputs[0], vo.inputs['Vector'])
    rr = ramp(N, L, vo.outputs['Distance'], [(0.0, (1, 1, 1)), (0.1, (0.5, 0.5, 0.5)), (0.45, (0.1, 0.1, 0.1))]); t = N.new('ShaderNodeBsdfTransparent'); L.new(rr.outputs[0], t.inputs['Color']); o = N.new('ShaderNodeOutputMaterial'); L.new(t.outputs[0], o.inputs['Surface'])
    gb = prim('plane', m, (0, 20, 16), size=1, scale=(160, 160, 1), smooth=False); gb.visible_camera = False
    # bottom: rippled sand
    m, N, L = mat('sand'); tc = N.new('ShaderNodeTexCoord'); wv = N.new('ShaderNodeTexWave'); wv.inputs['Scale'].default_value = 3.2; wv.inputs['Distortion'].default_value = 3.0; wv.inputs['Detail'].default_value = 3; L.new(tc.outputs['Object'], wv.inputs['Vector'])
    n = noise(N, L, tc.outputs['Object'], 40, 6, 0.7); cr = ramp(N, L, n.outputs['Fac'], [(0.3, (0.52, 0.47, 0.36)), (0.7, (0.74, 0.69, 0.56))]); b = N.new('ShaderNodeBsdfPrincipled'); b.inputs['Roughness'].default_value = 0.9; L.new(cr.outputs[0], b.inputs['Base Color'])
    hh = N.new('ShaderNodeMath'); hh.operation = 'MULTIPLY_ADD'; hh.inputs[1].default_value = 0.08; L.new(n.outputs['Fac'], hh.inputs[0]); L.new(wv.outputs['Fac'], hh.inputs[2])
    bp = N.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = 0.8; bp.inputs['Distance'].default_value = 0.03; L.new(hh.outputs[0], bp.inputs['Height']); L.new(bp.outputs[0], b.inputs['Normal']); o = N.new('ShaderNodeOutputMaterial'); L.new(b.outputs[0], o.inputs['Surface'])
    prim('plane', m, (0, 20, 0), size=1, scale=(160, 160, 1), smooth=False)
    # reef rock: lumpy boulders with patchy growth
    import bmesh
    m, N, L = mat('rock'); tc = N.new('ShaderNodeTexCoord'); n = noise(N, L, tc.outputs['Object'], 3.0, 9, 0.7, 0.8); n2 = noise(N, L, tc.outputs['Object'], 22, 5, 0.6)
    cr = ramp(N, L, n.outputs['Fac'], [(0.28, (0.2, 0.16, 0.11)), (0.45, (0.42, 0.34, 0.2)), (0.56, (0.55, 0.22, 0.2)), (0.66, (0.62, 0.5, 0.2)), (0.8, (0.26, 0.34, 0.16))]); b = N.new('ShaderNodeBsdfPrincipled'); b.inputs['Roughness'].default_value = 0.85; L.new(cr.outputs[0], b.inputs['Base Color'])
    hh = N.new('ShaderNodeMath'); hh.operation = 'MULTIPLY_ADD'; hh.inputs[1].default_value = 0.3; L.new(n2.outputs['Fac'], hh.inputs[0]); L.new(n.outputs['Fac'], hh.inputs[2])
    bp = N.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = 1.0; bp.inputs['Distance'].default_value = 0.16; L.new(hh.outputs[0], bp.inputs['Height']); L.new(bp.outputs[0], b.inputs['Normal']); o = N.new('ShaderNodeOutputMaterial'); L.new(b.outputs[0], o.inputs['Surface'])
    def rock(loc, s):
        me = bpy.data.meshes.new('rock'); bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=4, radius=1.0); ph = rng.random(6) * 6
        for vx in bm.verts:
            c = vx.co; k = 1 + 0.22 * math.sin(c.x * 2.3 + ph[0]) * math.cos(c.y * 2.9 + ph[1]) + 0.13 * math.sin(c.z * 5.1 + c.x * 4.3 + ph[2]) + 0.07 * math.sin(c.x * 11 + ph[3]) * math.sin(c.y * 9 + ph[4]); vx.co = c * k
        bm.to_mesh(me); bm.free(); me.shade_smooth(); me.materials.append(m); o = obj('rock', me, loc, (0, 0, rng.random() * 6)); o.scale = s; return o
    for i in range(46):
        d = 2.5 + rng.random() ** 0.7 * 26; a = math.pi / 2 + (rng.random() - 0.5) * 1.5; s = 0.35 + rng.random() ** 2 * 1.9
        x, y = d * math.cos(a), d * math.sin(a) - 1
        if abs(x) < 0.9 and y < 7: x += 1.6 if x >= 0 else -1.6
        rock((x, y, s * 0.12), (s * (1 + rng.random()), s * (1 + rng.random()), s * (0.45 + 0.4 * rng.random())))
    yel = pbr('rope', (0.85, 0.62, 0.03), 0.7)
    if SHOT == 'cf2':
        prim('cylinder', yel, (0.55, 5.2, 6.0), vertices=12, radius=0.011, depth=12); prim('cube', pbr('lead', (0.12, 0.12, 0.13), 0.5, 0.6), (0.55, 5.2, 0.09), size=1, scale=(0.2, 0.2, 0.18), bevel=0.03)
        tm, N, L = mat('tag'); it = N.new('ShaderNodeTexImage'); it.image = tag_tex('18 m'); b = N.new('ShaderNodeBsdfPrincipled'); b.inputs['Roughness'].default_value = 0.5; L.new(it.outputs[0], b.inputs['Base Color']); o = N.new('ShaderNodeOutputMaterial'); L.new(b.outputs[0], o.inputs['Surface'])
        bpy.ops.mesh.primitive_plane_add(size=1, location=(0.69, 5.19, 1.05), rotation=(math.pi / 2, 0, math.radians(8))); tg = bpy.context.object; tg.scale = (0.26, 0.13, 1); tg.data.materials.append(tm)
        fill = bpy.data.lights.new('f', 'AREA'); fill.energy = 60; fill.size = 2.0; fill.color = (0.75, 0.95, 1.0); fo = bpy.data.objects.new('f', fill); col.objects.link(fo); fo.location = (-0.8, 2.6, 2.2); fo.rotation_euler = (math.radians(62), 0, math.radians(-25))
        camera((-0.35, 1.9, 0.95), (0.5, 5.2, 0.95), 34, 5.6, 3.4)
    if SHOT == 'cf3':
        # an open-bottomed lift bag carrying a crate, with its trail of bubbles
        prof = [(0.0, 1.02), (0.10, 1.01), (0.22, 0.96), (0.31, 0.86), (0.36, 0.72), (0.365, 0.58), (0.34, 0.42), (0.28, 0.26), (0.20, 0.12), (0.15, 0.0)]
        v, f, uv = lathe(prof[::-1], 64); bagm, N, L = mat('bag'); tc = N.new('ShaderNodeTexCoord'); n = noise(N, L, tc.outputs['Object'], 9, 5, 0.6)
        b = N.new('ShaderNodeBsdfPrincipled'); b.inputs['Base Color'].default_value = (0.98, 0.78, 0.04, 1); b.inputs['Roughness'].default_value = 0.42; b.inputs['Coat Weight'].default_value = 0.3
        bp = N.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = 0.35; bp.inputs['Distance'].default_value = 0.02; L.new(n.outputs['Fac'], bp.inputs['Height']); L.new(bp.outputs[0], b.inputs['Normal']); o = N.new('ShaderNodeOutputMaterial'); L.new(b.outputs[0], o.inputs['Surface'])
        B = (0.0, 4.6, 3.2); bag = obj('bag', mesh('bag', v, f), B); bag.data.materials.append(bagm); so2 = bag.modifiers.new('s', 'SOLIDIFY'); so2.thickness = 0.004
        web = pbr('web', (0.02, 0.02, 0.02), 0.7)
        for k in range(4):
            a = math.pi / 4 + k * math.pi / 2; tube('strap%d' % k, [(B[0] + 0.15 * math.cos(a), B[1] + 0.15 * math.sin(a), B[2]), (B[0] + 0.07 * math.cos(a), B[1] + 0.07 * math.sin(a), B[2] - 0.3), (B[0], B[1], B[2] - 0.55)], 0.007, web, 3)
        prim('torus', M['steel'], (B[0], B[1], B[2] - 0.58), rot=(math.pi / 2, 0, 0), major_radius=0.035, minor_radius=0.007)
        tube('sling', [(B[0], B[1], B[2] - 0.61), (B[0], B[1], B[2] - 1.0)], 0.006, yel, 3)
        prim('cube', pbr('crate', (0.2, 0.23, 0.2), 0.6, 0.2), (B[0], B[1], B[2] - 1.2), rot=(0, 0, 0.5), size=1, scale=(0.5, 0.36, 0.3), bevel=0.02)
        bub, N, L = mat('bubble'); g = N.new('ShaderNodeBsdfGlass'); g.inputs['IOR'].default_value = 0.75; g.inputs['Roughness'].default_value = 0.0; o = N.new('ShaderNodeOutputMaterial'); L.new(g.outputs[0], o.inputs['Surface'])
        for i in range(90):
            t = rng.random(); z = B[2] - 0.1 + t * 5.5; rad = 0.008 + rng.random() ** 2 * 0.035 * (1 + t)
            prim('uv_sphere', bub, (B[0] + 0.42 + (rng.random() - 0.5) * (0.2 + 0.5 * t), B[1] + (rng.random() - 0.5) * (0.2 + 0.5 * t), z), scale=(1, 1, 0.75), segments=20, ring_count=12, radius=rad)
        fill = bpy.data.lights.new('f', 'AREA'); fill.energy = 220; fill.size = 3.0; fill.color = (0.8, 0.95, 1.0); fo = bpy.data.objects.new('f', fill); col.objects.link(fo); fo.location = (-1.6, 1.4, 2.6); fo.rotation_euler = (math.radians(75), 0, math.radians(-35))
        camera((-0.9, 0.9, 1.55), (0.1, 4.6, 3.05), 36, 5.6)
    render()
