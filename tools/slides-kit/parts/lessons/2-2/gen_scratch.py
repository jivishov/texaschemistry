# Writes scratch.html: the Lesson 2.2 animation bench, one scratch slide per stage of every animation (brief A1's order, 35 stages).
# Each slide holds one host in the template and the rooms the deck gives that stage (gen_slides.py): the hook (slide 2's band); the
# launch (slide 3's band); a wide concept slide's picture over its two-line caption band d1, over its one-line band d0 (the frames whose
# picture is a 600 px drawn atom: slides 7 and 8), over no band (full), beside the 691 px side column (side: slide 6's cards beside
# helium and the collision, slide 12's check beside the meter) or over slide 10's one-row check in its band (ck10); slide 13's summary
# (sum: the atom and its callouts beside the thread card); the t-example picture beside its column (ex: slides 9 and 15). A label names
# the animation and the stage; the stage is set on frame 0; a stage the deck shows in more than one room gets one frame per room (frame 0
# the first), and a room of another template gets its own scratch slide right after.
# Copied from parts/lessons/2-1/gen_scratch.py and adapted. Run by build.py 2 2 --scratch; never part of a repo build.
import os, sys
sys.dont_write_bytecode = True
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from content22 import CHECKS, checkrow, nb_html

ORDER = [
    ('iodinePair', ['start', 'same', 'inside']),
    ('atomScale', ['known', 'c12', 'scale', 'mass', 'sum']),
    ('chadwick', ['helium', 'setup', 'fire', 'fields', 'knock']),
    ('buildAtom', ['c12', 'addp', 'addn', 'f19q', 'f19', 'al27q', 'al27', 'fe56q', 'fe56']),
    ('isoSymbol', ['pair', 'notation']),
    ('ionMeter', ['na', 'na+', 'cl-q', 'cl-', 'proton', 'mg', 'mg2+', 'o', 'o2-', 'al-q', 'al3+']),
]
assert sum(len(s) for _, s in ORDER) == 35
# the deck's rooms per stage (gen_slides.py)
ROOMS = {
    'iodinePair': {'start': ['hook'], 'same': ['hook', 'd1'], '*': ['d1']},
    'atomScale': {'known': ['launch'], 'mass': ['d0', 'full'], 'sum': ['sum'], '*': ['d0']},
    'chadwick': {'helium': ['side', 'd1'], 'knock': ['side', 'd1'], '*': ['d1']},
    'buildAtom': {'c12': ['d0'], 'addp': ['d0'], 'addn': ['d0'], '*': ['ex']},
    'isoSymbol': {'notation': ['d1', 'ck10'], '*': ['d1']},
    'ionMeter': {'cl-q': ['side'], 'cl-': ['side'], 'mg': ['ex'], 'mg2+': ['ex'], 'o': ['ex'], 'o2-': ['ex'], 'al-q': ['ex'], 'al3+': ['ex'], '*': ['d1']},
}
def rooms(typ, st):
    R = ROOMS[typ]
    return R.get(st, R.get('*'))
LONG = 'and a second caption line under it, as the two-line captions of the deck take'
TWO = 'a second line, as the deck\'s two-line frames take'
THREAD = ['Count the protons: they name the element.', 'Neutrons make isotopes. Electrons set the charge.']

def band(sid, cls, label):
    if cls == 'd1':
        return f'<div class="ptrow rows d1" id="{sid}-d1"><div class="stack"><p class="caprow" data-zoom="none">{label}, {LONG}</p></div></div>'
    if cls == 'd0':
        return f'<div class="ptrow rows d0" id="{sid}-d0"><div class="stack"><p class="caprow" data-zoom="none">{label}, a caption of one line</p></div></div>'
    if cls in CHECKS:
        p, c = CHECKS[cls]
        return f'<div class="ptrow ck" id="{sid}-{cls}">' + nb_html(checkrow(f'{sid}{cls}', c['q'], c['opts'], c['ans'], c['right'], c['fb'])) + '</div>'
    raise ValueError(cls)

out = ['<main id="stage">\n<div id="prog"><i></i></div>\n']
n = 0
def tplOf(r):
    return {'hook': 't-hook', 'launch': 't-launch', 'ex': 't-example w67', 'sum': 't-summary s13'}.get(r, 't-concept wide')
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
            side = f'<div class="sidecol col acc" id="{sid}-side"><div class="card" data-zoom="none"><p class="tag">Bench</p><p>{label}: a card or a check stands in this column.</p></div></div>'
            bands = []
            for i, r in enumerate(R):
                st = f"stage:'{sid}-sim:{stage}'," if i == 0 else ''
                if r == 'hook':
                    parts.append(f'<div class="stack card band" data-zoom="none"><p class="line" data-zoom="none">{label}<br>{TWO}</p></div>')
                    fr.append(f"{{{st}label:'{stage}',t:0.1}}")
                elif r == 'launch':
                    parts.append(f'<div class="card band" data-zoom="none"><div class="stack"><p class="line" data-zoom="none">{label}, one line</p></div></div>')
                    fr.append(f"{{{st}label:'{stage}',t:0.1}}")
                elif r == 'ex':
                    parts = [f'<div class="leftcol"><div class="stack">{host}</div></div>', f'<div class="acc col"><div class="card" data-zoom="none"><p class="tag">Bench</p><p>{label}: the I do, we do and you do rows stand in this column.</p></div></div>']
                    fr.append(f"{{{st}label:'{stage}',t:0.1}}")
                elif r == 'sum':
                    parts.append('<div class="card thread" data-zoom="none"><p class="tag">Bench</p>' + ''.join(f'<p>{t}</p>' for t in THREAD) + '</div>')
                    fr.append(f"{{{st}label:'{stage}',t:0.1}}")
                else:
                    shows = []
                    if r != 'full' and r != 'side':
                        if r not in bands: bands.append(r)
                        shows.append(f'{sid}-{r}')
                    if r == 'side': shows.append(f'{sid}-side')
                    hides = [f'{sid}-{b}' for b in bands if b != r] + ([f'{sid}-side'] if r != 'side' and 'side' in R else [])
                    h = f"hide:{hides!r}," if i and hides else ''
                    fr.append(f"{{show:{shows!r},{h}{st}label:'{stage} ({r})',t:0.1}}")
            if tpl == 't-concept wide':
                # every band the slide's frames show, in the order of the rooms
                for r in R:
                    if r not in ('full', 'side') and r not in bands: bands.append(r)
                parts += [band(sid, b, label) for b in bands] + ([side] if 'side' in R else [])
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
