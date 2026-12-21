"""Lesson 8.6 opener: a stock solution and two dilutions of it, each made up to the line on a 100 mL volumetric flask,
with a volumetric pipette lying in front. The first is darkest and the last almost clear."""
import sys, os, math
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
from studio import *

room(bench='slate', seed=5)
R, NR, HT, MARK, BASE = 0.030, 0.0068, 0.168, 0.128, 0.003
stop = pbr('stopper', (0.86, 0.87, 0.85), 0.42, **{'Subsurface Weight': 0.4, 'Subsurface Radius': (0.01, 0.01, 0.01), 'Subsurface Scale': 0.3})
ring = pbr('ring', (0.92, 0.92, 0.9), 0.5)
blue = (0.06, 0.42, 0.95)
for i, (x, y, dens) in enumerate(((-0.105, 0.012, 85.0), (0.0, 0.0, 21.0), (0.105, 0.014, 5.2))):
    vessel('flask%d' % i, volumetric_profile(R, NR, HT), wall=0.0013, base=BASE, loc=(x, y, 0), wet=MARK, color=blue, density=dens, meniscus=0.0009)
    prim('torus', ring, (x, y, MARK + BASE + 0.0006), major_radius=NR + 0.00135, minor_radius=0.00022, major_segments=64, minor_segments=8)
    turned('stop%d' % i, [(0.0, -0.016), (NR - 0.0012, -0.016), (NR - 0.0002, 0.0), (NR + 0.0034, 0.0005), (NR + 0.0042, 0.0022), (NR + 0.0042, 0.011), (NR + 0.003, 0.0125), (0.0, 0.0125)], stop, (x, y, HT + BASE + 0.0002), n=48)
    anchor('f%d' % i, (x, y - 0.03, 0.0)); anchor('mark%d' % i, (x + NR + 0.004, y, MARK + BASE))
# the pipette: a glass tube with a bulb in the middle and a drawn-out tip, lying on the bench in front
cu = bpy.data.curves.new('pip', 'CURVE'); cu.dimensions = '3D'; sp = cu.splines.new('BEZIER')
pts = [(-0.150, 0.0031), (-0.060, 0.0031), (-0.040, 0.0034), (-0.028, 0.0078), (0.012, 0.0078), (0.024, 0.0034), (0.118, 0.0031), (0.132, 0.0022), (0.150, 0.0009)]
sp.bezier_points.add(len(pts) - 1)
for p, (x, r) in zip(sp.bezier_points, pts): p.co = (x, 0, 0); p.radius = r / 0.0031; p.handle_left_type = p.handle_right_type = 'AUTO'
cu.bevel_depth = 0.0031; cu.bevel_resolution = 8; cu.use_fill_caps = True; cu.resolution_u = 24
po = bpy.data.objects.new('pipette', cu); col.objects.link(po); cu.materials.append(glass('pglass')); po.location = (0.012, -0.085, 0.0079); po.rotation_euler = (0, 0, 0.10)
camera((0.0, -0.80, 0.19), (0.0, 0.0, 0.074), 15.2, fstop=6.3, focus=0.80)
shoot()
