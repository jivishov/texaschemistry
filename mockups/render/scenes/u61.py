"""Lesson 6.1 opener: the same reaction on two digital balances. Left: baking soda and vinegar fizz in an open cup and the
gas leaves; the display reads 26.68 g (it began at 27.20 g). Right: the reaction runs in a sealed jar; the display reads
171.20 g, as it did at the start."""
import sys, os, math
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
from studio import *

room(bench='slate', seed=10)
XA, XB = -0.130, 0.130
white = powder('soda', (0.93, 0.93, 0.91), grain=1400, rough=0.85, sss=0.3)
# the open cup: a clear plastic cup, vinegar, soda on the bottom, a head of foam
hp, (px, py, pz) = balance('balA', '26.68 g', (XA, 0.0, 0.0))
cup = [(0.018, 0.0), (0.0205, 0.002), (0.027, 0.070)]
vessel('cup', cup, wall=0.0007, base=0.0012, lip=0.0006, loc=(px, py, pz), wet=0.034, material=glass('ps', ior=1.56))
heap('sodaA', white, 0.014, 0.004, (px, py, pz + 0.0012), rough=0.6, seed=3)
bubbles('fizzA', (px, py, 0), 0.020, pz + 0.004, pz + 0.0012 + 0.034, 300, size=(0.0005, 0.0016), seed=2, top=0, rise=1.2)
g = np.random.default_rng(4)
spheres('foamA', glass('film', ior=1.33), [(px + 0.0195 * math.sqrt(u) * math.cos(a), py + 0.0195 * math.sqrt(u) * math.sin(a), pz + 0.0012 + 0.034 + z * 0.006, s)
                                          for u, a, z, s in zip(g.uniform(0, 1, 520), g.uniform(0, 6.28, 520), g.uniform(0, 1, 520), g.uniform(0.0008, 0.0022, 520))], seg=10)
# the sealed jar: the same mixture under a screwed-down lid
hp, (qx, qy, qz) = balance('balB', '171.20 g', (XB, 0.0, 0.0))
jar = [(0.030, 0.0), (0.034, 0.004), (0.034, 0.072), (0.031, 0.080), (0.031, 0.090)]
vessel('jar', jar, wall=0.0022, base=0.004, loc=(qx, qy, qz), wet=0.034)
heap('sodaB', white, 0.018, 0.004, (qx, qy, qz + 0.004), rough=0.6, seed=6)
bubbles('fizzB', (qx, qy, 0), 0.030, qz + 0.006, qz + 0.004 + 0.034, 360, size=(0.0005, 0.0017), seed=5, top=200, rise=1.2)
lid = metal('lid', (0.80, 0.66, 0.30), 0.28)
turned('lid', [(0.0, 0.0), (0.0345, 0.0), (0.0355, 0.001), (0.0355, 0.013), (0.0345, 0.014), (0.0, 0.014)], lid, (qx, qy, qz + 0.004 + 0.090 - 0.010), n=96)
anchor('ra', (XA, -0.118, 0.0)); anchor('rb', (XB, -0.118, 0.0)); anchor('ga', (XA + 0.062, 0.02, pz + 0.105)); anchor('gb', (XB + 0.070, 0.02, qz + 0.070))
anchor('la', (XA, 0.02, pz + 0.135)); anchor('lb', (XB, 0.02, qz + 0.135))
camera((0.0, -0.86, 0.26), (0.0, 0.0, 0.078), 17.6, fstop=8.0, focus=0.86)
shoot()
