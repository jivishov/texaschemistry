# Writes scratch.html: the Lesson 11.1 animation bench (brief 01, A1 to A3), one scratch slide per stage of every animation in brief
# A1's order (40 stages: eggs 3, iodine 3, change 4, nucleus 4, tug 5, pairs 4, chart 14, evens 3; pairs c12/still added at review 01
# part A), plus nucleus i131 in its second room.
# Each slide holds one host in the template and the room the deck gives that stage: the hook (slide 2, its band of two lines); the launch
# (slide 3, its band of two lines and the model caption); a wide concept slide over its band b11 (one caption row and the model caption:
# slides 6, 7, 10, 11, 14 to 18; slide 11's second host has the same room); beside slide 9's 600 px side column, which stops above the band
# b11 (sbw); slide 12's summary column (the review table's 600 px column right); slide 19's example column (58 : 42).
# The model captions stand where the deck's do (p.simcap[data-cap], filled by the animation).
# Copied from parts/lessons/7-4/gen_scratch.py and adapted. Run by build.py 11 1 --scratch; never part of a repo build.
import os

ORDER = [
    ('eggs', ['still', 'spin', 'open']),
    ('iodine', ['salt', 'nuclei', 'fate']),
    ('change', ['chem/before', 'chem/after', 'nuc/before', 'nuc/after']),
    ('nucleus', ['i131', 'i131/AZ', 'u238', 'tc99m']),
    ('tug', ['push', 'pull', 'far', 'pn', 'sum']),
    ('pairs', ['c12/still', 'c12', 'bars', 'neutrons']),
    ('chart', ['light/all', 'light/stable', 'light/line', 'all/stable', 'carbon', 'carbon/14', 'regions', 'arrows', 'lead', 'gaps',
               'na24', 'na24/mode', 'f18', 'f18/mode']),
    ('evens', ['all', 'split', 'oo']),
]
assert sum(len(s) for _, s in ORDER) == 40
ROOMS = {
    'eggs': {'*': ['hook']},
    'iodine': {'*': ['launch']},
    'change': {'*': ['b11']},
    'nucleus': {'i131': ['b11', 'sbw'], '*': ['sbw']},
    'tug': {'sum': ['sum'], '*': ['b11']},
    'pairs': {'*': ['b11']},
    'chart': {'na24': ['ex'], 'na24/mode': ['ex'], 'f18': ['ex'], 'f18/mode': ['ex'], '*': ['b11']},
    'evens': {'*': ['b11']},
}
def rooms(typ, st):
    R = ROOMS[typ]
    return R.get(st, R.get('*'))
def caps(host, ks):
    return ''.join(f'<p class="simcap lbl" data-cap="{host}" data-k="{k}" data-zoom="none"></p>' for k in ks)
TWO = 'a second line, as the deck\'s longest lines take'

TPL = {'hook': 't-hook', 'launch': 't-launch', 'ex': 't-example w58', 'sum': 't-summary tfill'}
out = ['<main id="stage">\n<div id="prog"><i></i></div>\n']
n = 0
for typ, stages in ORDER:
    for stage in stages:
        for gi, r in enumerate(rooms(typ, stage)):
            n += 1
            sid = 'x%02d' % n
            hid = f'{sid}-sim'
            ks = [] if typ == 'eggs' else [0]
            label = f'{typ} · {stage}' + (f' ({r})' if gi else '')
            host = f'<div class="sim" id="{hid}" data-sim="{typ}" aria-label="{typ} at the stage {stage}"></div>'
            tpl, parts, bodycls = TPL.get(r, 't-concept wide'), [host], ''
            st = f"stage:'{hid}:{stage}',"
            fr = f"{{{st}label:'{stage}',t:0.1}}"
            if r == 'hook':
                parts.append(f'<div class="stack card band" data-zoom="none"><p class="line" data-zoom="none">{label}<br>{TWO}</p></div>')
            elif r == 'launch':
                parts.append(f'<div class="card band fband" data-zoom="none"><div class="stack"><p class="line" data-zoom="none">{label}<br>{TWO}</p></div>{caps(hid, ks)}</div>')
            elif r == 'ex':
                parts = [f'<div class="leftcol"><div class="stack">{host}</div>{caps(hid, ks)}</div>',
                         f'<div class="acc"><div class="card" data-zoom="none"><p class="tag">Bench</p><p>{label}: the steps card stands in this column.</p></div></div>']
            elif r == 'sum':
                bodycls = ' s12g'
                parts = [f'<div class="pcol">{host}{caps(hid, ks)}</div>',
                         f'<div class="acc"><div class="card" data-zoom="none"><p class="tag">Bench</p><p>{label}: the review table stands in this column.</p></div></div>']
            else:
                shows = [f'{sid}-b11'] + ([f'{sid}-side'] if r == 'sbw' else [])
                parts.append(f'<div class="ptrow rows b11" id="{sid}-b11"><div class="stack"><p class="caprow" data-zoom="none">{label}</p></div>{caps(hid, ks)}</div>')
                if r == 'sbw':
                    parts.append(f'<div class="sidecol col acc up11 w600" id="{sid}-side"><div class="card" data-zoom="none"><p class="tag">Bench</p><p>{label}: the cards stand in this column.</p></div></div>')
                fr = f"{{show:{shows!r},{st}label:'{stage} ({r})',t:0.1}}"
            body = '\n    '.join(parts)
            out.append(f'''<section class="slide {tpl}" id="{sid}" data-title="Bench: {label}" data-sec="Step 01 bench" data-ref="{typ}">
  <h2>{typ}: {stage}</h2>
  <div class="body{bodycls}">
    {body}
  </div>
  <script>Deck.frames('{sid}',[{fr}]);</script>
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
