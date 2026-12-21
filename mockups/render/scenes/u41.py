"""Lesson 4.1 opener: sodium, a soft metal (a block on a dish, dull where the air has reached it, with one freshly cut
shiny face), a stoppered flask of chlorine, a pale yellow-green gas, and what they make together: a small pile of clear
cube-shaped crystals of sodium chloride."""
import sys, os, math
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
from studio import *

room(bench='slate', seed=8)
XN, XC, XS = -0.128, -0.006, 0.122
# sodium: a cut block in a glass dish. The crust is dull gray-white; the cut face is bright metal
vessel('dish', beaker_profile(0.050, 0.013, corner=0.004), wall=0.0017, base=0.002, loc=(XN, 0, 0))
crust = stone('na_crust', (0.020, 0.020, 0.020), (0.042, 0.042, 0.040), rough=0.85, scale=120, bumpy=1.2, patch=((0.085, 0.085, 0.08), 0.3))
box(crust, (0.052, 0.034, 0.026), (XN, 0.0, 0.0021), (0.0, 0.0, 0.30), bevel=0.0022, segs=3)
cut = metal('na_cut', (0.80, 0.80, 0.78), 0.22, scratch=0.7)
c, s_ = math.cos(0.30), math.sin(0.30)
box(cut, (0.0470, 0.0006, 0.0212), (XN + 0.0171 * s_, -0.0171 * c, 0.0045), (0.0, 0.0, 0.30), bevel=0.0)
# chlorine in a stoppered flask
R, H, NR, NH, BASE = 0.040, 0.128, 0.0125, 0.030, 0.003
prof = flask_profile(R, H, NR, NH)
vessel('flask', prof, wall=0.0016, base=BASE, lip=0.0010, loc=(XC, 0, 0))
gas('chlorine', prof, (XC, 0, 0), base=BASE, color=(0.62, 0.86, 0.12), density=14.0, top=H - 0.016)
stop = pbr('stopper', (0.10, 0.09, 0.085), 0.6)
turned('stop', [(0.0, -0.016), (NR - 0.0012, -0.016), (NR + 0.0006, 0.0), (NR + 0.0022, 0.008), (0.0, 0.008)], stop, (XC, 0, H + BASE + 0.0008), n=48)
# sodium chloride: a small pile of clear cubes
g = np.random.default_rng(7); pts = []
for _ in range(900):
    a = g.uniform(0, 6.28); d = abs(g.normal(0, 0.019)); s = g.uniform(0.0024, 0.0050); hgt = max(0.0, 0.020 * math.exp(-(d / 0.017) ** 2) - 0.001) * g.uniform(0.0, 1.0)
    pts.append((XS + d * math.cos(a), d * math.sin(a) * 0.9, s * 0.5 + hgt, s))
cubes('salt', crystal('halite', cloud=0.4, density=14.0), pts, seed=3)
heap('salt_core', powder('salt_fine', (0.93, 0.93, 0.92), grain=1200, rough=0.6, sparkle=0.4, sss=0.4), 0.024, 0.014, (XS, 0, 0), rough=0.4, seed=5)
anchor('na', (XN, -0.062, 0.0)); anchor('cl', (XC, -0.052, 0.0)); anchor('salt', (XS, -0.050, 0.0))
anchor('plus', ((XN + XC) / 2 - 0.006, 0.0, 0.050)); anchor('arrow', ((XC + XS) / 2 + 0.004, 0.0, 0.050))
camera((0.0, -0.70, 0.185), (0.0, 0.0, 0.052), 16.6, fstop=8.0, focus=0.70)
shoot()
