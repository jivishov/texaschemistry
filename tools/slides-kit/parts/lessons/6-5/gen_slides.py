# Generates slides.html: the 26 slides of Lesson 6.5, Four balloons: limiting reactants (workshop/plan/6-5.md revision 2, section 5).
# Run by build.py 6 5. Helpers copied and adapted from parts/lessons/6-4/gen_slides.py (6.4's pattern; lessons never import each other).
# Each animation is placed in the rooms the scratch bench proved for its stage (gen_scratch.py rooms()): the hook; the launch with the
# flasks' band; a wide concept slide's picture over its band (f3 the flasks' band: a caption line, the simulation caption, the badge; p5
# and p4 the particle model's bands: a caption line, the model's caption lines, the badge; e1 one caption line; d1 two); beside the
# 691 px side column (burn/*, co2/result, ch4/result), or beside it with the host's class nb (trap/*, eq/*, vol/f2: a check and its answer
# whose subject showed its badge earlier on the slide); slide 13's grid; slide 19's column. A card or rule card that follows a picture
# with no benched side room covers the picture area (pcover, the picture hidden), as 6.4 covered its pictures with a rule taught first.
import json, os, re, html as H
OUT = os.path.join(os.path.dirname(__file__), 'slides.html')
def js(v): return json.dumps(v, ensure_ascii=False)
# minutes per frame (RULES 9: about 0.25 per reveal, a check and a rule card about a minute each, timers at least their minutes); each
# slide sums to the plan's minutes; budget.json holds the sums (period 1 44.5, period 2 45.75)
TIMES = {
 's01':[0.5], 's02':[0.25,0.5,0.25,0.5,0.5,0.5], 's03':[0.25,0.25,0.5,0.25,0.25,0.5,0.25,0.25,1.0], 's04':[0.5,0.75,0.75],
 's05':[0.5,0.75,0.75,0.5],
 's06':[0.25,0.5,0.5,0.5,1.0,1.0,0.5], 's07':[0.25,0.25,0.5,0.75,0.25,1.0,1.0,0.5], 's08':[1.0,0.15,0.7,0.15,1.0,0.25,0.15,0.6],
 's09':[1.0,0.25,0.25,0.25,0.25,0.25,1.0,1.0,0.5], 's10':[0.25,0.5,0.5,0.5,1.0,1.0,0.5], 's11':[0.25,0.25,0.5,0.5,0.25,1.0,1.0,0.5],
 's12':[1.0,1.5,0.75,0.75], 's13':[0.25,0.5,0.5,0.25,2.0],
 's14':[0.25,1.75,0.15,0.15,0.2], 's15':[0.25,0.5,1.0,0.25,0.25,0.25,0.25,0.5,0.5,1.0,0.25], 's16':[0.5,0.5,0.5,0.5,0.5,1.0,1.0],
 's17':[1.0,0.25,0.5,0.25,0.25,0.25,0.5,1.0,0.5], 's18':[1.0,0.25,0.5,0.25,0.25,1.0,0.25,0.25,0.25],
 's19':[0.25,0.5,0.5,0.25,0.5,0.25,4.0,0.25,0.25,0.25],
 's20':[0.5,0.1,0.1,0.1,0.1,0.1], 's21':[0.2,0.5,1,1.5,0.025,0.025], 's22':[0.2,0.5,1,1.5,0.025,0.025], 's23':[0.2,0.5,1,1.5,0.025,0.025],
 's24':[0.5,0.25,0.25,0.5,0.25,3,0.25,0.25,0.25], 's25':[0.3,0.4,0.4,0.4], 's26':[0.5]}
# every footer fits one line at 1600 x 900: where the runtime's cue "slide N: <whole title>" would leave the section label and the
# reference less than their width, the cue names the next slide by its number and its title's first words
LASTCUE = {}
def frames(sid, fr):
    assert len(TIMES[sid]) == len(fr), (sid, len(TIMES[sid]), len(fr))
    for f, t in zip(fr, TIMES[sid]): f['t'] = t
    if sid in LASTCUE: fr[-1]['cue'] = LASTCUE[sid]
    # the runtime's cue names the next frame by its first shown block's data-label: containers (hosts, bands, covers, the side column)
    # go after the block the frame is about
    for f in fr:
        if isinstance(f.get('show'), list):
            f['show'] = sorted(f['show'], key=lambda i: bool(re.search(r'-(sim|map|row[a-z]?|side|cv2?|cq|cb|cr)$', i)))
    rows = ['{' + ','.join(f"{k}:{js(f[k])}" for k in ['show','hide','stage','cls','timer','focus','label','cue','t','note'] if k in f) + '}' for f in fr]
    return f"<script>Deck.frames('{sid}',[\n    " + ',\n    '.join(rows) + "\n  ]);</script>"
# a quantity never breaks across lines on screen: a number and its unit joined with a non-breaking space (6.1, 6.4; 6.5 adds liters per
# mole and atmospheres)
def nb_text(t):
    t = re.sub(r'(\d\.?) (g/mol|g/mL|L/mol|mol|kg|mL|g|L|°C|atm|min|s|pm)(?![\w/])', r'\1&nbsp;\2', t)
    t = re.sub(r'(\S) ([÷×−]) (\d)', r'\1&nbsp;\2&nbsp;\3', t)
    return t
def nb_html(h):
    out, skip = [], 0
    for part in re.split(r'(<[^>]+>)', h):
        if part.startswith('<'):
            if re.match(r'<(script|aside|svg|style)\b', part): skip += 1
            elif re.match(r'</(script|aside|svg|style)>', part): skip -= 1
            part = re.sub(r'data-fb="([^"]*)"', lambda m: 'data-fb="' + nb_text(m.group(1)) + '"', part)
            out.append(part)
        else:
            out.append(part if skip else nb_text(part))
    return ''.join(out)
# a write-frame blank keeps its punctuation (6.1)
def gapkeep(h):
    return re.sub(r'<span class="gap"></span>([.,;:?!)])', r'<span class="gapk"><span class="gap"></span>\1</span>', h)
# an equation on screen stays on one line or breaks only right after its arrow (6.2's brief 02a item 4; 6.4's eqwrap): each equation in
# the slide's HTML becomes two no-wrap spans (css.css .nw): the left side with its arrow, and the right side with the punctuation after it
EQT = r'(?:\d*(?:[A-Za-z()]|<su[bp]>[^<>]*</su[bp]>)+)'
EQRE = re.compile(rf'(?<!\w)(?<!</sub>)(?<!</sup>)({EQT}(?: \+ {EQT})*) → ({EQT}(?: \+ {EQT})*)([.,:;?!]?)')
def eqwrap(h):
    # attribute values (an aria-label that names an equation) are kept as they are: only the slide's text is wrapped
    keep = []
    def hold(m):
        keep.append(m.group(0)); return f'="\x00{len(keep) - 1}\x00"'
    h = re.sub(r'="[^"]*→[^"]*"', hold, h)
    h = EQRE.sub(lambda m: f'<span class="nw eql">{m.group(1)} →</span> <span class="nw eqr">{m.group(2)}{m.group(3)}</span>', h)
    return re.sub(r'="\x00(\d+)\x00"', lambda m: keep[int(m.group(1))], h)
def slide(sid, cls, title, sec, ref, body, notes, fr):
    per = '1' if int(sid[1:]) <= 13 else '2'
    body = eqwrap(gapkeep(nb_html(body)))
    return f'''<section class="slide {cls}" id="{sid}" data-period="{per}" data-title="{title}" data-sec="{sec}" data-ref="{ref}">
  <h2>{title}</h2>
  <div class="body">
{body}
  </div>
  <aside class="notes">{notes}</aside>
  {frames(sid, fr)}
</section>
'''
def optli(p, opts, right, fb):
    out = ''
    for l, t, f in zip('ABCD', opts, fb or [None] * 4):
        g = f' data-ok="{1 if l == right else 0}" data-fb="{H.escape(f, quote=True)}"' if f is not None else ''
        out += f'<li class="opt" id="{p}-{l.lower()}"{g}><b>{l}</b><span>{t}</span></li>'
    return out
def check(p, q, opts, col, ans, right, fb, extra=''):
    # the plan marks every option list "one row" (col False) or "stacked" (col True); fb: one feedback line per option (the right one is
    # its reason, "Right." first); extra: a line under the question (slide 17's givens, a check's status badge). The list's id lets an
    # answer frame stack a one-row list when the check steps back to the 691 px column (slide 16)
    L = 'col' if col else 'row'
    return f'''      <div class="card check" id="{p}-check" data-label="check">
        <p class="tag">Check</p>
        <p class="q" id="{p}-q">{q}</p>{extra}
        <ol class="opts{' col1' if col else ''}" id="{p}-opts" data-lay="{L}">{optli(p, opts, right, fb)}</ol>
        <div class="af"><p class="ans" id="{p}-ans" data-label="answer">{ans}</p><p class="fb" aria-live="polite"></p></div>
      </div>'''
def use(i, label, cls='', vb='0 0 120 100'):
    return f'<svg class="{cls}" viewBox="{vb}" role="img" aria-label="{label}"><use href="#{i}"/></svg>'
def card(i, tag, text, lab, cls='', extra=''):
    return f'      <div class="card{(" " + cls) if cls else ""}" id="{i}" data-label="{lab}"><p class="tag">{tag}</p><p>{text}</p>{extra}</div>'
def rail(p, names=('Think','Talk','Write','Self-check','Compare')):
    return '<ol class="rail">' + ''.join(f'<li id="{p}-r{k+1}">{t}</li>' for k, t in enumerate(names)) + '</ol>'
def sim(sid, name, label, extra=''):
    return f'<div class="sim{extra}" id="{sid}" data-sim="{name}" aria-label="{label}"></div>'
def ans_note(right, reason, wrong):
    # the answer frame's note: the right option and its reason, then each wrong option with its feedback
    return f'{right} is right: {reason} ' + ' '.join(f'{l} ({o}): {f}' for l, o, f in wrong)
def F(s):
    # a formula with its subscripts: MgCl2 -> MgCl<sub>2</sub>; a leading coefficient stays as it is
    return re.sub(r'([A-Za-z\)])(\d+)', r'\1<sub>\2</sub>', s)
def EQ(s): return ' → '.join(' + '.join(F(t.strip()) for t in side.split(' + ')) for side in s.split('->'))
O2, CO2, H2O, CH4, H2, MGCL2, MGO = F('O2'), F('CO2'), F('H2O'), F('CH4'), F('H2'), F('MgCl2'), 'MgO'
MGEQ = EQ('Mg + 2HCl -> MgCl2 + H2')
H2EQ = EQ('2H2 + O2 -> 2H2O')
CH4EQ = EQ('CH4 + 2O2 -> CO2 + 2H2O')
MGOEQ = EQ('2Mg + O2 -> 2MgO')
# the caption lines of plan section 4 (B6): the particle model's three (the course's model caption; the rounding line on the f4 stages
# only; the reading's own batch-builder caption, cut) and the flasks' simulation caption (call 19). They are the picture's labels (.lbl,
# --muted, outside the prose budget) and each is a zoom unit (V3: each caption line)
MODEL = 'A model: real reactions involve vastly more particles. The motion is schematic.'
ROUND = 'Each particle stands for 0.0100 mol. So 0.0601 mol is drawn as 0.0600 mol.'
REAL = 'In a real flask, particles are not lined up. They do not react one batch at a time.'
FLASKCAP = 'A simulation: balloon sizes are calculated for 25 °C and 1 atm.'
CAPLAB = {MODEL: 'model caption', ROUND: 'rounding caption', REAL: 'real flask caption', FLASKCAP: 'simulation caption'}
def mcap(t, i): return f'<p class="simcap lbl" id="{i}" data-label="{CAPLAB[t]}" data-zoom="caption">{t}</p>'
# the status badges (plan section 7, wording exact; call 10): --muted with a dashed outline and an icon, outside the canvas. Icons: goggles
# (magnesium and acid), a flame (a fuel), a sun (burning magnesium's light), a gauge (a simulation); the canvas draws the same badges
SV = '<svg viewBox="0 0 34 34" aria-hidden="true">%s</svg>'
K = 'fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"'
IC = {'mg': SV % f'<circle cx="10" cy="18" r="7" {K}/><circle cx="24" cy="18" r="7" {K}/><path d="M15 16h4M3 15 1 12M31 15l2-3" {K}/>',
      'fuel': SV % f'<path d="M17 3c2 6 9 9 9 17a9 9 0 0 1-18 0c0-5 3-7 4-11 1 3 3 4 4 5 1-4 0-7 1-11Z" {K}/>',
      'bright': SV % f'<circle cx="17" cy="17" r="6" {K}/><path d="M17 2v5M17 27v5M2 17h5M27 17h5M6 6l3 3M25 25l3 3M28 6l-3 3M9 25l-3 3" {K}/>',
      'sim': SV % f'<path d="M3 24a14 14 0 0 1 28 0" {K}/><path d="M17 24l7-9" {K}/>'}
SAFE = {'mg': 'Teacher demonstration: eye protection on, no flames near the hydrogen.', 'fuel': 'Fuels burn only in a lab burner or a teacher demonstration.',
        'bright': 'Teacher demonstration only: do not stare at the light.', 'sim': 'Simulation only.'}
# the reading's safety lines, in full, for the notes of each reaction's first frame and the cover
SAFEN = {'mg': 'Safety (the reading\'s box, in full): "The four flasks are a teacher demonstration. Use dilute hydrochloric acid, eye protection and small pieces of magnesium ribbon. Hydrogen burns, so keep the balloons and the flasks away from flames."',
         'fuel': 'Safety (the 6.2 reading): "Fuels are burned only in a lab burner or a teacher demonstration, with eye protection and good air flow."',
         'bright': 'Safety (the 6.2 reading): "Burning magnesium is a teacher demonstration only: its light can harm the eyes, so do not stare at it."',
         'sim': 'The fuel cell is shown as a simulation only: the reading gives it no lab line (plan call 10).'}
def badge(i, k, cls=''):
    return f'<p class="sbadge{(" " + cls) if cls else ""}" id="{i}" data-label="status badge">{IC[k]}{SAFE[k]}</p>'
# captions too short to fill 60% of the slide even at the zoom's 2.2x: not a zoom unit
ZNONE = {}
def band(bid, cls, caps=(), lines=(), bk='mg'):
    # a band under a wide slide's picture (css-65), as the bench built it (gen_scratch.py band()): the frame's caption on its first row
    # (44 px), then the picture's caption lines (34 px), then the status badge on its own row
    cs = ''.join(f'\n      <p class="caprow{(" " + c) if c else ""}" id="{i}" data-label={js(lab)}{ZNONE.get(i, "")}>{t}</p>' for i, t, lab, c in caps)
    st = f'<div class="stack">{cs}\n    </div>' if caps else ''
    ls = ''.join(f'\n    {mcap(t, f"{bid}-m{k}")}' for k, t in enumerate(lines))
    bd = f'\n    <div class="srow">{badge(bid + "-bd", bk)}</div>' if bk else ''
    return f'''    <div class="ptrow rows {cls}" id="{bid}" data-label="caption">{st}{ls}{bd}</div>'''
def caps(p, rows, start=0):
    # rows: (text, label) or (text, label, class)
    return [(f'{p}-p{k+start}', r[0], r[1], r[2] if len(r) > 2 else '') for k, r in enumerate(rows)]
# a big card over a wide slide's picture area (a rule taught first, a card the plan puts after a picture that has no benched side room):
# the hosts stay hidden
def cover(i, inner, lab, cls='pcover'):
    return f'    <div class="{cls}" id="{i}" data-label="{lab}">{inner}</div>'
def bigcard(i, text, lab, cls='prompt', tag=None, extra=''):
    t = f'<p class="tag">{tag}</p>' if tag else ''
    return f'<div class="card {cls}" id="{i}" data-label="{lab}">{t}<p class="big">{text}</p>{extra}</div>'
def rulecard(i, lines, tag='Rule', cls=''):
    return f'<div class="card rule reg{(" " + cls) if cls else ""}" id="{i}" data-label="rule"><p class="tag">{tag}</p>' + ''.join(f'<p class="big">{t}</p>' for t in lines) + '</div>'
GAP = '<span class="gap"></span>'
def chips(xs): return '<p class="chips">' + ''.join(f'<span class="chip"><span>{c}</span></span>' for c in xs) + '</p>'
# the word and mission icons (lesson sprite; ic-ratio and ic-molar adapted from 6.4's, which copied 5.2; the rest new). Colors as the
# legend: grams --warm, moles --accent, coefficients and particle counts --e, factors --muted; atoms in CPK with the symbol on the disc
# (Mg #86b81e, Cl from the shared table, H #f4f4f4); the batch bars an --accent tint, the limiting bar's --ink outline
SPRITE = '''<svg class="sprite" aria-hidden="true" style="position:absolute;width:0;height:0;overflow:hidden"><defs>
<symbol id="ic-next" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M48 30v40l32-20Z" class="f-acc"/></symbol>
<symbol id="ic-back" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M72 30v40L40 50Z" class="f-acc"/></symbol>
<symbol id="ic-blank" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><rect x="34" y="30" width="52" height="34" rx="4" class="f-ink"/><path d="M52 74h16" class="k-ink" stroke-width="5" stroke-linecap="round"/></symbol>
<symbol id="ic-start" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M30 34v-8h10M90 34v-8H80M30 66v8h10M90 66v8H80" fill="none" class="k-acc" stroke-width="5" stroke-linecap="round"/><path d="M52 38v24l20-12Z" class="f-acc"/></symbol>
<symbol id="ic-limit" viewBox="0 0 160 120"><rect x="14" y="20" width="62" height="30" rx="6" class="f-accs k-ink" stroke-width="6"/><rect x="14" y="70" width="128" height="30" rx="6" class="f-accs k-acc" stroke-width="3"/><path d="M90 35h44" class="k-ink" stroke-width="5" stroke-linecap="round" stroke-dasharray="2 9"/></symbol>
<symbol id="ic-excess" viewBox="0 0 160 120"><path d="M30 14h44v20l26 46a12 12 0 0 1-10 18H14A12 12 0 0 1 4 80l26-46Z" class="f-acid k-ink" stroke-width="4" stroke-linejoin="round" transform="translate(28 4)"/><rect x="48" y="88" width="64" height="10" rx="4" class="f-metal k-ink" stroke-width="2"/><circle cx="80" cy="93" r="22" fill="none" class="k-ink" stroke-width="4" stroke-dasharray="6 5"/></symbol>
<symbol id="ic-coef" viewBox="0 0 160 120"><text x="80" y="78" text-anchor="middle" font-size="52" font-weight="700"><tspan class="f-e">2</tspan><tspan class="f-ink">HCl</tspan></text></symbol>
<symbol id="ic-ratio" viewBox="0 0 160 120"><text x="80" y="44" text-anchor="middle" font-size="36"><tspan class="f-e" font-weight="700">1</tspan><tspan class="f-acc"> mol</tspan></text><path d="M14 60h132" class="k-muted" stroke-width="4"/><text x="80" y="100" text-anchor="middle" font-size="36"><tspan class="f-e" font-weight="700">2</tspan><tspan class="f-acc"> mol</tspan></text></symbol>
<symbol id="ic-molar" viewBox="0 0 104 100"><text x="52" y="44" text-anchor="middle" font-size="34" class="f-muted">g/mol</text><path d="M6 64h92l-12 16H18Z" class="f-metal k-ink" stroke-width="3" stroke-linejoin="round"/><path d="M52 80v10M32 94h40" class="k-ink" stroke-width="5" stroke-linecap="round"/></symbol>
<symbol id="ic-findlim" viewBox="0 0 160 120"><rect x="14" y="22" width="70" height="28" rx="6" class="f-accs k-ink" stroke-width="6"/><rect x="14" y="70" width="132" height="28" rx="6" class="f-accs k-acc" stroke-width="3"/></symbol>
<symbol id="ic-prod" viewBox="0 0 160 120"><path d="M70 64h20v14l18 30H52l18-30Z" class="f-acid k-ink" stroke-width="4" stroke-linejoin="round"/><circle cx="80" cy="34" r="28" class="f-bal k-ink" stroke-width="4"/><path d="M72 60h16" class="k-ink" stroke-width="4"/></symbol>
<symbol id="ic-left" viewBox="0 0 160 120"><path d="M58 10h44v20l26 50a12 12 0 0 1-10 18H42a12 12 0 0 1-10-18l26-50Z" class="f-acid k-ink" stroke-width="4" stroke-linejoin="round"/><rect x="54" y="84" width="52" height="10" rx="4" class="f-metal k-ink" stroke-width="2"/><circle cx="80" cy="89" r="24" fill="none" class="k-ink" stroke-width="4" stroke-dasharray="6 5"/></symbol>
</defs></svg>'''

S = []
DQ = 'Why does adding more magnesium stop making a bigger balloon?'
# ---------- 1 cover
S.append(slide('s01','t-cover','Four balloons: limiting reactants','Lesson 6.5','Reading §6.5',f'''    <div class="card dq reg"><p class="tag">Driving question</p><p>{DQ}</p></div>
    <div class="r800">
      <div class="key">{use('ic-next','Next button')}<b>Next</b><span>next step</span></div>
      <div class="key">{use('ic-back','Back button')}<b>Back</b><span>one step back</span></div>
      <div class="key">{use('ic-blank','Blank button')}<b>Blank</b><span>zoom part by part<br>twice fast: blank</span></div>
      <div class="key">{use('ic-start','Start button')}<b>Start</b><span>full screen</span></div>
    </div>''',
 '<b>Driving question.</b> The slides carry the reading\'s question as written (9 words). The blueprint\'s long form, with the phenomenon: '
 '"Four flasks each hold 4.38 g of HCl in dilute acid, and each gets more magnesium than the last. The balloons fill with hydrogen, but the fourth, with the most magnesium, only matches the third." Slide 3 shows it; the exit ticket (slide 24) answers the question. '
 '<b>Order.</b> Unit 6\'s fifth deck. 6.4 added the mole ratio and the grams-to-grams path from the amount of one reactant; 6.5 uses that path with the amounts of two reactants; 6.6 compares the calculated product with what a real experiment collects. '
 '<b>Unit 5 comes first</b> (the teacher\'s word, 2026-12-16): this deck assumes Unit 5 and Lesson 6.4, so it uses moles, molar masses, dimensional analysis and the grams-to-grams path as the reading does. Every molar mass is printed as a given factor, as the reading\'s worked examples do. '
 '<b>Periods.</b> Two periods. Period 1 (slides 1 to 13): the four balloons, limiting and excess reactants, particle batches, amount ÷ coefficient, the smaller-mass trap, equal moles (objectives 6.5.1 and 6.5.2). '
 'Period 2 (slides 14 to 26): the product from the limiting reactant, the excess left over, a gas by its volume, I do, we do, you do, the checkpoints and the exit ticket (objective 6.5.3). '
 '<b>Safety for the whole deck.</b> ' + SAFEN['mg'] + ' The burner (slides 12, 16, 17 and 19\'s we do): ' + SAFEN['fuel'] + ' Burning magnesium (slide 19\'s I do): ' + SAFEN['bright'] + ' '
 'The badges on screen: the flasks, the particle model and the flask problems carry "Teacher demonstration: eye protection on, no flames near the hydrogen."; the burner "Fuels burn only in a lab burner or a teacher demonstration."; burning magnesium "Teacher demonstration only: do not stare at the light."; the fuel cell "Simulation only." (plan call 10). '
 '<b>Models.</b> The four balloons are a drawing with calculated sizes, labeled as a simulation: each balloon\'s volume is its hydrogen × 24.5 L/mol at 25 °C and 1 atm. The particle model is a model: real reactions involve vastly more particles, and the motion is schematic. Its disc sizes are schematic too, in the reading\'s order (Mg largest, then Cl, then H), not to scale (plan call 8). '
 '<b>Honors.</b> The reading\'s Honors box (§6.5.2, the product from each reactant) is in slide 15\'s notes only: never on screen, never assessed. '
 '<b>Sources.</b> OpenStax Chemistry 2e 4.4 (reaction yields: limiting reactants) and 4.3 (reaction stoichiometry); IUPAC CIAAW (the atomic masses); NIST CODATA (the gas constant R, from which 24.5 L/mol at 25 °C and 1 atm is computed: 24.47). '
 '<b>Clicker.</b> Logitech R800: Next = PageDown, Back = PageUp (while zoomed: exit the zoom), Start/stop = F5 then Escape, Blank = period. Blank zooms one part of the slide per press, animation first; '
 'the press after the last part exits; two fast presses on an unzoomed slide blank the screen. Mouse: click an option to mark it right or wrong; click the slide number or the section label for the slide list. '
 'Laptop: N notes, O overview, T theme, Ctrl+P run-sheet.',
 [dict(note='Two periods. Read the driving question aloud; students copy it. Show the four clicker buttons once, so a zoom or a blank screen is on purpose.')]))
# ---------- 2 hook: sandwiches (the reading's analogy; no chemistry)
HL = ['One sandwich takes 2 bread and 1 cheese.','10 bread and 8 cheese. Which runs out first?','One sandwich made. 8 bread and 7 cheese are left.',
      'Five sandwiches. The bread is gone. 3 cheese are left.','The bread runs out first, though there is more of it.']
HLAB = [None,'predict','one sandwich','five sandwiches','which ran out']   # the cue on a predict frame names no outcome
S.append(slide('s02','t-hook','Sandwiches','Hook','Reading §6.5.1 (an analogy)',f'''    {sim('s02-sim','sandwich','Ten bread slices and eight cheese slices in two piles with the recipe 2 bread + 1 cheese makes 1 sandwich; one sandwich forms, then four more; the bread pile is empty and three cheese slices are left.')}
    <div class="stack card band">
''' + '\n'.join(f'      <p class="line" id="s02-l{k}"{(" data-label=" + js(l)) if l else ""}>{t}</p>' for k, (t, l) in enumerate(zip(HL, HLAB))) + '''
      <div class="anl" id="s02-an" data-label="an analogy"><p class="tag">An analogy</p><p class="anlt">It is only partly like a reaction. Particles are not packaged into kits. They react in the ratio of the coefficients.</p></div>
    </div>''',
 'No chemistry yet: the reading\'s own analogy, labeled as an analogy with its limit (plan call 4). Each sandwich takes two slices of bread and one of cheese. Ten bread and eight cheese make five sandwiches; three cheese are left. The bread is limiting, even though there is more of it. '
 'Slide 7 maps the recipe to one batch (two HCl units and one Mg atom, as two bread and one cheese); slide 8 maps the count to count ÷ coefficient (10 ÷ 2 = 5 sandwiches from the bread, 8 ÷ 1 = 8 from the cheese). '
 'The analogy\'s limit is the reading\'s: particles are not packaged into kits; they react in the ratio of the coefficients. Collect hands on the prediction; do not judge. Most say the cheese, the smaller pile: listen for "the smaller pile runs out first".',
 [dict(show='s02-l0',stage='s02-sim:start',focus='s02-sim',note='Two piles: 10 bread and 8 cheese. The recipe: 2 bread + 1 cheese makes 1 sandwich. Read the recipe line aloud.'),
  dict(hide='s02-l0',show='s02-l1',note='Prediction: 10 bread and 8 cheese. Which runs out first? Hands up for bread, then cheese. Count; do not judge. Most pick the cheese, the smaller pile.'),
  dict(hide='s02-l1',show='s02-l2',stage='s02-sim:one',note='One sandwich: two bread and one cheese move together. 8 bread and 7 cheese are left.'),
  dict(hide='s02-l2',show='s02-l3',stage='s02-sim:five',note='Four more sandwiches, one after another: five in all. The bread pile is empty; 3 cheese are left. The prediction\'s answer: the bread.'),
  dict(hide='s02-l3',show='s02-l4',stage='s02-sim:all',note='The chips: bread, used up first; cheese, left over. The bread runs out first, though there is more of it: each sandwich takes two bread. Slide 8 counts this as 10 ÷ 2 = 5.'),
  dict(hide='s02-l4',show='s02-an',note='An analogy, and only partly like a reaction: particles are not packaged into kits. They react in the ratio of the coefficients. Slide 7 shows one batch of the real reaction.')]))
# ---------- 3 launch: four balloons
LL = [('Four flasks of the same acid, 4.38 g of HCl in each. Each flask gets more magnesium.',None),('Which balloon stops growing first?','predict'),
      ('The metal fizzes, and hydrogen inflates the balloons. Flask 1 stops first.','react'),('Which stops next?','predict'),
      ('Flask 2 stops next.','react more'),('Balloon 4 gets the most magnesium. Bigger than balloon 3, the same, or smaller?','predict'),
      ('Balloon 4 has the most magnesium, but it matches balloon 3.','to the end')]
S.append(slide('s03','t-launch','Four balloons','Launch','Reading §6.5 opener',f'''    {sim('s03-sim','flasks','Four flasks of the same acid, 4.38 g of HCl in each, with 0.486, 0.972, 1.94 and 2.92 g of magnesium ribbon; a balloon on each neck fills with hydrogen; flasks 1 and 2 stop first; balloons 3 and 4 end the same size.')}
    <div class="card band fband" id="s03-band"><div class="stack">
''' + '\n'.join(f'      <p class="line" id="s03-l{k}"{(" data-label=" + js(l)) if l else ""}>{t}</p>' for k, (t, l) in enumerate(LL)) + f'''
    </div>
    {mcap(FLASKCAP, "s03-m0")}
    <div class="srow">{badge("s03-bd", "mg")}</div></div>
    <div class="card dq reg" id="s03-dq" data-label="driving question"><p>{DQ}</p></div>
    <div class="qrow" id="s03-st" data-label="write 60 s"><ol class="frames"><li>Adding more magnesium does not help because {GAP}.</li></ol><div class="timer"></div></div>''',
 'The reading\'s opener: "Four flasks hold the same acid, each with 4.38 g of HCl. Each flask gets more magnesium than the one before it. A balloon covers the opening of each flask. The metal fizzes, and hydrogen gas inflates the balloons. The first three balloons grow larger as the magnesium increases. The fourth balloon has the most magnesium, but it matches the third." '
 'Its link, said here: "Lesson 6.4 started from the amount of one reactant. This chapter gives the amounts of both reactants." ' + SAFEN['mg'] + ' '
 'The flasks are a drawing with calculated balloon sizes (a simulation); the equation, Mg + 2HCl → MgCl₂ + H₂, is slide 6\'s. Do not resolve the question here: slides 6 to 18 answer it, and the exit ticket (slide 24) returns to the starter. '
 'Collect two answers to the starter; do not correct. Listen for "the balloons are full" (the blueprint\'s misconception 5) and the item bank\'s "Magnesium stops reacting when the flask gets warm."',
 [dict(show='s03-l0',stage='s03-sim:start',focus='s03-sim',note='Four flasks of the same acid, 4.38 g of HCl in each; the magnesium grows from flask 1 to flask 4 (0.486, 0.972, 1.94, 2.92 g). The balloons are flat. The badge: a teacher demonstration. ' + SAFEN['mg']),
  dict(hide='s03-l0',show='s03-l1',note='Prediction: which balloon stops growing first? Hands up for flask 1, 2, 3 or 4. Count; do not judge.'),
  dict(hide='s03-l1',show='s03-l2',stage='s03-sim:b2',note='The metal fizzes; hydrogen inflates the balloons, all alike at first. Flask 1\'s ribbon is gone and its balloon stops. The prediction\'s answer: flask 1.'),
  dict(hide='s03-l2',show='s03-l3',note='Prediction: which stops next? Hands up.'),
  dict(hide='s03-l3',show='s03-l4',stage='s03-sim:b4',note='Flasks 2 to 4 react on; flask 2\'s ribbon is gone and it stops next.'),
  dict(hide='s03-l4',show='s03-l5',note='Prediction: balloon 4 gets the most magnesium. Will it be bigger than balloon 3, the same, or smaller? Hands up for each. Listen for "more metal, more gas".'),
  dict(hide='s03-l5',show='s03-l6',stage='s03-sim:b6',note='Flasks 3 and 4 react on and stop together: balloon 4 matches balloon 3, and ribbon is left in both. The prediction\'s answer: the same. Do not explain why yet.'),
  dict(hide=['s03-sim','s03-band'],show='s03-dq',note='Read the driving question. Students copy it at the top of the notebook page.'),
  dict(show='s03-st',timer=60,note='Sixty seconds with the reading\'s starter. Collect two answers; do not correct. Listen for "the balloons are full" and "Magnesium stops reacting when the flask gets warm." Slide 24\'s exit ticket returns to this starter.')]))
# ---------- 4 predict now (the reading's anticipation guide ag2, ag5, ag4 as A, B or C; call 9)
def pq(p, n, q, opts, lab, row=False):
    o = ''.join(f'<li class="opt"><b>{l}</b><span>{t}</span></li>' for l, t in zip('ABC', opts))
    return f'      <div class="card check" id="{p}" data-label="{lab}" data-mode="pick"><p class="tag">Question {n}</p><p class="q">{q}</p><ol class="opts{"" if row else " col1"}" data-lay="{"row" if row else "col"}">{o}</ol></div>'
Q1 = 'Does the reactant with the smaller mass always run out first?'
Q2 = 'Equal moles of Mg and HCl. What happens?'
Q3 = 'What sets the amount of product?'
QO1 = ['Yes, less mass is used up sooner','No, not always','Yes, if the equation is balanced']
QO2 = ['They run out together','Mg runs out first','HCl runs out first']
QO3 = ['The reactant that runs out first','The reactant with the larger mass','Either reactant gives the same answer']
S.append(slide('s04','t-routine pn','Predict now','Predict','Reading §6.5 Before you read',f'''    <div class="card prompt"><p>A = 1 finger, B = 2, C = 3.</p></div>
    <div class="pnq">
      <div class="card eqc" id="s04-eq" data-label="the equation"><p class="big">{MGEQ}</p></div>
      <div class="stack top">
{pq('s04-q1',1,Q1,QO1,'question 1')}
{pq('s04-q2',2,Q2,QO2,'question 2')}
{pq('s04-q3',3,Q3,QO3,'question 3')}
      </div>
    </div>''',
 'No answers on this slide. Students keep their letters; slide 24 returns all three answers. The questions are the reading\'s anticipation guide statements ag2, ag5 and ag4 as A, B or C; Q2 reads the equation, drawn once above it. '
 'ag1 ("Adding more of one reactant always makes more product.") and ag3 ("When a reaction stops, some of one reactant can be left over.") are left out: the launch shows both answers (plan call 9).',
 [dict(show='s04-q1',note='Hands up: one finger A, two B, three C. Count and write the counts on the board. Do not react. A mouse click on an option only highlights it; there is no grading on this slide. Listen for "the lighter one is used up first".'),
  dict(hide='s04-q1',show=['s04-eq','s04-q2'],note='Count hands. The equation stays above Q2: one Mg and two HCl. Listen for "equal moles run out together", the blueprint\'s misconception.'),
  dict(hide=['s04-eq','s04-q2'],show='s04-q3',note='Count hands. Listen for "either reactant gives the same answer". Keep the counts for slide 24.')]))
# ---------- 5 targets and words
W = [('ic-limit','limiting reactant','reactivo limitante','the reactant used up first; it sets the amount of product','160 120'),
     ('ic-excess','excess reactant','reactivo en exceso','a reactant with some left over when the reaction stops','160 120'),
     ('ic-coef','coefficient','coeficiente','the number in front of a formula; it counts particles or moles','160 120'),
     ('ic-ratio','mole ratio','relación molar','a factor from two coefficients; it never links grams','160 120'),
     ('ic-molar','molar mass','masa molar','the mass of one mole, in g/mol','104 100')]
WIC = {'ic-limit':'two bars, the shorter outlined in ink','ic-excess':'a flask with magnesium ribbon left on the bottom, ringed','ic-coef':'the formula 2HCl with the 2 in violet',
       'ic-ratio':'the fraction 1 mol over 2 mol','ic-molar':'g/mol above a balance'}
wcs = [f'        <div class="wcard" id="s05-w{k+1}">{use(i,"Icon: "+WIC[i],vb="0 0 "+vb)}<p class="t">{t} <span class="es">({es})</span></p><p class="m">{m}</p></div>' for k,(i,t,es,m,vb) in enumerate(W)]
ICAN = [('6.5.1','describe the limiting reactant and the excess reactant.'),('6.5.2','find the limiting reactant from masses, through moles.'),
        ('6.5.3','find the product and the excess left over.')]
S.append(slide('s05','t-words','Targets and words','Targets','Reading §6.5 Vocabulary',f'''    <div class="stack">
      <div class="card" id="s05-ican" data-label="targets"><p class="tag">I can</p><ul class="ican">
''' + '\n'.join(f'        <li><b>{a}</b><span>{b}</span></li>' for a, b in ICAN) + f'''</ul></div>
      <div class="words w2" id="s05-wa" data-label="words 1 and 2">
{chr(10).join(wcs[:2])}
      </div>
      <div class="words" id="s05-wb" data-label="words 3 to 5">
{chr(10).join(wcs[2:])}
      </div>
    </div>
    <div class="legend" id="s05-leg" data-label="color code"><span><i class="i-g">g</i>grams (mass)</span><span><i class="i-mol">mol</i>moles (amount)</span><span><i class="i-n">#</i>particles (number)</span><span><i class="i-atom">Mg</i>atom (CPK color = element)</span></div>''',
 'The Unit 6 color code, 6.4\'s four legend entries word for word: grams amber, moles blue, particles and coefficients violet (yellow in the dark theme), atoms in CPK colors with the symbol on every disc. '
 'Conversion factors are gray bridges, as in Unit 5 and 6.4. A cancelled unit is struck with a red line; the one unit left is ringed. A gas volume is ink with its unit and "25 °C and 1 atm" (no legend entry, plan call 12). '
 'Which reactant is used up or left over is said by a word chip ("used up", "left over", "runs out first"), never by color alone; the batch bars are a blue tint (an amount in moles), the limiting bar outlined in ink. '
 'The gray dashed badges are safety and status notes, not quantities. Spanish cognates from the unit glossary. Limiting reactant and excess reactant are new in 6.5; coefficient, mole ratio and molar mass come from Lesson 6.1, Lesson 6.4 and Unit 5 (plan call 13).',
 [dict(show='s05-ican',note='Read the three targets. Students copy 6.5.1 to 6.5.3. They rate themselves on slide 25.'),
  dict(hide='s05-ican',show='s05-wa',note='Choral reading: English term, then the Spanish cognate. Limiting reactant: the reactant used up first; it sets the amount of product. Some books call it the limiting reagent (slide 6). Excess reactant: a reactant with some left over when the reaction stops.'),
  dict(hide='s05-wa',show='s05-wb',note='Three words from Lesson 6.1, Lesson 6.4 and Unit 5. A coefficient counts particles or moles. A mole ratio is a factor from two coefficients; it never links grams. Molar mass is read "grams per mole".'),
  dict(show='s05-leg',note='Color code: grams amber, moles blue, particles violet (yellow in the dark theme), atoms in CPK colors with the symbol on every disc.')]))
# ---------- 6 when the bubbling stops (wide; the flasks over their band f3)
S.append(slide('s06','t-concept wide','When the bubbling stops','Limiting reactants','Reading §6.5.1',f'''    {sim('s06-sim','flasks','The four flasks after the reaction: balloons 3 and 4 the same size, ribbon left in flasks 3 and 4; then the status chips: flasks 1 and 2, magnesium used up and HCl left over; flasks 3 and 4, HCl used up and magnesium left over, the leftover ribbon ringed.')}
{band('s06-row','f3',caps('s06',[(f'{MGEQ}. The hydrogen fills the balloon.','the equation'),('Flask 1 has no magnesium left. Flask 4 still has some. What ran out in each?','predict','c40'),
  ('Flasks 1 and 2: the Mg is used up. Flasks 3 and 4: the HCl is used up.','the status chips')]),[FLASKCAP])}
{cover('s06-cv',card('s06-c1','In the flasks','The magnesium chloride stays dissolved. Some magnesium is left unreacted on the bottom.','in the flasks','reg',badge('s06-bd2','mg'))+rulecard('s06-rule',['The reactant used up first is the limiting reactant, or limiting reagent.','It stops the reaction and sets the amount of product.','Any reactant left over is an excess reactant.']),'card')}
{cover('s06-cq',check('s06','The limiting reactant is:',['the reactant with the smallest mass','the reactant left over','the reactant used up first'],True,'C. When it runs out, the reaction stops.','C',
  ['Mass does not determine it. Compare moles divided by coefficients.','The reactant left over is the excess reactant.','Right. When it runs out, the reaction stops.']),'check','pcover pchk')}''',
 'The reading\'s §6.5.1: "Magnesium reacts with hydrochloric acid: Mg + 2HCl → MgCl₂ + H₂. The magnesium chloride stays dissolved, and the hydrogen collects in the balloon. In flasks 1 and 2, the magnesium is used up first. Some HCl remains unreacted in these flasks. In flasks 3 and 4, the HCl is used up first. Some magnesium remains unreacted on the bottom." '
 'The rule card is the reading\'s box cut to 30 words (revision 2): "The reactant used up first is the limiting reactant. Some books call it the limiting reagent. When it is gone, the reaction stops. So the limiting reactant sets the amount of product. A reactant with some left over is an excess reactant." '
 '"Limiting reagent" is named once, here (the blueprint). The check is u65-s1; it stands alone, as its subject is its options; the bank\'s stem ends in an ellipsis, written here with a colon (no ellipsis character on screen). Listen for "the balloons are full".',
 [dict(show=['s06-sim','s06-row','s06-p0'],stage='s06-sim:b6',focus='s06-sim',note='Mg + 2HCl → MgCl₂ + H₂, read "magnesium plus two HCl yields magnesium chloride plus hydrogen". The hydrogen fills the balloon. The four flasks as the launch left them. ' + SAFEN['mg']),
  dict(hide='s06-p0',show='s06-p1',note='Prediction: flask 1 has no magnesium left; flask 4 still has some ribbon. What ran out in each? Students write one word for each flask. Listen for "nothing ran out in flask 4, the balloon is full".'),
  dict(hide='s06-p1',show='s06-p2',stage='s06-sim:left',note='The chips: in flasks 1 and 2 the Mg is used up and HCl is left over; in flasks 3 and 4 the HCl is used up and Mg is left over (ringed). The prediction\'s answer: magnesium ran out in flask 1, HCl in flask 4.'),
  dict(hide=['s06-sim','s06-row'],show=['s06-cv','s06-c1'],note='The reading: the magnesium chloride stays dissolved; some magnesium remains unreacted on the bottom of flasks 3 and 4. The badge stays: these are the demonstration\'s flasks.'),
  dict(hide='s06-c1',show='s06-rule',note='Students copy the rule card. The reactant used up first is the limiting reactant; some books call it the limiting reagent. It stops the reaction and sets the amount of product. Any reactant left over is an excess reactant.'),
  dict(hide='s06-cv',show=['s06-cq','s06-check'],note='Hands up for A, B or C. The check stands alone: its subject is its options.'),
  dict(show='s06-ans',cls={'s06-c':'right','s06-check':'done'},note=ans_note('C','the reactant used up first. When it runs out, the reaction stops.',[('A','the smallest mass','mass does not determine it; compare moles divided by coefficients.'),('B','the reactant left over','the reactant left over is the excess reactant.')]))]))
# ---------- 7 particle batches (wide; the particle model over its band p5)
S.append(slide('s07','t-concept wide','Particle batches','Limiting reactants','Reading §6.5.1',f'''    {sim('s07-sim','batches','A particle model of flask 4: 12 magnesium atoms and 12 HCl units under Reactants left; one batch, one Mg atom and two HCl units, regroups into one MgCl₂ and one H₂ under Products made; five more batches one at a time; six Mg atoms left; the atom tally Mg 12, H 12, Cl 12 at every step.')}
{band('s07-row','p5',caps('s07',[('A model of flask 4: 12 Mg atoms and 12 HCl units.','the model'),('When the HCl runs out, how many Mg atoms are left?','predict'),
  ('One batch: one Mg atom and two HCl units react.','one batch'),('After 6 batches the HCl is gone. Six Mg atoms remain.','the other batches'),('Count the atoms: Mg 12, H 12, Cl 12 at every step.','the tally')]),[MODEL,ROUND,REAL])}
{cover('s07-cv',rulecard('s07-rule',['The coefficients describe one batch: 1 Mg and 2 HCl.','A batch only rearranges atoms. The excess is still there at the end.']),'rule')}
{cover('s07-cq',check('s07','Adding more Mg to flask 4 would:',['make no more hydrogen','make a bigger balloon','make the HCl last longer'],True,'A. HCl is used up already, so extra Mg stays unreacted.','A',
  ['Right. HCl is used up already, so extra Mg stays unreacted.','Only more HCl could make more hydrogen. Mg is already in excess.','The HCl runs out at the same point. Extra Mg is just left over.']),'check','pcover pchk')}''',
 'The reading\'s §6.5.1 "Particle batches": "The coefficients describe one batch of the reaction. In each batch, one magnesium atom and two HCl units react. Picture a model with 12 magnesium atoms and 12 HCl units. The magnesium could make 12 batches. The HCl could make only 6 batches. After 6 batches, the HCl is gone, and six magnesium atoms remain." "Count the atoms of each element at every step. A batch only rearranges the atoms." '
 'The sandwich of slide 2: two bread and one cheese are one batch, as two HCl units and one Mg atom. The model: each particle stands for 0.0100 mol, so flask 4\'s 0.1201 mol is 12 particles of each; the acid\'s 0.0601 mol of magnesium that reacts is drawn as 6 atoms, 0.0600 mol (the blueprint\'s rounding note, on the caption). '
 'The disc sizes are schematic, in the reading\'s order (Mg 66 px, Cl 62 px, H 60 px across), not covalent radii: at the 60 px floor, real radii would make Mg 273 px, and flask 4\'s 24 particles would not fit (plan call 8). Every product atom is one of the reactants\' atoms. '
 'The misconception the check tests (the blueprint\'s misconception 1): "Adding more of one reactant always makes more product." The check is u65-s2; it stands alone (the particle picture takes the slide\'s full width at 60 px discs, so it cannot sit beside a check): its subject, flask 4 after 6 batches, was on screen two frames before. Listen for "the balloons are full".',
 [dict(show=['s07-sim','s07-row','s07-p0'],stage='s07-sim:f4/start',focus='s07-sim',note='A model of flask 4: 12 Mg atoms and 12 HCl units under "Reactants left". Each HCl unit is a Cl disc and an H disc. The tally: Mg 12, H 12, Cl 12. The model captions: real reactions involve vastly more particles; the motion is schematic; each particle stands for 0.0100 mol. ' + SAFEN['mg']),
  dict(hide='s07-p0',show='s07-p1',note='Prediction: slide 6 said the HCl runs out in flask 4. When it does, how many Mg atoms are left? Students write a number. Count; do not judge.'),
  dict(hide='s07-p1',show='s07-p2',stage='s07-sim:f4/b1',note='One batch: one Mg atom and two HCl units move across and regroup into one MgCl₂ and one H₂. The chip: 1 batch. Two bread and one cheese on slide 2; one Mg and two HCl here.'),
  dict(hide='s07-p2',show='s07-p3',stage='s07-sim:f4/b6',note='Five more batches, one after another: the chip steps from 2 batches to 6 batches. After 6 batches the HCl is gone; six Mg atoms remain. The prediction\'s answer: six. A press during a batch finishes it first.'),
  dict(hide='s07-p3',show='s07-p4',stage='s07-sim:f4/tally',note='Count the atoms: Mg 12, H 12, Cl 12, the same at every step. A batch only rearranges atoms. Every product atom was a reactant atom.'),
  dict(hide=['s07-sim','s07-row'],show=['s07-cv','s07-rule'],note='Students copy the rule card: the coefficients describe one batch, 1 Mg and 2 HCl; a batch only rearranges atoms, and the excess is still there at the end.'),
  dict(hide='s07-cv',show=['s07-cq','s07-check'],note='Hands up for A, B or C. Flask 4 after 6 batches was on screen two frames ago: HCl gone, six Mg left. Listen for "more metal, more gas" (the blueprint\'s misconception 1).'),
  dict(show='s07-ans',cls={'s07-a':'right','s07-check':'done'},note=ans_note('A','HCl is used up already, so extra Mg stays unreacted: flask 4 makes no more hydrogen.',[('B','a bigger balloon','only more HCl could make more hydrogen; Mg is already in excess.'),('C','the HCl lasts longer','the HCl runs out at the same point; extra Mg is just left over.')]))]))
# ---------- 8 count the batches (wide; the rule first; the particle model over its band p4)
S.append(slide('s08','t-concept wide','Count the batches','Limiting reactants','Reading §6.5.1 and §6.5.2',f'''{cover('s08-cv',rulecard('s08-rule',['Count the batches each reactant could make: count ÷ coefficient.','Take the smaller. That reactant runs out first.']),'rule')}
    {sim('s08-sim','batches','A particle model with 5 magnesium atoms and 12 HCl units: five batches react and two HCl units are left; then 6 magnesium atoms and 8 HCl units at rest; then four batches react and two magnesium atoms are left.')}
{band('s08-row','p4',caps('s08',[('12 HCl units and 5 Mg atoms. How many batches?','we do'),(f'Mg: 5 batches. HCl: 12 ÷ 2 = 6. Mg runs out after 5.','both counts'),
  ('A flask has 6 Mg atoms and 8 HCl units.','a new flask'),('Mg could supply 6 batches, HCl only 4. Two Mg atoms are left.','its batches')]),[MODEL,REAL])}
{cover('s08-cq',check('s08','A flask has 6 Mg atoms and 8 HCl units. Which runs out first?',['Mg: it has fewer particles','HCl: 8 ÷ 2 = 4 batches','They run out together'],True,'B. Mg could supply 6 batches, HCl only 4. Two Mg atoms are left.','B',
  ['Mg has fewer particles, but each batch needs two HCl.','Right. Mg could supply 6 batches, HCl only 4. Two Mg atoms are left.','Six Mg would need 12 HCl. With only 8, HCl runs out first.']),'check','pcover pchk')}''',
 'The rule card comes from §6.5.1 ("The HCl could make only 12 ÷ 2 = 6 batches") and u65-r3\'s feedback ("Count batches for each reactant and take the smaller."). It is the particle form of 6.5.2\'s method, so the slide sits under 6.5.2 (plan call 17). '
 'We do: u65-r3, "A flask holds 12 HCl units and 5 Mg atoms. How many batches of Mg + 2HCl can react?" Its options and what each misses: 5 batches (right: Mg limits); 6 batches (that is the HCl\'s count, 12 ÷ 2, but the 5 Mg run out first); 12 batches (that counts HCl units as batches; each batch needs two). '
 'The check is u65-s7. It stands alone (the particle picture takes the slide\'s full width): its flask is shown at rest on the frame before; after the answer it returns at rest, and its batches play on the next press. The models\' captions on every particle frame; the rounding line is flask 4\'s only (these are exact counts).',
 [dict(show=['s08-cv','s08-rule'],note='The rule first: count the batches each reactant could make, count ÷ coefficient; take the smaller; that reactant runs out first. Students copy it. The sandwich of slide 2: 10 bread ÷ 2 = 5 sandwiches.'),
  dict(hide='s08-cv',show=['s08-sim','s08-row','s08-p0'],stage='s08-sim:r3/start',focus='s08-sim',note='We do: 12 HCl units and 5 Mg atoms. How many batches? Students say both counts before the press: Mg 5 ÷ 1 = 5, HCl 12 ÷ 2 = 6. ' + SAFEN['mg']),
  dict(hide='s08-p0',show='s08-p1',stage='s08-sim:r3/end',note='Five batches play, one after another. Mg: 5 batches; HCl: 12 ÷ 2 = 6. Mg runs out after 5, and two HCl units are left. The item bank\'s wrong options: 6 batches (the HCl\'s count, but the Mg runs out first) and 12 batches (HCl units counted as batches).'),
  dict(hide='s08-p1',show='s08-p2',stage='s08-sim:s7/ask',note='A new flask at rest: 6 Mg atoms and 8 HCl units. Do not count it aloud: it is the check\'s flask.'),
  dict(hide=['s08-sim','s08-row','s08-p2'],show=['s08-cq','s08-check'],note='Hands up for A, B or C. The question writes the counts. Listen for "fewer particles run out first".'),
  dict(show='s08-ans',cls={'s08-b':'right','s08-check':'done'},note=ans_note('B','HCl: 8 ÷ 2 = 4 batches. Mg could supply 6 batches, HCl only 4. Two Mg atoms are left.',[('A','Mg: fewer particles','Mg has fewer particles, but each batch needs two HCl.'),('C','they run out together','six Mg would need 12 HCl; with only 8, HCl runs out first.')])),
  dict(hide='s08-cq',show=['s08-sim','s08-row','s08-p2'],stage='s08-sim:s7/ask',note='The check\'s flask returns at rest: 6 Mg atoms and 8 HCl units. Ask: how many batches will play?'),
  dict(hide='s08-p2',show='s08-p3',stage='s08-sim:s7/end',note='The check\'s flask plays: four batches, then the HCl is gone and two Mg atoms are left.')]))
# ---------- 9 flask 2, calculated (wide; the rule first; the bars over their band e1)
S.append(slide('s09','t-concept wide','Flask 2, calculated','From masses','Reading §6.5.2',f'''{cover('s09-cv',rulecard('s09-rc',['Real samples have far too many particles to count. So use moles.']),'rule')}
    {sim('s09-sim','limitBars','Flask 2: the equation Mg + 2HCl → MgCl₂ + H₂ over a table of mass, molar mass, amount and amount ÷ coefficient for Mg and HCl, filled one step per press; then one batch bar per reactant, the shorter outlined and marked runs out first; then the check line.')}
{band('s09-row','e1',caps('s09',[('Watch: flask 2 holds 0.972 g Mg and 4.38 g HCl.','watch'),('Mg has the smaller mass. Is that why it runs out first?','predict'),
  ('Step 1. Change each mass to moles.','step 1'),('Step 2. Divide by the coefficient. 0.0400 is smaller: Mg is limiting.','step 2')]),bk=None)}
{cover('s09-cv2',rulecard('s09-rule',['Divide each amount by its coefficient. This tells how many batches it could make.','The smaller result runs out first.']),'rule')}
{cover('s09-cq',check('s09','Which comparison finds the limiting reactant?',['moles ÷ coefficient','grams ÷ coefficient','grams only'],False,'A. The smaller result runs out first.','A',
  ['Right. The smaller result runs out first.','Grams do not count particles. Change each mass to moles first.','Particles react by number, not by mass.']),'check','pcover pchk')}''',
 'The reading\'s §6.5.2: "Real samples contain far too many particles to count, so use moles. First change each mass to moles with its molar mass. Then divide each amount by its coefficient in the equation. This tells how many batches each reactant could make. The reactant with the smaller result runs out first." '
 'The Watch is the reading\'s worked example 1, flask 2: Mg 0.972 ÷ 24.305 = 0.0400 mol, ÷ 1 = 0.0400; HCl 4.38 ÷ 36.46 = 0.1201 mol, ÷ 2 = 0.06007, printed 0.0601. Result: 0.0400 is smaller, so Mg is the limiting reactant. Check: 0.0400 mol Mg needs 0.0800 mol HCl; there is 0.1201 mol, so HCl is left over. '
 'The molar masses are given factors: Mg as the periodic table prints it, 24.305 g/mol; HCl to two decimals, 36.46 g/mol. A result of amount ÷ coefficient counts "moles of batches" (the reading). Slide 6 already said flask 2\'s Mg runs out, so the prediction asks for the reason; slide 10 tests it. '
 'The check line of the Watch is written in the picture itself (plan section 4\'s fl2/check stage), so the band keeps the step-2 caption on that frame. The check is u65-s4; it stands alone, as its subject is its options.',
 [dict(show=['s09-cv','s09-rc'],note='The rule first: real samples have far too many particles to count, so use moles. Students copy it.'),
  dict(hide='s09-cv',show=['s09-sim','s09-row','s09-p0'],stage='s09-sim:fl2/given',focus='s09-sim',note='Watch: flask 2 holds 0.972 g Mg and 4.38 g HCl. The table gives each molar mass: Mg 24.305 g/mol, HCl 36.46 g/mol. ' + SAFEN['mg']),
  dict(hide='s09-p0',show='s09-p1',note='Prediction: Mg has the smaller mass. Is that why it runs out first? Hands up for yes, then no. Listen for "the lighter one is used up first".'),
  dict(hide='s09-p1',show='s09-p2',stage='s09-sim:fl2/mol',note='Step 1: each mass divided by its molar mass. Mg: 0.972 ÷ 24.305 = 0.0400 mol. HCl: 4.38 ÷ 36.46 = 0.1201 mol.'),
  dict(hide='s09-p2',show='s09-p3',stage='s09-sim:fl2/div',note='Step 2: divide by the coefficient. Mg 0.0400 ÷ 1 = 0.0400; HCl 0.1201 ÷ 2 = 0.0601. The bars: the shorter, Mg, runs out first; HCl is left over. The prediction\'s answer: no, the batches decide, not the mass (slide 10 shows a case where the larger mass runs out).'),
  dict(stage='s09-sim:fl2/check',label='the check',note='The reading\'s check, on the picture: 0.0400 mol Mg needs 0.0800 mol HCl. There is 0.1201 mol, so HCl is left over.'),
  dict(hide=['s09-sim','s09-row'],show=['s09-cv2','s09-rule'],note='Students copy the rule card: divide each amount by its coefficient; this tells how many batches it could make. The smaller result runs out first.'),
  dict(hide='s09-cv2',show=['s09-cq','s09-check'],note='Hands up for A, B or C. The check stands alone: its subject is its options.'),
  dict(show='s09-ans',cls={'s09-a':'right','s09-check':'done'},note=ans_note('A','moles ÷ coefficient. The smaller result runs out first.',[('B','grams ÷ coefficient','grams do not count particles; change each mass to moles first.'),('C','grams only','particles react by number, not by mass.')]))]))
# ---------- 10 the fuel cell (wide; the bars over e1; the check beside the trap with the host's class nb)
S.append(slide('s10','t-concept wide','The fuel cell','From masses','Reading §6.5.2',f'''    {sim('s10-sim','limitBars',"The fuel cell, 2H₂ + O₂ → 2H₂O: mass bars for 2.00 g of hydrogen and 10.0 g of oxygen, the oxygen bar five times longer; the table to amount ÷ coefficient; batch bars under the mass bars, the oxygen batch bar shorter and marked runs out first; then the check's fuel cell, 1.00 g of hydrogen and 6.00 g of oxygen.")}
{band('s10-row','e1',caps('s10',[(f'Finish it: a fuel cell gets 2.00 g {H2} and 10.0 g {O2}.','finish it'),(f'{H2} has far less mass. Does it run out first?','predict'),
  (f'{H2}: 2.00 ÷ 2.02 = 0.990 mol. {O2}: 10.0 ÷ 32.00 = ?','step 1'),(f'0.3125 is smaller than 0.495. {O2} is limiting, with five times the mass.','step 2')]),bk=None)}
{cover('s10-cv',rulecard('s10-rule',['A common mistake is to pick the smaller mass. Mass does not count particles.','Hydrogen molecules are very light. So a small mass is many moles.']),'rule')}
    <div class="sidecol col acc" id="s10-side">
{check('s10',f'A fuel cell is fed 1.00 g {H2} and 6.00 g {O2}. Which is limiting?',[f'{H2}, because its mass is smaller.',f'{H2}: 0.495 mol ÷ 2 is smaller than 0.1875 mol.',f'{O2}: 0.1875 mol ÷ 1 is smaller than 0.495 mol ÷ 2 = 0.248.'],True,'C. The larger mass runs out first here. Compare moles ÷ coefficients.','C',
  ['A smaller mass does not mean fewer particles. 1.00 g H₂ is 0.495 mol.','0.495 ÷ 2 = 0.248, which is larger than 0.1875.','Right. The larger mass runs out first here. Compare moles ÷ coefficients.'])}
    </div>''',
 'The Finish it is the reading\'s worked example 2: 2H₂ + O₂ → 2H₂O; H₂ 2.00 ÷ 2.02 = 0.990 mol, ÷ 2 = 0.495; O₂ 10.0 ÷ 32.00 = 0.3125 mol, ÷ 1. Its hint: "Use moles, not grams. The coefficient of O₂ is 1." Its check: "0.3125 is smaller than 0.495, so O₂ is limiting, though it has five times the mass." '
 'The mass bars (amber) are the deck\'s addition; the reading draws the batch bars only. The longer mass bar sits over the shorter batch bar. The reading\'s box "The smaller-mass trap" is the rule card. ' + SAFEN['sim'] + ' '
 'The check is u65-r4, its options as the item bank writes them; the picture draws the equation, so the stem does not repeat it. The badge was shown with the fuel cell earlier on the slide, so the check\'s picture carries none. The misconception (the blueprint\'s 2): "The reactant with the smaller mass runs out first."',
 [dict(show=['s10-sim','s10-row','s10-p0'],stage='s10-sim:fc/given',focus='s10-sim',note='Finish it: a fuel cell gets 2.00 g H₂ and 10.0 g O₂: 2H₂ + O₂ → 2H₂O. The mass bars: oxygen\'s is five times longer. The badge: a simulation only. ' + SAFEN['sim']),
  dict(hide='s10-p0',show='s10-p1',note='Prediction: H₂ has far less mass. Does it run out first? Hands up for yes, then no. Listen for "the lighter one is used up first".'),
  dict(hide='s10-p1',show='s10-p2',stage='s10-sim:fc/mol',note='H₂: 2.00 ÷ 2.02 = 0.990 mol. Students finish O₂: 10.0 ÷ 32.00 = ? The reading\'s hint: use moles, not grams; the coefficient of O₂ is 1.'),
  dict(hide='s10-p2',show='s10-p3',stage='s10-sim:fc/div',note='O₂: 0.3125 mol ÷ 1 = 0.3125. H₂: 0.990 ÷ 2 = 0.495. 0.3125 is smaller, so O₂ is limiting, with five times the mass. The prediction\'s answer: no. The batch bars sit under the mass bars: the longer mass bar has the shorter batch bar.'),
  dict(hide=['s10-sim','s10-row'],show=['s10-cv','s10-rule'],note='Students copy the rule card: a common mistake is to pick the smaller mass; mass does not count particles. Hydrogen molecules are very light, so a small mass is many moles.'),
  dict(hide='s10-cv',show=['s10-check','s10-q','s10-sim','s10-side'],stage='s10-sim:trap/ask',cls={'s10-sim':'nb'},note='Hands up for A, B or C. The picture shows the check\'s fuel cell: the masses, the mass bars and the molar masses only; no division. The badge was shown earlier on the slide.'),
  dict(hide='s10-q',show='s10-ans',stage='s10-sim:trap/div',cls={'s10-c':'right','s10-check':'done'},note='The stem steps back for the answer (the 35-word budget); the picture keeps the givens. ' + ans_note('C','O₂: 0.1875 mol ÷ 1 is smaller than 0.495 mol ÷ 2 = 0.248. The larger mass runs out first here; compare moles ÷ coefficients.',[('A','H₂, the smaller mass','a smaller mass does not mean fewer particles; 1.00 g H₂ is 0.495 mol.'),('B','H₂, 0.495 ÷ 2 misread','0.495 ÷ 2 = 0.248, which is larger than 0.1875.')]))]))
# ---------- 11 flask 4, calculated (wide; the bars over e1; the recall and rule cards cover the picture; the check beside eq/ask)
S.append(slide('s11','t-concept wide','Flask 4, calculated','From masses','Reading §6.5.2',f'''    {sim('s11-sim','limitBars',"Flask 4: the table for 2.92 g of magnesium and 4.38 g of HCl, the two amounts in moles marked equal; then amount ÷ coefficient and the batch bars, the HCl bar shorter and marked runs out first; then the check's table starting from 0.100 mol of each.")}
{band('s11-row','e1',caps('s11',[('Flask 4 in grams: 2.92 g Mg and 4.38 g HCl.','flask 4'),('Step 1. 0.1201 mol Mg and 0.1201 mol HCl: equal.','step 1'),
  ('Equal moles of each. Do they run out together?','predict'),('Step 2. HCl: 0.1201 ÷ 2 = 0.0601. HCl runs out first.','step 2')]),bk=None)}
{cover('s11-cv',card('s11-c1','Recall',"Slide 7's model of flask 4 showed it too: the HCl ran out.",'recall','',badge('s11-bd','mg'))+rulecard('s11-rule',['Equal amounts in moles do not mean equal batches.','Each magnesium atom needs two HCl units. So HCl is used up twice as fast.']),'card')}
    <div class="sidecol col acc" id="s11-side">
{check('s11','A flask has 0.100 mol Mg and 0.100 mol HCl. Which is limiting?',['Neither: equal moles run out together.','HCl, because 0.100 ÷ 2 = 0.0500 is smaller than 0.100 ÷ 1.','Mg, because it has the smaller coefficient.'],True,'B. Equal moles do not mean equal batches. Each Mg atom needs two HCl.','B',
  ['They would run out together only if the coefficients were equal.','Right. Equal moles do not mean equal batches. Each Mg atom needs two HCl.','The smaller coefficient means Mg is used more slowly.'])}
    </div>''',
 'The reading\'s §6.5.2: "Equal amounts in moles do not mean equal batches. Consider 0.100 mol of magnesium and 0.100 mol of HCl. HCl is limiting, because 0.100 ÷ 2 = 0.0500. Each magnesium atom requires two HCl units. So the HCl is used up twice as fast." '
 'Flask 4\'s moles come from the reading\'s §6.5.3: 2.92 g ÷ 24.305 g/mol = 0.1201 mol Mg; 4.38 g ÷ 36.46 g/mol = 0.1201 mol HCl. The prediction comes after the moles are on screen and before any division; the recall card (slide 7\'s particle model) comes after the division. ' + SAFEN['mg'] + ' '
 'The check is u65-r6, its options as the item bank writes them; the picture draws the equation, so the stem does not repeat it. The badge was shown with flask 4 earlier on the slide, so the check\'s picture carries none. Slide 4\'s Q2 is answered here. The misconception (the blueprint\'s 3): "Equal moles of two reactants means neither one limits."',
 [dict(show=['s11-sim','s11-row','s11-p0'],stage='s11-sim:fl4/given',focus='s11-sim',note='Flask 4 in grams: 2.92 g Mg and 4.38 g HCl, with the molar masses 24.305 and 36.46 g/mol. ' + SAFEN['mg']),
  dict(hide='s11-p0',show='s11-p1',stage='s11-sim:fl4/mol',note='Step 1: 2.92 ÷ 24.305 = 0.1201 mol Mg; 4.38 ÷ 36.46 = 0.1201 mol HCl. Equal amounts in moles.'),
  dict(hide='s11-p1',show='s11-p2',note='Prediction: equal moles of each. Do they run out together? Hands up for yes, then no. Slide 4\'s Q2 asked the same.'),
  dict(hide='s11-p2',show='s11-p3',stage='s11-sim:fl4/div',note='Step 2: Mg 0.1201 ÷ 1 = 0.1201; HCl 0.1201 ÷ 2 = 0.0601. HCl runs out first. The prediction\'s answer: no.'),
  dict(hide=['s11-sim','s11-row'],show=['s11-cv','s11-c1'],note='Slide 7\'s model of flask 4 showed it too: the HCl ran out after 6 batches, with six Mg atoms left.'),
  dict(hide='s11-c1',show='s11-rule',note='Students copy the rule card: equal amounts in moles do not mean equal batches. Each magnesium atom needs two HCl units, so HCl is used up twice as fast.'),
  dict(hide='s11-cv',show=['s11-check','s11-q','s11-sim','s11-side'],stage='s11-sim:eq/ask',cls={'s11-sim':'nb'},note='Hands up for A, B or C. The picture starts from 0.100 mol of each, with no division. Listen for "equal moles run out together".'),
  dict(hide='s11-q',show='s11-ans',stage='s11-sim:eq/div',cls={'s11-b':'right','s11-check':'done'},note='The stem steps back for the answer (the 35-word budget); the picture keeps the givens. ' + ans_note('B','HCl, because 0.100 ÷ 2 = 0.0500 is smaller than 0.100 ÷ 1. Equal moles do not mean equal batches; each Mg atom needs two HCl.',[('A','neither','they would run out together only if the coefficients were equal.'),('C','Mg, the smaller coefficient','the smaller coefficient means Mg is used more slowly.')]))]))
# ---------- 12 your turn: find the limit (wide; the rule box first; the check beside burn/ask, work alone 90 s)
STEPS3 = ['Moles. Divide each mass by its molar mass.','Batches. Divide each amount by its coefficient.','Compare. The smaller result is limiting. Equal results run out together.']
S.append(slide('s12','t-concept wide','Your turn: find the limit','From masses','Reading §6.5.2',f'''{cover('s12-cv','<div class="card rule reg ordc" id="s12-rc" data-label="rule"><p class="tag">Rule</p><p class="big">Find the limiting reactant.</p><ol class="steps ord">' + ''.join(f'<li><span class="k">{k+1}.</span><span>{t}</span></li>' for k, t in enumerate(STEPS3)) + '</ol></div>','rule')}
    {sim('s12-sim','limitBars','The burner, CH₄ + 2O₂ → CO₂ + 2H₂O: a table of 8.00 g of methane and 16.0 g of oxygen with their molar masses; then the amounts, amount ÷ coefficient and the batch bars, the oxygen bar shorter and marked runs out first.')}
    <div class="sidecol col acc" id="s12-side">
      <div class="qrow" id="s12-wq" data-label="work alone 90 s"><div class="wq"><div class="card" data-zoom="none"><p>Work alone.</p></div><div class="rstrip" id="s12-mc" data-label="the method" data-zoom="strip">{chips(['1. Moles · 2. Batches · 3. Compare'])}</div></div><div class="timer"></div></div>
{check('s12',f'A burner gets 8.00 g {CH4} and 16.0 g {O2}. Which is limiting?',[O2,CH4,'Neither: the moles nearly match'],True,f'A. {CH4}: 0.499 mol ÷ 1 = 0.499. {O2}: 0.500 mol ÷ 2 = 0.250. Oxygen runs out first.','A',
  ['Right. CH₄: 0.499 mol ÷ 1 = 0.499. O₂: 0.500 mol ÷ 2 = 0.250. Oxygen runs out first.','CH₄ has the smaller mass, but 0.499 is larger than 0.250.','The moles nearly match, but O₂ has coefficient 2.'])}
{card('s12-c1','The burner',f'Remember this burner. Period 2 finds its {CO2} and its leftover {CH4}.','the burner')}
    </div>''',
 'The rule box is the reading\'s "Find the limiting reactant": "1. Moles. Divide each mass by its molar mass." "2. Batches. Divide each amount by its coefficient in the balanced equation." "3. Compare. The smaller result is the limiting reactant. Equal results run out together." On the check frame it shrinks to its head words, "1. Moles · 2. Batches · 3. Compare", so the frame stays under 35 words. '
 'The check is u65-s3 (the burner, CH₄ + 2O₂ → CO₂ + 2H₂O, drawn by the picture, so the stem does not repeat it): CH₄ 8.00 ÷ 16.04 = 0.499 mol, ÷ 1; O₂ 16.0 ÷ 32.00 = 0.500 mol, ÷ 2 = 0.250; oxygen runs out first. Students work alone for 90 seconds before hands go up. '
 + SAFEN['fuel'] + ' The burner returns on slides 16 (its CO₂) and 17 (its leftover CH₄) (plan call 18).',
 [dict(show=['s12-cv','s12-rc'],note='The rule first, the reading\'s box: find the limiting reactant. 1, moles: divide each mass by its molar mass. 2, batches: divide each amount by its coefficient. 3, compare: the smaller result is limiting; equal results run out together. Students copy it.'),
  dict(hide='s12-cv',show=['s12-check','s12-wq','s12-sim','s12-side'],stage='s12-sim:burn/ask',timer=90,focus='s12-sim',note='Work alone for 90 seconds on the check, then hands up for A, B or C. The picture: the burner\'s masses and molar masses only. The badge: fuels burn only in a lab burner or a teacher demonstration. ' + SAFEN['fuel']),
  dict(hide='s12-wq',show='s12-ans',stage='s12-sim:burn/div',cls={'s12-a':'right','s12-check':'done'},note=ans_note('A','O₂. CH₄: 0.499 mol ÷ 1 = 0.499. O₂: 0.500 mol ÷ 2 = 0.250. Oxygen runs out first.',[('B','CH₄','CH₄ has the smaller mass, but 0.499 is larger than 0.250.'),('C','neither','the moles nearly match, but O₂ has coefficient 2.')])),
  dict(hide='s12-check',show='s12-c1',note='Remember this burner: 8.00 g CH₄ and 16.0 g O₂, oxygen limiting. Period 2 finds its CO₂ (slide 16) and its leftover CH₄ (slide 17).')]))
# ---------- 13 one picture: find the limit (t-summary tfill: the finished flask 2 table left, the review column right)
S.append(slide('s13','t-summary tfill','One picture: find the limit','Summary','Reading Review',f'''    {sim('s13-sim','limitBars',"Flask 2's finished table with the three column heads numbered: 1. Moles, 2. Batches, 3. Compare; the Mg bar shorter and marked runs out first.")}
    <div class="acc s13c">
      <div class="card" id="s13-r1" data-label="the review row"><p class="tag" id="s13-r1a">Limiting reactant, from the masses</p><p id="s13-r1b" data-label="the method">Change each to moles, divide by its coefficient, take the smaller.</p></div>
      <div class="rstrip" id="s13-rs" data-label="the review lines" data-zoom="strip"><p class="lbl">The limiting reactant</p>{chips(['is used up first','stops the reaction','sets the amount of product'])}</div>
      <p class="line" id="s13-thread" data-label="the thread">The one that runs out sets the amount.</p>
      <div class="qrow" id="s13-w" data-label="write 90 s"><div><ol class="frames"><li>To find the limiting reactant from masses, I {GAP}.</li></ol><p class="bank"><b>Word bank:</b> <span>moles</span> <span>coefficient</span> <span>smaller</span> <span>batches</span></p></div><div class="timer"></div></div>
    </div>''',
 'One picture closes period 1: flask 2\'s finished table from slide 9 with the reading\'s three steps as its heads, and the review table\'s first row ("Limiting reactant | from the masses of the reactants | Change each to moles, divide by its coefficient, take the smaller"). Its other rows (product, excess, gas volume) are period 2\'s. '
 'The label line and chips are the reading\'s review line for 6.5.1: "The limiting reactant is used up first. It stops the reaction and sets the amount of product." The thread: "The one that runs out sets the amount." The write frame is the reading\'s starter. Period 1 ends here: collect three notebooks.',
 [dict(show=['s13-r1','s13-r1a'],stage='s13-sim:sum',focus='s13-sim',note='Flask 2 from slide 9, finished, its heads numbered 1. Moles, 2. Batches, 3. Compare. Ask: how do we find the limiting reactant from the masses?'),
  dict(show='s13-r1b',note='Change each to moles, divide by its coefficient, take the smaller (slides 8 to 12).'),
  dict(show='s13-rs',note='The limiting reactant is used up first, stops the reaction and sets the amount of product (slides 6 and 7).'),
  dict(show='s13-thread',note='The thread line, said together: the one that runs out sets the amount.'),
  dict(hide='s13-thread',show='s13-w',timer=90,note='Ninety seconds of writing with the frame and the word bank. End of period 1; collect three notebooks.')]))
# ---------- 14 warm-up (period 2 starts; the questions first, then the timer with the bank, then one answer per press)
S.append(slide('s14','t-turn two','Warm-up','Warm-up','Reading §6.5.1 and §6.5.2',f'''    <div class="qrow" id="s14-q" data-label="answer in your notebook, 90 s">
      <div class="card"><p>Answer in your notebook.</p><p class="bank"><b>Word bank:</b> <span>used up</span> <span>left over</span> <span>moles</span> <span>coefficient</span> <span>compare</span></p></div>
      <div class="timer"></div>
    </div>
    <table class="tbl fill wu" id="s14-tbl">
      <thead><tr><th>Question</th><th>Answer</th></tr></thead>
      <tbody>
        <tr><td>What is a limiting reactant? What is an excess reactant?</td><td class="slot"><span data-b="s14-a1" data-label="answer 1">The reactant used up first; it sets the amount of product. A reactant with some left over.</span></td></tr>
        <tr><td>Why did balloon 4 only match balloon 3?</td><td class="slot"><span data-b="s14-a2" data-label="answer 2">The HCl ran out in both. The extra Mg was left over.</span></td></tr>
        <tr><td>Name the three steps to find the limiting reactant.</td><td class="slot"><span data-b="s14-a3" data-label="answer 3">Moles, batches, compare.</span></td></tr>
      </tbody>
    </table>''',
 'Period 2 starts here. The three questions retrieve period 1: limiting and excess reactants (slide 6), the four balloons (slides 3 and 6), and the three steps (slide 12). The bank is the RULES 7 support for the written answers (plan revision 2).',
 [dict(note='Students read the three questions while you take attendance.'),
  dict(show='s14-q',timer=90,note='Ninety seconds. Students answer in the notebook; the word bank stays up.'),
  dict(show='s14-a1',note='The limiting reactant is used up first; it sets the amount of product. An excess reactant has some left over. Listen for "the smaller one".'),
  dict(show='s14-a2',note='The HCl ran out in both flasks 3 and 4; the extra magnesium was left over on the bottom. Listen for "the balloons were full".'),
  dict(show='s14-a3',note='Moles, batches, compare: divide each mass by its molar mass, divide each amount by its coefficient, take the smaller.')]))
# ---------- 15 flask 4's hydrogen (wide; the givens and the prediction before the rule and the map)
S.append(slide('s15','t-concept wide',"Flask 4's hydrogen",'Product','Reading §6.5.3',f'''{cover('s15-cv',card('s15-c1','The givens','Watch: flask 4 holds 2.92 g Mg and 4.38 g HCl. HCl is limiting.','the givens','reg',badge('s15-bd2','mg'))+bigcard('s15-pr','Which mass do we start from, the Mg or the HCl?','predict')+rulecard('s15-rule',['Calculate the product from the limiting reactant only.','Use the same path as Lesson 6.4.']),'the givens')}
    {sim('s15-sim','stoichMap','The map from 4.38 g of HCl, the limiting reactant, to grams of hydrogen: grams of HCl, moles of HCl, moles of hydrogen, grams of hydrogen, one step per press with each cancelled unit struck; then the same path from the 2.92 g of magnesium, outlined as the wrong start, its 0.243 g struck.')}
{band('s15-row','e1',caps('s15',[('Start from the limiting reactant, 4.38 g of HCl.','the start'),('4.38 g ÷ 36.46 g/mol = 0.1201 mol HCl.','step 1'),
  (f'× 1 mol {H2} / 2 mol HCl = 0.06007 mol {H2}.','step 2'),(f'× 2.02 g/mol = 0.121 g {H2}.','step 3'),
  ('From the 2.92 g of Mg: 0.243 g, twice as much. The HCl cannot supply it.','the wrong start')]),bk=None)}
{cover('s15-cv2',card('s15-c2','The excess reactant','The excess reactant is never fully used up. So it would predict too much product.','the excess reactant'),'card')}
{cover('s15-cq',check('s15',f'Flask 1 has 0.0200 mol Mg, and Mg is limiting. How much {H2} forms?',['0.0600 mol','0.0100 mol','0.0200 mol'],False,f'C. One Mg makes one {H2}, so 0.0200 mol Mg makes 0.0200 mol {H2}.','C',
  ['That is the hydrogen from the HCl. HCl is in excess in flask 1.','The ratio is 1 mol H₂ to 1 mol Mg. Do not halve it.','Right. One Mg makes one H₂, so 0.0200 mol Mg makes 0.0200 mol H₂.']),'check','pcover pchk')}''',
 'The reading\'s §6.5.3: "Calculate the product from the limiting reactant only. Use the same path as Lesson 6.4. First change grams to moles, then use the mole ratio. Then change the moles of product to grams. The excess reactant is never fully used up. So it would predict too much product." '
 'The Watch is the reading\'s worked example 3: 4.38 g HCl × 1 mol HCl / 36.46 g HCl × 1 mol H₂ / 2 mol HCl × 2.02 g H₂ / 1 mol H₂; 0.06007 mol H₂ × 2.02 g/mol = 0.121 g H₂. Its check: "Starting from the 2.92 g of Mg would give 0.243 g, twice as much. The HCl cannot supply it." The givens come first and the prediction before the rule (plan revision 2). '
 'The misconception (the blueprint\'s 4): "The product can be calculated from either reactant." Correction: only the limiting reactant gives the amount that forms. Say, do not show (plan call 16): "The next lesson calls this amount the theoretical yield." ' + SAFEN['mg'] + ' '
 '<b>Honors, notes only, never assessed</b> (the reading\'s box "A second way to find the limit"): "Some chemists calculate the product from each reactant in turn. The smaller answer is the real one, and its reactant is limiting. For flask 2, the 0.972 g of Mg gives 0.0808 g of H₂, and the 4.38 g of HCl gives 0.121 g. Magnesium is limiting, and 0.0808 g of hydrogen forms. The method agrees with amount ÷ coefficient every time, because both compare the same numbers of batches. It needs one more calculation, but it gives the product at once." '
 'Said aloud, not asked (plan call 7): the item bank\'s u65-r9, "A student calculates the product from each reactant and gets 0.0808 g and 0.121 g of H₂. Which is right?" (0.0808 g: the smaller answer comes from the limiting reactant; 0.121 g is the amount from the excess HCl, which cannot be reached; 0.202 g adds the two). '
 'The check is u65-s8; it stands alone, its numbers in the question. The badge was shown with flask 4 earlier on the slide, so the check carries none.',
 [dict(show=['s15-cv','s15-c1'],note='Watch: flask 4 holds 2.92 g Mg and 4.38 g HCl; slide 11 found HCl limiting. No map yet. ' + SAFEN['mg']),
  dict(show='s15-pr',note='Prediction: which mass do we start from, the Mg or the HCl? Hands up for each. Listen for "the bigger one" and "either one".'),
  dict(hide='s15-pr',show='s15-rule',note='Students copy the rule card: calculate the product from the limiting reactant only; use the same path as Lesson 6.4: grams to moles, the mole ratio, moles to grams. The prediction\'s answer: the HCl.'),
  dict(hide='s15-cv',show=['s15-sim','s15-row','s15-p0'],stage='s15-sim:h2/given',focus='s15-sim',note='The map starts at 4.38 g HCl, the limiting reactant. Before each press, students name the next factor: divide by 36.46 g/mol.'),
  dict(hide='s15-p0',show='s15-p1',stage='s15-sim:h2/s1',note='4.38 g ÷ 36.46 g/mol = 0.1201 mol HCl; grams of HCl cancel. Next factor? The mole ratio, HCl on the bottom.'),
  dict(hide='s15-p1',show='s15-p2',stage='s15-sim:h2/s2',note='× 1 mol H₂ / 2 mol HCl = 0.06007 mol H₂. Next factor? The molar mass of H₂, 2.02 g/mol.'),
  dict(hide='s15-p2',show='s15-p3',stage='s15-sim:h2/s3',note='× 2.02 g/mol = 0.121 g H₂; only grams of H₂ are left.'),
  dict(hide='s15-p3',show='s15-p4',stage='s15-sim:h2/wrong',note='The wrong start: from the 2.92 g of Mg the same path gives 0.243 g, twice as much. The HCl cannot supply it, so 0.243 g is struck. The blueprint\'s misconception 4: "The product can be calculated from either reactant."'),
  dict(hide=['s15-sim','s15-row'],show=['s15-cv2','s15-c2'],note='The excess reactant is never fully used up, so it would predict too much product. Say: the next lesson calls this amount, 0.121 g, the theoretical yield (not shown).'),
  dict(hide='s15-cv2',show=['s15-cq','s15-check'],note='Hands up for A, B or C. The check stands alone, its numbers in the question.'),
  dict(show='s15-ans',cls={'s15-c':'right','s15-check':'done'},note=ans_note('C','one Mg makes one H₂, so 0.0200 mol Mg makes 0.0200 mol H₂.',[('A','0.0600 mol','that is the hydrogen from the HCl; HCl is in excess in flask 1.'),('B','0.0100 mol','the ratio is 1 mol H₂ to 1 mol Mg; do not halve it.')]))]))
# ---------- 16 your turn: the fuel cell's water (wide; the map over d1; the burner's check alone, then beside co2/result)
S.append(slide('s16','t-concept wide',"Your turn: the fuel cell's water",'Product','Reading §6.5.3',f'''    {sim('s16-sim','stoichMap',"The map from 10.0 g of oxygen, the limiting reactant, to grams of water: grams of oxygen, moles of oxygen, moles of water, grams of water, one step per press; then the burner's map from 0.500 mol of oxygen to 11.0 g of carbon dioxide.")}
{band('s16-row','d1',caps('s16',[(f'Finish it: the fuel cell gets 2.00 g {H2} and 10.0 g {O2}. {O2} is limiting. What mass of water forms?','finish it'),
  (f'10.0 g ÷ 32.00 g/mol = 0.3125 mol {O2}.','step 1'),(f'× 2 mol {H2O} / 1 mol {O2} = 0.625 mol {H2O}.','step 2'),(f'× 18.02 g/mol = 11.3 g {H2O}.','step 3')]),bk=None)}
{cover('s16-cv',card('s16-c1','The water','Less than the 12.0 g of reactants: some hydrogen is left over.','the water','reg',badge('s16-bd2','sim')),'card')}
    <div class="sidecol col acc" id="s16-side">
{check('s16',f'The burner from slide 12: {O2} is limiting, with 0.500 mol {O2}. How much {CO2} forms?',['0.500 mol, 22.0 g','0.250 mol, 11.0 g','0.499 mol, 22.0 g'],False,f'B. 0.500 mol {O2} × 1 mol {CO2} / 2 mol {O2} = 0.250 mol; × 44.01 g/mol = 11.0 g.','B',
  ['That skips the mole ratio. Two O₂ make one CO₂.','Right. 0.500 mol O₂ × 1 mol CO₂ / 2 mol O₂ = 0.250 mol; × 44.01 g/mol = 11.0 g.','That comes from the CH₄, the excess reactant. Use the limiting reactant, O₂.'],badge('s16-bq','fuel','qb'))}
    </div>''',
 'We do: the reading\'s worked example 4 (Finish it), the fuel cell from slide 10, O₂ limiting: 10.0 g O₂ × 1 mol O₂ / 32.00 g O₂ × 2 mol H₂O / 1 mol O₂ × 18.02 g H₂O / 1 mol H₂O; 0.3125 mol O₂ × 2 = 0.625 mol H₂O; × 18.02 g/mol = 11.3 g of water. Its check: "Less than the 12.0 g of reactants: some hydrogen is left over." '
 'Students name the next factor before each press. 12.0 − 11.3 = 0.7 g of hydrogen left is not asked. ' + SAFEN['sim'] + ' '
 'The check is u65-s5, the burner of slide 12 (CH₄ + 2O₂ → CO₂ + 2H₂O, 8.00 g CH₄ and 16.0 g O₂, O₂ limiting): it stands alone, the burner in its question, with the burner\'s badge; its answer frame shows the burner\'s map beside the check, the options stacked in the narrower column. ' + SAFEN['fuel'],
 [dict(show=['s16-sim','s16-row','s16-p0'],stage='s16-sim:wat/given',focus='s16-sim',note='Finish it: the fuel cell of slide 10 gets 2.00 g H₂ and 10.0 g O₂; O₂ is limiting. What mass of water forms? Students name the first factor: divide by 32.00 g/mol. The badge: a simulation only.'),
  dict(hide='s16-p0',show='s16-p1',stage='s16-sim:wat/s1',note='10.0 g ÷ 32.00 g/mol = 0.3125 mol O₂. Next factor? The mole ratio, O₂ on the bottom.'),
  dict(hide='s16-p1',show='s16-p2',stage='s16-sim:wat/s2',note='× 2 mol H₂O / 1 mol O₂ = 0.625 mol H₂O. Next factor? The molar mass of water, 18.02 g/mol.'),
  dict(hide='s16-p2',show='s16-p3',stage='s16-sim:wat/s3',note='× 18.02 g/mol = 11.3 g H₂O; only grams of water are left.'),
  dict(hide=['s16-sim','s16-row'],show=['s16-cv','s16-c1'],note='Less than the 12.0 g of reactants: some hydrogen is left over. The excess is never fully used up.'),
  dict(hide='s16-cv',show=['s16-check','s16-bq','s16-side'],cls={'s16-side':'chkfull'},note='Hands up for A, B or C. The check stands alone: the burner of slide 12, O₂ limiting with 0.500 mol. The badge: fuels burn only in a lab burner or a teacher demonstration.'),
  dict(hide='s16-bq',show=['s16-ans','s16-sim'],stage='s16-sim:co2/result',cls={'s16-b':'right','s16-check':'done','s16-side':'','s16-opts':'col1'},note=ans_note('B','0.500 mol O₂ × 1 mol CO₂ / 2 mol O₂ = 0.250 mol CO₂; × 44.01 g/mol = 11.0 g. The map shows the burner, with its badge.',[('A','0.500 mol, 22.0 g','that skips the mole ratio; two O₂ make one CO₂.'),('C','0.499 mol, 22.0 g','that comes from the CH₄, the excess reactant; use the limiting reactant, O₂.')]))]))
# ---------- 17 excess left over (wide; the rule first; the map over e1; the burner's check alone, then beside ch4/result)
S.append(slide('s17','t-concept wide','Excess left over','Excess','Reading §6.5.3',f'''{cover('s17-cv',rulecard('s17-rc',['The limiting reactant also sets how much excess reactant reacts.','Use the mole ratio to find this amount. Then subtract it from the starting amount.']),'rule')}
    {sim('s17-sim','stoichMap','Flask 4: from 0.1201 mol of HCl, the limiting reactant, the mole ratio gives 0.0601 mol of magnesium that reacts; 0.1201 minus 0.0601 leaves 0.0600 mol of magnesium; times 24.305 g/mol, 1.46 g of unreacted magnesium; then the burner: 0.250 mol of methane reacts, 4.01 g, and 3.99 g is left.')}
{band('s17-row','e1',caps('s17',[('Watch: flask 4 started with 0.1201 mol Mg. HCl is limiting: 0.1201 mol.','watch'),('How much Mg is left when the HCl runs out?','predict'),
  ('× 1 mol Mg / 2 mol HCl = 0.0601 mol Mg reacts.','reacts'),('0.1201 − 0.0601 = 0.0600 mol Mg left.','left over'),('× 24.305 g/mol = 1.46 g of unreacted Mg.','in grams')]),bk=None)}
{cover('s17-cv2',card('s17-c1','In flask 4','That is the unreacted magnesium on the bottom of flask 4.','in flask 4','reg',badge('s17-bd2','mg')),'card')}
    <div class="sidecol col acc" id="s17-side">
{check('s17',f'In the burner from slide 12, how much {CH4} is left over?',['3.99 g','4.01 g','0 g'],False,f'A. 0.250 mol {CH4} reacts, which is 4.01 g. 8.00 − 4.01 = 3.99 g is left.','A',
  ['Right. 0.250 mol CH₄ reacts, which is 4.01 g. 8.00 − 4.01 = 3.99 g is left.','4.01 g is the CH₄ that reacted. Subtract it from 8.00 g.','CH₄ is the excess reactant, so some is left over.'],f'<p class="setupl" id="s17-giv" data-label="the givens">8.00 g {CH4}; {O2} limiting, 0.500 mol</p>' + badge('s17-bq','fuel','qb'))}
    </div>''',
 'The reading\'s §6.5.3 "Excess left over": "The limiting reactant also sets how much excess reactant reacts. Use the mole ratio to find this amount. Then subtract it from the starting amount. In flask 4, 0.1201 mol HCl reacts with 0.0601 mol of magnesium. The flask started with 0.1201 mol of magnesium, so 0.0600 mol remains. That is 1.46 g of unreacted magnesium." '
 'The card is §6.5.1\'s "Some magnesium remains unreacted on the bottom." (slide 6\'s card: "is left unreacted"). The reading subtracts in moles here and in grams for the burner; both work. ' + SAFEN['mg'] + ' '
 'The check is u65-s6, the burner of slide 12: it stands alone, its givens under the question ("8.00 g CH₄; O₂ limiting, 0.500 mol"), with the burner\'s badge; the answer frame shows its map: 0.500 mol O₂ × 1 mol CH₄ / 2 mol O₂ = 0.250 mol CH₄; × 16.04 g/mol = 4.01 g reacts; 8.00 − 4.01 = 3.99 g left. ' + SAFEN['fuel'],
 [dict(show=['s17-cv','s17-rc'],note='The rule first. Students copy it: the limiting reactant also sets how much excess reactant reacts; use the mole ratio to find this amount, then subtract it from the starting amount.'),
  dict(hide='s17-cv',show=['s17-sim','s17-row','s17-p0'],stage='s17-sim:ex/given',focus='s17-sim',note='Watch: flask 4 started with 0.1201 mol Mg; HCl is limiting, 0.1201 mol. ' + SAFEN['mg']),
  dict(hide='s17-p0',show='s17-p1',note='Prediction: how much Mg is left when the HCl runs out? Students write a number in moles. Slide 7\'s model showed six of twelve atoms left.'),
  dict(hide='s17-p1',show='s17-p2',stage='s17-sim:ex/react',note='× 1 mol Mg / 2 mol HCl = 0.0601 mol Mg reacts: the limiting HCl sets it.'),
  dict(hide='s17-p2',show='s17-p3',stage='s17-sim:ex/left',note='0.1201 − 0.0601 = 0.0600 mol Mg left. The prediction\'s answer: half of it, as slide 7\'s six atoms of twelve.'),
  dict(hide='s17-p3',show='s17-p4',stage='s17-sim:ex/grams',note='× 24.305 g/mol = 1.46 g of unreacted Mg. The item bank\'s r8 catches 2.92 g (all of it) and 0.0600 g (moles read as grams).'),
  dict(hide=['s17-sim','s17-row'],show=['s17-cv2','s17-c1'],note='That is the unreacted magnesium on the bottom of flask 4, the ribbon left in slide 6\'s flask.'),
  dict(hide='s17-cv2',show=['s17-check','s17-bq','s17-side'],cls={'s17-side':'chkfull'},note='Hands up for A, B or C. The burner of slide 12: 8.00 g CH₄, O₂ limiting with 0.500 mol. The badge: fuels burn only in a lab burner or a teacher demonstration.'),
  dict(hide='s17-bq',show=['s17-ans','s17-sim'],stage='s17-sim:ch4/result',cls={'s17-a':'right','s17-check':'done','s17-side':''},note=ans_note('A','0.250 mol CH₄ reacts, which is 4.01 g; 8.00 − 4.01 = 3.99 g is left. The map shows the burner, with its badge.',[('B','4.01 g','4.01 g is the CH₄ that reacted; subtract it from 8.00 g.'),('C','0 g','CH₄ is the excess reactant, so some is left over.')]))]))
# ---------- 18 a gas by its volume (wide; the rule first; the flasks over f3, the map over e1; the check alone, then beside vol/f2)
S.append(slide('s18','t-concept wide','A gas by its volume','Gas volume','Reading §6.5.3',f'''{cover('s18-cv',rulecard('s18-rc',['A gaseous product can also be described by its volume.','One mole of any gas takes up about 24.5 L.','This is true only at 25 °C and 1 atm.']),'rule')}
    {sim('s18-sim','flasks','The four flasks after the reaction, each balloon holding the hydrogen its flask made; then each balloon labeled with its volume: 0.490, 0.980, 1.47 and 1.47 L at 25 °C and 1 atm.')}
    {sim('s18-map','stoichMap','Moles of hydrogen to liters: 0.0601 mol times 24.5 L/mol at 25 °C and 1 atm gives 1.47 L; then flask 1, 0.0200 mol, 0.490 L; then flask 2, 0.0400 mol, 0.980 L.',' over')}
{band('s18-row','f3',caps('s18',[('Each balloon holds the hydrogen its flask made.','the balloons'),(f'Flask 4 made 0.0601 mol {H2}. How many liters is its balloon?','predict'),
  ('The balloons: 0.490, 0.980, 1.47 and 1.47 L.','the volumes')]),[FLASKCAP])}
{band('s18-rowb','e1',caps('s18',[(f'0.0601 mol {H2} × 24.5 L/mol = 1.47 L.','flask 4'),('Flask 1: 0.0200 mol × 24.5 L/mol = 0.490 L.','flask 1')],start=3),bk=None)}
{cover('s18-cv2',card('s18-c1','Unit 7','Unit 7 explains where this molar volume comes from.','unit 7'),'card')}
    <div class="sidecol col acc" id="s18-side">
{check('s18',f'Flask 2 makes 0.0400 mol {H2}. A gas has 24.5 L/mol at 25 °C and 1 atm. What volume is that?',['612 L','0.00163 L','0.980 L'],False,'C. 0.0400 mol × 24.5 L/mol = 0.980 L, a small balloon.','C',
  ['That divides 24.5 by 0.0400. Multiply moles by liters per mole.','That divides 0.0400 by 24.5. Multiply moles by liters per mole.','Right. 0.0400 mol × 24.5 L/mol = 0.980 L, a small balloon.'])}
    </div>''',
 'The reading\'s §6.5.3: "A gaseous product can also be described by its volume. One mole of any gas takes up about 24.5 L. This value is true only at 25 °C and 1 atm. Flask 4 produces 0.0601 mol of H₂, which is about 1.47 L. Flask 1 produces 0.0200 mol, which is about 0.490 L. Unit 7 explains where this molar volume comes from." '
 'Never "STP", never 22.4 without its conditions (the blueprint). NIST CODATA\'s gas constant gives 24.47 L/mol at 25 °C and 1 atm; the pages use 24.5 (the blueprint\'s data note). Every 24.5 L/mol on screen has "25 °C and 1 atm" in its picture or its line. ' + SAFEN['mg'] + ' '
 'The check is u65-r10, its stem in sentences of 14 words or fewer, the factor in it; it stands alone. Its answer frame shows the map beside the check; the badge was shown with the flasks earlier on the slide, so the check and its answer carry none. The balloons\' volumes answer slide 24\'s evidence line.',
 [dict(show=['s18-cv','s18-rc'],stage='s18-sim:b6',note='The rule first, a method fact. Students copy it: a gaseous product can also be described by its volume; one mole of any gas takes up about 24.5 L, true only at 25 °C and 1 atm. Never STP.'),
  dict(hide='s18-cv',show=['s18-sim','s18-row','s18-p0'],focus='s18-sim',note='The four flasks from slide 3, at rest: each balloon holds the hydrogen its flask made. ' + SAFEN['mg']),
  dict(hide='s18-p0',show='s18-p1',note='Prediction: flask 4 made 0.0601 mol H₂. How many liters is its balloon? Students estimate or work it before the press.'),
  dict(hide=['s18-sim','s18-row','s18-p1'],show=['s18-map','s18-rowb','s18-p3'],stage='s18-map:vol/f4',note='0.0601 mol H₂ × 24.5 L/mol = 1.47 L, at 25 °C and 1 atm. Moles cancel; liters are left. The prediction\'s answer: about 1.5 L.'),
  dict(hide='s18-p3',show='s18-p4',stage='s18-map:vol/f1',note='Flask 1: 0.0200 mol × 24.5 L/mol = 0.490 L.'),
  dict(hide=['s18-map','s18-rowb'],show=['s18-check','s18-side'],cls={'s18-side':'chkfull'},note='Hands up for A, B or C. The check stands alone: the factor and its conditions are in the question.'),
  dict(show=['s18-ans','s18-map'],stage='s18-map:vol/f2',cls={'s18-c':'right','s18-check':'done','s18-side':'','s18-map':'nb'},note=ans_note('C','0.0400 mol × 24.5 L/mol = 0.980 L, a small balloon. The badge was shown with the flasks earlier on the slide.',[('A','612 L','that divides 24.5 by 0.0400; multiply moles by liters per mole.'),('B','0.00163 L','that divides 0.0400 by 24.5; multiply moles by liters per mole.')])),
  dict(hide=['s18-side','s18-map','s18-p0'],show=['s18-sim','s18-row','s18-p2'],stage='s18-sim:vol',note='The balloons: 0.490, 0.980, 1.47 and 1.47 L at 25 °C and 1 atm. Balloons 3 and 4 hold the same 1.47 L: the HCl ran out in both.'),
  dict(hide=['s18-sim','s18-row'],show=['s18-cv2','s18-c1'],note='Unit 7 explains where this molar volume comes from (the reading). Do not say STP or 22.4.')]))
# ---------- 19 I do, we do, you do (t-example: the picture left, an accumulating column right; 6.4's slide 19)
STEPS4 = ['Change each mass to moles.','Divide by coefficients. The smaller limits.','Find the product from the limiting reactant.','Subtract to find the excess left.']
BANK19 = ['used up first','left over','one batch','particles']
S.append(slide('s19','t-example w58','Limiting reactants: I do, we do, you do','Practice','Reading §6.5.2 and §6.5.3',f'''    <div class="leftcol"><div class="stack">
      {sim('s19-sim','stoichMap','Burning magnesium: 0.0200 mol of magnesium divided by 2 beside 0.01563 mol of oxygen divided by 1, then the map from the limiting magnesium to 0.806 g of magnesium oxide; then the burner: 0.500 mol of oxygen, the limiting reactant, to 0.250 mol of methane, 4.01 g reacts, and 5.99 g is left.')}
      <table class="tbl compact yd ydstack" id="s19-yd" data-label="you do table"><tbody>
        <tr><td><span class="yq">1. In flask 1, the bubbling stops and HCl is still in the acid. Which reactant is limiting?</span><span class="yf">{GAP} is limiting, because it is {GAP}.</span><span class="slot ya" data-b="s19-a1" data-label="answer 1">Magnesium: it is used up first. HCl is the excess reactant.</span></td></tr>
        <tr><td><span class="yq">2. Why do we divide each amount in moles by its coefficient?</span><span class="yf">Each coefficient tells {GAP}.</span><span class="slot ya" data-b="s19-a2" data-label="answer 2">Each coefficient is how many of that particle one batch uses. So the result counts batches.</span></td></tr>
        <tr><td><span class="yq">3. Flask 3 holds 1.94 g Mg and 4.38 g HCl. Find the limit and the mass of {H2}.</span><span class="slot ya" data-b="s19-a3" data-label="answer 3">Mg: 0.0798 ÷ 1. HCl: 0.1201 ÷ 2 = 0.0601. HCl limits: 0.121 g {H2}, as in flask 4.</span></td></tr>
      </tbody></table>
    </div></div>
    <div class="col acc">
      <div class="card stepscard" id="s19-steps" data-label="steps"><p class="tag">Steps</p><ol class="steps">
''' + '\n'.join(f'        <li><span class="k">{k+1}.</span><span>{b}</span></li>' for k, b in enumerate(STEPS4)) + f'''</ol></div>
      <div class="card ido" id="s19-i" data-label="I do"><p class="tag">I do: magnesium burns</p><ol class="isteps">
        <li id="s19-i1" data-label="I do: question">In a teacher demonstration, 0.486 g Mg burns in 0.500 g {O2}.</li>
        <li id="s19-i2">{MGOEQ}</li>
        <li id="s19-i3">What mass of MgO (40.30 g/mol) can form?</li>
        <li id="s19-i4" data-label="I do: answer">Mg: 0.0200 mol ÷ 2 = 0.0100. {O2}: 0.01563 mol ÷ 1. Mg limits.</li>
        <li id="s19-i5">0.0200 mol MgO × 40.30 g/mol = 0.806 g MgO.</li></ol></div>
      <div class="card ido" id="s19-w" data-label="we do"><p class="tag">We do: another burner</p><ol class="isteps">
        <li id="s19-w1" data-label="we do: question">Another burner gets 10.0 g {CH4} and 16.0 g {O2}. {O2} is limiting.</li>
        <li id="s19-w2">What mass of {CH4} (16.04 g/mol) is left over?</li>
        <li id="s19-w3" data-label="we do: answer">0.500 mol {O2} × 1 mol {CH4} / 2 mol {O2} = 0.250 mol {CH4} = 4.01 g reacts.</li>
        <li id="s19-w4">10.0 − 4.01 = 5.99 g left.</li></ol></div>
      <div class="qrow" id="s19-yq" data-label="you do"><div class="card" data-zoom="none"><p>Show each step. Cross out the units that cancel.</p><p class="bank"><b>Word bank:</b> {' '.join(f'<span>{b}</span>' for b in BANK19)}</p></div><div class="timer"></div></div>
      <div class="srow yb" id="s19-yb" data-label="status badge">{badge('s19-bd','mg')}</div>
    </div>''',
 'The steps card is the reading\'s method in four lines: moles, batches, the product from the limiting reactant, the excess left. I do: the reading\'s On your own, magnesium burns, 2Mg + O₂ → 2MgO: Mg 0.486 ÷ 24.305 = 0.0200 mol, ÷ 2 = 0.0100; O₂ 0.500 ÷ 32.00 = 0.01563 mol, ÷ 1; Mg limits; 0.0200 mol Mg × 2 mol MgO / 2 mol Mg = 0.0200 mol MgO × 40.30 g/mol = 0.806 g MgO. ' + SAFEN['bright'] + ' '
 'We do: the reading\'s On your own, the methane excess: "A gas burner gets 10.0 g of methane and 16.0 g of oxygen. Oxygen is limiting. What mass of methane (16.04 g/mol) is left over?" 0.500 mol O₂ × 1 mol CH₄ / 2 mol O₂ = 0.250 mol CH₄ = 4.01 g reacts; 10.0 − 4.01 = 5.99 g left. "Another burner": slides 12, 16 and 17\'s burner has 8.00 g. ' + SAFEN['fuel'] + ' '
 'You do (call 6): rows 1 and 3 are flasks 1 and 3, so the four-flasks badge is on every you-do frame. Row 1 is the item bank\'s u65-r2 (its wrong options "HCl, because some of it is left" and "Neither"); row 2 is u65-r5 (its wrong options "to change grams into moles" and "to balance the equation"); row 3 answers the driving question again: flask 3 holds 0.0798 mol Mg and 0.1201 mol HCl, HCl limits, and its 0.121 g of hydrogen is flask 4\'s. '
 'While circulating, read the setups, not the numbers.',
 [dict(show='s19-steps',stage='s19-sim:mgo/given',focus='s19-steps',note='The steps of every task today: change each mass to moles; divide by coefficients, the smaller limits; find the product from the limiting reactant; subtract to find the excess left.'),
  dict(show=['s19-i','s19-i1','s19-i2','s19-i3'],stage='s19-sim:mgo/given',focus='s19-sim',note='I do: in a teacher demonstration, 0.486 g Mg burns in 0.500 g O₂: 2Mg + O₂ → 2MgO. What mass of MgO can form? Think aloud: step 1, moles of each. ' + SAFEN['bright']),
  dict(show=['s19-i4','s19-i5'],stage='s19-sim:mgo/result',note='Mg: 0.0200 mol ÷ 2 = 0.0100; O₂: 0.01563 mol ÷ 1. Mg limits. From the Mg: 0.0200 mol MgO × 40.30 g/mol = 0.806 g MgO.'),
  dict(hide=['s19-steps','s19-i'],show=['s19-w','s19-w1','s19-w2'],stage='s19-sim:meth/given',note='We do: another burner, 10.0 g CH₄ and 16.0 g O₂; O₂ is limiting. What mass of CH₄ is left over? Students say each factor before the press: the mole ratio, O₂ on the bottom. ' + SAFEN['fuel']),
  dict(show=['s19-w3','s19-w4'],stage='s19-sim:meth/result',note='0.500 mol O₂ × 1 mol CH₄ / 2 mol O₂ = 0.250 mol CH₄ = 4.01 g reacts; 10.0 − 4.01 = 5.99 g left. Cross out the units that cancel.'),
  dict(hide=['s19-w','s19-sim'],show=['s19-yq','s19-yb','s19-yd'],note='You do: three tasks in the notebook. Show each step and cross out the units that cancel. Rows 1 and 2 have sentence frames and the word bank. Read the three rows aloud. The badge: rows 1 and 3 are the flasks. ' + SAFEN['mg']),
  dict(timer=240,label='timer 4 min',note='Four minutes of silent work. Circulate and read the setups, not the numbers.'),
  dict(show='s19-a1',note='The timer is done. Magnesium is used up first; HCl is the excess reactant. Listen for "HCl, because some of it is left" and "Neither".'),
  dict(show='s19-a2',note='Each coefficient is how many of that particle one batch uses, so the result counts batches. Listen for "to change grams into moles" and "to balance the equation".'),
  dict(show='s19-a3',note='Flask 3: Mg 1.94 ÷ 24.305 = 0.0798 mol, ÷ 1; HCl 0.1201 mol ÷ 2 = 0.0601. HCl limits: 0.121 g H₂, as in flask 4. The driving question again: more magnesium did not help.')]))
# ---------- 20 checkpoint routine
steps = [('Think · 30 s','alone, no talking'),('Talk · 60 s','tell your partner, then listen'),('Write · 90 s','use the sentence frames'),('Self-check','tick each criterion; did you start from the limiting reactant?'),('Compare','read the sample and fix one line')]
sr = '\n'.join(f'        <li id="s20-s{k+1}"><b class="lbl">{a}</b><span>{b}</span></li>' for k,(a,b) in enumerate(steps))
S.append(slide('s20','t-routine','Checkpoint routine','Checkpoint','Objectives 6.5.1 to 6.5.3',f'''    <div class="card prompt"><p>Each checkpoint uses five steps.</p></div>
    {rail('s20')}
    <ol class="steprows">
{sr}
    </ol>''',
 'Routine for slides 21 to 23: think 30 s, talk 60 s, write 90 s, self-check, compare, as 6.4. The self-check adds: "Did you start from the limiting reactant?"',
 [dict(note='Explain that the routine repeats for each question.')]+
 [dict(cls=dict([(f's20-r{j+1}','done') for j in range(k)]+[(f's20-s{j+1}','') for j in range(k)]+[(f's20-r{k+1}','now'),(f's20-s{k+1}','now')]),label=['think','talk','write','self-check','compare'][k],note=n) for k,n in enumerate(['Think: silent, no pencils.','Talk: partner A first, then partner B.','Write: the sentence frames and word bank stay on screen.','Self-check: tick each criterion you met. Did you start from the limiting reactant?','Compare: read the sample answer and fix one line.'])]))
# ---------- 21 to 23 checkpoints
def checkpoint(sid, title, ref, prompt, read, fr_lines, bank, crit, sample, notes, listen):
    p = sid
    fl = ''.join(f'<li>{x}</li>' for x in fr_lines); bk = ' '.join(f'<span>{b}</span>' for b in bank); cr = ''.join(f'<li>{c}</li>' for c in crit)
    body = f'''    <div class="card prompt reg"><p>{prompt}</p></div>
    {rail(p)}
    <div class="rt-main">
      <div class="acc">
        <div class="card phase" id="{p}-read" data-label="read"><p class="big">{read}</p></div>
        <div class="card phase" id="{p}-think" data-label="think 30 s"><p class="big">Think alone. Do not talk yet.</p></div>
        <div class="card phase" id="{p}-talk" data-label="talk 60 s"><p class="big">Tell your partner your answer. Then listen.</p></div>
        <div class="card phase" id="{p}-write" data-label="write 90 s"><p class="tag">Write</p><ol class="frames">{fl}</ol><p class="bank"><b>Word bank:</b> {bk}</p></div>
        <div class="card phase" id="{p}-check" data-label="self-check"><p class="tag">Self-check: did you write</p><ul class="crit">{cr}</ul></div>
        <div class="card phase reg" id="{p}-sample" data-label="sample answer"><p class="tag">Sample answer</p><p>{sample}</p></div>
      </div>
      <div class="timer"></div>
    </div>'''
    fr = [dict(show=f'{p}-read',note=notes[0]),
          dict(hide=f'{p}-read',show=f'{p}-think',cls={f'{p}-r1':'now'},timer=30,note='Silent thinking. No pencils yet.'),
          dict(hide=f'{p}-think',show=f'{p}-talk',cls={f'{p}-r1':'done',f'{p}-r2':'now'},timer=60,note='Partner A speaks first, then B. Listen for: '+listen),
          dict(hide=f'{p}-talk',show=f'{p}-write',cls={f'{p}-r2':'done',f'{p}-r3':'now'},timer=90,note='Students write in notebooks with the frames; the word bank stays up.'),
          dict(show=f'{p}-check',cls={f'{p}-r3':'done',f'{p}-r4':'now'},note='Students tick each criterion they met and fix one line. Did they start from the limiting reactant?'),
          dict(show=f'{p}-sample',cls={f'{p}-r4':'done',f'{p}-r5':'now'},note=notes[1])]
    return slide(sid,'t-routine',title,'Checkpoint',ref,body,'Routine: think 30 s, talk 60 s, write 90 s, self-check, compare. The question stays on screen on every frame.',fr)
S.append(checkpoint('s21','Checkpoint 1','Objective 6.5.1',
  'A student says balloons 3 and 4 stopped because they were full. Explain the error.',
  'Read the question. What stopped the reaction?',
  [f'The balloon could stretch {GAP}.',f'The {GAP} ran out first.',f'So {GAP} is the limiting reactant. The extra {GAP} is left over.'],
  ['further','HCl','magnesium','limiting reactant','excess reactant'],
  ['the balloon is not full?','HCl used up?','Mg in excess?'],
  'The balloon could stretch further. The HCl ran out first. So HCl is the limiting reactant. The extra magnesium is left over.',
  ['Read the prompt aloud. Ask: could the fourth balloon stretch further? What ran out?','Compare with the sample. Reading §6.5.1: in flasks 3 and 4, HCl is the limiting reactant; magnesium is the excess reactant. The extra magnesium does not react, so the balloon cannot grow (slides 6 and 7). The blueprint\'s misconception 5: "The balloons stop growing because they are full."'],
  'the item bank\'s "Magnesium stops reacting when the flask gets warm."'))
S.append(checkpoint('s22','Checkpoint 2','Objective 6.5.2',
  f'A student says {H2} is limiting. The reason: 1.00 g is less than 6.00 g of {O2}. Explain the error.',
  'Read the question. What do we compare?',
  [f'Mass does not count {GAP}.',f'{H2}: 0.495 mol ÷ 2 = {GAP}. {O2}: 0.1875 mol ÷ 1.',f'So {GAP} runs out first.'],
  ['particles','moles','0.248','oxygen','coefficient'],
  ['mass does not count particles?','both divided by coefficients?',f'{O2} limits?'],
  f'Mass does not count particles. {H2}: 0.495 mol ÷ 2 = 0.248. {O2}: 0.1875 mol ÷ 1. So oxygen runs out first.',
  ['Read the prompt aloud. Ask: what does mass not tell us? What do we divide by?','Compare with the sample. Reading §6.5.2, the smaller-mass trap: 1.00 g of H₂ is 0.495 mol, ÷ 2 = 0.248; 6.00 g of O₂ is 0.1875 mol, ÷ 1. Oxygen runs out first, though it has six times the mass (slide 10).'],
  '"the lighter one is used up first".'))
S.append(checkpoint('s23','Checkpoint 3','Objective 6.5.3',
  f"A student starts from flask 4's 2.92 g of Mg and gets 0.243 g of {H2}. Explain the error.",
  'Read the question. Which reactant sets the product?',
  [f'The product must come from the {GAP} reactant.',f'In flask 4 that is {GAP}.',f'So the hydrogen is {GAP} g.'],
  ['limiting','excess','HCl','magnesium','0.121'],
  ['from the limiting reactant?','HCl?','0.121 g?'],
  'The product must come from the limiting reactant. In flask 4 that is HCl. So the hydrogen is 0.121 g.',
  ['Read the prompt aloud. Ask: which reactant runs out in flask 4?','Compare with the sample. Reading §6.5.3: calculate the product from the limiting reactant only; 4.38 g HCl ÷ 36.46 g/mol × 1/2 × 2.02 g/mol = 0.121 g H₂ (slide 15). The 2.92 g of Mg would give 0.243 g, which the HCl cannot supply.'],
  '"either reactant works".'))
# ---------- 24 predictions and exit ticket
def pa(p, n, q, letter, right, reason, lab, extra=''):
    return f'''      <div class="card check done" id="{p}" data-label="{lab}" data-mode="none"><p class="tag">Question {n}</p><p class="q">{q}</p><ol class="opts" data-lay="row"><li class="opt right"><b>{letter}</b><span>{right}</span></li></ol>{extra}<p class="reason">{reason}</p></div>'''
SELF = ['HCl runs out first','1.47 L in both','magnesium left over','HCl sets the hydrogen']
S.append(slide('s24','t-routine t-exit','Predictions and exit ticket','Exit ticket','Objectives 6.5.1 to 6.5.3',f'''    <div class="stack">
      <div class="phaseA" id="s24-A" data-label="answers">
        <div class="stack">
{pa('s24-p1',1,Q1,'B',QO1[1],f'A fuel cell: 6.00 g of {O2} runs out before 1.00 g of {H2}.','answer 1')}
{pa('s24-p2',2,Q2,'C',QO2[2],'Equal moles leave HCl limiting, because each Mg atom needs two HCl.','answer 2')}
{pa('s24-p3',3,Q3,'A',QO3[0],'Calculate the product from it, never from the excess reactant.','answer 3')}
        </div>
        <p class="handsup">Hands up if you predicted this.</p>
      </div>
      <div class="phaseB" id="s24-B" data-label="exit ticket">
        <div class="card prompt reg dq"><p>{DQ}</p></div>
        <ol class="rail"><li id="s24-r1">Claim</li><li id="s24-r2">Evidence</li><li id="s24-r3">Reasoning</li><li id="s24-r4">Self-check</li><li id="s24-r5">Sample</li></ol>
        <div class="rt-main">
          <div class="acc">
            <div class="card phase" id="s24-fr" data-label="claim"><p class="tag">Write</p><ol class="frames">
              <li id="s24-f1">In flasks 3 and 4, the reactant that runs out first is {GAP}.</li>
              <li id="s24-f2" data-label="evidence">Balloons 3 and 4 both hold {GAP} L, and {GAP} is left over.</li>
              <li id="s24-f3" data-label="reasoning">Adding more magnesium does not help because {GAP}.</li>
            </ol>
            <p class="bank" id="s24-bank"><b>Word bank:</b> <span>limiting reactant</span> <span>excess reactant</span> <span>coefficient</span> <span>mole ratio</span></p><p class="bank" id="s24-bank2"><span>batch</span> <span>molar mass</span> <span>left over</span></p></div>
            <div class="card" id="s24-check" data-label="self-check"><p class="tag">Self-check: did you write</p><p class="chips">{''.join(f'<span class="chip"><span class="line">{c}</span></span>' for c in SELF)}</p></div>
            <div class="card reg" id="s24-sample" data-label="sample: claim and evidence"><p class="tag">Sample: claim and evidence</p><p>In flasks 3 and 4, the reactant that runs out first is HCl. Balloons 3 and 4 both hold 1.47 L, and magnesium is left over.</p></div>
            <div class="card reg" id="s24-sample2" data-label="sample: reasoning"><p class="tag">Sample: reasoning</p><p>Adding more magnesium does not help because HCl is the limiting reactant. The extra magnesium has no HCl to react with.</p></div>
          </div>
          <div class="timer"></div>
        </div>
      </div>
    </div>''',
 'Predictions from slide 4 come back first; students check their letters. Each reason is the anticipation guide\'s own feedback, cut. Then the CER exit ticket on the driving question, which stays on screen throughout. The claim and reasoning frames are the reading\'s starters (the reasoning frame is slide 3\'s launch starter, returning); '
 'the evidence frame is the deck\'s own, as the reading\'s four starters have none: it uses slide 18\'s volumes and slide 6\'s leftover magnesium. The bank is the reading\'s. Collect the exit tickets.',
 [dict(show=['s24-A','s24-p1'],note='Answer 1: B, no, not always. A fuel cell: 6.00 g of O₂ runs out before 1.00 g of H₂ (slide 10). Hands up if you predicted it. Compare with the counts from slide 4.'),
  dict(hide='s24-p1',show='s24-p2',note='Answer 2: C, HCl runs out first. Equal moles leave HCl limiting, because each Mg atom needs two HCl (slide 11).'),
  dict(hide='s24-p2',show='s24-p3',note='Answer 3: A, the reactant that runs out first. Calculate the product from it, never from the excess reactant (slide 15).'),
  dict(hide='s24-A',show=['s24-B','s24-fr','s24-f1'],cls={'s24-r1':'now'},note='Exit ticket on the driving question. Claim first: which reactant runs out first in flasks 3 and 4?'),
  dict(show='s24-f2',cls={'s24-r1':'done','s24-r2':'now'},note='Evidence: the balloons\' volumes from slide 18 and what is left over (slide 6).'),
  dict(show='s24-f3',cls={'s24-r2':'done','s24-r3':'now'},timer=180,label='write 3 min',note='Reasoning: slide 3\'s starter returns. Three minutes of writing.'),
  dict(show='s24-check',cls={'s24-r3':'done','s24-r4':'now'},note='Self-check with the four chips: HCl runs out first; 1.47 L in both; magnesium left over; HCl sets the hydrogen.'),
  dict(show='s24-sample',cls={'s24-r4':'done','s24-r5':'now'},note='Compare the claim and the evidence with the sample.'),
  dict(hide=['s24-fr','s24-check'],show='s24-sample2',note='Compare the reasoning with the sample; the whole sample is on screen. Collect the tickets.')]))
# ---------- 25 rate your learning
T = [(a, b, c) for (a, b), c in zip(ICAN, ['slides 6 and 7','slides 8 to 12','slides 15 to 18'])]
rt = '\n'.join(f'        <li id="s25-t{k+1}"><span><b class="mono lbl">{a}</b> {b}</span><span class="rev small">Review: {c}</span></li>' for k,(a,b,c) in enumerate(T))
S.append(slide('s25','t-routine','Rate your learning','Reflect','All objectives',f'''    <div class="scale lbl"><span>1 finger: not yet</span><span>2 fingers: almost</span><span>3 fingers: I can teach it</span></div>
    <p class="tag">I can</p>
    <ol class="rate">
{rt}
    </ol>''',
 'Fingers 1 to 3 for each target. Students below 3 revisit the review slides named on the right, then the missions.',
 [dict(note='Explain the scale: 1 not yet, 2 almost, 3 I can teach it.')]+
 [dict(cls=dict([(f's25-t{j+1}','') for j in range(k)]+[(f's25-t{k+1}','now')]),label=f'target {k+1}',note=f'Fingers for target 6.5.{k+1}. Note who shows 1 and point to the review slides.') for k in range(3)]))
# ---------- 26 next
S.append(slide('s26','t-summary tnext','Next','Next','Missions 6.5',f'''    <div class="mrow m3">
      <div class="mission card">{use('ic-findlim','Icon: two bars, the shorter outlined in ink','',vb='0 0 160 120')}<b>Find the limit</b><span>4 cases</span></div>
      <div class="mission card">{use('ic-prod','Icon: a flask with a balloon','',vb='0 0 160 120')}<b>Product from the limit</b><span>4 cases</span></div>
      <div class="mission card">{use('ic-left','Icon: a flask with ribbon left on the bottom, ringed','',vb='0 0 160 120')}<b>Excess left over</b><span>3 cases</span></div>
    </div>
    <div class="card"><p class="big">Next: Lesson 6.6 compares the calculated product with what a real lab collects.</p></div>''',
 'Missions for Lesson 6.5 (the reading\'s): Find the limit (4 cases), Product from the limit (4 cases), Excess left over (3 cases). The reading\'s Next, cut to 13 words and "experiment" made "lab" (the readability grade): Lesson 6.6 compares the calculated product with what a real experiment collects.',
 [dict(note='Point to the three missions. Next lesson: the calculated product against what a real experiment collects.')]))

html = '<main id="stage">\n<div id="prog"><i></i></div>\n' + SPRITE + '\n' + '\n'.join(S) + '''
<footer id="foot"><span id="sec"></span><span id="cue"></span><span id="count"></span></footer>
</main>
<div id="notes" hidden></div>
<div id="overview" hidden></div>
<div id="blank" hidden></div>
<div id="runsheet"></div>
<script>Deck.start()</script>
</body>
</html>
'''
open(OUT, 'w', encoding='utf-8').write(html)
print('slides:', len(S))
