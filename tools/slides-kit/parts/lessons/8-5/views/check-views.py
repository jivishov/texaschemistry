# re-checks the fixed view of sims.html's lattice (slide 16): reads LAT (half-edge a in pm, k px per pm, the view direction) from
# ../sims.html, then prints every sphere's visible share with the charge rings (12.5 px out, as D.spheres draws them), the extent in pm
# and px, and the least distance between the projected centres of different spheres. It fails when a share is under 0.84 (plan 8-5
# section 4) or the block is wider than slide 16's room. Run: python3 check-views.py
import sys, os, re, math, itertools; sys.dont_write_bytecode = True
D = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, D)
from lattice import proj, visible
src = open(os.path.join(D, '..', 'sims.html')).read()
m = re.search(r"const LAT=\{a:([\d.]+),k:([\d.]+),B:basis\(\[([-\d.]+),([-\d.]+),([-\d.]+)\]\)", src)
a, k, f = float(m.group(1)), float(m.group(2)), [float(m.group(i)) for i in (3, 4, 5)]
ring = 12.5 / k
ds = proj(f, a, ring); v = visible(ds)
w = max(d[0] + d[4] for d in ds) - min(d[0] - d[4] for d in ds); h = max(d[1] + d[4] for d in ds) - min(d[1] - d[4] for d in ds)
gap = min(math.hypot(p[0] - q[0], p[1] - q[1]) for p, q in itertools.combinations(ds, 2))
print('lattice: a %g pm, view %s, %g px/pm' % (a, f, k))
for d, s in zip(ds, v): print('   %-2s at (%7.1f, %7.1f) pm, depth %7.1f: visible %.3f' % (d[5], d[0], d[1], d[2], s))
print('   least visible %.3f; extent %d x %d pm = %d x %d px; least centre distance %.0f pm' % (min(v), w, h, w * k, h * k, gap))
ok = min(v) >= .84 and w * k <= 1440 and h * k <= 505
print('check-views:', 'PASS' if ok else 'FAIL'); sys.exit(0 if ok else 1)
