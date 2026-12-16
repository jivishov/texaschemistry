# Step 02: the suite's PNG sheets to JPEG parts of 800 KB or less (scratch tool). usage: python3 sheets.py <outdir> <png>...
# A sheet that fits 800 KB as one JPEG keeps its name (.jpg); a taller one is cut into equal horizontal parts a, b, c ... (at a row
# boundary is not needed: the parts overlap by nothing and are read in order).
import io, os, sys
from PIL import Image
LIMIT = 800 * 1024
out = sys.argv[1]; os.makedirs(out, exist_ok=True)
def enc(im, q):
    b = io.BytesIO(); im.convert('RGB').save(b, 'JPEG', quality=q, optimize=True); return b.getvalue()
for p in sys.argv[2:]:
    im = Image.open(p); base = os.path.splitext(os.path.basename(p))[0]
    for n in range(1, 9):
        h = -(-im.height // n); parts = [im.crop((0, i * h, im.width, min(im.height, (i + 1) * h))) for i in range(n)]
        data = None
        for q in (82, 76, 70):
            data = [enc(x, q) for x in parts]
            if max(map(len, data)) <= LIMIT: break
        if max(map(len, data)) <= LIMIT: break
    names = [base + '.jpg'] if n == 1 else [base + chr(97 + i) + '.jpg' for i in range(n)]
    for nm, d in zip(names, data):
        open(os.path.join(out, nm), 'wb').write(d); print(f'{nm}: {len(d) // 1024} KB, q{q}, from {os.path.basename(p)} {im.width}x{im.height}')
