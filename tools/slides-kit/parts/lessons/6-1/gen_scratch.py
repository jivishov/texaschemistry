# Writes scratch.html: the Lesson 6.1 animation bench, one scratch slide per stage of every animation (plan section 4, in its order;
# 69 stages). Each slide holds one host in the template and room the deck uses for that stage (the hook; a wide concept slide with
# its band of one, two or three rows; the side column; t-example w58), a label naming the animation and the stage, and sets the stage
# on frame 0. A stage the deck shows both over the band and beside the side column gets a second frame in the side column.
# Run by build.py 6 1 --scratch; never part of a repo build.
import os

ORDER = [
    ('brickToys', ['toys', 'apart', 'rebuild', 'drop', 'back']),
    ('rxnAtoms', ['water/start', 'water/break', 'water/move', 'water/form', 'water/parts', 'vinegar/eq', 'vinegar/eqparts', 'vinegar/eqO',
                  'count/2H2O', 'count/atoms', 'count/molecules', 'vinegar/start', 'vinegar/break', 'vinegar/move', 'vinegar/form', 'vinegar/mass',
                  'water/massgiven', 'water/mass', 'pair/models', 'pair/oxygen', 'pair/student', 'pair/fixed']),
    ('balanceCups', ['open/start', 'open/fizz', 'jar/start', 'jar/fizz', 'both', 'both/gas', 'bag/start', 'bag/swell', 'bag/buoy']),
    ('balBench', ['methane/skeleton', 'methane/C', 'methane/H', 'methane/O', 'methane/check', 'propane/skeleton', 'propane/last', 'propane/C',
                  'propane/H', 'propane/O', 'propane/check', 'copper/skeleton', 'copper/nitrate', 'copper/silver', 'ammonia/double', 'ammonia/lowest',
                  'peroxide/words', 'peroxide/balanced', 'nitride/skeleton', 'nitride/balanced']),
    ('wordsToEq', ['sodium/words', 'sodium/skeleton', 'sodium/balanced', 'sodium/start', 'sodium/form', 'HCl/words', 'HCl/balanced', 'mgo/words',
                   'mgo/skeleton', 'mgo/start', 'mgo/form', 'al/words', 'al/balanced']),
]
# the deck's room for each stage (plan section 5 and report 01): hook; bN = wide slide over a band of N rows (caption, then status rows);
# side = beside the side column; bothN = band, then the side column on frame 1; ex = t-example w58 (slide 19)
ROOM = {'brickToys': 'hook',
        'water/start': 'b2', 'water/break': 'b2', 'water/move': 'b2', 'water/form': 'b2', 'water/parts': 'both2', 'vinegar/eq': 'side',
        'vinegar/eqparts': 'side', 'vinegar/eqO': 'side', 'count/2H2O': 'b2', 'count/atoms': 'b2', 'count/molecules': 'both2',
        'vinegar/start': 'b2', 'vinegar/break': 'b2', 'vinegar/move': 'b2', 'vinegar/form': 'b2', 'vinegar/mass': 'both2',
        'water/massgiven': 'side', 'water/mass': 'side', 'pair/models': 'b1', 'pair/oxygen': 'both1', 'pair/student': 'side', 'pair/fixed': 'side',
        'open/start': 'b2', 'open/fizz': 'b2', 'jar/start': 'b2', 'jar/fizz': 'b2', 'both': 'side', 'both/gas': 'side', 'bag/start': 'b2',
        'bag/swell': 'both2', 'bag/buoy': 'side',
        'methane/skeleton': 'b2', 'methane/C': 'b2', 'methane/H': 'b2', 'methane/O': 'b2', 'methane/check': 'b2', 'propane/skeleton': 'side',
        'propane/last': 'side', 'propane/C': 'ex', 'propane/H': 'ex', 'propane/O': 'ex', 'propane/check': 'ex', 'copper/skeleton': 'b2',
        'copper/nitrate': 'b2', 'copper/silver': 'b2', 'ammonia/double': 'b2', 'ammonia/lowest': 'both2', 'peroxide/words': 'side',
        'peroxide/balanced': 'side', 'nitride/skeleton': 'ex', 'nitride/balanced': 'ex',
        'sodium/words': 'b3', 'sodium/skeleton': 'b3', 'sodium/balanced': 'b3', 'sodium/start': 'b3', 'sodium/form': 'b3', 'HCl/words': 'side',
        'HCl/balanced': 'side', 'mgo/words': 'b3', 'mgo/skeleton': 'b3', 'mgo/start': 'b3', 'mgo/form': 'both3', 'al/words': 'side', 'al/balanced': 'side'}
assert sum(len(s) for _, s in ORDER) == 69
ICON = '<svg viewBox="0 0 34 34" aria-hidden="true"><circle cx="17" cy="17" r="13" fill="none" stroke="currentColor" stroke-width="3"/><path d="M17 9v10M17 23v2" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/></svg>'

def band(sid, label, rows):
    extra = ''.join(f'<div class="srow"><p class="sbadge">{ICON}Bench status row {i}</p></div>' for i in range(2, rows + 1))
    return (f'<div class="ptrow rows r{rows}" id="{sid}-row"><div class="stack"><p class="caprow" data-zoom="none" id="{sid}-lab">{label}</p></div>{extra}</div>')

out = ['<main id="stage">\n<div id="prog"><i></i></div>\n']
n = 0
for typ, stages in ORDER:
    for stage in stages:
        n += 1
        k = ROOM['brickToys'] if typ == 'brickToys' else ROOM[stage]
        sid = 'x%02d' % n
        label = f'{typ} · {stage}'
        host = f'<div class="sim" id="{sid}-sim" data-sim="{typ}" aria-label="{typ} at the stage {stage}"></div>'
        frames = f"{{stage:'{sid}-sim:{stage}',label:'{stage}',t:0.1}}"
        tpl = 't-concept wide'
        if k == 'hook':
            tpl = 't-hook'
            body = f'{host}\n    <div class="stack card band" data-zoom="none"><p class="line" data-zoom="none" id="{sid}-lab">{label}</p></div>'
        elif k in ('b1', 'b2', 'b3'):
            body = f'{host}\n    {band(sid, label, int(k[1]))}'
        elif k == 'side':
            body = f'{host}\n    <div class="sidecol col acc" id="{sid}-side"><div class="card" data-zoom="none"><p class="tag">Bench</p><p>{label}</p></div></div>'
        elif k == 'ex':
            tpl = 't-example w58'
            body = f'<div class="stack">{host}</div>\n    <div class="acc"><div class="card" data-zoom="none"><p class="tag">Bench</p><p id="{sid}-lab">{label}</p></div></div>'
        else:  # bothN: the band on frame 0, the side column on frame 1 (the deck's rule or check frame)
            body = (f'{host}\n    {band(sid, label, int(k[4]))}\n'
                    f'    <div class="sidecol col acc" id="{sid}-side"><div class="card" data-zoom="none"><p class="tag">Bench</p><p>{label}, side column</p></div></div>')
            frames = (f"{{show:'{sid}-row',stage:'{sid}-sim:{stage}',label:'{stage}',t:0.1}},"
                      f"{{hide:'{sid}-row',show:'{sid}-side',label:'{stage}, side column',t:0.1}}")
        if k in ('b1', 'b2', 'b3'):
            frames = f"{{show:'{sid}-row',stage:'{sid}-sim:{stage}',label:'{stage}',t:0.1}}"
        if k == 'side':
            frames = f"{{show:'{sid}-side',stage:'{sid}-sim:{stage}',label:'{stage}',t:0.1}}"
        out.append(f'''<section class="slide {tpl}" id="{sid}" data-title="Bench: {label}" data-sec="Step 01 bench" data-ref="{typ}">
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
print('scratch slides', n, 'animations', len(ORDER))
