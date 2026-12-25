# Writes scratch.html: the Lesson 7.5 animation bench (brief 01, A1 and A4), one scratch slide per stage of every animation in brief
# A1's order (34 stages: party 2, launch 2, avo 7, tiles 7, cube 5, flight 5, rxn 3, realWall 3). Each slide holds one host in the
# template and the rooms the deck gives that stage (the hook; the launch with its band; a wide concept slide over its band h<px>; beside
# the side column with no band; the example's column, 58% or 40% on the you do; slide 13's summary column), a label naming the animation
# and the stage, and sets the stage on frame 0; a stage the deck shows in more than one room gets one frame per room (frame 0 the
# first), and a room of another template gets its own scratch slide right after. The model captions stand where the deck's do
# (p.simcap[data-cap], filled by the animation). Copied from parts/lessons/7-1/gen_scratch.py and adapted. Run by build.py 7 5
# --scratch; never part of a repo build.
import os

ORDER = [
    ('party', ['held', 'go']),
    ('launch', ['ground', 'up']),
    ('avo', ['n6/still', 'add9', 'pair/still', 'pair', 'pair/mass', 'sum/still', 'sum']),
    ('tiles', ['launch', 'launch/n', 'ido', 'ido/P', 'wedo', 'wedo/T', 'youdo']),
    ('cube', ['any', 'c0', 'c100', 'coast', 'peak']),
    ('flight', ['ground', 'rise', 'vol', 'size', 'burst']),
    ('rxn', ['start', 'fizz', 'read']),
    ('realWall', ['apart', 'pull', 'pack']),
]
assert sum(len(s) for _, s in ORDER) == 34
# the deck's rooms per stage (gen_slides.py): the band heights of slides 6, 7, 10, 11, 12, 17 and 18; the hook (slide 2), the launch
# (slide 3); beside the side column (slides 15 and 16); the example's columns (slide 19); the summary column (slide 13)
ROOMS = {
    'party': {'*': ['hook']},
    'launch': {'*': ['launch']},
    'avo': {'n6/still': ['h230'], 'add9': ['h230'], 'pair/still': ['h216'], 'pair': ['h130'], 'pair/mass': ['h130'], 'sum/still': ['sum'], 'sum': ['sum']},
    'tiles': {'youdo': ['yd'], 'ido': ['ex'], 'ido/P': ['ex'], 'wedo': ['ex'], 'wedo/T': ['ex'], '*': ['h300']},
    'cube': {'*': ['h230']},
    'flight': {'*': ['side']},
    'rxn': {'*': ['h230']},
    'realWall': {'*': ['h230']},
}
def rooms(typ, st):
    R = ROOMS[typ]
    return R.get(st, R.get('*'))
# the caption lines each animation fills (p.simcap[data-cap][data-k])
def capk(typ, st):
    return {'party': [], 'tiles': [], 'avo': [0, 1], 'flight': [0, 1]}.get(typ, [0])
def caps(host, ks):
    return ''.join(f'<p class="simcap lbl" data-cap="{host}" data-k="{k}" data-zoom="none"></p>' for k in ks)
# the caption rows each band holds on the deck's fullest frame of that height
ROWS = {'h62': 1, 'h130': 1, 'h180': 2, 'h216': 3, 'h230': 3, 'h300': 4}
FILL = 'with the deck\'s longest caption row standing in this band'

def band(sid, cls, label, host, ks):
    rows = ROWS[cls]
    cap = '<div class="stack">' + ''.join(f'<p class="caprow c40" data-zoom="none">{label if i == 0 else "Row " + str(i + 1) + ", " + FILL}</p>' for i in range(rows)) + '</div>'
    return f'<div class="ptrow rows {cls}" id="{sid}-{cls}">{cap}{caps(host, ks)}</div>'

out = ['<main id="stage">\n<div id="prog"><i></i></div>\n']
n = 0
def tplOf(r):
    return {'hook': 't-hook', 'launch': 't-launch', 'ex': 't-example w58', 'yd': 't-example w58 yd', 'sum': 't-summary tfill'}.get(r, 't-concept wide')
TWO = 'a second line, as the deck\'s longest lines take'
# the deck's own band children (gen_slides.py slides 2 and 3), standing hidden in the band's stack (a stack's children share one cell,
# so the tallest sets the band's height on every frame, as in the deck): the room the bench proves is the deck's room
HID = ' style="visibility:hidden" data-zoom="none"'
HOOK = (f'<div class="hl"{HID}><p class="line">Two party balloons, the same size. One holds helium. One holds air.</p><p class="line">Let go of both. What will each balloon do?</p></div>'
        f'<p class="line"{HID}>The helium balloon rises to the ceiling. The air balloon drifts down.</p>'
        f'<div class="anl"{HID}><p class="tag">An everyday puzzle</p><p class="anlt">Same size. Same pressure inside. Why does only one float?</p></div>')
LAUNCH = ''.join(f'<p class="line"{HID}>{t}</p>' for t in ['A weather balloon at Corpus Christi, on the coast. It is about 1.5&nbsp;m across.', 'The team lets go. How high do you think it will climb?',
    'It rises. It carries a radiosonde, a small instrument package. It radios the air\'s pressure and temperature every second.', 'About two hours later, more than 30&nbsp;km up, it bursts.'])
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
            side = f'<div class="sidecol fl" id="{sid}-side"><div class="card" data-zoom="none"><p class="tag">Bench</p><p>{label}: the cards stand in this column.</p></div><div class="sidecap capgrp">{caps(hid, ks)}</div></div>'
            bands = []
            for i, r in enumerate(R):
                st = f"stage:'{hid}:{stage}'," if i == 0 else ''
                if r == 'hook':
                    parts.append(f'<div class="stack card band" data-zoom="none"><div class="hl"><p class="line" data-zoom="none">{label}</p><p class="line" data-zoom="none">{TWO}</p></div>{HOOK}</div>')
                    fr.append(f"{{{st}label:'{stage}',t:0.1}}")
                elif r == 'launch':
                    parts.append(f'<div class="card band fband" data-zoom="none"><div class="stack"><p class="line" data-zoom="none">{label}</p>{LAUNCH}</div>{caps(hid, ks)}</div>')
                    fr.append(f"{{{st}label:'{stage}',t:0.1}}")
                elif r in ('ex', 'yd'):
                    parts = [f'<div class="leftcol"><div class="stack">{host}</div></div>', f'<div class="acc"><div class="card" data-zoom="none"><p class="tag">Bench</p><p>{label}</p></div></div>']
                    fr.append(f"{{{st}label:'{stage}',t:0.1}}")
                elif r == 'sum':
                    bodycls = ' s13g'
                    parts = [f'<div class="pcol">{host}{caps(hid, ks)}</div>', f'<div class="acc"><div class="card" data-zoom="none"><p class="tag">Bench</p><p>{label}: the review table, the thread and the write step stand in this column.</p></div></div>']
                    fr.append(f"{{{st}label:'{stage}',t:0.1}}")
                else:
                    cls = r if r.startswith('h') else ''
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
