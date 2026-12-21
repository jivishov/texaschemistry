"""Lesson 6.3 opener: three beakers on a bench. Beaker 1: a copper wire in a pale blue solution, its wetted length
coated with gray crystals of silver. Beaker 2: a white solid settling out of a clear solution that it has clouded.
Beaker 3: a fizzing liquid, bubbles rising from white powder on the bottom."""
import sys, os, math
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
from studio import *

room(bench='slate', seed=9)
R, HB, WET, BASE = 0.034, 0.092, 0.056, 0.003
XS = (-0.118, 0.0, 0.118); g = np.random.default_rng(11)
white = powder('white_solid', (0.93, 0.93, 0.91), grain=1400, rough=0.85, sss=0.3)
for i, x in enumerate(XS):
    kw = [dict(color=(0.36, 0.72, 1.0), density=13.0), dict(haze=7.5, haze_color=(0.96, 0.96, 0.95)), dict()][i]
    vessel('beaker%d' % i, beaker_profile(R, HB), wall=0.0015, base=BASE, lip=0.0014, loc=(x, 0.0, 0), wet=WET, **kw)
    marks('grad%d' % i, R + 0.0017, 0.022, 0.072, 5, 2, loc=(x, 0.0, 0), span=0.11, text={1: '50', 2: '100', 3: '150', 4: '200'}, font_px=96)
    anchor('b%d' % i, (x, -R - 0.018, 0.0))
# beaker 1: the wire leans on the rim; below the surface it carries a crust of small gray crystals
x = XS[0]; foot = Vector((x - 0.006, 0.002, BASE + 0.002)); head = Vector((x + 0.026, 0.010, 0.150))
tube('wire', [tuple(foot), tuple(foot + (head - foot) * 0.5), tuple(head)], 0.0011, metal('wire_cu', (0.90, 0.40, 0.20), 0.24))
silver = pbr('silver_crystal', (0.50, 0.50, 0.50), 0.55, 0.35)
pts = []
for _ in range(520):
    t = g.uniform(0.0, 0.345) ** 0.9; c = foot + (head - foot) * t; a = g.uniform(0, 6.28); d = abs(g.normal(0, 0.0022)) + 0.0009; s = g.uniform(0.0007, 0.0020)
    pts.append((c.x + d * math.cos(a), c.y + d * math.sin(a), max(BASE + s, c.z + g.normal(0, 0.001)), s))
for _ in range(60):
    a = g.uniform(0, 6.28); d = abs(g.normal(0, 0.008)); s = g.uniform(0.0006, 0.0014); pts.append((foot.x + d * math.cos(a), foot.y + d * math.sin(a), BASE + s * 0.5, s))
cubes('silver', silver, pts, seed=2)
# beaker 2: the solid lies in a layer on the floor, with flocs still coming down through the cloudy liquid
x = XS[1]; heap('settled', white, R - 0.004, 0.0075, (x, 0, BASE), rough=0.5, seed=4)
spheres('flocs', white, [(x + (R - 0.006) * math.sqrt(u) * math.cos(a), (R - 0.006) * math.sqrt(u) * math.sin(a), BASE + 0.008 + 0.036 * z ** 1.6, s)
                         for u, a, z, s in zip(g.uniform(0, 1, 90), g.uniform(0, 6.28, 90), g.uniform(0, 1, 90), g.uniform(0.0006, 0.0017, 90))], seg=8)
# beaker 3: powder on the floor, bubbles all the way up and a ring of foam at the surface
x = XS[2]; heap('carbonate', white, 0.021, 0.0055, (x, 0, BASE), rough=0.7, seed=6)
bubbles('fizz', (x, 0, 0), R - 0.003, BASE + 0.004, BASE + WET, 420, size=(0.0005, 0.0019), seed=8, top=260, rise=1.3)
camera((0.0, -0.80, 0.215), (0.0, 0.0, 0.050), 16.6, fstop=7.1, focus=0.80)
shoot()
