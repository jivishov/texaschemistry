"""Lesson 9.2 opener: three bottles on a stockroom shelf. Two amber glass bottles labeled HNO3, nitric acid, and HNO2,
nitrous acid, and a white plastic bottle labeled NaOH, sodium hydroxide. The labels are printed from the strings below."""
import sys, os, math
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
from studio import *

room(bench='wood', seed=3, warm=0.6)
# the back of the shelf, close behind the bottles
box(pbr('board', (0.50, 0.46, 0.40), 0.7), (3.0, 0.02, 1.2), (0, 0.16, 0), bevel=0.0)
R, H, NR, NH = 0.043, 0.150, 0.0155, 0.020
amber = glass('amber', tint=(0.74, 0.37, 0.10))
hdpe = pbr('hdpe', (0.86, 0.86, 0.82), 0.46, **{'Subsurface Weight': 0.5, 'Subsurface Radius': (0.02, 0.02, 0.02), 'Subsurface Scale': 0.2})
BOTTLES = ((-0.135, 'HNO\u2083', 'nitric acid', 'amber'), (0.0, 'HNO\u2082', 'nitrous acid', 'amber'), (0.135, 'NaOH', 'sodium hydroxide', 'white'))
for i, (x, formula, name, kind) in enumerate(BOTTLES):
    if kind == 'amber':
        vessel('bottle%d' % i, bottle_profile(R, H, NR, NH), wall=0.0024, base=0.004, loc=(x, 0, 0), material=amber)
        cap('cap%d' % i, NR + 0.0045, 0.018, (x, 0, H + 0.004 - 0.012))
    else:
        prof = bottle_profile(R + 0.0024, H + 0.004, NR + 0.008, NH, shoulder=0.016)
        turned('bottle%d' % i, [(0.0, 0.0)] + prof + [(0.0, H + 0.004)], hdpe, (x, 0, 0), n=96)
        cap('cap%d' % i, NR + 0.0115, 0.020, (x, 0, H + 0.004 - 0.013), color=(0.10, 0.22, 0.46))
    label('label%d' % i, [(formula, 1.7, True), (name, 1.0, True)], R + 0.0028, 0.040, 0.098, loc=(x, 0, 0), span=0.26, yaw=0.0)
    anchor('b%d' % i, (x, -R - 0.012, 0.0))
camera((0.0, -0.78, 0.165), (0.0, 0.0, 0.074), 16.0, fstop=8.0, focus=0.74)
shoot()
