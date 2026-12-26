# Writes scratch.html: the Lesson 3.2 animation bench (brief 01, P1 items 1 and 2), one scratch slide per stage of the six animations in
# the brief's order (42 stages), each holding one host in the room the deck gives that stage (gen_slides.py): the hook (pom), the launch
# with its caption band (trio), the 52/48 concept split (bond; atom na, nuc, lvl, shield, ie0, ie1), a wide concept slide over its
# two-line caption band d1 (graph, ptable, the atom's rows and comparisons), slide 12's t-summary with the table over its band (ptable
# rsum) and slide 18's t-example w58 picture column (graph iark; atom p3cmp a second time). The band lines name the animation and the
# stage, and take two lines as the deck's longest captions do. Copied from parts/lessons/3-1/gen_scratch.py and adapted. Run by
# build.py 3 2 --scratch; never part of a repo build.
import os

ORDER = [
    ('pom', ['one', 'two', 'half']),
    ('trio', ['li', 'f', 'k']),
    ('bond', ['cloud', 'pair', 'half']),
    ('graph', ['r23', 'rall', 'rteeth', 'racross', 'rjump', 'iall', 'ipeaks', 'iacross', 'idown', 'idips', 'iark']),
    ('ptable', ['plain', 'rcolor', 'rcorner', 'rsum', 'rank', 'icolor', 'ihal', 'ibr', 'mgli']),
    ('atom', ['na', 'nuc', 'lvl', 'shield', 'p3', 'p3cmp', 'g1', 'g1rb', 'g1cmp', 'ie0', 'ie1', 'cmpA', 'cmpD']),
]
assert sum(len(s) for _, s in ORDER) == 42
# the deck's rooms per stage (gen_slides.py)
ROOMS = {
    'pom': {'*': ['hook']},
    'trio': {'*': ['launch']},
    'bond': {'*': ['cw']},
    'graph': {'iark': ['ex'], '*': ['d1']},
    'ptable': {'rsum': ['sum'], '*': ['d1']},
    'atom': {'na': ['cw'], 'nuc': ['cw'], 'lvl': ['cw'], 'shield': ['cw'], 'ie0': ['cw'], 'ie1': ['cw'], 'p3cmp': ['d1', 'ex'], '*': ['d1']},
}
def rooms(typ, st):
    R = ROOMS[typ]
    return R.get(st, R.get('*'))
TWO = 'a second line, as the deck\'s longest lines take'
LONG = 'and a second caption line under it, as the long captions of the deck take'
def tplOf(r):
    return {'hook': 't-hook', 'launch': 't-launch', 'ex': 't-example w58', 'cw': 't-concept cw', 'sum': 't-summary tfill tsum'}.get(r, 't-concept wide')

out = ['<main id="stage">\n<div id="prog"><i></i></div>\n']
n = 0
for typ, stages in ORDER:
    for stage in stages:
        for gi, r in enumerate(rooms(typ, stage)):
            n += 1
            sid = 'x%02d' % n
            label = f'{typ} · {stage}' + (f' ({r})' if gi else '')
            host = f'<div class="sim" id="{sid}-sim" data-sim="{typ}" aria-label="{typ} at the stage {stage}"></div>'
            fr = f"{{stage:'{sid}-sim:{stage}',label:'{stage}',t:0.1}}"
            if r == 'hook':
                parts = [host, f'<div class="stack card band" data-zoom="none"><p class="line" data-zoom="none">{label}<br>{TWO}</p></div>']
            elif r == 'launch':
                parts = [host, f'<div class="card band fband" data-zoom="none"><div class="stack"><p class="line" data-zoom="none">{label}<br>{TWO}</p></div></div>']
            elif r == 'ex':
                parts = [f'<div class="leftcol"><div class="stack">{host}</div></div>', f'<div class="acc"><div class="card" data-zoom="none"><p class="tag">Bench</p><p>{label}</p></div></div>']
            elif r == 'cw':
                parts = [host, f'<div class="col acc"><div class="card" data-zoom="none"><p class="tag">Bench</p><p>{label}, {TWO}</p></div></div>']
            else:
                parts = [host, f'<div class="ptrow rows d1" id="{sid}-d1"><div class="stack"><p class="caprow" data-zoom="none">{label}, {LONG}</p></div></div>']
                fr = f"{{show:['{sid}-d1'],stage:'{sid}-sim:{stage}',label:'{stage}',t:0.1}}"
            body = '\n    '.join(parts)
            out.append(f'''<section class="slide {tplOf(r)}" id="{sid}" data-title="Bench: {label}" data-sec="Step 01 bench" data-ref="{typ}">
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
