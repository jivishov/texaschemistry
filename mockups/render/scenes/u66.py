"""Lesson 6.6 opener: a Hofmann apparatus splitting water. Two graduated tubes stand either side of a taller central
reservoir, all joined at the bottom and filled with sodium sulfate solution. A 6 V DC supply is wired to an electrode at
the bottom of each tube. Over the negative electrode: 40 mL of hydrogen. Over the positive electrode: 20 mL of oxygen.
Each gas column is sized from its volume and the tube's bore (8.0 mm radius: 40 mL is 199 mm, 20 mL is 99 mm)."""
import sys, os, math
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
from studio import *

room(bench='slate', seed=18)
RI, WG, ZB, HT = 0.0080, 0.0013, 0.070, 0.300            # bore, wall, height of the tubes' floor above the bench, tube length
mm = 1e-6 / (math.pi * RI ** 2)                          # meters of tube per mL
XH, XO = -0.062, 0.062
pt = metal('platinum', (0.80, 0.79, 0.77), 0.22)
for i, (x, mL) in enumerate(((XH, 40.0), (XO, 20.0))):
    gas_len = mL * mm; top = HT - 0.030                   # the stopcock closes the tube 30 mm below its top
    vessel('tube%d' % i, cyl_profile(RI, HT, corner=0.004), wall=WG, base=0.002, loc=(x, 0, ZB), wet=top - gas_len, meniscus=0.0009)
    marks('marks%d' % i, RI + WG + 0.0002, ZB + 0.002 + top - 50 * mm, ZB + 0.002 + top, 5, 5, loc=(x, 0, 0), span=0.26, text={0: '50', 1: '40', 2: '30', 3: '20', 4: '10'}, font_px=120)
    # stopcock at the top, electrode and bubbles at the bottom
    ptfe = pbr('ptfe%d' % i, (0.90, 0.90, 0.88), 0.35)
    prim('cylinder', ptfe, (x, 0, ZB + 0.002 + top + 0.006), (0, math.pi / 2, 0), (0.0040, 0.0040, 0.017), vertices=32, radius=1, depth=2, bevel=0.0008)
    box(ptfe, (0.005, 0.020, 0.008), (x + 0.0195, 0, ZB + 0.002 + top + 0.002), bevel=0.0014)
    box(pt, (0.0085, 0.0004, 0.022), (x, 0.0, ZB + 0.012), (0, 0, 0.5), bevel=0.0)
    bubbles('gas%d' % i, (x, 0, 0), RI - 0.0015, ZB + 0.012, ZB + 0.002 + top - gas_len, int(70 * mL / 20), size=(0.0005, 0.0013), seed=3 + i, top=30)
    anchor('g%d' % i, (x + (-0.058 if i == 0 else 0.058), 0.0, ZB + top - gas_len / 2)); anchor('e%d' % i, (x + (-0.030 if i == 0 else 0.030), 0.0, ZB - 0.012))
# the reservoir: a wider tube that ends in an open bulb, its level raised by the solution the gases have pushed out
RR = 0.0085
res = [(RR - 0.003, 0.0)] + arc((RR - 0.003, 0.003), 0.003, -math.pi / 2, 0, 6)[1:] + [(RR, 0.270), (0.012, 0.280), (0.024, 0.300), (0.027, 0.318), (0.024, 0.338), (0.016, 0.350), (0.016, 0.358)]
vessel('reservoir', res, wall=WG, base=0.002, loc=(0, 0.004, ZB), wet=0.314)
# the cross tube that joins the three, and the stand that holds them
glass_rod = clear_glass()
prim('cylinder', glass_rod, (0, 0.002, ZB + 0.010), (0, math.pi / 2, 0), (0.0062, 0.0062, XO + 0.004), vertices=32, radius=1, depth=2)
end = stand('stand', (0.0, 0.150, 0.0), h=0.56, arm=0.165, arm_z=0.300, base=(0.16, 0.11, 0.012))
dark = pbr('clamp', (0.05, 0.055, 0.06), 0.45)
box(dark, (0.170, 0.012, 0.014), (0.0, 0.016, 0.300 - 0.007), bevel=0.0015)
for x in (XH, XO): box(dark, (0.007, 0.030, 0.016), (x + RI + WG + 0.0042, 0.004, 0.300 - 0.008), bevel=0.0015)
# the supply: a small case with a display, a red lead to the positive electrode and a black one to the negative
SX = 0.235
lead = meter('supply', '6.0', (SX, 0.010, 0), yaw=-0.16, unit='V DC')
for col_, x, dy in (((0.02, 0.02, 0.022), XH, -0.006), ((0.55, 0.03, 0.03), XO, 0.006)):
    tube('lead%d' % (x > 0), [(SX - 0.045, 0.030 + dy, 0.030), (SX - 0.095, 0.050 + dy, 0.006), (x + 0.040, 0.050 + dy, 0.004), (x + 0.010, 0.020, 0.020), (x, 0.004, ZB - 0.004), (x, 0.0, ZB + 0.004)], 0.0016, pbr('lead%d' % (x > 0), col_, 0.5), res=6)
anchor('supply', (SX, -0.050, 0.0)); anchor('soln', (0.0, -0.02, 0.030)); anchor('eq', (0.250, 0.0, 0.330)); anchor('ratio', (0.250, 0.0, 0.285))
camera((0.055, -1.30, 0.300), (0.055, 0.0, 0.204), 21.0, fstop=8.0, focus=1.30)
shoot()
