"""Lesson 2.4 opener: a fireworks show over a lake at night. Four shells at different moments after they open: red
(a strontium compound), green (barium), yellow (sodium) and blue (copper). Shells open 100 to 170 m up and 60 to 100 m
across; the camera stands on the near shore, 800 m away."""
import sys, os, math
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
from studio import *

night(stars=0.16)
D = 640.0
burst('red', (-132.0, D, 97.0), 46.0, (1.0, 0.045, 0.025), n=130, stage=1.0, droop=0.10, trail=0.80, head=0.62, seed=1)
burst('green', (-26.0, D + 40, 66.0), 30.0, (0.07, 1.0, 0.13), n=100, stage=0.62, droop=0.04, trail=0.56, head=0.55, seed=2)
burst('yellow', (72.0, D - 30, 112.0), 42.0, (1.0, 0.66, 0.06), n=120, stage=1.28, droop=0.30, trail=1.05, head=0.60, seed=3, cut=0.18)
burst('blue', (160.0, D + 20, 74.0), 34.0, (0.05, 0.20, 1.0), n=110, stage=0.9, droop=0.08, trail=0.74, head=0.58, seed=4, strength=52.0)
# the smoke the earlier shells left, lit by the new ones, and the rising tail of the next shell
for i, (x, z, s) in enumerate(((-132.0, 97.0, 70.0), (72.0, 112.0, 80.0), (20.0, 92.0, 60.0))):
    vapor('smoke%d' % i, (x + 8, D + 30, z + 4), (s, s, s * 0.8), color=(0.75, 0.75, 0.78), density=0.008, scale=1.1, seed=2.0 + i, bell=True)
spheres('rise', glowing('rise_m', (1.0, 0.72, 0.35), 30.0), [(-74.0 + 0.006 * k, D, 5.0 + k * 0.26, 0.14 + 0.0016 * k) for k in range(140)], seg=5)
camera((0.0, 0.0, 2.2), (12.0, D, 62.0), 17.6, fstop=None)
shoot()
