"""Lesson 5.4 opener: one kilogram each of two iron minerals. Hematite, Fe2O3, as a rounded reddish gray lump (kidney
ore), and magnetite, Fe3O4, as a black eight-sided crystal. Sizes follow the densities: 5.26 and 5.17 g/cm3, so each
kilogram is about 190 cm3."""
import sys, os, math
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
from studio import *
from mathutils import Quaternion

room(bench='slate', seed=7)
# hematite: 190 cm3 as a cluster of rounded lobes, steel gray with red-brown where it has weathered
hem = stone('hematite', (0.045, 0.038, 0.04), (0.10, 0.085, 0.085), rough=0.52, metal=0.45, scale=30, bumpy=0.9, patch=((0.17, 0.045, 0.032), 0.34))
X = -0.078
for i, (dx, dy, dz, r, sx) in enumerate(((0.0, 0.0, 0.026, 0.031, 1.0), (-0.027, -0.006, 0.020, 0.022, 1.0), (0.028, -0.004, 0.019, 0.022, 1.0), (-0.010, -0.024, 0.015, 0.017, 1.0),
                                         (0.014, -0.026, 0.014, 0.016, 1.0), (0.002, 0.022, 0.020, 0.022, 1.0), (-0.030, 0.016, 0.014, 0.015, 1.0), (0.034, 0.018, 0.013, 0.014, 1.0),
                                         (-0.016, -0.012, 0.038, 0.016, 1.0), (0.017, -0.010, 0.040, 0.015, 1.0), (0.000, -0.020, 0.030, 0.014, 1.0), (-0.040, -0.008, 0.010, 0.011, 1.0), (0.043, -0.006, 0.009, 0.010, 1.0),
                                         (-0.022, -0.030, 0.008, 0.009, 1.0), (0.027, -0.032, 0.008, 0.009, 1.0), (0.004, -0.036, 0.007, 0.008, 1.0))):
    rock('hem%d' % i, hem, r, (X + dx, dy, dz), (sx, 1.0, 0.92), seed=i + 2, rough=0.09, freq=1.4, sub=5, flat=0.18 if dz < 0.016 else 0.0)
# magnetite: 193 cm3 as an octahedron of edge 7.4 cm, lying on one face
mag = stone('magnetite', (0.012, 0.012, 0.014), (0.035, 0.035, 0.04), rough=0.30, metal=0.85, scale=90, bumpy=0.25)
a = 0.0743; o = octahedron('mag', mag, a, (0.082, 0.0, a / math.sqrt(6)), bevel=0.0009)
o.rotation_mode = 'QUATERNION'
o.rotation_quaternion = Quaternion((0, 0, 1), 0.62) @ Quaternion((1, 0, 0), math.radians(234.7356)) @ Quaternion((0, 0, 1), math.pi / 4)
grains('chips', mag, 9, (0.118, -0.050, 0), (0.004, 0.012), 0.0028, seed=5)
anchor('hem', (X, -0.045, 0.0)); anchor('mag', (0.082, -0.052, 0.0)); anchor('mid', (0.002, 0.0, 0.058))
camera((0.0, -0.62, 0.150), (0.002, 0.0, 0.020), 15.0, fstop=8.0, focus=0.62)
shoot()
