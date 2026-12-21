"""Lesson 7.6 opener: collecting hydrogen over water. A flask of acid with a strip of magnesium is joined by a rubber
tube to the mouth of a gas tube standing upside down in a trough of water. Bubbles rise into the tube. The water inside
the tube is level with the water outside. A barometer beside the trough reads 99.2 kPa."""
import sys, os, math
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
from studio import *

room(bench='slate', seed=16)
# the trough
TX, TW, TD, TH, WALL, WET = 0.070, 0.300, 0.150, 0.110, 0.004, 0.072
tank('trough', (TW, TD, TH), WALL, wet=WET, loc=(TX, 0, 0))
LEVEL = WALL + WET
# the gas tube: closed at the top, open at the bottom, its mouth a little above the trough's floor
XT, RI, WG, Z0, ZT = 0.110, 0.0125, 0.0013, WALL + 0.014, 0.268
RO = RI + WG
# built as a round-bottomed tube and turned upside down, so its closed end is on top
gt = vessel('gastube', cyl_profile(RI, ZT - Z0 - WG, corner=RI * 0.92), wall=WG, base=WG, n=64); gt.rotation_euler = (math.pi, 0, 0); gt.location = (XT, 0, ZT)
marks('tmarks', RO + 0.0002, LEVEL - 0.03, ZT - 0.03, 10, 5, loc=(XT, 0, 0), span=0.22, text={2: '40', 4: '30', 6: '20', 8: '10'}, font_px=110)
bubbles('rise', (XT, 0, 0), RI - 0.002, Z0 + 0.004, LEVEL - 0.001, 46, size=(0.0010, 0.0028), seed=3, top=14)
end = stand('stand', (XT + 0.040, 0.130, 0.0), h=0.52, arm=0.160, arm_z=0.215, base=(0.12, 0.10, 0.012))
dark = pbr('clamp', (0.05, 0.055, 0.06), 0.45)
for sx in (-1, 1): box(dark, (0.007, 0.030, 0.018), (XT + sx * (RO + 0.0042), 0.004, 0.215 - 0.009), bevel=0.0015)
box(dark, (0.034, 0.010, 0.014), (XT + 0.030, 0.012, 0.215 - 0.007), bevel=0.0015)
# the flask: acid, a strip of magnesium, bubbles, a stopper with a glass elbow
XF, R, H, NR, NH, BASE = -0.170, 0.040, 0.130, 0.0140, 0.030, 0.003
vessel('flask', flask_profile(R, H, NR, NH), wall=0.0016, base=BASE, lip=0.0012, loc=(XF, 0, 0), wet=0.034)
box(metal_of('magnesium', rough=0.36), (0.034, 0.0034, 0.0005), (XF + 0.004, 0.0, BASE + 0.0006), (0.05, -0.12, 0.5), bevel=0.0)
bubbles('fizz', (XF, 0, 0), R * 0.62, BASE + 0.003, BASE + 0.034, 240, size=(0.0005, 0.0017), seed=6, top=120, rise=1.4)
stop = pbr('stopper', (0.045, 0.035, 0.03), 0.7)
turned('stop', [(0.0, -0.014), (NR - 0.0012, -0.014), (NR + 0.0008, 0.0), (NR + 0.0024, 0.010), (0.0, 0.010)], stop, (XF, 0, H + BASE + 0.0006), n=48)
ZS = H + BASE + 0.010
tube('elbow', [(XF, 0, ZS - 0.03), (XF, 0, ZS + 0.022), (XF + 0.012, 0, ZS + 0.034), (XF + 0.040, 0, ZS + 0.034)], 0.0030, clear_glass())
hose = pbr('hose', (0.50, 0.30, 0.13), 0.55, **{'Subsurface Weight': 0.3, 'Subsurface Radius': (0.01, 0.006, 0.004), 'Subsurface Scale': 0.3})
EDGE = TX - TW / 2
tube('hose', [(XF + 0.034, 0, ZS + 0.034), (XF + 0.075, 0, ZS + 0.030), (EDGE - 0.020, -0.004, TH + 0.045), (EDGE + 0.014, -0.006, TH + 0.012), (EDGE + 0.030, -0.006, LEVEL - 0.030),
              (EDGE + 0.070, -0.004, WALL + 0.010), (XT - 0.030, -0.002, WALL + 0.006), (XT - 0.004, 0, WALL + 0.008), (XT, 0, Z0 + 0.016)], 0.0042, hose, res=8)
# the barometer
meter('baro', '99.2', (0.330, 0.020, 0), yaw=-0.18, unit='kPa')
anchor('mix', (XF, -0.062, 0.0)); anchor('water', (TX - 0.045, -TD / 2 - 0.012, 0.0)); anchor('baro', (0.330, -0.048, 0.0))
anchor('lev', (XT + 0.075, 0.0, LEVEL + 0.016)); anchor('h2', (XT + 0.070, 0.0, ZT - 0.040))
camera((0.065, -1.22, 0.290), (0.065, 0.0, 0.128), 15.6, fstop=8.0, focus=1.22)
shoot()
