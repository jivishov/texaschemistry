# contact sheet: sheet.py out.jpg cols width img...
import sys
from PIL import Image, ImageDraw
out, cols, W = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]); fs = sys.argv[4:]
ims = [Image.open(f) for f in fs]; w = W // cols; h = int(w * ims[0].height / ims[0].width)
rows = (len(ims) + cols - 1) // cols; S = Image.new('RGB', (w * cols, (h + 22) * rows), 'white'); d = ImageDraw.Draw(S)
for i, (f, im) in enumerate(zip(fs, ims)):
    x, y = (i % cols) * w, (i // cols) * (h + 22); S.paste(im.resize((w - 4, h)), (x + 2, y + 20)); d.text((x + 4, y + 4), f.split('/')[-1], fill='black')
S.save(out, quality=80); print(out, S.size)
