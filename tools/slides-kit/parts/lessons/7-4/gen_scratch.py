# Writes scratch.html: the Lesson 7.4 animation bench (brief 01, A1 and A4), one scratch slide per stage of every animation in brief
# A1's order (35 stages: bottle 3, norther 3, heat 9, bath 8, plot 6, soft 2, tire 4).
# Each slide holds one host in the template and the room the deck gives that stage (the hook; the launch with its band; a wide concept
# slide over its band b<C><M>, C caption-row lines and M model-caption lines; beside the side column that stops above the band b11; the
# example's column; slide 14's summary column), a label naming the animation and the stage, and sets the stage on frame 0; a stage the
# deck shows in rooms of two templates (the tire's pm35: slide 17's band and slide 18's example column) gets a scratch slide for each.
# The model captions stand where the deck's do (p.simcap[data-cap], filled by the animation, with its "Simulation only." badge).
# Copied from parts/lessons/7-1/gen_scratch.py and adapted. Run by build.py 7 4 --scratch; never part of a repo build.
import os

ORDER = [
    ('bottle', ['still', 'hot', 'ice']),
    ('norther', ['pm', 'front', 'am']),
    ('heat', ['f200/still', 'f200', 'f300', 'f400', 'r300/still', 'r300', 'r400', 'sum/still', 'sum']),
    ('bath', ['v22', 'v0', 'v50', 'v80', 'p22', 'p0', 'p50', 'p80']),
    ('plot', ['vC', 'vC/fit', 'three', 'three/az', 'three/K', 'pK']),
    ('soft', ['start', 'move']),
    ('tire', ['pm35', 'night35', 'low29', 'thr30']),
]
assert sum(len(s) for _, s in ORDER) == 35
# the deck's rooms per stage (gen_slides.py): the hook (slide 2), the launch (slide 3), the band b12 of slides 6 and 7, the summary
# column of slide 14, the bath beside its readings table over the band b11 (slides 8, 10, 12, 13), the plot over the band b11
# (slides 8, 9, 10), the bag over b11 (slide 16), the tire over b11 (slide 17) and in the example's column (slide 18)
ROOMS = {
    'bottle': {'*': ['hook']},
    'norther': {'*': ['launch']},
    'heat': {'sum/still': ['sum'], 'sum': ['sum'], '*': ['b12']},
    'bath': {'*': ['sb11']},
    'plot': {'*': ['b11']},
    'soft': {'*': ['b11']},
    'tire': {'pm35': ['b11', 'ex'], 'thr30': ['ex'], '*': ['b11']},
}
def rooms(typ, st):
    R = ROOMS[typ]
    return R.get(st, R.get('*'))
def capk(typ):
    return [] if typ == 'bottle' else [0]
def caps(host, ks):
    return ''.join(f'<p class="simcap lbl" data-cap="{host}" data-k="{k}" data-zoom="none"></p>' for k in ks)
LONG = 'and a second caption line under it, as the deck\'s longest caption rows take on their slides'
TWO = 'a second line, as the deck\'s longest lines take'

def band(sid, cls, label, host, ks):
    rows = int(cls[1])
    t = f'{label}, {LONG}' if rows == 2 else label
    cap = f'<div class="stack"><p class="caprow" data-zoom="none">{t}</p></div>' if rows else ''
    return f'<div class="ptrow rows {cls}" id="{sid}-{cls}">{cap}{caps(host, ks)}</div>'

TPL = {'hook': 't-hook', 'launch': 't-launch', 'ex': 't-example w58', 'sum': 't-summary tfill'}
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
                         f'<div class="acc"><div class="card" data-zoom="none"><p class="tag">Bench</p><p>{label}: the steps card stands in this column.</p></div></div>']
                fr = f"{{{st}label:'{stage}',t:0.1}}"
            elif r == 'sum':
                bodycls = ' s14g'
                parts = [f'<div class="pcol">{host}{caps(hid, ks)}</div>',
                         f'<div class="acc"><div class="card" data-zoom="none"><p class="tag">Bench</p><p>{label}: the review table stands in this column.</p></div></div>']
                fr = f"{{{st}label:'{stage}',t:0.1}}"
            else:
                cls = 'b11' if r == 'sb11' else r
                shows = [f'{sid}-{cls}'] + ([f'{sid}-side'] if r == 'sb11' else [])
                parts.append(band(sid, cls, label, hid, ks))
                if r == 'sb11':
                    parts.append(f'<div class="sidecol col acc up11" id="{sid}-side"><div class="card" data-zoom="none"><p class="tag">Bench</p><p>{label}: the readings table and the checks stand in this column.</p></div></div>')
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
