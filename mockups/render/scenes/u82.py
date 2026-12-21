"""Lesson 8.2 opener: three glasses of clear water, each with the probe of a conductivity meter in it. Distilled water
reads 1.1 µS/cm, the river at Goliad 1,160 µS/cm, seawater 53,100 µS/cm, all at 25 °C. The waters look the same."""
import sys, os, math
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
from studio import *

room(bench='slate', seed=21)
def tumbler(r0=0.029, r1=0.035, h=0.112, corner=0.005):
    return [(r0 - corner, 0.0)] + arc((r0 - corner, corner), corner, -math.pi / 2, 0, 8)[1:] + [(r0 + (r1 - r0) * t / 6, corner + (h - corner) * t / 6) for t in range(1, 7)]
for i, (x, val) in enumerate(((-0.235, '1.1'), (-0.015, '1,160'), (0.205, '53,100'))):
    vessel('glass%d' % i, tumbler(), wall=0.0019, base=0.007, loc=(x, 0.0, 0), wet=0.078)
    lead = meter('meter%d' % i, val, (x + 0.108, 0.035, 0), yaw=-0.12, unit='')
    probe('probe%d' % i, (x + 0.004, 0.004, 0.012), (x + 0.021, 0.013, 0.150), lead)
    anchor('g%d' % i, (x, -0.05, 0.0)); anchor('m%d' % i, (x + 0.108, -0.035, 0.0))
camera((0.045, -0.98, 0.27), (0.045, 0.0, 0.060), 19.2, fstop=7.1, focus=1.0)
shoot()
