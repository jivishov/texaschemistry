# PNG sheet -> JPEG(s) at most 800 KB each; split into horizontal bands when one JPEG at quality 60 would be larger
import sys, os
from PIL import Image
src, outbase = sys.argv[1], sys.argv[2]
im = Image.open(src).convert('RGB'); W, H = im.size
def save(img, path):
    for q in range(88, 39, -4):
        img.save(path, quality=q, optimize=True)
        if os.path.getsize(path) <= 800 * 1024: return q
    return None
parts = 1
while True:
    h = (H + parts - 1) // parts; outs = []; ok = True
    for k in range(parts):
        piece = im.crop((0, k * h, W, min(H, (k + 1) * h)))
        path = outbase + ('.jpg' if parts == 1 else '-%s.jpg' % 'abcdefgh'[k])
        q = save(piece, path); outs.append((path, q, os.path.getsize(path) // 1024))
        if q is None or q < 60: ok = False
    if ok or parts >= 6: break
    for p, _, _ in outs: os.remove(p)
    parts += 1
for p, q, kb in outs: print(os.path.basename(p), (W, H), 'q', q, kb, 'KB')
