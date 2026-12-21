"""Lesson 8.4 opener: a glass pitcher of iced tea, ice cubes floating and a small heap of sugar grains still on the
bottom, beside a steaming cup of hot tea with no sugar left in it."""
import sys, os, math
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
from studio import *

room(bench='slate', seed=13)
XP, XC = -0.085, 0.120; tea = (0.86, 0.40, 0.09)
RP, HP, WET, BASE = 0.050, 0.200, 0.150, 0.005
vessel('pitcher', cyl_profile(RP, HP, corner=0.008), wall=0.0026, base=BASE, lip=0.0016, loc=(XP, 0, 0), wet=WET, color=tea, density=13.0)
handle('phandle', clear_glass(), (XP + RP + 0.0026, 0.0, 0.165), (XP + RP + 0.0026, 0.0, 0.060), out=0.045, r=0.0062)
g = np.random.default_rng(6)
ice('ice', [(XP + 0.026 * math.cos(a) * k, 0.026 * math.sin(a) * k, BASE + WET - 0.009 - dz, 0.026, 0.5)
            for a, k, dz in ((0.3, 1.0, 0.0), (2.4, 1.0, 0.002), (4.4, 0.95, 0.0), (1.3, 0.25, 0.024), (3.4, 0.7, 0.026), (5.4, 0.8, 0.022))], seed=2)
sugar = powder('sugar', (0.94, 0.93, 0.90), grain=1500, rough=0.5, sparkle=0.4, sss=0.3)
heap('sugar', sugar, 0.034, 0.013, (XP - 0.004, -0.006, BASE), rough=0.6, seed=4)
cubes('grains', sugar, [(XP - 0.004 + d * math.cos(a), -0.006 + d * math.sin(a), BASE + 0.0006, s) for a, d, s in zip(g.uniform(0, 6.28, 160), 0.020 + abs(g.normal(0, 0.009, 160)), g.uniform(0.0007, 0.0014, 160)) if d < RP - 0.006], seed=5)
# the cup: white stoneware, tea almost to the brim, steam above it
RM, HM = 0.039, 0.086
china = pbr('china', (0.86, 0.86, 0.84), 0.22, 0.0, 0.6)
vessel('mug', cyl_profile(RM, HM, corner=0.010), wall=0.0042, base=0.006, loc=(XC, 0, 0), material=china, wet=0.072, color=tea, density=24.0)
handle('mhandle', china, (XC + RM + 0.0042, 0.0, 0.070), (XC + RM + 0.0042, 0.0, 0.024), out=0.030, r=0.0058)
vapor('steam', (XC + 0.004, 0.0, 0.006 + 0.072 + 0.100), (0.085, 0.085, 0.200), density=34.0, scale=0.7, seed=3.1, lift=2.4)
anchor('iced', (XP - 0.030, -0.075, 0.0)); anchor('hot', (XC + 0.030, -0.062, 0.0))
camera((0.02, -0.92, 0.285), (0.02, 0.0, 0.118), 17.6, fstop=8.0, focus=0.92)
shoot()
