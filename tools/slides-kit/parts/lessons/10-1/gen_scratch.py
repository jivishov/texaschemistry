# Writes scratch.html: the Lesson 10.1 animation bench (brief 01, part A), one scratch slide per stage of every animation in brief
# A1's order (49 stages: counter 3, house 12, tubmug 4, blocks 10, cup 4, wrapper 3, account 6, engine 3, ladder 4).
# Each slide holds one host in the template and the room the deck gives that stage (gen_slides.py): the hook with its two-line band
# (slide 2); the launch with its two-line band (slide 3); a wide concept slide's picture over its band b<C>0 (C caption-row lines:
# b20 on slides 7, 8, 10, 11 and 19, b10 on slides 6, 9, 12, 15, 16 and 17: the rows the plan's captions take at 44 px); beside the 691 px side column that stops above the band
# b10 (slide 9's Watch); slide 13's summary column; slide 18's example column (58 : 42). A label names the animation and the stage, and
# frame 0 sets the stage. A stage the deck shows in two rooms gets a scratch slide for each (house on: the launch and slide 17's band;
# wrapper label: slide 9's full band and beside its side column).
# Copied from parts/lessons/7-4/gen_scratch.py and adapted. Run by build.py 10 1 --scratch; never part of a repo build.
import os

ORDER = [
    ('counter', ['still', 'later', 'never']),
    ('house', ['day', 'open', 'on', 'off/still', 'off', 'acct', 'ido', 'ido/ans', 'wedo', 'wedo/ans', 'youdo', 'youdo/ans']),
    ('tubmug', ['still', 'inside', 'count', 'energy']),
    ('blocks', ['apart', 'touch', 'flow', 'equal', 'both', 'probe/still', 'probe', 'probeA', 'sum/still', 'sum']),
    ('cup', ['still', 'system', 'surr', 'heat']),
    ('wrapper', ['label', 'kJ', 'drink']),
    ('account', ['car/still', 'car/split', 'car/sum', 'hw/still', 'hw/hands', 'hw/rest']),
    ('engine', ['still', 'run', 'better']),
    ('ladder', ['top', 'cold', 'record', 'never']),
]
assert sum(len(s) for _, s in ORDER) == 49
# BENCH_ONLY=name,name builds a part of the bench while an animation is written (never set for the bench of record)
if os.environ.get('BENCH_ONLY'):
    ORDER = [o for o in ORDER if o[0] in os.environ['BENCH_ONLY'].split(',')]
# the deck's rooms per stage (gen_slides.py)
ROOMS = {
    'counter': {'*': ['hook']},
    'house': {'day': ['launch'], 'open': ['launch'], 'on': ['launch', 'b10'], 'off/still': ['b10'], 'off': ['b10'], 'acct': ['b10'], '*': ['ex']},
    'tubmug': {'*': ['b10']},
    'blocks': {'sum/still': ['sum'], 'sum': ['sum'], '*': ['b20']},
    'cup': {'*': ['b20']},
    'wrapper': {'label': ['b10', 'sb10'], '*': ['b10']},
    'account': {'hw/still': ['b10'], 'hw/hands': ['b10'], 'hw/rest': ['b10'], '*': ['b20']},
    'engine': {'*': ['b10']},
    'ladder': {'*': ['b20']},
}
def rooms(typ, st):
    R = ROOMS[typ]
    return R.get(st, R.get('*'))
LONG = 'and a second caption line under it, as the deck\'s longest caption rows take'
TWO = 'a second line, as the deck\'s longest lines take'

def band(sid, cls, label):
    rows = int(cls[1])
    t = f'{label}, {LONG}' if rows == 2 else label
    return f'<div class="ptrow rows {cls}" id="{sid}-{cls}"><div class="stack"><p class="caprow" data-zoom="none">{t}</p></div></div>'

TPL = {'hook': 't-hook', 'launch': 't-launch', 'ex': 't-example w58', 'sum': 't-summary tfill'}
out = ['<main id="stage">\n<div id="prog"><i></i></div>\n']
n = 0
for typ, stages in ORDER:
    for stage in stages:
        for gi, r in enumerate(rooms(typ, stage)):
            n += 1
            sid = 'x%02d' % n
            hid = f'{sid}-sim'
            label = f'{typ} · {stage}' + (f' ({r})' if gi else '')
            host = f'<div class="sim" id="{hid}" data-sim="{typ}" aria-label="{typ} at the stage {stage}"></div>'
            tpl, parts, bodycls = TPL.get(r, 't-concept wide'), [host], ''
            st = f"stage:'{hid}:{stage}',"
            if r == 'hook':
                parts.append(f'<div class="stack card band hb" data-zoom="none"><p class="line" data-zoom="none">{label}<br>{TWO}</p></div>')
                fr = f"{{{st}label:'{stage}',t:0.1}}"
            elif r == 'launch':
                parts.append(f'<div class="card band fband hb" data-zoom="none"><div class="stack"><p class="line" data-zoom="none">{label}<br>{TWO}</p></div></div>')
                fr = f"{{{st}label:'{stage}',t:0.1}}"
            elif r == 'ex':
                parts = [f'<div class="leftcol"><div class="stack">{host}</div></div>',
                         f'<div class="acc"><div class="card" data-zoom="none"><p class="tag">Bench</p><p>{label}: the steps, I do, we do and you do cards stand in this column.</p></div></div>']
                fr = f"{{{st}label:'{stage}',t:0.1}}"
            elif r == 'sum':
                bodycls = ' s13g'
                parts = [f'<div class="pcol">{host}</div>',
                         f'<div class="acc"><div class="card" data-zoom="none"><p class="tag">Bench</p><p>{label}: the review table stands in this column.</p></div></div>']
                fr = f"{{{st}label:'{stage}',t:0.1}}"
            else:
                cls = 'b10' if r == 'sb10' else r
                shows = [f'{sid}-{cls}'] + ([f'{sid}-side'] if r == 'sb10' else [])
                parts.append(band(sid, cls, label))
                if r == 'sb10':
                    parts.append(f'<div class="sidecol col acc up10" id="{sid}-side"><div class="card" data-zoom="none"><p class="tag">Bench</p><p>{label}: the Watch card stands in this column.</p></div></div>')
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
