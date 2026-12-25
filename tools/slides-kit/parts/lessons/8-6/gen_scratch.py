# Writes scratch.html: the Lesson 8.6 animation bench (plan 8-6 section 4), one scratch slide per stage of every animation (46 stages:
# pail 4, wells 2, bench 12, flask 10, ions 7, dil 4, serial 7). Each slide holds one host in the template and the room the deck gives that
# stage (the hook with its band; the launch with its band; a wide concept slide over its band b<C><M>, C caption-row lines and M
# model-caption lines; beside the check's side column; the example's column; slide 13's summary column), a label naming the animation and
# the stage, and sets the stage on frame 0. Where the deck's caption rows might take one line or two, the stage is benched in both bands,
# one frame each. The model captions stand in the band as the deck's do (p.simcap[data-cap], filled by the animation). The stages run in
# the deck's order, so the bench enters each stage from the one the deck enters it from.
# Copied from parts/lessons/8-3/gen_scratch.py and adapted. Run by build.py 8 6 --scratch; never part of a repo build.
import os

ORDER = [
    ('pail', ['two/still', 'two', 'top/still', 'top']),
    ('wells', ['sample', 'lab']),
    ('bench', ['words', 'liter', 'half/still', 'half', 'm1/still', 'm1', 'm4/still', 'm4', 'm7/still', 'm7', 'hyd/still', 'hyd']),
    ('flask', ['parts', 'weigh', 'half', 'swirl', 'near', 'mark', 'mix', 'kg/still', 'kg', 'flask1']),
    ('ions', ['na2so4/still', 'na2so4', 'all', 'alcl3/still', 'alcl3', 'total/still', 'total']),
    ('dil', ['same/still', 'same', 'pipette', 'fill']),
    ('serial', ['stock', 'step1', 'step2', 'times', 'acid', 'ex/ido', 'ex/wedo']),
]
assert sum(len(s) for _, s in ORDER) == 46
# the deck's room per stage (gen_slides.py): the hook (slide 2), the launch (slide 3), the band classes of slides 6 to 12 and 15 to 18,
# the check's side column (slide 11, whose side check keeps the near stage), the summary column (slide 13: mix), the example's column
# (slide 19)
ROOMS = {
    'pail': {'*': ['hook']},
    'wells': {'*': ['launch']},
    'bench': {'m1/still': ['b10', 'b20'], 'm1': ['b10', 'b20'], 'm4/still': ['b11', 'b21'], 'm4': ['b11', 'b21'], 'm7/still': ['b11', 'b21'], 'm7': ['b11', 'b21'],
              'hyd/still': ['b11', 'b21'], 'hyd': ['b11', 'b21'], '*': ['b21']},
    'flask': {'near': ['b11', 'side'], 'mix': ['b11', 'sum'], 'kg/still': ['b21'], 'kg': ['b21'], 'flask1': ['b21'], '*': ['b11']},
    'ions': {'*': ['b11']},
    'dil': {'*': ['b11', 'b21']},
    'serial': {'ex/ido': ['ex'], 'ex/wedo': ['ex'], '*': ['b12']},
}
def rooms(typ, st):
    R = ROOMS[typ]
    return R.get(st, R.get('*'))
# the model-caption lines each animation fills (p.simcap[data-cap][data-k])
def capk(typ, st):
    if typ == 'bench':
        return [0] if st == 'words' or st[:2] in ('m4', 'm7') or st.startswith('hyd') else []
    if typ == 'serial':
        return [0, 1] if st in ('stock', 'step1', 'step2', 'times') else [0] if st == 'acid' else []
    if typ == 'flask' and st == 'kg/still':
        return []
    return [0]
def caps(host, ks):
    return ''.join(f'<p class="simcap lbl" data-cap="{host}" data-k="{k}" data-zoom="none"></p>' for k in ks)
LONG = 'and a second caption line under it, as the deck\'s longest caption rows take on their slides'
TWO = 'a second line, as the deck\'s longest lines take'

def band(sid, cls, label, host, ks):
    rows, m = int(cls[1]), int(cls[2])
    t = f'{label}, {LONG}' if rows == 2 else label
    cap = f'<div class="stack"><p class="caprow" data-zoom="none">{t}</p></div>' if rows else ''
    # the band reserves m model-caption lines: the animation fills those it has, the rest stay empty
    return f'<div class="ptrow rows {cls}" id="{sid}-{cls}">{cap}{caps(host, list(range(m)))}</div>'

out = ['<main id="stage">\n<div id="prog"><i></i></div>\n']
n = 0
def tplOf(r):
    return {'hook': 't-hook', 'launch': 't-launch', 'ex': 't-example w58', 'sum': 't-summary tfill'}.get(r, 't-concept wide')
for typ, stages in ORDER:
    for stage in stages:
        groups = []
        for r in rooms(typ, stage):
            if groups and tplOf(groups[-1][-1]) == tplOf(r): groups[-1].append(r)
            else: groups.append([r])
        for gi, R in enumerate(groups):
            n += 1
            sid = 'x%02d' % n
            hid = f'{sid}-sim'
            ks = capk(typ, stage)
            label = f'{typ} · {stage}' + (f' ({R[0]})' if gi else '')
            host = f'<div class="sim" id="{hid}" data-sim="{typ}" aria-label="{typ} at the stage {stage}"></div>'
            tpl, parts, fr, bodycls = tplOf(R[0]), [host], [], ''
            side = f'<div class="sidecol col acc" id="{sid}-side"><div class="card" data-zoom="none"><p class="tag">Bench</p><p>{label}: the check stands in this column.</p></div>{caps(hid, ks)}</div>'
            bands = []
            for i, r in enumerate(R):
                st = f"stage:'{hid}:{stage}'," if i == 0 else ''
                if r in ('hook', 'launch'):
                    parts.append(f'<div class="card band fband" data-zoom="none"><div class="stack"><p class="line" data-zoom="none">{label}<br>{TWO}</p></div>{caps(hid, ks)}</div>')
                    fr.append(f"{{{st}label:'{stage}',t:0.1}}")
                elif r == 'ex':
                    parts = [f'<div class="leftcol"><div class="stack">{host}</div></div>', f'<div class="acc"><div class="card" data-zoom="none"><p class="tag">Bench</p><p>{label}</p></div></div>']
                    fr.append(f"{{{st}label:'{stage}',t:0.1}}")
                elif r == 'sum':
                    bodycls = ' s13g'
                    parts = [f'<div class="pcol">{host}{caps(hid, ks)}</div>', f'<div class="acc"><div class="card" data-zoom="none"><p class="tag">Bench</p><p>{label}: the review chain and the write step stand in this column.</p></div></div>']
                    fr.append(f"{{{st}label:'{stage}',t:0.1}}")
                else:
                    # beside the side column the band is hidden (as css-66's side frames); the caption stands in the column
                    cls = r if r.startswith('b') else ''
                    shows = []
                    if cls:
                        if cls not in bands: bands.append(cls)
                        shows.append(f'{sid}-{cls}')
                    if r == 'side': shows.append(f'{sid}-side')
                    hides = [f'{sid}-{b}' for b in bands if b != cls] + ([f'{sid}-side'] if r != 'side' and 'side' in R else [])
                    h = f"hide:{hides!r}," if i and hides else ''
                    fr.append(f"{{show:{shows!r},{h}{st}label:'{stage} ({r})',t:0.1}}")
            if tpl == 't-concept wide':
                parts += [band(sid, b, label, hid, ks) for b in bands] + ([side] if 'side' in R else [])
            body = '\n    '.join(parts)
            out.append(f'''<section class="slide {tpl}" id="{sid}" data-title="Bench: {label}" data-sec="Step 01 bench" data-ref="{typ}">
  <h2>{typ}: {stage}</h2>
  <div class="body{bodycls}">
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
