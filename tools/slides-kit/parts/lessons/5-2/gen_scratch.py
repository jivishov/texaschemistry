# Writes scratch.html: the Lesson 5.2 animation bench, one scratch slide per stage of every animation (plan section 4, in its order).
# Each slide holds one host in the template the deck uses for that stage (the same host size as in the deck), a label naming the
# animation and the stage, and sets the stage on frame 0. Run by build.py 5 2 --scratch; never part of a repo build.
import os

CAP = 'Atom colors show the element, not the charge'
# (animation, template, stages, extra host attributes); templates: hook, cw, cwcap (the caption under the host), wide, example
MB = 'molarBuilder'
SIMS = [
    ('dozenScale', 'hook', ['pans', 'grapes', 'oranges', 'one'], ''),
    ('tableCell', 'cw', ['cell', 'labels', 'mole', 'wrong', 'isotopes', 'metals'], ''),
    (MB, 'cw', ['O2/atom', 'O2/molecule', 'O2/seven', 'O2/name'], ''),
    (MB, 'cw', ['H2O/formula', 'H2O/count', 'H2O/mult', 'H2O/add', 'H2O/wrong'], ''),
    (MB, 'cw', ['glu/formula', 'glu/count', 'glu/mult', 'glu/add'], ''),
    (MB, 'cw', ['CO2/formula', 'CO2/add'], ''),
    (MB, 'cwcap', ['NH4SO4/formula', 'NH4SO4/group', 'NH4SO4/count', 'NH4SO4/add', 'NH4SO4/wrong'], ''),
    (MB, 'cwcap', ['CaOH2/formula', 'CaOH2/add'], ''),
    ('naclUnit', 'cwcap', ['crystal', 'pair', 'six', 'atoms', 'hop', 'mass'], ''),
    ('moleBench', 'wide', ['bench', 'count', 'mass', 'size', 'sugar'], 'data-band="236"'),
    ('atomToMole', 'cw', ['one', 'u', 'gram', 'avogadro', 'dozen', 'mole', 'grams', 'match'], ''),
    ('massMap', 'cw', ['map', 'H2O/factors', 'H2O/given', 'H2O/setup', 'H2O/cancel', 'H2O/result'], ''),
    ('massMap', 'cw', ['NaClm/given', 'NaClm/setup', 'NaClm/cancel', 'NaClm/result'], ''),
    ('massMap', 'example', ['CO2g/given', 'CO2g/setup', 'CO2g/cancel', 'CO2g/result', 'glu/given', 'glu/setup', 'glu/cancel', 'glu/result'], ''),
    ('massMap', 'cw', ['CaCO3/given', 'CaCO3/result', 'H2Om/given', 'H2Om/result', 'O2m/setup', 'O2m/result', 'one'], ''),
]
TPL = {'hook': 't-hook', 'cw': 't-concept cw', 'cwcap': 't-concept cw', 'wide': 't-concept wide', 'example': 't-example x52'}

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
        elif tpl == 'cw':
            body = f'{host}\n    <div class="col acc"><div class="card" data-zoom="none">{lab}</div></div>'
        elif tpl == 'cwcap':
            body = (f'<div class="leftcol">{host}<p class="simcap" data-zoom="caption">{CAP}</p></div>\n'
                    f'    <div class="col acc"><div class="card" data-zoom="none">{lab}</div></div>')
        elif tpl == 'wide':
            body = (f'{host}\n    <div class="ptrow"><div class="stack"><p class="caprow" data-zoom="none" id="{sid}-lab">{label}</p></div></div>')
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
