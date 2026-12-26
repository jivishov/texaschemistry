# Writes scratch.html: the Lesson 11.2 animation bench (brief 01, A1 to A3), one scratch slide per stage of every animation in brief
# A1's order (32 stages: detector 3, field 6, kinds 3, shields 4, body 3, decay 6, series 7), a stage the deck shows in two rooms once per
# room (field on: the launch and the wide room; shields lead: the wide room and the summary column): 34 scratch slides.
# Each slide holds one host in the template and the room the deck gives that stage: the hook (slide 2: its band of two lines and the model
# caption); the launch (slide 3: its band of two lines and the model caption); a wide concept slide over its band b11 (one caption row and
# the model caption: slides 6, 8, 11) or b21 (two caption rows and the model caption: slides 7, 9, 10, 14, 16, 17, whose longest captions
# take two rows); slide 12's summary column (the review table's 600 px column right); slide 18's example column (58 : 42, the data line
# under both columns).
# The model captions stand where the deck's do (p.simcap[data-cap], filled by the animation).
# Copied from parts/lessons/11-1/gen_scratch.py and adapted. Run by build.py 11 2 --scratch; never part of a repo build.
import os

ORDER = [
    ('detector', ['ceiling', 'open', 'alpha']),
    ('field', ['off', 'on', 'alpha', 'beta', 'gamma', 'all']),
    ('kinds', ['alpha', 'beta', 'gamma']),
    ('shields', ['none', 'paper', 'aluminum', 'lead']),
    ('body', ['skin', 'house', 'lung']),
    ('decay', ['alpha/before', 'alpha/after', 'beta/before', 'beta/after', 'gamma/before', 'gamma/after']),
    ('series', ['start', 'step1', 'step2', 'path', 'radon', 'alphaonly', 'ends']),
]
assert sum(len(s) for _, s in ORDER) == 32
ROOMS = {
    'detector': {'alpha': ['b11'], '*': ['hook']},
    'field': {'off': ['launch'], 'on': ['launch', 'b11'], '*': ['b11']},
    'kinds': {'*': ['b21']},
    'shields': {'lead': ['b11', 'sum'], '*': ['b11']},
    'body': {'*': ['b21']},
    'decay': {'*': ['b21']},
    'series': {'ends': ['ex'], '*': ['b21']},
}
def rooms(typ, st):
    R = ROOMS[typ]
    return R.get(st, R.get('*'))
def caps(host, ks):
    return ''.join(f'<p class="simcap lbl" data-cap="{host}" data-k="{k}" data-zoom="none"></p>' for k in ks)
TWO = 'a second line, as the deck\'s longest lines take'

TPL = {'hook': 't-hook', 'launch': 't-launch', 'ex': 't-example w58', 'sum': 't-summary tfill'}
out = ['<main id="stage">\n<div id="prog"><i></i></div>\n']
n = 0
for typ, stages in ORDER:
    for stage in stages:
        for gi, r in enumerate(rooms(typ, stage)):
            n += 1
            sid = 'x%02d' % n
            hid = f'{sid}-sim'
            ks = [0]
            label = f'{typ} · {stage}' + (f' ({r})' if gi else '')
            host = f'<div class="sim" id="{hid}" data-sim="{typ}" aria-label="{typ} at the stage {stage}"></div>'
            tpl, parts, bodycls = TPL.get(r, 't-concept wide'), [host], ''
            st = f"stage:'{hid}:{stage}',"
            fr = f"{{{st}label:'{stage}',t:0.1}}"
            if r in ('hook', 'launch'):
                parts.append(f'<div class="card band fband" data-zoom="none"><div class="stack"><p class="line" data-zoom="none">{label}<br>{TWO}</p></div>{caps(hid, ks)}</div>')
            elif r == 'ex':
                bodycls = ' exg'
                parts = [f'<div class="leftcol"><div class="stack">{host}</div></div>',
                         f'<div class="acc"><div class="card" data-zoom="none"><p class="tag">Bench</p><p>{label}: the steps card stands in this column.</p></div></div>',
                         caps(hid, ks)]
            elif r == 'sum':
                bodycls = ' s12g'
                parts = [f'<div class="pcol">{host}{caps(hid, ks)}</div>',
                         f'<div class="acc"><div class="card" data-zoom="none"><p class="tag">Bench</p><p>{label}: the review table stands in this column.</p></div></div>']
            else:
                rows = f'<p class="caprow" data-zoom="none">{label}</p>' + (f'<p class="caprow" data-zoom="none">{TWO}</p>' if r == 'b21' else '')
                parts.append(f'<div class="ptrow rows {r}" id="{sid}-band"><div class="stack">{rows}</div>{caps(hid, ks)}</div>')
                fr = f"{{show:['{sid}-band'],{st}label:'{stage} ({r})',t:0.1}}"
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
