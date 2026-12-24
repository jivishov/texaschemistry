# Brief 02 item 4, the halo fix: hatch clearance around the symbols of the hatched cells.
# Input: the 3x PNG crops that zoom.js writes (slide 16, stage hydrogen, the right half of periods 6 and 7; "before" is the deck
# b0e5f756 without the halo, "after" the final deck). Run: node zoom.js <dir> before=<old deck> after=<new deck>; python3 clear.py <dir>
# Counts hatch-colored pixels 1 to 3 CSS px (3 to 9 device px) from a solid symbol stroke. The 1 px inner limit leaves out the blend of
# ink and fill at a glyph's own edge. At's ring is drawn in --ink too, so At is counted only inside its ring (12 device px clear of it);
# the period 7 row (Ds to Og) has no ring. The JPEGs beside this file are copies of the crops for the eye; the counts need the PNGs.
import sys
import numpy as np
from PIL import Image

D = sys.argv[1] if len(sys.argv) > 1 else 'zoom'
INK = {'light': (0x1b, 0x30, 0x2e), 'dark': (0xe8, 0xf0, 0xec)}
HATCH = {'light': (0x8a, 0x95, 0x92), 'dark': (0x77, 0x86, 0x81)}   # Deck.mix(--muted, --card, .35)


def dil(m, r):
    o = np.zeros_like(m)
    H, W = m.shape
    for dy in range(-r, r + 1):
        for dx in range(-r, r + 1):
            if dx * dx + dy * dy > r * r:
                continue
            s = np.zeros_like(m)
            s[max(0, dy):H + min(0, dy), max(0, dx):W + min(0, dx)] = m[max(0, -dy):H + min(0, -dy), max(0, -dx):W + min(0, -dx)]
            o |= s
    return o


print('# hatch clearance on 3x crops of slide 16, stage hydrogen: hatch-colored pixels 1 to 3 CSS px from a solid symbol stroke')
for tag in ['before', 'after']:
    for th in ['light', 'dark']:
        a = np.asarray(Image.open(f'{D}/{tag}-{th}.png').convert('RGB')).astype(int)
        G = np.abs(a - INK[th]).max(-1) <= 24
        Hm = np.abs(a - HATCH[th]).max(-1) <= 10
        band = Hm & dil(G, 9) & ~dil(G, 3)
        r7 = band[250:, :].sum()
        at = band[75:208, 1733:1910].sum()
        print(f'{tag:6s} {th:5s} period 7 row (Ds to Og): {int(r7):5d}; At, inside its ring (12 px clear of it): {int(at):4d}')
