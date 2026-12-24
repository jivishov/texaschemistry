# the final contact and zoom sheets as JPEG (q78), each 800 KB or less: a sheet too big is cut into parts at blank rows
import io, os, sys
import numpy as np
from PIL import Image
SRC, DST = sys.argv[1], sys.argv[2]
os.makedirs(DST, exist_ok=True)
LIM = 800 * 1024
def jpg(im):
    b = io.BytesIO(); im.save(b, 'JPEG', quality=78); return b.getvalue()
for th in ['light', 'dark']:
    for kind in ['contact', 'zoomsheet']:
        for k in [1, 2]:
            f = f'{SRC}/{kind}-{th}-{k}.png'
            im = Image.open(f).convert('RGB'); a = np.asarray(im).astype(int); H = a.shape[0]
            bg = a[2, 2]
            blank = np.where((np.abs(a - bg).max(-1) <= 3).all(1))[0]          # rows of the background color only
            n = 1
            while True:
                cuts = [0]
                for i in range(1, n):
                    t = H * i // n; c = blank[np.argmin(np.abs(blank - t))]; cuts.append(int(c))
                cuts.append(H)
                parts = [im.crop((0, cuts[i], im.width, cuts[i + 1])) for i in range(n)]
                data = [jpg(p) for p in parts]
                if all(len(d) <= LIM for d in data): break
                n += 1
            for i, d in enumerate(data):
                name = f'{kind}-{th}-{k}' + (f'{"abcdef"[i]}' if n > 1 else '') + '.jpg'
                open(f'{DST}/{name}', 'wb').write(d)
                print(f'{name}  rows {cuts[i]} to {cuts[i+1]}  {len(d)} B')
