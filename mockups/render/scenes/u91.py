"""Lesson 9.1 opener: inside a fume hood, two open bottles a short distance apart, concentrated hydrochloric acid and
concentrated ammonia solution. Their vapors meet between them and a white cloud of solid ammonium chloride forms there.
The labels are printed from the strings below."""
import sys, os, math
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
from studio import *

room(bench='stone', seed=15)
# the hood: its dark back panel stands close behind the work surface
panel = pbr('hood', (0.050, 0.055, 0.060), 0.55)
box(panel, (1.6, 0.02, 1.0), (0, 0.24, 0), bevel=0.0)
R, H, NR, NH = 0.036, 0.130, 0.0135, 0.020
BOT = ((-0.125, [('HCl', 1.7, True), ('conc.', 0.8, True), ('hydrochloric acid', 0.9, True)]), (0.125, [('NH\u2083', 1.7, True), ('conc.', 0.8, True), ('ammonia solution', 0.9, True)]))
for i, (x, lines) in enumerate(BOT):
    vessel('bottle%d' % i, bottle_profile(R, H, NR, NH), wall=0.0022, base=0.004, loc=(x, 0, 0), wet=0.082)
    label('label%d' % i, lines, R + 0.0026, 0.030, 0.086, loc=(x, 0, 0), span=0.27)
    cap('cap%d' % i, NR + 0.0045, 0.018, (x + (0.062 if i else -0.062), -0.050, 0.0), color=(0.55, 0.06, 0.05) if i == 0 else (0.06, 0.16, 0.45))
    vapor('fume%d' % i, (x * 0.62, 0.0, H + 0.050), (0.13, 0.05, 0.08), density=28.0, scale=1.6, seed=1.7 + i, core=0.3, bell=True)
    anchor('b%d' % i, (x, -R - 0.02, 0.0))
vapor('cloud', (0.0, 0.0, H + 0.058), (0.17, 0.09, 0.125), density=150.0, scale=1.7, seed=4.2, core=0.5, bell=True)
anchor('cloud', (0.0, 0.0, H - 0.012))
camera((0.0, -0.80, 0.200), (0.0, 0.0, 0.092), 22.5, fstop=8.0, focus=0.80)
shoot()
