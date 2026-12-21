"""Lesson 9.4 opener: two beakers, each 0.10 M. The first holds hydrochloric acid and its pH meter reads 1.00; the second
holds acetic acid and its meter reads 2.88. Both liquids are colorless. Values calculated for 25 °C."""
import sys, os, math
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
from studio import *

room(bench='slate', seed=12)
R, HB = 0.034, 0.092
for i, (x, val) in enumerate(((-0.150, '1.00'), (0.060, '2.88'))):
    vessel('beaker%d' % i, beaker_profile(R, HB), wall=0.0015, base=0.003, lip=0.0014, loc=(x, 0.0, 0), wet=0.050)
    marks('grad%d' % i, R + 0.0017, 0.022, 0.072, 5, 2, loc=(x, 0.0, 0), span=0.11, text={1: '50', 2: '100', 3: '150', 4: '200'}, font_px=96)
    lead = meter('meter%d' % i, val, (x + 0.118, 0.012, 0), yaw=-0.16, unit='pH')
    probe('probe%d' % i, (x + 0.004, 0.004, 0.006), (x + 0.020, 0.012, 0.128), lead)
    anchor('b%d' % i, (x, -R - 0.016, 0.0)); anchor('m%d' % i, (x + 0.118, -0.055, 0.0))
camera((0.03, -0.80, 0.225), (0.022, 0.0, 0.058), 17.6, fstop=7.1, focus=0.82)
shoot()
