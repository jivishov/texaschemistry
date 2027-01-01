"""Deck 1.2's crop probe reader (its review 02), copied for deck 10.1 (fix round 02a) and from 10.1 for deck 10.2 (brief 01 V4); build.py does not read it.
Read cropprobe.js output: for each clipped zoom state, look at a 3 px band just inside each clip edge (corners skipped)
and count ink: pixels far from the band's own background color. Print the states with ink at an edge, and write
marked thumbnails (ink runs in red) plus a montage per 24 states for by-eye triage.
python3 parts/lessons/10-2/cropprobe.py <dir>"""
import json, os, sys
from collections import Counter
from PIL import Image, ImageDraw

D = sys.argv[1]
rows = json.load(open(os.path.join(D, 'clips.json')))
MK = os.path.join(D, 'marked')
os.makedirs(MK, exist_ok=True)


def far(p, q, t=70):
    return max(abs(p[0] - q[0]), abs(p[1] - q[1]), abs(p[2] - q[2])) > t


flag = []
for r in rows:
    im = Image.open(os.path.join(D, r['id'] + '.png')).convert('RGB')
    W, H = im.size
    x, y, w, h = r['clip']
    k = r['k']
    cr = int(16 * k) + 6
    px = im.load()
    edges = {}
    for name in ('left', 'right', 'top', 'bottom'):
        pts = []
        for d in (2, 3, 4):
            if name in ('left', 'right'):
                xx = int(x + d) if name == 'left' else int(x + w - 1 - d)
                for yy in range(int(y + cr), int(y + h - cr)):
                    if 0 <= xx < W and 0 <= yy < H:
                        pts.append((xx, yy))
            else:
                yy = int(y + d) if name == 'top' else int(y + h - 1 - d)
                for xx in range(int(x + cr), int(x + w - cr)):
                    if 0 <= xx < W and 0 <= yy < H:
                        pts.append((xx, yy))
        if not pts:
            continue
        bg = Counter(px[p] for p in pts).most_common(1)[0][0]
        ink = [p for p in pts if far(px[p], bg)]
        if len(ink) >= 6:
            edges[name] = ink
    if edges:
        dr = ImageDraw.Draw(im)
        dr.rectangle([x, y, x + w - 1, y + h - 1], outline=(0, 160, 255), width=2)
        for ink in edges.values():
            for p in ink:
                dr.point(p, fill=(255, 0, 0))
        im.thumbnail((640, 360))
        im.save(os.path.join(MK, r['id'] + '.png'))
        flag.append((r['id'], r['kind'], {n: len(v) for n, v in edges.items()}))
for f in flag:
    print(f[0], f[1], f[2])
print('clipped states', len(rows), 'with ink at an edge', len(flag))
names = [f[0] for f in flag]
for i in range(0, len(names), 24):
    ch = names[i:i + 24]
    m = Image.new('RGB', (4 * 480, 6 * 300), (200, 200, 200))
    dr = ImageDraw.Draw(m)
    for j, n in enumerate(ch):
        t = Image.open(os.path.join(MK, n + '.png'))
        t.thumbnail((470, 270))
        ox, oy = (j % 4) * 480 + 5, (j // 4) * 300 + 5
        m.paste(t, (ox, oy))
        dr.text((ox, oy + 275), n, fill=(0, 0, 0))
    m.save(os.path.join(D, 'montage-%02d.png' % (i // 24 + 1)))
