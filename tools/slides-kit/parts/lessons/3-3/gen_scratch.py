# Writes scratch.html: the Lesson 3.3 animation bench (brief 02, P1 items 1 and 2), one scratch slide per stage of the eight animations
# in the brief's order (41 stages), each holding one host in the room the deck gives that stage (gen_slides.py): the hook (comb), the
# launch with its caption band (water li, cs), the 52/48 concept split (share; atom; ions), a wide concept slide over its two-line
# caption band d1 (water's rows, graph, ptable, halo), slide 12's t-summary with the table over its band (ptable ensum), slide 17's
# wide picture over the whole body of a 52/48 slide (ptable two) and slide 18's t-example w58 picture column (share hcl, water bemg).
# The band lines name the animation and the stage, and take two lines as the deck's longest captions do. Copied from
# parts/lessons/3-2/gen_scratch.py and adapted. Run by build.py 3 3 --scratch; never part of a repo build.
import os

ORDER = [
    ('comb', ['far', 'near']),
    ('water', ['li', 'cs', 'g1a', 'g1k', 'g1rc', 'g2a', 'g2b', 'bemg']),
    ('share', ['pair', 'pull', 'values', 'diff', 'hcl']),
    ('graph', ['e17', 'eall', 'ehal', 'eg1']),
    ('ptable', ['encolor', 'icolor', 'rcolor', 'ensum', 'two']),
    ('atom', ['enLF', 'enLF2', 'enCI', 'lose0', 'lose1', 'gain0', 'gain1']),
    ('ions', ['na1', 'mg1', 'mg2', 'sum', 'na2']),
    ('halo', ['before', 'cl', 'br', 'i', 'rank']),
]
assert sum(len(s) for _, s in ORDER) == 41
# the deck's rooms per stage (gen_slides.py)
ROOMS = {
    'comb': {'*': ['hook']},
    'water': {'li': ['launch'], 'cs': ['launch'], 'bemg': ['ex'], '*': ['d1']},
    'share': {'hcl': ['ex'], '*': ['cw']},
    'graph': {'*': ['d1']},
    'ptable': {'ensum': ['sum'], 'two': ['pw'], '*': ['d1']},
    'atom': {'*': ['cw']},
    'ions': {'*': ['cw']},
    'halo': {'*': ['d1']},
}
def rooms(typ, st):
    R = ROOMS[typ]
    return R.get(st, R.get('*'))
TWO = 'a second line, as the deck\'s longest lines take'
LONG = 'and a second caption line under it, as the long captions of the deck take'
def tplOf(r):
    return {'hook': 't-hook', 'launch': 't-launch', 'ex': 't-example w58', 'cw': 't-concept cw', 'pw': 't-concept cw', 'sum': 't-summary tfill tsum'}.get(r, 't-concept wide')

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
            elif r == 'pw':
                parts = [f'<div class="pwide">{host}</div>']
            else:
                parts = [host, f'<div class="ptrow rows d1" id="{sid}-d1"><div class="stack"><p class="caprow" data-zoom="none">{label}, {LONG}</p></div></div>']
                fr = f"{{show:['{sid}-d1'],stage:'{sid}-sim:{stage}',label:'{stage}',t:0.1}}"
            body = '\n    '.join(parts)
            out.append(f'''<section class="slide {tplOf(r)}" id="{sid}" data-title="Bench: {label}" data-sec="Step 02 bench" data-ref="{typ}">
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
