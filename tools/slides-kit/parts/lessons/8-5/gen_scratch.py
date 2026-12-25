# Writes scratch.html: the Lesson 8.5 animation bench (plan 8-5 section 4), one scratch slide per stage of every animation (28 stages:
# ride 3, home 2, tubes 3, mix 6, plate 3, lattice 1, mass 5, hard 5; the plan's total of 30 is a slip of its sum). Each slide holds one
# host in the template and the room the deck gives that stage (the hook with its band; the launch with its band; a wide concept slide
# over its band b<C><M>, C caption-row lines and M model-caption lines; the example's column; slide 13's summary column), a label naming
# the animation and the stage, and sets the stage on frame 0. The model captions stand in the band as the deck's do (p.simcap[data-cap],
# filled by the animation). The stages run in the deck's order, so the bench enters each stage from the one the deck enters it from
# (mix: two, poured, solid on slide 10; none/two, none on slide 11; solid then spect on slide 15).
# Copied from parts/lessons/8-3/gen_scratch.py and adapted (no side column: every 8.5 check stands on a cover). Run by build.py 8 5
# --scratch; never part of a repo build.
import os

ORDER = [
    ('ride', ['sign', 'kids', 'call']),
    ('home', ['tub', 'heater']),
    ('tubes', ['shake/still', 'shake', 'amounts']),
    ('mix', ['two', 'poured', 'solid', 'spect', 'none/two', 'none']),
    ('plate', ['empty', 'mixed', 'clear']),
    ('lattice', ['agcl']),
    ('mass', ['filter', 'dry', 'road/we10', 'road/ido', 'road/wedo']),
    ('hard', ['soft', 'hard/still', 'hard', 'heat/still', 'heat']),
]
assert sum(len(s) for _, s in ORDER) == 28
# the deck's room per stage (gen_slides.py): the hook (slide 2), the launch (slide 3), the band classes of slides 6, 10 to 12 and 15 to
# 18, the example's column (slide 19), the summary column (slide 13: mix solid)
ROOMS = {
    'ride': {'*': ['hook']},
    'home': {'*': ['launch']},
    'tubes': {'*': ['b11']},
    'mix': {'solid': ['b12', 'sum'], '*': ['b12']},
    'plate': {'*': ['b11']},
    'lattice': {'*': ['b12']},
    'mass': {'road/ido': ['ex'], 'road/wedo': ['ex'], '*': ['b10']},
    'hard': {'heat/still': ['b21'], 'heat': ['b21'], '*': ['b13']},
}
def rooms(typ, st):
    R = ROOMS[typ]
    return R.get(st, R.get('*'))
# the model-caption lines each animation fills (p.simcap[data-cap][data-k])
def capk(typ, st):
    if typ in ('ride', 'mass'):
        return []
    if typ in ('mix', 'lattice'):
        return [0, 1]
    if typ == 'hard' and not st.startswith('heat'):
        return [0, 1, 2]
    return [0]
def caps(host, ks):
    return ''.join(f'<p class="simcap lbl" data-cap="{host}" data-k="{k}" data-zoom="none"></p>' for k in ks)
LONG = 'and a second caption line under it, as the deck\'s longest caption rows take on their slides'
TWO = 'a second line, as the deck\'s longest lines take'

def band(sid, cls, label, host, ks):
    rows = int(cls[1])
    assert int(cls[2]) == len(ks), (cls, ks)
    t = f'{label}, {LONG}' if rows == 2 else label
    cap = f'<div class="stack"><p class="caprow" data-zoom="none">{t}</p></div>' if rows else ''
    return f'<div class="ptrow rows {cls}" id="{sid}-{cls}">{cap}{caps(host, ks)}</div>'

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
                    parts = [f'<div class="pcol">{host}{caps(hid, ks)}</div>', f'<div class="acc"><div class="card" data-zoom="none"><p class="tag">Bench</p><p>{label}: the chain of five steps and the write card stand in this column.</p></div></div>']
                    fr.append(f"{{{st}label:'{stage}',t:0.1}}")
                else:
                    if r not in bands: bands.append(r)
                    hides = [f'{sid}-{b}' for b in bands if b != r]
                    h = f"hide:{hides!r}," if i and hides else ''
                    fr.append(f"{{show:{[f'{sid}-{r}']!r},{h}{st}label:'{stage} ({r})',t:0.1}}")
            if tpl == 't-concept wide':
                parts += [band(sid, b, label, hid, ks) for b in bands]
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
