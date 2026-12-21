"""Lesson 8.5 opener: two things hard water leaves behind, as two views side by side. Left: the far wall of a white
bathtub, the water let down a little, with a ring of gray scum along the old waterline. Right: the bottom of an
electric water heater cut open: jacket, foam and steel tank in section, the lower heating element inside crusted with
pale scale, and loose scale lying on the tank's floor."""
import sys, os, math
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
from studio import *

# ---- light and surroundings for both halves (no laboratory here)
w = bpy.data.worlds.new('W'); w.use_nodes = True; S.world = w; bg = w.node_tree.nodes['Background']; bg.inputs['Color'].default_value = (0.5, 0.55, 0.6, 1); bg.inputs['Strength'].default_value = 0.05
area('key', (-1.5, -1.6, 2.1), (-0.4, 0.2, 0.4), (1.6, 1.2), 150.0, (1.0, 0.96, 0.90)); area('key2', (1.9, -1.2, 2.0), (0.4, 1.0, 0.25), (1.4, 1.2), 300.0, (1.0, 0.95, 0.88))
area('fill', (0.0, -2.2, 1.0), (0.0, 0.5, 0.3), (2.4, 1.2), 40.0, (0.85, 0.92, 1.0))
CAM, LOOK, FOV = (0.0, -1.00, 0.75), (0.0, 0.25, 0.462), 17.6
# =================== left: the bathtub
ZW, DROP = 0.385, 0.026                                      # the old waterline, and how far the water has been let down
m, N, L = mat('enamel'); tc = N.new('ShaderNodeTexCoord'); sp = N.new('ShaderNodeSeparateXYZ'); L.new(tc.outputs['Object'], sp.inputs[0])
n1 = noise(N, L, tc.outputs['Object'], 26.0, 6, 0.7); n2 = noise(N, L, tc.outputs['Object'], 210.0, 4, 0.6)
zz = N.new('ShaderNodeMath'); zz.operation = 'MULTIPLY_ADD'; zz.inputs[1].default_value = 0.012; zz.inputs[2].default_value = -0.006; L.new(n1.outputs['Fac'], zz.inputs[0])
za = N.new('ShaderNodeMath'); za.operation = 'ADD'; L.new(sp.outputs[2], za.inputs[0]); L.new(zz.outputs[0], za.inputs[1])
band = ramp(N, L, maprange(N, L, za.outputs[0], 0.0, 1.0, ZW - DROP - 0.004, ZW + 0.010).outputs[0], [(0.0, (0, 0, 0)), (0.10, (0.55, 0.55, 0.55)), (0.62, (1, 1, 1)), (0.80, (0.9, 0.9, 0.9)), (0.93, (0.0, 0.0, 0.0))])
k = N.new('ShaderNodeMath'); k.operation = 'MULTIPLY'; L.new(band.outputs[0], k.inputs[0]); L.new(maprange(N, L, n2.outputs['Fac'], 0.45, 1.0, 0.25, 0.8).outputs[0], k.inputs[1])
mx = N.new('ShaderNodeMixRGB'); L.new(k.outputs[0], mx.inputs[0]); mx.inputs[1].default_value = (0.235, 0.235, 0.228, 1); mx.inputs[2].default_value = (0.062, 0.058, 0.048, 1)
b = N.new('ShaderNodeBsdfPrincipled'); L.new(mx.outputs[0], b.inputs['Base Color']); L.new(maprange(N, L, k.outputs[0], 0.07, 0.85).outputs[0], b.inputs['Roughness']); b.inputs['Coat Weight'].default_value = 0.6
bp = bump(N, L, k.outputs[0], 0.35, 0.0006); L.new(bp.outputs[0], b.inputs['Normal']); out_node(N, L, b.outputs[0])
tub = [(0.36, 0.55), (0.285, 0.55), (0.268, 0.546), (0.256, 0.534), (0.250, 0.515), (0.220, 0.215), (0.208, 0.170), (0.185, 0.140), (0.150, 0.125), (-1.30, 0.12), (-1.30, 0.08), (0.36, 0.08)]
extrude('tub', tub, -2.2, 0.0, m, smooth=False)
prim('plane', tiles('walltile'), (-1.1, 0.362, 1.05), (math.pi / 2, 0, 0), (1.1, 0.5, 1), smooth=False, size=2)
# the water, let down below the ring: slightly soapy
v = [(x, y, z) for z in (0.11, ZW - DROP) for (x, y) in ((-2.2, -1.25), (0.0, -1.25), (0.0, 0.30), (-2.2, 0.30))]
me = mesh('bath', v, [(0, 3, 2, 1), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)], False); me.materials.append(liquid('bathwater', (0.70, 0.86, 0.84), 1.1, haze=0.9, haze_color=(0.85, 0.88, 0.86))); obj('bath', me)
chrome = metal('chrome', (0.72, 0.73, 0.75), 0.06, scratch=0.15)
prim('cylinder', chrome, (-0.215, 0.2445, 0.468), (math.pi / 2 - 0.098, 0, 0), (0.036, 0.036, 0.004), vertices=64, radius=1, depth=2, bevel=0.002)   # the overflow plate
box(pbr('slot', (0.004, 0.004, 0.004), 0.6), (0.030, 0.003, 0.005), (-0.215, 0.2395, 0.452), (-0.098, 0, 0), bevel=0.0)
box(pbr('soap', (0.20, 0.26, 0.17), 0.45, **{'Subsurface Weight': 0.4, 'Subsurface Radius': (0.02, 0.02, 0.01), 'Subsurface Scale': 0.02}), (0.085, 0.055, 0.022), (-0.325, 0.318, 0.55), (0, 0, 0.12), bevel=0.009, segs=5)
# =================== right: the water heater's bottom, cut open toward the camera
HX, HY, RO, RT, HT = 0.34, 1.05, 0.25, 0.205, 0.50
m2, N, L = mat('heater'); tc = N.new('ShaderNodeTexCoord'); sp = N.new('ShaderNodeSeparateXYZ'); L.new(tc.outputs['Object'], sp.inputs[0])
rr = N.new('ShaderNodeMath'); rr.operation = 'SQRT'; q = N.new('ShaderNodeVectorMath'); q.operation = 'DOT_PRODUCT'; cx = N.new('ShaderNodeCombineXYZ'); L.new(sp.outputs[0], cx.inputs[0]); L.new(sp.outputs[1], cx.inputs[1])
L.new(cx.outputs[0], q.inputs[0]); L.new(cx.outputs[0], q.inputs[1]); L.new(q.outputs['Value'], rr.inputs[0])
nf = noise(N, L, tc.outputs['Object'], 160.0, 4, 0.7)
foam = ramp(N, L, nf.outputs['Fac'], [(0.35, (0.36, 0.27, 0.10)), (0.65, (0.50, 0.40, 0.17))])
c1 = N.new('ShaderNodeMixRGB'); L.new(maprange(N, L, rr.outputs[0], 0.0, 1.0, RO - 0.0035, RO - 0.0025).outputs[0], c1.inputs[0]); L.new(foam.outputs[0], c1.inputs[1]); c1.inputs[2].default_value = (0.20, 0.20, 0.195, 1)      # the painted jacket
c2 = N.new('ShaderNodeMixRGB'); L.new(maprange(N, L, rr.outputs[0], 1.0, 0.0, RT + 0.0045, RT + 0.0055).outputs[0], c2.inputs[0]); L.new(c1.outputs[0], c2.inputs[1]); c2.inputs[2].default_value = (0.045, 0.055, 0.075, 1)       # the glass-lined steel tank
b = N.new('ShaderNodeBsdfPrincipled'); L.new(c2.outputs[0], b.inputs['Base Color']); b.inputs['Roughness'].default_value = 0.55; bp = bump(N, L, nf.outputs['Fac'], 0.3, 0.0015); L.new(bp.outputs[0], b.inputs['Normal']); out_node(N, L, b.outputs[0])
wall = [(RT, 0.075), (RT, HT), (RO, HT), (RO, 0.0), (0.0, 0.0), (0.0, 0.048), (0.10, 0.052), (0.17, 0.060)]
revolve('heater', wall, -32.0, 190.0, m2, n=120, loc=(HX, HY, 0.0))
revolve('heater_floor', [(0.0, 0.0), (RO, 0.0), (RO, 0.075), (RT, 0.075), (0.17, 0.060), (0.10, 0.052), (0.0, 0.048)], 190.0, 328.0, m2, n=60, loc=(HX, HY, 0.0))   # where the wall is cut away, the base and the tank's floor stay
# the element: a hairpin of sheathed rod through the back wall, crusted with scale
ZE, LE = 0.165, 0.285; ang = math.radians(62.0); ux, uy = -math.cos(ang), -math.sin(ang)     # it points from the wall toward the middle, to the front left
P0 = Vector((HX - ux * (RT - 0.004), HY - uy * (RT - 0.004), ZE))
def along(d, dz): return (P0.x + ux * d, P0.y + uy * d, ZE + dz)
scale_m = stone('scale', (0.36, 0.34, 0.29), (0.22, 0.205, 0.17), rough=0.98, scale=140.0, bumpy=1.0)
hair = [along(0.0, 0.019), along(LE - 0.02, 0.019), along(LE, 0.010), along(LE + 0.004, 0.0), along(LE, -0.010), along(LE - 0.02, -0.019), along(0.0, -0.019)]
tube('element', hair, 0.0058, scale_m, res=8)
g = np.random.default_rng(12); lumps = []
for dz in (0.019, -0.019):
    for d in np.arange(0.012, LE, 0.0045):
        for _ in range(3):
            a = g.uniform(0, 6.28); r_ = g.uniform(0.0030, 0.0072) * (1.25 if d > LE * 0.35 else 0.9); off = 0.0052
            px, py, pz = along(d, dz); lumps.append((px - uy * off * math.cos(a), py + ux * off * math.cos(a), pz + off * math.sin(a), r_))
spheres('crust', scale_m, lumps, seg=8)
prim('cylinder', metal('brass', (0.52, 0.40, 0.16), 0.35, scratch=0.4), tuple(P0 + Vector((ux, uy, 0)) * 0.008), (0, math.pi / 2, math.atan2(uy, ux)), (0.030, 0.030, 0.008), vertices=6, radius=1, depth=2, bevel=0.002)
# scale that has flaked off and settled on the tank's floor
heap('sediment', scale_m, 0.105, 0.022, (HX - 0.035, HY - 0.050, 0.050), rough=0.9, seed=6)
gravel('flakes', scale_m, 520, (HX - 0.17, HX + 0.10, HY - 0.19, HY + 0.07), size=(0.006, 0.016), seed=14, height=lambda x, y: 0.052 if math.hypot(x - HX, y - HY) < RT - 0.02 else -1.0)
# its room: a concrete floor and a painted wall
prim('plane', stone('floor', (0.11, 0.11, 0.105), (0.075, 0.075, 0.072), rough=0.85, scale=6.0, bumpy=0.3), (1.5, 1.0, 0.0), size=2, scale=(1.5, 2.5, 1), smooth=False)
prim('plane', pbr('wall2', (0.10, 0.105, 0.10), 0.8), (1.5, 1.75, 1.0), (math.pi / 2, 0, 0), (1.5, 1.2, 1), smooth=False, size=2)
# ---- the gap between the two views
d = prim('plane', glowing('gap', (1, 1, 1), 9.0), tuple(frame_point(CAM, LOOK, FOV, 0.5, 0.5, 0.60)), (math.radians(77.0), 0, 0), (0.0022, 0.2, 1), smooth=False, size=2); d.visible_shadow = False
ANCHORS['scum'] = tuple(frame_point(CAM, LOOK, FOV, 0.25, 0.80, 1.0)); ANCHORS['scale'] = tuple(frame_point(CAM, LOOK, FOV, 0.75, 0.80, 1.0))
camera(CAM, LOOK, FOV, fstop=None)
shoot()
