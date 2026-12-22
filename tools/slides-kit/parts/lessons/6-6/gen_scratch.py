# Writes scratch.html: the Lesson 6.6 animation bench, one scratch slide per stage of every animation (brief A1's order; the 53 stages its table names, which it totals as 51).
# Each slide holds one host in the template and the rooms the deck gives that stage (the hook; the launch with the apparatus's band; a
# wide concept slide over its two-line caption band d1 or its one-line band e1, the apparatus's band f3 (a caption line, the simulation
# caption, the badge), or beside the side column alone; t-example w58; slide 13's summary grid), a label naming the animation and the
# stage, and sets the stage on frame 0; a stage the deck shows in more than one room gets one frame per room (frame 0 the first), and a
# room of another template gets its own scratch slide right after. 'nb' is the side room with the host's class nb (B7). Copied from
# parts/lessons/6-5/gen_scratch.py and adapted. Run by build.py 6 6 --scratch; never part of a repo build.
import os

ORDER = [
    ('pump', ['start', 'one', 'three', 'same']),
    ('hofmann', ['start', 'h10', 'h20', 'h40', 'ratio']),
    ('rxnScenes', ['split/start', 'split/end', 'split/count', 'mols']),
    ('gasBoxes', ['hcl/start', 'hcl/end', 'hcl/ml', 'prop/given', 'prop/o2', 'prop/co2', 'avo/water', 'mol/three', 'mol/cold', 'sum']),
    ('stoichMap', ['mv/given', 'mv/l', 'mv/back', 'n2/result', 'w2o/given', 'w2o/s1', 'w2o/s2', 'w2o/s3', 'pero25/result', 'ty/given', 'ty/s1',
                   'ty/s2', 'ty/s3', 'pct/given', 'pct/result', 'l2g/given', 'l2g/result', 'pero/given', 'pero/result']),
    ('yieldLab', ['mix', 'pour', 'filter', 'weigh', 'bars', 'wet/weigh', 'wet/bars', 'wet/why', 'torn/filter', 'torn/weigh', 'torn/bars']),
]
assert sum(len(s) for _, s in ORDER) == 53   # the brief and the plan say 51; their own lists (4 + 5 + 4 + 10 + 19 + 11) name 53
# the deck's rooms per stage (gen_slides.py)
ROOMS = {
    'pump': {'*': ['hook']},
    'hofmann': {'start': ['launch'], 'h10': ['launch'], 'h20': ['launch'], 'h40': ['launch'], 'ratio': ['launch', 'f3']},
    'rxnScenes': {'*': ['d1']},
    'gasBoxes': {'prop/given': ['e1'], 'prop/o2': ['e1'], 'prop/co2': ['e1'], 'avo/water': ['e1'], 'sum': ['sum'], '*': ['d1']},
    'stoichMap': {'n2/result': ['side'], 'pero25/result': ['side'], 'l2g/given': ['ex'], 'l2g/result': ['ex'], 'pero/given': ['ex'], 'pero/result': ['ex'],
                  'ty/given': ['e1'], 'ty/s1': ['e1'], 'ty/s2': ['e1'], 'ty/s3': ['e1'], 'pct/given': ['e1'], 'pct/result': ['e1'], '*': ['d1']},
    'yieldLab': {'*': ['d1']},
}
def rooms(typ, st):
    R = ROOMS[typ]
    return R.get(st, R.get('*'))
# the Hofmann apparatus's badge (B7) and simulation caption: HTML in its bands (every other animation draws its own on the canvas)
SV = '<svg viewBox="0 0 34 34" aria-hidden="true">%s</svg>'
K = 'fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"'
ICONS = {'demo': SV % f'<circle cx="10" cy="18" r="7" {K}/><circle cx="24" cy="18" r="7" {K}/><path d="M15 16h4M3 15 1 12M31 15l2-3" {K}/>'}
BADGE = {'demo': 'Teacher demonstration: 6 V supply, eye protection, no flames near the hydrogen.'}
HCAP = 'A simulation: the volumes are calculated, at room temperature and pressure.'
def badge(k):
    return f'<div class="srow"><p class="sbadge" data-zoom="none">{ICONS[k]}{BADGE[k]}</p></div>'
def caps(lines):
    return ''.join(f'<p class="simcap lbl" data-zoom="none">{t}</p>' for t in lines)
# the hook's and the launch's band lines are 56 px; the deck's predictions there take two lines, so the bench band has two
TWO = 'a second line, as the deck\'s longest lines take'
LONG = 'and a second caption line under it, as the long captions of the deck take on their slides'

def band(sid, cls, label):
    if cls == 'd1':
        return f'<div class="ptrow rows d1" id="{sid}-d1"><div class="stack"><p class="caprow" data-zoom="none">{label}, {LONG}</p></div></div>'
    if cls == 'e1':
        return f'<div class="ptrow rows e1" id="{sid}-e1"><div class="stack"><p class="caprow" data-zoom="none">{label}</p></div></div>'
    cap = f'<div class="stack"><p class="caprow" data-zoom="none">{label}</p></div>'
    return f'<div class="ptrow rows {cls}" id="{sid}-{cls}">{cap}{caps([HCAP])}{badge("demo")}</div>'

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
                if r == 'hook':
                    parts.append(f'<div class="stack card band" data-zoom="none"><p class="line" data-zoom="none">{label}<br>{TWO}</p></div>')
                    fr.append(f"{{{st}label:'{stage}',t:0.1}}")
                elif r == 'launch':
                    parts.append(f'<div class="card band fband" data-zoom="none"><div class="stack"><p class="line" data-zoom="none">{label}<br>{TWO}</p></div>{caps([HCAP])}{badge("demo")}</div>')
                    fr.append(f"{{{st}label:'{stage}',t:0.1}}")
                elif r == 'ex':
                    parts = [f'<div class="leftcol"><div class="stack">{host}</div></div>', f'<div class="acc"><div class="card" data-zoom="none"><p class="tag">Bench</p><p>{label}</p></div></div>']
                    fr.append(f"{{{st}label:'{stage}',t:0.1}}")
                elif r == 'sum':
                    bodycls = ' s13g'
                    parts.append(f'<div class="acc"><div class="card" data-zoom="none"><p class="tag">Bench</p><p>{label}: the review lines, the thread and the write step stand in this column.</p></div></div>')
                    fr.append(f"{{{st}label:'{stage}',t:0.1}}")
                else:
                    cls = r if r in ('d1', 'e1', 'f3', 'p5', 'p4') else ''
                    shows = []
                    if cls:
                        if cls not in bands: bands.append(cls)
                        shows.append(f'{sid}-{cls}')
                    if r in ('side', 'nb'): shows.append(f'{sid}-side')
                    hides = [f'{sid}-{b}' for b in bands if b != cls] + ([f'{sid}-side'] if f'{sid}-side' not in shows and any(q in ('side', 'nb') for q in R) else [])
                    h = f"hide:{hides!r}," if i and hides else ''
                    c = f"cls:{{'{sid}-sim':'{'nb' if r == 'nb' else ''}'}}," if (r == 'nb' or any(q == 'nb' for q in R[:i])) else ''
                    fr.append(f"{{show:{shows!r},{h}{st}{c}label:'{stage} ({r})',t:0.1}}")
            if tpl == 't-concept wide':
                parts += [band(sid, b, label) for b in bands] + ([side] if any(r in ('side', 'nb') for r in R) else [])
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
