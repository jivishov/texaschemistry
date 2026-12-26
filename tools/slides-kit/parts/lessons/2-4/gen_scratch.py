# Writes scratch.html: the Lesson 2.4 animation bench, one scratch slide per stage of every animation (brief A1's order, 45 stages).
# Each slide holds one host in the template and the rooms the deck gives that stage (plan section 5): the hook (slide 2's two-line
# band); the launch (slide 3's band, two lines); a wide concept slide's picture over its two-line caption band d1 (slides 7, 9, 11, 14, 15
# and 18) or its three-line band d3 (slides 6 and 16, P2), or beside the 691 px side column (side: the check, its answer or the card beside the picture on slides 7, 9, 11, 14, 15,
# 16 and 18); slide 12's summary (sum: the spectrum and its trend rows beside the thread card); the t-example picture beside its column
# (ex: slides 8, 10 and 17, the picture 55%). A label names the animation and the stage; the stage is set on frame 0; a stage the deck
# shows in more than one room gets one frame per room (frame 0 the first), and a room of another template gets its own scratch slide
# right after.
# Copied from parts/lessons/2-3/gen_scratch.py and adapted. Run by build.py 2 4 --scratch; never part of a repo build.
import os, sys
sys.dont_write_bytecode = True

ORDER = [
    ('stove', ['start', 'spill']),
    ('fireworks', ['sky', 'metals']),
    ('emSpectrum', ['visible', 'regions', 'h656', 'na589', 'mw', 'trends']),
    ('waves', ['two', 'pass']),
    ('photons', ['packets', 'bars', 'pair', 'e-red', 'e-violet', 'uv-q', 'uv', 'lamps', 'fade', 'each']),
    ('flame', ['burner', 'li', 'na', 'ba']),
    ('scope', ['cont', 'emis', 'ask', 'abs', 'same']),
    ('levels', ['ladder', 'up', 'drop32', 'ask42', 'drop42', 'e32', 'e42', 'ask52', 'all']),
    ('prints', ['library', 'mystery', 'match', 'lamp', 'sun']),
]
assert sum(len(s) for _, s in ORDER) == 45
# the deck's rooms per stage (plan section 5)
ROOMS = {
    'stove': {'*': ['hook']},
    'fireworks': {'*': ['launch']},
    'emSpectrum': {'visible': ['d3'], 'regions': ['d3'], 'trends': ['sum'], '*': ['ex']},
    'waves': {'two': ['d1', 'side'], 'pass': ['side']},
    'photons': {'packets': ['d1', 'side'], 'bars': ['side'], 'lamps': ['d1'], 'fade': ['d1', 'side'], 'each': ['side'], '*': ['ex']},
    'flame': {'na': ['d1', 'side'], 'ba': ['side'], '*': ['d1']},
    'scope': {'cont': ['d1'], 'emis': ['d1'], '*': ['side']},
    'levels': {'ladder': ['d3'], 'up': ['d3'], 'drop32': ['d3'], 'ask42': ['side'], 'drop42': ['side'], '*': ['ex']},
    'prints': {'library': ['d1'], 'sun': ['side', 'd1'], '*': ['side']},
}
def rooms(typ, st):
    R = ROOMS[typ]
    return R.get(st, R.get('*'))
LONG = 'and a second caption line under it, as the two-line captions of the deck take'
TWO = 'a second line, as the deck\'s two-line frames take'
THREAD = ['One wavelength, one frequency, one photon energy.', 'Shorter wavelength, higher frequency, more energy per photon.']
BANDS = ('d1', 'd3')
SIDES = ('side',)

def band(sid, cls, label):
    # d1: two 44 px lines (slides 7, 9, 11, 14, 15, 18); d3: three (slide 6, whose answer and three chips sit in its band, and slide
    # 16, whose prediction takes three lines)
    if cls == 'd1':
        return f'<div class="ptrow rows d1" id="{sid}-d1"><div class="stack"><p class="caprow" data-zoom="none">{label}, {LONG}</p></div></div>'
    if cls == 'd3':
        return f'<div class="ptrow rows d3" id="{sid}-d3"><div class="stack"><p class="caprow" data-zoom="none">{label}, a caption line<br>{TWO}<br>and a third line, as slide 16\'s prediction takes</p></div></div>'
    raise ValueError(cls)

out = ['<main id="stage">\n<div id="prog"><i></i></div>\n']
n = 0
def tplOf(r):
    return {'hook': 't-hook', 'launch': 't-launch', 'ex': 't-example w55', 'sum': 't-summary s12'}.get(r, 't-concept wide')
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
            tpl, parts, fr = tplOf(R[0]), [host], []
            sides = []
            bands = []
            for i, r in enumerate(R):
                st = f"stage:'{sid}-sim:{stage}'," if i == 0 else ''
                if r == 'hook':
                    parts.append(f'<div class="stack card band" data-zoom="none"><p class="line" data-zoom="none">{label}<br>{TWO}</p></div>')
                    fr.append(f"{{{st}label:'{stage}',t:0.1}}")
                elif r == 'launch':
                    parts.append(f'<div class="card band" data-zoom="none"><div class="stack"><p class="line" data-zoom="none">{label}<br>{TWO}</p></div></div>')
                    fr.append(f"{{{st}label:'{stage}',t:0.1}}")
                elif r == 'ex':
                    parts = [f'<div class="leftcol"><div class="stack">{host}</div></div>', f'<div class="acc col"><div class="card" data-zoom="none"><p class="tag">Bench</p><p>{label}: the I do, we do and you do rows stand in this column.</p></div></div>']
                    fr.append(f"{{{st}label:'{stage}',t:0.1}}")
                elif r == 'sum':
                    parts.append('<div class="card thread" data-zoom="none"><p class="tag">Bench</p>' + ''.join(f'<p>{t}</p>' for t in THREAD) + '</div>')
                    fr.append(f"{{{st}label:'{stage}',t:0.1}}")
                else:
                    shows = []
                    if r in BANDS:
                        if r not in bands: bands.append(r)
                        shows.append(f'{sid}-{r}')
                    if r in SIDES:
                        if r not in sides: sides.append(r)
                        shows.append(f'{sid}-{r}')
                    hides = [f'{sid}-{b}' for b in bands + sides if b != r]
                    h = f"hide:{hides!r}," if i and hides else ''
                    fr.append(f"{{show:{shows!r},{h}{st}label:'{stage} ({r})',t:0.1}}")
            if tpl == 't-concept wide':
                for r in R:
                    if r in BANDS and r not in bands: bands.append(r)
                    if r in SIDES and r not in sides: sides.append(r)
                parts += [band(sid, b, label) for b in bands]
                parts += [f'<div class="sidecol col acc" id="{sid}-{s}"><div class="card" data-zoom="none"><p class="tag">Bench</p><p>{label}: a card or a check stands in this column.</p></div></div>' for s in sides]
            body = '\n    '.join(parts)
            out.append(f'''<section class="slide {tpl}" id="{sid}" data-title="Bench: {label}" data-sec="Step 01 bench" data-ref="{typ}">
  <h2>{typ}: {stage}</h2>
  <div class="body">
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
open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'scratch.html'), 'w', encoding='utf-8').write('\n'.join(out))
print('scratch slides', n, 'animations', len(ORDER))
