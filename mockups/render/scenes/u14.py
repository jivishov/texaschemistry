"""Lesson 1.4 opener: one sample of water measured three ways. A 25 mL burette on a stand that has delivered 24.62 mL
(its meniscus stands just above the 25 mark), a 25 mL graduated cylinder holding 24.6 mL, and a 50 mL beaker holding
about 25 mL. Each level is placed from the volume and the vessel's bore."""
import sys, os, math
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
from studio import *

room(bench='slate', seed=4)
# ---- the burette: bore 5.15 mm radius, so 25 mL is 0.300 m of scale; the 25 mark is 0.045 m above the inside floor
XB, YB, ZB = -0.105, 0.030, 0.085; RB, SC = 0.00515, 0.300
end = stand('stand', (XB + 0.040, YB, 0.0), h=0.70, arm=0.06, arm_z=0.186, base=(0.12, 0.16, 0.012))   # the rod stands beside the burette, not behind it
level = 0.045 + (25.00 - 24.62) / 25.0 * SC
vessel('burette', [(0.0013, 0.0), (0.0013, 0.012), (0.0030, 0.024), (RB, 0.034), (RB, 0.045 + SC + 0.04)], wall=0.0011, base=0.001, loc=(XB, YB, ZB), wet=level, meniscus=0.0012)
marks('bmarks', RB + 0.0013, ZB + 0.001 + 0.045, ZB + 0.001 + 0.045 + SC, 25, 5, loc=(XB, YB, 0), span=0.30, text={0: '25', 5: '20', 10: '15', 15: '10', 20: '5'}, font_px=120)
ptfe = pbr('ptfe', (0.90, 0.90, 0.88), 0.35, **{'Subsurface Weight': 0.3, 'Subsurface Radius': (0.01, 0.01, 0.01), 'Subsurface Scale': 0.2})
prim('cylinder', ptfe, (XB, YB, ZB + 0.004), (0, math.pi / 2, 0), (0.0042, 0.0042, 0.016), vertices=32, radius=1, depth=2, bevel=0.0008)
box(ptfe, (0.005, 0.022, 0.009), (XB + 0.0185, YB, ZB - 0.0005), bevel=0.0015)
prim('cylinder', clear_glass(), (XB, YB, ZB + 0.004), (0, math.pi / 2, 0), (0.0062, 0.0062, 0.009), vertices=32, radius=1, depth=2, bevel=0.001)
turned('tip', [(0.0, -0.052), (0.0009, -0.052), (0.0022, -0.030), (0.0026, 0.0), (0.0, 0.0)], clear_glass(), (XB, YB, ZB - 0.002), n=32)
dark = pbr('clamp', (0.05, 0.055, 0.06), 0.45)
for sx in (-1, 1): box(dark, (0.007, 0.026, 0.018), (XB + sx * (RB + 0.0048), YB + 0.004, 0.186 - 0.009), bevel=0.0015)
box(dark, (0.046, 0.010, 0.014), (XB + 0.024, YB + 0.012, 0.186 - 0.007), bevel=0.0015)
# ---- the 25 mL cylinder: bore 9.5 mm radius, 25 mL is 88.2 mm of scale
RC, FOOT, FL = 0.0095, 0.006, 0.004; SCY = 25e-6 / (math.pi * RC ** 2)
turned('foot', [(0.0, 0.0), (0.027, 0.0), (0.028, 0.001), (0.028, FOOT - 0.001), (0.026, FOOT), (0.0, FOOT)], clear_glass(), (0.035, 0, 0), n=6, smooth=False)
vessel('cyl', cyl_profile(RC, 0.132), wall=0.0013, base=FL, lip=0.0012, loc=(0.035, 0, FOOT - 0.0005), wet=24.6 / 25.0 * SCY, meniscus=0.0011)
marks('cmarks', RC + 0.0015, FOOT + FL, FOOT + FL + SCY, 5, 5, loc=(0.035, 0, 0), span=0.24, text={1: '5', 2: '10', 3: '15', 4: '20', 5: '25'}, font_px=110)
# ---- the 50 mL beaker: bore 21 mm radius; its marks are 10 mL apart and it reads only to the nearest few mL
RK, BK = 0.021, 0.0028; mL = 1e-6 / (math.pi * RK ** 2)
vessel('beaker', beaker_profile(RK, 0.057, corner=0.004), wall=0.0013, base=BK, lip=0.0012, loc=(0.135, 0.0, 0), wet=25 * mL)
marks('kmarks', RK + 0.0015, BK + 10 * mL, BK + 40 * mL, 3, 1, loc=(0.135, 0, 0), span=0.13, text={0: '10', 1: '20', 2: '30', 3: '40'}, font_px=110)
anchor('bur', (XB - 0.050, YB, ZB + level + 0.012)); anchor('cyl', (0.035, 0.0, FOOT + 0.132 + 0.008)); anchor('bk', (0.135, 0.0, 0.057 + 0.008))   # beside the burette's meniscus; above the other two
camera((0.0, -0.66, 0.150), (-0.012, 0.0, 0.094), 18.0, fstop=8.0, focus=0.66)
shoot()
