# Writes scratch.html: the Lesson 6.5 animation bench, one scratch slide per stage of every animation (brief A1's order; 57 stages).
# Each slide holds one host in the template and the rooms the deck gives that stage (the hook; the launch with the flasks' band; a wide
# concept slide over its two-line caption band d1 or its one-line band e1, the flasks' band f3 (not fb: the runtime clears every .fb, the check feedback), the particle bands p5 and p4, or beside the side column alone;
# t-example w58; slide 13's summary grid), a label naming the animation and the stage, and sets the stage on frame 0; a stage the deck
# shows in more than one room gets one frame per room (frame 0 the first), and a room of another template gets its own scratch slide
# right after. 'nb' is the side room with the host's class nb (a check and its answer whose subject showed its badge earlier on the
# slide: B7). Copied from parts/lessons/6-4/gen_scratch.py and adapted. Run by build.py 6 5 --scratch; never part of a repo build.
import os

ORDER = [
    ('sandwich', ['start', 'one', 'five', 'all']),
    ('flasks', ['start', 'b2', 'b4', 'b6', 'left', 'vol']),
    ('batches', ['f4/start', 'f4/b1', 'f4/b6', 'f4/tally', 'r3/start', 'r3/end', 's7/ask', 's7/end']),
    ('limitBars', ['fl2/given', 'fl2/mol', 'fl2/div', 'fl2/check', 'fc/given', 'fc/mol', 'fc/div', 'trap/ask', 'trap/div', 'fl4/given', 'fl4/mol',
                   'fl4/div', 'eq/ask', 'eq/div', 'burn/ask', 'burn/div', 'sum']),
    ('stoichMap', ['h2/given', 'h2/s1', 'h2/s2', 'h2/s3', 'h2/wrong', 'wat/given', 'wat/s1', 'wat/s2', 'wat/s3', 'co2/result', 'ex/given', 'ex/react',
                   'ex/left', 'ex/grams', 'ch4/result', 'vol/f4', 'vol/f1', 'vol/f2', 'mgo/given', 'mgo/result', 'meth/given', 'meth/result']),
]
assert sum(len(s) for _, s in ORDER) == 57
# the deck's rooms per stage (gen_slides.py)
def rooms(typ, st):
    if typ == 'sandwich':
        return ['hook']
    if typ == 'flasks':
        return {'start': ['launch'], 'b2': ['launch'], 'b4': ['launch'], 'b6': ['launch', 'f3'], 'left': ['f3'], 'vol': ['f3']}[st]
    if typ == 'batches':
        return ['p5'] if st.startswith('f4/') else ['p4']
    if typ == 'limitBars':
        if st.startswith(('trap/', 'eq/')):
            return ['nb']
        if st.startswith('burn/'):
            return ['side']
        return ['sum'] if st == 'sum' else ['e1']
    if st in ('co2/result', 'ch4/result'):
        return ['side']
    if st == 'vol/f2':
        return ['nb']
    if st.startswith(('mgo/', 'meth/')):
        return ['ex']
    return ['e1'] if st.startswith(('h2/', 'ex/', 'vol/')) else ['d1']
# the status badges (B7), each with its icon: goggles (magnesium and acid), a flame (a fuel), a sun (burning magnesium), a gauge (a
# simulation)
SV = '<svg viewBox="0 0 34 34" aria-hidden="true">%s</svg>'
K = 'fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"'
ICONS = {
    'mg': SV % f'<circle cx="10" cy="18" r="7" {K}/><circle cx="24" cy="18" r="7" {K}/><path d="M15 16h4M3 15 1 12M31 15l2-3" {K}/>',
    'fuel': SV % f'<path d="M17 3c2 6 9 9 9 17a9 9 0 0 1-18 0c0-5 3-7 4-11 1 3 3 4 4 5 1-4 0-7 1-11Z" {K}/>',
    'bright': SV % f'<circle cx="17" cy="17" r="6" {K}/><path d="M17 2v5M17 27v5M2 17h5M27 17h5M6 6l3 3M25 25l3 3M28 6l-3 3M9 25l-3 3" {K}/>',
    'sim': SV % f'<path d="M3 24a14 14 0 0 1 28 0" {K}/><path d="M17 24l7-9" {K}/>'}
BADGE = {'mg': 'Teacher demonstration: eye protection on, no flames near the hydrogen.', 'fuel': 'Fuels burn only in a lab burner or a teacher demonstration.',
         'bright': 'Teacher demonstration only: do not stare at the light.', 'sim': 'Simulation only.'}
MODEL = 'A model: real reactions involve vastly more particles. The motion is schematic.'
ROUND = 'Each particle stands for 0.0100 mol. So 0.0601 mol is drawn as 0.0600 mol.'
REAL = 'In a real flask, particles are not lined up and do not react one batch at a time.'
FLASKCAP = 'A simulation: balloon sizes are calculated for 25 °C and 1 atm.'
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
    rows = {'f3': caps([FLASKCAP]), 'p5': caps([MODEL, ROUND, REAL]), 'p4': caps([MODEL, REAL])}[cls] + badge('mg')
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
                if r == 'hook':
                    parts.append(f'<div class="stack card band" data-zoom="none"><p class="line" data-zoom="none">{label}<br>{TWO}</p></div>')
                    fr.append(f"{{{st}label:'{stage}',t:0.1}}")
                elif r == 'launch':
                    parts.append(f'<div class="card band fband" data-zoom="none"><div class="stack"><p class="line" data-zoom="none">{label}<br>{TWO}</p></div>{caps([FLASKCAP])}{badge("mg")}</div>')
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
