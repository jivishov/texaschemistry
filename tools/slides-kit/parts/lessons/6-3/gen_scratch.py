# Writes scratch.html: the Lesson 6.3 animation bench, one scratch slide per stage of every animation (plan section 4, in its order;
# 85 stages). Each slide holds one host in the template and the rooms the deck gives that stage (the hook; the launch; a wide concept
# slide with its band, its band and side column, or its side column alone; an oxNum host over the picture area only (.pic) above a
# band; t-example w58), a label naming the animation and the stage, and sets the stage on frame 0; a stage the deck shows in more than
# one room gets one frame per room (frame 0 the first), and a room of another template gets its own scratch slide right after.
# Copied from parts/lessons/6-2/gen_scratch.py and adapted. Run by build.py 6 3 --scratch; never part of a repo build.
import os

ORDER = [
    ('movers', ['ball/start', 'ball/pass', 'pair/start', 'pair/sit', 'coins/start', 'coins/give', 'all']),
    ('beakers', ['b1/start', 'b1/after', 'b2/start', 'b2/after', 'b3/start', 'b3/after', 'all', 'all/b3', 'all/b2', 'all/b1', 's1/subject', 's1/answer']),
    ('rxnScenes', [f'{sc}/{k}' for sc in ('silver', 'vinegar', 'copper', 'halogen', 'mgo') for k in ('start', 'break', 'move', 'form')]),
    ('oxNum', ['no3/f', 'no3/O', 'no3/sum', 'no3/N', 'so4/f', 'so4/S', 'cuno3', 'h2o2/f', 'h2o2/O', 'nah', 'fe2o3/f', 'fe2o3/each', 'co3/f', 'co3/O',
               'co3/sum', 'co3/C', 'h2so4/f', 'h2so4/S', 'nh3/f', 'nh3/N', 'neut/eq', 'neut/h', 'chalk/eq', 'chalk/solid', 'cuag/ox', 'halogen/eq',
               'halogen/ox', 'mgo/ox', 'ch4/ox', 'znhcl/ox', 'agcl/ox', 'na/eq', 'na/ox', 'zncu/eq', 'zncu/ox', 'cuoh/eq', 'cuoh/ox']),
    ('sortKinds', ['zn', 'zn/q1', 'neut', 'neut/q1', 'neut/q2', 'lioh', 'lioh/all', 's7', 's7/ans']),
]
assert sum(len(s) for _, s in ORDER) == 85
# the deck's rooms per stage (gen_slides.py): hook; launch (slide 3); bN = wide slide over a band of class bN (caption, model captions,
# status rows), side column hidden; b1s = the side column over a one-row band; cN = the side column over a band without its caption row;
# lN = the full-height side column beside a band under the picture only; side = the side column alone; bNp = an oxNum host over the
# picture area only (.pic) above a bN band (slides 15 and 17); c1p = the same beside the side column over a one-row band (slide 15's
# cuag/ox under its key idea card); vinegar's cN is c1 (slide 9: the side column over its badge row, the scene's equation and tally);
# ex = t-example w58 (slide 19); wide = a wide slide with no band and the side column hidden (slide 6's three beakers)
def rooms(typ, st):
    if typ == 'movers':
        return ['hook']
    if typ == 'beakers':
        if st.startswith(('b1', 'b2', 'b3')): return ['launch']
        if st.startswith('all'): return ['wide']
        return ['side']
    if typ == 'rxnScenes':
        sc, k = st.split('/')
        b = {'silver': 'b5', 'vinegar': 'b4', 'copper': 'b5', 'halogen': 'b4', 'mgo': 'b5'}[sc]
        c = {'silver': 'c4', 'vinegar': 'c1', 'copper': 'c4', 'halogen': 'c3', 'mgo': 'c4'}[sc]
        return [b, c] if k == 'form' else [b]
    if typ == 'oxNum':
        if st == 'cuag/ox': return ['b2p', 'c1p']
        if st == 'mgo/ox': return ['b2p']
        if st.startswith(('neut/',)): return ['l1']
        if st.startswith(('chalk/', 'halogen/', 'na/', 'so4/', 'fe2o3/', 'nh3/')): return ['side']
        if st.startswith(('zncu/', 'cuoh/')): return ['ex']
        if st in ('ch4/ox', 'znhcl/ox'): return ['side']
        if st == 'agcl/ox': return ['b3']
        return ['b1s']
    if typ == 'sortKinds':
        return ['side'] if st.startswith('s7') else ['b1']
ICON = '<svg viewBox="0 0 34 34" aria-hidden="true"><circle cx="17" cy="17" r="13" fill="none" stroke="currentColor" stroke-width="3"/><path d="M17 9v10M17 23v2" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/></svg>'
# the hook's and the launch's band lines are 56 px; the deck's predictions there take two lines, so the bench band has two
TWO = 'a second line, as the deck\'s longest lines take'
NROW = {'b1': 0, 'b2': 1, 'b3': 2, 'b4': 3, 'b5': 4, 'c1': 1, 'c2': 2, 'c3': 3, 'c4': 4, 'l1': 2, 'l3': 3}

def band(sid, cls, label):
    cap = f'<div class="stack"><p class="caprow" data-zoom="none">{label}</p></div>' if cls[0] == 'b' else ''
    extra = ''.join(f'<p class="simcap" data-zoom="none">Bench band row {i + 1}</p>' for i in range(NROW[cls]))
    return f'<div class="ptrow rows {cls}" id="{sid}-{cls}">{cap}{extra}</div>'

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
            pic = ' pic' if any(r.endswith('p') and r[0] == 'b' for r in R) else ''
            host = f'<div class="sim{pic}" id="{sid}-sim" data-sim="{typ}" aria-label="{typ} at the stage {stage}"></div>'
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
                    parts = [f'<div class="leftcol"><div class="stack">{host}</div><div class="srow ex"><p class="sbadge" data-zoom="none">{ICON}Bench badge row as the deck: Sodium hydroxide is corrosive: wear eye protection.</p></div></div>', f'<div class="acc"><div class="card" data-zoom="none"><p class="tag">Bench</p><p>{label}</p></div></div>']
                    fr.append(f"{{{st}label:'{stage}',t:0.1}}")
                else:
                    cls = 'b1' if r == 'b1s' else ('' if r in ('side', 'wide') else r.rstrip('p'))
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
