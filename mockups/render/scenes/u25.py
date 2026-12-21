"""Lesson 2.5 opener: two neighbors in the periodic table. Left: a pea-sized piece of sodium, melted to a bright bead,
fizzes on water in a glass dish. Right: a neon tube bent into a star glows red-orange on a dark panel."""
import sys, os, math
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
from studio import *

room(bench='slate', seed=17, mood='dim', key=1.25)
XD, YD, XN = -0.095, 0.0, 0.140
# ---- the dish of water and the sodium on it
RD, HD, BD, WET = 0.074, 0.046, 0.004, 0.027
vessel('dish', cyl_profile(RD, HD, corner=0.008), wall=0.0026, base=BD, lip=0.0013, loc=(XD, YD, 0), wet=WET, color=(0.80, 0.93, 0.98), density=2.0)
SX, SY, SZ = XD + 0.016, YD - 0.014, BD + WET
prim('uv_sphere', metal('sodium', (0.78, 0.78, 0.76), 0.12, scratch=0.0), (SX, SY, SZ + 0.0036), scale=(0.0054, 0.0054, 0.0050), radius=1, segments=48, ring_count=24)
bubbles('fizz', (SX, SY, 0), 0.012, SZ - 0.004, SZ, 260, size=(0.0004, 0.0014), seed=4, top=210)
for i in range(1, 9):   # the track it has skated: a curl of froth that thins out behind it
    a = 0.5 + i * 0.36; rr = 0.036
    bubbles('wake%d' % i, (SX - rr * math.sin(0.5) + rr * math.sin(a) - 0.002 * i, SY - rr * math.cos(0.5) + rr * math.cos(a) + 0.030, 0), 0.0075, SZ - 0.0015, SZ, 34 - 3 * i, size=(0.0003, 0.0009), seed=20 + i, top=34 - 3 * i)
vapor('mist', (SX + 0.004, SY + 0.006, SZ + 0.058), (0.060, 0.060, 0.094), density=30.0, scale=0.9, seed=1.7, lift=1.5)
# ---- the neon tube: one length of glass bent into a star, its two ends turned back into the panel
ZC, RO, RI, Y0 = 0.086, 0.052, 0.022, 0.300
star = []
for k in range(11):
    a = math.pi / 2 + math.pi + k * math.pi / 5; rr = RI if k % 2 == 0 else RO      # starts and ends at the bottom inner corner
    star.append((XN + rr * math.cos(a), Y0, ZC + rr * math.sin(a)))
star[0] = (star[0][0] - 0.004, Y0, star[0][2]); star[-1] = (star[-1][0] + 0.004, Y0, star[-1][2])
star = [(star[0][0], Y0 + 0.022, star[0][2])] + star + [(star[-1][0], Y0 + 0.022, star[-1][2])]
bent_tube('neon', star, 0.0036, glowing('neon_gas', (1.0, 0.17, 0.035), 16.0), bend=0.006)
panel = pbr('panel', (0.012, 0.012, 0.013), 0.55)
box(panel, (0.160, 0.008, 0.160), (XN, Y0 + 0.026, 0.006), bevel=0.002)
box(panel, (0.176, 0.060, 0.006), (XN, Y0 + 0.020, 0.0), bevel=0.002)
for k in (1, 3, 5, 7, 9):   # the clips that hold the tube off the panel at its outer points
    a = math.pi / 2 + math.pi + k * math.pi / 5
    prim('cylinder', pbr('clip%d' % k, (0.5, 0.5, 0.5), 0.3, **{'Transmission Weight': 0.8}), (XN + (RO - 0.008) * math.cos(a), Y0 + 0.012, ZC + (RO - 0.008) * math.sin(a)), (math.pi / 2, 0, 0), (0.0022, 0.0022, 0.012), vertices=16, radius=1, depth=2)
anchor('na', (XD + RD + 0.052, YD - 0.060, 0.0)); anchor('ne', (XN, Y0 - 0.060, 0.0))
camera((0.0, -0.67, 0.225), (0.0, 0.020, 0.066), 17.6, fstop=11.0, focus=0.70)
shoot()
