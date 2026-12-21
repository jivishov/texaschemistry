"""Lesson 5.1 opener: a cloth bag of nickels on a bank's bench scale that reads 1,250.0 g, and one nickel beside the
scale (5.000 g, 21.21 mm across). The bag is sized for 250 coins."""
import sys, os, math
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
from studio import *

room(bench='slate', seed=11)
hp, (px, py, pz) = balance('scale', '1,250.0 g', (-0.030, 0.0, 0.0), pan_r=0.078, size=(0.215, 0.250, 0.046))
plain = cloth('canvas_plain', (0.20, 0.165, 0.11), weave=620.0, depth=0.0011)
canvas = cloth('canvas', (0.20, 0.165, 0.11), weave=620.0, depth=0.0011, print_im=lettering('nickels', 'NICKELS'), print_size=(0.070, 0.019), print_at=(0.0, 0.002), ink=(0.012, 0.02, 0.07))
RB = 0.054
bag = rock('bag', canvas, RB, (px, py, pz + RB * 0.62), (1.16, 1.0, 0.74), seed=3, rough=0.055, freq=1.9, sub=6, flat=0.16)
# the gathered neck and its cord
neck = turned('neck', [(0.0, 0.0), (0.020, 0.0), (0.011, 0.012), (0.0095, 0.020), (0.017, 0.034), (0.019, 0.040), (0.0, 0.036)], plain, (px + 0.004, py, pz + RB * 1.30), (0.10, 0.06, 0), n=132)
# the cloth is gathered under the cord: pleats run up the neck, deepest where the cord pinches it
for v in neck.data.vertices:
    r = math.hypot(v.co.x, v.co.y)
    if r > 1e-5:
        k = 1 + 0.20 * math.sin(11 * math.atan2(v.co.y, v.co.x) + 9 * v.co.z / 0.04) * min(1.0, v.co.z / 0.008); v.co.x *= k; v.co.y *= k
prim('torus', pbr('cord', (0.30, 0.22, 0.12), 0.9), (px + 0.004, py - 0.002, pz + RB * 1.30 + 0.019), (0.10, 0.06, 0), major_radius=0.0108, minor_radius=0.0016, major_segments=40, minor_segments=8)
ni = metal('cupronickel', (0.62, 0.60, 0.56), 0.46, scratch=0.6)
coin('nickel', ni, loc=(0.118, -0.104, 0.0106), rot=(math.radians(-64), 0, 0.0))
anchor('read', (px, -0.150, 0.0)); anchor('bag', (px, py, pz + RB * 1.30 + 0.062)); anchor('coin', (0.118, -0.135, 0.0))
camera((0.02, -0.86, 0.27), (0.022, 0.0, 0.070), 16.8, fstop=8.0, focus=0.86)
shoot()
