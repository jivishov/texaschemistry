# Writes scratch.html: the Lesson 6.2 animation bench, one scratch slide per stage of every animation (plan section 4, in its order;
# 88 stages; brief 02c adds the five pattern start stages). Each slide holds one host in the template and the rooms the deck gives that stage (the hook; the launch; a wide concept
# slide with its band, its band and side column, or its side column alone; t-example w58), a label naming the animation and the stage,
# and sets the stage on frame 0; a stage the deck shows in more than one room gets one frame per room (frame 0 the first), and a room
# of another template gets its own scratch slide right after.
# Run by build.py 6 2 --scratch; never part of a repo build.
import os

ORDER = [
    ('partners', ['hook/two', 'hook/join', 'hook/split', 'hook/cut0', 'hook/cutin', 'hook/couples', 'hook/swap', 'pattern/synth0',
                  'pattern/synth', 'pattern/decomp0', 'pattern/decomp', 'pattern/single0', 'pattern/single', 'pattern/double0',
                  'pattern/double', 'pattern/comb0', 'pattern/comb', 'pattern/quiz', 'pattern/quizans']),
    ('railWeld', ['gap', 'clamp', 'pour', 'trim']),
    ('rxnTypes', ['hcl/start', 'hcl/break', 'hcl/move', 'hcl/form', 'mgo/start', 'mgo/form', 's1/eq', 's1/ans', 'h2o2/start', 'h2o2/break', 'h2o2/move', 'h2o2/form',
                  'lime/eq', 'lime/tally', 'halogen/start', 'halogen/break', 'halogen/move', 'halogen/form', 'sodium/eq', 'sodium/ans',
                  'silver/start', 'silver/break', 'silver/move', 'silver/form', 'silver/eqs', 'silver/solid', 'methane/start', 'methane/break',
                  'methane/move', 'methane/form', 'co/subject', 'co/answer', 'thermite/start', 'thermite/move', 'thermite/form',
                  'thermite/eqs']),
    ('sortFlow', ['zn', 'zn/no', 'zn/yes', 'none', 's3', 's3/ans']),
    ('balBench', ['propane/skeleton', 'propane/C', 'propane/H', 'propane/O', 'propane/check', 'ethanol/skeleton', 'ethanol/last', 'ethanol/C',
                  'ethanol/H', 'ethanol/O', 'ethanol/check', 'thermite/skeleton', 'thermite/Al', 'thermite/Fe', 'thermite/O', 'cuo/skeleton',
                  'cuo/balanced', 'kclo3/skeleton', 'kclo3/balanced']),
    ('metalSwap', ['zn/start', 'zn/after', 'cu/start', 'cu/after']),
]
assert sum(len(s) for _, s in ORDER) == 88
# the deck's rooms per stage (gen_slides.py, report 01): hook; launch (slide 3); bN = wide slide over a band of class bN (caption, model
# captions, status rows), side column hidden; b1s = the side column over a one-row band; cN = the side column over a band without its
# caption row (c3t: slide 7's tight c3 band, brief 02a); lN = the full-height side column beside a band under the picture only (the check frames of slide 11);
# side = the side column alone; ex = t-example w58 (slide 19)
def rooms(typ, st):
    if typ == 'partners':
        return ['hook'] if st.startswith('hook') else ['side'] if st.startswith('pattern/quiz') else ['b1s']
    if typ == 'railWeld':
        # brief 02d: slide 18 shows clamp at rest (f8) in the pour's room b1 before the press plays the pour
        return ['launch', 'b1', 'b1s'] if st == 'pour' else ['launch', 'b1'] if st == 'clamp' else ['launch']
    if typ == 'rxnTypes':
        sc, k = st.split('/')
        if sc in ('s1', 'lime', 'sodium'): return ['side']
        # brief 01a: the check subjects of slides 10 and 18 are equations beside the side column alone; slide 11's CO frames over the
        # one-caption band l1 (the model caption where the fuels badge stood)
        if st in ('silver/eqs', 'silver/solid', 'thermite/eqs'): return ['side']
        if sc == 'co': return ['l1']
        # brief 02a item 2: slide 7's burning magnesium frames, the side column over the tight three-row band (css.css c3 tight)
        if sc == 'mgo': return ['c3t']
        b = {'hcl': 'b3', 'h2o2': 'b3', 'methane': 'b3', 'halogen': 'b4', 'silver': 'b5', 'thermite': 'b5'}[sc]
        c = {'b3': 'c2', 'b4': 'c3', 'b5': 'c4'}[b]
        return [b, c] if k == 'form' else [b]
    if typ == 'sortFlow':
        return ['side'] if st.startswith('s3') else ['b1']
    if typ == 'balBench':
        if st in ('propane/check', 'thermite/O'): return ['b2', 'side']
        if st.startswith(('propane', 'thermite')): return ['b2']
        if st == 'ethanol/skeleton': return ['side', 'ex']
        if st == 'ethanol/last': return ['side']
        if st.startswith('cuo'): return ['side']
        return ['ex']
    if typ == 'metalSwap':
        return ['b1']
ICON = '<svg viewBox="0 0 34 34" aria-hidden="true"><circle cx="17" cy="17" r="13" fill="none" stroke="currentColor" stroke-width="3"/><path d="M17 9v10M17 23v2" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/></svg>'
# the hook's and the launch's band lines are 56 px; the deck's predictions there take two lines, so the bench band has two
TWO = 'a second line, as the deck\'s longest lines take'
NROW = {'b1': 0, 'b2': 1, 'b3': 2, 'b4': 3, 'b5': 4, 'c1': 1, 'c2': 2, 'c3': 3, 'c4': 4, 'l1': 2, 'l3': 3, 'c3t': 3}

def band(sid, cls, label):
    cap = f'<div class="stack"><p class="caprow" data-zoom="none">{label}</p></div>' if cls[0] == 'b' else ''
    extra = ''.join(f'<p class="simcap" data-zoom="none">Bench band row {i + 1}</p>' for i in range(NROW[cls]))
    return f'<div class="ptrow rows {"c3 tight" if cls == "c3t" else cls}" id="{sid}-{cls}">{cap}{extra}</div>'

out = ['<main id="stage">\n<div id="prog"><i></i></div>\n']
n = 0
def tplOf(r):
    return {'hook': 't-hook', 'launch': 't-launch', 'ex': 't-example w58'}.get(r, 't-concept wide')
for typ, stages in ORDER:
    for stage in stages:
        # rooms of one template share a slide (one frame per room); a room of another template gets its own scratch slide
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
            side = f'<div class="sidecol col acc" id="{sid}-side"><div class="card" data-zoom="none"><p class="tag">Bench</p><p>{label}</p></div></div>'
            bands = []
            for i, r in enumerate(R):
                st = f"stage:'{sid}-sim:{stage}'," if i == 0 else ''
                if r == 'hook':
                    parts.append(f'<div class="stack card band" data-zoom="none"><p class="line" data-zoom="none">{label}<br>{TWO}</p></div>')
                    fr.append(f"{{{st}label:'{stage}',t:0.1}}")
                elif r == 'launch':
                    parts.append(f'<div class="stack card band" id="{sid}-lb" data-zoom="none"><p class="line" data-zoom="none">{label}<br>{TWO}</p></div>')
                    fr.append(f"{{{st}label:'{stage}',t:0.1}}")
                elif r == 'ex':
                    parts = [f'<div class="leftcol"><div class="stack">{host}</div><div class="srow ex"><p class="sbadge" data-zoom="none">{ICON}Bench badge row as the deck: Fuels burn only in a lab burner or a teacher demonstration.</p></div></div>', f'<div class="acc"><div class="card" data-zoom="none"><p class="tag">Bench</p><p>{label}</p></div></div>']
                    fr.append(f"{{{st}label:'{stage}',t:0.1}}")
                else:
                    cls = 'b1' if r == 'b1s' else ('' if r == 'side' else r)
                    shows = []
                    if cls:
                        if cls not in bands: bands.append(cls)
                        shows.append(f'{sid}-{cls}')
                    if r in ('b1s', 'side') or r[0] in 'cl': shows.append(f'{sid}-side')
                    hides = [f'{sid}-{b}' for b in bands if b != cls] + ([f'{sid}-side'] if f'{sid}-side' not in shows else [])
                    h = f"hide:{hides!r}," if i and hides else ''
                    fr.append(f"{{show:{shows!r},{h}{st}label:'{stage} ({r})',t:0.1}}")
            if tpl == 't-concept wide':
                parts += [band(sid, b, label) for b in bands] + ([side] if any(f'{sid}-side' in f for f in fr) else [])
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
open(os.path.join(os.path.dirname(__file__), 'scratch.html'), 'w', encoding='utf-8').write('\n'.join(out))
print('scratch slides', n, 'animations', len(ORDER))
