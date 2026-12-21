"""Lesson 6.2 opener: a thermite rail weld at dusk. Two rail ends, 25 mm apart, sit inside a two-part sand mold held
in steel jackets. A single-use crucible stands on the mold; the reaction in it is over the top of its rim, and molten
iron pours from its base into the mold and fills the gap. Rails are 168 mm tall, sleepers 0.6 m apart."""
import sys, os, math
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
from studio import *

outdoors(elev=3.0, turn=140.0, strength=0.26, dust=2.2, fill=230.0, ground=(0.060, 0.050, 0.030), level=-0.55)
HR, GAUGE = 0.168, 1.435 + 0.070
rust = stone('rail_rust', (0.034, 0.019, 0.012), (0.018, 0.011, 0.008), rough=0.8, scale=22.0, bumpy=0.6)
bright = metal('rail_top', (0.60, 0.60, 0.62), 0.22, brushed=0.6, scratch=0.5)
concrete = stone('concrete', (0.15, 0.15, 0.14), (0.10, 0.10, 0.095), rough=0.9, scale=14.0, bumpy=0.4)
ballast = stone('ballast', (0.105, 0.098, 0.092), (0.040, 0.038, 0.037), rough=0.85, scale=9.0, bumpy=0.5)
# ---- the track: sleepers every 0.6 m, the weld in the middle of a crib; two rails, the near one cut at the weld
for i in range(-9, 10):
    x = 0.3 + 0.6 * i
    box(concrete, (0.26, 2.6, 0.20), (x, GAUGE / 2, -0.20), bevel=0.012)
    for y in (0.0, GAUGE):
        for s in (-1, 1): box(pbr('clip%d%d' % (i, s), (0.012, 0.012, 0.013), 0.6), (0.085, 0.040, 0.026), (x, y + s * 0.092, 0.0), bevel=0.006)
sec = rail_section(HR)
extrude('rail_l', sec, -6.0, -0.0125, rust); extrude('rail_r', sec, 0.0125, 6.0, rust); extrude('rail_far', sec, -6.0, 6.0, rust, (0, GAUGE, 0))
for x0, x1, y in ((-6.0, -0.0125, 0.0), (0.0125, 6.0, 0.0), (-6.0, 6.0, GAUGE)): box(bright, (x1 - x0, 0.050, 0.0006), ((x0 + x1) / 2, y, HR - 0.0002), bevel=0.0)
# the stone: a bed up to the sleeper tops, dug out a little under the weld, and loose stone lying on it
bed = lambda x, y: -0.035 - 0.055 * math.exp(-(x / 0.30) ** 2 - (y / 0.34) ** 2)
extrude('bed', [(-1.45, -0.045), (-2.55, -0.56), (GAUGE + 2.55, -0.56), (GAUGE + 1.45, -0.045)], -40.0, 40.0, ballast)   # the embankment the track lies on
gravel('stone_near', ballast, 9000, (-2.6, 2.6, -1.40, 0.55), size=(0.028, 0.060), seed=5, height=bed)
gravel('stone_far', ballast, 11000, (-3.4, 4.6, 0.55, 2.9), size=(0.030, 0.064), seed=6, height=lambda x, y: -0.035)
# ---- the mold: two halves of hardened sand that meet on the rail's center line, each in a steel jacket
MX, MY, MZ0, MZ1 = 0.180, 0.118, -0.060, 0.262
sand = stone('mold_sand', (0.30, 0.20, 0.12), (0.20, 0.13, 0.08), rough=0.95, scale=40.0, bumpy=0.9)
jacket = stone('jacket', (0.030, 0.028, 0.027), (0.016, 0.014, 0.013), rough=0.6, metal=0.8, scale=30.0, bumpy=0.3, patch=((0.035, 0.018, 0.010), 0.30))
for s in (-1, 1):
    box(sand, (MX, MY, MZ1 - MZ0), (0.0, s * MY / 2, MZ0), bevel=0.006)
    box(jacket, (MX + 0.012, 0.006, MZ1 - MZ0 - 0.030), (0.0, s * (MY + 0.003), MZ0), bevel=0.001)
    for sx in (-1, 1): box(jacket, (0.006, MY * 0.78, MZ1 - MZ0 - 0.030), (sx * (MX / 2 + 0.003), s * (MY * 0.61), MZ0), bevel=0.001)
for sx in (-1, 1):   # the clamp that draws the two jackets together: a threaded bar each side, a wing nut on the near end
    prim('cylinder', jacket, (sx * (MX / 2 + 0.016), 0.0, 0.205), (math.pi / 2, 0, 0), (0.006, 0.006, MY + 0.040), vertices=20, radius=1, depth=2)
    box(jacket, (0.050, 0.010, 0.016), (sx * (MX / 2 + 0.016), -MY - 0.036, 0.197), (0, 0.5 * sx, 0), bevel=0.003)
# luting sand packed where the rail enters the mold
paste = stone('paste', (0.15, 0.11, 0.07), (0.10, 0.07, 0.045), rough=1.0, scale=70.0, bumpy=1.0)
for sx in (-1, 1): rock('lute%d' % sx, paste, 0.060, (sx * (MX / 2 + 0.006), -0.004, 0.084), (0.22, 1.05, 1.45), seed=3 + sx, rough=0.25, freq=2.6, sub=4)
# the risers: two openings in the mold's top where the iron comes back up, white-hot
iron = glowing('iron', (1.0, 0.50, 0.12), 95.0)
for sx in (-1, 1): prim('cylinder', iron, (sx * 0.052, 0.0, MZ1 - 0.001), scale=(0.019, 0.030, 0.003), vertices=32, radius=1, depth=2)
# ---- the crucible on its ring: a refractory pot, its lid off, the charge burning down
CZ, CH, CR0, CR1 = MZ1 + 0.070, 0.330, 0.105, 0.140
pot = stone('crucible', (0.21, 0.195, 0.17), (0.16, 0.148, 0.128), rough=0.95, scale=5.0, bumpy=0.8)
turned('crucible', [(0.0, 0.0), (CR0, 0.0), (CR0 + 0.004, 0.012), (CR1, CH), (CR1 - 0.022, CH), (CR0 - 0.016, 0.050), (0.0, 0.050)], pot, (0, 0, CZ), n=72)
prim('cylinder', glowing('melt', (1.0, 0.42, 0.08), 70.0), (0, 0, CZ + CH - 0.070), scale=(CR1 - 0.036, CR1 - 0.036, 0.002), vertices=48, radius=1, depth=2)
for a in (0.5, 2.6, 4.7):   # three legs down to the mold's top
    tube('leg%.1f' % a, [(0.118 * math.cos(a), 0.118 * math.sin(a), CZ + 0.010), (0.070 * math.cos(a), 0.086 * math.sin(a), MZ1)], 0.0055, jacket, res=6)
prim('torus', jacket, (0, 0, CZ + 0.008), major_radius=CR0 + 0.010, minor_radius=0.006, major_segments=64, minor_segments=10)
# the pour: a stream from the crucible's tap hole into the pouring cup in the mold's top
prim('cylinder', iron, (0, 0, (CZ + MZ1) / 2), scale=(0.011, 0.011, (CZ - MZ1) / 2 + 0.004), vertices=24, radius=1, depth=2)
prim('cylinder', iron, (0, 0, MZ1 - 0.001), scale=(0.030, 0.030, 0.003), vertices=32, radius=1, depth=2)
fire('flare', (0.0, 0.0, CZ + CH + 0.20), (0.60, 0.60, 0.62), strength=22.0, smoke=5.0, scale=1.6, seed=2.4, lift=1.0)
fire('haze', (0.0, 0.0, MZ1 + 0.02), (0.46, 0.46, 0.30), strength=0.0, smoke=1.6, scale=1.2, seed=7.1, lift=0.6)
sparks('sp_top', (0.0, 0.0, CZ + CH - 0.02), 60, speed=(0.9, 2.4), cone=(40, 85), size=0.0022, seed=4)
sparks('sp_pour', (0.0, -0.02, MZ1 + 0.02), 22, speed=(0.5, 1.4), cone=(5, 55), size=0.0018, seed=9, turn=(180, 360))
anchor('cru', (-CR1 - 0.200, 0.0, CZ + CH * 0.62)); anchor('mold', (MX / 2 + 0.150, -MY, 0.215)); anchor('iron', (CR0 + 0.330, 0.0, (CZ + MZ1) / 2 + 0.030))
anchor('rl', (-0.62, 0.0, 0.0)); anchor('rr', (0.62, 0.0, 0.0))
camera((-1.50, -2.66, 1.06), (0.02, 0.0, 0.375), 17.6, fstop=5.6, focus=3.12)
shoot()
