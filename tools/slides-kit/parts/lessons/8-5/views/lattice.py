# The view of slide 16's 3D model (lattice agcl): a 2 x 2 x 2 block, four Ag+ (115 pm) and four Cl- (181 pm) at alternate corners of a
# cube of edge 2a, seen along one fixed direction f (orthographic: the deck draws it with dist 1e9). Each sphere carries the charge ring
# the renderer draws 9 px outside it, 7 px wide (D.spheres, a.ring), so a nearer sphere hides a farther one out to r + 12.5 px.
# For each half-edge a, search f for the largest least visible share (geo.vis, a disc sampled on a 25 x 25 grid); print the smallest a
# whose best view shows every sphere 84% or more (plan 8-5 section 4) and that view. Run: python3 lattice.py
import sys, os, math, random; sys.dont_write_bytecode = True
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from geo import norm, cross, dot, view
R = {'Ag': 115, 'Cl': 181}
def corners(a):
    out = []
    for i in (-1, 1):
        for j in (-1, 1):
            for k in (-1, 1):
                out.append(((i * a, j * a, k * a), 'Ag' if i * j * k > 0 else 'Cl'))
    return out
def proj(f, a, ring):
    F, Rt, U = view(f)
    return [(dot(p, Rt), dot(p, U), dot(p, F), R[t], R[t] + ring, t) for p, t in corners(a)]
def visible(ds):
    out = []
    for i, (x, y, z, r, ro, t) in enumerate(ds):
        ok = n = 0
        for u in range(-12, 13):
            for v in range(-12, 13):
                if u * u + v * v > 144: continue
                n += 1; X, Y = x + u / 12 * r * .98, y + v / 12 * r * .98
                if not any(j != i and q[2] > z and (X - q[0]) ** 2 + (Y - q[1]) ** 2 < q[4] ** 2 for j, q in enumerate(ds)): ok += 1
        out.append(ok / n)
    return out
def search(a, ring, tries=1500, seed=5):
    random.seed(seed); best = None
    for _ in range(tries):
        f = [random.uniform(-1, 1) for _ in range(3)]
        if dot(f, f) < .05: continue
        f = norm(f); m = min(visible(proj(f, a, ring)))
        if best is None or m > best[0]: best = (m, f)
    return best
if __name__ == '__main__':
    PXPM = float(sys.argv[1]) if len(sys.argv) > 1 else .4      # px per pm in the deck (sims.html LAT.k)
    ring = 12.5 / PXPM
    for a in range(200, 420, 10):
        m, f = search(a, ring)
        if m >= .84:
            ds = proj(f, a, ring); v = visible(ds)
            w = max(d[0] + d[4] for d in ds) - min(d[0] - d[4] for d in ds); h = max(d[1] + d[4] for d in ds) - min(d[1] - d[4] for d in ds)
            print('a', a, 'pm  view', [round(x, 3) for x in f], ' least visible %.3f' % m, ' shares', [round(x, 3) for x in v],
                  ' extent %d x %d pm = %d x %d px' % (w, h, w * PXPM, h * PXPM))
            break
