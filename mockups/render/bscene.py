"""Path-traced weather balloon frames. Generated imagery only: every pixel is computed from this scene.
usage: python bscene.py <km> <diameter_m> <out.exr> [W H spp] [hero]
The camera keeps one scale for every frame (12.0 m of height at the balloon), so sizes compare honestly."""
import bpy, sys, math, warnings, numpy as np
warnings.simplefilter('ignore')
A = sys.argv[1:]
KM = float(A[0]); D = float(A[1]); OUT = A[2]
W = int(A[3]) if len(A) > 3 else 600; H = int(A[4]) if len(A) > 4 else 380; SPP = int(A[5]) if len(A) > 5 else 48
HERO = len(A) > 6 and A[6] == 'hero'
RE = 6371000.0
rng = np.random.default_rng(7)

bpy.ops.wm.read_factory_settings(use_empty=True)
S = bpy.context.scene
col = S.collection

def obj(name, mesh):
    o = bpy.data.objects.new(name, mesh); col.objects.link(o); return o

def mesh(name, v, f, smooth=True):
    m = bpy.data.meshes.new(name); m.from_pydata([tuple(map(float, p)) for p in v], [], f); m.update()
    if smooth: m.shade_smooth()
    return m

def mat(name):
    m = bpy.data.materials.new(name); m.use_nodes = True
    nt = m.node_tree; nt.nodes.clear(); return m, nt, nt.nodes, nt.links

# ---------------- world: physical sky at this altitude ----------------
SUN_EL = math.radians(15 if HERO else 36); SUN_ROT = math.radians(128 if HERO else 142)
def sky_node(nodes):
    s = nodes.new('ShaderNodeTexSky'); s.sky_type = 'MULTIPLE_SCATTERING'
    s.sun_elevation = SUN_EL; s.sun_rotation = SUN_ROT; s.altitude = max(1.0, KM * 1000)
    s.air_density = 1.0; s.aerosol_density = 0.9 if KM < 1 else 0.5; s.ozone_density = 1.0
    s.sun_disc = True; s.sun_intensity = 1.0
    return s
SKY_K = 0.12
w = bpy.data.worlds.new('W'); w.use_nodes = True; S.world = w
wn, wl = w.node_tree.nodes, w.node_tree.links; wn.clear()
sk = sky_node(wn); bg = wn.new('ShaderNodeBackground'); wo = wn.new('ShaderNodeOutputWorld')
bg.inputs['Strength'].default_value = SKY_K
wl.new(sk.outputs[0], bg.inputs['Color']); wl.new(bg.outputs[0], wo.inputs['Surface'])

# ---------------- camera: one scale for all frames ----------------
VIS = 12.0; FOVV = math.radians(24.0); DIST = (VIS / 2) / math.tan(FOVV / 2)
dip = math.acos(RE / (RE + KM * 1000)) if KM > 0 else 0.0
pitch_down = (dip - math.radians(1.9)) if KM > 0 else math.radians(-3.86)
FC = np.array([0.0, 0.0, -0.9])                     # frame center, below the balloon center
if HERO:
    VIS = 5.2; FOVV = math.radians(30); DIST = (VIS / 2) / math.tan(FOVV / 2); FC = np.array([0.9, 0.0, -1.35]); pitch_down = math.radians(-9.5)
cam_pos = FC + DIST * np.array([0.0, -math.cos(pitch_down), math.sin(pitch_down)])
cd = bpy.data.cameras.new('C'); cd.sensor_fit = 'VERTICAL'; cd.sensor_height = 24.0; cd.lens = 12.0 / math.tan(FOVV / 2)
cd.clip_start = 0.05; cd.clip_end = 3.0e6
cd.dof.use_dof = True; cd.dof.focus_distance = DIST; cd.dof.aperture_fstop = 4.0 if not HERO else 2.8
cam = bpy.data.objects.new('C', cd); col.objects.link(cam); S.camera = cam
cam.location = cam_pos; cam.rotation_euler = (math.pi / 2 - pitch_down, 0, 0)

# ---------------- Earth: a spherical cap below, with haze that matches the sky ----------------
GROUND_Z = -4.4 if KM == 0 else -KM * 1000.0
def cap(radius_extra, z_nadir, nr=420, na=360, tmax=None):
    R = RE + radius_extra; h = -z_nadir + radius_extra * 0  # camera frame: nadir of this shell sits at z_nadir
    hh = max(2.0, -z_nadir)
    tm = tmax or max(1.25 * math.acos(RE / (RE + hh)) + 0.004, 90000.0 / RE)
    t = tm * (np.linspace(0, 1, nr) ** 1.6)
    t[0] = 0.0
    a = np.linspace(0, 2 * math.pi, na, endpoint=False)
    T, Aa = np.meshgrid(t[1:], a, indexing='ij')
    x = R * np.sin(T) * np.cos(Aa); y = R * np.sin(T) * np.sin(Aa); z = z_nadir - R * (1 - np.cos(T))
    v = [(0.0, 0.0, z_nadir)] + list(zip(x.ravel(), y.ravel(), z.ravel()))
    f = []
    for j in range(na): f.append((0, 1 + j, 1 + (j + 1) % na))
    for i in range(nr - 2):
        b0 = 1 + i * na; b1 = b0 + na
        for j in range(na):
            k = (j + 1) % na; f.append((b0 + j, b1 + j, b1 + k, b0 + k))
    return mesh('cap', v, f)

def haze(nodes, links, surf_socket):
    """Mix a surface with light scattered into the view. Optical depth follows the path through the lower air."""
    hk = max(KM, 0.0016) * 1000.0; Hs = 8000.0; tau_v = 0.075
    k = tau_v * (1 - math.exp(-hk / Hs)) / hk       # per meter of view distance
    cdn = nodes.new('ShaderNodeCameraData')
    m1 = nodes.new('ShaderNodeMath'); m1.operation = 'MULTIPLY'; m1.inputs[1].default_value = -k; links.new(cdn.outputs['View Distance'], m1.inputs[0])
    m2 = nodes.new('ShaderNodeMath'); m2.operation = 'EXPONENT'; links.new(m1.outputs[0], m2.inputs[0])
    m3 = nodes.new('ShaderNodeMath'); m3.operation = 'SUBTRACT'; m3.inputs[0].default_value = 1.0; links.new(m2.outputs[0], m3.inputs[1])
    s2 = sky_node(nodes); s2.sun_disc = False
    el = -dip + math.radians(0.25)
    vec = nodes.new('ShaderNodeCombineXYZ'); vec.inputs[0].default_value = 0.0; vec.inputs[1].default_value = math.cos(el); vec.inputs[2].default_value = math.sin(el)
    links.new(vec.outputs[0], s2.inputs['Vector'])
    s3 = sky_node(nodes); s3.sun_disc = False; e3 = -dip + math.radians(5.0)
    v3 = nodes.new('ShaderNodeCombineXYZ'); v3.inputs[0].default_value = 0.0; v3.inputs[1].default_value = math.cos(e3); v3.inputs[2].default_value = math.sin(e3)
    links.new(v3.outputs[0], s3.inputs['Vector'])
    pw = nodes.new('ShaderNodeMath'); pw.operation = 'POWER'; pw.inputs[1].default_value = 2.2; links.new(m3.outputs[0], pw.inputs[0])
    hc = nodes.new('ShaderNodeMixRGB'); links.new(pw.outputs[0], hc.inputs['Fac']); links.new(s3.outputs[0], hc.inputs[1]); links.new(s2.outputs[0], hc.inputs[2])
    em = nodes.new('ShaderNodeEmission'); em.inputs['Strength'].default_value = SKY_K * 1.0; links.new(hc.outputs[0], em.inputs['Color'])
    mx = nodes.new('ShaderNodeMixShader'); links.new(m3.outputs[0], mx.inputs[0]); links.new(surf_socket, mx.inputs[1]); links.new(em.outputs[0], mx.inputs[2])
    return mx

def noise(nodes, links, coord, scale, detail=8.0, rough=0.55, dist=0.0, w=None):
    n = nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = scale; n.inputs['Detail'].default_value = detail
    n.inputs['Roughness'].default_value = rough; n.inputs['Distortion'].default_value = dist
    links.new(coord, n.inputs['Vector']); return n

def ramp(nodes, links, src, stops):
    r = nodes.new('ShaderNodeValToRGB'); e = r.color_ramp.elements
    while len(e) < len(stops): e.new(0.5)
    for i, (p, c) in enumerate(stops): e[i].position = p; e[i].color = (*c, 1.0) if len(c) == 3 else c
    links.new(src, r.inputs['Fac']); return r

# ground / sea
m, nt, N, L = mat('earth')
tc = N.new('ShaderNodeTexCoord'); co = tc.outputs['Object']
# coast: land near the launch site and to the left, sea far right; the line wanders with large noise
sep = N.new('ShaderNodeSeparateXYZ'); L.new(co, sep.inputs[0])
big = noise(N, L, co, 1 / 160000.0, 6.0, 0.6, 0.4)
lin = N.new('ShaderNodeMath'); lin.operation = 'MULTIPLY_ADD'; lin.inputs[1].default_value = 1 / 120000.0; lin.inputs[2].default_value = -0.55; L.new(sep.outputs[0], lin.inputs[0])
liny = N.new('ShaderNodeMath'); liny.operation = 'MULTIPLY_ADD'; liny.inputs[1].default_value = 1 / 420000.0; L.new(sep.outputs[1], liny.inputs[0]); L.new(lin.outputs[0], liny.inputs[2])
seaf = N.new('ShaderNodeMath'); seaf.operation = 'ADD'; L.new(liny.outputs[0], seaf.inputs[0])
bsc = N.new('ShaderNodeMath'); bsc.operation = 'MULTIPLY_ADD'; bsc.inputs[1].default_value = 1.6; bsc.inputs[2].default_value = -0.8; L.new(big.outputs['Fac'], bsc.inputs[0]); L.new(bsc.outputs[0], seaf.inputs[1])
sea = ramp(N, L, seaf.outputs[0], [(0.0, (0, 0, 0)), (0.02, (1, 1, 1))])            # 0 land, 1 sea
shal = ramp(N, L, seaf.outputs[0], [(0.0, (0.07, 0.21, 0.2)), (0.12, (0.012, 0.055, 0.105)), (1.0, (0.008, 0.035, 0.085))])
# land colors at three scales
n1 = noise(N, L, co, 1 / 26000.0, 9.0, 0.62, 0.6); n2 = noise(N, L, co, 1 / 2600.0, 8.0, 0.6, 0.3); n3 = noise(N, L, co, 1 / 0.9, 6.0, 0.7)
landc = ramp(N, L, n1.outputs['Fac'], [(0.28, (0.085, 0.115, 0.045)), (0.46, (0.15, 0.17, 0.07)), (0.6, (0.26, 0.23, 0.13)), (0.78, (0.11, 0.14, 0.06))])
fld = ramp(N, L, n2.outputs['Fac'], [(0.35, (0.55, 0.55, 0.55)), (0.65, (1.2, 1.2, 1.2))])
mul = N.new('ShaderNodeMixRGB'); mul.blend_type = 'MULTIPLY'; mul.inputs['Fac'].default_value = 1.0; L.new(landc.outputs[0], mul.inputs[1]); L.new(fld.outputs[0], mul.inputs[2])
near = ramp(N, L, n3.outputs['Fac'], [(0.3, (0.09, 0.105, 0.04)), (0.55, (0.16, 0.15, 0.07)), (0.75, (0.2, 0.17, 0.09))])   # field underfoot
cdn = N.new('ShaderNodeCameraData'); nf = N.new('ShaderNodeMapRange'); nf.inputs['From Min'].default_value = 60.0; nf.inputs['From Max'].default_value = 900.0; L.new(cdn.outputs['View Distance'], nf.inputs['Value'])
lmix = N.new('ShaderNodeMixRGB'); L.new(nf.outputs[0], lmix.inputs['Fac']); L.new(near.outputs[0], lmix.inputs[1]); L.new(mul.outputs[0], lmix.inputs[2])
colmix = N.new('ShaderNodeMixRGB'); L.new(sea.outputs[0], colmix.inputs['Fac']); L.new(lmix.outputs[0], colmix.inputs[1]); L.new(shal.outputs[0], colmix.inputs[2])
rgh = N.new('ShaderNodeMapRange'); rgh.inputs['To Min'].default_value = 0.85; rgh.inputs['To Max'].default_value = 0.16; L.new(sea.outputs[0], rgh.inputs['Value'])
bs = N.new('ShaderNodeBsdfPrincipled'); L.new(colmix.outputs[0], bs.inputs['Base Color']); L.new(rgh.outputs[0], bs.inputs['Roughness'])
wv = noise(N, L, co, 1 / 180.0, 4.0, 0.6); bmp = N.new('ShaderNodeBump'); bmp.inputs['Strength'].default_value = 0.25; bmp.inputs['Distance'].default_value = 1.0
L.new(wv.outputs['Fac'], bmp.inputs['Height']); L.new(bmp.outputs[0], bs.inputs['Normal'])
hz = haze(N, L, bs.outputs[0]); out = N.new('ShaderNodeOutputMaterial'); L.new(hz.outputs[0], out.inputs['Surface'])
g = obj('earth', cap(0.0, GROUND_Z)); g.data.materials.append(m)

# cloud deck at 1.9 km: broken cumulus fields, lit and shadowing the ground
CLOUD_ALT = 1900.0
if KM >= 5 or HERO:
    m, nt, N, L = mat('cloud')
    tc = N.new('ShaderNodeTexCoord'); co = tc.outputs['Object']
    c1 = noise(N, L, co, 1 / 30000.0, 13.0, 0.66, 1.6); c2 = noise(N, L, co, 1 / 240000.0, 4.0, 0.5, 0.3)
    cm = N.new('ShaderNodeMath'); cm.operation = 'MULTIPLY_ADD'; cm.inputs[1].default_value = 0.55; cm.inputs[2].default_value = 0.0; L.new(c2.outputs['Fac'], cm.inputs[0]);
    cs = N.new('ShaderNodeMath'); cs.operation = 'MULTIPLY_ADD'; cs.inputs[1].default_value = 0.72; L.new(c1.outputs['Fac'], cs.inputs[0]); L.new(cm.outputs[0], cs.inputs[2])
    lo, hi = (0.685, 0.75) if not HERO else (0.72, 0.80)
    al = ramp(N, L, cs.outputs[0], [(lo, (0, 0, 0)), (hi, (1, 1, 1))])
    dn = ramp(N, L, cs.outputs[0], [(lo, (0.72, 0.74, 0.78)), (hi + 0.08, (0.97, 0.97, 0.97))])
    df = N.new('ShaderNodeBsdfDiffuse'); L.new(dn.outputs[0], df.inputs['Color'])
    tl = N.new('ShaderNodeBsdfTranslucent'); tl.inputs['Color'].default_value = (0.95, 0.95, 0.95, 1)
    mx = N.new('ShaderNodeMixShader'); mx.inputs[0].default_value = 0.45; L.new(df.outputs[0], mx.inputs[1]); L.new(tl.outputs[0], mx.inputs[2])
    hzc = haze(N, L, mx.outputs[0])
    tr = N.new('ShaderNodeBsdfTransparent'); am = N.new('ShaderNodeMixShader'); L.new(al.outputs[0], am.inputs[0]); L.new(tr.outputs[0], am.inputs[1]); L.new(hzc.outputs[0], am.inputs[2])
    out = N.new('ShaderNodeOutputMaterial'); L.new(am.outputs[0], out.inputs['Surface'])
    cz = GROUND_Z + CLOUD_ALT
    c = obj('clouds', cap(CLOUD_ALT, cz, nr=300, na=300, tmax=max(1.2 * math.acos(RE / (RE + max(10.0, abs(cz)))) + 0.01, 0.03)))
    c.data.materials.append(m)

# ---------------- grass at the launch field ----------------
if KM == 0:
    nb = 150000 if not HERO else 260000
    # blades in a wedge in front of the camera, denser close by
    rr = 5.5 + (rng.random(nb) ** 1.7) * (150.0 if not HERO else 90.0)
    aa = math.pi / 2 + (rng.random(nb) - 0.5) * math.radians(50 if not HERO else 80)
    bx = cam_pos[0] + rr * np.cos(aa); by = cam_pos[1] + rr * np.sin(aa)
    hgt = (0.10 + rng.random(nb) * 0.30) * (1 + rr / 60.0); wid = (0.006 + rng.random(nb) * 0.008) * (1 + rr / 22.0)
    yaw = rng.random(nb) * 2 * math.pi; lean = (rng.random(nb) - 0.3) * 0.55
    v = np.zeros((nb, 5, 3));
    dx, dy = np.cos(yaw), np.sin(yaw); lx, ly = -dy, dx
    for i, (t, wf) in enumerate([(0.0, 1.0), (0.0, -1.0), (0.55, 0.7), (0.55, -0.7), (1.0, 0.0)]):
        off = lean * hgt * t * t
        v[:, i, 0] = bx + dx * wid * wf + lx * off; v[:, i, 1] = by + dy * wid * wf + ly * off; v[:, i, 2] = GROUND_Z + hgt * t * (1 - 0.25 * abs(lean) * t)
    base = (np.arange(nb) * 5)[:, None]
    f = np.concatenate([base + np.array([[0, 1, 3, 2]]), ], 0).tolist()
    tri = (base + np.array([[2, 3, 4]])).tolist()
    gm = mesh('grass', v.reshape(-1, 3), f + tri, smooth=False)
    ca = gm.color_attributes.new('tint', 'FLOAT_COLOR', 'POINT')
    tint = np.repeat(rng.random(nb), 5); tc4 = np.stack([tint, tint, tint, np.ones_like(tint)], 1).astype(np.float32)
    ca.data.foreach_set('color', tc4.ravel())
    m, nt, N, L = mat('grass')
    at = N.new('ShaderNodeAttribute'); at.attribute_name = 'tint'
    gr = ramp(N, L, at.outputs['Fac'], [(0.0, (0.05, 0.09, 0.02)), (0.45, (0.13, 0.17, 0.045)), (0.8, (0.27, 0.25, 0.09)), (1.0, (0.42, 0.36, 0.17))])
    df = N.new('ShaderNodeBsdfDiffuse'); L.new(gr.outputs[0], df.inputs['Color'])
    tl = N.new('ShaderNodeBsdfTranslucent'); L.new(gr.outputs[0], tl.inputs['Color'])
    gl = N.new('ShaderNodeBsdfGlossy'); gl.inputs['Roughness'].default_value = 0.35; gl.inputs['Color'].default_value = (0.5, 0.5, 0.4, 1)
    mx = N.new('ShaderNodeMixShader'); mx.inputs[0].default_value = 0.35; L.new(df.outputs[0], mx.inputs[1]); L.new(tl.outputs[0], mx.inputs[2])
    mx2 = N.new('ShaderNodeMixShader'); mx2.inputs[0].default_value = 0.08; L.new(mx.outputs[0], mx2.inputs[1]); L.new(gl.outputs[0], mx2.inputs[2])
    out = N.new('ShaderNodeOutputMaterial'); L.new(mx2.outputs[0], out.inputs['Surface'])
    go = obj('grass', gm); gm.materials.append(m)

if KM == 0:
    import bmesh
    tm, nt, N, L = mat('brush'); tcn = N.new('ShaderNodeObjectInfo'); tr_ = ramp(N, L, tcn.outputs['Random'], [(0.0, (0.02, 0.045, 0.015)), (1.0, (0.06, 0.09, 0.03))])
    b_ = N.new('ShaderNodeBsdfDiffuse'); L.new(tr_.outputs[0], b_.inputs['Color']); hzb = haze(N, L, b_.outputs[0]); o_ = N.new('ShaderNodeOutputMaterial'); L.new(hzb.outputs[0], o_.inputs['Surface'])
    base = bpy.data.meshes.new('bush'); bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=3, radius=1.0)
    for vtx in bm.verts: vtx.co *= 1 + 0.3 * math.sin(vtx.co.x * 7.1 + vtx.co.z * 5.3) * math.cos(vtx.co.y * 6.7) + 0.15 * math.sin(vtx.co.x * 17 + vtx.co.y * 13)
    bm.to_mesh(base); bm.free(); base.shade_smooth(); base.materials.append(tm)
    for i in range(1100 if not HERO else 2600):
        d_ = 750 + rng.random() ** 0.8 * 1700; a2 = math.pi / 2 + (rng.random() - 0.5) * math.radians(54 if not HERO else 120)
        o2 = bpy.data.objects.new('bush', base); col.objects.link(o2); r_ = 2.0 + rng.random() * 4.0
        o2.location = (cam_pos[0] + d_ * math.cos(a2), cam_pos[1] + d_ * math.sin(a2), GROUND_Z + r_ * 0.55); o2.scale = (r_ * (1 + rng.random()), r_ * (1 + rng.random()), r_ * (0.7 + 0.6 * rng.random())); o2.rotation_euler = (0, 0, rng.random() * 6.28)

# ---------------- the balloon: thin latex, more see-through as it stretches ----------------
R0 = D / 2; stretch = min(1.0, max(0.0, (D - 1.5) / 6.4))
nu, nv = 96, 64
u = np.linspace(0, 2 * math.pi, nu, endpoint=False); vv = np.linspace(0, math.pi, nv)
sh_ = max(0.0, 1 - (D - 1.5) / 1.6); a_, b_ = 0.13 * sh_ + 0.02, 0.15 * sh_ + 0.025
verts = []
for j, ph in enumerate(vv):
    z = math.cos(ph); rxy = math.sin(ph)
    if z < 0:
        k = -z; rxy *= (1 - a_ * k ** 2.2); z = z * (1 + b_ * k ** 2)
    for th in u: verts.append((R0 * rxy * math.cos(th), R0 * rxy * math.sin(th), R0 * z))
faces = []
for j in range(nv - 1):
    for i in range(nu):
        k = (i + 1) % nu; faces.append((j * nu + i, (j + 1) * nu + i, (j + 1) * nu + k, j * nu + k))
bo = obj('balloon', mesh('balloon', verts, faces))
m, nt, N, L = mat('latex')
bs = N.new('ShaderNodeBsdfPrincipled')
bs.inputs['Base Color'].default_value = (0.90, 0.84, 0.70, 1); bs.inputs['Roughness'].default_value = 0.30 - 0.1 * stretch
bs.inputs['Coat Weight'].default_value = 0.25; bs.inputs['Coat Roughness'].default_value = 0.2; bs.inputs['Specular IOR Level'].default_value = 0.5
tl = N.new('ShaderNodeBsdfTranslucent'); tl.inputs['Color'].default_value = (0.97, 0.90, 0.74, 1)
mx = N.new('ShaderNodeMixShader'); mx.inputs[0].default_value = 0.42 + 0.14 * stretch; L.new(bs.outputs[0], mx.inputs[1]); L.new(tl.outputs[0], mx.inputs[2])
tr = N.new('ShaderNodeBsdfTransparent'); tr.inputs['Color'].default_value = (1.0, 0.97, 0.9, 1)
# the stretched film lets more light straight through, most of all face-on
lw = N.new('ShaderNodeLayerWeight'); lw.inputs['Blend'].default_value = 0.35
tf = N.new('ShaderNodeMapRange'); tf.inputs['From Min'].default_value = 0.0; tf.inputs['From Max'].default_value = 1.0
tf.inputs['To Min'].default_value = 0.10 + 0.34 * stretch; tf.inputs['To Max'].default_value = 0.02 + 0.06 * stretch; L.new(lw.outputs['Facing'], tf.inputs['Value'])
mx2 = N.new('ShaderNodeMixShader'); L.new(tf.outputs[0], mx2.inputs[0]); L.new(mx.outputs[0], mx2.inputs[1]); L.new(tr.outputs[0], mx2.inputs[2])
out = N.new('ShaderNodeOutputMaterial'); L.new(mx2.outputs[0], out.inputs['Surface']); bo.data.materials.append(m)
zb = -R0 * (1 + b_)                                   # bottom of the envelope

def cyl(name, r, z0, z1, n=14, r1=None, x=0.0, y=0.0):
    r1 = r if r1 is None else r1; v = []; f = []
    for i in range(n):
        a = 2 * math.pi * i / n; v.append((x + r * math.cos(a), y + r * math.sin(a), z0)); v.append((x + r1 * math.cos(a), y + r1 * math.sin(a), z1))
    for i in range(n):
        k = (i + 1) % n; f.append((2 * i, 2 * k, 2 * k + 1, 2 * i + 1))
    f.append(tuple(range(0, 2 * n, 2))[::-1]); f.append(tuple(range(1, 2 * n, 2)))
    return obj(name, mesh(name, v, f, smooth=False))

def simple(name, color, rough=0.6, metal=0.0):
    m, nt, N, L = mat(name); b = N.new('ShaderNodeBsdfPrincipled'); b.inputs['Base Color'].default_value = (*color, 1); b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal
    o = N.new('ShaderNodeOutputMaterial'); L.new(b.outputs[0], o.inputs['Surface']); return m

neck = cyl('neck', 0.045, zb - 0.16, zb + 0.03, r1=0.07); neck.data.materials.append(m)
cord = simple('cord', (0.85, 0.85, 0.8), 0.7)
z1 = zb - 0.16; zp0 = z1 - 0.75; zp1 = zp0 - 0.85; zs = zp1 - 0.75
for nm, a, b in (('s1', z1, zp0), ('s2', zp1, zs)):
    c_ = cyl(nm, 0.007, b, a, 6); c_.data.materials.append(cord)
chute = cyl('chute', 0.035, zp0, zp1, 12, r1=0.13); chute.data.materials.append(simple('chute', (0.85, 0.16, 0.03), 0.75))
bpy.ops.mesh.primitive_cube_add(size=1, location=(0, 0, zs - 0.11)); sonde = bpy.context.object; sonde.scale = (0.13, 0.10, 0.22)
bv = sonde.modifiers.new('b', 'BEVEL'); bv.width = 0.012; bv.segments = 3; sonde.data.materials.append(simple('foam', (0.93, 0.93, 0.9), 0.85)); sonde.data.shade_smooth()
ant = cyl('ant', 0.004, zs - 0.62, zs - 0.2, 6, x=0.04); ant.data.materials.append(simple('ant', (0.1, 0.1, 0.1), 0.4))

# ---------------- render ----------------
S.render.engine = 'CYCLES'; c = S.cycles; c.device = 'CPU'
c.samples = SPP; c.use_adaptive_sampling = True; c.adaptive_threshold = 0.02
c.use_denoising = True; c.denoiser = 'OPENIMAGEDENOISE'
c.max_bounces = 8; c.transparent_max_bounces = 16; c.transmission_bounces = 6; c.glossy_bounces = 4; c.diffuse_bounces = 3
c.sample_clamp_indirect = 8.0; c.caustics_reflective = False; c.caustics_refractive = False
S.render.resolution_x = W; S.render.resolution_y = H; S.render.resolution_percentage = 100
S.render.image_settings.file_format = 'OPEN_EXR'; S.render.image_settings.color_depth = '32'
S.view_settings.view_transform = 'Standard'
S.render.filepath = OUT; S.render.threads_mode = 'AUTO'
bpy.ops.render.render(write_still=True)
print('DONE', OUT)
