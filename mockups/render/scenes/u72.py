"""Lesson 7.2 opener: the can-crush demonstration in its two steps. Left: an open 12 fl oz can with a little water in it
stands on a hot plate, steam rising from its mouth. Right: tongs hold the same can upside down in a glass dish of cold
water, its wall caved in at the middle."""
import sys, os, math
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
from studio import *

room(bench='slate', seed=21)
XL, XR, HC = -0.165, 0.135, 0.1222
livery = {'color': (0.015, 0.09, 0.20), 'metal': 0.45}; band = ((0.80, 0.78, 0.74), 0.052, 0.058)
# ---- the hot plate: a low painted case, a dark glass-ceramic top, one dial and a lamp that is on
HP = 0.062
case = pbr('hp_case', (0.115, 0.118, 0.122), 0.42, 0.0, 0.3)
box(case, (0.190, 0.190, HP - 0.004), (XL, 0.0, 0.0), bevel=0.006, segs=4)
prim('cylinder', pbr('hp_top', (0.010, 0.010, 0.012), 0.18, 0.0, 0.5), (XL, 0.0, HP - 0.002), scale=(0.078, 0.078, 0.002), vertices=96, radius=1, depth=2, bevel=0.0008)
prim('cylinder', pbr('hp_dial', (0.012, 0.012, 0.014), 0.5), (XL + 0.040, -0.097, 0.028), (math.pi / 2, 0, 0), (0.014, 0.014, 0.006), vertices=48, radius=1, depth=2, bevel=0.0015)
box(pbr('hp_mark', (0.6, 0.6, 0.6), 0.5), (0.0016, 0.0012, 0.010), (XL + 0.040, -0.1035, 0.030), bevel=0.0)
prim('uv_sphere', pbr('hp_lamp', (0.4, 0.02, 0.01), 0.3, **{'Emission Color': (1.0, 0.10, 0.03, 1), 'Emission Strength': 9.0}), (XL - 0.045, -0.0955, 0.028), scale=(0.0036, 0.0020, 0.0036), radius=1)
for sx in (-1, 1):
    for sy in (-1, 1): prim('cylinder', pbr('hp_foot', (0.01, 0.01, 0.01), 0.8), (XL + sx * 0.075, sy * 0.075, 0.0), scale=(0.010, 0.010, 0.003), vertices=24, radius=1, depth=2)
# ---- step 1: the can on the plate, its mouth open, steam above it
can('can1', livery, (XL, 0.0, HP), (0, 0, 0.7), band=band)
prim('cylinder', pbr('mouth', (0.004, 0.004, 0.004), 0.9), (XL + 0.006, -0.011, HP + HC - 0.0060), (0, 0, 0.5), (0.0095, 0.0062, 0.0003), vertices=32, radius=1, depth=2)
vapor('steam', (XL + 0.006, -0.008, HP + HC + 0.085), (0.075, 0.075, 0.190), density=24.0, scale=0.75, seed=5.2, lift=2.0)
# ---- step 2: the dish of cold water, the can upside down in it, crushed, held by tongs
RD, HD, BD, WET = 0.088, 0.062, 0.004, 0.036
vessel('dish', cyl_profile(RD, HD, corner=0.010), wall=0.0030, base=BD, lip=0.0014, loc=(XR, 0, 0), wet=WET, color=(0.80, 0.93, 0.98), density=2.0)
TOPZ = BD + 0.010                                            # the can's mouth, 26 mm under the surface
can('can2', livery, (XR + 0.004, 0.0, TOPZ + HC), (math.pi, 0.05, 0.4), band=band, crush=(0.060, 0.030, 0.62, 3, 0.9, 0.6))
steel = metal('tongs', (0.56, 0.57, 0.59), 0.30, scratch=0.5)
ZG = TOPZ + HC - 0.060                                       # the tongs grip the waist
PV = (XR + 0.120, 0.0, ZG + 0.105)                           # their pivot, up and to the right
for sy in (-1, 1):
    tube('jaw%d' % sy, [(XR - 0.012, sy * 0.016, ZG - 0.004), (XR + 0.010, sy * 0.026, ZG), (XR + 0.050, sy * 0.024, ZG + 0.030), (PV[0], sy * 0.003, PV[2]),
                        (PV[0] + 0.090, -sy * 0.016, PV[2] + 0.080), (PV[0] + 0.200, -sy * 0.022, PV[2] + 0.170)], 0.0034, steel, res=8)
prim('cylinder', steel, PV, (math.pi / 2, 0, 0), (0.0048, 0.0048, 0.0046), vertices=24, radius=1, depth=2, bevel=0.0008)
anchor('plate', (XL, -0.105, 0.0)); anchor('s1', (XL - 0.075, 0.0, HP + HC + 0.075)); anchor('turn', (-0.012, 0.0, 0.200)); anchor('arrow', (-0.012, 0.0, 0.150))
anchor('s2', (XR - 0.020, 0.0, 0.262)); anchor('water', (XR, -RD - 0.012, 0.0))
camera((-0.010, -1.02, 0.300), (-0.010, 0.0, 0.118), 17.6, fstop=8.0, focus=1.00)
shoot()
