"""Lesson 1.2 opener: two glass dishes after eight days. Dish A held seawater and is dry: a white crust of salt covers
its floor. Dish B holds an iron nail in seawater: the nail is coated in orange-brown rust and flakes of rust lie beside it."""
import sys, os, math
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
from studio import *

room(bench='slate', seed=6)
R, HD, BASE = 0.046, 0.017, 0.0022
XA, XB = -0.062, 0.062; g = np.random.default_rng(3)
vessel('dishA', beaker_profile(R, HD, corner=0.004), wall=0.0017, base=BASE, loc=(XA, 0, 0))
vessel('dishB', beaker_profile(R, HD, corner=0.004), wall=0.0017, base=BASE, loc=(XB, 0, 0), wet=0.0085, color=(1.0, 0.78, 0.50), density=2.6)
# dish A: the crust, thicker in a ring where the last water dried, with cube-shaped crystals standing out of it
salt = powder('salt', (0.95, 0.95, 0.94), grain=1100, rough=0.7, sparkle=0.3, sss=0.4)
heap('crust', salt, R - 0.0062, 0.0016, (XA, 0, BASE), rough=0.25, seed=2, rings=30)
pts = []
for _ in range(900):
    a = g.uniform(0, 6.28); d = (R - 0.007) * math.sqrt(g.uniform(0, 1)); edge = math.exp(-((R - 0.007 - d) / 0.006) ** 2); s = g.uniform(0.0005, 0.0013) * (1 + 1.2 * edge)
    if g.uniform() < 0.35 + 0.65 * edge: pts.append((XA + d * math.cos(a), d * math.sin(a), BASE + 0.0008 + s * 0.3, s))
cubes('saltx', crystal('saltxm', cloud=0.5, density=30.0), pts, seed=4)
# dish B: the nail on the floor, rough with rust, and flakes that have come off it
rust = stone('rust', (0.10, 0.028, 0.010), (0.30, 0.095, 0.022), rough=0.9, scale=420, bumpy=1.6, patch=((0.10, 0.035, 0.02), 0.3))
nail('nail', rust, 0.064, 0.0021, (XB - 0.028, -0.004, BASE + 0.0042), (0, math.pi / 2, 0.14))
for k in range(34):
    t = g.uniform(0.04, 0.96); px = XB - 0.028 + 0.058 * t * math.cos(0.14); py = -0.004 + 0.058 * t * math.sin(0.14)
    rock('blister%d' % k, rust, g.uniform(0.0012, 0.0026), (px + g.normal(0, 0.0006), py + g.normal(0, 0.0012), BASE + 0.0042 + g.normal(0, 0.0012)), (1.3, 1.0, 0.8), seed=k + 1, rough=0.35, freq=2.0, sub=2)
fl = []
for _ in range(70):
    a = g.uniform(0, 6.28); d = abs(g.normal(0, 0.011)) + 0.002; fl.append((XB - 0.002 + d * math.cos(a) * 1.6, -0.006 + d * math.sin(a), BASE + 0.0004, g.uniform(0.0006, 0.0018)))
cubes('flakes', rust, [p for p in fl if (p[0] - XB) ** 2 + p[1] ** 2 < (R - 0.006) ** 2], seed=9)
anchor('a', (XA, -R - 0.016, 0.0)); anchor('b', (XB, -R - 0.016, 0.0))
camera((0.0, -0.40, 0.235), (0.0, -0.006, 0.004), 15.6, fstop=9.0, focus=0.46)
shoot()
