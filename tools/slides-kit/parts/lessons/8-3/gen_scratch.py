# Writes scratch.html: the Lesson 8.3 animation bench (plan 8-3 section 4), one scratch slide per stage of every animation (46 stages:
# bus 3, pond 5, sat 5, seed 4, curves 19, warmer 5, gas 5). Each slide holds one host in the template and the room the deck gives that
# stage (the hook with its band; the launch with its band; a wide concept slide over its band b<C><M>, C caption-row lines and M
# model-caption lines; beside the check's side column; the example's column; slide 13's summary column), a label naming the animation and
# the stage, and sets the stage on frame 0. The model captions stand in the band as the deck's do (p.simcap[data-cap], filled by the
# animation). The stages run in the deck's order (slide 10: read, readT, then read/q for its check), so the bench enters each stage from
# the one the deck enters it from.
# Copied from parts/lessons/8-1/gen_scratch.py and adapted. Run by build.py 8 3 --scratch; never part of a repo build.
import os

ORDER = [
    ('bus', ['full', 'swap', 'again']),
    ('pond', ['calm', 'gulp', 'day', 'night', 'dawn']),
    ('sat', ['one', 'more', 'limit', 'close/still', 'close']),
    ('seed', ['drop', 'A', 'B', 'C']),
    ('curves', ['rise/still', 'rise', 'flat', 'flat/q', 'odd/still', 'odd', 'read', 'readT', 'read/q', 'below', 'above/still', 'above', 'above/two',
                'sum', 'sum/blank', 'cool/still', 'cool', 'ex/ido', 'ex/wedo']),
    ('warmer', ['clear', 'flex', 'spread', 'max', 'reset']),
    ('gas', ['curve/still', 'curve', 'escape', 'glass/cold', 'glass/warm']),
]
assert sum(len(s) for _, s in ORDER) == 46
# the deck's room per stage (gen_slides.py): the hook (slide 2), the launch (slide 3), the band classes of slides 6 to 12 and 15 to 18,
# the check's side column (slides 8, 10 and 11, whose check keeps its graph stage), the example's column (slide 19), the summary column
# (slide 13)
ROOMS = {
    'bus': {'*': ['hook']},
    'pond': {'calm': ['launch'], 'gulp': ['launch'], '*': ['b21']},
    'sat': {'*': ['b11']},
    'seed': {'*': ['b10']},
    'curves': {'flat/q': ['b10', 'side'], 'odd/still': ['b21'], 'odd': ['b21'], 'read/q': ['b10', 'side'], 'below': ['b20', 'side'],
               'above/still': ['b20'], 'above': ['b20'], 'above/two': ['b20'], 'sum': ['sum'], 'sum/blank': ['sum'], 'cool/still': ['b20'], 'cool': ['b20'],
               'ex/ido': ['ex'], 'ex/wedo': ['ex'], '*': ['b10']},
    'warmer': {'*': ['b21']},
    'gas': {'*': ['b21']},
}
def rooms(typ, st):
    R = ROOMS[typ]
    return R.get(st, R.get('*'))
# the model-caption line each animation fills (p.simcap[data-cap][data-k])
def capk(typ, st):
    if typ == 'seed' or (typ == 'curves' and st not in ('odd/still', 'odd')):
        return []
    return [0]
def caps(host, ks):
    return ''.join(f'<p class="simcap lbl" data-cap="{host}" data-k="{k}" data-zoom="none"></p>' for k in ks)
LONG = 'and a second caption line under it, as the deck\'s longest caption rows take on their slides'
TWO = 'a second line, as the deck\'s longest lines take'

def band(sid, cls, label, host, ks):
    rows = int(cls[1])
    t = f'{label}, {LONG}' if rows == 2 else label
    cap = f'<div class="stack"><p class="caprow" data-zoom="none">{t}</p></div>' if rows else ''
    return f'<div class="ptrow rows {cls}" id="{sid}-{cls}">{cap}{caps(host, ks)}</div>'

out = ['<main id="stage">\n<div id="prog"><i></i></div>\n']
n = 0
def tplOf(r):
    return {'hook': 't-hook', 'launch': 't-launch', 'ex': 't-example w58', 'yd': 't-example w58 yd', 'sum': 't-summary tfill'}.get(r, 't-concept wide')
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
                if r == 'hook':
                    parts.append(f'<div class="card band fband" data-zoom="none"><div class="stack"><p class="line" data-zoom="none">{label}<br>{TWO}</p></div>{caps(hid, ks)}</div>')
                    fr.append(f"{{{st}label:'{stage}',t:0.1}}")
                elif r == 'launch':
                    parts.append(f'<div class="card band fband" data-zoom="none"><div class="stack"><p class="line" data-zoom="none">{label}<br>{TWO}</p></div>{caps(hid, ks)}</div>')
                    fr.append(f"{{{st}label:'{stage}',t:0.1}}")
                elif r in ('ex', 'yd'):
                    parts = [f'<div class="leftcol"><div class="stack">{host}</div></div>', f'<div class="acc"><div class="card" data-zoom="none"><p class="tag">Bench</p><p>{label}</p></div></div>']
                    fr.append(f"{{{st}label:'{stage}',t:0.1}}")
                elif r == 'sum':
                    bodycls = ' s13g'
                    parts = [f'<div class="pcol">{host}{caps(hid, ks)}</div>', f'<div class="acc"><div class="card" data-zoom="none"><p class="tag">Bench</p><p>{label}: the review table, the thread and the write step stand in this column.</p></div></div>']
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
