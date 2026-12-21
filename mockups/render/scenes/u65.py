"""Lesson 6.5 opener: four flasks of the same dilute hydrochloric acid (4.38 g HCl each) with 0.486, 0.972, 1.94 and
2.92 g of magnesium added, a balloon on each. The balloons are sized from the moles of hydrogen made: 0.020, 0.040, 0.060
and 0.060 mol at room conditions, so radii of 4.9, 6.2, 7.1 and 7.1 cm. Unreacted magnesium (0.48 g and 1.46 g) lies in
flasks 3 and 4 as two and six strips."""
import sys, os, math
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
from studio import *

room(bench='slate', seed=14)
R, H, NR, NH, BASE = 0.041, 0.135, 0.0150, 0.030, 0.003
mg = metal_of('magnesium', rough=0.38); g = np.random.default_rng(5)
XS = (-0.255, -0.085, 0.085, 0.255); RB = (0.049, 0.062, 0.071, 0.071); LEFT = (0, 0, 2, 6)
for i, x in enumerate(XS):
    vessel('flask%d' % i, flask_profile(R, H, NR, NH), wall=0.0016, base=BASE, lip=0.0012, loc=(x, 0, 0), wet=0.030)
    balloon('balloon%d' % i, (0.72, 0.045, 0.06), RB[i], (x, 0, H + BASE), NR + 0.0016)
    for k in range(LEFT[i]):
        a = g.uniform(0, 6.28); d = g.uniform(0.004, 0.024)
        box(mg, (0.011, 0.0032, 0.0004), (x + d * math.cos(a), d * math.sin(a), BASE + 0.0003 + 0.0005 * k), (g.uniform(-0.08, 0.08), g.uniform(-0.08, 0.08), g.uniform(0, 3.14)), bevel=0.0)
    anchor('f%d' % i, (x, -R - 0.02, 0.0))
anchor('all', (-0.335, 0.0, 0.338))
camera((0.0, -1.42, 0.30), (0.0, 0.0, 0.162), 16.6, fstop=8.0, focus=1.42)
shoot()
