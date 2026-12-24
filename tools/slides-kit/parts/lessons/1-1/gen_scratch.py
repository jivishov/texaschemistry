# Writes scratch.html: the Lesson 1.1 animation bench, one scratch slide per stage of every animation (brief 01, A1's order: 36 stages).
# Each slide holds one host in the template and the rooms the deck gives that stage: the hook over its band; the launch over its band;
# a wide concept slide beside its side column (640 px, or 540 or 500 where the slide narrows it: cls n540, n500) or over the check
# band of slides 6 and 9 (.ptrow.ckb, 320 px, the side column hidden); t-example w58's left column, full height (the I do and the we
# do) or over the you do's block. A label names the animation and the stage; frame 0 sets the stage; a stage the deck shows in more
# than one room gets one frame per room (frame 0 the first), and a room of another template gets its own scratch slide right after.
# Copied from parts/lessons/6-6/gen_scratch.py and adapted. Run by build.py 1 1 --scratch; never part of a repo build.
import os

ORDER = [
    ('phone', ['am', 'noon', 'warm']),
    ('aquarium', ['day1', 'day5', 'ask']),
    ('studies', ['desc', 'comp', 'exp']),
    ('jarTest', ['setup', 'iv', 'dv', 'ctrl', 'control', 'window', 'sun', 'days', 'results', 'trend']),
    ('lawTheory', ['law', 'inside', 'theory']),
    ('safetyLab', ['scene', 'equip', 'hazards']),
    ('sds', ['grid', 's2', 's9', 's4']),
    ('ghs', ['nine', 'corrosion', 'ethanol']),
    ('plan', ['warm', 'pour', 'gear', 'tank']),
]
assert sum(len(s) for _, s in ORDER) == 36
# the deck's rooms per stage (gen_slides.py): side = the 640 px column, side540 and side500 the narrowed ones, band the check band
ROOMS = {
    'phone': {'*': ['hook']},
    'aquarium': {'day1': ['launch'], 'day5': ['launch', 'side', 'band'], 'ask': ['side']},
    'studies': {'exp': ['side', 'band'], '*': ['side']},
    'jarTest': {'*': ['side']},
    'lawTheory': {'*': ['side']},
    'safetyLab': {'hazards': ['side540', 'side'], '*': ['side540']},
    'sds': {'*': ['side']},
    'ghs': {'nine': ['side500', 'side'], '*': ['side500']},
    'plan': {'tank': ['exy'], '*': ['ex']},
}
def rooms(typ, st):
    R = ROOMS[typ]
    return R.get(st, R.get('*'))
TWO = 'a second line, as the deck\'s longest lines take'
NARROW = {'side': '', 'side540': 'n540', 'side500': 'n500'}

out = ['<main id="stage">\n<div id="prog"><i></i></div>\n']
n = 0
def tplOf(r):
    return {'hook': 't-hook', 'launch': 't-launch', 'ex': 't-example w58', 'exy': 't-example w58'}.get(r, 't-concept wide')
for typ, stages in ORDER:
    for stage in stages:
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
            side = f'<div class="sidecol col acc blk" id="{sid}-side"><div class="card" data-zoom="none"><p class="tag">Bench</p><p>{label}</p></div></div>'
            ckb = f'<div class="ptrow ckb blk" id="{sid}-ckb"><div class="card" data-zoom="none"><p class="tag">Bench</p><p>{label}: the check band of slides 6 and 9</p></div></div>'
            for i, r in enumerate(R):
                st = f"stage:'{sid}-sim:{stage}'," if i == 0 else ''
                if r == 'hook':
                    parts.append(f'<div class="stack card band" data-zoom="none"><p class="line" data-zoom="none">{label}<br>{TWO}</p></div>')
                    fr.append(f"{{{st}label:'{stage}',t:0.1}}")
                elif r == 'launch':
                    parts.append(f'<div class="card band" data-zoom="none"><div class="stack"><p class="line" data-zoom="none">{label}<br>{TWO}</p></div></div>')
                    fr.append(f"{{{st}label:'{stage}',t:0.1}}")
                elif r in ('ex', 'exy'):
                    under = '<div class="card" data-zoom="none" style="flex:0 0 222px"><p class="tag">Bench</p><p>the you do\'s prompt, bank and timer</p></div>' if r == 'exy' else ''
                    parts = [f'<div class="leftcol">{host}{under}</div>', f'<div class="acc"><div class="card" data-zoom="none"><p class="tag">Bench</p><p>{label}</p></div></div>']
                    fr.append(f"{{{st}label:'{stage}',t:0.1}}")
                elif r == 'band':
                    fr.append(f"{{show:['{sid}-ckb'],hide:['{sid}-side'],{st}label:'{stage} (band)',t:0.1}}")
                else:
                    fr.append(f"{{show:['{sid}-side'],{st}cls:{{'{sid}-side':'{NARROW[r]}'}},label:'{stage} ({r})',t:0.1}}")
            if tpl == 't-concept wide':
                parts += ([ckb] if 'band' in R else []) + [side]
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
