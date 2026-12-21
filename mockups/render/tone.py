"""Develop a linear EXR like a camera would: exposure, filmic curve, slight bloom, vignette, fine grain. usage: tone.py in.exr out.(png|webp|jpg) [exposure] [quality] [contrast]"""
import sys, warnings, numpy as np
warnings.simplefilter('ignore')
import bpy
from PIL import Image, ImageFilter
src, dst = sys.argv[1], sys.argv[2]
EXP = float(sys.argv[3]) if len(sys.argv) > 3 else 1.0
Q = int(sys.argv[4]) if len(sys.argv) > 4 else 80
CON = float(sys.argv[5]) if len(sys.argv) > 5 else 0.0   # extra contrast for the studio pictures: 0 none, 0.5 a firm S-curve
im = bpy.data.images.load(src); w, h = im.size
a = np.empty(w * h * 4, np.float32); im.pixels.foreach_get(a); a = a.reshape(h, w, 4)[::-1, :, :3].astype(np.float64)
a = np.nan_to_num(a, nan=0.0, posinf=50.0) * EXP
# bloom from the brightest areas
hi = np.clip(a - 1.1, 0, 8); hi8 = Image.fromarray((np.clip(hi / 8, 0, 1) * 255).astype(np.uint8))
bl = np.asarray(hi8.filter(ImageFilter.GaussianBlur(radius=max(2, w / 110)))).astype(np.float64) / 255 * 8
a = a + bl * 0.12
# filmic curve (Hable), then a light contrast lift
def hable(x):
    A, B, C, D, E, F = 0.15, 0.50, 0.10, 0.20, 0.02, 0.30
    return ((x * (A * x + C * B) + D * E) / (x * (A * x + B) + D * F)) - E / F
t = hable(a * 2.0) / hable(np.array(11.2))
lum = (t * np.array([0.2126, 0.7152, 0.0722])).sum(-1, keepdims=True)
t = lum + (t - lum) * 1.08
t = np.clip(t, 0, 1)
s = np.where(t <= 0.0031308, 12.92 * t, 1.055 * np.power(t, 1 / 2.4) - 0.055)
if CON: s = s + CON * (s * s * (3 - 2 * s) - s)
yy, xx = np.mgrid[0:h, 0:w]; r2 = ((xx - w / 2) / (w / 2)) ** 2 + ((yy - h / 2) / (h / 2)) ** 2
s *= (1 - 0.10 * np.clip(r2, 0, 2) ** 1.2)[..., None]
rng = np.random.default_rng(3); g = rng.normal(0, 0.008, (h, w, 1)); s = np.clip(s + g, 0, 1)
out = Image.fromarray((s * 255 + 0.5).astype(np.uint8))
if dst.endswith('.webp'): out.save(dst, 'WEBP', quality=Q, method=6)
elif dst.endswith('.jpg'): out.save(dst, 'JPEG', quality=Q, optimize=True, progressive=True)
else: out.save(dst)
print(dst, out.size)
