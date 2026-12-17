# Writes scratch.html: the Lesson 6.4 animation bench, one scratch slide per stage of every animation (plan section 4, in its order;
# 64 stages). Each slide holds one host in the template and the rooms the deck gives that stage (the hook; the launch; a wide concept
# slide over its two-line caption band d1, over slide 8's scene band b3 or beside the side column over c2, over slide 11's one-line
# band e1 or slide 16's card band cb, or beside the side column alone; t-example w58; slide 13's summary grid), a label naming the
# animation and the stage, and sets the stage on frame 0; a stage the deck shows in more than one room gets one frame per room (frame 0
# the first), and a room of another template gets its own scratch slide right after. 'nb' is the side room with the host's class nb
# (the gallon's badge left to the frame before, slides 16 to 18). Copied from parts/lessons/6-3/gen_scratch.py and adapted. Run by
# build.py 6 4 --scratch; never part of a repo build.
import os

ORDER = [
    ('snacks', ['kit/start', 'kit/make', 'ten', 'scale/start', 'scale/tip', 'add/start', 'add/tip', 'all']),
    ('gallon', ['fuel', 'epa', 'x3', 'o2', 'prod', 's17/ask', 'vsepa', 's18/ask']),
    ('rxnScenes', ['methane/start', 'methane/break', 'methane/move', 'methane/form', 'methane/count']),
    ('molView', ['four', 'oct', 'mm']),
    ('stoichMap', ['eq', 'molec', 'moles', 'ratio', 'm1/given', 'm1/ratio', 'm1/result', 'm2/given', 'm2/wrong', 'm2/result', 'm3/given', 'm3/result',
                   'nh3/eq', 'nh3/ratio', 'g1/given', 'g1/s1', 'g1/s2', 'g1/s3', 'g1/check', 'cmp', 'wp/right', 'wp/upside', 'wp/noratio', 'wp/coef',
                   'wp/twice', 'wp/asmoles', 'map', 'p1/given', 'p1/s1', 'p1/s2', 'p1/s3', 'eth/result', 'gal/vol', 'gal/co2', 'gal/o2', 'gal/h2o',
                   'w1/given', 'w1/result', 'w2/given', 'w2/result']),
]
assert sum(len(s) for _, s in ORDER) == 64
# the deck's rooms per stage (gen_slides.py)
def rooms(typ, st):
    if typ == 'snacks':
        return ['hook']
    if typ == 'gallon':
        return {'fuel': ['launch', 'd1'], 'epa': ['launch'], 'x3': ['launch'], 'o2': ['d1'], 'prod': ['d1', 'side', 'nb'], 's17/ask': ['nb'],
                'vsepa': ['d1', 'side', 'nb'], 's18/ask': ['d1', 'nb']}[st]
    if typ == 'rxnScenes':
        return ['b3', 'c2'] if st == 'methane/count' else ['b3']
    if typ == 'molView':
        return ['e1']
    if st in ('eq', 'ratio', 'm2/result', 'g1/given', 'g1/check', 'p1/s3', 'gal/vol'):
        return ['d1', 'side']
    if st in ('nh3/eq', 'nh3/ratio', 'wp/asmoles', 'eth/result', 'gal/h2o'):
        return ['side'] if st in ('nh3/eq', 'nh3/ratio') else ['nb'] if st == 'gal/h2o' else ['side']
    if st == 'cmp':
        return ['e1', 'side']
    if st == 'gal/co2':
        return ['d1', 'cb']
    if st == 'map':
        return ['sum']
    if st.startswith(('w1/', 'w2/')):
        return ['ex']
    return ['d1']
ICON = '<svg viewBox="0 0 34 34" aria-hidden="true"><path d="M17 3c2 6 9 9 9 17a9 9 0 0 1-18 0c0-5 3-7 4-11 1 3 3 4 4 5 1-4 0-7 1-11Z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/></svg>'
# the hook's and the launch's band lines are 56 px; the deck's predictions there take two lines, so the bench band has two
TWO = 'a second line, as the deck\'s longest lines take'
LONG = 'and a second caption line under it, as the long captions of the deck take on their slides'

def band(sid, cls, label):
    if cls == 'd1':
        return f'<div class="ptrow rows d1" id="{sid}-d1"><div class="stack"><p class="caprow" data-zoom="none">{label}, {LONG}</p></div></div>'
    if cls == 'e1':
        return f'<div class="ptrow rows e1" id="{sid}-e1"><div class="stack"><p class="caprow" data-zoom="none">{label}</p></div></div>'
    if cls == 'cb':
        return (f'<div class="ptrow rows cb" id="{sid}-cb"><div class="card" data-zoom="none"><p class="tag">Bench</p>'
                f'<p>{label}: a card band, as slide 16 holds it.</p></div></div>')
    cap = f'<div class="stack"><p class="caprow" data-zoom="none">{label}</p></div>' if cls == 'b3' else ''
    rows = ('<p class="simcap" data-zoom="none">A model: real reactions involve vastly more particles. The motion is schematic.</p>'
            f'<div class="srow"><p class="sbadge" data-zoom="none">{ICON}Fuels burn only in a lab burner or a teacher demonstration.</p></div>')
    return f'<div class="ptrow rows {cls}" id="{sid}-{cls}">{cap}{rows}</div>'

out = ['<main id="stage">\n<div id="prog"><i></i></div>\n']
n = 0
def tplOf(r):
    return {'hook': 't-hook', 'launch': 't-launch', 'ex': 't-example w58', 'sum': 't-summary tfill'}.get(r, 't-concept wide')
for typ, stages in ORDER:
    for stage in stages:
        groups = []
        for r in rooms(typ, stage):
            if groups and tplOf(groups[-1][-1]) == tplOf(r): groups[-1].append(r)
            else: groups.append([r])
        for gi, R in enumerate(groups):
            n += 1
            sid = 'x%02d' % n
            label = f'{typ} · {stage}' + (f' ({R[0]})' if gi else '')
            host = f'<div class="sim" id="{sid}-sim" data-sim="{typ}" aria-label="{typ} at the stage {stage}"></div>'
            tpl, parts, fr, bodycls = tplOf(R[0]), [host], [], ''
            side = f'<div class="sidecol col acc" id="{sid}-side"><div class="card" data-zoom="none"><p class="tag">Bench</p><p>{label}</p></div></div>'
            bands = []
            for i, r in enumerate(R):
                st = f"stage:'{sid}-sim:{stage}'," if i == 0 else ''
                if r in ('hook', 'launch'):
                    parts.append(f'<div class="stack card band" data-zoom="none"><p class="line" data-zoom="none">{label}<br>{TWO}</p></div>')
                    fr.append(f"{{{st}label:'{stage}',t:0.1}}")
                elif r == 'ex':
                    parts = [f'<div class="leftcol"><div class="stack">{host}</div></div>', f'<div class="acc"><div class="card" data-zoom="none"><p class="tag">Bench</p><p>{label}</p></div></div>']
                    fr.append(f"{{{st}label:'{stage}',t:0.1}}")
                elif r == 'sum':
                    bodycls = ' s13g'
                    parts.append(f'<div class="acc"><div class="card" data-zoom="none"><p class="tag">Bench</p><p>{label}: the review rows, the strip and the write step stand in this column.</p></div></div>')
                    fr.append(f"{{{st}label:'{stage}',t:0.1}}")
                else:
                    cls = r if r in ('d1', 'b3', 'c2', 'e1', 'cb') else ''
                    shows = []
                    if cls:
                        if cls not in bands: bands.append(cls)
                        shows.append(f'{sid}-{cls}')
                    if r in ('side', 'nb', 'c2'): shows.append(f'{sid}-side')
                    hides = [f'{sid}-{b}' for b in bands if b != cls] + ([f'{sid}-side'] if f'{sid}-side' not in shows and any(q in ('side', 'nb', 'c2') for q in R) else [])
                    h = f"hide:{hides!r}," if i and hides else ''
                    c = f"cls:{{'{sid}-sim':'{'nb' if r == 'nb' else ''}'}}," if (r == 'nb' or any(q == 'nb' for q in R[:i])) else ''
                    fr.append(f"{{show:{shows!r},{h}{st}{c}label:'{stage} ({r})',t:0.1}}")
            if tpl == 't-concept wide':
                parts += [band(sid, b, label) for b in bands] + ([side] if any(r in ('side', 'nb', 'c2') for r in R) else [])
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
