# Writes scratch.html: the Lesson 7.2 animation bench (brief 01, A1 and A4), one scratch slide per stage of every animation in brief
# A1's order (38 stages: pin 3, can 8, card 2, wall 8, baro 7, mano 4, gauge 6). Each slide holds one host in the template and the
# rooms the deck gives that stage (the hook; the launch with its band; a wide concept slide over its band b<C><M>, C caption-row lines
# and M model-caption lines; beside the side column; the example's column, 58%; slide 14's summary column), a label naming the
# animation and the stage, and sets the stage on frame 0; a stage the deck shows in more than one room gets one frame per room (frame 0
# the first), and a room of another template gets its own scratch slide right after. The model captions stand in the band as the
# deck's do (p.simcap[data-cap], filled by the animation). Copied from parts/lessons/7-1/gen_scratch.py and adapted. Run by
# build.py 7 2 --scratch; never part of a repo build. ONLY=<name,...> in the environment writes only those animations (a quick bench).
import os

ORDER = [
    ('pin', ['still', 'push', 'area']),
    ('can', ['start', 'heat', 'flip', 'crush', 'bal', 'steam', 'cond', 'cool']),
    ('card', ['side', 'both']),
    ('wall', ['n10/still', 'n10', 'hot', 'n20/still', 'n20', 'vac', 'sum/still', 'sum']),
    ('baro', ['fill', 'flip', 'push', 'galv', 'hou', 'mcd', 'guad']),
    ('mano', ['start', 'A', 'B', 'C']),
    ('gauge', ['full', 'bar', 'flat', 'ball', 'ball/abs', 'peak']),
]
assert sum(len(s) for _, s in ORDER) == 38
ONLY = [x for x in os.environ.get('ONLY', '').split(',') if x]
# the deck's rooms per stage (gen_slides.py): the hook (slide 2), slide 6's side column (the rule card beside pin push) and the band
# classes of slides 6 to 13, the launch (slide 3), the example's column (slide 16), the summary column (slide 14)
ROOMS = {
    'pin': {'still': ['hook'], 'push': ['hook', 'side'], 'area': ['b10']},
    'can': {'start': ['launch'], 'heat': ['launch'], 'flip': ['launch'], 'crush': ['launch'], '*': ['b11']},
    'card': {'*': ['b20']},
    'wall': {'sum/still': ['sum'], 'sum': ['sum'], '*': ['b22']},
    'baro': {'fill': ['b21'], 'flip': ['b21'], 'push': ['b21'], '*': ['b12']},
    'mano': {'*': ['b21']},
    'gauge': {'full': ['b21'], 'bar': ['b21'], 'flat': ['b21'], '*': ['ex']},
}
def rooms(typ, st):
    R = ROOMS[typ]
    return R.get(st, R.get('*'))
# the model-caption lines each animation fills (p.simcap[data-cap][data-k]); the pin and the card have none
def capk(typ, st):
    return [] if typ in ('pin', 'card') else [0]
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
    return {'hook': 't-hook', 'launch': 't-launch', 'ex': 't-example w58', 'sum': 't-summary tfill'}.get(r, 't-concept wide')
for typ, stages in ORDER:
    if ONLY and typ not in ONLY:
        continue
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
            side = f'<div class="sidecol col acc" id="{sid}-side"><div class="card" data-zoom="none"><p class="tag">Bench</p><p>{label}: the rule card stands in this column.</p></div></div>'
            bands = []
            for i, r in enumerate(R):
                st = f"stage:'{hid}:{stage}'," if i == 0 else ''
                if r == 'hook':
                    parts.append(f'<div class="stack card band" data-zoom="none"><p class="line" data-zoom="none">{label}<br>{TWO}</p></div>')
                    fr.append(f"{{{st}label:'{stage}',t:0.1}}")
                elif r == 'launch':
                    parts.append(f'<div class="card band fband" data-zoom="none"><div class="stack"><p class="line" data-zoom="none">{label}<br>{TWO}</p></div>{caps(hid, ks)}</div>')
                    fr.append(f"{{{st}label:'{stage}',t:0.1}}")
                elif r == 'ex':
                    parts = [f'<div class="leftcol"><div class="stack">{host}</div>{caps(hid, ks)}</div>', f'<div class="acc"><div class="card" data-zoom="none"><p class="tag">Bench</p><p>{label}</p></div></div>']
                    fr.append(f"{{{st}label:'{stage}',t:0.1}}")
                elif r == 'sum':
                    bodycls = ' s14g'
                    parts = [f'<div class="pcol">{host}{caps(hid, ks)}</div>', f'<div class="acc"><div class="card" data-zoom="none"><p class="tag">Bench</p><p>{label}: the review table, the line and the write step stand in this column.</p></div></div>']
                    fr.append(f"{{{st}label:'{stage}',t:0.1}}")
                else:
                    # beside the side column the band is hidden (as 7.1's side frames)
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
print('scratch slides', n, 'animations', len(ORDER) if not ONLY else len(ONLY))
