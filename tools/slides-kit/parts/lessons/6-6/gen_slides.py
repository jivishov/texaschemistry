# Generates slides.html: the 26 slides of Lesson 6.6, Splitting water: gas volumes and percent yield (workshop/plan/6-6.md revision 2,
# section 5; brief 01 section B). Run by build.py 6 6. Helpers copied and adapted from parts/lessons/6-5/gen_slides.py (6.5's pattern;
# lessons never import each other).
# Each animation is placed only in the rooms the scratch bench proved for its stage (gen_scratch.py ROOMS): the hook; the launch with
# the apparatus's band; a wide concept slide's picture over its band (f3 the apparatus's band: a caption line, the simulation caption,
# the badge; d1 two caption lines; e1 one caption line); beside the 691 px side column (n2/result, pero25/result: a check's answer);
# slide 13's grid; slide 19's column. A card, a rule card, a prediction with no picture or a talk step covers the picture area (pcover,
# the picture hidden), one card at a time, as 6.5 covered its pictures; a check stands alone (pchk), or in the side column spanning the
# body (chkfull) where its answer frame steps back to 691 px beside the answer's picture (slides 11 and 12).
import json, os, re, html as H
OUT = os.path.join(os.path.dirname(__file__), 'slides.html')
def js(v): return json.dumps(v, ensure_ascii=False)
# minutes per frame (RULES 9: about 0.25 per reveal, a check and a rule card about a minute each, timers at least their minutes); each
# slide sums to the plan's minutes (B11); budget.json holds the sums (period 1 46.25, period 2 46.5)
TIMES = {
 's01':[0.5], 's02':[0.25,0.25,0.5,0.5,0.5,0.5], 's03':[0.25,0.5,0.5,0.25,0.5,0.5,1.0], 's04':[0.5,0.75,0.75], 's05':[0.5,0.75,0.75,0.5],
 's06':[0.25,0.25,0.25,0.5,1.0,1.0,0.25,1.0,0.5], 's07':[0.25,0.5,0.25,0.25,0.25,1.0,1.0,0.5],
 's08':[0.25,0.5,0.5,0.25,0.25,0.5,0.5,1.0,0.5], 's09':[0.25,0.5,0.25,0.5,0.5,1.0,0.25,1.0,0.5],
 's10':[0.25,0.5,0.25,0.5,0.5,1.0,0.25,1.0,0.5], 's11':[1.0,0.25,0.25,0.5,0.5,1.0,0.5], 's12':[1.0,0.5,0.5,0.5,0.5,1.5,0.5],
 's13':[0.5,0.5,0.5,0.25,1.75],
 's14':[0.25,1.5,0.25,0.25,0.25], 's15':[0.25,0.25,0.25,0.5,1.0,0.25,0.25,0.25,0.25,0.5,0.25,1.0,0.5],
 's16':[0.25,0.5,0.5,1.0,0.25,0.25,0.25,1.0,0.5], 's17':[0.25,0.5,0.25,0.5,0.25,1.0,1.0,0.5], 's18':[0.25,0.5,0.25,0.25,1.0,1.0,0.5,0.5,0.25],
 's19':[0.25,0.5,0.5,0.5,0.25,0.25,4.0,0.25,0.25,0.25],
 's20':[0.5,0.1,0.1,0.1,0.1,0.1], 's21':[0.2,0.5,1,1.5,0.025,0.025], 's22':[0.2,0.5,1,1.5,0.025,0.025], 's23':[0.2,0.5,1,1.5,0.025,0.025],
 's24':[0.5,0.25,0.25,0.5,0.25,3,0.25,0.25,0.25], 's25':[0.3,0.4,0.4,0.4], 's26':[0.5]}
LASTCUE = {}
def frames(sid, fr):
    assert len(TIMES[sid]) == len(fr), (sid, len(TIMES[sid]), len(fr))
    for f, t in zip(fr, TIMES[sid]): f['t'] = t
    if sid in LASTCUE: fr[-1]['cue'] = LASTCUE[sid]
    # the runtime's cue names the next frame by its first shown block's data-label: containers (hosts, bands, covers, the side column)
    # go after the block the frame is about
    for f in fr:
        if isinstance(f.get('show'), list):
            f['show'] = sorted(f['show'], key=lambda i: bool(re.search(r'-(sim|box|map|row[a-z]?|side|cv\d?|cq|wd|tk)$', i)))
    rows = ['{' + ','.join(f"{k}:{js(f[k])}" for k in ['show','hide','stage','cls','timer','focus','label','cue','t','note'] if k in f) + '}' for f in fr]
    return f"<script>Deck.frames('{sid}',[\n    " + ',\n    '.join(rows) + "\n  ]);</script>"
# a quantity never breaks across lines on screen: a number and its unit joined with a non-breaking space (6.1, 6.4, 6.5; 6.6 adds
# kilopascals and volts), and a ratio "2 : 1" kept on one line
def nb_text(t):
    t = re.sub(r'(\d\.?) (g/mol|g/mL|L/mol|mol|kg|mL|kPa|g|L|V|°C|atm|min|s|pm)(?![\w/])', r'\1&nbsp;\2', t)
    t = re.sub(r'(\S) ([÷×−]) (\d)', r'\1&nbsp;\2&nbsp;\3', t)
    t = re.sub(r'(\d) : (\d)', r'\1&nbsp;:&nbsp;\2', t)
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
# an equation on screen stays on one line or breaks only right after its arrow (6.4's and 6.5's eqwrap): each equation in the slide's
# HTML becomes two no-wrap spans (css.css .nw): the left side with its arrow, and the right side with the punctuation after it. A side
# is formulas only (a capital letter in each term), so the word path "grams → moles" stays plain text
EQT = r'(?:\d*(?:[A-Z][a-z]?(?:<sub>\d+</sub>)?|\([a-z]{1,2}\))+)'
EQRE = re.compile(rf'(?<!\w)(?<!</sub>)(?<!</sup>)({EQT}(?: \+ {EQT})*) → ({EQT}(?: \+ {EQT})*)([.,:;?!]?)')
def eqwrap(h):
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
    # its reason, "Right." first); extra: a line under the question (a check's status badge)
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
    # a formula with its subscripts: CaCl2 -> CaCl<sub>2</sub>; a leading coefficient stays as it is
    return re.sub(r'([A-Za-z\)])(\d+)', r'\1<sub>\2</sub>', s)
def EQ(s): return ' → '.join(' + '.join(F(t.strip()) for t in side.split(' + ')) for side in s.split('->'))
H2, O2, H2O, CL2, N2, CO2, CH4, C3H8, H2O2 = F('H2'), F('O2'), F('H2O'), F('Cl2'), F('N2'), F('CO2'), F('CH4'), F('C3H8'), F('H2O2')
CACL2, NA2CO3, CACO3, NA2SO4 = F('CaCl2'), F('Na2CO3'), F('CaCO3'), F('Na2SO4')
WEQS = EQ('2H2O(l) -> 2H2(g) + O2(g)')       # slide 6's card, with states (the reading's §6.6.1)
WEQ = EQ('2H2O -> 2H2 + O2')                  # slide 19's I do and slide 24's chip, as the reading writes them there
HCLEQ = EQ('H2(g) + Cl2(g) -> 2HCl(g)')
CH4EQ = EQ('CH4(g) + 2O2(g) -> CO2(g) + 2H2O(l)')
CH4EQS = EQ('CH4 + 2O2 -> CO2 + 2H2O')        # slide 8's check stem: the states cut for the 35-word budget (the readability count splits a formula at its subscripts)
PEREQ = EQ('2H2O2 -> 2H2O + O2')
# the Hofmann apparatus's simulation caption (plan call 11; B6): the picture's label (.lbl, --muted, outside the prose budget), a zoom
# unit. The 3D scene, the boxes and the yield lab draw their own captions on the canvas (sims-66)
HCAP = 'A simulation: the volumes are calculated, at room temperature and pressure.'
CAPLAB = {HCAP: 'simulation caption'}
def mcap(t, i): return f'<p class="simcap lbl" id="{i}" data-label="{CAPLAB[t]}" data-zoom="caption">{t}</p>'
# the status badges (plan section 7, wording exact; B7): --muted with a dashed outline and an icon, outside the canvas. Icons as the
# canvas draws them: goggles (a teacher demonstration), a page (on paper only), a flame (a fuel), a flask (a class activity), a gauge
# (a simulation)
SV = '<svg viewBox="0 0 34 34" aria-hidden="true">%s</svg>'
K = 'fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"'
IC = {'demo': SV % f'<circle cx="10" cy="18" r="7" {K}/><circle cx="24" cy="18" r="7" {K}/><path d="M15 16h4M3 15 1 12M31 15l2-3" {K}/>',
      'paper': SV % f'<path d="M8 3h13l6 6v22H8Z M13 15h10M13 21h10" {K}/>',
      'fuel': SV % f'<path d="M17 3c2 6 9 9 9 17a9 9 0 0 1-18 0c0-5 3-7 4-11 1 3 3 4 4 5 1-4 0-7 1-11Z" {K}/>',
      'lab': SV % f'<path d="M13 3v10L5 30h24l-8-17V3M10 3h14M9 22h16" {K}/>',
      'sim': SV % f'<path d="M3 24a14 14 0 0 1 28 0" {K}/><path d="M17 24l7-9" {K}/>'}
SAFE = {'demo': 'Teacher demonstration: 6 V supply, eye protection, no flames near the hydrogen.',
        'paper': 'On paper only: chlorine is toxic.',
        'fuel': 'Fuels burn only in a lab burner or a teacher demonstration.',
        'sim': 'Simulation only.',
        'lab': 'Class activity: eye protection on. Wash your hands after the lab.'}
# the reading's safety lines, in full, for the notes of each reaction's first frame and the cover (B7, B11)
SAFEN = {'demo': 'Safety (the reading\'s box, in full): "The Hofmann apparatus is a teacher demonstration, run on a low-voltage DC supply of about 6 V. Hydrogen is flammable, so open flames must stay away from the apparatus. The teacher tests only a small sample of each gas, wearing eye protection."',
         'paper': 'Safety (the reading, in full): "Chlorine is toxic, so this reaction appears only on paper and in models."',
         'fuel': 'Safety (the 6.2 reading\'s line, as decks 6.2 and 6.5 carry it): "Fuels are burned only in a lab burner or a teacher demonstration, with eye protection and good air flow."',
         'sim': 'Hydrogen peroxide is shown as a simulation only: the reading gives it no lab line (plan call 10).',
         'lab': 'Safety (the reading\'s box, in full): "Wear eye protection. Calcium chloride and sodium carbonate solutions irritate the eyes. Use oven mitts for the drying oven, and wash your hands after the lab."'}
def badge(i, k, cls=''):
    return f'<p class="sbadge{(" " + cls) if cls else ""}" id="{i}" data-label="status badge">{IC[k]}{SAFE[k]}</p>'
ZNONE = {}
def band(bid, cls, caps=(), lines=(), bk=None):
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
def cover(i, inner, lab, cls='pcover'):
    return f'    <div class="{cls}" id="{i}" data-label="{lab}">{inner}</div>'
def bigcard(i, text, lab, cls='prompt', tag=None, extra=''):
    t = f'<p class="tag">{tag}</p>' if tag else ''
    return f'<div class="card {cls}" id="{i}" data-label="{lab}">{t}<p class="big">{text}</p>{extra}</div>'
def rulecard(i, lines, tag='Rule', cls=''):
    return f'<div class="card rule reg{(" " + cls) if cls else ""}" id="{i}" data-label="rule"><p class="tag">{tag}</p>' + ''.join(f'<p class="big">{t}</p>' for t in lines) + '</div>'
GAP = '<span class="gap"></span>'
def chips(xs): return '<p class="chips">' + ''.join(f'<span class="chip"><span>{c}</span></span>' for c in xs) + '</p>'
def bank(xs): return '<p class="bank"><b>Word bank:</b> ' + ' '.join(f'<span>{b}</span>' for b in xs) + '</p>'
# the word and mission icons (lesson sprite, new; ic-limit 6.5's). Colors as the legend and plan section 3: grams --warm (a tint for
# the yield bars), coefficients --e, factors --muted; the hydrogen and oxygen tints of the tubes (--h2gas, --o2gas), the precipitate
# (--ppt), the balance readout a fixed dark panel with a fixed light digit ink (both themes)
SPRITE = '''<svg class="sprite" aria-hidden="true" style="position:absolute;width:0;height:0;overflow:hidden"><defs>
<symbol id="ic-next" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M48 30v40l32-20Z" class="f-acc"/></symbol>
<symbol id="ic-back" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M72 30v40L40 50Z" class="f-acc"/></symbol>
<symbol id="ic-blank" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><rect x="34" y="30" width="52" height="34" rx="4" class="f-ink"/><path d="M52 74h16" class="k-ink" stroke-width="5" stroke-linecap="round"/></symbol>
<symbol id="ic-start" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M30 34v-8h10M90 34v-8H80M30 66v8h10M90 66v8H80" fill="none" class="k-acc" stroke-width="5" stroke-linecap="round"/><path d="M52 38v24l20-12Z" class="f-acc"/></symbol>
<symbol id="ic-law" viewBox="0 0 160 120"><rect x="6" y="30" width="44" height="44" rx="6" class="f-h2g k-ink" stroke-width="3"/><rect x="56" y="30" width="44" height="44" rx="6" class="f-h2g k-ink" stroke-width="3"/><rect x="110" y="30" width="44" height="44" rx="6" class="f-o2g k-ink" stroke-width="3"/><text x="53" y="106" text-anchor="middle" font-size="30" font-weight="700" class="f-e">2</text><text x="132" y="106" text-anchor="middle" font-size="30" font-weight="700" class="f-e">1</text></symbol>
<symbol id="ic-theo" viewBox="0 0 160 120"><rect x="12" y="46" width="122" height="30" rx="6" class="f-warms k-ink" stroke-width="3"/><path d="M134 30v62" class="k-ink" stroke-width="4" stroke-dasharray="6 5"/><text x="134" y="114" text-anchor="middle" font-size="24" class="f-muted">max</text></symbol>
<symbol id="ic-actual" viewBox="0 0 160 120"><rect x="46" y="30" width="68" height="22" rx="4" class="f-ppt k-ink" stroke-width="3"/><path d="M26 58h108" class="k-ink" stroke-width="5" stroke-linecap="round"/><path d="M80 58v10M18 68h124l-10 36H28Z" class="f-metal k-ink" stroke-width="3" stroke-linejoin="round"/><rect x="44" y="76" width="72" height="22" rx="3" fill="#1f2a30"/><text x="80" y="93" text-anchor="middle" font-size="18" fill="#e9f5ec">1.85 g</text></symbol>
<symbol id="ic-pct" viewBox="0 0 160 120"><rect x="8" y="28" width="96" height="24" rx="5" class="f-warms k-ink" stroke-width="3"/><rect x="8" y="66" width="86" height="24" rx="5" class="f-warms k-ink" stroke-width="3"/><text x="134" y="86" text-anchor="middle" font-size="56" font-weight="700" class="f-ink">%</text></symbol>
<symbol id="ic-limit" viewBox="0 0 160 120"><rect x="14" y="20" width="62" height="30" rx="6" class="f-accs k-ink" stroke-width="6"/><rect x="14" y="70" width="128" height="30" rx="6" class="f-accs k-acc" stroke-width="3"/><path d="M90 35h44" class="k-ink" stroke-width="5" stroke-linecap="round" stroke-dasharray="2 9"/></symbol>
<symbol id="ic-mvol" viewBox="0 0 160 120"><rect x="40" y="10" width="30" height="100" rx="10" class="f-card2 k-ink" stroke-width="3"/><rect x="43" y="13" width="24" height="64" rx="8" class="f-h2g"/><rect x="90" y="10" width="30" height="100" rx="10" class="f-card2 k-ink" stroke-width="3"/><rect x="93" y="13" width="24" height="32" rx="8" class="f-o2g"/><path d="M40 77h30M90 45h30" class="k-ink" stroke-width="3"/></symbol>
<symbol id="ic-mmol" viewBox="0 0 160 120"><rect x="34" y="14" width="92" height="92" rx="8" class="f-card2 k-ink" stroke-width="3"/><text x="80" y="56" text-anchor="middle" font-size="26" font-weight="700" class="f-acc">1 mol</text><text x="80" y="88" text-anchor="middle" font-size="24" class="f-ink">24.5 L</text></symbol>
<symbol id="ic-myield" viewBox="0 0 160 120"><rect x="10" y="24" width="100" height="26" rx="5" class="f-warms k-ink" stroke-width="3"/><rect x="10" y="64" width="80" height="26" rx="5" class="f-warms k-ink" stroke-width="3"/><path d="M110 14v86" class="k-ink" stroke-width="3" stroke-dasharray="6 5"/><text x="136" y="88" text-anchor="middle" font-size="40" font-weight="700" class="f-ink">%</text></symbol>
</defs></svg>'''

S = []
DQ = 'When water is split, why is there twice as much hydrogen as oxygen?'
DQLONG = ('"A current passes through water with a little sodium sulfate dissolved in it, and gas collects in two tubes. '
          'One tube fills about twice as fast as the other, every time."')
# ---------- 1 cover
S.append(slide('s01','t-cover','Splitting water: gas volumes and percent yield','Lesson 6.6','Reading §6.6',f'''    <div class="card dq reg"><p class="tag">Driving question</p><p>{DQ}</p></div>
    <div class="r800">
      <div class="key">{use('ic-next','Next button')}<b>Next</b><span>next step</span></div>
      <div class="key">{use('ic-back','Back button')}<b>Back</b><span>one step back</span></div>
      <div class="key">{use('ic-blank','Blank button')}<b>Blank</b><span>zoom part by part<br>twice fast: blank</span></div>
      <div class="key">{use('ic-start','Start button')}<b>Start</b><span>full screen</span></div>
    </div>''',
 '<b>Driving question.</b> The slides carry the reading\'s question as written (13 words). The blueprint\'s long form, with the phenomenon: ' + DQLONG + ' Slide 3 shows it; slides 6 to 9 answer it; the exit ticket (slide 24) argues it. '
 '<b>Order.</b> Unit 6\'s sixth and last lesson deck. 6.4 added the mole ratio and the grams-to-grams path; 6.5 added the limiting reactant and the liters station (24.5 L/mol at 25 °C and 1 atm); 6.6 adds gas volumes from the coefficients, the molar volume with its conditions, and percent yield. The Unit 6 case file comes next and uses every lesson in the unit. '
 '<b>Unit 5 comes first</b> (the teacher\'s word, 2026-12-16): this deck assumes Unit 5, Lesson 6.4 and Lesson 6.5, so it uses moles, molar masses, 6.4\'s path, 6.5\'s limiting reactant and 6.5\'s liters station as the reading does. Every molar mass and every molar volume, with its conditions, is printed as a given factor. '
 '<b>Periods.</b> Two periods. Period 1 (slides 1 to 13): the Hofmann apparatus, the law of combining volumes, Avogadro\'s explanation, the molar volume and its conditions, moles to liters, grams to liters (objectives 6.6.1 and 6.6.2). '
 'Period 2 (slides 14 to 26): theoretical, actual and percent yield, errors above and below 100%, I do, we do, you do, the checkpoints and the exit ticket (objective 6.6.3). '
 '<b>Safety for the whole deck.</b> Splitting water (slides 3, 6, 9, 12 and 19): ' + SAFEN['demo'] + ' The yield lab (slides 15 to 19): ' + SAFEN['lab'] + ' Hydrogen and chlorine (slides 7 and 8): ' + SAFEN['paper'] + ' Propane and methane (slide 8): ' + SAFEN['fuel'] + ' Hydrogen peroxide (slides 12 and 19): ' + SAFEN['sim'] + ' '
 'The badges on screen: "' + SAFE['demo'] + '"; "' + SAFE['paper'] + '"; "' + SAFE['fuel'] + '"; "' + SAFE['sim'] + '"; "' + SAFE['lab'] + '" The pump, the molecule row and the molar-volume boxes show no reaction and carry none. '
 '<b>Models.</b> The Hofmann apparatus and the yield lab are drawings with calculated readings, labeled as simulations ("' + HCAP + '"; "A simulation: the masses are made up. Each error moves the yield as a real one would."). '
 'The 3D scene and the molecule boxes carry the model caption, "A model: real reactions involve vastly more particles. The motion is schematic, not the mechanism." (plan call 24: in the real apparatus the gases form at two separate electrodes). '
 'The 3D spheres are drawn in proportion to covalent radii (H 31 pm, O 66 pm, Cl 102 pm), hydrogen 60 px across, with the measured bond lengths (NIST CCCBDB); the discs in the boxes are schematic. '
 '<b>Honors.</b> The reading\'s Honors box ("Why Dalton objected") is in slide 9\'s notes only: never on screen, never assessed. '
 '<b>Sources.</b> OpenStax Chemistry 2e 9.3 and 4.4; NIST CODATA 2022 (the molar volumes 22.41 and 22.71 L/mol); Purdue on Gay-Lussac; Le Moyne (Avogadro 1811); RSC. '
 '<b>Never</b> "STP", and never 22.4 without its conditions: every molar volume on screen has its temperature and pressure in the same line or picture. '
 '<b>Clicker.</b> Logitech R800: Next = PageDown, Back = PageUp (while zoomed: exit the zoom), Start/stop = F5 then Escape, Blank = period. Blank zooms one part of the slide per press, animation first; '
 'the press after the last part exits; two fast presses on an unzoomed slide blank the screen. Mouse: click an option to mark it right or wrong; click the slide number or the section label for the slide list. '
 'Laptop: N notes, O overview, T theme, Ctrl+P run-sheet.',
 [dict(note='Two periods. Read the driving question aloud; students copy it. Show the four clicker buttons once, so a zoom or a blank screen is on purpose.')]))
# ---------- 2 hook: party balloons (the deck's own everyday model; no chemistry; plan call 4)
HL = ['Ten pumps fill one balloon.','Ten pumps, one balloon.','How many balloons can 30 pumps fill?','Thirty pumps, three balloons.','Same-size balloons hold the same amount of air.']
HLAB = [None,'ten pumps','predict','thirty pumps','same size']   # the cue on a predict frame names no outcome
S.append(slide('s02','t-hook','Party balloons','Hook','Reading §6.6 opener',f'''    {sim('s02-sim','pump','A hand pump with a counter and the recipe chip 10 pumps fill one balloon; ten pumps fill one balloon, then thirty pumps fill three; then rings show the three balloons are the same size, the same amount of air.')}
    <div class="stack card band">
''' + '\n'.join(f'      <p class="line" id="s02-l{k}"{(" data-label=" + js(l)) if l else ""}>{t}</p>' for k, (t, l) in enumerate(zip(HL, HLAB))) + '''
      <div class="anl" id="s02-an" data-label="an everyday model"><p class="tag">An everyday model</p><p class="anlt">It uses one gas, air, from one pump.</p></div>
    </div>''',
 'No chemistry yet: the deck\'s own everyday model (plan call 4; the reading has no analogy). Ten pumps fill one balloon; thirty fill three. A gas is counted by its volume before the launch\'s two tubes. '
 'The prediction is easy on purpose: an entry for every student. Collect hands; do not judge. Slide 3 shows two tubes of gas; slide 9 counts molecules in equal volumes. '
 'The model\'s limit is on its card: one gas, air, from one pump. Its second limit, one temperature and pressure, comes with the law on slide 7; the hot-car balloon (it grows with no air added) is said on slide 10, after its prediction. Do not say either here: they would answer Predict now.',
 [dict(show='s02-l0',stage='s02-sim:start',focus='s02-sim',note='A hand pump with a counter. The recipe chip: 10 pumps fill one balloon. Read it aloud.'),
  dict(hide='s02-l0',show='s02-l1',stage='s02-sim:one',note='Ten pumps: the counter reads 10, and one balloon fills.'),
  dict(hide='s02-l1',show='s02-l2',note='Prediction: how many balloons can 30 pumps fill? Hands up with a number. Count; do not judge.'),
  dict(hide='s02-l2',show='s02-l3',stage='s02-sim:three',note='Thirty pumps, three balloons. The prediction\'s answer: three.'),
  dict(hide='s02-l3',show='s02-l4',stage='s02-sim:same',note='The rings: the three balloons are the same size, so each holds the same amount of air. A volume of air tells how many pump-loads went in.'),
  dict(hide='s02-l4',show='s02-an',note='An everyday model, and its limit: it uses one gas, air, from one pump. Slide 3 has two gases from one reaction.')]))
# ---------- 3 launch: splitting water
LL = [('A current passes through water with a little sodium sulfate. Gas collects in two tubes.',None),
      ('Will the hydrogen stay twice the oxygen all the way up?','predict'),
      ('Hydrogen collects at the negative electrode. Hydrogen 10 mL, oxygen 5 mL.','10 mL'),
      ('Hydrogen 20 mL, oxygen 10 mL.','20 mL'),('Hydrogen 40 mL, oxygen 20 mL. Every time.','40 mL')]
S.append(slide('s03','t-launch','Splitting water','Launch','Reading §6.6 opener',f'''    {sim('s03-sim','hofmann','A Hofmann apparatus: two graduated tubes, 0 to 50 mL, over a sodium sulfate solution, the hydrogen tube over the negative electrode and the oxygen tube over the positive one, a 6 V DC supply; bubbles rise and the tubes fill to 10 and 5 mL, then 20 and 10 mL, then 40 and 20 mL.')}
    <div class="card band fband" id="s03-band"><div class="stack">
''' + '\n'.join(f'      <p class="line" id="s03-l{k}"{(" data-label=" + js(l)) if l else ""}>{t}</p>' for k, (t, l) in enumerate(LL)) + f'''
    </div>
    {mcap(HCAP, "s03-m0")}
    <div class="srow">{badge("s03-bd", "demo")}</div></div>
    <div class="card dq reg" id="s03-dq" data-label="driving question"><p>{DQ}</p></div>
    <div class="qrow" id="s03-st" data-label="write 60 s"><ol class="frames"><li>I think the hydrogen tube fills faster because {GAP}.</li></ol><div class="timer"></div></div>''',
 'The reading\'s opener (§6.6.1): "Pure water barely conducts electricity, so a little sodium sulfate, Na₂SO₄, is dissolved in it. The salt carries the current, but it is not used up in the reaction." The blueprint\'s long driving question: ' + DQLONG + ' '
 + SAFEN['demo'] + ' The apparatus is a drawing with calculated readings (a simulation). '
 'The cover already says "twice as much hydrogen", so the prediction asks the open question: does the 2 : 1 hold all the way up? The 20 mL reading is read from the tubes (the reading\'s Try it). '
 'The equation, 2H₂O → 2H₂ + O₂, is slide 6\'s. Do not resolve the question here. A student who says "not at first" is right about a real apparatus: slide 6\'s lag card. '
 'Listen for students\' words such as "the volumes follow the masses" or "hydrogen is lighter, so it takes more room" (the blueprint\'s misconception 3: "Gas volumes are in the ratio of the masses.") and "the oxygen leaks".',
 [dict(show='s03-l0',stage='s03-sim:start',focus='s03-sim',note='A current passes through water with a little sodium sulfate; gas collects in two tubes, read in mL. The badge: a teacher demonstration. ' + SAFEN['demo']),
  dict(hide='s03-l0',show='s03-l1',note='Prediction: will the hydrogen stay twice the oxygen all the way up? Hands up for yes, then no, then not sure. Count; do not judge.'),
  dict(hide='s03-l1',show='s03-l2',stage='s03-sim:h10',note='Bubbles rise from both electrodes. Hydrogen collects at the negative electrode. Read the tubes: hydrogen 10 mL, oxygen 5 mL.'),
  dict(hide='s03-l2',show='s03-l3',stage='s03-sim:h20',note='Read the tubes again: hydrogen 20 mL, oxygen 10 mL (the reading\'s Try it: the hydrogen reaches 20 mL; the oxygen is 10 mL).'),
  dict(hide='s03-l3',show='s03-l4',stage='s03-sim:h40',note='Hydrogen 40 mL, oxygen 20 mL. Every time. The prediction\'s answer: yes, all the way up. Do not explain why yet.'),
  dict(hide=['s03-sim','s03-band'],show='s03-dq',note='Read the driving question. Students copy it at the top of the notebook page.'),
  dict(show='s03-st',timer=60,note='Sixty seconds with the starter. Collect two answers; do not correct. Listen for "hydrogen is lighter, so it takes more room" (misconception 3) and "the oxygen leaks". Slides 6 to 9 answer the question; the exit ticket (slide 24) returns to it.')]))
# ---------- 4 predict now (the reading's anticipation guide ag2, ag3, ag4 as A, B or C; plan call 9)
def pq(p, n, q, opts, lab, row=False):
    o = ''.join(f'<li class="opt"><b>{l}</b><span>{t}</span></li>' for l, t in zip('ABC', opts))
    return f'      <div class="card check" id="{p}" data-label="{lab}" data-mode="pick"><p class="tag">Question {n}</p><p class="q">{q}</p><ol class="opts{"" if row else " col1"}" data-lay="{"row" if row else "col"}">{o}</ol></div>'
Q1 = 'Take 1 L of hydrogen and 1 L of oxygen at one temperature and pressure. What do they share?'
Q2 = 'Does one mole of a gas take up the same volume at any temperature?'
Q3 = 'A lab reports a percent yield of 115%. What does that mean?'
QO1 = ['The same number of molecules','The same mass','Nothing: hydrogen has more molecules']
QO2 = ['Yes, always the same volume','Yes, but only for oxygen','No, it depends on temperature and pressure']
QO3 = ['The reaction made extra product','There was an error, such as a wet product','The lab was very careful']
S.append(slide('s04','t-routine pn','Predict now','Predict','Reading §6.6 Before you read',f'''    <div class="card prompt"><p>A = 1 finger, B = 2, C = 3.</p></div>
    <div class="pnq">
      <div class="stack top">
{pq('s04-q1',1,Q1,QO1,'question 1')}
{pq('s04-q2',2,Q2,QO2,'question 2')}
{pq('s04-q3',3,Q3,QO3,'question 3')}
      </div>
    </div>''',
 'No answers on this slide. Students keep their letters; slide 24 returns all three answers. The questions are the reading\'s anticipation guide statements ag2, ag3 and ag4 as A, B or C, one per objective. '
 'ag1 ("When water is split, the same volume of hydrogen and oxygen forms.") is left out: the cover and the launch show its answer. ag5 ("The theoretical yield is calculated from the limiting reactant.") is 6.5\'s idea, said on slide 15 (plan call 9).',
 [dict(show='s04-q1',note='Hands up: one finger A, two B, three C. Count and write the counts on the board. Do not react. A mouse click on an option only highlights it; there is no grading on this slide. Listen for "the same mass" (misconception 3).'),
  dict(hide='s04-q1',show='s04-q2',note='Count hands. Listen for "always the same volume" (misconception 2: a mole of gas has the same volume at any temperature).'),
  dict(hide='s04-q2',show='s04-q3',note='Count hands. Listen for "extra product" (misconception 4). Keep the counts for slide 24.')]))
# ---------- 5 targets and words
W = [('ic-law','law of combining volumes','ley de los volúmenes de combinación','gas volumes react in the ratio of the coefficients, at one temperature and pressure','160 120'),
     ('ic-theo','theoretical yield','rendimiento teórico','the most product, calculated from the limiting reactant','160 120'),
     ('ic-actual','actual yield','rendimiento real','the product actually collected and measured','160 120'),
     ('ic-pct','percent yield','rendimiento porcentual','actual yield ÷ theoretical yield × 100%','160 120'),
     ('ic-limit','limiting reactant','reactivo limitante','the reactant used up first; it sets the amount of product','160 120')]
WIC = {'ic-law':'two hydrogen boxes and one oxygen box, the counts 2 and 1 in violet','ic-theo':'a yield bar up to a dashed mark labeled max',
       'ic-actual':'a balance with a readout of 1.85 g under a white solid','ic-pct':'two yield bars and a percent sign','ic-limit':'two bars, the shorter outlined in ink'}
wcs = [f'        <div class="wcard" id="s05-w{k+1}">{use(i,"Icon: "+WIC[i],vb="0 0 "+vb)}<p class="t">{t} <span class="es">({es})</span></p><p class="m">{m}</p></div>' for k,(i,t,es,m,vb) in enumerate(W)]
ICAN = [('6.6.1','predict gas volumes from the coefficients, at one temperature and pressure.'),('6.6.2','change between grams, moles and liters of a gas, with the conditions.'),
        ('6.6.3','find the theoretical and percent yield, and explain errors.')]
S.append(slide('s05','t-words','Targets and words','Targets','Reading §6.6 Vocabulary',f'''    <div class="stack">
      <div class="card" id="s05-ican" data-label="targets"><p class="tag">I can</p><ul class="ican">
''' + '\n'.join(f'        <li><b>{a}</b><span>{b}</span></li>' for a, b in ICAN) + f'''</ul></div>
      <div class="words w2" id="s05-wa" data-label="words 1 and 2">
{chr(10).join(wcs[:2])}
      </div>
      <div class="words" id="s05-wb" data-label="words 3 to 5">
{chr(10).join(wcs[2:])}
      </div>
    </div>
    <div class="legend" id="s05-leg" data-label="color code"><span><i class="i-g">g</i>grams (mass)</span><span><i class="i-mol">mol</i>moles (amount)</span><span><i class="i-n">#</i>particles (number)</span><span><i class="i-atom">Cl</i>atom (CPK color = element)</span></div>''',
 'The Unit 6 color code, the four legend entries word for word: grams amber, moles blue, particles, coefficients and volume ratios\' numbers violet (yellow in the dark theme), atoms in CPK colors with the symbol on every disc (the legend\'s atom is chlorine, green). '
 'Conversion factors are gray bridges, as in Unit 5 and 6.4. A cancelled unit is struck with a red line; the one unit left is ringed. A gas volume is ink with its unit, and every molar volume carries its conditions in gray beside it (no legend entry, as 6.5). '
 'The theoretical and actual yields are grams, amber; the percent yield is ink, bold. "Too high" and "too low" are word chips, never color alone (plan call 12). The gray dashed badges are safety and status notes, not quantities. '
 'Spanish cognates from the unit glossary. The law of combining volumes and the three yields are new in 6.6; limiting reactant is 6.5\'s, which the theoretical yield uses. "Molar volume" has no glossary entry, so it has no card: slide 10\'s rule card defines it (plan call 13).',
 [dict(show='s05-ican',note='Read the three targets. Students copy 6.6.1 to 6.6.3. They rate themselves on slide 25.'),
  dict(hide='s05-ican',show='s05-wa',note='Choral reading: English term, then the Spanish cognate. Law of combining volumes: gas volumes react in the ratio of the coefficients, at one temperature and pressure (Gay-Lussac, slide 7). Theoretical yield: the most product, calculated from the limiting reactant.'),
  dict(hide='s05-wa',show='s05-wb',note='Actual yield: the product actually collected and measured. Percent yield: actual yield divided by theoretical yield, times 100%. Limiting reactant (Lesson 6.5): the reactant used up first; it sets the amount of product.'),
  dict(show='s05-leg',note='Color code: grams amber, moles blue, particles violet (yellow in the dark theme), atoms in CPK colors with the symbol on every disc.')]))
# ---------- 6 two tubes, one equation (wide; the prediction and two cards cover the picture, the apparatus over its band f3, the rule
# card, the talk and the lag card cover it again; the check alone)
S.append(slide('s06','t-concept wide','Two tubes, one equation','Gas volumes','Reading §6.6.1',f'''    {sim('s06-sim','hofmann','The Hofmann apparatus at the end of the run: hydrogen 40 mL over the negative electrode, oxygen 20 mL over the positive one, the readings 40 mL and 20 mL and the chip 2 : 1 by volume.')}
{band('s06-row','f3',caps('s06',[('Hydrogen 40 mL, oxygen 20 mL: 2 : 1 by volume.','the volumes')]),[HCAP],bk='demo')}
{cover('s06-cv',bigcard('s06-pr','Why is a little sodium sulfate added to the water?','predict',extra=badge('s06-bd1','demo'))+card('s06-c1','Sodium sulfate','Pure water barely carries a current. The salt carries it. It is not used up.','sodium sulfate','',badge('s06-bd2','demo'))+card('s06-c2','The equation',f'Only the water splits: {WEQS}.','the equation','',f'<p class="mline">Never use table salt, NaCl. It makes chlorine, a toxic gas.</p>'+badge('s06-bd3','demo')),'card')}
{cover('s06-cv2',rulecard('s06-rule',['The equation predicts the volumes.','Two hydrogen molecules form for each oxygen molecule.','Both gases are at the same temperature and pressure. So hydrogen takes up twice the volume.']),'rule')}
{cover('s06-tk',f'<div class="qrow talk" id="s06-tq" data-label="talk 60 s"><div class="card prompt"><p class="tag">Talk</p><p>Talk with a partner.</p><ol class="frames"><li>A real apparatus can differ a little from 2 : 1 because {GAP}.</li></ol>{bank(["oxygen","dissolves","water","at first"])}</div><div class="timer"></div></div>','talk')}
{cover('s06-cv3',card('s06-c3','At first','At first the oxygen can lag a little. Some of it dissolves in the water.','at first','',badge('s06-bd4','demo')),'card')}
{cover('s06-cq',check('s06','After 10 minutes, the oxygen tube holds 8.0 mL. How much hydrogen has collected?',['8.0 mL','16.0 mL','4.0 mL'],False,'B. Two volumes of hydrogen for each volume of oxygen: 8.0 mL × 2.','B',
  ['The volumes are not equal: the coefficients are 2 for H₂ and 1 for O₂.','Right. Two volumes of hydrogen for each volume of oxygen: 8.0 mL × 2.','The ratio is upside down. Hydrogen has the larger volume.']),'check','pcover pchk')}''',
 'The reading\'s §6.6.1: "Pure water barely conducts electricity, so a little sodium sulfate, Na₂SO₄, is dissolved in it. The salt carries the current, but it is not used up in the reaction. Only the water is split: 2H₂O(l) → 2H₂(g) + O₂(g). Sodium chloride is never used, because it gives toxic chlorine gas at the positive electrode." '
 'The item bank\'s u66-r2 is said here, not asked: "Why does the Hofmann apparatus use sodium sulfate solution, not sodium chloride solution?" Its wrong options: "Sodium chloride solution does not conduct electricity." and "Sodium sulfate is used up to make the hydrogen." The electrode reactions are out of core (no half-reactions in the reading). '
 'The rule card is the reading\'s simpler version; the standard version: "The equation also predicts the volumes: two molecules of hydrogen form for every molecule of oxygen. Both gases are at the same temperature and pressure, so hydrogen fills twice the volume." The lag card: "At first the oxygen volume can lag slightly, because some oxygen dissolves in the water. Once the water is saturated with oxygen, the ratio settles near 2 : 1. Real readings still vary slightly from tube to tube." '
 'The talk comes before the lag card (plan revision 2), with the reading\'s fourth exit starter (call 18). The check is u66-s1; it stands alone, its numbers in the question. The badge was shown with the apparatus earlier on the slide, so the check carries none. The misconception (the blueprint\'s 1): "Splitting water makes equal volumes of hydrogen and oxygen."',
 [dict(show=['s06-cv','s06-pr'],note='Prediction: why is a little sodium sulfate added to the water? Students write one line. Collect two answers; do not judge. ' + SAFEN['demo']),
  dict(hide='s06-pr',show='s06-c1',note='Pure water barely carries a current. The salt carries the current, but it is not used up in the reaction. The prediction\'s answer.'),
  dict(hide='s06-c1',show='s06-c2',note='Only the water splits: 2H₂O(l) → 2H₂(g) + O₂(g), read "two water yields two hydrogen plus oxygen". Never use table salt, NaCl: it gives toxic chlorine gas at the positive electrode. The bank\'s u66-r2 wrong ideas: "Sodium chloride solution does not conduct electricity." and "Sodium sulfate is used up to make the hydrogen."'),
  dict(hide='s06-cv',show=['s06-sim','s06-row','s06-p0'],stage='s06-sim:ratio',focus='s06-sim',note='The tubes from slide 3: hydrogen 40 mL, oxygen 20 mL, 2 : 1 by volume. Ask: which numbers in the equation match 2 : 1? The coefficients 2 and 1.'),
  dict(hide=['s06-sim','s06-row'],show=['s06-cv2','s06-rule'],note='Students copy the rule card: the equation predicts the volumes. Two hydrogen molecules form for each oxygen molecule. Both gases are at the same temperature and pressure, so hydrogen takes up twice the volume.'),
  dict(hide='s06-cv2',show='s06-tk',timer=60,note='Sixty seconds of talk with the starter and the bank: a real apparatus can differ a little from 2 : 1 because ____. Collect two answers.'),
  dict(hide='s06-tk',show=['s06-cv3','s06-c3'],note='The reading: at first the oxygen volume can lag slightly, because some oxygen dissolves in the water. Once the water is saturated with oxygen, the ratio settles near 2 : 1. Real readings still vary slightly from tube to tube.'),
  dict(hide='s06-cv3',show=['s06-cq','s06-check'],note='Hands up for A, B or C. The check stands alone, its numbers in the question. Listen for "equal volumes" (misconception 1).'),
  dict(show='s06-ans',cls={'s06-b':'right','s06-check':'done'},note=ans_note('B','16.0 mL. Two volumes of hydrogen for each volume of oxygen: 8.0 mL × 2.',[('A','8.0 mL','the volumes are not equal: the coefficients are 2 for H₂ and 1 for O₂.'),('C','4.0 mL','the ratio is upside down; hydrogen has the larger volume.')]) + ' The bank\'s u66-r1 (24.0 mL of hydrogen, 12.0 mL of oxygen) has the same two wrong answers: 24.0 mL (equal volumes) and 48.0 mL (the ratio upside down).')]))
# ---------- 7 Gay-Lussac's volumes (wide; the boxes over d1; the history card and the rule card cover the picture; the check alone)
S.append(slide('s07','t-concept wide',"Gay-Lussac's volumes",'Gas volumes','Reading §6.6.1',f'''    {sim('s07-sim','gasBoxes','Equal boxes are equal volumes: one box of hydrogen and one of chlorine under the word equation hydrogen plus chlorine yields hydrogen chloride, a dashed box with a question mark; then the balanced equation H₂(g) + Cl₂(g) → 2HCl(g) and two boxes of hydrogen chloride; then 50 mL in each box, 100 mL of hydrogen chloride in all.')}
{band('s07-row','d1',caps('s07',[('Equal boxes are equal volumes. One volume of hydrogen and one of chlorine.','the boxes'),('How many volumes of hydrogen chloride form?','predict'),
  ('Two volumes of hydrogen chloride.','the result'),('So 50 mL of hydrogen gives 100 mL of hydrogen chloride.','in mL')]))}
{cover('s07-cv',card('s07-c1','1808','Paris, December 31, 1808: Gay-Lussac read a paper about gases.','Gay-Lussac'),'card')}
{cover('s07-cv2',rulecard('s07-rule',['At the same temperature and pressure, gas volumes react in whole-number ratios.','The ratios are the coefficients.','This is the law of combining volumes.','It does not work for masses, liquids or solids.']),'rule')}
{cover('s07-cq',check('s07','When does the law of combining volumes apply?',['At any temperature and pressure, even different ones for each gas.','Only at 0 °C.','When all the gas volumes are measured at the same temperature and pressure.'],True,'C. Compare volumes only under the same conditions.','C',
  ['A gas expands when it is warmed. The volumes match the coefficients only when they share one temperature and pressure.','Any temperature works, if every gas shares one temperature and pressure.','Right. Gas volumes change with temperature and pressure. Compare them only under the same conditions.']),'check','pcover pchk')}''',
 'The reading\'s §6.6.1: "In Paris on December 31, 1808, Joseph Louis Gay-Lussac read a paper on gases that react. He had measured the volumes of reacting gases and of their gaseous products. These volumes always formed small whole-number ratios, such as 1 : 1 or 2 : 1. This pattern, now called the law of combining volumes, was published in 1809." '
 '"The ratios are the coefficients in the equation. Look at H₂(g) + Cl₂(g) → 2HCl(g). 1 volume of hydrogen and 1 of chlorine give 2 volumes of hydrogen chloride. So 50 mL of hydrogen gives 100 mL of hydrogen chloride. This works for gases only. It does not work for masses, liquids or solids." '
 + SAFEN['paper'] + ' The boxes carry the badge on every frame. The first frame shows the word equation only (no formulas, no coefficients), so the prediction stands on its own (plan revision 2). '
 'A student who predicts one volume reasons as Dalton did (the Honors box, slide 9\'s notes). The hook\'s second limit is named here: the balloons and the boxes compare volumes only at one temperature and pressure. '
 'The bank\'s u66-r3 (50 mL of hydrogen → 100 mL of hydrogen chloride) is this in-text example, shown, so it is not asked. Misconception 3 (the blueprint): "Gas volumes are in the ratio of the masses." The correction comes on slide 9. '
 'The check is u66-r4; it stands alone, as its subject is its options; the badge belongs to the boxes, not to the law.',
 [dict(show=['s07-sim','s07-row','s07-p0'],stage='s07-sim:hcl/start',focus='s07-sim',note='Equal boxes are equal volumes: one volume of hydrogen and one of chlorine, the word equation above them. The badge: on paper only, chlorine is toxic. ' + SAFEN['paper']),
  dict(hide='s07-p0',show='s07-p1',note='Prediction: how many volumes of hydrogen chloride form? Hands up for one, two or three. Listen for "one", Dalton\'s answer (slide 9\'s notes).'),
  dict(hide='s07-p1',show='s07-p2',stage='s07-sim:hcl/end',note='The balanced equation replaces the words: H₂(g) + Cl₂(g) → 2HCl(g). Two boxes of hydrogen chloride slide in: two volumes. The prediction\'s answer: two.'),
  dict(hide='s07-p2',show='s07-p3',stage='s07-sim:hcl/ml',note='In milliliters: 50 mL of hydrogen and 50 mL of chlorine give 100 mL of hydrogen chloride. The coefficient of HCl is 2.'),
  dict(hide=['s07-sim','s07-row'],show=['s07-cv','s07-c1'],note='History: in Paris on December 31, 1808, Joseph Louis Gay-Lussac read a paper on gases that react; it was published in 1809. His volumes always formed small whole-number ratios.'),
  dict(hide='s07-cv',show=['s07-cv2','s07-rule'],note='Students copy the rule card: at the same temperature and pressure, gas volumes react in whole-number ratios; the ratios are the coefficients; this is the law of combining volumes. It does not work for masses, liquids or solids. Misconception 3 (the blueprint): "Gas volumes are in the ratio of the masses."'),
  dict(hide='s07-cv2',show=['s07-cq','s07-check'],note='Hands up for A, B or C. The check stands alone: its subject is its options.'),
  dict(show='s07-ans',hide='s07-q',cls={'s07-c':'right','s07-check':'done'},note='The question steps back for the answer line, and the answer line is cut (the 35-word budget); say the full reason: ' + ans_note('C','when all the gas volumes are measured at the same temperature and pressure. Gas volumes change with temperature and pressure, so compare them only under the same conditions.',[('A','any temperature and pressure','a gas expands when it is warmed; the volumes match the coefficients only when they share one temperature and pressure.'),('B','only at 0 °C','any temperature works, if every gas shares one temperature and pressure.')]))]))
# ---------- 8 the camping stove (wide; the boxes over e1; the card, the we do and the check cover the picture)
S.append(slide('s08','t-concept wide','The camping stove','Gas volumes','Reading §6.6.1',f'''    {sim('s08-sim','gasBoxes','The propane Watch: C₃H₈(g) + 5O₂(g) → 3CO₂(g) + 4H₂O(l), the water marked liquid, no gas volume; one propane box of 2.50 L, then five oxygen boxes, 12.5 L in all, with the setup line; then three carbon dioxide boxes, 7.50 L in all, with its setup line.')}
{band('s08-row','e1',caps('s08',[(f'Watch: a camping stove burns 2.50 L of propane, {C3H8}.','watch'),('How many liters of oxygen does it use?','predict'),
  (f'2.50 L {C3H8} × 5 L {O2} / 1 L {C3H8} = 12.5 L {O2}.','oxygen'),(f'× 3 L {CO2} / 1 L {C3H8} = 7.50 L {CO2}.','carbon dioxide')]))}
{cover('s08-cv',card('s08-c1','The water','The water is liquid once cooled. So it has no gas volume here.','the water','',badge('s08-bd1','fuel')),'card')}
{cover('s08-wd',card('s08-w1','We do',f'{HCLEQ}. The gases share one temperature and pressure. What volume of HCl forms from 35.0 mL of {CL2}?','we do','',badge('s08-bd2','paper'))+card('s08-w2','Answer',f'35.0 mL {CL2} × 2 mL HCl / 1 mL {CL2} = 70.0 mL HCl.','we do: answer'),'we do')}
{cover('s08-cq',check('s08',f'Methane burns: {CH4EQS}. What volume of oxygen burns 3.0 L of methane at the same temperature and pressure?',['6.0 L','3.0 L','1.5 L'],False,f'A. Two volumes of {O2} for one volume of {CH4}.','A',
  ['Right. Two volumes of O₂ for one volume of CH₄.','The coefficient of O₂ is 2. So oxygen has twice the methane volume.','That halves the volume. Oxygen has the larger coefficient, so it has the larger volume.'],badge('s08-bq','fuel','qb')),'check','pcover pchk')}''',
 'The reading\'s §6.6.1 Watch: "A camping stove burns propane, C₃H₈. What volume of oxygen does 2.50 L of propane use, and what volume of carbon dioxide forms? All volumes are at the same temperature and pressure." C₃H₈(g) + 5O₂(g) → 3CO₂(g) + 4H₂O(l); 2.50 L C₃H₈ × 5 L O₂ / 1 L C₃H₈ = 12.5 L O₂; 2.50 L C₃H₈ × 3 L CO₂ / 1 L C₃H₈ = 7.50 L CO₂. '
 'Its check: "O₂ has the largest coefficient, so its volume is the largest. The water is liquid once cooled, so it has no gas volume here." The band\'s caption keeps the Watch\'s first sentence; its second ("All volumes are at the same temperature and pressure.") is the picture\'s line "same temperature and pressure" (the one-line band). ' + SAFEN['fuel'] + ' '
 'We do: the reading\'s Finish it, H₂(g) + Cl₂(g) → 2HCl(g), 35.0 mL of chlorine: 35.0 mL Cl₂ × 2 mL HCl / 1 mL Cl₂ = 70.0 mL HCl. Its hint: "The coefficient of HCl is twice the coefficient of Cl₂." The boxes hide for the we do, so the frame carries one equation; the chlorine badge returns with it. '
 'The check is u66-s3 (methane), with the fuel badge, since methane was not badged earlier on the slide. The bank\'s u66-r5 (a grill, 2.00 L of propane → 10.0 L of oxygen) is not asked: the Watch shows its method.',
 [dict(show=['s08-sim','s08-row','s08-p0'],stage='s08-sim:prop/given',focus='s08-sim',note='Watch: a camping stove burns 2.50 L of propane, C₃H₈. All volumes are at the same temperature and pressure (the picture\'s line). The water is marked liquid: no gas volume. The badge: fuels burn only in a lab burner or a teacher demonstration. ' + SAFEN['fuel']),
  dict(hide='s08-p0',show='s08-p1',note='Prediction: how many liters of oxygen does it use? Students write a number. Listen for "2.50 L" (equal volumes) and for grams.'),
  dict(hide='s08-p1',show='s08-p2',stage='s08-sim:prop/o2',note='Five O₂ boxes: 2.50 L C₃H₈ × 5 L O₂ / 1 L C₃H₈ = 12.5 L O₂. Liters of propane cancel. The prediction\'s answer: 12.5 L.'),
  dict(hide='s08-p2',show='s08-p3',stage='s08-sim:prop/co2',note='Three CO₂ boxes: 2.50 L C₃H₈ × 3 L CO₂ / 1 L C₃H₈ = 7.50 L CO₂. The reading\'s check: O₂ has the largest coefficient, so its volume is the largest.'),
  dict(hide=['s08-sim','s08-row'],show=['s08-cv','s08-c1'],note='The water is liquid once cooled, so it has no gas volume here. The law works for gases only.'),
  dict(hide='s08-cv',show=['s08-wd','s08-w1'],note='We do: H₂(g) + Cl₂(g) → 2HCl(g), 35.0 mL of chlorine. Students say the factor and the answer before the press. The badge: on paper only, chlorine is toxic. ' + SAFEN['paper']),
  dict(show='s08-w2',note='35.0 mL Cl₂ × 2 mL HCl / 1 mL Cl₂ = 70.0 mL HCl. The reading\'s hint: the coefficient of HCl is twice the coefficient of Cl₂.'),
  dict(hide='s08-wd',show=['s08-cq','s08-check','s08-bq'],note='Hands up for A, B or C. The check stands alone, the equation in its question, with the fuel badge: methane was not badged earlier on the slide.'),
  dict(show='s08-ans',hide='s08-q',cls={'s08-a':'right','s08-check':'done'},note='The question steps back for the answer line (the 35-word budget); the fuel badge stays, as on the check frame. ' + ans_note('A','6.0 L. Two volumes of O₂ for one volume of CH₄: 3.0 L × 2.',[('B','3.0 L','the coefficient of O₂ is 2, so oxygen has twice the methane volume.'),('C','1.5 L','that halves the volume; oxygen has the larger coefficient, so it has the larger volume.')]))]))
# ---------- 9 Avogadro's answer (wide; the 3D scene over d1, the boxes over e1; the rule and the correction cover the picture)
S.append(slide('s09','t-concept wide',"Avogadro's answer",'Gas volumes','Reading §6.6.1',f'''    {sim('s09-sim','rxnScenes','A 3D model of splitting water: two water molecules; every O–H bond breaks; the hydrogen atoms pair up into two H₂ molecules and the oxygen atoms into one O₂ molecule; the atom tally H 4, O 2 at every step; the chips 2 H₂ and 1 O₂, 2 : 1, the same as the tubes.')}
    {sim('s09-box','gasBoxes','Molecules in boxes: two hydrogen boxes and one oxygen box of equal size, four molecules in each box, 8 H₂ to 4 O₂, the ratio 2 : 1.',' over')}
{band('s09-row','d1',caps('s09',[('A model of splitting water: two water molecules.','the model'),('Every O–H bond breaks. The hydrogen atoms pair up, and the oxygen atoms pair up.','bonds break'),
  (f'Two {H2} molecules and one {O2}: 2 : 1, like the tubes.','the count'),('A box of hydrogen and a box of oxygen share size, temperature and pressure. Which holds more molecules?','predict')]))}
{band('s09-rowb','e1',caps('s09',[(f'Each box holds four molecules: 8 {H2} to 4 {O2}.','the boxes')],start=4))}
{cover('s09-cv',rulecard('s09-rule',['In 1811, Avogadro explained the law.','Equal volumes of gases hold equal numbers of molecules.','The gases must be at the same temperature and pressure.','So a volume ratio is a molecule ratio.']),'rule')}
{cover('s09-cv2',card('s09-c1','Volumes and masses','2 L of hydrogen weighs far less than 1 L of oxygen. Yet it holds twice the molecules.','volumes and masses'),'card')}
{cover('s09-cq',check('s09',"What was Avogadro's idea in 1811?",['Equal gas volumes always have equal masses.','At one temperature and pressure, equal gas volumes hold equal numbers of molecules.','Equal gas volumes hold equal numbers of atoms.'],True,'B. Volume ratios are molecule ratios.','B',
  ['A liter of oxygen has about 16 times the mass of a liter of hydrogen.','Right. So a ratio of volumes is a ratio of molecules: the coefficients.','The count is of molecules. H₂ and O₂ each have two atoms.']),'check','pcover pchk')}''',
 'The reading\'s §6.6.1 "Why the volumes match": "In 1811 Amedeo Avogadro explained Gay-Lussac\'s law with a hypothesis that Unit 5 introduced. Equal volumes of gases at the same temperature and pressure hold equal numbers of molecules. If a volume counts molecules, then a ratio of volumes is also a ratio of molecules. The coefficients of a balanced equation give exactly that ratio." Unit 5 met the idea: deck 5.1\'s 1811 line. '
 'The 3D scene is the reading\'s electrolysis model: two H₂O molecules; every O–H bond breaks; the hydrogen atoms pair up and the oxygen atoms pair up: two H₂ and one O₂. The tally reads H 4, O 2 at every step: every product atom is a reactant atom. The reading\'s other model, H₂ + Cl₂ → 2HCl, is said, not shown here (slide 7 drew it as boxes): one H₂ and one Cl₂ give two HCl. ' + SAFEN['demo'] + ' '
 'The box prediction comes after the scene, which only moves slide 6\'s equation (plan revision 2). The thread, said aloud: "A gas volume counts molecules. It does not weigh them." (on screen on slide 13). Misconception 3 (the blueprint): "Gas volumes are in the ratio of the masses." Its correction is the card. Predict now Q1 is answered here. '
 '<b>Honors, notes only, never assessed</b> (the reading\'s box "Why Dalton objected"): "John Dalton doubted Gay-Lussac\'s results. He pictured hydrogen and chlorine as single atoms. One atom of each could make only one particle of hydrogen chloride, so one volume of product, not two. Avogadro\'s answer was that each gas is made of molecules with two atoms, H₂ and Cl₂. Each molecule splits in the reaction, so one H₂ and one Cl₂ give two HCl. Two volumes of product are then exactly what the model predicts." '
 'The check is u66-s2, its stem and options cut to the 35-word budget (revision 2); the bank\'s full stem: "Avogadro explained the law of combining volumes in 1811. What was his idea?"',
 [dict(show=['s09-sim','s09-row','s09-p0'],stage='s09-sim:split/start',focus='s09-sim',note='A model of splitting water: two water molecules, H 4, O 2 in the tally. The model caption: real reactions involve vastly more particles; the motion is schematic, not the mechanism. In the real apparatus the gases form at two separate electrodes. ' + SAFEN['demo']),
  dict(hide='s09-p0',show='s09-p1',stage='s09-sim:split/end',note='Every O–H bond breaks. The hydrogen atoms pair up, and the oxygen atoms pair up. Watch the tally: H 4, O 2 at every step. A press during the play lets it finish.'),
  dict(hide='s09-p1',show='s09-p2',stage='s09-sim:split/count',note='Two H₂ molecules and one O₂: 2 : 1, like the tubes on slides 3 and 6. Ask: why would two molecules take twice the volume?'),
  dict(hide='s09-p2',show='s09-p3',note='Prediction: a box of hydrogen and a box of oxygen share size, temperature and pressure. Which holds more molecules? Hands up for hydrogen, oxygen, or the same. Listen for "hydrogen, it is lighter" and "oxygen, it is heavier" (misconception 3).'),
  dict(hide=['s09-sim','s09-row','s09-p3'],show=['s09-box','s09-rowb','s09-p4'],stage='s09-box:avo/water',focus='s09-box',note='Each box holds four molecules: two H₂ boxes and one O₂ box, 8 H₂ to 4 O₂, still 2 : 1. The prediction\'s answer: the same number. The discs are schematic.'),
  dict(hide=['s09-box','s09-rowb'],show=['s09-cv','s09-rule'],note='Students copy the rule card: in 1811, Avogadro explained the law. Equal volumes of gases hold equal numbers of molecules, at the same temperature and pressure. So a volume ratio is a molecule ratio. Say the thread: a gas volume counts molecules; it does not weigh them.'),
  dict(hide='s09-cv',show=['s09-cv2','s09-c1'],note='The blueprint\'s correction of misconception 3: 2 L of hydrogen weighs far less than 1 L of oxygen, yet it holds twice the molecules. Volumes follow moles.'),
  dict(hide='s09-cv2',show=['s09-cq','s09-check'],note='Hands up for A, B or C. The check stands alone: its subject is its options.'),
  dict(show='s09-ans',hide='s09-q',cls={'s09-b':'right','s09-check':'done'},note='The question steps back for the answer line, and the answer line is cut (the 35-word budget); say the full reason: ' + ans_note('B','at one temperature and pressure, equal gas volumes hold equal numbers of molecules. So a ratio of volumes is a ratio of molecules, which is the ratio of the coefficients.',[('A','equal masses','a liter of oxygen has about 16 times the mass of a liter of hydrogen; the numbers of molecules are equal, not the masses.'),('C','equal numbers of atoms','the count is of molecules; H₂ and O₂ are diatomic, so each molecule has two atoms.')]))]))
# ---------- 10 four gases, one mole each (wide; the molecule row over d1, then the boxes over the same band; the cards cover the picture)
S.append(slide('s10','t-concept wide','Four gases, one mole each','Molar volume','Reading §6.6.2',f'''    {sim('s10-sim','rxnScenes','Four gas molecules side by side in 3D, sizes from covalent radii: H₂, O₂, Cl₂ and HCl, with their molar masses 2.02, 32.00, 70.90 and 36.46 g/mol.')}
    {sim('s10-box','gasBoxes','One mole each of hydrogen, oxygen and chlorine in three equal boxes of 24.5 L at 25 °C and 1 atm, their masses different; then three boxes for one mole at 25 °C and 1 atm, 24.5 L; at 0 °C and 100 kPa, 22.71 L; at 0 °C and 101.325 kPa, 22.41 L, heights in proportion.',' over')}
{band('s10-row','d1',caps('s10',[('Four gas molecules. Their sizes and masses differ.','the molecules'),('One mole of each fills 24.5 L, at 25 °C and 1 atm.','one mole each'),
  ('Cool the gases to 0 °C at the same pressure. Does one mole still fill 24.5 L?','predict'),('At 0 °C and 101.325 kPa (1 atm): 22.41 L/mol.<br>At 0 °C and 100 kPa: 22.71 L/mol.','colder')]))}
{cover('s10-cv',card('s10-c1','Empty space','A gas is mostly empty space. So one mole of each fills about the same volume.','empty space'),'card')}
{cover('s10-cv2',rulecard('s10-rule',['One mole of any gas fills about the same volume: the molar volume.','The gases must share one temperature and pressure.','A gas grows when warmed and shrinks when the pressure rises.']),'rule')}
{cover('s10-cv3',card('s10-c2','Conditions','So always state the temperature and pressure. This course uses 24.5 L/mol at 25 °C and 1 atm.','conditions'),'card')}
{cover('s10-cq',check('s10','Why does a molar volume need its temperature and pressure?',['A gas expands when warmed and shrinks under higher pressure.','Different gases have different molar volumes.','It is only a rule for writing the unit.'],True,'A. 24.5 L/mol at 25 °C, 1 atm; 22.71 L/mol at 0 °C, 100 kPa.','A',
  ['Right. 24.5 L/mol at 25 °C and 1 atm, but 22.71 L/mol at 0 °C and 100 kPa.','At one temperature and pressure, any gas has nearly the same molar volume. The conditions are what change it.','The number itself changes with the conditions. Without them it can be wrong by several percent.']),'check','pcover pchk')}''',
 'The reading\'s §6.6.2: "At a given temperature and pressure, one mole of any gas fills nearly the same volume. This volume is the molar volume, measured in liters per mole (L/mol). Because a gas expands when warmed and contracts when the pressure rises, the conditions always matter. A molar volume is therefore always stated with its temperature and pressure." The reading\'s table: '
 '0 °C, 101.325 kPa (1 atm): 22.41 L/mol (CODATA 2022, NIST); 0 °C, 100 kPa: 22.71 L/mol (CODATA 2022, NIST); 25 °C, 1 atm: 24.5 L/mol (calculated from the gas constant, 24.47). "This book uses 24.5 L/mol at 25 °C and 1 atm, close to typical room conditions." '
 '"The values differ by up to 9%." "Unit 7 explains where the numbers come from." Never "STP", never 22.4 alone: each value goes with its own conditions. '
 'The molecule row is the reading\'s molecule viewer (sizes from covalent radii, bonds from NIST CCCBDB): the sizes and masses differ, but a gas is mostly empty space. Slide 9\'s rule applied to one mole comes before the drawing, so no prediction stands before it; the prediction asks the open question, what cooling does (plan call 26). No badge: no reaction. '
 'The bank\'s u66-r6 is said, not asked: "Which statement of a molar volume is complete?" ("24.5 L/mol at 25 °C and 1 atm"; not "24.5 L/mol" and not "22.71 L/mol at room temperature"). The check is u66-s5, cut to the 35-word budget (revision 2); the bank\'s stem: "Why must a molar volume always be given with a temperature and a pressure?" '
 'Misconception 2 (the blueprint): "A mole of gas has the same volume at any temperature." Predict now Q2 is answered here.',
 [dict(show=['s10-sim','s10-row','s10-p0'],stage='s10-sim:mols',focus='s10-sim',note='Four gas molecules, H₂, O₂, Cl₂ and HCl, drawn to scale from their covalent radii, with their molar masses: 2.02, 32.00, 70.90 and 36.46 g/mol. Their sizes and masses differ.'),
  dict(hide=['s10-sim','s10-p0'],show=['s10-box','s10-p1'],stage='s10-box:mol/three',focus='s10-box',note='Slide 9\'s rule for one mole: one mole of each gas fills 24.5 L, at 25 °C and 1 atm, though the masses differ (2.02 g, 32.00 g, 70.90 g).'),
  dict(hide=['s10-box','s10-row'],show=['s10-cv','s10-c1'],note='Why: a gas is mostly empty space, so the size of each molecule hardly matters. One mole of each fills about the same volume.'),
  dict(hide=['s10-cv','s10-p1'],show=['s10-box','s10-row','s10-p2'],note='Prediction: cool the gases to 0 °C at the same pressure. Does one mole still fill 24.5 L? Hands up for yes, more, or less. Listen for "24.5 works at any temperature" (misconception 2).'),
  dict(hide='s10-p2',show='s10-p3',stage='s10-box:mol/cold',note='At 0 °C and 101.325 kPa (1 atm): 22.41 L/mol. At 0 °C and 100 kPa: 22.71 L/mol. Colder gas, smaller volume. The prediction\'s answer: less. The hot-car balloon: a balloon left in a hot car grows with no air added. The values differ by up to 9%. Unit 7 explains where the numbers come from.'),
  dict(hide=['s10-box','s10-row'],show=['s10-cv2','s10-rule'],note='Students copy the rule card: one mole of any gas fills about the same volume, the molar volume, at one temperature and pressure. A gas grows when warmed and shrinks when the pressure rises.'),
  dict(hide='s10-cv2',show=['s10-cv3','s10-c2'],note='So always state the temperature and pressure. This course uses 24.5 L/mol at 25 °C and 1 atm. The bank\'s u66-r6: "24.5 L/mol at 25 °C and 1 atm" is complete; "24.5 L/mol" and "22.71 L/mol at room temperature" are not.'),
  dict(hide='s10-cv3',show=['s10-cq','s10-check'],note='Hands up for A, B or C. The check stands alone: its subject is its options.'),
  dict(show='s10-ans',hide='s10-q',cls={'s10-a':'right','s10-check':'done'},note='The question steps back for the answer line, and the answer line is cut (the 35-word budget); say the full reason: ' + ans_note('A','a gas expands when it is warmed and shrinks under a higher pressure, so one mole has no single volume: 24.5 L/mol at 25 °C and 1 atm, but 22.71 L/mol at 0 °C and 100 kPa.',[('B','different gases','at one temperature and pressure, any gas has nearly the same molar volume; the conditions are what change it.'),('C','only a rule for the unit','the number itself changes with the conditions; without them it can be wrong by several percent.')]))]))
# ---------- 11 moles and liters (wide; the rule first; the map over d1; the check alone, then beside n2/result)
S.append(slide('s11','t-concept wide','Moles and liters','Molar volume','Reading §6.6.2',f'''{cover('s11-cv',rulecard('s11-rule',['Liters = moles × molar volume.','Moles = liters ÷ molar volume.','Always write the temperature and pressure next to it.']),'rule')}
    {sim('s11-sim','stoichMap','The liters station: Lesson 6.5\'s balloon, 0.0601 mol of hydrogen, times 24.5 L/mol at 25 °C and 1 atm gives 1.47 L; then the arrow reversed: 1.00 L of hydrogen divided by 24.5 L/mol gives 0.04082 mol; then 2.00 mol of nitrogen times 22.71 L/mol at 0 °C and 100 kPa gives 45.4 L.')}
{band('s11-row','d1',caps('s11',[(f"Lesson 6.5's balloon: flask 4 made 0.0601 mol {H2}.",'the balloon'),('0.0601 mol × 24.5 L/mol = 1.47 L, at 25 °C and 1 atm.','to liters'),
  (f'1.00 L of {H2} at 25 °C and 1 atm. How many moles?','predict'),(f'1.00 L ÷ 24.5 L/mol = 0.04082 mol {H2}.','to moles')]))}
    <div class="sidecol col acc" id="s11-side">
{check('s11','What volume does 2.00 mol of nitrogen take up at 0 °C and 100 kPa (22.71 L/mol)?',['49.0 L','0.0881 L','45.4 L'],False,'C. 2.00 mol × 22.71 L/mol = 45.4 L.','C',
  ['That uses 24.5 L/mol, which belongs to 25 °C and 1 atm. Use the molar volume for the stated conditions.','That divides by the molar volume. Moles × L/mol gives liters.','Right. 2.00 mol × 22.71 L/mol = 45.4 L.'])}
    </div>''',
 'The reading\'s §6.6.2 box, a method fact, so the rule comes first (RULES 6): "Liters = moles × molar volume. Moles = liters ÷ molar volume." Its third line, "Write the temperature and pressure beside the molar volume every time.", is reworded on the card for the reading grade (revision 2): always write the temperature and pressure next to the molar volume. The units cancel: mol × L/mol leaves liters; L ÷ L/mol leaves moles. '
 'The Watch recalls deck 6.5\'s flask 4 (its liters map; reading-6-5.html): 0.0601 mol of H₂ × 24.5 L/mol = 1.47 L at 25 °C and 1 atm, because §6.6.2 has no moles-to-liters worked example (plan call 20). The reverse, 1.00 L ÷ 24.5 L/mol = 0.04082 mol, is the first step of slide 19\'s I do. '
 'No badge: no reaction is shown. The check is u66-s4; it stands alone, its conditions in the question; its answer frame shows the map beside the check. The bank\'s u66-r7 (0.500 mol O₂ → 12.3 L) is slide 19\'s you-do row 2.',
 [dict(show=['s11-cv','s11-rule'],note='The rule first, a method fact. Students copy it: liters = moles × molar volume; moles = liters ÷ molar volume. Always write the temperature and pressure next to it. Read "L/mol" as "liters per mole".'),
  dict(hide='s11-cv',show=['s11-sim','s11-row','s11-p0'],stage='s11-sim:mv/given',focus='s11-sim',note='Lesson 6.5\'s balloon: flask 4 made 0.0601 mol H₂. Students name the factor before the press: the molar volume at 25 °C and 1 atm.'),
  dict(hide='s11-p0',show='s11-p1',stage='s11-sim:mv/l',note='0.0601 mol × 24.5 L/mol = 1.47 L, at 25 °C and 1 atm. Moles cancel; liters are left. Deck 6.5 found the same balloon.'),
  dict(hide='s11-p1',show='s11-p2',note='Prediction: 1.00 L of H₂ at 25 °C and 1 atm. How many moles? Students write a number. Listen for "24.5 mol" (multiplying).'),
  dict(hide='s11-p2',show='s11-p3',stage='s11-sim:mv/back',note='The arrow reverses: 1.00 L ÷ 24.5 L/mol = 0.04082 mol H₂. Liters cancel; moles are left. The prediction\'s answer: about 0.04 mol.'),
  dict(hide=['s11-sim','s11-row'],show=['s11-check','s11-side'],cls={'s11-side':'chkfull'},note='Hands up for A, B or C. The check stands alone: the molar volume and its conditions are in the question.'),
  dict(show=['s11-ans','s11-sim'],stage='s11-sim:n2/result',cls={'s11-c':'right','s11-check':'done','s11-side':''},note=ans_note('C','2.00 mol × 22.71 L/mol = 45.4 L, at 0 °C and 100 kPa. The map shows it.',[('A','49.0 L','that uses 24.5 L/mol, which belongs to 25 °C and 1 atm; use the molar volume for the stated conditions.'),('B','0.0881 L','that divides by the molar volume; moles × L/mol gives liters.')]))]))
# ---------- 12 your turn: grams to liters (wide; the rule first; the map over d1; the check alone with work alone 90 s, then beside
# pero25/result, its stem stepped back: the picture draws the equation)
S.append(slide('s12','t-concept wide','Your turn: grams to liters','Molar volume','Reading §6.6.2',f'''{cover('s12-cv',rulecard('s12-rule',['A gas problem follows the path of Lesson 6.4.','Grams to moles, then the mole ratio, then moles to liters.']),'rule')}
    {sim('s12-sim','stoichMap','The map from 1.00 g of water to liters of oxygen at 25 °C and 1 atm: grams of water, moles of water, moles of oxygen, liters of oxygen, one step per press with each cancelled unit struck: 0.05549 mol, 0.02775 mol, 0.680 L; then the hydrogen peroxide map: 3.40 g, 0.1000 mol, 0.05000 mol of oxygen, 1.22 L at 25 °C and 1 atm.')}
{band('s12-row','d1',caps('s12',[(f'Watch: 1.00 g of water is split. What volume of {O2} forms at 25 °C and 1 atm?','watch'),(f'1.00 g ÷ 18.02 g/mol = 0.05549 mol {H2O}.','step 1'),
  (f'× 1 mol {O2} / 2 mol {H2O} = 0.02775 mol {O2}.','step 2'),(f'× 24.5 L/mol = 0.680 L {O2}. The hydrogen would be 1.36 L.','step 3')]))}
    <div class="sidecol col acc" id="s12-side">
      <div class="qrow" id="s12-wq" data-label="work alone 90 s"><div class="wq"><div class="card" data-zoom="none"><p>Work alone.</p></div><div class="rstrip" id="s12-mc" data-label="the path" data-zoom="strip">{chips(['grams → moles → moles → liters'])}</div></div><div class="timer"></div></div>
{check('s12',f'3.40 g of {H2O2} (34.01 g/mol) decomposes: {PEREQ}. What volume of {O2} forms at 25 °C and 1 atm (24.5 L/mol)?',['2.45 L','1.22 L','1.12 L'],False,f'B. 0.1000 mol {H2O2} → 0.0500 mol {O2} × 24.5 L/mol = 1.22 L.','B',
  ['That skips the mole ratio. Two H₂O₂ molecules give one O₂ molecule, so halve the moles.','Right. 3.40 ÷ 34.01 = 0.1000 mol H₂O₂ → 0.0500 mol O₂ (2 : 1) × 24.5 L/mol = 1.22 L.','That uses 22.41 L/mol, which belongs to 0 °C and 101.325 kPa. At 25 °C and 1 atm use 24.5 L/mol.'],badge('s12-bq','sim','qb'))}
    </div>''',
 'The rule card shortens the reading\'s simpler version (§6.6.2): "A gas problem follows the path of Lesson 6.4. Change grams into moles with the molar mass. Use the coefficients for the mole ratio. Then change moles into liters with the molar volume." It comes first (RULES 6). '
 'The Watch is the reading\'s worked example: "What volume of oxygen forms when 1.00 g of water is split? The gas is measured at 25 °C and 1 atm." 1.00 g H₂O × 1 mol H₂O / 18.02 g H₂O × 1 mol O₂ / 2 mol H₂O × 24.5 L O₂ / 1 mol O₂; 0.05549 mol H₂O → 0.02775 mol O₂ → 0.680 L O₂. '
 'Its check: "Half as many moles of O₂ as of water, about 1/36 mol, times 24.5 L/mol is about 0.7 L. The hydrogen would be twice as much, 1.36 L." ' + SAFEN['demo'] + ' '
 'The bank\'s u66-r8 is said, not asked: "9.01 g of water (18.02 g/mol) is split: 2H₂O → 2H₂ + O₂. What volume of hydrogen forms at 25 °C and 1 atm (24.5 L/mol)?" Right: 12.3 L. Its wrong options: 6.13 L (uses 2 : 1, the oxygen\'s ratio) and 221 L ("That multiplies grams by the molar volume. Turn grams into moles first, by dividing by 18.02 g/mol."). Checkpoint 2 returns to that error. '
 'The check is u66-s6, its numbers and its molar volume in the stem (call 1), with "Simulation only.", since hydrogen peroxide was not badged earlier on the slide. ' + SAFEN['sim'] + ' On the check frame the rule shrinks to the chip "grams → moles → moles → liters", so the frame stays under 35 words. '
 'Its answer frame shows the peroxide map beside the check (the map draws the equation and its badge), so the stem and the check\'s badge step back. Slide 19\'s we do returns to the same 3.40 g at 0 °C and 100 kPa.',
 [dict(show=['s12-cv','s12-rule'],note='The rule first. Students copy it: a gas problem follows the path of Lesson 6.4: grams to moles, then the mole ratio, then moles to liters.'),
  dict(hide='s12-cv',show=['s12-sim','s12-row','s12-p0'],stage='s12-sim:w2o/given',focus='s12-sim',note='Watch: 1.00 g of water is split, 2H₂O → 2H₂ + O₂. What volume of O₂ forms at 25 °C and 1 atm? Students name the first factor: divide by 18.02 g/mol. The badge: a teacher demonstration. ' + SAFEN['demo']),
  dict(hide='s12-p0',show='s12-p1',stage='s12-sim:w2o/s1',note='1.00 g ÷ 18.02 g/mol = 0.05549 mol H₂O; grams of water cancel. Next factor? The mole ratio, water on the bottom.'),
  dict(hide='s12-p1',show='s12-p2',stage='s12-sim:w2o/s2',note='× 1 mol O₂ / 2 mol H₂O = 0.02775 mol O₂. Next factor? The molar volume at 25 °C and 1 atm.'),
  dict(hide='s12-p2',show='s12-p3',stage='s12-sim:w2o/s3',note='× 24.5 L/mol = 0.680 L O₂; only liters of oxygen are left. The reading\'s check: half as many moles of O₂ as of water, about 1/36 mol, times 24.5 L/mol is about 0.7 L. The hydrogen would be twice as much, 1.36 L. The bank\'s u66-r8 (9.01 g of water → 12.3 L of hydrogen): listen for 221 L (grams × molar volume) and 6.13 L (the oxygen\'s ratio).'),
  dict(hide=['s12-sim','s12-row'],show=['s12-check','s12-q','s12-wq','s12-bq','s12-side'],cls={'s12-side':'chkfull'},timer=90,note='Work alone for 90 seconds on the check, then hands up for A, B or C. The chip keeps the path: grams → moles → moles → liters. The badge: a simulation only. ' + SAFEN['sim']),
  dict(hide=['s12-q','s12-wq','s12-bq'],show=['s12-ans','s12-sim'],stage='s12-sim:pero25/result',cls={'s12-b':'right','s12-check':'done','s12-side':''},note='The stem steps back for the answer: the map draws the equation and its badge. ' + ans_note('B','1.22 L. 3.40 ÷ 34.01 = 0.1000 mol H₂O₂ → 0.0500 mol O₂ (2 : 1) × 24.5 L/mol = 1.22 L.',[('A','2.45 L','that skips the mole ratio; two H₂O₂ molecules give one O₂ molecule, so halve the moles.'),('C','1.12 L','that uses 22.41 L/mol, which belongs to 0 °C and 101.325 kPa; at 25 °C and 1 atm use 24.5 L/mol.')]))]))
# ---------- 13 one picture: gas volumes (t-summary tfill: the boxes left, the review rows right)
RV = [('Volume of one gas, from another',['× the ratio of coefficients','same temperature and pressure']),('Liters, from moles',['× the molar volume','with its conditions']),
      ('Moles, from liters',['÷ the molar volume','with its conditions'])]
S.append(slide('s13','t-summary tfill','One picture: gas volumes','Summary','Reading Review',f'''    {sim('s13-sim','gasBoxes','The summary: two hydrogen boxes and one oxygen box, equal boxes, equal volumes; one mole of gas, 24.5 L at 25 °C and 1 atm; the chips volume ratio equals the coefficients, and liters equal moles times the molar volume.')}
    <div class="acc s13c nolone">
      <div class="card rv" id="s13-rv" data-label="the review rows" data-zoom="none">
''' + '\n'.join(f'      <div class="rstrip" id="s13-r{k+1}" data-label="review row {k+1}" data-zoom="strip"><p class="lbl">{a}</p>{chips(b)}</div>' for k, (a, b) in enumerate(RV)) + f'''
      </div>
      <p class="line" id="s13-thread" data-label="the thread">A gas volume counts molecules.</p>
      <div class="qrow" id="s13-w" data-label="write 90 s"><div><ol class="frames"><li>To find liters of a gas from grams, I {GAP}.</li></ol>{bank(["moles","mole ratio","molar volume","conditions"])}</div><div class="timer"></div></div>
    </div>''',
 'One picture closes period 1: the boxes of slides 7 to 10 with the reading\'s review table\'s first three rows, shortened to the slide\'s own label lines and chips: "Volume of one gas, from another" (× the ratio of coefficients, same temperature and pressure); "Liters, from moles" (× the molar volume, with its conditions); "Moles, from liters" (÷ the molar volume, with its conditions; the review table\'s "for the stated conditions"). '
 'The review table\'s last two rows (theoretical yield, percent yield) are period 2\'s. The thread: "A gas volume counts molecules." (the reading\'s "A gas volume counts molecules. It does not weigh them.", cut). Period 1 ends here: collect three notebooks.',
 [dict(show=['s13-r1','s13-rv'],stage='s13-sim:sum',focus='s13-sim',note='The boxes from slides 7 to 9: equal boxes, equal volumes. Row 1: the volume of one gas from another, × the ratio of coefficients, at the same temperature and pressure (slides 6 to 8).'),
  dict(show='s13-r2',note='Row 2: liters from moles, × the molar volume, with its conditions (slides 10 and 11).'),
  dict(show='s13-r3',note='Row 3: moles from liters, ÷ the molar volume, with its conditions (slide 11). Slide 12 joined the rows to 6.4\'s path: grams, moles, moles, liters.'),
  dict(show='s13-thread',note='The thread line, said together: a gas volume counts molecules. It does not weigh them.'),
  dict(hide='s13-thread',show='s13-w',timer=90,note='Ninety seconds of writing with the frame and the word bank; the thread steps back for the write step (as on the one-picture summary of deck 6.5). End of period 1; collect three notebooks.')]))
# ---------- 14 warm-up (period 2 starts; the questions first, then the timer with the frames and the bank, then one answer per press)
S.append(slide('s14','t-turn two','Warm-up','Warm-up','Reading §6.6.1, §6.6.2',f'''    <div class="qrow" id="s14-q" data-label="answer in your notebook, 90 s">
      <div class="card"><p>Answer in your notebook.</p><ol class="frames"><li>Gas volumes react in the ratio of the {GAP}.</li><li>A gas grows when {GAP} and shrinks when {GAP} rises.</li><li>Grams → {GAP} → {GAP} → liters.</li></ol>{bank(["coefficients","warmed","the pressure","moles","mole ratio"])}</div>
      <div class="timer"></div>
    </div>
    <table class="tbl fill wu" id="s14-tbl">
      <thead><tr><th>Question</th><th>Answer</th></tr></thead>
      <tbody>
        <tr><td>What does the law of combining volumes say?</td><td class="slot"><span data-b="s14-a1" data-label="answer 1">Gas volumes react in the ratio of the coefficients, at one temperature and pressure.</span></td></tr>
        <tr><td>Why does a molar volume need its conditions?</td><td class="slot"><span data-b="s14-a2" data-label="answer 2">A gas grows when warmed and shrinks when the pressure rises.</span></td></tr>
        <tr><td>Name the steps from grams of water to liters of oxygen.</td><td class="slot"><span data-b="s14-a3" data-label="answer 3">Grams to moles, the mole ratio, moles to liters.</span></td></tr>
      </tbody>
    </table>''',
 'Period 2 starts here. The three questions retrieve period 1: the law of combining volumes (slide 7), the molar volume\'s conditions (slide 10), and the path from grams to liters (slide 12). The frames and the bank are the RULES 7 support for the written answers (plan revision 2).',
 [dict(note='Students read the three questions while you take attendance.'),
  dict(show='s14-q',timer=90,note='Ninety seconds. Students answer in the notebook with the three frames; the word bank stays up.'),
  dict(show='s14-a1',note='Gas volumes react in the ratio of the coefficients, at one temperature and pressure: the law of combining volumes. Listen for "the ratio of the masses" (misconception 3).'),
  dict(show='s14-a2',note='A gas grows when warmed and shrinks when the pressure rises: 24.5 L/mol at 25 °C and 1 atm, 22.71 L/mol at 0 °C and 100 kPa.'),
  dict(show='s14-a3',note='Grams to moles (÷ 18.02 g/mol), the mole ratio (1 mol O₂ / 2 mol H₂O), moles to liters (× 24.5 L/mol at 25 °C and 1 atm).')]))
# ---------- 15 the most product (wide; the lab over d1, the card, the prediction and the rule cover it, the map over e1; the we do and
# the check cover the picture)
S.append(slide('s15','t-concept wide','The most product','Yield','Reading §6.6.3',f'''    {sim('s15-sim','yieldLab','The yield lab: a beaker of calcium chloride solution with 2.22 g of CaCl₂ and a beaker of sodium carbonate solution in excess; one is poured into the other and a white solid forms, CaCl₂(aq) + Na₂CO₃(aq) → CaCO₃(s) + 2NaCl(aq).')}
    {sim('s15-map','stoichMap','The map from 2.22 g of CaCl₂, the limiting reactant, to grams of calcium carbonate: 0.02000 mol of CaCl₂, 0.02000 mol of CaCO₃, 2.002 g, the theoretical yield, 2.00 g.',' over')}
{band('s15-row','d1',caps('s15',[(f'A class mixes two solutions. 2.22 g of {CACL2} is dissolved in one.','the solutions'),('A white solid forms: calcium carbonate, the precipitate.','the precipitate')]))}
{band('s15-rowb','e1',caps('s15',[(f'Start from the limiting reactant, 2.22 g of {CACL2}.','the start'),(f'2.22 g ÷ 110.98 g/mol = 0.02000 mol {CACL2}.','step 1'),
  (f'× 1 mol {CACO3} / 1 mol {CACL2} = 0.02000 mol {CACO3}.','step 2'),('× 100.09 g/mol = 2.002 g, the theoretical yield, 2.00 g.','step 3')],start=2))}
{cover('s15-cv',card('s15-c1','In excess',f'{NA2CO3} is in excess. So {CACL2} is the limiting reactant.','in excess','',badge('s15-bd1','lab'))+bigcard('s15-pr',f'At most, how much {CACO3} can form? More or less than 2.22 g?','predict',extra=badge('s15-bd2','lab')),'card')}
{cover('s15-cv2',rulecard('s15-rule',['An equation gives the most product a reaction can make.','This amount is the theoretical yield. It comes from the limiting reactant.','The mass you collect and weigh is the actual yield.']),'rule')}
{cover('s15-wd',card('s15-w1','We do',f'Your turn: 5.55 g of {CACL2}. What is the theoretical yield?','we do','',badge('s15-bd3','lab'))+card('s15-w2','Answer',f'0.05001 mol {CACL2} → 0.05001 mol {CACO3} × 100.09 g/mol = 5.01 g.','we do: answer'),'we do')}
{cover('s15-cq',check('s15','What is the theoretical yield of a reaction?',['The most product possible, calculated from the equation and the limiting reactant.','The mass of product collected and weighed.','The actual yield ÷ the theoretical yield × 100%.'],True,'A. It is calculated, not measured.','A',
  ['Right. It is calculated, not measured.','That is the actual yield. The theoretical yield is calculated from the equation.','That is the percent yield. The theoretical yield is the calculated maximum.']),'check','pcover pchk')}''',
 'The reading\'s §6.6.3: "A balanced equation predicts the maximum amount of product a reaction can make. This amount, calculated from the limiting reactant, is the theoretical yield. The mass of product actually collected and weighed is the actual yield." The limiting reactant is Lesson 6.5\'s. 6.5\'s pointer, said: "The next lesson calls this amount the theoretical yield." The anticipation guide\'s ag5, said: the theoretical yield is calculated from the limiting reactant, which is used up first, so it sets the most product that can form. '
 'The Watch is the reading\'s worked example: "A solution of 2.22 g of CaCl₂ is mixed with excess Na₂CO₃." CaCl₂(aq) + Na₂CO₃(aq) → CaCO₃(s) + 2NaCl(aq); CaCl₂ 110.98 g/mol, CaCO₃ 100.09 g/mol; 2.22 g CaCl₂ × 1 mol CaCl₂ / 110.98 g CaCl₂ × 1 mol CaCO₃ / 1 mol CaCl₂ × 100.09 g CaCO₃ / 1 mol CaCO₃ = 2.002 g, reported as 2.00 g CaCO₃. ' + SAFEN['lab'] + ' '
 'The precipitate is recognized from the (s) in the equation and the white solid (solubility rules are Unit 8). The band\'s first map caption ("Start from the limiting reactant, 2.22 g of CaCl₂.") is the deck\'s own, as deck 6.5 started its map. '
 'The bank\'s u66-r12 (2.22 g of CaCl₂ → 2.00 g of CaCO₃) is this Watch; its wrong answers, to listen for: "2.22 g" ("Mass is conserved for the whole reaction, not for each substance") and "2.34 g" (the mass of NaCl, the other product). '
 'We do: the reading\'s On your own, 5.55 g ÷ 110.98 g/mol = 0.05001 mol CaCl₂ → 0.05001 mol CaCO₃ × 100.09 g/mol = 5.01 g CaCO₃ (unrounded 5.005 g; slide 16\'s check states its own 5.01 g). '
 'The check is u66-r9; it stands alone, as its subject is its options. Misconception 5 (the blueprint): "The theoretical yield comes from whichever reactant is given first."',
 [dict(show=['s15-sim','s15-row','s15-p0'],stage='s15-sim:mix',focus='s15-sim',note='A class activity: two solutions. 2.22 g of CaCl₂ is dissolved in one; the sodium carbonate solution is in excess. The badge: class activity, eye protection on, wash your hands after the lab. ' + SAFEN['lab']),
  dict(hide='s15-p0',show='s15-p1',stage='s15-sim:pour',note='Pour one into the other: a white solid forms, calcium carbonate, the precipitate. The (s) in the equation says it is a solid.'),
  dict(hide=['s15-sim','s15-row'],show=['s15-cv','s15-c1'],note='Na₂CO₃ is in excess, so CaCl₂ is the limiting reactant (Lesson 6.5). Misconception 5: the theoretical yield does not come from whichever reactant is given first.'),
  dict(hide='s15-c1',show='s15-pr',note='Prediction: at most, how much CaCO₃ can form? More or less than 2.22 g? Hands up for more, less, or the same. Listen for "2.22 g, mass is conserved" and for 2.34 g (the NaCl).'),
  dict(hide='s15-cv',show=['s15-cv2','s15-rule'],note='Students copy the rule card: an equation gives the most product a reaction can make. This amount is the theoretical yield; it comes from the limiting reactant. The mass you collect and weigh is the actual yield.'),
  dict(hide='s15-cv2',show=['s15-map','s15-rowb','s15-p2'],stage='s15-map:ty/given',focus='s15-map',note='The map starts at 2.22 g of CaCl₂, the limiting reactant. Students name the first factor: divide by 110.98 g/mol.'),
  dict(hide='s15-p2',show='s15-p3',stage='s15-map:ty/s1',note='2.22 g ÷ 110.98 g/mol = 0.02000 mol CaCl₂; grams cancel. Next factor? The mole ratio, 1 : 1.'),
  dict(hide='s15-p3',show='s15-p4',stage='s15-map:ty/s2',note='× 1 mol CaCO₃ / 1 mol CaCl₂ = 0.02000 mol CaCO₃. Next factor? The molar mass of CaCO₃, 100.09 g/mol.'),
  dict(hide='s15-p4',show='s15-p5',stage='s15-map:ty/s3',note='× 100.09 g/mol = 2.002 g, the theoretical yield, reported as 2.00 g. The prediction\'s answer: less than 2.22 g. Wrong answers to listen for: 2.22 g (mass is conserved for the whole reaction, not for each substance) and 2.34 g (the mass of NaCl, the other product).'),
  dict(hide=['s15-map','s15-rowb'],show=['s15-wd','s15-w1'],note='We do: 5.55 g of CaCl₂. What is the theoretical yield? Students say each factor before the press: ÷ 110.98 g/mol, × 1 mol CaCO₃ / 1 mol CaCl₂, × 100.09 g/mol.'),
  dict(show='s15-w2',note='5.55 g ÷ 110.98 g/mol = 0.05001 mol CaCl₂ → 0.05001 mol CaCO₃ × 100.09 g/mol = 5.01 g (5.005 g unrounded). Slide 16\'s check uses 5.01 g.'),
  dict(hide='s15-wd',show=['s15-cq','s15-check'],note='Hands up for A, B or C. The check stands alone: its subject is its options.'),
  dict(show='s15-ans',hide='s15-q',cls={'s15-a':'right','s15-check':'done'},note='The question steps back for the answer line (the 35-word budget). ' + ans_note('A','the most product that can form, calculated from the equation and the limiting reactant. It is calculated, not measured.',[('B','the mass collected','that is the actual yield; the theoretical yield is calculated from the equation.'),('C','actual ÷ theoretical × 100%','that is the percent yield; the theoretical yield is the calculated maximum.')]))]))
# ---------- 16 percent yield (wide; the lab over d1, the rule covers it, the map over e1, the lab's bars over d1; the check alone)
S.append(slide('s16','t-concept wide','Percent yield','Yield','Reading §6.6.3',f'''    {sim('s16-sim','yieldLab','The yield lab: the mixture filtered through a weighed paper, the white solid on the paper and the clear sodium chloride solution in the flask; the dried solid on a balance reading 1.85 g, paper subtracted; then two bars, the theoretical yield 2.002 g with its 100% mark and the actual yield 1.85 g, the percent yield 92.4%.')}
    {sim('s16-map','stoichMap','The percent yield: the actual yield 1.85 g divided by the theoretical yield 2.002 g times 100% gives 92.4%, using the unrounded 2.002 g.',' over')}
{band('s16-row','d1',caps('s16',[('Filter through a weighed paper. The solid stays on the paper.','the filter'),('The dried solid is weighed. Exactly 2.00 g, more, or less?','predict'),
  ('Dried, cooled and weighed, paper subtracted: 1.85 g. That is the actual yield.','the balance')])+caps('s16',[('A little under 100%: a careful lab still loses a little solid.','the bars')],start=5))}
{band('s16-rowb','e1',caps('s16',[('Divide the actual yield by the theoretical yield.','the percent'),('1.85 g ÷ 2.002 g × 100% = 92.4%.','the result')],start=3))}
{cover('s16-cv',rulecard('s16-rule',['The two rarely match. Some product is lost, or it is not pure.','Percent yield = actual ÷ theoretical × 100%.']),'rule')}
{cover('s16-cq',check('s16',f'A lab\'s theoretical yield of {CACO3} is 5.01 g. The dried solid has a mass of 4.62 g. What is the percent yield?',['108%','0.922%','92.2%'],False,'C. 4.62 g ÷ 5.01 g × 100% = 92.2%.','C',
  ['That divides the theoretical yield by the actual yield. The actual yield goes on top.','Multiply by 100% to turn the fraction into a percent.','Right. 4.62 g ÷ 5.01 g × 100% = 92.2%.']),'check','pcover pchk')}''',
 'The reading\'s §6.6.3 lab procedure: "In the laboratory, the mixture is poured through a filter paper of known mass. The precipitate remains on the paper, while the sodium chloride solution passes through as the filtrate. The precipitate is rinsed with distilled water, dried in an oven, cooled and weighed. Subtracting the mass of the filter paper from the total gives the actual yield." In steps: weigh the paper, filter, rinse, dry, cool, weigh, subtract the paper. '
 'The rule card is the reading\'s simpler version (§6.6.3), its last sentence written as a formula: "The two rarely match. Some product is lost, or it is not pure. Percent yield compares them: actual ÷ theoretical × 100%." The Watch\'s result: "Percent yield = 1.85 g ÷ 2.002 g × 100% = 92.4%." Its check: "The percent step used the unrounded 2.002 g. A yield slightly under 100% fits a careful lab that lost a small amount of solid." '
 'The careful run is the reading\'s Watch (1.85 g, 92.4%); the lab model\'s careful run (1.92 g, 95.9%) is not shown, so there is one careful number (plan call 16). ' + SAFEN['lab'] + ' The band\'s first percent caption ("Divide the actual yield by the theoretical yield.") is the deck\'s own, the rule\'s formula in words. '
 'The check is u66-s7; it stands alone, its numbers in the question. It gives its theoretical yield as 5.01 g, so 92.2% is its answer; a student who carries slide 15\'s unrounded 5.005 g gets 92.3%, which is also right for that value (revision 2). The bank\'s u66-r10 (2.00 g and 1.70 g) is slide 19\'s you-do row 3.',
 [dict(show=['s16-sim','s16-row','s16-p0'],stage='s16-sim:filter',focus='s16-sim',note='The lab procedure: weigh a filter paper, then pour the mixture through it. The solid stays on the paper; the salt solution goes through. Then rinse the solid with water, dry it in an oven, let it cool, weigh it, and subtract the mass of the paper.'),
  dict(hide='s16-p0',show='s16-p1',note='Prediction: the dried solid is weighed. Exactly 2.00 g, more, or less? Hands up for each. Count; do not judge.'),
  dict(hide='s16-p1',show='s16-p2',stage='s16-sim:weigh',note='Dried, cooled and weighed, paper subtracted: 1.85 g. That is the actual yield. The prediction\'s answer: a little less.'),
  dict(hide=['s16-sim','s16-row'],show=['s16-cv','s16-rule'],note='Students copy the rule card: the two rarely match; some product is lost, or it is not pure. Percent yield = actual ÷ theoretical × 100%. The actual yield goes on top.'),
  dict(hide='s16-cv',show=['s16-map','s16-rowb','s16-p3'],stage='s16-map:pct/given',focus='s16-map',note='Actual yield 1.85 g; theoretical yield 2.002 g. Divide the actual yield by the theoretical yield.'),
  dict(hide='s16-p3',show='s16-p4',stage='s16-map:pct/result',note='1.85 g ÷ 2.002 g × 100% = 92.4%. The percent step uses the unrounded 2.002 g.'),
  dict(hide=['s16-map','s16-rowb','s16-p2'],show=['s16-sim','s16-row','s16-p5'],stage='s16-sim:bars',note='The bars: the actual yield a little under the theoretical yield\'s 100% mark. A little under 100%: a careful lab still loses a little solid.'),
  dict(hide=['s16-sim','s16-row'],show=['s16-cq','s16-check'],note='Hands up for A, B or C. The check stands alone, its numbers in the question.'),
  dict(show='s16-ans',cls={'s16-c':'right','s16-check':'done'},note=ans_note('C','4.62 g ÷ 5.01 g × 100% = 92.2%. A student who used slide 15\'s unrounded 5.005 g gets 92.3%, also right for that value.',[('A','108%','that divides the theoretical yield by the actual yield; the actual yield goes on top.'),('B','0.922%','multiply by 100% to turn the fraction into a percent.')]))]))
# ---------- 17 a second student's solid (wide; the lab over d1; the rule covers it; the check alone)
S.append(slide('s17','t-concept wide',"A second student's solid",'Yield','Reading §6.6.3',f'''    {sim('s17-sim','yieldLab','A second run: the dried solid on the balance reads 2.31 g; then the bars, the actual yield past the theoretical yield\'s 100% mark, 115.4%; then a closer look: drops on the solid, the label solid still wet and the chip too high.')}
{band('s17-row','d1',caps('s17',[('Another student starts with the same 2.22 g. This solid weighs 2.31 g.','the balance'),('What is the percent yield?','predict'),
  ('2.31 g ÷ 2.002 g × 100% = 115.4%.','the percent'),('Where could the extra 0.31 g come from?','predict'),('Look closer: the solid is still wet.','look closer')]))}
{cover('s17-cv',rulecard('s17-rule',['A yield over 100% does not mean extra matter formed.',f'Atoms are conserved. The theoretical yield is the most {CACO3} that can form.','The extra mass is something else, usually water in a damp solid.']),'rule')}
{cover('s17-cq',check('s17','A damp solid gives a 112% yield. Why?',['The reaction made more product than the equation allows.','Water in the solid adds mass. The actual yield is too large.','The limiting reactant ran out too early.'],True,'B. A real yield cannot be above 100%.','B',
  ['Atoms are conserved, so no reaction makes more than its theoretical yield. The extra mass is an error.','Right. Dry the solid fully, then weigh it again. A real yield cannot be above 100%.','Running out is what a limiting reactant always does. It sets the theoretical yield. It cannot push the yield above 100%.']),'check','pcover pchk')}''',
 'The reading\'s Finish it: "Another student starts with the same 2.22 g of CaCl₂ (theoretical yield 2.002 g) and weighs 2.31 g of solid. What is the percent yield?" 2.31 g ÷ 2.002 g × 100% = 115.4%. "Above 100%, so the solid holds something besides CaCO₃." Its hint: "The actual yield goes on top." '
 'The reading\'s §6.6.3, simpler version: "A yield over 100% does not mean extra matter formed. Atoms are conserved. So the theoretical yield is the most CaCO₃ that can form. The extra mass is something else. Usually it is water in a damp solid. Salt that was not rinsed off adds mass too." The model\'s still-wet run: 2.31 g, 115.4%. ' + SAFEN['lab'] + ' '
 'The first two frames show the solid as in slide 16, with no drops, no label and no chip, so the predictions stand (plan revision 2); the cause comes with the closer look. '
 'The check is u66-r11, cut to the 35-word budget (revision 2); the bank\'s full stem: "A student weighs a precipitate while it is still damp and reports a percent yield of 112%. What is the best explanation?" Misconception 4 (the blueprint): "A percent yield of 115% means the reaction made extra product." Predict now Q3 is answered here.',
 [dict(show=['s17-sim','s17-row','s17-p0'],stage='s17-sim:wet/weigh',focus='s17-sim',note='Another student starts with the same 2.22 g of CaCl₂, theoretical yield 2.002 g. This solid weighs 2.31 g.'),
  dict(hide='s17-p0',show='s17-p1',note='Prediction: what is the percent yield? Students work it in the notebook. The actual yield goes on top.'),
  dict(hide='s17-p1',show='s17-p2',stage='s17-sim:wet/bars',note='2.31 g ÷ 2.002 g × 100% = 115.4%. The bar passes the 100% mark.'),
  dict(hide='s17-p2',show='s17-p3',note='Prediction: where could the extra 0.31 g come from? Students write one idea. Listen for "the reaction made extra product" (misconception 4).'),
  dict(hide='s17-p3',show='s17-p4',stage='s17-sim:wet/why',note='Look closer: drops on the solid, still wet. The chip says too high. Water adds mass. Salt that was not rinsed off adds mass too.'),
  dict(hide=['s17-sim','s17-row'],show=['s17-cv','s17-rule'],note='Students copy the rule card: a yield over 100% does not mean extra matter formed. Atoms are conserved; the theoretical yield is the most CaCO₃ that can form. The extra mass is something else, usually water in a damp solid.'),
  dict(hide='s17-cv',show=['s17-cq','s17-check'],note='Hands up for A, B or C. The full stem: a student weighs a precipitate while it is still damp and reports a percent yield of 112%. What is the best explanation?'),
  dict(show='s17-ans',hide='s17-q',cls={'s17-b':'right','s17-check':'done'},note='The question steps back for the answer line, and the answer line is cut (the 35-word budget); say the full reason: ' + ans_note('B','water left in the solid adds mass, so the actual yield is too large. Dry the solid fully, then weigh it again. A real yield cannot be above 100%.',[('A','more product than the equation allows','atoms are conserved, so no reaction makes more than its theoretical yield; the extra mass is an error.'),('C','the limiting reactant ran out too early','running out is what a limiting reactant always does; it sets the theoretical yield and cannot push the yield above 100%.')]))]))
# ---------- 18 too high or too low? (wide; the lab over d1; the rule covers it; the check alone; then the box and the card)
EB = [('Too high',['still wet','salt not rinsed away',"paper's mass not subtracted"]),('Too low',['torn filter','solid left in the beaker','some solid spilled'])]
S.append(slide('s18','t-concept wide','Too high or too low?','Yield','Reading §6.6.3',f'''    {sim('s18-sim','yieldLab','A third run: the filter paper tears and fine solid passes through into the flask; the dried solid weighs 1.62 g; then the bars, the actual yield well short of the 100% mark, 80.9%, and the chip too low.')}
{band('s18-row','d1',caps('s18',[("A third student's filter paper tears. Fine solid passes through.",'the torn filter'),('Will the yield be too high or too low?','predict'),
  ('The dried solid weighs 1.62 g.','the balance'),('1.62 g ÷ 2.002 g × 100% = 80.9%. About a fifth was lost.','the percent')]))}
{cover('s18-cv',rulecard('s18-rule',['A yield under 100% usually means product was lost.','Extra mass, like water or salt, makes it too high.']),'rule')}
{cover('s18-cq',check('s18','Which error makes a percent yield too low?',['Some fine solid passes through a torn filter paper.','The solid is weighed while it is still wet.','The mass of the filter paper is not subtracted.'],True,'A. Lost product makes the yield too small.','A',
  ['Right. Lost product makes the actual yield, and the percent yield, too small.','Water adds mass. So this makes the yield too high, not too low.','The paper adds mass. So this makes the yield too high, not too low.']),'check','pcover pchk')}
{cover('s18-cv2','<div class="card ebox" id="s18-bx" data-label="errors in both directions">' + ''.join(f'<div class="ecol"><p class="lbl">{a}</p>{chips(b)}</div>' for a, b in EB) + '</div>'+card('s18-c1','Calculate first','Calculate first. A loss and a wet solid can cancel out. So a yield near 100% does not show careful work.','calculate first','reg'),'errors')}''',
 'The reading\'s §6.6.3: "A percent yield below 100% usually indicates that some product was lost during the procedure." The model\'s torn-filter run: 1.62 g, 80.9%. The reading\'s box "Which way does an error move the yield": "Too high: the solid is still wet; sodium chloride was not rinsed away; the paper\'s mass was not subtracted. Too low: solid passed through a torn filter; solid was left in the beaker; some solid spilled." '
 '"Calculate before you explain: first divide the measured mass by the theoretical yield. Then decide which experimental error could push the result in that direction. Two opposite errors, such as a loss and a wet solid, can even cancel each other. A yield near 100% therefore does not, by itself, demonstrate careful work." ' + SAFEN['lab'] + ' '
 'The check is u66-s8; it stands alone, as its subject is its options. The box is the answer frame\'s addition, so the check does not stand over it.',
 [dict(show=['s18-sim','s18-row','s18-p0'],stage='s18-sim:torn/filter',focus='s18-sim',note='A third student\'s filter paper tears. Fine solid passes through into the flask.'),
  dict(hide='s18-p0',show='s18-p1',note='Prediction: will the yield be too high or too low? Hands up for each. Calculate before you explain.'),
  dict(hide='s18-p1',show='s18-p2',stage='s18-sim:torn/weigh',note='The dried solid weighs 1.62 g.'),
  dict(hide='s18-p2',show='s18-p3',stage='s18-sim:torn/bars',note='1.62 g ÷ 2.002 g × 100% = 80.9%. About a fifth was lost. The chip: too low. The prediction\'s answer.'),
  dict(hide=['s18-sim','s18-row'],show=['s18-cv','s18-rule'],note='Students copy the rule card: a yield under 100% usually means product was lost. Extra mass, like water or salt, makes it too high.'),
  dict(hide='s18-cv',show=['s18-cq','s18-check'],note='Hands up for A, B or C. The check stands alone: its subject is its options.'),
  dict(show='s18-ans',hide='s18-q',cls={'s18-a':'right','s18-check':'done'},note='The question steps back for the answer line, and the answer line is cut (the 35-word budget); say the full reason: ' + ans_note('A','some fine solid passes through a torn filter paper. Lost product makes the actual yield, and so the percent yield, too small.',[('B','weighed while wet','water adds mass, so this makes the yield too high, not too low.'),('C','paper not subtracted','the paper adds mass, so this makes the yield too high, not too low.')])),
  dict(hide='s18-cq',show=['s18-cv2','s18-bx'],note='The reading\'s box: too high, the solid is still wet, sodium chloride was not rinsed away, the paper\'s mass was not subtracted; too low, solid passed through a torn filter, solid was left in the beaker, some solid spilled.'),
  dict(show='s18-c1',note='Calculate before you explain: first divide, then pick an error that pushes the result that way. A loss and a wet solid can cancel out, so a yield near 100% does not, by itself, show careful work.')]))
# ---------- 19 I do, we do, you do (t-example: the picture left, an accumulating column right; 6.5's slide 19)
STEPS4 = ['Change what you have into moles.','Use the coefficients for the mole ratio.','Change to the unit asked for.','For a gas, state the conditions.']
BANK19 = ['below','above','lost','wet']
S.append(slide('s19','t-example w58','Gas volumes and yield: I do, we do, you do','Practice','Reading §6.6.2, §6.6.3',f'''    <div class="leftcol"><div class="stack">
      {sim('s19-sim','stoichMap','Liters to grams: 1.00 L of hydrogen at 25 °C and 1 atm divided by 24.5 L/mol gives 0.04082 mol of hydrogen, the same moles of water, times 18.02 g/mol, 0.736 g of water; then 3.40 g of hydrogen peroxide at 0 °C and 100 kPa: 0.1000 mol, 0.05000 mol of oxygen, times 22.71 L/mol, 1.14 L.')}
      <table class="tbl compact yd ydstack" id="s19-yd" data-label="you do table"><tbody>
        <tr><td><span class="yq">1. The oxygen tube holds 13.5 mL. How much hydrogen is in the other tube, at the same temperature and pressure?</span><span class="yf">13.5 mL {O2} × {GAP} / {GAP} = {GAP} mL {H2}</span><span class="slot ya" data-b="s19-a1" data-label="answer 1">13.5 mL {O2} × 2 mL {H2} / 1 mL {O2} = 27.0 mL {H2}.</span></td></tr>
        <tr><td><span class="yq">2. What volume does 0.500 mol {O2} take up at 25 °C and 1 atm (24.5 L/mol)?</span><span class="yf">0.500 mol × {GAP} = {GAP} L {O2}</span><span class="slot ya" data-b="s19-a2" data-label="answer 2">0.500 mol × 24.5 L/mol = 12.3 L {O2}.</span></td></tr>
        <tr><td><span class="yq">3. Theoretical yield 2.00 g; a student collects 1.70 g. Find the percent yield. Too high or too low?</span><span class="yf">The yield is {GAP} 100%, so some product was {GAP}.</span><span class="slot ya" data-b="s19-a3" data-label="answer 3">1.70 g ÷ 2.00 g × 100% = 85.0%. Below 100%: some product was lost.</span></td></tr>
      </tbody></table>
    </div></div>
    <div class="col acc">
      <div class="card stepscard" id="s19-steps" data-label="steps"><p class="tag">Steps</p><ol class="steps">
''' + '\n'.join(f'        <li><span class="k">{k+1}.</span><span>{b}</span></li>' for k, b in enumerate(STEPS4)) + f'''</ol></div>
      <div class="card ido" id="s19-i" data-label="I do"><p class="tag">I do: water for 1.00 L of hydrogen</p><ol class="isteps">
        <li id="s19-i1" data-label="I do: question">What mass of water must be split to make 1.00 L of hydrogen?</li>
        <li id="s19-i2">The gas is measured at 25 °C and 1 atm.</li>
        <li id="s19-i3">{WEQ}</li>
        <li id="s19-i4" data-label="I do: answer">0.04082 mol {H2} → 0.04082 mol {H2O} × 18.02 g/mol = 0.736 g {H2O}.</li>
        <li id="s19-i5">{H2O} to {H2} is 2 : 2, so the moles stay the same.</li></ol></div>
      <div class="card ido" id="s19-w" data-label="we do"><p class="tag">We do: hydrogen peroxide, colder</p><ol class="isteps">
        <li id="s19-w1" data-label="we do: question">3.40 g of {H2O2} again, now at 0 °C and 100 kPa (22.71 L/mol). What volume of {O2} forms?</li>
        <li id="s19-w2">{PEREQ}</li>
        <li id="s19-w3" data-label="we do: answer">0.05000 mol {O2} × 22.71 L/mol = 1.14 L {O2}.</li>
        <li id="s19-w4">Slide 12, at 25 °C and 1 atm, gave 1.22 L. Colder gas, smaller volume.</li></ol></div>
      <div class="qrow" id="s19-yq" data-label="you do"><div class="card" data-zoom="none"><p>Show each step. Cross out the units that cancel.</p>{bank(BANK19)}</div><div class="timer"></div></div>
      <div class="srow yb" id="s19-yb" data-label="status badges">{badge('s19-bd1','demo')}{badge('s19-bd2','lab')}</div>
    </div>''',
 'The steps card is the reading\'s worked-example message, cut into four steps: change what you have into moles; use the coefficients for the mole ratio; change to the unit asked for; for a gas, state the conditions. '
 'I do: the reading\'s Finish it, "What mass of water must be split to make 1.00 L of hydrogen, measured at 25 °C and 1 atm?" 1.00 L H₂ × 1 mol H₂ / 24.5 L H₂ × 2 mol H₂O / 2 mol H₂ × 18.02 g H₂O / 1 mol H₂O; 0.04082 mol H₂ → 0.04082 mol H₂O × 18.02 g/mol = 0.736 g H₂O. Its hint: "The ratio of H₂O to H₂ is 2 : 2, so the number of moles stays the same." Liters to grams, the one direction not shown before. ' + SAFEN['demo'] + ' '
 'We do: the reading\'s On your own, "2H₂O₂(aq) → 2H₂O(l) + O₂(g). What volume of oxygen forms from 3.40 g of H₂O₂ (34.01 g/mol), measured at 0 °C and 100 kPa (22.71 L/mol)?" 3.40 g ÷ 34.01 g/mol = 0.1000 mol H₂O₂ → 0.05000 mol O₂ × 22.71 L/mol = 1.14 L O₂. The same mass as slide 12\'s check at 25 °C, so the conditions change the volume. ' + SAFEN['sim'] + ' The I-do card shrinks to its title, so the frame carries one equation. '
 'You do (call 6): row 1 is the reading\'s On your own (13.5 mL of oxygen → 27.0 mL of hydrogen), the Hofmann apparatus, with the demonstration badge; row 2 is the bank\'s u66-r7 (0.500 mol O₂ → 12.3 L; its wrong options "0.0204 L" divides, "11.2 L" uses 22.41); row 3 is the bank\'s u66-r10 with the direction (1.70 ÷ 2.00 → 85.0%, below 100%, lost; its wrong options "118%" upside down and "0.850%" with no × 100%), the yield lab, with the class-activity badge. '
 'While circulating, read the setups, not the numbers.',
 [dict(show='s19-steps',stage='s19-sim:l2g/given',focus='s19-steps',note='The steps of every task today: change what you have into moles; use the coefficients for the mole ratio; change to the unit asked for; for a gas, state the conditions.'),
  dict(show=['s19-i','s19-i1','s19-i2','s19-i3'],stage='s19-sim:l2g/given',focus='s19-sim',note='I do: what mass of water must be split to make 1.00 L of hydrogen, measured at 25 °C and 1 atm? 2H₂O → 2H₂ + O₂. Think aloud: step 1, liters to moles: divide by 24.5 L/mol. The badge: a teacher demonstration. ' + SAFEN['demo']),
  dict(hide='s19-i1',show=['s19-i4','s19-i5'],stage='s19-sim:l2g/result',note='The question steps back for the answer (the 35-word budget); the card\'s title keeps the task. 1.00 L ÷ 24.5 L/mol = 0.04082 mol H₂ → 0.04082 mol H₂O (2 : 2, the moles stay the same) × 18.02 g/mol = 0.736 g H₂O.'),
  dict(hide=['s19-steps','s19-i1','s19-i2','s19-i3','s19-i4','s19-i5'],show=['s19-w','s19-w1','s19-w2'],stage='s19-sim:pero/given',note='We do: 3.40 g of H₂O₂ again, now at 0 °C and 100 kPa (22.71 L/mol). What volume of O₂ forms? Students say each factor before the press: ÷ 34.01 g/mol, × 1 mol O₂ / 2 mol H₂O₂, × 22.71 L/mol. The badge: a simulation only.'),
  dict(show=['s19-w3','s19-w4'],stage='s19-sim:pero/result',note='3.40 g ÷ 34.01 g/mol = 0.1000 mol H₂O₂ → 0.05000 mol O₂ × 22.71 L/mol = 1.14 L O₂. Slide 12, at 25 °C and 1 atm, gave 1.22 L: colder gas, smaller volume. The pressure also differs a little (100 kPa against 101.325 kPa); the cold makes nearly all of the change.'),
  dict(hide=['s19-w','s19-i','s19-sim'],show=['s19-yq','s19-yb','s19-yd'],note='You do: three tasks in the notebook, one per target. Show each step and cross out the units that cancel. Each row has a sentence frame; the word bank is for row 3. Read the three rows aloud. The badges: row 1 is the Hofmann apparatus, row 3 the yield lab. ' + SAFEN['lab']),
  dict(timer=240,label='timer 4 min',note='Four minutes of silent work. Circulate and read the setups, not the numbers.'),
  dict(show='s19-a1',note='13.5 mL O₂ × 2 mL H₂ / 1 mL O₂ = 27.0 mL H₂. Listen for 6.75 mL (the ratio upside down).'),
  dict(show='s19-a2',note='0.500 mol × 24.5 L/mol = 12.3 L O₂, at 25 °C and 1 atm. The bank\'s wrong options: 0.0204 L (divides by the molar volume) and 11.2 L (uses 22.41 L/mol, which belongs to 0 °C and 101.325 kPa).'),
  dict(show='s19-a3',note='1.70 g ÷ 2.00 g × 100% = 85.0%. Below 100%: some product was lost. The bank\'s wrong options: 118% (the ratio upside down) and 0.850% (no × 100%).')]))
# ---------- 20 checkpoint routine
steps = [('Think · 30 s','alone, no talking'),('Talk · 60 s','tell your partner, then listen'),('Write · 90 s','use the sentence frames'),('Self-check','tick each criterion; did you state the temperature and pressure?'),('Compare','read the sample and fix one line')]
sr = '\n'.join(f'        <li id="s20-s{k+1}"><b class="lbl">{a}</b><span>{b}</span></li>' for k,(a,b) in enumerate(steps))
S.append(slide('s20','t-routine','Checkpoint routine','Checkpoint','Objectives 6.6.1 to 6.6.3',f'''    <div class="card prompt"><p>Each checkpoint uses five steps.</p></div>
    {rail('s20')}
    <ol class="steprows">
{sr}
    </ol>''',
 'Routine for slides 21 to 23: think 30 s, talk 60 s, write 90 s, self-check, compare, as 6.5. The self-check adds: "Did you state the temperature and pressure?"',
 [dict(note='Explain that the routine repeats for each question.')]+
 [dict(cls=dict([(f's20-r{j+1}','done') for j in range(k)]+[(f's20-s{j+1}','') for j in range(k)]+[(f's20-r{k+1}','now'),(f's20-s{k+1}','now')]),label=['think','talk','write','self-check','compare'][k],note=n) for k,n in enumerate(['Think: silent, no pencils.','Talk: partner A first, then partner B.','Write: the sentence frames and word bank stay on screen.','Self-check: tick each criterion you met. Did you state the temperature and pressure?','Compare: read the sample answer and fix one line.'])]))
# ---------- 21 to 23 checkpoints
def checkpoint(sid, title, ref, prompt, read, fr_lines, bank_w, crit, sample, notes, listen):
    p = sid
    fl = ''.join(f'<li>{x}</li>' for x in fr_lines); cr = ''.join(f'<li>{c}</li>' for c in crit)
    body = f'''    <div class="card prompt reg" id="{p}-pr"><p>{prompt}</p></div>
    {rail(p)}
    <div class="rt-main">
      <div class="acc">
        <div class="card phase" id="{p}-read" data-label="read"><p class="big">{read}</p></div>
        <div class="card phase" id="{p}-think" data-label="think 30 s"><p class="big">Think alone. Do not talk yet.</p></div>
        <div class="card phase" id="{p}-talk" data-label="talk 60 s"><p class="big">Tell your partner your answer. Then listen.</p></div>
        <div class="card phase" id="{p}-write" data-label="write 90 s"><p class="tag">Write</p><ol class="frames">{fl}</ol>{bank(bank_w)}</div>
        <div class="card phase" id="{p}-check" data-label="self-check"><p class="tag">Self-check: did you write</p><ul class="crit">{cr}</ul></div>
        <div class="card phase reg" id="{p}-sample" data-label="sample answer"><p class="tag">Sample answer</p><p>{sample}</p></div>
      </div>
      <div class="timer"></div>
    </div>'''
    fr = [dict(show=f'{p}-read',note=notes[0]),
          dict(hide=f'{p}-read',show=f'{p}-think',cls={f'{p}-r1':'now'},timer=30,note='Silent thinking. No pencils yet.'),
          dict(hide=f'{p}-think',show=f'{p}-talk',cls={f'{p}-r1':'done',f'{p}-r2':'now'},timer=60,note='Partner A speaks first, then B. Listen for: '+listen),
          dict(hide=f'{p}-talk',show=f'{p}-write',cls={f'{p}-r2':'done',f'{p}-r3':'now'},timer=90,note='Students write in notebooks with the frames; the word bank stays up.'),
          dict(show=f'{p}-check',cls={f'{p}-r3':'done',f'{p}-r4':'now'},note='Students tick each criterion they met and fix one line. Did they state the temperature and pressure where a volume needs them?'),
          dict(show=f'{p}-sample',hide=f'{p}-pr',cls={f'{p}-r4':'done',f'{p}-r5':'now'},note='The question steps back for the sample (the 35-word budget). ' + notes[1])]
    return slide(sid,'t-routine',title,'Checkpoint',ref,body,'Routine: think 30 s, talk 60 s, write 90 s, self-check, compare. The question stays on screen on every frame.',fr)
S.append(checkpoint('s21','Checkpoint 1','Objective 6.6.1',
  'A student says the oxygen tube should fill faster, because oxygen is heavier. Explain the error.',
  'Read the question. What does a gas volume count?',
  [f'Gas volumes follow the number of {GAP}, not their mass.',f'The equation makes {GAP} {H2} for each {O2}.',f'So the hydrogen tube holds {GAP} the volume.'],
  ['molecules','mass','two','twice','coefficients'],
  ['volumes count molecules?',f'two {H2} per {O2}, from the coefficients?','twice the hydrogen?'],
  f'Gas volumes follow the number of molecules, not their mass. The equation makes two {H2} for each {O2}. So the hydrogen tube holds twice the volume.',
  ['Read the prompt aloud. Ask: what does a gas volume count, molecules or mass?','Compare with the sample. Reading §6.6.1: equal volumes of gases at the same temperature and pressure hold equal numbers of molecules (Avogadro, slide 9); 2H₂O → 2H₂ + O₂ makes two H₂ for each O₂, so the hydrogen tube holds twice the volume (slides 6 and 9). A gas volume counts molecules; it does not weigh them.'],
  'students\' words such as "the volumes follow the masses" or "a heavier gas takes more room" (the blueprint\'s misconception 3: "Gas volumes are in the ratio of the masses.").'))
S.append(checkpoint('s22','Checkpoint 2','Objective 6.6.2',
  'A student finds the oxygen at 25 °C and 1 atm: 1.00 g of water × 24.5 L/mol. Explain the error.',
  'Read the question. What must grams change to first?',
  [f'Grams must first change to {GAP}.',f'Then the {GAP} links water to oxygen.',f'Moles of oxygen × 24.5 L/mol give {GAP}, at 25 °C and 1 atm.'],
  ['moles','mole ratio','liters','molar mass','conditions'],
  ['grams to moles first?','the mole ratio, 1 : 2?','liters with the conditions (0.680 L)?'],
  'Grams must first change to moles. Then the mole ratio links water to oxygen. Moles of oxygen × 24.5 L/mol give liters, at 25 °C and 1 atm.',
  ['Read the prompt aloud. Ask: what does 24.5 L/mol multiply, grams or moles?','Compare with the sample. Reading §6.6.2: 1.00 g ÷ 18.02 g/mol = 0.05549 mol H₂O; × 1 mol O₂ / 2 mol H₂O = 0.02775 mol O₂; × 24.5 L/mol = 0.680 L O₂ at 25 °C and 1 atm (slide 12).'],
  '"24.5 L" (grams × molar volume: 1.00 × 24.5, the error of the bank\'s 221 L distractor in u66-r8) and, in students\' words, "24.5 works at any temperature" (the blueprint\'s misconception 2: "A mole of gas has the same volume at any temperature.").'))
S.append(checkpoint('s23','Checkpoint 3','Objective 6.6.3',
  f'A student finds the theoretical yield from the {NA2CO3}, which is in excess. Explain the error.',
  'Read the question. Which reactant sets the most product?',
  [f'The theoretical yield comes from the {GAP} reactant.',f'{NA2CO3} is in {GAP}, so some is left over.',f'{CACL2} is used up first, so it sets the most {GAP}.'],
  ['limiting','excess','product','used up','left over'],
  ['the limiting reactant sets the theoretical yield?','the excess reactant is left over?',f'{CACL2} limits in this lab?'],
  f'The theoretical yield comes from the limiting reactant. {NA2CO3} is in excess, so some is left over. {CACL2} is used up first, so it sets the most product.',
  ['Read the prompt aloud. Ask: which reactant is used up first in the yield lab?','Compare with the sample. Reading §6.6.3: the theoretical yield is calculated from the limiting reactant (Lesson 6.5\'s method); in the lab, CaCl₂ limits and Na₂CO₃ is in excess, so 2.22 g CaCl₂ gives 2.002 g CaCO₃ (slide 15).'],
  'students\' words such as "use whichever mass is given first" (the blueprint\'s misconception 5: "The theoretical yield comes from whichever reactant is given first.").'))
# ---------- 24 predictions and exit ticket
def pa(p, n, q, letter, right, reason, lab, extra=''):
    # the slide-4 stem is said, not shown (q=None): each answer card stays inside the 35-word budget with the hands-up line
    qp = f'<p class="q">{q}</p>' if q else ''
    return f'''      <div class="card check done" id="{p}" data-label="{lab}" data-mode="none"><p class="tag">Question {n}</p>{qp}<ol class="opts" data-lay="row"><li class="opt right"><b>{letter}</b><span>{right}</span></li></ol>{extra}<p class="reason">{reason}</p></div>'''
SELF = [WEQ, f'two {H2} for each {O2}','equal volumes, equal molecules','same temperature and pressure']
S.append(slide('s24','t-routine t-exit','Predictions and exit ticket','Exit ticket','Objectives 6.6.1 to 6.6.3',f'''    <div class="stack">
      <div class="phaseA" id="s24-A" data-label="answers">
        <div class="stack">
{pa('s24-p1',1,None,'A',QO1[0],'Avogadro, 1811: at one temperature and pressure, equal volumes hold equal numbers of molecules.','answer 1')}
{pa('s24-p2',2,None,'C',QO2[2],'24.5 L/mol at 25 °C and 1 atm, but 22.71 L/mol at 0 °C and 100 kPa.','answer 2')}
{pa('s24-p3',3,None,'B',QO3[1],'Atoms are conserved. No reaction makes more than its theoretical yield.','answer 3')}
        </div>
        <p class="handsup">Hands up if you predicted this.</p>
      </div>
      <div class="phaseB" id="s24-B" data-label="exit ticket">
        <div class="card prompt reg dq"><p>{DQ}</p></div>
        <ol class="rail"><li id="s24-r1">Claim</li><li id="s24-r2">Evidence</li><li id="s24-r3">Reasoning</li><li id="s24-r4">Self-check</li><li id="s24-r5">Sample</li></ol>
        <div class="rt-main">
          <div class="acc">
            <div class="card phase" id="s24-fr" data-label="claim"><p class="tag">Write</p><ol class="frames">
              <li id="s24-f1">So the hydrogen tube holds twice the volume because {GAP}.</li>
              <li id="s24-f2" data-label="evidence">When water is split, the balanced equation shows {GAP}.</li>
              <li id="s24-f3" data-label="reasoning">Equal volumes of gases at the same temperature and pressure {GAP}.</li>
            </ol>
            <p class="bank" id="s24-bank"><b>Word bank:</b> <span>coefficient</span> <span>mole ratio</span> <span>law of combining volumes</span> <span>Avogadro</span></p><p class="bank" id="s24-bank2"><span>molecules</span> <span>temperature</span> <span>pressure</span></p></div>
            <div class="card" id="s24-check" data-label="self-check"><p class="tag">Self-check: did you write</p><p class="chips">{''.join(f'<span class="chip"><span class="line">{c}</span></span>' for c in SELF)}</p></div>
            <div class="card reg" id="s24-sample" data-label="sample: claim and evidence"><p class="tag">Sample: claim and evidence</p><p>So the hydrogen tube holds twice the volume because it holds twice the molecules. When water is split, the balanced equation shows two {H2} for each {O2}.</p></div>
            <div class="card reg" id="s24-sample2" data-label="sample: reasoning"><p class="tag">Sample: reasoning</p><p>Equal volumes of gases at the same temperature and pressure hold equal molecule counts. So twice the molecules fill twice the volume.</p></div>
          </div>
          <div class="timer"></div>
        </div>
      </div>
    </div>''',
 'Predictions from slide 4 come back first; students check their letters. Each reason is the anticipation guide\'s own feedback, cut. Then the CER exit ticket on the driving question, which stays on screen throughout. '
 'The three frames are the reading\'s own starters as claim, evidence and reasoning; the reading\'s fourth starter, "A real apparatus can differ a little from 2 : 1 because", was slide 6\'s talk (call 18). The bank is the reading\'s, less "dissolves", which went with its starter to slide 6. Collect the exit tickets.',
 [dict(show=['s24-A','s24-p1'],note='Read question 1 again: take 1 L of hydrogen and 1 L of oxygen at one temperature and pressure; what do they share? (The stems are said, not shown: the 35-word budget.) Answer 1: A, the same number of molecules. Avogadro, 1811: at one temperature and pressure, equal volumes hold equal numbers of molecules (slide 9). Hands up if you predicted it. Compare with the counts from slide 4.'),
  dict(hide='s24-p1',show='s24-p2',note='Read question 2 again: does one mole of a gas take up the same volume at any temperature? Answer 2: C, no, it depends on temperature and pressure: 24.5 L/mol at 25 °C and 1 atm, but 22.71 L/mol at 0 °C and 100 kPa (slide 10). Always state the conditions.'),
  dict(hide='s24-p2',show='s24-p3',note='Read question 3 again: a lab reports a percent yield of 115%; what does that mean? Answer 3: B, there was an error, such as a wet product. Atoms are conserved, so no reaction makes more than its theoretical yield (slide 17).'),
  dict(hide='s24-A',show=['s24-B','s24-fr','s24-f1'],cls={'s24-r1':'now'},note='Exit ticket on the driving question. Claim first: why does the hydrogen tube hold twice the volume?'),
  dict(show='s24-f2',cls={'s24-r1':'done','s24-r2':'now'},note='Evidence: the balanced equation, 2H₂O → 2H₂ + O₂ (slide 6), and the tubes at 40 mL and 20 mL (slides 3 and 6).'),
  dict(show='s24-f3',cls={'s24-r2':'done','s24-r3':'now'},timer=180,label='write 3 min',note='Reasoning: Avogadro\'s idea (slide 9). Three minutes of writing.'),
  dict(show='s24-check',cls={'s24-r3':'done','s24-r4':'now'},note='Self-check with the four chips: 2H₂O → 2H₂ + O₂; two H₂ for each O₂; equal volumes, equal molecules; same temperature and pressure.'),
  dict(show='s24-sample',cls={'s24-r4':'done','s24-r5':'now'},note='Compare the claim and the evidence with the sample.'),
  dict(hide=['s24-fr','s24-check'],show='s24-sample2',note='Compare the reasoning with the sample; the whole sample is on screen. Collect the tickets.')]))
# ---------- 25 rate your learning
T = [(a, b, c) for (a, b), c in zip(ICAN, ['slides 6 to 9','slides 10 to 12','slides 15 to 18'])]
rt = '\n'.join(f'        <li id="s25-t{k+1}"><span><b class="mono lbl">{a}</b> {b}</span><span class="rev small">Review: {c}</span></li>' for k,(a,b,c) in enumerate(T))
S.append(slide('s25','t-routine','Rate your learning','Reflect','All objectives',f'''    <div class="scale lbl"><span>1 finger: not yet</span><span>2 fingers: almost</span><span>3 fingers: I can teach it</span></div>
    <p class="tag">I can</p>
    <ol class="rate">
{rt}
    </ol>''',
 'Fingers 1 to 3 for each target. Students below 3 revisit the review slides named on the right, then the missions.',
 [dict(note='Explain the scale: 1 not yet, 2 almost, 3 I can teach it.')]+
 [dict(cls=dict([(f's25-t{j+1}','') for j in range(k)]+[(f's25-t{k+1}','now')]),label=f'target {k+1}',note=f'Fingers for target 6.6.{k+1}. Note who shows 1 and point to the review slides.') for k in range(3)]))
# ---------- 26 next
S.append(slide('s26','t-summary tnext','Next','Next','Missions 6.6',f'''    <div class="mrow m3">
      <div class="mission card">{use('ic-mvol','Icon: two gas tubes, one filled twice as high as the other','',vb='0 0 160 120')}<b>Gas volumes</b><span>4 cases</span></div>
      <div class="mission card">{use('ic-mmol','Icon: a box labeled 1 mol and 24.5 L','',vb='0 0 160 120')}<b>Molar volume</b><span>4 cases</span></div>
      <div class="mission card">{use('ic-myield','Icon: two yield bars with a percent sign','',vb='0 0 160 120')}<b>Percent yield</b><span>4 cases</span></div>
    </div>
    <div class="card"><p class="big">Next: the Unit 6 case file uses every lesson in the unit.</p></div>''',
 'Missions for Lesson 6.6 (the missions page, missions-6-6.html): Gas volumes (4 cases: splitting water; two volumes from one; oxygen for methane; carbon dioxide from propane), Molar volume (4 cases: moles to liters; grams of water to liters of hydrogen; liters to grams; oxygen from a decomposition), Percent yield (4 cases: theoretical yield; percent yield; water from hydrogen; a theoretical yield with a ratio of 2). '
 'The reading\'s Next: "Missions for Lesson 6.6: Gas volumes, Molar volume and Percent yield. The Unit 6 case file comes next and uses every lesson in the unit." (shortened to one line).',
 [dict(note='Point to the three missions. Next: the Unit 6 case file uses every lesson in the unit.')]))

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
