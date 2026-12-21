"""Lesson 5.2 opener: one mole each of five substances on a bench, at true relative size.
Copper 63.546 g (7.09 cm3, a 1.92 cm cube), aluminum 26.982 g (9.99 cm3, 2.15 cm), sodium chloride 58.44 g (27.0 cm3,
3.00 cm), sucrose 342.30 g (215.7 cm3, a 6.00 cm block), water 18.02 g (18.0 mL in a 50 mL beaker)."""
import sys, os, math
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
from studio import *

room(bench='slate')
cu, al, na, su, wa = 0.01921, 0.02154, 0.03000, 0.05997, 0.021
X = {'cu': -0.128, 'al': -0.078, 'nacl': -0.018, 'sucrose': 0.064, 'water': 0.146}
box(metal_of('copper', scratch=0.5), (cu, cu, cu), (X['cu'], 0.004, 0), (0, 0, 0.32), bevel=0.0006)
box(metal_of('aluminum', scratch=0.6), (al, al, al), (X['al'], 0.0, 0), (0, 0, -0.22), bevel=0.0006)
box(crystal('halite', cloud=0.5, density=9.0), (na, na, na), (X['nacl'], 0.006, 0), (0, 0, 0.42), bevel=0.0009)
box(powder('sugar', (0.80, 0.79, 0.76), grain=2600, rough=0.5, sparkle=0.3, sss=0.3), (su, su, su), (X['sucrose'], 0.014, 0), (0, 0, -0.30), bevel=0.0022, segs=4)
grains('crumbs', powder('sugar2', (0.95, 0.94, 0.91), grain=1500, rough=0.4, sparkle=0.3), 70, (X['sucrose'] - 0.01, -0.028, 0), (0.012, 0.016), 0.0011, seed=5, flat=0.5)
# a 50 mL beaker with 18.0 mL of water: inner radius 2.0 cm, so the water stands 1.43 cm deep
vessel('beaker', beaker_profile(0.020, 0.056), wall=0.0013, base=0.0028, lip=0.0012, loc=(X['water'], 0.0, 0), wet=0.01433)
marks('grad', 0.0214, 0.012, 0.046, 4, 2, loc=(X['water'], 0.0, 0), span=0.20, text={1: '20', 2: '30', 3: '40'}, font_px=120)
for k, h in (('cu', cu), ('al', al), ('nacl', na), ('sucrose', su), ('water', 0.056)):
    anchor(k, (X[k], -0.02, 0.0)); anchor(k + '_top', (X[k], 0.0, h))
camera((0.012, -0.56, 0.115), (0.012, 0.0, 0.036), 18.5, fstop=8, focus=0.565)
shoot()
