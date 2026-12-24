# Writes scratch.html: the Lesson 2.1 animation bench, one scratch slide per stage of every animation (brief A1's order, 47 stages).
# Each slide holds one host in the template and the rooms the deck gives that stage (gen_slides.py): the hook (slide 2's band); the
# launch (slide 3's band); a wide concept slide's picture over its two-line caption band d1, over no band (full: slide 7's ratio steps),
# beside the 691 px side column (side: slide 8's postulates card; slide 12's r6 check and its answer beside the lab and its vote beside
# Thomson's prediction; slide 18's r12 check and its answer beside the cloud at thousand, fix 01a), over a one-row check in its band
# (ck7, ck9, ck16: slides 7, 9 and 16) or over slide 16's rule card B with the orbit caption (rb); slide 14's summary (sum: the three lines and the thread under the models);
# slide 20's t-example column (ex). A label names the animation and the stage; the stage is set on frame 0; a stage the deck shows in more
# than one room gets one frame per room (frame 0 the first), and a room of another template gets its own scratch slide right after.
# Copied from parts/lessons/6-6/gen_scratch.py and adapted. Run by build.py 2 1 --scratch; never part of a repo build.
import os, sys
sys.dont_write_bytecode = True
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from content21 import CHECKS, checkrow, rulecard_b, nb_html

ORDER = [
    ('sealedBox', ['start', 'p3', 'fit3', 'p5', 'fit5']),
    ('atomRow', ['bumps', 'hair']),
    ('daltonPair', ['c/one', 'c/two', 'c/ratio', 'n/given', 'n/ratio', 's/given']),
    ('atomModels', ['co', 'dalton', 'thomson/sphere', 'thomson/full', 'row3', 'row5', 'row5/ev', 'court/1', 'court/2', 'court/3']),
    ('cathodeTube', ['off', 'on', 'plates', 'balance', 'swap']),
    ('goldFoil', ['lab', 'thomson', 'real100', 'real20k', 'atoms/thomson', 'atoms/real']),
    ('bohrLadder', ['lamp', 'lines', 'ladder', 'drop32', 'drop62', 'all']),
    ('uncertainty', ['start', 'pin']),
    ('cloud', ['start', 'one', 'hundred', 'thousand', 'orbit']),
]
assert sum(len(s) for _, s in ORDER) == 47
# the deck's rooms per stage (gen_slides.py)
ROOMS = {
    'sealedBox': {'*': ['hook']},
    'atomRow': {'*': ['launch']},
    'daltonPair': {'c/ratio': ['full'], 'n/ratio': ['full'], 's/given': ['ck7'], '*': ['d1']},
    'atomModels': {'dalton': ['side'], 'row3': ['sum'], 'court/1': ['ex'], 'court/2': ['ex'], 'court/3': ['ex'], '*': ['d1']},
    'cathodeTube': {'plates': ['d1', 'ck9'], '*': ['d1']},
    'goldFoil': {'lab': ['d1', 'side'], 'thomson': ['d1', 'side'], '*': ['d1']},
    'bohrLadder': {'ladder': ['rb', 'd1'], 'drop32': ['d1', 'ck16'], 'drop62': ['ck16'], '*': ['d1']},
    'uncertainty': {'*': ['d1']},
    'cloud': {'thousand': ['d1', 'side'], '*': ['d1']},
}
def rooms(typ, st):
    R = ROOMS[typ]
    return R.get(st, R.get('*'))
LONG = 'and a second caption line under it, as the two-line captions of the deck take'
TWO = 'a second line, as the deck\'s two-line frames take'
S14 = ['Dalton, 1808: mass data showed atoms.', 'Thomson, 1904: cathode rays showed electrons.', 'Rutherford, 1911: gold foil showed a nucleus.']

def band(sid, cls, label):
    if cls == 'd1':
        return f'<div class="ptrow rows d1" id="{sid}-d1"><div class="stack"><p class="caprow" data-zoom="none">{label}, {LONG}</p></div></div>'
    if cls in CHECKS:
        p, c = CHECKS[cls]
        return f'<div class="ptrow ck" id="{sid}-{cls}">' + nb_html(checkrow(f'{sid}{cls}', c['q'], c['opts'], c['ans'], c['right'], c['fb'])) + '</div>'
    if cls == 'rb':
        return f'<div class="ptrow rb" id="{sid}-rb">' + nb_html(rulecard_b(sid)) + '</div>'
    raise ValueError(cls)

out = ['<main id="stage">\n<div id="prog"><i></i></div>\n']
n = 0
def tplOf(r):
    return {'hook': 't-hook', 'launch': 't-launch', 'ex': 't-example w58', 'sum': 't-summary s14g'}.get(r, 't-concept wide')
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
                    parts = [f'<div class="leftcol"><div class="stack">{host}</div></div>', f'<div class="acc col"><div class="card" data-zoom="none"><p class="tag">Bench</p><p>{label}: the court rows stand in this column.</p></div></div>']
                    fr.append(f"{{{st}label:'{stage}',t:0.1}}")
                elif r == 'sum':
                    parts += ['<div class="s14l" data-zoom="none">' + ''.join(f'<p>{t}</p>' for t in S14) + '</div>', '<p class="line" data-zoom="none">A model must fit all the evidence.</p>']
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
