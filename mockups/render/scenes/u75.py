"""Lesson 7.5 opener: one weather balloon at two moments, set in one view as the drawing sets them. Low on the left it
has just been let go beside a low building on the coast, 1.5 m across. High on the right it is the same balloon near
the top of its climb, about 6 m across, in a sky that darkens with height. Both are to one scale. The path between them
and the height mark at the right are drawn in, as they are in the drawing: 30 km does not fit in a picture."""
import sys, os, math
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
from studio import *

CAM, LOOK, FOV = (0.0, -60.0, 2.6), (0.0, 0.0, 7.7), 17.6
# ---- the sky: pale at the horizon, deep blue above it, nearly black at the top of the frame
w = bpy.data.worlds.new('Sky'); w.use_nodes = True; S.world = w; N, L = w.node_tree.nodes, w.node_tree.links; N.clear()
tc = N.new('ShaderNodeTexCoord'); sp = N.new('ShaderNodeSeparateXYZ'); L.new(tc.outputs['Generated'], sp.inputs[0])
r = ramp(N, L, maprange(N, L, sp.outputs[2], 0.0, 1.0, -0.02, 0.27).outputs[0], [(0.0, (0.62, 0.76, 0.92)), (0.16, (0.30, 0.52, 0.88)), (0.42, (0.075, 0.19, 0.55)), (0.72, (0.012, 0.035, 0.16)), (1.0, (0.002, 0.004, 0.022))])
bg = N.new('ShaderNodeBackground'); L.new(r.outputs[0], bg.inputs['Color']); bg.inputs['Strength'].default_value = 0.50; wo = N.new('ShaderNodeOutputWorld'); L.new(bg.outputs[0], wo.inputs['Surface'])
sun((0.45, 0.60, -0.62), strength=4.6)
# ---- the coast: sand in front, the Gulf behind it to the horizon
prim('plane', stone('sand', (0.36, 0.31, 0.22), (0.27, 0.23, 0.16), rough=0.95, scale=0.5, bumpy=0.4), (0, -20.0, 0.0), size=2, scale=(400, 46, 1), smooth=False)
m, N, L = mat('gulf'); geo = N.new('ShaderNodeNewGeometry'); mp = N.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (0.05, 0.5, 1.0); L.new(geo.outputs['Position'], mp.inputs[0])
b = N.new('ShaderNodeBsdfPrincipled'); b.inputs['Base Color'].default_value = (0.012, 0.060, 0.075, 1); b.inputs['Roughness'].default_value = 0.08; b.inputs['IOR'].default_value = 1.333
n = noise(N, L, mp.outputs[0], 1.0, 5, 0.6, 0.6); bp = bump(N, L, n.outputs['Fac'], 0.7, 0.35); L.new(bp.outputs[0], b.inputs['Normal']); out_node(N, L, b.outputs[0])
prim('plane', m, (0, 30000.0, -0.25), size=2, scale=(60000, 29975, 1), smooth=False)
# ---- the launch building: low, flat-roofed, a shelter door open at one end, a mast on the roof
BX, BY = -11.2, 4.0
wall = stone('stucco', (0.26, 0.255, 0.24), (0.20, 0.195, 0.18), rough=0.9, scale=3.0, bumpy=0.2); dark = pbr('opening', (0.012, 0.013, 0.015), 0.6); trimm = pbr('roof', (0.06, 0.065, 0.07), 0.6)
box(wall, (9.0, 5.0, 3.2), (BX, BY, 0.0), bevel=0.03); box(trimm, (9.3, 5.3, 0.16), (BX, BY, 3.2), bevel=0.02)
box(dark, (2.4, 0.06, 2.5), (BX + 2.6, BY - 2.52, 0.0), bevel=0.0)                              # the inflation shelter's door
for dx in (-3.3, -1.6): box(pbr('win%d' % (dx * 10), (0.03, 0.05, 0.07), 0.08, 0.0, 0.6), (1.1, 0.05, 0.9), (BX + dx, BY - 2.52, 1.35), bevel=0.0)
prim('cylinder', pbr('mast', (0.45, 0.45, 0.45), 0.4, 0.8), (BX - 3.2, BY, 5.2), scale=(0.035, 0.035, 2.0), vertices=12, radius=1, depth=2)
prim('uv_sphere', pbr('dome', (0.30, 0.30, 0.29), 0.5), (BX - 0.6, BY + 0.6, 3.36), scale=(0.85, 0.85, 0.85), radius=1, segments=40, ring_count=20)
# ---- the balloon, twice: latex, a parachute folded under it, the instrument box on a line
latex = (0.56, 0.52, 0.42); orange = pbr('chute', (0.45, 0.10, 0.012), 0.6); cord = pbr('cord', (0.25, 0.25, 0.24), 0.6); foam = pbr('sonde', (0.30, 0.30, 0.29), 0.5)
def rig(tag, x, zc, rad):
    stem = max(0.012, rad * 0.35); z0 = zc - stem - rad * 0.98
    balloon('balloon' + tag, latex, rad, (x, 3.0, z0), 0.05, drop=0.10)
    prim('cone', orange, (x, 3.0, z0 - 0.55), (math.pi, 0, 0), vertices=24, radius1=0.02, radius2=0.20, depth=0.8)
    tube('line' + tag, [(x, 3.0, z0 - 0.05), (x, 3.0, z0 - 3.2)], 0.012, cord, res=4); box(foam, (0.26, 0.20, 0.34), (x, 3.0, z0 - 3.54), bevel=0.03)
    return z0
zA = rig('A', -8.6, 8.6, 0.75); before = set(col.objects); zB = rig('B', 8.4, 12.75, 3.0)
for o in set(col.objects) - before: o.visible_shadow = False   # the high balloon is 30 km from this beach: it throws no shadow here
# ---- drawn in: the dashed path from one to the other, and the height mark at the right edge
ink = glowing('ink', (1.0, 1.0, 1.0), 3.0)
pa = [(0.305, 0.415), (0.37, 0.335), (0.455, 0.275), (0.545, 0.243), (0.622, 0.240)]
for k in range(13):
    t0, t1 = k / 13, (k + 0.55) / 13
    def at(t):
        n_ = len(pa) - 1; i = min(int(t * n_), n_ - 1); u = t * n_ - i; return (pa[i][0] + (pa[i + 1][0] - pa[i][0]) * u, pa[i][1] + (pa[i + 1][1] - pa[i][1]) * u)
    a, b_ = at(t0), at(t1); tube('dash%d' % k, [tuple(frame_point(CAM, LOOK, FOV, a[0], a[1], 40.0)), tuple(frame_point(CAM, LOOK, FOV, b_[0], b_[1], 40.0))], 0.035, ink, res=3)
XA = 0.957; top, bot = frame_point(CAM, LOOK, FOV, XA, 0.10, 40.0), frame_point(CAM, LOOK, FOV, XA, 0.86, 40.0)
tube('mark', [tuple(bot), tuple(top)], 0.028, ink, res=3)
for p_, s in ((top, 1), (bot, -1)):
    for dx in (-1, 1): tube('head%d%d' % (s, dx), [tuple(p_), (p_[0] + dx * 0.22, p_[1], p_[2] - s * 0.42)], 0.028, ink, res=3)
anchor('cc', (BX, BY - 3.2, 0.0)); anchor('launch', (-8.6 + 3.9, 3.0, 9.0)); anchor('high', (8.4 - 6.2, 3.0, 13.6))
ANCHORS['km'] = tuple(frame_point(CAM, LOOK, FOV, XA - 0.045, 0.44, 40.0))
camera(CAM, LOOK, FOV, fstop=None)
shoot()
