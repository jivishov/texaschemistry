# Writes scratch.html: the Lesson 1.2 animation bench, one scratch slide per stage of every animation (brief 01, P1.1: 49 stages).
# Each slide holds one host in the template and the room the deck gives that stage: the hook over its band; the launch over its band;
# a wide concept slide beside its 500 px side column (n500); slide 17's full width (the side column .gone) over its one-line band
# (.ptrow.ln1); t-example w58's left column, full height (the I do and the we do) or over the you do's block. A label names the
# animation and the stage; frame 0 sets the stage. Copied from parts/lessons/1-1/gen_scratch.py and adapted. Run by
# build.py 1 2 --scratch; never part of a repo build.
import os, sys

ORDER = [
    ('snack', ['start', 'hot', 'cool']),
    ('dishes', ['bare1', 'bare8', 'day1', 'day4', 'day8', 'pA1', 'pA4', 'pA8', 'pB1', 'pB4', 'pB8', 'modelA', 'modelA0', 'modelB']),
    ('boxes', ['copper', 'copperR', 'water', 'waterR', 'salt', 'saltwater', 'saltwaterR', 'sand', 'sandR', 'mixAB', 'lSize', 'lNumber', 'lColor', 'lMotion']),
    ('look', ['clear', 'guess', 'dried']),
    ('separate', ['mix', 'magnet', 'pour', 'filter', 'evap', 'evapDone', 'distill', 'distilled']),
    ('plan', ['ido', 'ido1', 'ido2', 'wedo', 'wedo1', 'youdo', 'youdo1']),
]
ONLY = os.environ.get('BENCH_ONLY')
if ONLY:
    ORDER = [o for o in ORDER if o[0] in ONLY.split(',')]
else:
    assert sum(len(s) for _, s in ORDER) == 49
# the deck's room per stage (gen_slides.py): side = the 500 px column; wide = slide 17's full width over its band
ROOMS = {
    'snack': {'*': 'hook'},
    'dishes': {'bare1': 'launch', 'bare8': 'launch', 'modelA': 'wide', 'modelA0': 'wide', 'modelB': 'wide', '*': 'side'},
    'boxes': {'*': 'side'}, 'look': {'*': 'side'}, 'separate': {'*': 'side'},
    'plan': {'youdo': 'exy', 'youdo1': 'exy', '*': 'ex'},
}
def room(typ, st):
    R = ROOMS[typ]
    return R.get(st, R.get('*'))
TWO = 'a second line, as the deck\'s longest lines take'
TPL = {'hook': 't-hook', 'launch': 't-launch', 'ex': 't-example w58', 'exy': 't-example w58'}

out = ['<main id="stage">\n<div id="prog"><i></i></div>\n']
n = 0
for typ, stages in ORDER:
    for stage in stages:
        r = room(typ, stage)
        n += 1
        sid = 'x%02d' % n
        label = f'{typ} · {stage}'
        host = f'<div class="sim" id="{sid}-sim" data-sim="{typ}" aria-label="{typ} at the stage {stage}"></div>'
        tpl, parts = TPL.get(r, 't-concept wide'), [host]
        st = f"stage:'{sid}-sim:{stage}',"
        if r == 'hook':
            parts.append(f'<div class="stack card band" data-zoom="none"><p class="line" data-zoom="none">{label}<br>{TWO}</p></div>')
            fr = f"{{{st}label:'{stage}',t:0.1}}"
        elif r == 'launch':
            parts.append(f'<div class="card band" data-zoom="none"><div class="stack"><p class="line" data-zoom="none">{label}<br>{TWO}</p></div></div>')
            fr = f"{{{st}label:'{stage}',t:0.1}}"
        elif r in ('ex', 'exy'):
            under = '<div class="card" data-zoom="none" style="flex:0 0 222px"><p class="tag">Bench</p><p>the you do\'s prompt, bank and timer</p></div>' if r == 'exy' else ''
            parts = [f'<div class="leftcol">{host}{under}</div>', f'<div class="acc"><div class="card" data-zoom="none"><p class="tag">Bench</p><p>{label}</p></div></div>']
            fr = f"{{{st}label:'{stage}',t:0.1}}"
        elif r == 'wide':
            parts.append(f'<div class="ptrow ln1" id="{sid}-band"><div class="card" data-zoom="none"><p>{label}: the band of slide 17</p></div></div>')
            parts.append(f'<div class="sidecol col acc gone" id="{sid}-side"><div class="card" data-zoom="none"><p>{label}</p></div></div>')
            fr = f"{{{st}label:'{stage} (wide)',t:0.1}}"
        else:
            parts.append(f'<div class="sidecol col acc n500" id="{sid}-side"><div class="card" data-zoom="none"><p class="tag">Bench</p><p>{label}</p></div></div>')
            fr = f"{{{st}label:'{stage} (side)',t:0.1}}"
        body = '\n    '.join(parts)
        out.append(f'''<section class="slide {tpl}" id="{sid}" data-title="Bench: {label}" data-sec="Step 01 bench" data-ref="{typ}">
  <h2>{typ}: {stage}</h2>
  <div class="body">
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
