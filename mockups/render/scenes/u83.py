"""Lesson 8.3 opener: a still stock pond at sunrise in August. Fish hold their mouths at the surface, each in the
middle of spreading rings, while a low sun comes up behind the trees on the far bank and a thin mist lies on the water."""
import sys, os, math
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
from studio import *

outdoors(elev=2.6, turn=0.0, strength=0.40, dust=1.8, ground=(0.035, 0.040, 0.018), level=-1.2)
fish = [(-0.95, 5.0, 0.0), (0.75, 6.3, 2.1), (-0.15, 8.2, 4.0), (1.9, 9.6, 1.1), (-2.3, 10.8, 3.3), (2.9, 7.4, 5.2), (-3.4, 14.5, 0.7), (0.9, 15.5, 2.9)]
pond('pond', rings=fish, wavelength=0.085, reach=0.30, height=0.0032)
skin = pbr('fish', (0.020, 0.024, 0.014), 0.25, 0.0, 0.6); lip = pbr('lip', (0.16, 0.13, 0.10), 0.35, 0.0, 0.5)
for i, (x, y, ph) in enumerate(fish):
    yaw = 0.6 * math.sin(3.1 * i + 1.0)
    prim('uv_sphere', skin, (x, y, -0.018), (0.55, 0, yaw), (0.034, 0.085, 0.030), radius=1, segments=24, ring_count=12)
    prim('torus', lip, (x, y - 0.030, 0.006), (0.9, 0, yaw), major_radius=0.016, minor_radius=0.0052, major_segments=24, minor_segments=8)
    prim('uv_sphere', pbr('gape%d' % i, (0.004, 0.003, 0.003), 0.6), (x, y - 0.029, 0.004), scale=(0.013, 0.010, 0.008), radius=1)
# the far bank, 55 m off: grass rising from the water, and a line of live oaks and mesquite with gaps the sun shows through
grass = stone('bank', (0.030, 0.045, 0.014), (0.016, 0.026, 0.009), rough=0.95, scale=0.6, bumpy=0.3)
extrude('bank', [(96.0, -0.3), (103.0, 0.55), (500.0, 1.6), (500.0, -0.3)], -600.0, 600.0, grass)
g = np.random.default_rng(8); crown = stone('crown', (0.0040, 0.0065, 0.0026), (0.0016, 0.0030, 0.0012), rough=1.0, scale=0.9, bumpy=0.2); bark = pbr('bark', (0.012, 0.010, 0.008), 0.9); pts = []; x = -110.0
while x < 110.0:
    r_ = g.uniform(2.6, 5.2); y = g.uniform(106.0, 128.0); h = g.uniform(2.4, 4.0); tall = g.random() < 0.22
    if abs(x - 10.5) > 4.0:                                    # a gap where the sun stands
        # a crown is five to eight lobes of small leaf clumps, wide and low for a live oak, narrow and high for an elm
        for k in range(int(g.integers(9, 14))):
            cx = x + g.normal(0, r_ * (0.30 if tall else 0.62)); cy = y + g.normal(0, 1.4)
            cz = h * 0.85 + r_ * (0.45 if tall else 0.12) + abs(g.normal(0, r_ * (0.55 if tall else 0.30))); lr = r_ * g.uniform(0.36, 0.58)
            for _ in range(120):
                d = g.normal(0, 1, 3); d /= np.linalg.norm(d); q = lr * g.uniform(0.55, 1.0)
                pts.append((cx + d[0] * q, cy + d[1] * q, cz + d[2] * q * 0.72, lr * g.uniform(0.06, 0.15)))
            tube('limb', [(x, y, h * 0.55), (0.5 * (x + cx), y, 0.5 * (h * 0.55 + cz) - 0.2), (cx, cy, cz)], 0.11, bark)
        box(bark, (0.6, 0.6, h), (x, y, 0.3), bevel=0.0)
    for _ in range(40): pts.append((x + g.uniform(-3, 3), g.uniform(103.0, 108.0), g.uniform(0.3, 1.5), g.uniform(0.12, 0.42)))   # brush along the water's edge
    x += r_ * g.uniform(0.75, 1.55)
# a second, farther row closes the gaps between the near trees everywhere but where the sun stands
x = -130.0
while x < 130.0:
    if abs(x - 13.0) > 5.5:
        cz = g.uniform(3.0, 7.0); lr = g.uniform(2.2, 3.6); y = g.uniform(138.0, 150.0)
        for _ in range(130):
            d = g.normal(0, 1, 3); d /= np.linalg.norm(d); q = lr * g.uniform(0.5, 1.0)
            pts.append((x + d[0] * q, y + d[1] * q, max(0.6, cz + d[2] * q * 0.8), lr * g.uniform(0.06, 0.15)))
    x += g.uniform(1.6, 3.4)
spheres('trees', crown, pts, seg=6)
vapor('mist', (0.0, 60.0, 1.0), (260.0, 110.0, 2.0), color=(1.0, 0.93, 0.85), density=0.022, scale=6.0, seed=3.3, lift=1.4, core=3.0)
# reeds on the near bank, out of focus at the bottom of the frame
blades('reeds', pbr('reed', (0.020, 0.040, 0.010), 0.6), [(xx, 2.2 + 0.2 * math.sin(xx * 9.0), 0.0, 16, 1.10, 0.016) for xx in (-0.69, -0.56, -0.47, 0.50, 0.61, 0.70)], seed=5)
ANCHORS['pond'] = tuple(frame_point((0.0, 0.0, 1.25), (0.0, 20.0, 0.75), 17.6, 0.5, 0.16, 10.0))
camera((0.0, 0.0, 1.25), (0.0, 20.0, 0.75), 17.6, fstop=11.0, focus=9.0)
shoot()
