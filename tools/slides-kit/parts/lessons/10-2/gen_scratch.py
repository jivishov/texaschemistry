# Writes scratch.html: the Lesson 10.2 animation bench (brief 01, part A), one scratch slide per stage of every animation in brief
# A1's order (46 stages: pans 3, cities 4, sameheat 5, benches 2, bench 14, cline 8, solve 6, sun 4), in each room the deck gives it
# (gen_slides.py): the hook with its two-line band (slide 2); the launch with its two-line band (slide 3); a wide concept slide's
# picture over its band b<C>0 (C caption-row lines at 44 px: b10 on slides 6, 8, 9, 14 and 15; b20 on slides 7, 11, 17 and 18);
# beside slide 15's side column (640 px, the Watch's steps with three on the same press) over its band b10; slide 12's summary column; the example column of slides 10 and 16 (58 : 42). A label names the animation and the stage, and frame 0
# sets the stage. A stage the deck shows in two rooms gets a scratch slide for each (cities ranges: the launch and slide 17's band;
# sameheat three/still: slide 15's band, then beside its side column; three: beside the side column and in slide 12's summary column).
# Copied from parts/lessons/10-1/gen_scratch.py and adapted. Run by build.py 10 2 --scratch; never part of a repo build.
import os

ORDER = [
    ('pans', ['still', 'heat', 'later']),
    ('cities', ['highs', 'ranges', 'four', 'pier']),
    ('sameheat', ['still', 'rise', 'rank', 'three/still', 'three']),
    ('benches', ['still', 'hands']),
    ('bench', ['still', 'warm', 'mass', 'al', 'soup/still', 'soup', 'r4', 'r4/ans', 'ido', 'ido/ans', 'wedo', 'wedo/ans', 'youdo', 'youdo/ans']),
    ('cline', ['table', 'we4/still', 'we4', 'r6', 'r6/ans', 'r7', 'r7/ans', 'half']),
    ('solve', ['ido', 'ido/ans', 'wedo', 'wedo/ans', 'youdo', 'youdo/ans']),
    ('sun', ['day/still', 'day', 'night', 'factors']),
]
assert sum(len(s) for _, s in ORDER) == 46
# BENCH_ONLY=name,name builds a part of the bench while an animation is written (never set for the bench of record)
if os.environ.get('BENCH_ONLY'):
    ORDER = [o for o in ORDER if o[0] in os.environ['BENCH_ONLY'].split(',')]
# the deck's rooms per stage (gen_slides.py)
ROOMS = {
    'pans': {'*': ['hook']},
    'cities': {'highs': ['launch'], 'ranges': ['launch', 'b20'], '*': ['b20']},
    'sameheat': {'three/still': ['b10', 'sb10'], 'three': ['sb10', 'sum'], '*': ['b10']},
    'benches': {'*': ['b20']},
    'bench': {'ido': ['ex'], 'ido/ans': ['ex'], 'wedo': ['ex'], 'wedo/ans': ['ex'], 'youdo': ['ex'], 'youdo/ans': ['ex'], '*': ['b10']},
    'cline': {'r7': ['b10'], 'r7/ans': ['b10'], 'half': ['b10'], '*': ['b20']},
    'solve': {'*': ['ex']},
    'sun': {'*': ['b20']},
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
                bodycls = ' s12g'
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
