# Writes scratch.html: the Lesson 9.2 animation bench (brief 01 B1 to B3), one scratch slide per stage of every animation in brief B1's
# order (44 stages: swap 14, shelf 3, jar 6, oxy 6, tiles 15), each in the room the deck gives it (the hook with its band; the launch with
# its band; a wide concept slide's picture over its band, b10 (one caption row) for the word tiles, b11 (one caption row and one
# model-caption row) for the rest; slide 13's picture over the
# review table; slide 19's left column with its caption under it); a stage the deck shows in two rooms gets a slide per room. The model
# captions stand in the band as the deck's do (p.simcap[data-cap], filled by the animation). Copied from parts/lessons/9-1/gen_scratch.py
# and adapted. Run by build.py 9 2 --scratch; never part of a repo build.
import os

ORDER = [
    ('swap', ['make/word', 'make/swap', 'ride/word', 'ride/swap', 'back/word', 'back/swap', 'chloride/word', 'chloride/cut', 'chloride/swap',
              'nitrate/word', 'nitrate/cut', 'nitrate/swap', 'roots/words', 'roots/swap']),
    ('shelf', ['bottles', 'names', 'diff']),
    ('jar', ['hcl/gas', 'hcl/water', 'hcl/names', 'nh3/bottle', 'nh3/inside', 'nh3/label']),
    ('oxy', ['ions/no3', 'ions/no2', 'ions/so', 'acetic/start', 'acetic/ring', 'acetic/pass']),
    ('tiles', ['so4/ions', 'so4/snap', 'so4/formula', 'po4/ions', 'po4/snap', 'po4/formula', 'ca/ions', 'ca/snap', 'ca/formula', 'ca/paren',
               'fe/fe2', 'fe/ask', 'fe/fe3', 'cu/ask', 'cu/name']),
]
assert sum(len(s) for _, s in ORDER) == 44
# the deck's rooms per stage (gen_slides.py): slide 2 the hook; 3 the launch; 6, 8, 10 b10 (word tiles, no model caption); 7, 9, 12, 15,
# 16, 17, 18 b11; 13 the summary's picture; 19 the example's left column
def rooms(typ, st):
    if typ == 'swap':
        return ['hook'] if st.split('/')[0] in ('make', 'ride', 'back') else ['b10']
    if typ == 'shelf':
        return ['launch', 's13'] if st == 'diff' else ['launch']
    if typ == 'tiles':
        return ['ex'] if st.split('/')[0] in ('po4', 'cu') else ['b11']
    return ['b11']
def capk(typ):
    return [] if typ == 'swap' else [0]
def caps(host, ks):
    return ''.join(f'<p class="simcap lbl" data-cap="{host}" data-k="{k}" data-zoom="none"></p>' for k in ks)
# the deck's caption row for each stage (plan section 5), so the bench's band is as full as the deck's
CAPS = {
    'swap': {'make/word': 'Add -ing to make.', 'make/swap': 'Drop the e, add -ing: making.', 'ride/word': 'Use the same rule on ride.', 'ride/swap': 'riding',
             'back/word': 'Work back from smiling. What was the word?', 'back/swap': 'smile: the e comes back.',
             'chloride/word': 'In water, HCl forms chloride ions: chlor + ide.', 'chloride/cut': 'Drop -ide.', 'chloride/swap': 'hydro + chlor + ic + acid: hydrochloric acid.',
             'nitrate/word': 'In water, HNO₃ forms nitrate ions: nitr + ate.', 'nitrate/cut': 'Drop -ate. Which ending goes on?', 'nitrate/swap': 'nitr + ic + acid: nitric acid.',
             'roots/words': 'Sulfate, sulfite and phosphate.', 'roots/swap': 'Sulfuric, sulfurous and phosphoric acid.'},
    'shelf': {'bottles': 'Two bottles stand side by side on a stockroom shelf.', 'names': 'HNO₃ is nitric acid. HNO₂ is nitrous acid.',
              'diff': 'One O fewer, and a different ending: -ic and -ous.'},
    'jar': {'hcl/gas': 'A cylinder of pure HCl. At room temperature it is a gas.', 'hcl/water': 'In water, HCl forms H₃O⁺ and Cl⁻ ions.',
            'hcl/names': 'HCl(g) is hydrogen chloride. HCl(aq) is hydrochloric acid.', 'nh3/bottle': 'An old bottle of ammonia solution, with an old label.',
            'nh3/inside': 'Most of the dissolved ammonia stays as NH₃ molecules.', 'nh3/label': 'Its solution is aqueous ammonia, NH₃(aq).'},
    'oxy': {'ions/no3': 'Nitrate, NO₃⁻, gives nitric acid, HNO₃.', 'ions/no2': 'Nitrite, NO₂⁻, gives nitrous acid, HNO₂.',
            'ions/so': 'Sulfite, SO₃²⁻, has one O fewer than sulfate, SO₄²⁻.', 'acetic/start': 'Acetic acid, CH₃COOH, is the acid in vinegar.',
            'acetic/ring': 'The H on the O is the acidic H.', 'acetic/pass': 'It passes to water. The rest is acetate, C₂H₃O₂⁻.'},
    'tiles': {'so4/ions': 'Sulfuric acid comes from sulfate, SO₄²⁻: two sockets.', 'so4/snap': 'Two H⁺ fill the two sockets. The rows match.',
              'so4/formula': 'H₂SO₄: 2(+1) + (−2) = 0.', 'po4/ions': '', 'po4/snap': '', 'po4/formula': '',
              'ca/ions': 'Calcium forms Ca²⁺: two + studs.', 'ca/snap': 'Two OH⁻ tiles. The rows match.', 'ca/formula': 'Ca(OH)₂ is calcium hydroxide.',
              'ca/paren': 'Without parentheses, CaOH₂ would mean one O and two H.', 'fe/fe2': 'Fe²⁺ and two OH⁻: Fe(OH)₂, iron(II) hydroxide.',
              'fe/ask': 'Fe(OH)₃ has three OH⁻. What is iron\'s charge?', 'fe/fe3': 'So iron is Fe³⁺: iron(III) hydroxide.', 'cu/ask': '', 'cu/name': ''},
}
def band(sid, cls, label, host, ks, cap=''):
    rows = int(cls[1])
    cp = f'<div class="stack"><p class="caprow" data-zoom="none">{cap or label}</p></div>' if rows else ''
    return f'<div class="ptrow rows {cls}" id="{sid}-{cls}">{cp}{caps(host, ks)}</div>'
# slide 13's review table as the deck prints it (its room under the picture)
S13T = '''<table class="tbl rvw" data-zoom="none"><thead><tr><th>Anion ending</th><th>Acid name</th><th>Example</th></tr></thead><tbody>
<tr><td>-ide</td><td>hydro- + root + -ic acid</td><td>chloride → hydrochloric acid, HCl(aq)</td></tr><tr><td>-ate</td><td>root + -ic acid</td><td>sulfate → sulfuric acid, H₂SO₄</td></tr>
<tr><td>-ite</td><td>root + -ous acid</td><td>sulfite → sulfurous acid, H₂SO₃</td></tr></tbody></table>'''
out = ['<main id="stage">\n<div id="prog"><i></i></div>\n']
n = 0
def tplOf(r):
    return {'hook': 't-hook', 'launch': 't-launch', 'ex': 't-example w58', 's13': 't-summary s13'}.get(r, 't-concept wide')
for typ, stages in ORDER:
    for stage in stages:
        for gi, r in enumerate(rooms(typ, stage)):
            n += 1
            sid = 'x%02d' % n
            hid = f'{sid}-sim'
            ks = capk(typ)
            label = f'{typ} · {stage}' + (f' ({r})' if gi else '')
            host = f'<div class="sim" id="{hid}" data-sim="{typ}" aria-label="{typ} at the stage {stage}"></div>'
            tpl, parts = tplOf(r), [host]
            cap = CAPS[typ].get(stage, '') or label
            if r == 'hook':
                parts.append(f'<div class="stack card band" data-zoom="none"><p class="line" data-zoom="none">{cap}<br>a second line, as the deck\'s card takes</p></div>')
            elif r == 'launch':
                parts.append(f'<div class="card band fband" data-zoom="none"><div class="stack"><p class="line" data-zoom="none">{cap}</p></div>{caps(hid, ks)}</div>')
            elif r == 'ex':
                parts = [f'<div class="leftcol"><div class="stack">{host}</div>{caps(hid, ks)}</div>', f'<div class="col acc"><div class="card" data-zoom="none"><p class="tag">Bench</p><p>{label}</p></div></div>']
            elif r == 's13':
                parts = [f'<div class="s13top"><div class="s13pic">{host}{caps(hid, ks)}</div></div>', S13T]
            else:
                parts.append(band(sid, r, label, hid, ks, cap))
            fr = f"{{stage:'{hid}:{stage}',label:'{stage}',t:0.1}}"
            body = '\n    '.join(parts)
            out.append(f'''<section class="slide {tpl}" id="{sid}" data-title="Bench: {label}" data-sec="Step 01 bench" data-ref="{typ}">
  <h2>{typ}: {stage}</h2>
  <div class="body">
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
