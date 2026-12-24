# Writes scratch.html: the Lesson 3.1 animation bench (brief 01, A3), one scratch slide per stage of the eight animations in brief A1's
# order (39 stages). Each slide holds one host in the template and the rooms the deck gives that stage (gen_slides.py): the hook (slot);
# the launch with its caption band (spoon); a wide concept slide over its two-line caption band d1 (triad, deal, mendeleev, moseley,
# ptable, massGraph); slide 19's t-example w58 picture column ('ex': massGraph ark and coni). A stage the deck shows in more than one
# template gets a second scratch slide right after the first. The band lines name the animation and the stage, and take two lines as
# the deck's longest captions do. Copied from parts/lessons/6-6/gen_scratch.py and adapted. Run by build.py 3 1 --scratch; never part
# of a repo build.
import os

ORDER = [
    ('slot', ['start', 'rows', 'found']),
    ('spoon', ['start', 'melt', 'story', 'match']),
    ('triad', ['cl', 'mid', 'br']),
    ('deal', ['six', 'seven', 'noble8', 'byz8']),
    ('mendeleev', ['table', 'oxides', 'tei', 'gaps', 'cross', 'avg', 'pred', 'found']),
    ('moseley', ['cnmass', 'cnz', 'allz', 'gaps']),
    ('ptable', ['plain', 'period', 'group', 'blocks', 'regions', 'metalloids', 'hydrogen']),
    ('massGraph', ['all', 'slope', 'steps', 'ark', 'pn', 'coni']),
]
assert sum(len(s) for _, s in ORDER) == 39
# the deck's rooms per stage (gen_slides.py)
ROOMS = {
    'slot': {'*': ['hook']},
    'spoon': {'*': ['launch']},
    'massGraph': {'ark': ['d1', 'ex'], 'coni': ['ex'], '*': ['d1']},
}
def rooms(typ, st):
    R = ROOMS.get(typ, {'*': ['d1']})
    return R.get(st, R.get('*'))
TWO = 'a second line, as the deck\'s longest lines take'
LONG = 'and a second caption line under it, as the long captions of the deck take'
def tplOf(r):
    return {'hook': 't-hook', 'launch': 't-launch', 'ex': 't-example w58'}.get(r, 't-concept wide')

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
