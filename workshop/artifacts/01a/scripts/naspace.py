# Where may an Na+ go on slide 18's soap stages? Prints an ASCII map of feasible Na centres (room px) for a layout.
# usage: python3 naspace.py   (edit L below)
import math, json, sys
W, H = 1440, 461
L = json.loads(sys.argv[1]) if len(sys.argv) > 1 else {}
c = L.get('c', [141, 527, 913, 1299]); hy = L.get('hy', [178, 186, 176, 184])
s, J = L.get('s', 88), L.get('J', 84)
R0, NA, CA = 39, 45.5, 44.7
lab_gap = L.get('lab', 8)          # label box bottom this far above the ring
pw = L.get('pw', 131); top_in = L.get('top_in', True)
water = (4, L.get('wy0', 8), W - 4, H - 4)
chip = L.get('chip')               # [x0,y0,x1,y1]
seg, ntail, amp = 10, 12, 12
def tail(x, y):
    return [(x + (amp if i % 2 else -amp) * (1 if i else 0), y + 36 + i * seg) for i in range(ntail + 1)]
def dseg(p, a, b):
    ax, ay = a; bx, by = b; px, py = p
    dx, dy = bx - ax, by - ay; t = max(0, min(1, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy or 1)))
    return math.hypot(px - ax - t * dx, py - ay - t * dy)
def dbox(p, b):
    x, y = p; return math.hypot(max(b[0] - x, 0, x - b[2]), max(b[1] - y, 0, y - b[3]))
heads, tails, cas, patches, units = [], [], [], [], []
for j in range(4):
    for st in ('soft', 'hard'):
        off = J if (j == 0 or st == 'hard') else s
        for sd in (-1, 1):
            x = c[j] + sd * off; heads.append((x, hy[j])); tails.append(tail(x, hy[j]))
        if j: cas.append(((c[j], hy[j] + 110), (c[j], hy[j])))
        else: cas.append(((c[j], hy[j]), (c[j], hy[j])))
        lt = hy[j] - R0 - lab_gap - 44
        if st == 'hard':
            pt = (hy[j] - R0 - lab_gap + 1) if not top_in else lt - 6
            patches.append((c[j] - pw - 1.5, pt - 1.5, c[j] + pw + 1.5, hy[j] + 47 + 1.5))
        ux0 = c[j] - off - R0 - 8; ux1 = c[j] + off + R0 + 8
        if st == 'hard': ux0 = min(ux0, c[j] - pw - 9.5); ux1 = max(ux1, c[j] + pw + 9.5)
        units.append((ux0, lt - 8 - (6 if st == 'hard' and top_in else 0), ux1, hy[j] + 36 + ntail * seg + 3 + 8))
def ok(x, y):
    if x - NA < water[0] + 10 or x + NA > water[2] - 10 or y - NA < water[1] + 10 or y + NA > water[3] - 10: return False
    for h in heads:
        if math.hypot(x - h[0], y - h[1]) < R0 + 42.5 + NA: return False
        if y < h[1] and abs(x - h[0]) < R0 + NA: return False
    for t in tails:
        for a, b in zip(t, t[1:]):
            if dseg((x, y), a, b) < 3 + 42.5 + NA: return False
    for a, b in cas:
        if dseg((x, y), a, b) < CA + 42.5 + NA: return False
    for p in patches:
        if dbox((x, y), p) < 42.5 + NA: return False
    for u in units:
        if dbox((x, y), u) < NA + 3: return False
    if chip and dbox((x, y), chip) < NA + 12: return False
    return True
step = 10
for y in range(0, H, 2 * step):
    print('%3d ' % y + ''.join('o' if ok(x, y) else ('#' if any(u[0] <= x <= u[2] and u[1] <= y <= u[3] for u in units) else ('C' if chip and chip[0] <= x <= chip[2] and chip[1] <= y <= chip[3] else '.')) for x in range(0, W, step)))
print('units', [tuple(round(v) for v in u) for u in units[1::2]])
print('patch', [tuple(round(v) for v in p) for p in patches])
