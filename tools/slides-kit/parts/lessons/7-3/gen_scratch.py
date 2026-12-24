# Writes scratch.html: the Lesson 7.3 animation bench (brief 01, A1 and A4), one scratch slide per stage of every animation in brief
# A1's order (37 stages, the names of its table; its total says 39: seal 3, trip 3, piston 5, lab 9, plot 5, jtube 2, boyle 3, pump 3, bag 4). Each slide holds one host in the
# template and the room the deck gives that stage (the hook and the launch with their bands; a wide concept slide over its band
# b<C><M>[s]: C caption-row lines, M model-caption lines, s the status-badge row; beside slide 7's 520 px table column over the band;
# the example's left column with its caption and badge; slide 14's summary column), a label naming the animation and the stage, and
# sets the stage on frame 0. The model captions stand in the band as the deck's do (p.simcap[data-cap], filled by the animation).
# Copied from parts/lessons/7-1/gen_scratch.py and adapted. Run by build.py 7 3 --scratch; never part of a repo build.
import os

ORDER = [
    ('seal', ['still', 'push', 'let']),
    ('trip', ['hou', 'drive', 'top']),
    ('piston', ['full/still', 'full', 'half', 'sum/still', 'sum']),
    ('lab', ['v20', 'v18', 'v16', 'v14', 'v12', 'v10', 'tube', 'v15', 'v14t']),
    ('plot', ['pv', 'pv/curve', 'inv', 'inv/fit', 'tube']),
    ('jtube', ['start', 'pour']),
    ('boyle', ['v60', 'v40', 'ans']),
    ('pump', ['start', 'push', 'bars']),
    ('bag', ['hou', 'free', 'taut', 'held']),
]
assert sum(len(s) for _, s in ORDER) == 37
# the deck's rooms per stage (gen_slides.py): the hook (slide 2), the launch (slide 3), the bands of slides 6 and 8 to 13, slide 7's
# table column over its band, slide 9's band for the tube, slide 10's side column over its b12 band, slide 16's left column, slide 14's
# summary column
ROOMS = {
    'seal': {'*': ['hook']},
    'trip': {'*': ['launch']},
    'piston': {'sum/still': ['sum'], 'sum': ['sum'], '*': ['b22']},
    'lab': {'tube': ['b21s'], 'v15': ['ex'], 'v14t': ['ex'], '*': ['tcol']},
    'plot': {'*': ['b11']},
    'jtube': {'*': ['t12']},
    'boyle': {'*': ['b11s']},
    'pump': {'*': ['b21s']},
    'bag': {'*': ['b22s']},
}
BADGE = {'seal', 'lab', 'boyle', 'pump', 'bag'}
def rooms(typ, st):
    R = ROOMS[typ]
    return R.get(st, R.get('*'))
# the model-caption lines each animation fills (p.simcap[data-cap][data-k]); the J-tube's two, the bag's two (broken after "1976.")
def capk(typ):
    return [0, 1] if typ in ('jtube', 'bag') else [0]
def caps(host, ks):
    return ''.join(f'<p class="simcap lbl" data-cap="{host}" data-k="{k}" data-zoom="none"></p>' for k in ks)
# the status badge (parts/lessons/6-6/gen_slides.py badge(), its sim icon and SAFE text)
SV = '<svg viewBox="0 0 34 34" aria-hidden="true">%s</svg>'
K = 'fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"'
IC_SIM = SV % f'<path d="M3 24a14 14 0 0 1 28 0" {K}/><path d="M17 24l7-9" {K}/>'
def badge(i):
    return f'<div class="srow"><p class="sbadge" id="{i}" data-label="status badge" data-zoom="none">{IC_SIM}Simulation only.</p></div>'
LONG = 'and a second caption line under it, as the deck\'s longest caption rows take on their slides'
TWO = 'a second line, as the deck\'s longest lines take'

def band(sid, cls, label, host, ks, bdg):
    rows = int(cls[1])
    t = f'{label}, {LONG}' if rows == 2 else label
    cap = f'<div class="stack"><p class="caprow" data-zoom="none">{t}</p></div>' if rows else ''
    b = badge(f'{sid}-bd') if bdg else ''
    return f'<div class="ptrow rows {cls}" id="{sid}-{cls}">{cap}{caps(host, ks)}{b}</div>'

out = ['<main id="stage">\n<div id="prog"><i></i></div>\n']
n = 0
def tplOf(r):
    return {'hook': 't-hook', 'launch': 't-launch', 'ex': 't-example w58', 'sum': 't-summary tfill'}.get(r, 't-concept wide')
for typ, stages in ORDER:
    for stage in stages:
        R = rooms(typ, stage)
        assert len(R) == 1
        r = R[0]
        n += 1
        sid = 'x%02d' % n
        hid = f'{sid}-sim'
        ks = capk(typ)
        bdg = typ in BADGE
        label = f'{typ} · {stage}'
        host = f'<div class="sim" id="{hid}" data-sim="{typ}" aria-label="{typ} at the stage {stage}"></div>'
        tpl, parts, bodycls = tplOf(r), [host], ''
        st = f"stage:'{hid}:{stage}',"
        fr = [f"{{{st}label:'{stage}',t:0.1}}"]
        if r in ('hook', 'launch'):
            parts.append(f'<div class="card band fband" data-zoom="none"><div class="stack"><p class="line" data-zoom="none">{label}<br>{TWO}</p></div>{caps(hid, ks)}{badge(sid + "-bd") if bdg else ""}</div>')
        elif r == 'ex':
            parts = [f'<div class="leftcol"><div class="stack">{host}</div>{caps(hid, ks)}{badge(sid + "-bd") if bdg else ""}</div>',
                     f'<div class="acc"><div class="card" data-zoom="none"><p class="tag">Bench</p><p>{label}</p></div></div>']
        elif r == 'sum':
            bodycls = ' s13g'
            parts = [f'<div class="pcol">{host}{caps(hid, ks)}</div>', f'<div class="acc"><div class="card" data-zoom="none"><p class="tag">Bench</p><p>{label}: the review table and the thread stand in this column.</p></div></div>']
        elif r == 't12':
            parts += [band(sid, 'b12', label, hid, ks, bdg),
                      f'<div class="sidecol tcol t12" id="{sid}-side"><div class="card" data-zoom="none"><p class="tag">Bench</p><p>{label}: the Linus card, then the timeline, stand in this column.</p></div></div>']
        elif r == 'tcol':
            parts += [band(sid, 'b21s', label, hid, ks, bdg),
                      f'<div class="sidecol col acc tcol" id="{sid}-side"><div class="card" data-zoom="none"><p class="tag">Bench</p><p>{label}: the readings table stands in this column.</p></div></div>']
        else:
            parts.append(band(sid, r, label, hid, ks, bdg))
        body = '\n    '.join(parts)
        out.append(f'''<section class="slide {tpl}" id="{sid}" data-title="Bench: {label}" data-sec="Step 01 bench" data-ref="{typ}">
  <h2>{typ}: {stage}</h2>
  <div class="body{bodycls}">
    {body}
  </div>
  <script>Deck.frames('{sid}',[{','.join(fr)}]);</script>
</section>
''')
out.append('''<footer id="foot"><span id="sec"></span><span id="cue"></span><span id="count"></span></footer>
</main>
<div id="notes" hidden></div>
<div id="overview" hidden></div>
<div id="blank" hidden></div>
<div id="runsheet"></div>
<script>Deck.start()</script>
</body>
</html>
''')
open(os.path.join(os.path.dirname(__file__), 'scratch.html'), 'w', encoding='utf-8').write('\n'.join(out))
print('scratch slides', n, 'animations', len(ORDER))
