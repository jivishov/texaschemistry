"""Lesson 1.1 opener: the same classroom aquarium on two days, as two views side by side. Day 1: clear water, sharp
plants, a strip thermometer on the glass at 25.0 degrees Celsius. Day 5: pale gray cloudy water, the plants blurred by
it, a white film over the gravel, the strip at 26.5 degrees. Same tank (36 x 20 x 24 cm), same gravel, same plants."""
import sys, os, math
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
from studio import *
from PIL import Image, ImageDraw, ImageFont

room(bench='wood', seed=23)
TW, TD, TH, WALL, WET = 0.36, 0.20, 0.24, 0.005, 0.205
trim = pbr('trim', (0.010, 0.010, 0.011), 0.45)
leaf = pbr('leaf', (0.018, 0.085, 0.012), 0.42, **{'Subsurface Weight': 0.25, 'Subsurface Radius': (0.02, 0.05, 0.01), 'Subsurface Scale': 0.01})
grav = stone('gravel', (0.115, 0.080, 0.045), (0.045, 0.034, 0.024), rough=0.7, scale=120.0, bumpy=0.3)
film = stone('film', (0.33, 0.33, 0.31), (0.20, 0.20, 0.185), rough=0.95, scale=60.0, bumpy=0.2)


def strip(name, reading):
    """a liquid-crystal strip thermometer: a black strip of numbered windows, the one at the temperature lit green and
    its neighbors dim tan and blue; between two numbers, both windows show faintly"""
    W, H = 900, 150; im = Image.new('RGB', (W, H), (8, 8, 9)); d = ImageDraw.Draw(im); f = ImageFont.truetype(FONT, 58); nums = list(range(22, 31)); cw = W / len(nums)
    for i, n in enumerate(nums):
        k = max(0.0, 1 - abs(reading - n)); c = (int(20 + 40 * k), int(26 + 190 * k), int(30 + 70 * k)) if k > 0.75 else (int(22 + 120 * k), int(24 + 95 * k), int(30 + 45 * k))
        d.rounded_rectangle((i * cw + 8, 18, (i + 1) * cw - 8, H - 18), 12, fill=c); t = str(n); bb = d.textbbox((0, 0), t, font=f)
        d.text((i * cw + cw / 2 - (bb[2] - bb[0]) / 2 - bb[0], H / 2 - (bb[3] - bb[1]) / 2 - bb[1]), t, font=f, fill=(235, 238, 232) if k > 0.3 else (70, 74, 78))
    return paper(name, image(name, im))


for i, (x0, day) in enumerate(((-0.205, 1), (0.205, 5))):
    cloudy = day == 5
    tank('tank%d' % i, (TW, TD, TH), WALL, wet=WET, loc=(x0, 0, 0), color=(0.72, 0.90, 0.95) if not cloudy else (0.80, 0.86, 0.84), density=1.6 if not cloudy else 2.2,
         haze=3.4 if cloudy else 0.0, haze_color=(0.80, 0.81, 0.79))
    for z, hh in ((TH - 0.010, 0.014), (-0.002, 0.014)):   # the black frame round the top and the foot
        for sy in (-1, 1): box(trim, (TW + 0.008, 0.006, hh), (x0, sy * (TD / 2 + 0.001), z), bevel=0.0015)
        for sx in (-1, 1): box(trim, (0.006, TD + 0.008, hh), (x0 + sx * (TW / 2 + 0.001), 0.0, z), bevel=0.0015)
    reg = (x0 - TW / 2 + 0.009, x0 + TW / 2 - 0.009, -TD / 2 + 0.009, TD / 2 - 0.009)
    bedz = lambda x, y, x0=x0: WALL + 0.010 + 0.008 * math.sin(14 * (x - x0)) * math.cos(11 * y) + 0.05 * max(0.0, y)   # banked up toward the back
    gravel('grav%da' % i, grav, 5200, reg, size=(0.005, 0.011), seed=31, height=lambda x, y: WALL)
    gravel('grav%db' % i, grav, 5200, reg, size=(0.005, 0.011), seed=32, height=lambda x, y, b=bedz: b(x, y) - 0.006)
    gravel('grav%dc' % i, film if cloudy else grav, 6500, reg, size=(0.005, 0.011), seed=33, height=bedz)
    blades('plants%d' % i, leaf, [(x0 - 0.105, 0.030, WALL + 0.012, 15, 0.165, 0.011), (x0 + 0.020, 0.052, WALL + 0.014, 11, 0.120, 0.010), (x0 + 0.110, 0.020, WALL + 0.012, 17, 0.180, 0.012),
                                  (x0 - 0.030, -0.020, WALL + 0.010, 8, 0.060, 0.008)], seed=41)
    o = prim('plane', strip('strip%d' % i, 25.0 if not cloudy else 26.5), (x0 + 0.105, -TD / 2 - 0.0008, 0.150), (math.pi / 2, 0, 0), (0.048, 0.008, 1), smooth=False, size=2)
    anchor('t%d' % i, (x0 + 0.105, -TD / 2, 0.138)); anchor('d%d' % i, (x0, -TD / 2 - 0.030, 0.0))
camera((0.0, -1.42, 0.300), (0.0, 0.0, 0.112), 17.6, fstop=9.0, focus=1.32)
shoot()
