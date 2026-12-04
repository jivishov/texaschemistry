# Writes scratch.html: the Lesson 5.5 animation bench, one scratch slide per stage of every animation (plan section 4, in its order;
# 72 stages). Each slide holds one host in the template and size the deck uses for that stage, a label naming the animation and the
# stage, and sets the stage on frame 0. On the wide slides (6 and 8) a stage the deck shows both under the one-line band and beside the
# side column (C6H12O6/result, CH2O/six) gets a second frame in the side column.
# Run by build.py 5 5 --scratch; never part of a repo build.
import os

CAP = 'Atom colors show the element, not the charge.'
# (animation, template, stages); templates: hook, cw, cwcap (caption under the host), excap (t-example w58, caption under the host),
# band (t-concept wide with the one-line band), side (t-concept wide with the side column), both (band, then side on frame 1)
SIMS = [
    ('beadBags', 'hook', ['bags', 'pour', 'ratio', 'share', 'weigh']),
    ('reduceFormula', 'band', ['C6H12O6/model', 'C6H12O6/tiles', 'C6H12O6/factor', 'C6H12O6/divide']),
    ('reduceFormula', 'both', ['C6H12O6/result']),
    ('reduceFormula', 'cw', ['C6H12O6/half']),
    ('reduceFormula', 'side', ['H2O2/tiles', 'H2O2/result']),
    ('reduceFormula', 'cw', ['C6H14/tiles', 'C6H14/six', 'C6H14/result', 'C4H10/tiles', 'C4H10/result']),
    ('molFamily', 'band', ['CH2O/one', 'CH2O/two']),
    ('molFamily', 'both', ['CH2O/six']),
    ('molFamily', 'band', ['NO2']),
    ('molFamily', 'side', ['pairs', 'CH']),
    ('molFamily', 'cwcap', ['simplest', 'NaCl/cell', 'NaCl']),
    ('multipleK', 'cw', ['acetic/given', 'acetic/fit', 'acetic/divide', 'acetic/multiply', 'acetic/check', 'glucose/given', 'glucose/result',
                         'benzene/given', 'benzene/result', 'glycol/result', 'styrene/given', 'styrene/result', 'CH/two', 'half/given', 'half']),
    ('pctToFormula', 'cw', ['C2H4/pct', 'C2H4/grams', 'C2H4/moles', 'C2H4/ratio', 'C2H4/formula', 'C2H4/k', 'NO2/pct', 'NO2/result']),
    ('pctToFormula', 'cwcap', ['CO2/pct', 'CO2/wrong', 'CO2/moles', 'CO2/ratio', 'CH2/moles', 'CH2/result', 'Fe2O3/moles', 'Fe2O3/ratio',
                               'Fe2O3/round', 'Fe2O3/times', 'third/ratio', 'third/times']),
    ('pctToFormula', 'excap', ['C6H12O6/pct', 'C6H12O6/formula', 'C6H12O6/k', 'Fe3O4/pct', 'Fe3O4/ratio', 'Fe3O4/times']),
    ('pctToFormula', 'cwcap', ['MgO/grams', 'MgO/oxygen', 'MgO/result']),
    ('pctToFormula', 'excap', ['run/answer']),
]
TPL = {'hook': 't-hook', 'cw': 't-concept cw', 'cwcap': 't-concept cw', 'excap': 't-example w58', 'band': 't-concept wide', 'side': 't-concept wide',
       'both': 't-concept wide'}
# the deck's order is section 4's: beadBags, reduceFormula, molFamily, multipleK, pctToFormula, each in its stage order
ORDER = {'beadBags': ['bags', 'pour', 'ratio', 'share', 'weigh'],
         'reduceFormula': ['C6H12O6/model', 'C6H12O6/tiles', 'C6H12O6/factor', 'C6H12O6/divide', 'C6H12O6/result', 'C6H12O6/half', 'H2O2/tiles',
                           'H2O2/result', 'C6H14/tiles', 'C6H14/six', 'C6H14/result', 'C4H10/tiles', 'C4H10/result'],
         'molFamily': ['CH2O/one', 'CH2O/two', 'CH2O/six', 'NO2', 'pairs', 'CH', 'simplest', 'NaCl/cell', 'NaCl'],
         'multipleK': SIMS[11][2],
         'pctToFormula': ['C2H4/pct', 'C2H4/grams', 'C2H4/moles', 'C2H4/ratio', 'C2H4/formula', 'C2H4/k', 'NO2/pct', 'NO2/result', 'CO2/pct', 'CO2/wrong',
                          'CO2/moles', 'CO2/ratio', 'CH2/moles', 'CH2/result', 'Fe2O3/moles', 'Fe2O3/ratio', 'Fe2O3/round', 'Fe2O3/times', 'third/ratio',
                          'third/times', 'C6H12O6/pct', 'C6H12O6/formula', 'C6H12O6/k', 'Fe3O4/pct', 'Fe3O4/ratio', 'Fe3O4/times', 'MgO/grams',
                          'MgO/oxygen', 'MgO/result', 'run/answer']}
tpl = {(t, s): k for t, k, ss in SIMS for s in ss}
assert sum(len(v) for v in ORDER.values()) == 72 and len(tpl) == 72

out = ['<main id="stage">\n<div id="prog"><i></i></div>\n']
n = 0
for typ in ['beadBags', 'reduceFormula', 'molFamily', 'multipleK', 'pctToFormula']:
    for stage in ORDER[typ]:
        n += 1
        k = tpl[(typ, stage)]
        sid = 'x%02d' % n
        label = f'{typ} · {stage}'
        host = f'<div class="sim" id="{sid}-sim" data-sim="{typ}" aria-label="{typ} at the stage {stage}"></div>'
        lab = f'<p class="tag">Bench</p><p id="{sid}-lab">{label}</p>'
        frames = f"{{stage:'{sid}-sim:{stage}',label:'{stage}',t:0.1}}"
        if k == 'hook':
            body = f'{host}\n    <div class="stack card band" data-zoom="none"><p class="line" data-zoom="none" id="{sid}-lab">{label}</p></div>'
        elif k == 'cw':
            body = f'{host}\n    <div class="col acc"><div class="card" data-zoom="none">{lab}</div></div>'
        elif k == 'cwcap':
            body = (f'<div class="leftcol">{host}<p class="simcap" data-zoom="caption">{CAP}</p></div>\n'
                    f'    <div class="col acc"><div class="card" data-zoom="none">{lab}</div></div>')
        elif k == 'excap':
            body = (f'<div class="leftcol"><div class="stack">{host}</div><p class="simcap" data-zoom="caption">{CAP}</p></div>\n'
                    f'    <div class="acc"><div class="card" data-zoom="none">{lab}</div></div>')
        elif k == 'band':
            body = f'{host}\n    <div class="ptrow slim" id="{sid}-row"><div class="stack"><p class="caprow" data-zoom="none" id="{sid}-lab">{label}</p></div></div>'
        elif k == 'side':
            body = f'{host}\n    <div class="sidecol col acc" id="{sid}-side"><div class="card" data-zoom="none">{lab}</div></div>'
        else:  # both: the band on frame 0, the side column on frame 1 (the deck's rule frame)
            body = (f'{host}\n    <div class="ptrow slim" id="{sid}-row"><div class="stack"><p class="caprow" data-zoom="none" id="{sid}-lab">{label}</p></div></div>\n'
                    f'    <div class="sidecol col acc" id="{sid}-side"><div class="card" data-zoom="none"><p class="tag">Bench</p><p>{label}, side column</p></div></div>')
            frames = (f"{{show:'{sid}-row',stage:'{sid}-sim:{stage}',label:'{stage}',t:0.1}},"
                      f"{{hide:'{sid}-row',show:'{sid}-side',label:'{stage}, side column',t:0.1}}")
        out.append(f'''<section class="slide {TPL[k]}" id="{sid}" data-title="Bench: {label}" data-sec="Step 01 bench" data-ref="{typ}">
  <h2>{typ}: {stage}</h2>
  <div class="body">
    {body}
  </div>
  <script>Deck.frames('{sid}',[{frames}]);</script>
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
