# Writes scratch.html: the Lesson 5.3 animation bench, one scratch slide per stage of every animation (plan section 4, in its order;
# brief 01 adds sizeLine ask12/x). Each slide holds one host in the template the deck uses for that stage, a label naming the
# animation and the stage, and sets the stage on frame 0. Run by build.py 5 3 --scratch; never part of a repo build.
import os

CAP = 'Atom colors show the element, not the charge.'
CONV = ['map', 'C/given', 'C/f1', 'C/mol', 'C/f2', 'C/result', 'C/wrongM', 'C/wrongNA', 'C/combined', 'NH3/given', 'NH3/result', 'suc/given', 'suc/result',
        'H2Ob/given', 'H2Ob/f1', 'H2Ob/mol', 'H2Ob/f2', 'H2Ob/result', 'Al/given', 'Al/result', 'one/ask', 'one/H2O', 'one/Cu']
# (animation, template, stages, extra host attributes); templates: hook, cw (52/48), c58 (58/42), cwcap (with the caption under the host),
# wide (the band of 236 px kept for the row below), ex52 (t-example with the 52/48 columns of slide 18)
SIMS = [
    ('nickelChain', 'hook', ['bag', 'roll', 'rolls', 'nickels', 'middle'], ''),
    ('convMap', 'cw', CONV, ''),
    ('convMap', 'ex52', ['CO2/given', 'CO2/mol', 'CO2/molec', 'CO2/O', 'CO2/check', 'Alf/given', 'Alf/f1', 'Alf/f2', 'Alf/result'], ''),
    ('diamondStone', 'wide', ['scale', 'count', 'crystal', 'four', 'cell', 'across'], 'data-band="236"'),
    ('calcKeys', 'cw', ['notation', 'small', 'key', 'type', 'neg', 'diamond', 'read', 'ask10', 'tenEE', 'paren', 'fix'], ''),
    ('sizeLine', 'c58', ['line', 'right', 'divided', 'ask12', 'ask12/x', 'zones', 'clip/ask', 'clip', 'careful', 'timesM', 'moles46'], ''),
    ('atomCount', 'cwcap', ['H2O/formula', 'H2O/molecules', 'H2O/H', 'H2O/all', 'CH4/H', 'NaCl/units', 'NaCl/ions', 'glu/formula', 'glu/C'], ''),
]
TPL = {'hook': 't-hook', 'cw': 't-concept cw', 'c58': 't-concept', 'cwcap': 't-concept cw', 'wide': 't-concept wide', 'ex52': 't-example w52'}

out = ['<main id="stage">\n<div id="prog"><i></i></div>\n']
n = 0
for typ, tpl, stages, extra in SIMS:
    for stage in stages:
        n += 1
        sid = 'x%02d' % n
        label = f'{typ} · {stage}'
        host = f'<div class="sim" id="{sid}-sim" data-sim="{typ}" {extra} aria-label="{typ} at the stage {stage}"></div>'
        lab = f'<p class="tag">Bench</p><p id="{sid}-lab">{label}</p>'
        if tpl == 'hook':
            body = f'{host}\n    <div class="stack card band" data-zoom="none"><p class="line" data-zoom="none" id="{sid}-lab">{label}</p></div>'
        elif tpl in ('cw', 'c58'):
            body = f'{host}\n    <div class="col acc"><div class="card" data-zoom="none">{lab}</div></div>'
        elif tpl == 'cwcap':
            body = (f'<div class="leftcol">{host}<p class="simcap" data-zoom="caption">{CAP}</p></div>\n'
                    f'    <div class="col acc"><div class="card" data-zoom="none">{lab}</div></div>')
        elif tpl == 'wide':
            body = (f'{host}\n    <div class="ptrow tall"><div class="stack"><p class="caprow" data-zoom="none" id="{sid}-lab">{label}</p></div></div>')
        else:
            body = f'{host}\n    <div class="acc"><div class="card" data-zoom="none">{lab}</div></div>'
        out.append(f'''<section class="slide {TPL[tpl]}" id="{sid}" data-title="Bench: {label}" data-sec="Step 01 bench" data-ref="{typ}">
  <h2>{typ}: {stage}</h2>
  <div class="body">
    {body}
  </div>
  <script>Deck.frames('{sid}',[{{stage:'{sid}-sim:{stage}',label:'{stage}',t:0.1}}]);</script>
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
print('scratch slides', n, 'animations', len({s[0] for s in SIMS}))
