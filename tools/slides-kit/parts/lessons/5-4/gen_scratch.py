# Writes scratch.html: the Lesson 5.4 animation bench, one scratch slide per stage of every animation (plan section 4, in its order;
# 71 stages). Each slide holds one host in the template and size the deck uses for that stage, a label naming the animation and the
# stage, and sets the stage on frame 0. ironOres "two" and "iron" have a second frame with the taller band of slide 13's check and answer
# frames (the check is staged on "two", its answer on "iron").
# Run by build.py 5 4 --scratch; never part of a repo build.
import os

CAP = 'Atom colors show the element, not the charge.'
# (animation, template, stages); templates: hook, cw, cwcap (caption under the host), excap (t-example, caption under the host), wide
SIMS = [
    ('ballBag', 'hook', ['bag', 'count', 'guess', 'balance', 'share']),
    ('pctBuilder', 'cw', ['H2O/atoms', 'H2O/masses', 'H2O/sum', 'H2O/divide', 'H2O/all', 'NH3/masses', 'NH3/result']),
    ('pctBuilder', 'cwcap', ['CaCO3/atoms', 'CaCO3/masses', 'CaCO3/divide', 'CaCO3/all', 'urea/atoms', 'urea/result']),
    ('pctBuilder', 'excap', ['NaHCO3/masses', 'NaHCO3/all', 'C2H6O/answer']),
    ('pctBar', 'cw', ['H2O/glacier', 'H2O/lab', 'sums', 'H2O/atoms', 'H2O/mass', 'H2O/why', 'CO2', 'H2O2/atoms', 'H2O2/mass', 'CH2O', 'C6H12O6', 'same']),
    ('elementMass', 'cw', ['Fe2O3/hundred', 'Fe2O3/sample', 'Fe2O3/decimal', 'Fe2O3/multiply', 'Fe2O3/wrong', 'urea/given', 'urea/result',
                           'NaCl/spoon', 'NaCl/limit', 'NaCl/check', 'CaCO3/given', 'CaCO3/result']),
    ('elementMass', 'excap', ['CuO/given', 'CuO/result', 'KNO3/answer']),
    ('ironOres', 'wide', ['two', 'percent', 'iron', 'three', 'molar', 'ore']),
    ('crucible', 'cw', ['empty', 'ribbon', 'heat', 'cool', 'masses', 'percent', 'run/readings', 'run/product', 'run/percent', 'compare', 'low']),
    ('crucibleErrors', 'cw', ['rule', 'smoke', 'water', 'brief', 'nitride', 'table']),
]
TPL = {'hook': 't-hook', 'cw': 't-concept cw', 'cwcap': 't-concept cw', 'excap': 't-example half', 'wide': 't-concept wide'}

out = ['<main id="stage">\n<div id="prog"><i></i></div>\n']
n = 0
for typ, tpl, stages in SIMS:
    for stage in stages:
        n += 1
        sid = 'x%02d' % n
        label = f'{typ} · {stage}'
        host = f'<div class="sim" id="{sid}-sim" data-sim="{typ}" aria-label="{typ} at the stage {stage}"></div>'
        lab = f'<p class="tag">Bench</p><p id="{sid}-lab">{label}</p>'
        frames = f"{{stage:'{sid}-sim:{stage}',label:'{stage}',t:0.1}}"
        if tpl == 'hook':
            body = f'{host}\n    <div class="stack card band" data-zoom="none"><p class="line" data-zoom="none" id="{sid}-lab">{label}</p></div>'
        elif tpl == 'cw':
            body = f'{host}\n    <div class="col acc"><div class="card" data-zoom="none">{lab}</div></div>'
        elif tpl == 'cwcap':
            body = (f'<div class="leftcol">{host}<p class="simcap" data-zoom="caption">{CAP}</p></div>\n'
                    f'    <div class="col acc"><div class="card" data-zoom="none">{lab}</div></div>')
        elif tpl == 'excap':
            body = (f'<div class="leftcol"><div class="stack">{host}</div><p class="simcap" data-zoom="caption">{CAP}</p></div>\n'
                    f'    <div class="acc"><div class="card" data-zoom="none">{lab}</div></div>')
        else:
            body = (f'{host}\n    <div class="ptrow" id="{sid}-row"><div class="stack"><p class="caprow" data-zoom="none" id="{sid}-lab">{label}</p></div></div>')
            if stage in ('two', 'iron'):  # slide 13's check (two) and answer (iron) frames: the band is taller (.chk), the picture keeps the room left
                frames += f",{{cls:{{'{sid}-row':'chk'}},label:'{stage}, check band',t:0.1}}"
        out.append(f'''<section class="slide {TPL[tpl]}" id="{sid}" data-title="Bench: {label}" data-sec="Step 01 bench" data-ref="{typ}">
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
