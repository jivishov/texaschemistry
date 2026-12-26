# Writes scratch.html: the Lesson 7.6 animation bench (brief 01, A1 and A4), one scratch slide per stage of every animation in brief
# A1's order (33 stages: throw 3, tube 8, mix 7, alone 4, share 3, mass 3, air 3, vapor 2), in the room the deck gives that stage:
# the hook (slide 2); the launch with its band (slide 3); a wide concept slide over its band b<C><M> (C caption-row lines, M model-
# caption lines); beside the side column that stops above the band b01 (s01: the frame's words in the column, the model caption alone
# in the band); the example's column (slide 17); the summary's column (slide 12). A stage the deck shows in two rooms
# gets a scratch slide for each (tube matched: slides 16 and 17): 34 scratch slides. The air keeps one wide layout on slide 14 (its
# Finish it covers the picture), so it has no side-column room.
# The model captions stand where the deck's do (p.simcap[data-cap], filled by the animation, with its "Simulation only." badge).
# Copied from parts/lessons/7-4/gen_scratch.py and adapted. Run by build.py 7 6 --scratch; never part of a repo build.
import os

ORDER = [
    ('throw', ['still', 'one', 'two']),
    ('tube', ['start', 'fizz', 'level', 'full', 'matched', 'bar', 'w30', 'y18']),
    ('mix', ['mix/still', 'mix', 'mix/bar', 'ar/still', 'ar', 'sum/still', 'sum']),
    ('alone', ['n2', 'o2', 'both', 'we1']),
    ('share', ['n', 'x', 'p']),
    ('mass', ['grams', 'moles', 'x']),
    ('air', ['sea', 'peak', 'reef']),
    ('vapor', ['v22', 'v30']),
]
assert sum(len(s) for _, s in ORDER) == 33
# the deck's rooms per stage (gen_slides.py)
ROOMS = {
    'throw': {'*': ['hook']},
    'tube': {'start': ['launch'], 'fizz': ['launch'], 'level': ['launch'], 'full': ['s01'], 'matched': ['s01', 'ex'], 'bar': ['s01'], '*': ['ex']},
    'mix': {'sum/still': ['sum'], 'sum': ['sum'], '*': ['b12']},
    'alone': {'*': ['b22']},
    'share': {'n': ['s01'], '*': ['b21']},
    'mass': {'grams': ['s01'], '*': ['b21']},
    'air': {'*': ['b22']},
    'vapor': {'*': ['b22']},
}
def rooms(typ, st):
    R = ROOMS[typ]
    return R.get(st, R.get('*'))
def capk(typ):
    return [] if typ == 'throw' else [0]
def caps(host, ks):
    return ''.join(f'<p class="simcap lbl" data-cap="{host}" data-k="{k}" data-zoom="none"></p>' for k in ks)
LONG = 'and a second caption line under it, as the deck\'s longest caption rows take on their slides'
TWO = 'a second line, as the deck\'s longest lines take'

def band(sid, cls, label, host, ks):
    rows = int(cls[1])
    t = f'{label}, {LONG}' if rows == 2 else label
    cap = f'<div class="stack"><p class="caprow" data-zoom="none">{t}</p></div>' if rows else ''
    return f'<div class="ptrow rows {cls}" id="{sid}-{cls}">{cap}{caps(host, ks)}</div>'

TPL = {'hook': 't-hook', 'launch': 't-launch', 'ex': 't-example w52', 'sum': 't-summary tfill'}
out = ['<main id="stage">\n<div id="prog"><i></i></div>\n']
n = 0
for typ, stages in ORDER:
    for stage in stages:
        for gi, r in enumerate(rooms(typ, stage)):
            n += 1
            sid = 'x%02d' % n
            hid = f'{sid}-sim'
            ks = capk(typ)
            label = f'{typ} · {stage}' + (f' ({r})' if gi else '')
            host = f'<div class="sim" id="{hid}" data-sim="{typ}" aria-label="{typ} at the stage {stage}"></div>'
            tpl, parts, bodycls = TPL.get(r, 't-concept wide'), [host], ''
            st = f"stage:'{hid}:{stage}',"
            if r == 'hook':
                parts.append(f'<div class="stack card band" data-zoom="none"><p class="line" data-zoom="none">{label}<br>{TWO}</p></div>')
                fr = f"{{{st}label:'{stage}',t:0.1}}"
            elif r == 'launch':
                parts.append(f'<div class="card band fband" data-zoom="none"><div class="stack"><p class="line" data-zoom="none">{label}<br>{TWO}</p></div>{caps(hid, ks)}</div>')
                fr = f"{{{st}label:'{stage}',t:0.1}}"
            elif r == 'ex':
                parts = [f'<div class="leftcol"><div class="stack">{host}</div>{caps(hid, ks)}</div>',
                         f'<div class="acc"><div class="card" data-zoom="none"><p class="tag">Bench</p><p>{label}: the steps card and the I do, we do, you do stand in this column.</p></div></div>']
                fr = f"{{{st}label:'{stage}',t:0.1}}"
            elif r == 'sum':
                bodycls = ' s12g'
                parts = [f'<div class="pcol">{host}{caps(hid, ks)}</div>',
                         f'<div class="acc"><div class="card" data-zoom="none"><p class="tag">Bench</p><p>{label}: the review table stands in this column.</p></div></div>']
                fr = f"{{{st}label:'{stage}',t:0.1}}"
            else:
                cls = 'b' + r[1:] if r.startswith('s0') else r
                shows = [f'{sid}-{cls}'] + ([f'{sid}-side'] if r.startswith('s0') else [])
                parts.append(band(sid, cls, label, hid, ks))
                if r.startswith('s0'):
                    parts.append(f'<div class="sidecol col acc up{r[1:]}" id="{sid}-side"><div class="card" data-zoom="none"><p class="tag">Bench</p><p>{label}: the frame\'s words, the predictions and the Finish it stand in this column.</p></div></div>')
                fr = f"{{show:{shows!r},{st}label:'{stage} ({r})',t:0.1}}"
            body = '\n    '.join(parts)
            out.append(f'''<section class="slide {tpl}" id="{sid}" data-title="Bench: {label}" data-sec="Step 01 bench" data-ref="{typ}">
  <h2>{typ}: {stage}</h2>
  <div class="body{bodycls}">
    {body}
  </div>
  <script>Deck.frames('{sid}',[{fr}]);</script>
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
