"""Lesson 1.3 opener: Mars Climate Orbiter arriving at Mars. A small spacecraft, a foil-wrapped bus with one long
solar array of three panels and a dish antenna, with the lit reddish limb of Mars beyond it and a dashed line for the
path that carried it too close. The spacecraft is to its real size (bus about 2 m, array 5.5 m); Mars is modelled
at 1:1000 and 1:1000 of its distance, which gives the same view."""
import sys, os, math
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
from studio import *

night(stars=0.12, water=False, shore=None)
CAM, LOOK, FOV = (0.0, 0.0, 0.0), (0.0, 100.0, 0.0), 17.6
sun((0.80, 0.42, -0.30), strength=7.5)
area('marsshine', (14.0, 40.0, -14.0), (-5.2, 46.0, 1.9), (10.0, 10.0), 9000.0, (1.0, 0.55, 0.30))   # light thrown back by the planet
# ---- Mars, low and to the right, so that its limb crosses the frame
RM = 3389.5; az, el, dist = math.radians(31.0), math.radians(-25.5), 6100.0
planet('mars', (dist * math.cos(el) * math.sin(az), dist * math.cos(el) * math.cos(az), dist * math.sin(el)), RM, (0.44, 0.18, 0.068), (0.085, 0.036, 0.022), air_density=0.10, seed=3.0)
# ---- the orbiter, 46 m from the camera
SC = Vector((-5.2, 46.0, 1.9)); tilt = (0.30, -0.22, 0.55)
root = bpy.data.objects.new('orbiter', None); col.objects.link(root); root.location = SC; root.rotation_euler = tilt
def part(o):
    o.parent = root; return o
foil = stone('mli', (0.52, 0.34, 0.11), (0.28, 0.17, 0.05), rough=0.40, metal=0.6, scale=7.0, bumpy=1.0)
dark = pbr('sc_dark', (0.02, 0.02, 0.022), 0.5); white = pbr('sc_white', (0.30, 0.30, 0.29), 0.55); alu = metal('sc_alu', (0.62, 0.63, 0.65), 0.35, scratch=0.3)
part(box(foil, (1.60, 1.60, 2.10), (0, 0, -1.05), bevel=0.05))
part(prim('cone', dark, (0, 0, -1.30), (0, 0, 0), vertices=48, radius1=0.34, radius2=0.14, depth=0.50))                       # main engine
for sx in (-1, 1):
    for sy in (-1, 1): part(prim('cone', dark, (sx * 0.62, sy * 0.62, -1.14), vertices=16, radius1=0.07, radius2=0.03, depth=0.16))
part(box(alu, (0.70, 0.04, 0.90), (0.25, -0.82, -0.55), bevel=0.01)); part(prim('uv_sphere', alu, (0.0, 0.0, -1.02), scale=(0.52, 0.52, 0.30), radius=1))   # a radiator panel and the tank's dome
for sx in (-0.45, 0.45): part(prim('cylinder', dark, (sx, -0.70, 1.12), (0.5, 0, 0), vertices=20, radius=0.09, depth=0.30))                                     # star cameras
# the dish on its mast, on top
part(turned('dish', [(0.0, 0.0), (0.66, 0.19), (0.67, 0.20), (0.66, 0.215), (0.0, 0.03)], white, (0.25, 0.0, 1.42), (0.0, 0.35, 0.0), n=72))
part(prim('cylinder', alu, (0.12, 0.0, 1.22), (0.0, 0.35, 0.0), vertices=16, radius=0.03, depth=0.40))
part(prim('cylinder', alu, (0.37, 0.0, 1.80), (0.0, 0.35, 0.0), vertices=12, radius=0.012, depth=0.52))
# the array: three panels on a yoke, cells toward the sun
m, N, L = mat('cells'); tc = N.new('ShaderNodeTexCoord'); br = N.new('ShaderNodeTexBrick'); br.offset = 0.0; br.inputs['Scale'].default_value = 1.0
br.inputs['Mortar Size'].default_value = 0.006; br.inputs['Brick Width'].default_value = 0.105; br.inputs['Row Height'].default_value = 0.075
br.inputs['Color1'].default_value = (0.010, 0.018, 0.070, 1); br.inputs['Color2'].default_value = (0.014, 0.026, 0.095, 1); br.inputs['Mortar'].default_value = (0.20, 0.21, 0.22, 1); L.new(tc.outputs['Object'], br.inputs['Vector'])
b = N.new('ShaderNodeBsdfPrincipled'); L.new(br.outputs['Color'], b.inputs['Base Color']); b.inputs['Roughness'].default_value = 0.16; b.inputs['Coat Weight'].default_value = 0.8; b.inputs['Metallic'].default_value = 0.3; out_node(N, L, b.outputs[0])
for k in range(3):
    part(box(m, (1.78, 1.70, 0.03), (-1.95 - 1.84 * k, 0.0, 0.10), bevel=0.004)); part(box(white, (1.78, 1.70, 0.012), (-1.95 - 1.84 * k, 0.0, 0.085), bevel=0.002))
for sy in (-1, 1): part(tube('yoke%d' % sy, [(-0.80, 0.0, 0.10), (-0.95, sy * 0.25, 0.10), (-1.06, sy * 0.55, 0.11)], 0.018, alu, res=6))
# ---- the path: dashes in the picture plane, past the spacecraft and on round the planet's edge
dash = glowing('path', (0.9, 0.93, 1.0), 2.2); pts = [(0.02, 0.66), (0.12, 0.545), (0.22, 0.455), (0.33, 0.385), (0.46, 0.325), (0.58, 0.290), (0.70, 0.285), (0.80, 0.312), (0.868, 0.350)]
def bez(t):   # a smooth run through the points
    n = len(pts) - 1; i = min(int(t * n), n - 1); u = t * n - i; p0, p1 = pts[i], pts[i + 1]; return (p0[0] + (p1[0] - p0[0]) * u, p0[1] + (p1[1] - p0[1]) * u)
for k in range(44):
    a, b_ = bez(k / 44), bez((k + 0.55) / 44)
    tube('dash%d' % k, [tuple(frame_point(CAM, LOOK, FOV, a[0], a[1], 90.0)), tuple(frame_point(CAM, LOOK, FOV, b_[0], b_[1], 90.0))], 0.045, dash, res=3)
ANCHORS['mars'] = tuple(frame_point(CAM, LOOK, FOV, 0.80, 0.74, 90.0))
camera(CAM, LOOK, FOV, fstop=None)
shoot()
