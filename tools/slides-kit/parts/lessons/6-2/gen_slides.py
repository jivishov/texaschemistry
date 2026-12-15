# Generates slides.html: the 26 slides of Lesson 6.2, Types of reactions and the activity series (workshop/plan/6-2.md revision 3,
# section 5). Run by build.py 6 2. Helpers copied and adapted from parts/lessons/6-1/gen_slides.py (6.1's pattern; lessons never import
# each other).
import json, os, re, html as H
OUT = os.path.join(os.path.dirname(__file__), 'slides.html')
def js(v): return json.dumps(v, ensure_ascii=False)
# minutes per frame (RULES 9: about 0.25 per reveal, a check and a rule card about a minute each, timers at least their minutes); each
# slide sums to the plan's minutes; budget.json holds the sums (period 1 45.5, period 2 45.75)
TIMES = {
 's01':[0.5], 's02':[0.25,0.25,0.25,0.5,0.25,0.5,0.25,0.25], 's03':[0.25,0.25,0.25,0.25,0.5,0.5,1], 's04':[0.75,0.5,0.75],
 's05':[0.5,0.75,0.75,0.5],
 's06':[0.25,1,0.125,0.125,0.125,0.125,0.125,0.125,0.125,0.125,0.125,0.125,0.25,1,0.5], 's07':[0.25,0.5,0.25,0.25,0.25,0.25,0.25,0.25,1,1,0.5],
 's08':[0.25,0.25,0.25,0.25,0.25,0.25,1,1,0.5,0.25,0.25], 's09':[0.25,0.5,0.25,0.25,0.25,0.5,1,1,0.5],
 's10':[0.25,0.5,0.25,0.25,0.25,1,1,0.5,0.5], 's11':[0.25,0.5,0.25,0.25,0.25,1,0.25,1,0.75,0.25],
 's12':[1,0.25,0.25,0.25,0.25,0.25,0.25,0.5,1,0.5], 's13':[0.5,0.25,0.25,0.25,0.25,0.5,1.5],
 's14':[0.2,1.5,0.1,0.1,0.1], 's15':[1,0.25,0.5,0.25,0.25,0.25,0.25,0.5,1,0.75], 's16':[0.25,0.5,0.25,0.25,0.25,1,0.5,1,0.5],
 's17':[0.5,0.25,0.25,0.5,0.25,0.5,1,0.25,1,0.5], 's18':[0.25,0.5,0.25,0.25,1,0.25,1,0.75,0.25,0.25,0.25],
 's19':[0.3,0.15,0.15,0.15,0.15,0.15,0.25,0.25,0.15,4,0.1,0.1,0.1],
 's20':[0.5,0.1,0.1,0.1,0.1,0.1], 's21':[0.2,0.5,1,1.5,0.025,0.025], 's22':[0.2,0.5,1,1.5,0.025,0.025], 's23':[0.2,0.5,1,1.5,0.025,0.025],
 's24':[0.5,0.25,0.25,0.5,0.25,3,0.25,0.25,0.25], 's25':[0.3,0.4,0.4,0.4], 's26':[0.5]}
# every footer fits one line at 1600 x 900: on these last frames the runtime's cue "slide N: <whole title>" would leave the section label
# and the reference less than their width, so the cue names the next slide by its number and its title's first words
LASTCUE = {}
def frames(sid, fr):
    assert len(TIMES[sid]) == len(fr), (sid, len(TIMES[sid]), len(fr))
    for f, t in zip(fr, TIMES[sid]): f['t'] = t
    if sid in LASTCUE: fr[-1]['cue'] = LASTCUE[sid]
    rows = ['{' + ','.join(f"{k}:{js(f[k])}" for k in ['show','hide','stage','cls','timer','focus','label','cue','t','note'] if k in f) + '}' for f in fr]
    return f"<script>Deck.frames('{sid}',[\n    " + ',\n    '.join(rows) + "\n  ]);</script>"
# a quantity never breaks across lines on screen: a number and its unit, "× 2" and "÷ 2" are joined with non-breaking spaces (6.1)
def nb_text(t):
    t = re.sub(r'(\d\.?) (°C|min|s|pm)(?![\w/])', r'\1&nbsp;\2', t)
    t = re.sub(r'(\S) ([÷×]) (\d)', r'\1&nbsp;\2&nbsp;\3', t)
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
# brief 02a item 4 (the teacher's remark): an equation on screen stays on one line or breaks only right after its arrow. Each equation in
# the slide's HTML (terms of formulas, sub- and superscripts and coefficients joined by " + ", one " → ") becomes two no-wrap spans
# (css.css .nw): the left side with its arrow, and the right side with the punctuation that follows it; the line may break only at the
# space after the arrow (or before the equation, which may then start a line of its own). No word changes
EQT = r'(?:\d*(?:[A-Za-z()]|<su[bp]>[^<>]*</su[bp]>)+)'
EQRE = re.compile(rf'(?<!\w)(?<!</sub>)(?<!</sup>)({EQT}(?: \+ {EQT})*) → ({EQT}(?: \+ {EQT})*)([.,:;?!]?)')
def eqwrap(h):
    return EQRE.sub(lambda m: f'<span class="nw eql">{m.group(1)} →</span> <span class="nw eqr">{m.group(2)}{m.group(3)}</span>', h)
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
    for l, t, f in zip('ABC', opts, fb or [None] * 3):
        g = f' data-ok="{1 if l == right else 0}" data-fb="{H.escape(f, quote=True)}"' if f is not None else ''
        out += f'<li class="opt" id="{p}-{l.lower()}"{g}><b>{l}</b><span>{t}</span></li>'
    return out
def check(p, q, opts, col, ans, right, fb):
    # the plan marks every option list "one row" (col False) or "stacked" (col True); fb: one feedback line per option (the right one is its reason)
    L = 'col' if col else 'row'
    return f'''      <div class="card check" id="{p}-check" data-label="check">
        <p class="tag">Check</p>
        <p class="q">{q}</p>
        <ol class="opts{' col1' if col else ''}" data-lay="{L}">{optli(p, opts, right, fb)}</ol>
        <div class="af"><p class="ans" id="{p}-ans" data-label="answer">{ans}</p><p class="fb" aria-live="polite"></p></div>
      </div>'''
def use(i, label, cls='', vb='0 0 100 100'):
    return f'<svg class="{cls}" viewBox="{vb}" role="img" aria-label="{label}"><use href="#{i}"/></svg>'
def card(i, tag, text, lab, cls=''):
    return f'      <div class="card{(" " + cls) if cls else ""}" id="{i}" data-label="{lab}"><p class="tag">{tag}</p><p>{text}</p></div>'
def rail(p, names=('Think','Talk','Write','Self-check','Compare')):
    return '<ol class="rail">' + ''.join(f'<li id="{p}-r{k+1}">{t}</li>' for k, t in enumerate(names)) + '</ol>'
def sim(sid, name, label, extra=''):
    return f'<div class="sim{extra}" id="{sid}" data-sim="{name}" aria-label="{label}"></div>'
def ans_note(right, reason, wrong):
    # the answer frame's note: the right option and its reason, then each wrong option with its feedback
    return f'{right} is right: {reason} ' + ' '.join(f'{l} ({o}): {f}' for l, o, f in wrong)
def F(s):
    # a formula with its subscripts: Na2CO3 -> Na<sub>2</sub>CO<sub>3</sub>; a leading coefficient stays as it is
    return re.sub(r'([A-Za-z\)])(\d+)', r'\1<sub>\2</sub>', s)
def EQ(s): return ' → '.join(' + '.join(F(t.strip()) for t in side.split(' + ')) for side in s.split('->'))
H2, O2, H2O, H2O2, CO2, CL2, BR2, CH4 = F('H2'), F('O2'), F('H2O'), F('H2O2'), F('CO2'), F('Cl2'), F('Br2'), F('CH4')
def ion(s, q): return f'{F(s)}<sup>{q}</sup>'
KP, BRM, CLM, AGP, NAP, NO3M, FE3, O2M, CA2 = ion('K','+'), ion('Br','−'), ion('Cl','−'), ion('Ag','+'), ion('Na','+'), ion('NO3','−'), ion('Fe','3+'), ion('O','2−'), ion('Ca','2+')
# the model captions of plan section 4 rule 7 (the reading's, cut as 6.1 cut them) and CAP (B6); the model captions are the picture's
# labels (6.1 drew them on its canvas): they carry .lbl
MODEL = 'A model: real reactions involve vastly more particles. The motion is schematic.'
IONC = 'Ions are drawn the size of their atoms. The water around them is not shown.'
SOLC = 'Ions are drawn the size of their atoms. One formula unit stands for a whole crystal.'
CAP = 'Atom colors show the element, not the charge.'
def mcap(t): return f'<p class="simcap lbl">{t}</p>'
def capline(i): return f'<p class="simcap" id="{i}" data-label="caption">{CAP}</p>'
# the status badges (plan section 7, wording exact): --muted with a dashed outline and an icon, outside the canvas
IC = {'eye': '<svg viewBox="0 0 34 34" aria-hidden="true"><path d="M3 17c4-7 9-10 14-10s10 3 14 10c-4 7-9 10-14 10S7 24 3 17Z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><circle cx="17" cy="17" r="5" fill="currentColor"/></svg>',
      'flame': '<svg viewBox="0 0 34 34" aria-hidden="true"><path d="M17 3c2 6 9 9 9 17a9 9 0 0 1-18 0c0-5 3-7 4-11 1 3 3 4 4 5 1-4 0-7 1-11Z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/></svg>',
      'shield': '<svg viewBox="0 0 34 34" aria-hidden="true"><path d="M17 3 29 8v8c0 8-5 13-12 15C10 29 5 24 5 16V8Z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><path d="M17 10v9M17 23v2" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/></svg>',
      'screen': '<svg viewBox="0 0 34 34" aria-hidden="true"><rect x="3" y="5" width="28" height="19" rx="3" fill="none" stroke="currentColor" stroke-width="3"/><path d="M11 30h12M17 24v6" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>'}
SAFE = {'mg': ('eye', 'Teacher demonstration only: do not stare at the light.'),
        'fuel': ('flame', 'Fuels burn only in a lab burner or a teacher demonstration.'),
        'na': ('shield', 'Teacher demonstration only.'),
        'therm': ('screen', 'Thermite is never done by students: a simulation or a video.'),
        'co': ('shield', 'No class activity makes CO.'),
        'agno3': ('eye', 'Silver nitrate stains skin: gloves and eye protection.'),
        'sim': ('screen', 'Simulation only.')}
# the reading's safety lines, in full, for the notes of each reaction's first frame
SAFEN = {'mg': 'Safety (reading): burning magnesium is a teacher demonstration only: its light can harm the eyes, so do not stare at it.',
         'fuel': 'Safety (reading): fuels are burned only in a lab burner or a teacher demonstration, with eye protection and good air flow.',
         'na': 'Safety (reading): sodium replaces hydrogen even in water, so fast that only a teacher demonstrates it.',
         'therm': 'Safety (reading): thermite is never done by students. In this course it is a simulation or a video. Only trained crews, outdoors and with face shields, light it.',
         'co': 'Safety (reading), on carbon monoxide: "This toxic gas has no color or smell, so no activity in this course produces it."',
         'agno3': 'Safety (the 6.1 reading; the 6.2 reading gives none): silver nitrate stains skin and damages eyes. Wear gloves and eye protection, and use small amounts of dilute solution.',
         'sim': 'Safety: the reading gives no safety line for this reaction, so the deck shows it as a simulation only (the blueprint\'s SEP 1(C) status; the teacher confirmed).'}
def badge(i, k, cls=''):
    ic, t = SAFE[k]
    return f'<p class="sbadge{(" " + cls) if cls else ""}" id="{i}" data-label="status badge">{IC[ic]}{t}</p>'
# two plan captions of three and four words fill 52% and 53% of the screen at the zoom's 2.2x ceiling (the zoom audit asks 60%):
# they stay out of the zoom cycle (they are 44 px already); the frame's animation and its parts remain its units (report: deviations)
NOZOOM = {'s08-p3': ' data-zoom="none"', 's12-p2': ' data-zoom="none"'}
def band(bid, cls, caps=(), srows=()):
    # a band under a wide slide's picture (css-62): bN with the frame's caption on its first row (one line, 44 px) and the model captions,
    # status badges and CAP on the rows under it; cN the same rows without the caption (under the side column); lN a band under the
    # picture only, beside the full-height side column (the check frames of slides 10, 11 and 18)
    cs = ''.join(f'\n      <p class="caprow" id="{i}" data-label={js(lab)}{NOZOOM.get(i, "")}>{t}</p>' for i, t, lab in caps)
    st = f'<div class="stack">{cs}\n    </div>' if caps else ''
    sr = ''.join(f'\n    <div class="srow">{"".join(r)}</div>' for r in srows)
    return f'''    <div class="ptrow rows {cls}" id="{bid}" data-label="caption">{st}{sr}</div>'''
# a big card over a wide slide's picture area (a rule taught first, or the series card): the picture's host stays hidden
def cover(i, inner, lab, cls='pcover'):
    return f'    <div class="{cls}" id="{i}" data-label="{lab}">{inner}</div>'
GAP = '<span class="gap"></span>'
def tile(x, y, l, c, s=26):
    return f'<rect x="{x}" y="{y}" width="{s}" height="{s}" rx="6" class="f-d{c} k-ink" stroke-width="2.5"/><text x="{x+s/2}" y="{y+s*.72}" text-anchor="middle" font-size="{int(s*.7)}" font-weight="700" class="f-ink">{l}</text>'
ARR = lambda x, y: f'<path d="M{x} {y}h12M{x+7} {y-5}l5 5-5 5" fill="none" class="k-ink" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'
PLUS = lambda x, y: f'<path d="M{x-5} {y}h10M{x} {y-5}v10" class="k-ink" stroke-width="3" stroke-linecap="round"/>'
SPRITE = f'''<svg class="sprite" aria-hidden="true" style="position:absolute;width:0;height:0;overflow:hidden"><defs>
<symbol id="ic-next" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M48 30v40l32-20Z" class="f-acc"/></symbol>
<symbol id="ic-back" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M72 30v40L40 50Z" class="f-acc"/></symbol>
<symbol id="ic-blank" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><rect x="34" y="30" width="52" height="34" rx="4" class="f-ink"/><path d="M52 74h16" class="k-ink" stroke-width="5" stroke-linecap="round"/></symbol>
<symbol id="ic-start" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M30 34v-8h10M90 34v-8H80M30 66v8h10M90 66v8H80" fill="none" class="k-acc" stroke-width="5" stroke-linecap="round"/><path d="M52 38v24l20-12Z" class="f-acc"/></symbol>
<symbol id="ic-synth" viewBox="0 0 120 100">{tile(2,37,'A','a')}{PLUS(37,50)}{tile(45,37,'B','b')}{ARR(76,50)}<g transform="translate(94 24)">{tile(0,0,'A','a')}{tile(0,26,'B','b')}</g></symbol>
<symbol id="ic-decomp" viewBox="0 0 120 100"><g transform="translate(4 24)">{tile(0,0,'A','a')}{tile(0,26,'B','b')}</g>{ARR(36,50)}{tile(54,37,'A','a')}{PLUS(87,50)}{tile(94,37,'B','b')}</symbol>
<symbol id="ic-single" viewBox="0 0 120 100">{tile(2,12,'A','a')}{PLUS(35,25)}{tile(42,12,'B','b')}{tile(68,12,'C','c')}{ARR(54,62)}{tile(2,56,'A','a')}{tile(28,56,'C','c')}{PLUS(66,69)}{tile(76,56,'B','b')}</symbol>
<symbol id="ic-double" viewBox="0 0 120 100">{tile(4,10,'A','a')}{tile(30,10,'B','b')}{PLUS(64,23)}{tile(72,10,'C','c')}{tile(98,10,'D','d',20)}{ARR(54,58)}{tile(4,64,'A','a')}{tile(30,64,'D','d')}{PLUS(64,77)}{tile(72,64,'C','c')}{tile(98,64,'B','b',20)}</symbol>
<symbol id="ic-comb" viewBox="0 0 120 100"><path d="M30 8c3 10 16 16 16 30a16 16 0 0 1-32 0c0-9 5-12 7-19 2 5 5 7 7 9 1-7 0-12 2-20Z" class="f-card2 k-ink" stroke-width="3.5" stroke-linejoin="round"/><text x="78" y="44" text-anchor="middle" font-size="30" font-weight="700" class="f-ink">+ O₂</text><text x="60" y="88" text-anchor="middle" font-size="24" font-weight="700" class="f-ink">CO₂ + H₂O</text></symbol>
<symbol id="ic-series" viewBox="0 0 120 100"><g class="f-card2 k-ink" stroke-width="3"><rect x="6" y="8" width="90" height="16" rx="5"/><rect x="6" y="30" width="72" height="16" rx="5"/><rect x="6" y="52" width="54" height="16" rx="5"/><rect x="6" y="74" width="36" height="16" rx="5"/></g><path d="M108 88V14M101 22l7-8 7 8" fill="none" class="k-ink" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="ic-react" viewBox="0 0 120 100"><path d="M44 8h32M50 8v56a10 10 0 0 0 20 0V8" fill="none" class="k-ink" stroke-width="4" stroke-linecap="round"/><path d="M52 40h16v24a8 8 0 0 1-16 0Z" class="f-water"/><rect x="54" y="62" width="12" height="10" rx="2" class="f-metal"/><g fill="none" class="k-ink" stroke-width="2.5"><circle cx="60" cy="50" r="3"/><circle cx="57" cy="34" r="3"/><circle cx="63" cy="22" r="2.5"/></g><path d="M20 30l8 6M16 52h10M20 74l8-6M100 30l-8 6M104 52H94M100 74l-8-6" class="k-ink" stroke-width="3.5" stroke-linecap="round"/></symbol>
<symbol id="ic-displace" viewBox="0 0 120 100">{tile(4,37,'A','a')}<path d="M34 50h16M44 44l6 6-6 6" fill="none" class="k-ink" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>{tile(56,37,'B','b')}{tile(82,37,'C','c')}<path d="M70 32c4-14 14-20 26-20" fill="none" class="k-ink" stroke-width="3" stroke-dasharray="5 4" stroke-linecap="round"/></symbol>
<symbol id="ic-bench" viewBox="0 0 120 100"><g class="f-card k-ink" stroke-width="3"><rect x="4" y="24" width="30" height="40" rx="6"/><rect x="46" y="24" width="30" height="40" rx="6"/><rect x="86" y="24" width="30" height="40" rx="6"/></g><text x="19" y="52" text-anchor="middle" font-size="24" font-weight="700" class="f-e">2</text><path d="M36 44h8M40 40v8M78 44h6M80 40l4 4-4 4" fill="none" class="k-ink" stroke-width="3" stroke-linecap="round"/><text x="61" y="52" text-anchor="middle" font-size="22" font-weight="700" class="f-ink">?</text><text x="101" y="52" text-anchor="middle" font-size="22" font-weight="700" class="f-ink">?</text><path d="M14 78h92" class="k-okm" stroke-width="5" stroke-linecap="round"/></symbol>
<symbol id="ic-sorter" viewBox="0 0 120 100"><g class="f-card2 k-ink" stroke-width="3"><rect x="6" y="6" width="80" height="16" rx="5"/><rect x="6" y="28" width="80" height="16" rx="5"/><rect x="6" y="50" width="80" height="16" rx="5"/><rect x="6" y="72" width="80" height="16" rx="5"/></g><path d="M96 14l5 5 9-10M96 36l12 0M96 58l12 0" fill="none" class="k-ink" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M95 80l6 6 10-12" fill="none" class="k-okm" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></symbol>
</defs></svg>'''

S = []
DQ = 'How can the pattern of a reaction help you predict its products?'
# ---------- 1 cover
S.append(slide('s01','t-cover','Types of reactions and the activity series','Lesson 6.2','Reading §6.2',f'''    <div class="card dq reg"><p class="tag">Driving question</p><p>{DQ}</p></div>
    <div class="r800">
      <div class="key">{use('ic-next','Next button','','0 0 120 100')}<b>Next</b><span>next step</span></div>
      <div class="key">{use('ic-back','Back button','','0 0 120 100')}<b>Back</b><span>one step back</span></div>
      <div class="key">{use('ic-blank','Blank button','','0 0 120 100')}<b>Blank</b><span>zoom part by part<br>twice fast: blank</span></div>
      <div class="key">{use('ic-start','Start button','','0 0 120 100')}<b>Start</b><span>full screen</span></div>
    </div>''',
 '<b>Order.</b> Unit 6\'s second deck. The blueprint\'s order: 6.1 taught how to read, write and balance an equation; 6.2 sorts reactions into five types and balances what 6.1 taught to write; 6.3 sorts reactions a second way, by what moves between the reactants. '
 '<b>Driving question.</b> The reading\'s short form is on the slides. The blueprint\'s long form, with the phenomenon: "A crew clamps a mold around a gap between two rails and lights a crucible of aluminum powder and iron(III) oxide. Seconds later, glowing liquid iron pours down and fills the gap, with no electricity used." Slide 3 shows the weld; slide 18 answers it. '
 '<b>Periods.</b> Two periods. Period 1 (slides 1 to 13): the five types, one moving example each, and sorting by five questions in order (objective 6.2.1). Period 2 (slides 14 to 26): balancing each type, the activity series, thermite, the I do, we do, you do, the checkpoints and the exit ticket (objectives 6.2.2 and 6.2.3). '
 '<b>Safety for the whole deck</b> (the reading\'s lines in full): burning magnesium is a teacher demonstration only: its light can harm the eyes, so do not stare at it. Fuels are burned only in a lab burner or a teacher demonstration, with eye protection and good air flow. Sodium replaces hydrogen even in water, so fast that only a teacher demonstrates it. Thermite is never done by students; in this course it is a simulation or a video; only trained crews, outdoors and with face shields, light it. Carbon monoxide has no color or smell, so no activity in this course produces it. Silver nitrate (the 6.1 reading): it stains skin and damages eyes; gloves and eye protection. Every other reaction the deck shows happening carries "Simulation only." (the teacher confirmed); bare equations carry no badge. '
 '<b>Models.</b> The 3D scenes are models: real reactions involve vastly more particles, and the motion is schematic, not the mechanism. Ions are drawn the size of their atoms; the water around dissolved ions is not shown. Four scenes (burning magnesium on slide 7, chlorine and potassium bromide, silver nitrate and sodium chloride, thermite) are drawn at a smaller scale to fit the screen (0.79, 0.48, 0.52 and 0.47 px per pm, against the deck\'s 0.968): sizes compare within one scene, not between scenes. '
 '<b>Honors.</b> Lesson 6.2 has no Honors box. '
 '<b>Sources.</b> CK-12 Introductory Chemistry 11.4 to 11.9 (the activity series order is its 11.8); RSC Education 2022 on thermite; the Goldschmidt company history (a company source); RSC "Observing chemical changes"; USGS OFR 2005-1152 (limestone in a kiln); ChemPRIME 12.3 (magnesium nitride); CDC on carbon monoxide; NIST CCCBDB for the shapes; Cordero 2008 for the atom sizes. '
 '<b>Clicker.</b> Logitech R800: Next = PageDown, Back = PageUp (while zoomed: exit the zoom), Start/stop = F5 then Escape, Blank = period. Blank zooms one part of the slide per press, animation first; '
 'the press after the last part exits; two fast presses on an unzoomed slide blank the screen. Mouse: click an option to mark it right or wrong; click the slide number or the section label for the slide list. '
 'Laptop: N notes, O overview, T theme, Ctrl+P run-sheet.',
 [dict(note='Two periods. Read the driving question aloud; students copy it. Show the four clicker buttons once, so a zoom or a blank screen is on purpose.')]))
# ---------- 2 hook
HL = ['Two friends arrive at a dance alone: A and B.','They pair up. Two alone become one pair.','The song ends. The pair splits into two.',
      'Predict: A walks up to the pair B and C. What could happen?','A cuts in and dances with C. B is left alone.',
      'Predict: two pairs meet. The DJ calls "swap!" Who ends up together?','A dances with D. C dances with B.','Spot the pattern, and you can predict the new pairs.']
HLAB = [None,'pair up','split','predict','answer','predict','swap','the thread']   # brief 02b item 3: the cue on the predict frame names no outcome (was 'cut in')
S.append(slide('s02','t-hook','Partners at a dance','Hook','Reading §6.2 opener',f'''    {sim('s02-sim','partners','Dancers with the letters A, B, C and D on their shirts: two pair up, a pair splits, one cuts in, two pairs swap partners.')}
    <div class="stack card band">
''' + '\n'.join(f'      <p class="line" id="s02-l{k}"{(" data-label=" + js(l)) if l else ""}>{t}</p>' for k, (t, l) in enumerate(zip(HL, HLAB))) + '''
    </div>''',
 'No chemistry yet, and no numbers but the count chips. The four moves are four of the five patterns (call 1): pair up (synthesis), split (decomposition), cut in (single replacement), swap (double replacement). '
 'Collect hands on both predictions; do not judge. Slide 6 says the dancers were patterns. Say "use the bus" and it becomes swapping seats on a bus.',
 [dict(show='s02-l0',stage='s02-sim:hook/two',note='Two friends arrive at a dance alone: A and B. The chip counts them: 2 alone.'),
  dict(hide='s02-l0',show='s02-l1',stage='s02-sim:hook/join',note='They pair up and join hands. The chip: 2 alone become 1 pair.'),
  dict(hide='s02-l1',show='s02-l2',stage='s02-sim:hook/split',note='The song ends and the pair splits: 1 pair becomes 2 alone.'),
  dict(hide='s02-l2',show='s02-l3',stage='s02-sim:hook/cut0',note='Prediction: A walks up to the pair B and C. What could happen? Hands up for each idea. Count; do not judge.'),
  dict(hide='s02-l3',show='s02-l4',stage='s02-sim:hook/cutin',note='A cuts in and dances with C. B is left alone. One partner took another\'s place.'),
  dict(hide='s02-l4',show='s02-l5',stage='s02-sim:hook/couples',note='Prediction: two pairs meet, A with B and C with D. The DJ calls "swap!" Who ends up together? Students write the two new pairs.'),
  dict(hide='s02-l5',show='s02-l6',stage='s02-sim:hook/swap',note='A dances with D, C dances with B: the partners traded.'),
  dict(hide='s02-l6',show='s02-l7',note='The thread line. Students write it at the top of the page: find the pattern, predict the products.')]))
# ---------- 3 launch
LL = ['Two steel rails meet with a gap to fill.','A crew clamps a mold around the gap. A crucible sits above.','The powders are lit. Seconds later, liquid iron fills the gap.',
      'The iron cools and joins the rails. The crew trims and grinds it.','No electricity was used.']
S.append(slide('s03','t-launch','Welding the rail','Launch','Reading §6.2 opener',f'''    {sim('s03-sim','railWeld','A side view of two steel rail ends with a gap; a mold is clamped around the gap with a crucible above; molten iron pours into the mold; the joined rails, trimmed smooth.')}
    <div class="stack card band" id="s03-band">
''' + '\n'.join(f'      <p class="line" id="s03-l{k}"{(" data-label=" + js(l)) if l else ""}>{t}</p>' for k, (t, l) in enumerate(zip(LL, [None,'clamp','pour','trim','no electricity']))) + f'''
    </div>
    <div class="card dq reg" id="s03-dq" data-label="driving question"><p>{DQ}</p></div>
    <div class="srow lsafe" id="s03-safe">{badge('s03-sb','therm')}</div>
    <div class="qrow" id="s03-st" data-label="write 60 s"><ol class="frames"><li>I think the pattern helps because {GAP}.</li></ol><div class="timer"></div></div>''',
 'The reading\'s opener (§6.2) and its three steps: clamp the mold, light and pour, trim and grind. The gap is a few centimeters wide. ' + SAFEN['therm'] + ' The drawing carries the thermite badge on every stage. '
 'The answer comes on slide 18: the activity series predicts thermite\'s products. The exit ticket (slide 24) argues it.',
 [dict(show='s03-l0',stage='s03-sim:gap',focus='s03-sim',note='Two steel rail ends meet with a gap a few centimeters wide. The badge: thermite is never done by students; it is a simulation or a video.'),
  dict(hide='s03-l0',show='s03-l1',stage='s03-sim:clamp',note='A crew clamps a mold around the gap. The crucible above holds aluminum powder and iron oxide.'),
  dict(hide='s03-l1',show='s03-l2',stage='s03-sim:pour',note='The powders are lit. Seconds later, liquid iron pours into the mold: about 2500 °C.'),
  dict(hide='s03-l2',show='s03-l3',stage='s03-sim:trim',note='The iron cools and joins the rails. The crew trims the joint and grinds it smooth.'),
  dict(hide='s03-l3',show='s03-l4',note='No electricity was used: no welding machine, no power cable. Ask: where did the heat and the iron come from?'),
  dict(hide=['s03-sim','s03-band'],show=['s03-dq','s03-safe'],note='Read the driving question. Students copy it at the top of the notebook page.'),
  dict(show='s03-st',timer=60,note='Sixty seconds with the starter. Collect two answers; do not correct. Listen for "it burns, so it is combustion" (the blueprint\'s first misconception).')]))
# ---------- 4 predict now
def pq(p, n, q, opts, lab, row=False):
    o = ''.join(f'<li class="opt"><b>{l}</b><span>{t}</span></li>' for l, t in zip('ABC', opts))
    return f'      <div class="card check" id="{p}" data-label="{lab}" data-mode="pick"><p class="tag">Question {n}</p><p class="q">{q}</p><ol class="opts{"" if row else " col1"}" data-lay="{"row" if row else "col"}">{o}</ol></div>'
Q1 = 'Thermite makes liquid iron for a rail weld. What type of reaction is it?'
Q2 = 'A copper wire sits in zinc sulfate solution. What happens?'
Q3 = 'Ethanol burns completely in plenty of air. What forms?'
Q2ROW = True
S.append(slide('s04','t-routine pn','Predict now','Predict','Reading §6.2 Before you read',f'''    <div class="card prompt"><p>A = 1 finger, B = 2, C = 3.</p></div>
    <div class="stack top">
{pq('s04-q1',1,Q1,['A fuel burning in oxygen','Aluminum taking iron\'s place','One substance breaking apart'],'question 1')}
{pq('s04-q2',2,Q2,['Zinc coats the wire.','The wire fizzes.','Nothing happens.'],'question 2',row=Q2ROW)}
{pq('s04-q3',3,Q3,['Carbon dioxide and water','Carbon monoxide and water','Carbon and hydrogen'],'question 3')}
    </div>''',
 'No answers on this slide. Students keep their letters; slide 24 returns all three answers. The questions come from the reading\'s "Before you read" statements (thermite, copper in zinc sulfate, ethanol); the other two (every reaction fits a type; oxygen balanced last) are slides 12 and 15.',
 [dict(show='s04-q1',note='Hands up: one finger A, two B, three C. Count and write the counts on the board. Do not react. A mouse click on an option only highlights it; there is no grading on this slide. Listen for "it is hot, so it is combustion", the blueprint\'s first misconception.'),
  dict(hide='s04-q1',show='s04-q2',note='Count hands. Listen for "any metal replaces any other metal".'),
  dict(hide='s04-q2',show='s04-q3',note='Count hands. Keep the counts for slide 24.')]))
# ---------- 5 targets and words
W = [('ic-synth','synthesis reaction','reacción de síntesis','two or more reactants make one product'),
     ('ic-decomp','decomposition reaction','reacción de descomposición','one reactant breaks into simpler products'),
     ('ic-single','single-replacement reaction','reacción de sustitución simple','an element takes the place of another in a compound'),
     ('ic-double','double-replacement reaction','reacción de doble sustitución','two compounds trade their positive ions'),
     ('ic-comb','combustion reaction','reacción de combustión','a fuel burns in oxygen and gives off heat and light'),
     ('ic-series','activity series','serie de actividad','metals and hydrogen, ranked by how well they replace others'),
     ('ic-react','reactivity','reactividad','how easily a substance reacts'),
     ('ic-displace','displacement reaction','reacción de desplazamiento','Unit 3\'s word: a more reactive element takes a less reactive one\'s place')]
WIC = {'ic-synth':'two letter tiles, A and B, join into AB','ic-decomp':'the tiles AB come apart into A and B','ic-single':'A takes B\'s place beside C',
       'ic-double':'AB and CD trade partners: AD and CB','ic-comb':'a flame with O₂ giving CO₂ and H₂O','ic-series':'bars ranked from most to least reactive',
       'ic-react':'a metal in a test tube, fizzing','ic-displace':'A pushes B out of its place beside C'}
wcs = [f'        <div class="wcard" id="s05-w{k+1}">{use(i,"Icon: "+WIC[i],"","0 0 120 100")}<p class="t">{t} <span class="es">({es})</span></p><p class="m">{m}</p></div>' for k,(i,t,es,m) in enumerate(W)]
ICAN = [('6.2.1','sort a reaction into one of five types by its pattern.'),('6.2.2','write and balance an equation of each type.'),
        ('6.2.3','use the activity series to predict a single replacement.')]
S.append(slide('s05','t-words','Targets and words','Targets','Reading §6.2 Vocabulary',f'''    <div class="stack">
      <div class="card" id="s05-ican" data-label="targets"><p class="tag">I can</p><ul class="ican">
''' + '\n'.join(f'        <li><b>{a}</b>{b}</li>' for a, b in ICAN) + f'''</ul></div>
      <div class="words" id="s05-wa" data-label="words 1 to 4">
{chr(10).join(wcs[:4])}
      </div>
      <div class="words" id="s05-wb" data-label="words 5 to 8">
{chr(10).join(wcs[4:])}
      </div>
    </div>
    <div class="legend" id="s05-leg" data-label="color code"><span><i class="i-n">#</i>particles (number)</span><span><i class="i-cat">+</i>cation</span><span><i class="i-an">−</i>anion</span><span><i class="i-atom">O</i>atom (CPK color = element)</span></div>''',
 'Unit 6 color code (four entries in 6.2, call 9): particles violet (yellow in the dark theme) (coefficients and atom counts); cation red with +, anion blue with −; atoms in CPK colors with the symbol on every sphere. '
 'Types are named in words and letter patterns, never by a color; the dancers and letter tiles are told apart by their letters. The gray dashed badges are status and safety notes. '
 'Spanish cognates from the unit glossary (part 2). "Displacement reaction" is Unit 3\'s word for single replacement (call 14); "main-group element" and "nonmetal" are not on the slides.',
 [dict(show='s05-ican',note='Read the three targets. Students copy 6.2.1 to 6.2.3. They rate themselves on slide 25.'),
  dict(hide='s05-ican',show='s05-wa',note='Choral reading: English term, then the Spanish cognate. Each type has a pattern: the icon shows it with letter tiles.'),
  dict(hide='s05-wa',show='s05-wb',note='The next four words. Combustion needs a fuel and oxygen; the activity series ranks metals and hydrogen by how well they replace others; Unit 3 called single replacement a displacement reaction.'),
  dict(show='s05-leg',note='Color code: particles violet (yellow in the dark theme); cation red with +, anion blue with −; atoms in CPK colors. No color stands for a type.')]))
# ---------- 6 five patterns (wide; the rule first)
PAT = [('Synthesis','A + B → AB'),('Decomposition','AB → A + B'),('Single replacement','A + BC → AC + B'),('Double replacement','AB + CD → AD + CB'),('Combustion',f'fuel + {O2} → {CO2} + {H2O}')]
patl = ''.join(f'<li><span class="k">{a}:</span><span>{b}.</span></li>' for a, b in PAT)
RULE6 = f'<p class="tag">Rule: five types, five patterns</p><ol class="steps pat">{patl}</ol>'
S.append(slide('s06','t-concept wide','Five patterns','Five types','Reading §6.2.1',f'''{cover('s06-cv',f'<div class="card prompt" id="s06-c0" data-label="the dancers"><p class="big">The dancers were patterns. Each letter is an element or a group of atoms.</p></div><div class="card rule reg patc" id="s06-rc" data-label="rule">{RULE6}</div>','the patterns')}
    {sim('s06-sim','partners','Letter tiles under each pattern: A + B gives AB; AB gives A + B; A + BC gives AC + B; AB + CD gives AD + CB; fuel + O₂ gives CO₂ + H₂O; then the check\'s equation.')}
{band('s06-row','b1',[('s06-p0','Two or more reactants make one product.','pattern 1'),('s06-p1','One reactant breaks into simpler products.','pattern 2'),
  ('s06-p2','An element takes another element\'s place.','pattern 3'),('s06-p3','Two compounds trade partners.','pattern 4'),('s06-p4','A fuel burns in oxygen.','pattern 5')])}
    <div class="sidecol col acc" id="s06-side">
      <div class="card rule reg patc" id="s06-rule" data-label="rule">{RULE6}</div>
{card('s06-c1','Other names','Other books say combination or single displacement. We use these five names.','other names')}
{check('s06',f'What type of reaction is {F("CaCl2")} + {F("Na2CO3")} → {F("CaCO3")} + 2NaCl?',['Single replacement','Double replacement','Synthesis'],False,f'B. {CA2} and {NAP} trade partners, and solid {F("CaCO3")} forms.','B',
  ['Both reactants are compounds. No element stands alone.','Right. Ca²⁺ and Na⁺ trade partners.','Synthesis has one product. This reaction has two.'])}
    </div>''',
 'The reading\'s box "The five types" (§6.2.1). The hook\'s dancers were patterns: each letter stands for an element or a group of atoms. The item bank\'s r1 (which pattern is double replacement) is the rule card\'s content. '
 'Other names (the reading): a synthesis reaction is also called a combination reaction, and a single-replacement reaction a single-displacement reaction; this course uses only the five names. '
 'The check is u62-s2 as written. "→" is read "yields": "A + BC → AC + B" is read "A plus B-C yields A-C plus B".',
 [dict(show=['s06-cv','s06-c0'],note='The hook\'s dancers were patterns. Each letter stands for an element or a group of atoms. Ask: which dance move was "cut in"?'),
  dict(hide='s06-c0',show='s06-rc',note='The rule first: five types, five patterns. Read each pattern aloud: "A plus B yields A-B". Students copy the five lines.'),
  dict(hide='s06-cv',show=['s06-sim','s06-row','s06-p0','s06-side','s06-rule'],stage='s06-sim:pattern/synth0',focus='s06-sim',note='Synthesis: A + B → AB. Two or more reactants make one product, like the pair that joined hands.'),
  dict(stage='s06-sim:pattern/synth',label='the move',note='The press plays the move: A + B → AB.'),
  dict(hide='s06-p0',show='s06-p1',stage='s06-sim:pattern/decomp0',note='Decomposition: AB → A + B. One reactant breaks into simpler products, like the pair that split.'),
  dict(stage='s06-sim:pattern/decomp',label='the move',note='The press plays the move: AB → A + B.'),
  dict(hide='s06-p1',show='s06-p2',stage='s06-sim:pattern/single0',note='Single replacement: A + BC → AC + B. An element takes another element\'s place, like A cutting in.'),
  dict(stage='s06-sim:pattern/single',label='the move',note='The press plays the move: A + BC → AC + B.'),
  dict(hide='s06-p2',show='s06-p3',stage='s06-sim:pattern/double0',note='Double replacement: AB + CD → AD + CB. Two compounds trade partners, like the swap.'),
  dict(stage='s06-sim:pattern/double',label='the move',note='The press plays the move: AB + CD → AD + CB.'),
  dict(hide='s06-p3',show='s06-p4',stage='s06-sim:pattern/comb0',note='Combustion: fuel + O₂ → CO₂ + H₂O. A fuel burns in oxygen. The dance had no move for this one.'),
  dict(stage='s06-sim:pattern/comb',label='the move',note='The press plays the move: fuel + O₂ → CO₂ + H₂O.'),
  dict(show='s06-c1',note='Other books say combination (for synthesis) or single displacement (for single replacement). We use only the five names.'),
  dict(hide='s06-row',show='s06-check',stage='s06-sim:pattern/quiz',note='Hands up for A, B or C. The animation shows the check\'s equation alone: no tiles, no labels.'),
  dict(show='s06-ans',stage='s06-sim:pattern/quizans',cls={'s06-b':'right','s06-check':'done'},note=ans_note('B','Ca²⁺ and Na⁺ trade partners, and solid CaCO₃ forms: AB + CD → AD + CB.',[('A','single replacement','both reactants are compounds; no element stands alone.'),('C','synthesis','synthesis has one product; this reaction has two.')]))]))
# ---------- 7 to 11, 18: the scene slides (wide; band under the picture, the side column on the card, rule and check frames)
def scene_band(p, cls, ccls, caps, rows, rowsc):
    return band(f'{p}-row', cls, [(f'{p}-p{k}', t, lab) for k, (t, lab) in enumerate(caps)], rows) + '\n' + band(f'{p}-rowc', ccls, [], rowsc)
def scene_frames(p, sc, caps_notes, first_extra=None):
    # frame 0 the start key with its caption; frame 1 the prediction (no stage change); frames 2 to 4 break, move, form
    fr = [dict(show=[f'{p}-row', f'{p}-p0'], stage=f'{p}-sim:{sc}/start', focus=f'{p}-sim', note=caps_notes[0]),
          dict(hide=f'{p}-p0', show=f'{p}-p1', note=caps_notes[1])]
    for k, key in enumerate(['break', 'move', 'form']):
        fr.append(dict(hide=f'{p}-p{k+1}', show=f'{p}-p{k+2}', stage=f'{p}-sim:{sc}/{key}', note=caps_notes[k+2]))
    return fr
# 7 synthesis
S.append(slide('s07','t-concept wide','Synthesis','Five types','Reading §6.2.1',f'''    {sim('s07-sim','rxnTypes','One hydrogen molecule and one chlorine molecule in 3D; their bonds break, the atoms regroup and two hydrogen chloride molecules form; then two magnesium atoms and one O₂ molecule regroup into two formula units of MgO; then the ammonia equation.')}
{band('s07-row','b3',[(f's07-p{k}',t,lab) for k,(t,lab) in enumerate([(f'One {H2} molecule and one {CL2} molecule.','start'),('Predict: how many different products will form?','predict'),('The H–H and Cl–Cl bonds break.','break'),
  ('Each H atom moves to a Cl atom.','move'),('One product forms: two HCl molecules.','form')])],[[mcap(MODEL)],[badge('s07-bd','sim')]])}
{band('s07-rowm','c3 tight',[],[[mcap(MODEL)],[f'<p class="simcap lbl" id="s07-sol" data-label="model caption">{SOLC}</p>'],[capline('s07-cap')]])}
    <div class="sidecol col acc" id="s07-side">
      <div class="card" id="s07-mg" data-label="burning magnesium"><p class="tag">Burning magnesium</p><p>Burning magnesium is synthesis too: 2Mg + {O2} → 2MgO.</p>{badge('s07-mgb','mg','side')}</div>
{card('s07-mgn','Magnesium nitride',f'In air, Mg also makes some {F("Mg3N2")}. Two elements, one compound.','magnesium nitride')}
{card('s07-rule','Rule','Synthesis: two or more reactants make one product.','rule','rule reg')}
{check('s07',f'What type of reaction is N<sub>2</sub> + 3{H2} → 2NH<sub>3</sub>?',['Synthesis','Decomposition','Single replacement'],False,'A. Two reactants combine into one product.','A',
  ['Right. Two reactants, one product.','Decomposition has one reactant. This one has two.','No element takes another\'s place. Two elements combine.'])}
    </div>''',
 'The reading\'s scene hcl (§6.2.1 Try it): H₂ + Cl₂ → 2HCl at the deck\'s scale (a hydrogen sphere 60 px across). ' + SAFEN['sim'] + ' '
 '"Schematic" (6.1\'s wording): the motion shows which atoms end up together, not the path they really take; real reactions involve vastly more particles. '
 + SAFEN['mg'] + ' The burning magnesium frames show the 6.1 reading\'s scene mgo (2Mg + O₂ → 2MgO): the atoms first, then the two MgO formula units on the press, as in Lesson 6.1. Scale note: the burning magnesium scene is drawn at 0.79 px per pm, smaller than the hydrogen chloride scene\'s 0.968, to fit beside the side column; sizes compare within one scene. The item bank\'s r3 (MgO and Mg₃N₂ both synthesis) is the two cards. The check is u62-s1. Misconception to listen for: "light means combustion".',
 scene_frames('s07', 'hcl', ['One H₂ molecule and one Cl₂ molecule. The badge: the reading gives no safety line for this reaction, so it is a simulation only. Read the model caption: the motion is schematic.',
   'Prediction: how many different products will form? Hands up for one, two or three. Count; do not judge.',
   'The H–H bond and the Cl–Cl bond break: each pair of atoms parts.','Each H atom moves to a Cl atom.',
   'One product forms: two HCl molecules. The tally: H 2 | 2, Cl 2 | 2. Two reactants, one product: synthesis. The prediction\'s answer: one product.']) +
 [dict(hide='s07-row',show=['s07-rowm','s07-side','s07-mg'],stage='s07-sim:mgo/start',note='Burning magnesium is synthesis too: 2Mg + O₂ → 2MgO. Show the atoms of the card\'s reaction; the press regroups them. Two magnesium atoms and one O₂ molecule. The badge: a teacher demonstration only; do not stare at the light. ' + SAFEN['mg']),
  dict(show=['s07-sol','s07-cap'],stage='s07-sim:mgo/form',label='form',note='Mg²⁺ and O²⁻ ions, 211 pm apart as in the MgO crystal, make two formula units of MgO. Count the atoms aloud: Mg 2 | 2, O 2 | 2. Two reactants, one product: synthesis. Read the captions: ions are drawn the size of their atoms; atom colors show the element, not the charge (the badges show the charges).'),
  dict(show='s07-mgn',note='In air, magnesium also makes some magnesium nitride, Mg₃N₂. Two elements combine into one compound: synthesis again.'),
  dict(show='s07-rule',note='Students copy the rule card: synthesis, two or more reactants make one product (A + B → AB).'),
  dict(hide=['s07-rowm','s07-mg','s07-mgn'],show='s07-check',stage='s07-sim:s1/eq',note='Hands up for A, B or C. The animation shows the ammonia equation alone; no labels.'),
  dict(show='s07-ans',stage='s07-sim:s1/ans',cls={'s07-a':'right','s07-check':'done'},note=ans_note('A','two reactants combine into one product: "2 reactants", "1 product".',[('B','decomposition','decomposition has one reactant; this one has two.'),('C','single replacement','no element takes another\'s place; two elements combine.')]))]))
# 8 decomposition
S.append(slide('s08','t-concept wide','Decomposition','Five types','Reading §6.2.1',f'''    {sim('s08-sim','rxnTypes','Two hydrogen peroxide molecules in 3D; bonds break, the atoms regroup and two water molecules and one oxygen molecule form; then the limestone equation.')}
{scene_band('s08','b3','c2',[(f'Two {H2O2} molecules: one reactant, hydrogen peroxide.','start'),('Predict: one reactant. How many products will form?','predict'),('The O–O bonds and two O–H bonds break.','break'),
  ('The atoms regroup.','move'),(f'Two products: two {H2O} molecules and one {O2} molecule.','form')],[[mcap(MODEL)],[badge('s08-bd','sim')]],[[mcap(MODEL)],[badge('s08-bdc','sim')]])}
    <div class="sidecol col acc" id="s08-side">
{card('s08-c1','Hydrogen peroxide','Stored hydrogen peroxide slowly breaks down this way.','stored hydrogen peroxide')}
{card('s08-rule','Rule','Decomposition: one reactant breaks apart. It makes two or more simpler products.','rule','rule reg')}
{check('s08',f'Heating limestone: {F("CaCO3")} → CaO + {CO2}. What type of reaction is it?',['Synthesis','Combustion','Decomposition'],False,'C. One reactant gives two simpler products.','C',
  ['Synthesis makes one product. Here one reactant gives two.','No fuel burns in oxygen. Heat alone breaks it apart.','Right. One reactant, two simpler products.'])}
      <div class="card" id="s08-kiln" data-label="kiln"><p class="tag">Kiln</p><p>A kiln heats limestone to about 950 °C or more.</p><p class="enrow"><span class="enl lbl">Kiln temperature</span><span class="chips"><span class="chip t">about 950 °C or more</span></span></p></div>
{card('s08-c2','Energy','Most decompositions need energy: heat, light or electricity.','energy')}
    </div>''',
 'The reading\'s scene h2o2 (§6.2.1): 2H₂O₂ → 2H₂O + O₂ at the deck\'s scale. ' + SAFEN['sim'] + ' '
 'The check is u62-r2, an equation (no badge); the limestone scene stays in the reading (call 11). Lime is calcium oxide. Lesson 6.6 splits water with electricity. Misconception: "heat makes it combustion".',
 scene_frames('s08', 'h2o2', ['Two hydrogen peroxide molecules, H₂O₂: one reactant. The badge: simulation only.',
   'Prediction: one reactant. How many products will form? Hands up for one, two or three.',
   'The O–O bonds and two O–H bonds break.','The atoms regroup.',
   'Two products: two H₂O molecules and one O₂ molecule. The tally: H 4 | 4, O 4 | 4. One reactant, two products: decomposition.']) +
 [dict(hide='s08-row',show=['s08-rowc','s08-side','s08-c1'],note='Stored hydrogen peroxide slowly breaks down this way, into water and oxygen. That is why old bottles lose their fizz.'),
  dict(show='s08-rule',note='Students copy the rule card: decomposition, one reactant breaks apart; it makes two or more simpler products (AB → A + B).'),
  dict(hide='s08-rowc',show='s08-check',stage='s08-sim:lime/eq',note='Hands up for A, B or C. The limestone equation alone: no brackets, no tally.'),
  dict(show='s08-ans',stage='s08-sim:lime/tally',cls={'s08-c':'right','s08-check':'done'},note=ans_note('C','one reactant gives two simpler products; the tally reads Ca 1 | 1, C 1 | 1, O 3 | 3.',[('A','synthesis','synthesis makes one product; here one reactant gives two.'),('B','combustion','no fuel burns in oxygen; heat alone breaks it apart.')])),
  dict(show='s08-kiln',note='A kiln heats limestone to about 950 °C or more (USGS). The product, lime, is calcium oxide.'),
  dict(show='s08-c2',note='Most decompositions need energy from outside: heat, light or an electric current. Lesson 6.6 splits water with electricity.')]))
# 9 single replacement
S.append(slide('s09','t-concept wide','Single replacement','Five types','Reading §6.2.1',f'''    {sim('s09-sim','rxnTypes','One chlorine molecule beside potassium and bromide ions in 3D; the Cl–Cl bond breaks, chlorine takes the place of bromide beside each potassium ion and the bromine atoms pair up; then the sodium and water equation.')}
{scene_band('s09','b4','c3',[(f'{CL2} meets KBr, dissolved as {KP} and {BRM} ions.','start'),('Predict: which element will end up on its own?','predict'),('The Cl–Cl bond breaks.','break'),
  (f'Cl takes the place of Br beside the {KP} ions.','move'),(f'The Br atoms pair up as {BR2}. {KP} did not change.','form')],[[mcap(MODEL)],[mcap(IONC)],[badge('s09-bd','sim'),capline('s09-cap')]],[[mcap(MODEL)],[mcap(IONC)],[badge('s09-bdc','sim'),capline('s09-capc')]])}
    <div class="sidecol col acc" id="s09-side">
{card('s09-zn','Zinc in acid',f'Zinc fizzes in hydrochloric acid. The bubbles are hydrogen: Zn + 2HCl → {F("ZnCl2")} + {H2}.','zinc in acid')}
{card('s09-rule','Rule','Single replacement: one element takes another\'s place. The other one is set free.','rule','rule reg')}
      {badge('s09-nb','na','side')}
{check('s09',f'In 2Na + 2{H2O} → 2NaOH + {H2}, which element is replaced?',['Hydrogen','Sodium','Oxygen'],False,f'A. Sodium takes one H\'s place in each water. {H2} is set free.','A',
  ['Right. Hydrogen is set free as H₂.','Sodium does the replacing. It starts alone and ends in NaOH.','Oxygen stays in the OH group. Hydrogen ends up alone.'])}
    </div>''',
 'The reading\'s scene halogen (§6.2.1): Cl₂ + 2KBr → 2KCl + Br₂. Unit 3 called this a displacement reaction: chlorine water added to potassium bromide solution; chlorine, the more reactive halogen, frees bromine. Other name: single displacement. '
 'Scale note: this scene is drawn smaller than slide 7\'s hydrogen chloride scene to fit the screen (a K⁺ sphere would be 393 px at the deck\'s scale); sizes compare within one scene. '
 'Electron transfer is for Lesson 6.3 (notes only): each Br⁻ ion gives one electron, and each Cl atom takes one. ' + SAFEN['sim'] + ' Unit 3\'s reading (3.3) on chlorine water and the halide solutions: "In class, these reactions are shown by video only." '
 'The zinc card is an equation (no badge). The check is u62-r4; Lesson 6.1 balanced sodium and water. Misconception: "any metal replaces any other metal" (slide 17).',
 scene_frames('s09', 'halogen', ['Chlorine, Cl₂, meets potassium bromide dissolved as K⁺ and Br⁻ ions. Scale note: drawn smaller to fit; sizes compare within this scene. Read the captions: ions are drawn the size of their atoms; atom colors show the element, not the charge (the badges show the charges). Simulation only; in class these reactions are shown by video only.',
   'Prediction: which element will end up on its own? Hands up: chlorine, potassium or bromine. Count; do not judge.',
   'The Cl–Cl bond breaks.','Each Cl takes the place of a Br beside a K⁺ ion: the badges switch, Cl⁻ now and Br without a charge. (Each Br⁻ gave one electron: Lesson 6.3.)',
   'The Br atoms pair up as Br₂. K⁺ did not change. The tally: Cl 2 | 2, K 2 | 2, Br 2 | 2; the charge stays 0 on both sides. The prediction\'s answer: bromine.']) +
 [dict(hide='s09-row',show=['s09-rowc','s09-side','s09-zn'],note='Zinc fizzes in hydrochloric acid: the bubbles are hydrogen gas. Zinc replaces hydrogen: Zn + 2HCl → ZnCl₂ + H₂.'),
  dict(show='s09-rule',note='Students copy the rule card: single replacement, one element takes another\'s place; the other one is set free (A + BC → AC + B).'),
  dict(hide=['s09-rowc','s09-zn'],show=['s09-check','s09-nb'],stage='s09-sim:sodium/eq',note='Hands up for A, B or C. The sodium and water equation alone. The badge: a teacher demonstration only. ' + SAFEN['na']),
  dict(show='s09-ans',stage='s09-sim:sodium/ans',cls={'s09-a':'right','s09-check':'done'},note=ans_note('A','sodium takes one H\'s place in each water molecule, and hydrogen gas is set free.',[('B','sodium','sodium does the replacing; it starts alone and ends in NaOH.'),('C','oxygen','oxygen stays in the OH group; hydrogen ends up alone.')]))]))
# 10 double replacement
S.append(slide('s10','t-concept wide','Double replacement','Five types','Reading §6.2.1',f'''    {sim('s10-sim','rxnTypes','Silver, nitrate, sodium and chloride ions in 3D; the ions trade partners and silver chloride forms beside sodium and nitrate ions; then the equation.')}
{scene_band('s10','b5','c4',[(f'Two compounds in water, AgNO<sub>3</sub> and NaCl, as four kinds of ions.','start'),('Predict: two clear solutions mix. What could form?','predict'),('No bonds break. The ions already move freely.','break'),
  (f'The ions trade partners. {AGP} meets {CLM}.','move'),(f'{AGP} and {CLM} form solid AgCl. {NAP} and {NO3M} stay dissolved.','form')],[[mcap(MODEL)],[mcap(IONC)],[badge('s10-bd','agno3')],[capline('s10-cap')]],[[mcap(MODEL)],[mcap(IONC)],[badge('s10-bdc','agno3')],[capline('s10-capc')]])}
    <div class="sidecol col acc" id="s10-side">
{card('s10-rule','Rule','Double replacement: two compounds trade partners. Their positive ions swap.','rule','rule reg')}
{check('s10','How do you know the solid is a product?',['All double replacements make solids.','It is seen forming and marked (s).','Products are always solids.'],True,'B. You see it, or (s) marks it.','B',
  ['Many pairs of solutions make no solid. Unit 8 says which.','Right. A solid is seen, or marked (s).','Products can be solids, liquids, gases or dissolved.'])}
{card('s10-c1','Not every pair','Not every pair of solutions makes a solid. Unit 8 explains which.','not every pair')}
    </div>''',
 'The reading\'s scene silver (§6.2.1): AgNO₃ + NaCl → AgCl + NaNO₃; the AgCl pair stands at the reading\'s 277 pm, as in the crystal. '
 'Scale note: this scene is drawn smaller than slide 7\'s hydrogen chloride scene to fit (an Ag⁺ sphere would be 281 px at the deck\'s scale); sizes compare within one scene. '
 + SAFEN['agno3'] + ' The item bank\'s s2 (calcium chloride and sodium carbonate) was slide 6\'s check. Solubility rules are Unit 8. The check is u62-r5. Misconception: "every double replacement makes a solid".',
 scene_frames('s10', 'silver', ['Silver nitrate and sodium chloride in water, as four kinds of ions: Ag⁺, NO₃⁻, Na⁺ and Cl⁻. Scale note: drawn smaller to fit; sizes compare within this scene. The badge: silver nitrate stains skin; gloves and eye protection. ' + SAFEN['agno3'],
   'Prediction: two clear solutions mix. What could form? Students write a guess. Listen for "nothing, they are both clear".',
   'No bonds break: the ions already move freely in the water.','The ions trade partners: Ag⁺ meets Cl⁻.',
   'Ag⁺ and Cl⁻ form solid silver chloride, AgCl: the cloudy white solid. Na⁺ and NO₃⁻ stay dissolved. The tally: Ag 1 | 1, N 1 | 1, O 3 | 3, Na 1 | 1, Cl 1 | 1; the charge stays 0.']) +
 [dict(hide='s10-row',show=['s10-rowc','s10-side','s10-rule'],note='Students copy the rule card: double replacement, two compounds trade partners; their positive ions swap (AB + CD → AD + CB).'),
  dict(hide=['s10-rowc','s10-rule'],show='s10-check',stage='s10-sim:silver/eqs',note='Hands up for A, B or C. The equation alone, with (s) not marked. Recall the scene: two clear solutions mixed, and a cloudy white solid formed.'),
  dict(show='s10-ans',stage='s10-sim:silver/solid',cls={'s10-b':'right','s10-check':'done'},note=ans_note('B','you see it, or (s) marks it: the solid is seen forming, and the equation marks it (s).',[('A','all double replacements make solids','many pairs of solutions make no solid; Unit 8 says which.'),('C','products are always solids','products can be solids, liquids, gases or dissolved.')])),
  dict(show='s10-c1',note='Not every pair of solutions makes a solid. Unit 8 explains which ionic compounds stay dissolved. Here a product counts as solid only if it is seen or marked (s).')]))
# 11 combustion
S.append(slide('s11','t-concept wide','Combustion','Five types','Reading §6.2.1',f'''    {sim('s11-sim','rxnTypes','A methane molecule and two oxygen molecules in 3D; every bond breaks, the atoms regroup into one carbon dioxide and two water molecules; then a carbon monoxide molecule beside them.')}
{scene_band('s11','b3','c2',[(f'A fuel, CH<sub>4</sub>, and two {O2} molecules.','start'),('Predict: where will the carbon and the hydrogen end up?','predict'),('Every bond in the reactants breaks.','break'),
  ('C and H atoms move to O atoms.','move'),(f'Complete combustion: one {CO2} and two {H2O} molecules.','form')],[[mcap(MODEL)],[badge('s11-bd','fuel')]],[[mcap(MODEL)],[badge('s11-bdc','fuel')]])}
{band('s11-rowl','l1',[],[[mcap(MODEL)]])}
    <div class="sidecol col acc" id="s11-side">
{card('s11-rule','Rule',f'Combustion: a fuel burns in {O2}. With enough {O2}, C, H and O fuels make {CO2} and {H2O}.','rule','rule reg')}
{card('s11-c1','Fuels','Propane in a grill and ethanol in some fuels burn this way.','fuels')}
{check('s11','In the 2021 Texas freeze, indoor generators made carbon monoxide. Why?',['Complete combustion makes it.','Cold generators make it.','The fuel had too little oxygen.'],True,f'C. Too little {O2}: some carbon ends in CO.','C',
  ['Complete combustion makes only CO₂ and H₂O.','The cause is too little oxygen, not the cold.','Right. Indoors, the oxygen runs low.'])}
{card('s11-c2','Burning magnesium',f'Burning Mg is synthesis here. Combustion means a fuel burning in {O2}.','burning magnesium')}
    </div>''',
 'The reading\'s scene methane (§6.2.1): CH₄ + 2O₂ → CO₂ + 2H₂O at the deck\'s scale; the CO model is the reading\'s MOLS.CO (NIST CCCBDB) at the same scale. ' + SAFEN['fuel'] + ' '
 'Carbon monoxide: ' + SAFEN['co'] + ' (CDC: never run a generator or burn charcoal indoors.) The check is u62-r7. '
 'The blueprint\'s misconception: "combustion always makes fire and smoke, and any product may appear": for a fuel of C, H and O burning completely, the products are CO₂ and H₂O. Slide 4\'s Q3 is answered here (ethanol makes CO₂ and H₂O) and revisited on slide 24.',
 scene_frames('s11', 'methane', ['A fuel, methane (CH₄), and two O₂ molecules. The badge: fuels burn only in a lab burner or a teacher demonstration. ' + SAFEN['fuel'],
   'Prediction: where will the carbon and the hydrogen end up? Students write a guess.',
   'Every bond in the reactants breaks: the C–H bonds and the O=O bonds.','The C and H atoms move to O atoms.',
   'Complete combustion: one CO₂ and two H₂O molecules. The tally: C 1 | 1, H 4 | 4, O 4 | 4. The prediction\'s answer: carbon in CO₂, hydrogen in H₂O.']) +
 [dict(hide='s11-row',show=['s11-rowc','s11-side','s11-rule'],note='Students copy the rule card: combustion, a fuel burns in O₂; with enough O₂, C, H and O fuels make CO₂ and H₂O.'),
  dict(show='s11-c1',note='Propane in a grill and ethanol in some fuels burn this way. Slide 15 balances propane; slide 19 balances ethanol.'),
  dict(hide=['s11-rowc','s11-rule','s11-c1'],show=['s11-check','s11-rowl'],stage='s11-sim:co/subject',note='Hands up for A, B or C. The methane products alone, with the model caption; no words on the picture.'),
  dict(show='s11-ans',stage='s11-sim:co/answer',cls={'s11-c':'right','s11-check':'done'},note=ans_note('C','the fuel had too little oxygen, so some carbon ended in CO; indoors, the oxygen runs low.',[('A','complete combustion makes it','complete combustion makes only CO₂ and H₂O.'),('B','cold generators make it','the cause is too little oxygen, not the cold.')])+' The picture\'s badge: no class activity makes CO. ' + SAFEN['co']),
  dict(show='s11-c2',note='Burning magnesium is synthesis in this course: its equation fits A + B → AB. Some books call it combustion; we keep combustion for a fuel burning in O₂.')]))
# ---------- 12 sorting reactions (wide; the rule first)
S.append(slide('s12','t-concept wide','Sorting reactions','Sorting','Reading §6.2.1',f'''{cover('s12-rc','<div class="card rule reg"><p class="tag">Rule</p><p class="big">Ask the five questions in order. The first yes names the type.</p></div>','rule')}
    {sim('s12-sim','sortFlow','A ladder of five questions under an equation, each answered yes or no in order; the result line names the type.')}
{band('s12-row','b1',[('s12-p0',f'Zn + 2HCl → {F("ZnCl2")} + {H2}: ask each question in order.','zinc in acid'),('s12-p1','Predict: which question will say yes first?','predict'),
  ('s12-p2','Questions 1 to 3: no.','questions 1 to 3'),('s12-p3','Question 4: yes. It is single replacement.','question 4'),('s12-p4','The types sort reactions. They are not a law of nature.','not a law'),
  ('s12-p5',f'{CO2} + 4{H2} → {CH4} + 2{H2O}: every answer is no.','fits none'),('s12-p6','Some fit two patterns. Some fit none. Then describe what happens.','two or none')])}
    <div class="sidecol col acc" id="s12-side">
{check('s12','Which reaction is combustion?',[f'C<sub>3</sub>H<sub>8</sub> + 5{O2} → 3{CO2} + 4{H2O}',f'2{H2O2} → 2{H2O} + {O2}',f'Zn + 2HCl → {F("ZnCl2")} + {H2}'],True,f'A. A fuel burns in {O2}, giving {CO2} and {H2O}.','A',
  ['Right. Fuel and O₂ in, CO₂ and H₂O out.','One reactant breaks apart: decomposition.','Zinc replaces hydrogen: single replacement.'])}
    </div>''',
 'The reading\'s box "Questions to ask, in order" (§6.2.1): 1 a fuel and O₂, giving CO₂ and H₂O: combustion; 2 one reactant: decomposition; 3 one product: synthesis; 4 an element and a compound on each side: single replacement; 5 two compounds on each side, partners swapped: double replacement. '
 'The blueprint\'s misconception: "every reaction fits exactly one of the five types". CO₂ + 4H₂ → CH₄ + 2H₂O is the case file\'s reaction on the space station (call 8); give none of File 2\'s oxidation numbers away. Magnesium burning fits two patterns in some books. The check is u62-s3.',
 [dict(show='s12-rc',note='The rule first: ask the five questions in order; the first yes names the type. Students copy it.'),
  dict(hide='s12-rc',show=['s12-sim','s12-row','s12-p0'],stage='s12-sim:zn',focus='s12-sim',note='Zinc in hydrochloric acid: Zn + 2HCl → ZnCl₂ + H₂. Read the five questions on the ladder aloud. An equation: no badge.'),
  dict(hide='s12-p0',show='s12-p1',note='Prediction: which question will say yes first? Hands up for 1 to 5. Listen for "question 5: partners swapped".'),
  dict(hide='s12-p1',show='s12-p2',stage='s12-sim:zn/no',note='Question 1: no O₂. Question 2: two reactants. Question 3: two products. All three say no.'),
  dict(hide='s12-p2',show='s12-p3',stage='s12-sim:zn/yes',note='Question 4: an element and a compound on each side, yes. It is single replacement. The prediction\'s answer: question 4.'),
  dict(hide='s12-p3',show='s12-p4',note='The types sort reactions; they are not a law of nature. Listen for "every reaction fits exactly one type".'),
  dict(hide='s12-p4',show='s12-p5',stage='s12-sim:none',note='The case file\'s space-station reaction: CO₂ + 4H₂ → CH₄ + 2H₂O. Every answer is no: it fits none of the five patterns.'),
  dict(hide='s12-p5',show='s12-p6',note='Some reactions fit two patterns; some fit none. Then describe what happens instead of forcing a label.'),
  dict(hide='s12-row',show=['s12-check','s12-side'],stage='s12-sim:s3',note='Hands up for A, B or C. The ladder stands empty; the three options are the subject.'),
  dict(show='s12-ans',stage='s12-sim:s3/ans',cls={'s12-a':'right','s12-check':'done'},note=ans_note('A','a fuel burns in O₂, giving CO₂ and H₂O: question 1 says yes.',[('B','2H₂O₂ → 2H₂O + O₂','one reactant breaks apart: decomposition.'),('C','Zn + 2HCl → ZnCl₂ + H₂','zinc replaces hydrogen: single replacement.')]))]))
# ---------- 13 one picture
SUM = [('Synthesis','A + B → AB',f'2Mg + {O2} → 2MgO'),('Decomposition','AB → A + B',f'{F("CaCO3")} → CaO + {CO2}'),
       ('Single replacement','A + BC → AC + B',f'{CL2} + 2KBr → 2KCl + {BR2}'),('Double replacement','AB + CD → AD + CB','AgNO<sub>3</sub> + NaCl → AgCl + NaNO<sub>3</sub>'),
       ('Combustion',f'fuel + {O2} → {CO2} + {H2O}',f'{CH4} + 2{O2} → {CO2} + 2{H2O}')]
srows = '\n'.join(f'        <tr><td class="slot"><span data-b="s13-r{k+1}" data-label="{t.lower()}">{t}</span></td><td class="slot"><span data-b="s13-r{k+1}">{p}</span></td><td class="slot"><span data-b="s13-r{k+1}">{e}</span></td></tr>' for k, (t, p, e) in enumerate(SUM))
S.append(slide('s13','t-summary tfill','One picture: five patterns','Summary','Reading §6.2.1',f'''    <table class="tbl fill sum" id="s13-tbl">
      <thead><tr><th>Type</th><th>Pattern</th><th>Example</th></tr></thead>
      <tbody>
{srows}
      </tbody>
    </table>
    <div class="acc s3b">
      <p class="line" id="s13-thread" data-label="the thread">Find the pattern, predict the products.</p>
      <div class="qrow" id="s13-w" data-label="write 90 s"><div><ol class="frames"><li>The pattern helps me predict products because {GAP}. For example, {GAP}.</li></ol><p class="bank"><b>Word bank:</b> <span>synthesis</span> <span>decomposition</span> <span>single replacement</span> <span>double replacement</span> <span>combustion</span> <span>pattern</span> <span>product</span></p></div><div class="timer"></div></div>
    </div>''',
 'One picture closes period 1: the five types, their patterns and one example each. The single-replacement and combustion rows use slides 9 and 11; the review table\'s thermite and propane rows wait for period 2 (slides 16 and 15). '
 'Each row is one zoom unit. Period 1 ends here: collect three notebooks as a quick check before period 2.',
 [dict(show='s13-r1',note='Ask: what five types did we meet today? Then the first row. Synthesis: A + B → AB. Example: burning magnesium, 2Mg + O₂ → 2MgO (slide 7).'),
  dict(show='s13-r2',note='Decomposition: AB → A + B. Example: heating limestone, CaCO₃ → CaO + CO₂ (slide 8).'),
  dict(show='s13-r3',note='Single replacement: A + BC → AC + B. Example: chlorine and potassium bromide, Cl₂ + 2KBr → 2KCl + Br₂ (slide 9).'),
  dict(show='s13-r4',note='Double replacement: AB + CD → AD + CB. Example: silver nitrate and sodium chloride (slide 10).'),
  dict(show='s13-r5',note='Combustion: fuel + O₂ → CO₂ + H₂O. Example: methane, CH₄ + 2O₂ → CO₂ + 2H₂O (slide 11).'),
  dict(show='s13-thread',note='The thread line, said together: find the pattern, predict the products.'),
  dict(hide='s13-thread',show='s13-w',timer=90,note='Ninety seconds of writing with the frame and the word bank. End of period 1; collect three notebooks.')]))
# ---------- 14 warm-up
S.append(slide('s14','t-turn two','Warm-up','Warm-up','Reading §6.2.1',f'''    <div class="qrow">
      <div class="card"><p>Answer in your notebook.</p></div>
      <div class="timer"></div>
    </div>
    <table class="tbl fill wu" id="s14-tbl">
      <thead><tr><th>Question</th><th>Answer</th></tr></thead>
      <tbody>
        <tr><td>What type is 2Mg + {O2} → 2MgO?<br>Why?</td><td class="slot"><span data-b="s14-a1" data-label="answer 1">Synthesis: two reactants<br>make one product.</span></td></tr>
        <tr><td>A fuel of C, H and O burns<br>completely. What forms?</td><td class="slot"><span data-b="s14-a2" data-label="answer 2">{CO2} and {H2O}.</span></td></tr>
        <tr><td>AgNO<sub>3</sub> + NaCl → AgCl + NaNO<sub>3</sub>:<br>which ions trade partners?</td><td class="slot"><span data-b="s14-a3" data-label="answer 3">{AGP} and {NAP}: {AGP} ends<br>with {CLM}, {NAP} with {NO3M}.</span></td></tr>
      </tbody>
    </table>''',
 'Period 2 starts here. The three questions retrieve period 1: a type from its pattern (synthesis), complete combustion\'s products, and double replacement\'s partners.',
 [dict(note='Students read the three questions while you take attendance.'),
  dict(timer=90,label='timer 90 s',note='Ninety seconds. Students answer in the notebook.'),
  dict(show='s14-a1',note='Synthesis: two reactants make one product. Misconception: "light means combustion".'),
  dict(show='s14-a2',note='CO₂ and H₂O: with enough oxygen, carbon ends in carbon dioxide and hydrogen in water.'),
  dict(show='s14-a3',note='Ag⁺ and Na⁺ trade partners: Ag⁺ ends with Cl⁻, Na⁺ with NO₃⁻.')]))
# ---------- 15 balancing each type (wide; the rule first)
ORDER = ['Write correct formulas. Never change them.','Balance elements other than H and O.','Balance H.','Balance O last.','Use the smallest whole numbers. Count again.']
ordl = ''.join(f'<li><span class="k">{k+1}.</span><span>{t}</span></li>' for k, t in enumerate(ORDER))   # the item numbers with a dot (brief 02a item 6)
S.append(slide('s15','t-concept wide','Balancing each type','Balancing','Reading §6.2.2',f'''{cover('s15-rc',f'<div class="card rule reg ordc"><p class="tag">Rule: the fixed order</p><ol class="steps ord">{ordl}</ol></div>','the fixed order')}
    {sim('s15-sim','balBench','The balancing bench: the propane equation as term boxes with its tally under it; coefficients change one at a time; then ethanol.')}
{band('s15-row','b2',[('s15-p0',f'Propane burns: C<sub>3</sub>H<sub>8</sub> + {O2} → {CO2} + {H2O}.','propane'),('s15-p1','Predict: which element do we balance first?','predict'),
  ('s15-p2',f'C: 3 on the left, so write 3{CO2}.','answer'),('s15-p3',f'H: 8 on the left, so write 4{H2O}.','H'),('s15-p4',f'O: 3 × 2 + 4 × 1 = 10 on the right. Write 5{O2}.','O'),
  ('s15-p5','C 3 and 3, H 8 and 8, O 10 and 10.','check')],[[badge('s15-bd','fuel')]])}
    <div class="sidecol col acc" id="s15-side">
      {badge('s15-sb','fuel','side')}
{card('s15-c1','One coefficient',f'{O2} holds only oxygen. One coefficient finishes the job.','one coefficient')}
{check('s15',f'Balancing C<sub>2</sub>H<sub>5</sub>OH + {O2} → {CO2} + {H2O}: which element goes last?',['Carbon','Oxygen','Hydrogen'],False,f'B. {O2} holds only oxygen, so it goes last.','B',
  ['Carbon comes first, as an element other than H and O.','Right. One coefficient on O₂ finishes the job.','Hydrogen comes second, before oxygen.'])}
    </div>''',
 'The reading\'s §6.2.2: every type is balanced as in Lesson 6.1, from correct formulas that never change; then elements other than H and O, then H, then O. Its Watch is propane: C₃H₈ + 5O₂ → 3CO₂ + 4H₂O (C 3 and 3, H 8 and 8, O 10 and 10). '
 + SAFEN['fuel'] + ' The blueprint\'s misconception: "oxygen should be balanced first in a combustion equation". The check is u62-s5; slide 19 balances ethanol.',
 [dict(show='s15-rc',note='The rule first: the fixed order. Read the five steps; students copy them. Every balance today follows it.'),
  dict(hide='s15-rc',show=['s15-sim','s15-row','s15-p0','s15-bd'],stage='s15-sim:propane/skeleton',focus='s15-sim',note='Propane burns: C₃H₈ + O₂ → CO₂ + H₂O. The tally: C 3 | 1 ≠, H 8 | 2 ≠, O 2 | 3 ≠. The badge: fuels burn only in a lab burner or a teacher demonstration. ' + SAFEN['fuel']),
  dict(hide='s15-p0',show='s15-p1',note='Prediction: which element do we balance first? Hands up: C, H or O. Listen for "O, it is in everything".'),
  dict(hide='s15-p1',show='s15-p2',stage='s15-sim:propane/C',note='C first: 3 on the left, so write 3CO₂. C 3 = 3.'),
  dict(hide='s15-p2',show='s15-p3',stage='s15-sim:propane/H',note='H next: 8 on the left, so write 4H₂O. H 8 = 8.'),
  dict(hide='s15-p3',show='s15-p4',stage='s15-sim:propane/O',note='O last: 3 × 2 + 4 × 1 = 10 on the right. 10 ÷ 2 = 5, so write 5O₂.'),
  dict(hide='s15-p4',show='s15-p5',stage='s15-sim:propane/check',note='Check: C 3 and 3, H 8 and 8, O 10 and 10. 1, 5, 3, 4 share no factor.'),
  dict(hide='s15-row',show=['s15-side','s15-sb','s15-c1'],note='O₂ holds only oxygen, so one coefficient finishes the job. That is why O goes last.'),
  dict(hide='s15-c1',show='s15-check',stage='s15-sim:ethanol/skeleton',note='Hands up for A, B or C. The ethanol skeleton with its tally; nothing highlighted.'),
  dict(show='s15-ans',stage='s15-sim:ethanol/last',cls={'s15-b':'right','s15-check':'done'},note=ans_note('B','O₂ holds only oxygen, so one coefficient finishes the job at the end.',[('A','carbon','carbon comes first, as an element other than H and O.'),('C','hydrogen','hydrogen comes second, before oxygen.')]))]))
# ---------- 16 thermite on the bench (wide)
S.append(slide('s16','t-concept wide','Thermite on the bench','Balancing','Reading §6.2.2',f'''    {sim('s16-sim','balBench','The balancing bench: the thermite equation as term boxes with its tally; aluminum, then iron, then oxygen; then aluminum and copper(II) oxide.')}
{band('s16-row','b2',[('s16-p0',f'Thermite: {F("Fe2O3")} + Al → {F("Al2O3")} + Fe.','thermite'),('s16-p1','Predict: which element do we balance first?','predict'),
  ('s16-p2',f'Al first: {F("Al2O3")} holds two Al, so write 2Al.','answer'),('s16-p3',f'Fe: {F("Fe2O3")} gives two Fe, so write 2Fe.','Fe'),('s16-p4','O: 3 on each side. It is balanced.','O')],[[badge('s16-bd','therm')]])}
    <div class="sidecol col acc" id="s16-side">
      {badge('s16-sb','therm','side')}
{card('s16-rule','Rule','Every type balances the same way. Formulas never change.','rule','rule reg')}
{card('s16-c1','Subscripts',f'A new subscript makes a new substance: {H2O2} is not water.','subscripts')}
{check('s16',f'Thermite can also use copper(II) oxide. Which coefficients balance Al + CuO → {F("Al2O3")} + Cu?',['2, 1, 1, 1','1, 3, 1, 3','2, 3, 1, 3'],False,f'C. 2Al + 3CuO → {F("Al2O3")} + 3Cu: Al 2, Cu 3 and O 3 on each side.','C',
  ['Count O: Al₂O₃ needs 3, so write 3CuO.','Count Al: Al₂O₃ holds 2 Al, so write 2Al.','Right. Al 2 = 2, Cu 3 = 3, O 3 = 3.'])}
    </div>''',
 'The reading\'s §6.2.2 Finish it: "Balance the thermite reaction. Aluminum is first, then iron, then oxygen." Hint: "Two Al atoms are needed for one Al₂O₃, and Fe₂O₃ gives two Fe atoms." Result Fe₂O₃ + 2Al → Al₂O₃ + 2Fe. ' + SAFEN['therm'] + ' '
 'The subscript card is the item bank\'s r9 (6.1\'s slide 12 check): H₂ + O₂ → H₂O₂ changes a subscript. The check is the reading\'s §6.2.3 Finish it, Al + CuO (call 6); u62-s4 (Al + O₂ → Al₂O₃) is not asked: 6.1\'s slide 18 asked it (the teacher\'s "No repeat"). Slide 18 shows why thermite happens.',
 [dict(show=['s16-row','s16-p0','s16-bd'],stage='s16-sim:thermite/skeleton',focus='s16-sim',note='Thermite: Fe₂O₃ + Al → Al₂O₃ + Fe. The tally: Al 1 | 2 ≠, Fe 2 | 1 ≠, O 3 | 3 =. The badge: thermite is never done by students. ' + SAFEN['therm']),
  dict(hide='s16-p0',show='s16-p1',note='Prediction: which element do we balance first? Hands up: Al, Fe or O. The fixed order: elements other than H and O first.'),
  dict(hide='s16-p1',show='s16-p2',stage='s16-sim:thermite/Al',note='Al first: Al₂O₃ holds two Al, so write 2Al. Al 2 = 2.'),
  dict(hide='s16-p2',show='s16-p3',stage='s16-sim:thermite/Fe',note='Fe: Fe₂O₃ gives two Fe, so write 2Fe. Fe 2 = 2.'),
  dict(hide='s16-p3',show='s16-p4',stage='s16-sim:thermite/O',note='O: 3 on each side. It is balanced: Fe₂O₃ + 2Al → Al₂O₃ + 2Fe.'),
  dict(hide='s16-row',show=['s16-side','s16-sb','s16-rule'],note='Students copy the rule card: every type balances the same way; formulas never change.'),
  dict(show='s16-c1',note='A new subscript makes a new substance: H₂O₂ is hydrogen peroxide, not water. Only coefficients change.'),
  dict(hide='s16-c1',show='s16-check',stage='s16-sim:cuo/skeleton',note='Hands up for A, B or C. The copper(II) oxide skeleton with its tally; no coefficients. Still thermite: the badge stays.'),
  dict(show='s16-ans',stage='s16-sim:cuo/balanced',cls={'s16-c':'right','s16-check':'done'},note=ans_note('C','2Al + 3CuO → Al₂O₃ + 3Cu: Al 2 = 2, Cu 3 = 3, O 3 = 3.',[('A','2, 1, 1, 1','count O: Al₂O₃ needs 3, so write 3CuO.'),('B','1, 3, 1, 3','count Al: Al₂O₃ holds 2 Al, so write 2Al.')]))]))
# ---------- 17 the activity series (wide; the series card is an HTML table, its rows zoom units)
SER = [['Li','K','Ba','Sr','Ca','Na'],['Mg','Al','Zn','Cr','Fe','Cd'],['Co','Ni','Sn','Pb','H₂'],['Cu','Hg','Ag','Pt','Au']]
def mid(m): return 's17-m' + m.replace('₂', '2').lower()
sert = '\n'.join(f'          <tr{" class=\"hrule\"" if k == 2 else ""}><td>' + ', '.join(f'<span class="mt" id="{mid(m)}">{m}</span>' for m in row) + '</td></tr>' for k, row in enumerate(SER))
S.append(slide('s17','t-concept wide','The activity series','Activity series','Reading §6.2.3',f'''    {sim('s17-sim','metalSwap','A beaker of blue copper(II) sulfate solution with a gray zinc strip; the strip turns red-brown and the blue fades; then a beaker of zinc sulfate solution with a copper wire that does not change.')}
{band('s17-row','b1',[('s17-p0','Zinc goes into blue copper(II) sulfate solution. Will anything happen?','predict'),('s17-p1','Copper coats the zinc. The blue color fades.','zinc after'),
  ('s17-p2',f'Zn + CuSO<sub>4</sub> → ZnSO<sub>4</sub> + Cu: zinc replaces copper.','zinc replaces copper'),('s17-p3','Predict: copper wire goes into zinc sulfate. Will zinc coat it?','predict'),
  ('s17-p4','Nothing happens. The wire stays copper-colored.','copper after')])}
    <div class="scov" id="s17-cov" data-label="the activity series">
      <div class="card sercard" id="s17-ser"><p class="lbl sl">The activity series of metals, most reactive first</p>
        <table class="tbl ser" id="s17-tbl"><tbody>
{sert}
        </tbody></table>
        <p class="lbl snote">Metals before H₂ replace hydrogen in acids.</p>
        <p class="lbl scmp"><span id="s17-zc">Zn is above Cu</span><span id="s17-fc">Fe is above Cu</span></p>
      </div>
    </div>
    <div class="sidecol col acc" id="s17-side">
{card('s17-rule','Rule',f'A metal replaces a metal below it. A metal above {H2} replaces hydrogen in an acid.','rule','rule reg')}
{card('s17-c1','Not a law','The series sums up what chemists saw. It is not a law.','not a law')}
{check('s17','Which metal can replace copper in copper(II) sulfate?',['Iron','Silver','Gold'],False,'A. Iron is above copper in the series.','A',
  ['Right. Fe is above Cu, so it replaces it.','Silver is below copper, so it cannot replace it.','Gold is at the bottom. It replaces no other metal.'])}
    </div>''',
 'The reading\'s §6.2.3 Watch (zinc in blue copper(II) sulfate: Zn is above Cu, so zinc replaces copper; the zinc turns red-brown as copper deposits and the blue fades) and Finish it (a copper wire in zinc sulfate: no reaction; Cu is below Zn). '
 'The drawing is a simulation only (call 5). The series card is the reading\'s table, read across its rows, in CK-12\'s order (11.8). The item bank\'s s8 (a summary of observations, not a law) is the card. '
 'The blueprint\'s misconception: "any metal replaces any other metal": copper wire in zinc sulfate stays bare. Slide 4\'s Q2 is answered here. The check is u62-s6. The reading\'s wrong-answer hint: find both metals in the series; the lone metal must be higher to replace the other one.',
 [dict(show=['s17-row','s17-p0'],stage='s17-sim:zn/start',focus='s17-sim',note='Prediction: zinc goes into blue copper(II) sulfate solution. Will anything happen? Hands up for yes, then no. The badge: simulation only.'),
  dict(hide='s17-p0',show='s17-p1',stage='s17-sim:zn/after',note='Copper coats the zinc strip, red-brown, and the blue color fades: copper ions leave the solution.'),
  dict(hide='s17-p1',show='s17-p2',note='Zn + CuSO₄ → ZnSO₄ + Cu: zinc replaces copper. Single replacement.'),
  dict(hide='s17-p2',show='s17-p3',stage='s17-sim:cu/start',note='Prediction: copper wire goes into zinc sulfate solution. Will zinc coat it? Hands up for yes, then no. Listen for "any metal replaces any other metal".'),
  dict(hide='s17-p3',show='s17-p4',stage='s17-sim:cu/after',note='Nothing happens: the wire stays copper-colored. Copper cannot replace zinc.'),
  dict(hide=['s17-row','s17-sim'],show=['s17-cov','s17-zc'],cls={'s17-mzn':'pk','s17-mcu':'pk'},note='The activity series of metals, most reactive first (the reading\'s table, read across). Find Zn and Cu: Zn is above Cu, so zinc replaces copper and copper cannot replace zinc. H₂ sits in its place: metals before it replace hydrogen in acids.'),
  dict(show=['s17-side','s17-rule'],note='Students copy the rule card: a metal replaces a metal below it; a metal above H₂ replaces hydrogen in an acid.'),
  dict(show='s17-c1',note='The series sums up what chemists saw, tested many times. It is a summary of observations, not a law.'),
  dict(hide='s17-zc',show='s17-check',cls={'s17-mzn':''},note='Hands up for A, B or C. Only Cu is outlined on the series card.'),
  dict(show=['s17-ans','s17-fc'],cls={'s17-mfe':'pk','s17-a':'right','s17-check':'done'},note=ans_note('A','iron is above copper in the activity series, so it replaces it.',[('B','silver','silver is below copper, so it cannot replace it.'),('C','gold','gold is at the bottom of the series; it replaces no other metal.')]))]))
# ---------- 18 welding the rail (wide)
S.append(slide('s18','t-concept wide','Welding the rail','Activity series','Reading §6.2.3',f'''    {sim('s18-sim','rxnTypes','Iron(III) oxide as two iron ions and three oxide ions with two aluminum atoms in 3D; aluminum takes the place of iron beside the oxide ions; aluminum oxide and two iron atoms form.')}
    {sim('s18-weld','railWeld','The rail weld in a side view: molten iron pours from the crucible into the mold around the gap.')}
{scene_band('s18','b5','c4',[(f'Iron(III) oxide, as {FE3} and {O2M} ions, and two Al atoms.','start'),('Aluminum meets iron(III) oxide. Which metal ends up with the oxygen?','predict'),
  ('Aluminum takes the place of iron beside the oxide ions.','move'),(f'Products: {F("Al2O3")} and two iron atoms. In the weld, the iron is liquid.','form')],
  [[mcap(MODEL)],[mcap(SOLC)],[badge('s18-bd','therm')],[capline('s18-cap')]],[[mcap(MODEL)],[mcap(SOLC)],[badge('s18-bdc','therm')],[capline('s18-capc')]])}
{band('s18-roww','b1',[('s18-pw','The iron forms as a liquid near 2500 °C. It joins the rail ends.','pour')])}
    <div class="sidecol col acc" id="s18-side">
{card('s18-rule','Rule','Al is above Fe in the series. So Al takes iron\'s place: single replacement.','rule','rule reg')}
{card('s18-c1','Not combustion',f'It is not combustion: no fuel reacts with {O2}.','not combustion')}
{check('s18','Al takes O from iron(III) oxide. Why not the reverse?',['Iron is heavier.','Al is above Fe in the series.','Iron oxide melts more easily.'],True,'B. A metal replaces only metals below it.','B',
  ['Being heavier does not decide it. The series does.','Right. Al is above Fe, so it runs one way.','The heat comes from the reaction. The series decides the direction.'])}
{card('s18-c2','Goldschmidt','Hans Goldschmidt patented this process in 1895. Rail crews still use it.','Goldschmidt')}
    </div>''',
 'The reading\'s scene thermite (§6.2.3): Fe₂O₃ + 2Al → Al₂O₃ + 2Fe, with the reading\'s states 2Fe(l) and Al₂O₃(l) in the weld. Aluminum is above iron in the series: once the powders are lit, aluminum takes the oxygen from iron(III) oxide, leaving iron behind. '
 'Scale note: this scene is drawn smaller than slide 7\'s hydrogen chloride scene to fit; its five ions are spread until they touch (the reading places them schematically); sizes compare within one scene. ' + SAFEN['therm'] + ' '
 'Electron transfer is for Lesson 6.3 (notes only): the reading\'s scene says each Al atom gives three electrons and each Fe³⁺ ion takes three; the press from the start to the move runs through that key. '
 'The weld: the reaction releases so much heat that the iron forms as a liquid near 2500 °C; steel melts below that, so the rail ends fuse with the new iron. The aluminum oxide is molten too; it floats on top as slag and is chipped away once it cools. '
 'Goldschmidt patented the aluminum process in Germany in 1895; by 1899 his company welded tram rails; crews still use thermite because the kit is portable and needs no power supply. '
 'The blueprint\'s misconception: "thermite is combustion because it burns so hot". Slide 4\'s Q1 is answered here, and the driving question: the series predicts the products of a single replacement. The check is u62-r11.',
 [dict(show=['s18-row','s18-p0'],stage='s18-sim:thermite/start',focus='s18-sim',note='Iron(III) oxide as Fe³⁺ and O²⁻ ions, and two Al atoms below it. Scale note: drawn smaller to fit; sizes compare within this scene. Read the captions: one formula unit stands for a whole crystal; atom colors show the element, not the charge. ' + SAFEN['therm']),
  dict(hide='s18-p0',show='s18-p1',note='Prediction: aluminum meets iron(III) oxide. Which metal ends up with the oxygen? Hands up: aluminum or iron. Recall slide 17\'s series.'),
  dict(hide='s18-p1',show='s18-p2',stage='s18-sim:thermite/move',note='Aluminum takes the place of iron beside the oxide ions: the badges switch, Al³⁺ now and Fe without a charge. The press passes through the reading\'s electron key (Lesson 6.3).'),
  dict(hide='s18-p2',show='s18-p3',stage='s18-sim:thermite/form',note='Products: Al₂O₃ and two iron atoms. The tally: Fe 2 | 2, O 3 | 3, Al 2 | 2; the charge stays 0. In the weld, the iron is liquid. The prediction\'s answer: aluminum.'),
  dict(hide='s18-row',show=['s18-rowc','s18-side','s18-rule'],note='Students copy the rule card: Al is above Fe in the series, so Al takes iron\'s place: single replacement.'),
  dict(show='s18-c1',note='It is not combustion: no fuel reacts with O₂. Listen for "it is so hot, it must be combustion".'),
  dict(hide=['s18-rowc','s18-c1'],show='s18-check',stage='s18-sim:thermite/eqs',note='Hands up for A, B or C. The thermite equation alone; no series. The reverse: iron taking oxygen from aluminum oxide.'),
  dict(show='s18-ans',cls={'s18-b':'right','s18-check':'done'},note=ans_note('B','a metal replaces only metals below it. Al is above Fe, so aluminum takes oxygen from iron(III) oxide. The reverse, iron taking oxygen from aluminum oxide, does not happen: iron is below aluminum.',[('A','iron is heavier','being heavier does not decide it; the series does.'),('C','iron oxide melts more easily','the heat comes from the reaction; the series decides the direction.')])),
  dict(hide=['s18-sim','s18-side','s18-rule','s18-c1','s18-check'],show=['s18-weld','s18-roww'],stage='s18-weld:clamp',note='Back to the weld from slide 3: the mold is clamped around the gap, with the crucible above. The press plays the pour.'),
  dict(show='s18-pw',stage='s18-weld:pour',note='Back to the weld: the iron forms as a liquid near 2500 °C and pours into the mold. Steel melts below that, so the rail ends fuse. The slag (aluminum oxide) floats on top and is chipped away.'),
  dict(show=['s18-side','s18-c2'],note='Hans Goldschmidt patented this process in 1895; by 1899 his company welded tram rails. Rail crews still use it: the kit is portable and needs no power supply. This answers the driving question.')]))
# ---------- 19 type, balance, predict: I do, we do, you do (t-example: the bench left, an accumulating column right; 6.1's slide 19)
STEPS = [('Type','Name the type.'),('Formulas','Never change formulas.'),('Order','Other elements, then H, then O.'),
         ('Series','Single replacement? Check the series.'),('Check','Smallest whole numbers. Count again.')]
S.append(slide('s19','t-example w58','Type, balance, predict: I do, we do, you do','Practice','Reading §6.2.2 and §6.2.3',f'''    <div class="leftcol"><div class="stack">
      {sim('s19-sim','balBench','The balancing bench: ethanol balanced step by step, then potassium chlorate.')}
    </div><div class="srow ex">{badge('s19-bd','fuel')}</div></div>
    <div class="col acc">
      <div class="card stepscard" id="s19-steps" data-label="steps"><p class="tag">Steps</p><ol class="steps">
''' + '\n'.join(f'        <li><span class="k">{a}</span><span>{b}</span></li>' for a, b in STEPS) + f'''</ol></div>
      <div class="card ido" id="s19-i" data-label="I do"><p class="tag">I do: ethanol</p><p>Ethanol burns: combustion.</p><ol class="isteps">
        <li id="s19-i1" data-label="I do: C">C: write 2{CO2}.</li>
        <li id="s19-i2" data-label="I do: H">H: write 3{H2O}.</li>
        <li id="s19-i3" data-label="I do: O">O: 4 + 3 = 7, so write 3{O2}.</li>
        <li id="s19-i4" data-label="I do: check">C 2, H 6, O 7 on each side.</li></ol></div>
{card('s19-w','We do: potassium chlorate',f'KClO<sub>3</sub> → KCl + {O2}: one reactant, so decomposition.','we do')}
{card('s19-w2','We do: O',f'O: 3 and 2 make 6. Write 2KClO<sub>3</sub>, 2KCl and 3{O2}.','we do: O')}
      <div class="qrow" id="s19-yq" data-label="you do"><div class="card"><p><b>You do:</b> three tasks in your notebook.</p></div><div class="timer"></div></div>
      <table class="tbl compact yd ydstack" id="s19-yd" data-label="you do table"><tbody>
        <tr><td><span class="yq">1. Name the type, then balance: Na + {H2O} → NaOH + {H2}.</span><span class="slot ya" data-b="s19-a1" data-label="answer 1">Single replacement: 2Na + 2{H2O} → 2NaOH + {H2} · Na 2 | 2, H 4 | 4, O 2 | 2</span></td></tr>
        <tr><td><span class="yq">2. Will it react? Mg + HCl. If yes, write and balance it.</span><span class="slot ya" data-b="s19-a2" data-label="answer 2">Yes, Mg is above {H2}: Mg + 2HCl → {F("MgCl2")} + {H2} · Mg 1 | 1, H 2 | 2, Cl 2 | 2</span></td></tr>
        <tr><td><span class="yq">3. Balance: {F("CaCl2")} + {F("Na2CO3")} → {F("CaCO3")} + NaCl.</span><span class="slot ya" data-b="s19-a3" data-label="answer 3">{F("CaCl2")} + {F("Na2CO3")} → {F("CaCO3")} + 2NaCl · Ca 1 | 1, Cl 2 | 2, Na 2 | 2, C 1 | 1, O 3 | 3</span></td></tr>
      </tbody></table>
    </div>''',
 'The I do is the reading\'s On your own (§6.2.2), ethanol: C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O (C 2 = 2, H 6 = 6, O 1 + 6 = 7 = 4 + 3); "remember that ethanol contains one oxygen atom". ' + SAFEN['fuel'] + ' '
 'The we do is the reading\'s bench list, potassium chlorate: 2KClO₃ → 2KCl + 3O₂. The you do (call 7): sodium and water (Lesson 6.1 balanced it; its type is new), magnesium in hydrochloric acid (the item bank\'s s7), and calcium chloride with sodium carbonate (the reaction slide 6\'s check named; now its coefficients). '
 'The we do and the you-do rows are equations, not run in class: no badge. Sodium and water is a teacher demonstration only (the reading\'s line). Circulate during the timer; look for a changed subscript and for Mg + HCl answered "no reaction".',
 [dict(show='s19-steps',stage='s19-sim:ethanol/skeleton',focus='s19-steps',note='The steps of every task today: name the type, correct formulas, the fixed order, the series for a single replacement, count again. The bench shows ethanol\'s skeleton and tally. The badge: fuels burn only in a lab burner or a teacher demonstration.'),
  dict(show='s19-i',stage='s19-sim:ethanol/skeleton',focus='s19-sim',note='I do: ethanol burns: combustion (question 1 says yes). Think aloud: correct formulas first; C, then H, then O last.'),
  dict(show='s19-i1',stage='s19-sim:ethanol/C',note='C: write 2CO₂. Ethanol has 2 C, so C 2 = 2.'),
  dict(show='s19-i2',stage='s19-sim:ethanol/H',note='H: write 3H₂O. Ethanol has 6 H (5 + 1), so H 6 = 6.'),
  dict(show='s19-i3',stage='s19-sim:ethanol/O',note='O: 4 + 3 = 7, so write 3O₂. On the right 2 × 2 + 3 × 1 = 7; ethanol has 1 O, so O₂ must give 6.'),
  dict(show='s19-i4',stage='s19-sim:ethanol/check',note='Check: C 2, H 6, O 7 on each side. 1, 3, 2, 3 share no factor.'),
  dict(hide=['s19-steps','s19-i','s19-bd'],show='s19-w',stage='s19-sim:kclo3/skeleton',note='We do: potassium chlorate. Students say each step before the press: one reactant, so decomposition; K 1 = 1, Cl 1 = 1, O 3 and 2.'),
  dict(show='s19-w2',stage='s19-sim:kclo3/balanced',note='O: 3 and 2 make 6. Write 2KClO₃, then 2KCl and 3O₂: K 2 = 2, Cl 2 = 2, O 6 = 6.'),
  dict(hide=['s19-w','s19-w2'],show=['s19-yq','s19-yd'],note='You do: three tasks in the notebook. Read the three rows aloud.'),
  dict(timer=240,label='timer 4 min',note='Four minutes of silent work. Circulate.'),
  dict(show='s19-a1',note='Single replacement (question 4): sodium takes hydrogen\'s place. 2Na + 2H₂O → 2NaOH + H₂: Na 2 | 2, H 4 | 4, O 2 | 2. A teacher demonstration only.'),
  dict(show='s19-a2',note='Yes: Mg is above H₂ in the series. Mg + 2HCl → MgCl₂ + H₂: Mg 1 | 1, H 2 | 2, Cl 2 | 2. Misconception: "MgH₂ + Cl₂": the metal takes hydrogen\'s place, so hydrogen is set free.'),
  dict(show='s19-a3',note='CaCl₂ + Na₂CO₃ → CaCO₃ + 2NaCl: Ca 1 | 1, Cl 2 | 2, Na 2 | 2, C 1 | 1, O 3 | 3. Count carbonate as one unit if it helps.')]))
# ---------- 20 checkpoint routine
steps = [('Think · 30 s','alone, no talking'),('Talk · 60 s','tell your partner, then listen'),('Write · 90 s','use the sentence frames'),('Self-check','tick each success criterion'),('Compare','read the sample and fix one line')]
sr = '\n'.join(f'        <li id="s20-s{k+1}"><b class="lbl">{a}</b><span>{b}</span></li>' for k,(a,b) in enumerate(steps))
S.append(slide('s20','t-routine','Checkpoint routine','Checkpoint','Objectives 6.2.1 to 6.2.3',f'''    <div class="card prompt"><p>Each checkpoint uses the same five steps.</p></div>
    {rail('s20')}
    <ol class="steprows">
{sr}
    </ol>''',
 'Routine for slides 21 to 23: think 30 s, talk 60 s, write 90 s, self-check, compare, as 6.1.',
 [dict(note='Explain that the routine repeats for each question.')]+
 [dict(cls=dict([(f's20-r{j+1}','done') for j in range(k)]+[(f's20-s{j+1}','') for j in range(k)]+[(f's20-r{k+1}','now'),(f's20-s{k+1}','now')]),label=['think','talk','write','self-check','compare'][k],note=n) for k,n in enumerate(['Think: silent, no pencils.','Talk: partner A first, then partner B.','Write: the sentence frames and word bank stay on screen.','Self-check: tick each criterion you met.','Compare: read the sample answer and fix one line.'])]))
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
          dict(show=f'{p}-check',cls={f'{p}-r3':'done',f'{p}-r4':'now'},note='Students tick each criterion they met and fix one line.'),
          dict(show=f'{p}-sample',cls={f'{p}-r4':'done',f'{p}-r5':'now'},note=notes[1])]
    return slide(sid,'t-routine',title,'Checkpoint',ref,body,'Routine: think 30 s, talk 60 s, write 90 s, self-check, compare. The question stays on screen on every frame.',fr)
S.append(checkpoint('s21','Checkpoint 1','Objective 6.2.1',
  'A student says thermite is combustion because it burns so hot. Explain the error.',
  'Read the question. What does combustion need?',
  [f'Combustion is a {GAP} burning in {GAP}.',f'In thermite, {GAP} takes the place of {GAP}.',f'So thermite is {GAP}.'],
  ['fuel',O2,'aluminum','iron','single replacement'],
  [f'combustion needs a fuel and {O2}?','aluminum replaces iron?','single replacement?'],
  f'Combustion is a fuel burning in {O2}. In thermite, aluminum takes the place of iron. So thermite is single replacement.',
  ['Read the prompt aloud. Ask: what does combustion need, and what does aluminum do in thermite?','Compare with the sample. Reading §6.2.1 and §6.2.3: combustion is a fuel reacting with oxygen; in thermite aluminum takes iron\'s place, so it is single replacement.'],
  '"it is hot, so it is combustion".'))
S.append(checkpoint('s22','Checkpoint 2','Objective 6.2.2',
  f'A student balances O first in {CH4} + {O2} → {CO2} + {H2O}. Give a better order. Then balance it.',
  'Read the question. Which element goes last?',
  [f'Balance {GAP}, then {GAP}, then {GAP} last.',f'{O2} holds only {GAP}.',f'The balanced equation: {GAP}.'],
  ['C','H','O','oxygen',f'{CH4} + 2{O2} → {CO2} + 2{H2O}'],
  ['the order C, H, O?','why O goes last?','the balanced equation?'],
  f'Balance C, then H, then O last. {O2} holds only oxygen. {CH4} + 2{O2} → {CO2} + 2{H2O}.',
  ['Read the prompt aloud. Ask: in the fixed order, which element goes last, and why?','Compare with the sample. Reading §6.2.2: other elements first, then H, then O; CH₄ + 2O₂ → CO₂ + 2H₂O (C 1 and 1, H 4 and 4, O 4 and 2 + 2 = 4; the item bank\'s r8).'],
  '"change H₂O to H₂O₂".'))
S.append(checkpoint('s23','Checkpoint 3','Objective 6.2.3',
  'A student says silver will fizz in hydrochloric acid, like zinc. Explain the error.',
  'Read the question. Where is silver in the series?',
  [f'Silver is {GAP} hydrogen in the series.',f'Only metals {GAP} hydrogen replace it in acid.',f'So {GAP}.'],
  ['above','below','no reaction happens'],
  ['silver is below hydrogen?','only metals above hydrogen replace it?','no reaction?'],
  'Silver is below hydrogen in the series. Only metals above hydrogen replace it in acid. So no reaction happens.',
  ['Read the prompt aloud. Ask: where are silver and hydrogen in the series?','Compare with the sample. Reading §6.2.3: a metal above hydrogen replaces hydrogen in an acid; silver is below it, so no reaction (the item bank\'s r10).'],
  '"acids dissolve every metal".'))
# ---------- 24 predictions and exit ticket
def pa(p, n, q, letter, right, reason, lab, extra=''):
    return f'''      <div class="card check done" id="{p}" data-label="{lab}" data-mode="none"><p class="tag">Question {n}</p><p class="q">{q}</p><ol class="opts" data-lay="row"><li class="opt right"><b>{letter}</b><span>{right}</span></li></ol>{extra}<p class="reason">{reason}</p></div>'''
S.append(slide('s24','t-routine t-exit','Predictions and exit ticket','Exit ticket','Objectives 6.2.1 to 6.2.3',f'''    <div class="stack">
      <div class="phaseA" id="s24-A" data-label="answers">
        <div class="stack">
{pa('s24-p1',1,Q1,'B','Aluminum taking iron\'s place',f'In thermite, no fuel burns in {O2}. It is single replacement.','answer 1')}
{pa('s24-p2',2,Q2,'C','Nothing happens.','Copper is below zinc, so it cannot replace it.','answer 2')}
{pa('s24-p3',3,Q3,'A','Carbon dioxide and water',f'With enough {O2}, C ends in {CO2} and H in {H2O}.','answer 3')}
        </div>
        <p class="handsup">Hands up if you predicted this.</p>
      </div>
      <div class="phaseB" id="s24-B" data-label="exit ticket">
        <div class="card prompt reg dq"><p>{DQ}</p></div>
        <ol class="rail"><li id="s24-r1">Claim</li><li id="s24-r2">Evidence</li><li id="s24-r3">Reasoning</li><li id="s24-r4">Self-check</li><li id="s24-r5">Sample</li></ol>
        <div class="rt-main">
          <div class="acc">
            <div class="card phase" id="s24-fr" data-label="claim"><p class="tag">Write</p><ol class="frames">
              <li id="s24-f1">The thermite reaction is a single replacement because {GAP}.</li>
              <li id="s24-f2" data-label="evidence">Knowing the type helps me predict the products. For example, {GAP}.</li>
              <li id="s24-f3" data-label="reasoning">The activity series tells me {GAP}. I balanced the equation by {GAP}.</li>
            </ol>
            <p class="bank" id="s24-bank"><b>Word bank:</b> <span>synthesis</span> <span>decomposition</span> <span>single replacement</span> <span>double replacement</span></p><p class="bank" id="s24-bank2"><span>combustion</span> <span>activity series</span> <span>coefficient</span> <span>pattern</span></p></div>
            <div class="card" id="s24-check" data-label="self-check"><p class="tag">Self-check: did you write</p><ul class="crit"><li>aluminum replacing iron?</li><li>one product predicted from a type?</li><li>aluminum above iron?</li><li>coefficients only?</li></ul></div>
            <div class="card reg" id="s24-sample" data-label="sample: claim and evidence"><p class="tag">Sample: claim and evidence</p><p>The thermite reaction is a single replacement because aluminum takes iron's place. Knowing the type helps me predict the products. For example, C, H and O fuels burn completely to {CO2} and {H2O}.</p></div>
            <div class="card reg" id="s24-sample2" data-label="sample: reasoning"><p class="tag">Sample: reasoning</p><p>The activity series tells me aluminum is above iron. So it can replace iron. I balanced the equation by changing only coefficients: {F("Fe2O3")} + 2Al → {F("Al2O3")} + 2Fe.</p></div>
          </div>
          <div class="timer"></div>
        </div>
      </div>
    </div>''',
 'Predictions from slide 4 come back first; students check their letters. Then the CER exit ticket on the driving question, which stays on screen while the sample shows. The reading\'s starters and word bank. Collect the exit tickets.',
 [dict(show=['s24-A','s24-p1'],note='Answer 1: B, aluminum taking iron\'s place. In thermite, no fuel burns in O₂; it is single replacement (slide 18). Hands up if you predicted it. Compare with the counts from slide 4.'),
  dict(hide='s24-p1',show='s24-p2',note='Answer 2: C, nothing happens. Copper is below zinc, so it cannot replace it (slide 17).'),
  dict(hide='s24-p2',show='s24-p3',note='Answer 3: A, carbon dioxide and water. With enough oxygen, carbon ends in CO₂ and hydrogen in H₂O (slide 11).'),
  dict(hide='s24-A',show=['s24-B','s24-fr','s24-f1'],cls={'s24-r1':'now'},note='Exit ticket. Claim first: why thermite is a single replacement.'),
  dict(show='s24-f2',cls={'s24-r1':'done','s24-r2':'now'},note='Evidence: one product predicted from a type.'),
  dict(show='s24-f3',cls={'s24-r2':'done','s24-r3':'now'},timer=180,label='write 3 min',note='Reasoning: what the activity series says, and how the equation was balanced. Three minutes of writing.'),
  dict(show='s24-check',cls={'s24-r3':'done','s24-r4':'now'},note='Self-check with the four criteria.'),
  dict(show='s24-sample',cls={'s24-r4':'done','s24-r5':'now'},note='Compare the claim and the evidence with the sample.'),
  dict(hide=['s24-fr','s24-check'],show='s24-sample2',note='Compare the reasoning with the sample; the whole sample is on screen. Collect the tickets.')]))
# ---------- 25 rate your learning
T = [(a, b, c) for (a, b), c in zip(ICAN, ['slides 6 to 12','slides 15 and 16','slides 17 and 18'])]
rt = '\n'.join(f'        <li id="s25-t{k+1}"><span><b class="mono lbl">{a}</b> {b}</span><span class="rev small">Review: {c}</span></li>' for k,(a,b,c) in enumerate(T))
S.append(slide('s25','t-routine','Rate your learning','Reflect','All objectives',f'''    <div class="scale lbl"><span>1 finger: not yet</span><span>2 fingers: almost</span><span>3 fingers: I can teach it</span></div>
    <p class="tag">I can</p>
    <ol class="rate">
{rt}
    </ol>''',
 'Fingers 1 to 3 for each target. Students below 3 revisit the review slides named on the right, then the missions.',
 [dict(note='Explain the scale: 1 not yet, 2 almost, 3 I can teach it.')]+
 [dict(cls=dict([(f's25-t{j+1}','') for j in range(k)]+[(f's25-t{k+1}','now')]),label=f'target {k+1}',note=f'Fingers for target 6.2.{k+1}. Note who shows 1 and point to the review slides.') for k in range(3)]))
# ---------- 26 next
S.append(slide('s26','t-summary tnext','Next','Next','Missions 6.2',f'''    <div class="mrow m3">
      <div class="mission card">{use('ic-bench','Icon: term boxes of an equation with a coefficient','','0 0 120 100')}<b>Balance them</b><span>one skeleton of each type</span></div>
      <div class="mission card">{use('ic-sorter','Icon: a ladder of questions, one answered yes','','0 0 120 100')}<b>Name the type</b><span>6 cases</span></div>
      <div class="mission card">{use('ic-series','Icon: metals ranked from most to least reactive','','0 0 120 100')}<b>Will it react</b><span>5 cases</span></div>
    </div>
    <div class="card"><p class="big">Next: Lesson 6.3 sorts reactions a second way: by what moves between the reactants.</p></div>''',
 'Missions for Lesson 6.2: Balance them (one skeleton of each type in coefficient boxes), Name the type (6 cases: heating limestone, burning ethanol, a cloudy white solid, chlorine and bromide, magnesium in a flame, thermite), Will it react (5 cases: zinc in copper(II) sulfate, copper in zinc sulfate, zinc in acid, silver in acid, aluminum and iron oxide). '
 'Lesson 6.3 sorts reactions a second way: by what moves between the reactants.',
 [dict(note='Point to the three missions. Next lesson: a second way to sort reactions.')]))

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
