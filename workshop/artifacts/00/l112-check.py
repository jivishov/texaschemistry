import json, re, html
L = json.load(open('/tmp/claude-0/s/912130567099/scratchpad/live112.json'))
bp = open('/home/user/texaschemistry/unit11/blueprint.html', encoding='utf-8').read()
s = bp[bp.index('<section id="l112">'):bp.index('<section id="l113">')]
SUP = str.maketrans('0123456789+−-m', '⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁻ᵐ')
SUB = str.maketrans('0123456789+−-', '₀₁₂₃₄₅₆₇₈₉₊₋₋')
def iso(m):
    a, z, sym = m.group(1), m.group(2), m.group(3)
    return a.translate(SUP) + z.translate(SUB) + sym
def clean(t):
    t = re.sub(r'<span class="isn" role="img" aria-label="[^"]*"><span class="isn-az"><span>([^<]*)</span><span>([^<]*)</span></span><span class="isn-s">([^<]*)</span></span>', iso, t)
    t = re.sub(r'<[^>]+>', '', t)
    return html.unescape(t)
rows = re.findall(r'<tr>(.*?)</tr>', s, re.S)
cells = [[clean(c) for c in re.findall(r'<td[^>]*>(.*?)</td>', r, re.S)] for r in rows]
# vocabulary
voc = [c for c in cells if len(c) == 3 and c[0] in L['gloss']]
print('vocab rows', len(voc), 'gloss', len(L['gloss']))
for t, es, mean in voc:
    g = L['gloss'][t]
    if g[0] != mean: print('MEANING DIFF', t, '\n  bp:', mean, '\n  pg:', g[0])
    if g[1] != es: print('SPANISH DIFF', t, es, g[1])
print('order bp', [v[0] for v in voc] == list(L['gloss'].keys()), 'vocab order', [v[0] for v in voc] == L['vocab'])
# checks
chk = [c for c in cells if len(c) == 4 and c[0].startswith('u112-')]
print('check rows', len(chk))
for cid, ob, q, a in chk:
    it = L['items'][cid]
    pq = clean(it['q'])
    right = [clean(o[0]) for o in it['opts'] if o[1] == 1]
    if pq != q: print('Q DIFF', cid, '\n  bp:', q, '\n  pg:', pq)
    if right != [a]: print('A DIFF', cid, '\n  bp:', a, '\n  pg:', right)
    if it.get('obj') != ob: print('OBJ DIFF', cid, ob, it.get('obj'))
# objectives
obj = [c for c in cells if len(c) == 4 and re.match(r'11\.2\.\d$', c[0])]
for oid, t, teks, rd in obj:
    po = L['obj'][oid]
    if po['t'] != t: print('OBJ T DIFF', oid, '\n  bp:', t, '\n  pg:', po['t'])
    if po['teks'] != teks: print('TEKS DIFF', oid, teks, po['teks'])
print('objectives', len(obj))
# agree statements
ol = re.search(r'<ol class="small">(.*?)</ol>', s[s.index('Five agree'):], re.S).group(1)
lis = [clean(x) for x in re.findall(r'<li>(.*?)</li>', ol, re.S)]
for li, a in zip(lis, L['ag']):
    want = a[0] + ' ' + ('Agree.' if a[1] else 'Disagree.')
    if li != want: print('AG DIFF\n  bp:', li, '\n  pg:', want)
print('ag', len(lis), len(L['ag']))
