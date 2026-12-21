"""Lesson 1.5 opener: two unopened cans in a tank of water, the usual result. The can of regular soda rests upright on the
bottom; the can of sugar-free soda floats upright with only its top above the surface. Plain liveries, no brand."""
import sys, os, math
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
from studio import *

room(bench='slate', seed=9)
TW, TD, TH, WALL, WET = 0.34, 0.17, 0.215, 0.005, 0.168
tank('tank', (TW, TD, TH), WALL, wet=WET, color=(0.62, 0.88, 0.96), density=4.5)
# regular: on the bottom. Sugar-free: afloat, its top 7 mm above the water
can('regular', {'color': (0.42, 0.012, 0.018), 'metal': 0.35}, (-0.072, 0.004, WALL + 0.0004), (0, 0, 0.5), band=((0.80, 0.78, 0.74), 0.052, 0.058))
can('sugarfree', {'color': (0.78, 0.79, 0.80), 'metal': 0.9}, (0.076, -0.006, WALL + WET + 0.007 - 0.1222), (0.0, 0.035, 1.9), band=((0.10, 0.11, 0.12), 0.052, 0.058))
anchor('regular', (-0.072, -TD / 2 - 0.012, 0.0)); anchor('sugarfree', (0.076, -TD / 2 - 0.012, 0.0))
camera((0.04, -0.98, 0.30), (0.0, 0.0, 0.104), 16.6, fstop=6.3, focus=0.94)
shoot()
