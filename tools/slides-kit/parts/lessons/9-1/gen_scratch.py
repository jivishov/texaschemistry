# Writes scratch.html: the Lesson 9.1 animation bench (brief 01 B1 to B3), one scratch slide per stage of every animation in brief B1's
# order (44 stages: catch 3, cloud 4, tests 5, lamp 4, pass 28), each in the room the deck gives it (the hook; the launch with its band;
# a wide concept slide's picture over its band b<C><M>, C caption-row lines and M model-caption lines; slide 13's picture over the
# review table; slide 19's left column with its caption under it); a stage the deck shows in two rooms gets a frame per room (frame 0
# the first; a room of another template gets its own scratch slide right after). The model captions stand in the band as the deck's
# do (p.simcap[data-cap], filled by the animation). Copied from parts/lessons/7-1/gen_scratch.py and adapted. Run by build.py 9 1
# --scratch; never part of a repo build.
import os

ORDER = [
    ('catch', ['still', 'pass', 'back']),
    ('cloud', ['bottles', 'gases', 'cloud', 'solid']),
    ('tests', ['two', 'blue', 'red', 'zinc', 'carb']),
    ('lamp', ['acid', 'base', 'sugar', 'ions']),
    ('pass', ['hcl/start', 'hcl/pass', 'hcl/ions', 'naoh/crystal', 'naoh/apart', 'ba/start', 'ba/apart', 'gas/start', 'gas/pass', 'gas/ions',
              'gas/solid', 'gas/sum', 'nh3w/start', 'nh3w/pass', 'nh3w/ions', 'nh3w/back', 'hf/start', 'hf/roles', 'hf/pass', 'hf/pairs', 'hf/back',
              'ww/start', 'ww/pass', 'ww/ions', 'hco3/start', 'hco3/pass', 'mea/start', 'mea/pass']),
]
assert sum(len(s) for _, s in ORDER) == 44
# the deck's rooms per stage (gen_slides.py): slide 2 the hook, 3 the launch, 6 7 8 9 11 12 16 18 b11, 15 b11 (hf/start beside the
# rule card in the side column), 13 the summary, 19 the example's left column
ROOMS = {
    'catch': {'*': ['hook']}, 'cloud': {'*': ['launch']}, 'tests': {'*': ['b11']}, 'lamp': {'*': ['b11']},
    'pass': {'gas/sum': ['s13'], 'hf/start': ['side'], 'hf/roles': ['b11'], 'hf/pass': ['b11'], 'hf/pairs': ['b11'], 'hf/back': ['b11'],
             'hco3/start': ['ex'], 'hco3/pass': ['ex'], 'mea/start': ['ex'], 'mea/pass': ['ex'], '*': ['b11']},
}
def rooms(typ, st):
    R = ROOMS[typ]
    return R.get(st, R.get('*'))
def capk(typ):
    return [] if typ == 'catch' else [0]
def caps(host, ks):
    return ''.join(f'<p class="simcap lbl" data-cap="{host}" data-k="{k}" data-zoom="none"></p>' for k in ks)
LONG = 'and a second caption line under it, as the deck\'s longest caption rows take on their slides'
# the deck's caption row for each stage (plan section 5; the shortest where a stage stands on two slides), so the bench's band is as
# full as the deck's and its emptiness reads as the deck's
CAPS = {
    'catch': {'still': 'One player has the ball.', 'pass': 'The ball moved. The players stayed.', 'back': 'Yes: the second player passes it back.'},
    'cloud': {'bottles': 'A fume hood holds two open bottles, a short distance apart.', 'gases': 'Invisible gases escape: hydrogen chloride and ammonia.',
              'cloud': 'A white cloud appears where they meet.', 'solid': 'It settles as a fine white solid: ammonium chloride.'},
    'tests': {'two': 'Two clear solutions. Which is acidic? Never taste: test instead.', 'blue': 'Blue litmus turns red: solution 1 is acidic.',
              'red': 'Red litmus turns blue: solution 2 is basic.', 'zinc': 'Zinc in the acidic solution gives hydrogen gas.',
              'carb': 'A carbonate in the acidic solution gives carbon dioxide gas.'},
    'lamp': {'acid': 'Hydrochloric acid: the bulb lights.', 'base': 'Sodium hydroxide solution: the bulb lights too.', 'sugar': 'Sugar water: the bulb stays dark.',
             'ions': 'Acid and base: ions. Sugar water: whole molecules.'},
    'pass': {'hcl/start': 'A model: one HCl molecule beside one water molecule.', 'hcl/pass': "The H⁺ leaves the Cl and bonds to the water's O.",
             'hcl/ions': 'HCl had no ions. In water it forms H₃O⁺ and Cl⁻ (ionization).', 'naoh/crystal': 'Solid sodium hydroxide: its Na⁺ and OH⁻ ions are already there.',
             'naoh/apart': 'In water the ions separate (dissociation). Each NaOH adds one OH⁻.', 'ba/start': 'One formula unit of barium hydroxide, Ba(OH)₂.',
             'ba/apart': 'Ba(OH)₂ → Ba²⁺ + 2OH⁻: two OH⁻ from each unit.', 'gas/start': 'Back to the white cloud: HCl and NH₃ meet as gases.',
             'gas/pass': 'HCl gives its H⁺ to NH₃.', 'gas/ions': 'Now there are two ions: NH₄⁺ and Cl⁻.', 'gas/solid': 'The ions pack into the white solid, ammonium chloride.',
             'gas/sum': 'Follow the H⁺.', 'nh3w/start': 'Ammonia in water: one NH₃ beside one water molecule.', 'nh3w/pass': 'The water gives its H⁺ to NH₃.',
             'nh3w/ions': 'NH₄⁺ forms, and the water is left as OH⁻.', 'nh3w/back': 'At any moment, only a small fraction of NH₃ holds an extra H⁺.',
             'hf/start': 'A model: HF beside one water molecule.', 'hf/roles': 'HF is the acid; H₂O is the base.', 'hf/pass': 'The H⁺ moves from HF to H₂O.',
             'hf/pairs': 'Two pairs: HF and F⁻; H₂O and H₃O⁺.', 'hf/back': 'Passed back: H₃O⁺ gives, and F⁻ takes.',
             'ww/start': 'One water molecule beside another.', 'ww/pass': 'One water molecule gives an H⁺ to the other.',
             'ww/ions': 'H₂O + H₂O ⇌ H₃O⁺ + OH⁻: equal amounts form.', 'hco3/start': '', 'hco3/pass': '', 'mea/start': '', 'mea/pass': ''},
}
def band(sid, cls, label, host, ks, cap=''):
    rows = int(cls[1])
    t = (cap or label) if rows == 1 else (cap if cap and len(cap) > 60 else f'{cap or label}, {LONG}')
    cap = f'<div class="stack"><p class="caprow" data-zoom="none">{t}</p></div>' if rows else ''
    return f'<div class="ptrow rows {cls}" id="{sid}-{cls}">{cap}{caps(host, ks)}</div>'
# slide 13's review table as the deck prints it (its room under the picture)
S13T = '''<table class="tbl rvw" data-zoom="none"><thead><tr><th>Reaction</th><th>Acid (gives H⁺)</th><th>Base (takes H⁺)</th><th>Arrhenius?</th></tr></thead><tbody>
<tr><td>HCl + H₂O</td><td>HCl</td><td>H₂O</td><td>HCl: acid</td></tr><tr><td>NH₃ + H₂O</td><td>H₂O</td><td>NH₃</td><td>NH₃: base, not explained</td></tr>
<tr><td>HCl(g) + NH₃(g)</td><td>HCl</td><td>NH₃</td><td>does not apply</td></tr></tbody></table>'''
out = ['<main id="stage">\n<div id="prog"><i></i></div>\n']
n = 0
def tplOf(r):
    return {'hook': 't-hook', 'launch': 't-launch', 'ex': 't-example w58', 's13': 't-summary s13'}.get(r, 't-concept wide')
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
            ks = capk(typ)
            label = f'{typ} · {stage}' + (f' ({R[0]})' if gi else '')
            host = f'<div class="sim" id="{hid}" data-sim="{typ}" aria-label="{typ} at the stage {stage}"></div>'
            tpl, parts, fr = tplOf(R[0]), [host], []
            bands = []
            for i, r in enumerate(R):
                st = f"stage:'{hid}:{stage}'," if i == 0 else ''
                if r == 'hook':
                    parts.append(f'<div class="stack card band" data-zoom="none"><p class="line" data-zoom="none">{CAPS[typ][stage]}<br>a second line, as the deck\'s card takes</p></div>')
                    fr.append(f"{{{st}label:'{stage}',t:0.1}}")
                elif r == 'launch':
                    parts.append(f'<div class="card band fband" data-zoom="none"><div class="stack"><p class="line" data-zoom="none">{CAPS[typ][stage]}<br>a second line<br>a third line, as the deck\'s card takes</p></div>{caps(hid, ks)}</div>')
                    fr.append(f"{{{st}label:'{stage}',t:0.1}}")
                elif r == 'ex':
                    parts = [f'<div class="leftcol"><div class="stack">{host}</div>{caps(hid, ks)}</div>', f'<div class="col acc"><div class="card" data-zoom="none"><p class="tag">Bench</p><p>{label}</p></div></div>']
                    fr.append(f"{{{st}label:'{stage}',t:0.1}}")
                elif r == 's13':
                    parts = [f'<div class="s13pic">{host}{caps(hid, ks)}</div>', S13T]
                    fr.append(f"{{{st}label:'{stage}',t:0.1}}")
                elif r == 'side':
                    # beside the 691 px side column the band is hidden (7.1's side frames): the rule card, the caption row and the
                    # model caption stand in the column (slide 15's hf/start beside its rule card)
                    fr.append(f"{{show:['{sid}-side'],{st}label:'{stage} (side)',t:0.1}}")
                else:
                    cls = r
                    if cls not in bands: bands.append(cls)
                    hides = [f'{sid}-{b}' for b in bands if b != cls]
                    h = f"hide:{hides!r}," if i and hides else ''
                    fr.append(f"{{show:['{sid}-{cls}'],{h}{st}label:'{stage} ({r})',t:0.1}}")
            if tpl == 't-concept wide':
                parts += [band(sid, b, label, hid, ks, CAPS[typ].get(stage, '')) for b in bands]
                if 'side' in R:
                    parts.append(f'<div class="sidecol col acc" id="{sid}-side"><div class="card rule" data-zoom="none"><p class="tag">Rule</p><p>Compare each reactant with the product it becomes.</p><p>One H fewer, charge one lower: it gave the H⁺, so it is the acid.</p><p>One H more, charge one higher: it took the H⁺, so it is the base.</p></div><p class="caprow" data-zoom="none">{CAPS[typ].get(stage, label)}</p>{caps(hid, ks)}</div>')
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
