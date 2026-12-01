# Generates slides.html: the 25 slides of Lesson 5.3 (workshop/plan/5-3.md section 5, revision 2). Run by build.py 5 3.
import json, os, re, html as H
OUT = os.path.join(os.path.dirname(__file__), 'slides.html')
def js(v): return json.dumps(v, ensure_ascii=False)
# minutes per frame (RULES 9: 0.25 per reveal, 1 per check, 1 per rule card, timers at least their minutes); budget.json holds the sums
TIMES = {
 's01':[0.5], 's02':[0.25,0.25,0.5,0.5,0.25,0.25,0.5], 's03':[0.5,0.5,0.5,0.5,1], 's04':[0.75,0.5,0.75], 's05':[0.5,0.75,0.75,0.5],
 's06':[0.25,0.5,0.5,0.25,0.25,0.25,0.25,1,1,0.25], 's07':[0.25,0.5,0.25,0.25,0.25,0.5,1,1,0.5], 's08':[0.25,0.5,0.25,0.25,0.25,0.25,1,1,0.25],
 's09':[0.25,0.25,0.25,0.25,0.25,1,1,0.25], 's10':[0.25,0.5,0.5,0.25,0.5,0.25,0.25,0.25,1,1,0.25], 's11':[0.25,0.25,0.5,0.25,0.25,0.25,0.25,1,0.75,0.25],
 's12':[0.25,0.25,0.25,0.25,0.25,0.25,0.25,0.25,1.5],
 's13':[0.25,1.5,0.25,0.25,0.25], 's14':[0.25,0.5,0.25,0.25,0.25,1,0.75,0.25], 's15':[0.25,0.25,0.5,0.25,1,1,0.25],
 's16':[0.25,0.5,0.25,0.25,0.25,0.25,0.25,0.25,1,1,0.25], 's17':[0.25,0.25,0.5,0.25,0.25,0.25,0.25,0.25,1,1,0.25],
 's18':[0.25,0.25,0.25,0.25,0.25,0.25,0.25,0.25,0.25,0.25,3,0.25,0.25,0.25],
 's19':[0.5,0.1,0.1,0.1,0.1,0.1], 's20':[0.25,0.5,1,1.5,0.5,0.75], 's21':[0.25,0.5,1,1.5,0.5,0.75], 's22':[0.25,0.5,1,1.5,0.5,0.75],
 's23':[0.5,0.25,0.25,0.5,0.25,3,0.25,0.5], 's24':[0.75,0.25,0.25,0.25], 's25':[0.5]}
def frames(sid, fr):
    assert len(TIMES[sid]) == len(fr), (sid, len(TIMES[sid]), len(fr))
    for f, t in zip(fr, TIMES[sid]): f['t'] = t
    rows = ['{' + ','.join(f"{k}:{js(f[k])}" for k in ['show','hide','stage','cls','timer','focus','label','cue','t','note'] if k in f) + '}' for f in fr]
    return f"<script>Deck.frames('{sid}',[\n    " + ',\n    '.join(rows) + "\n  ]);</script>"
def slide(sid, cls, title, sec, ref, body, notes, fr):
    per = '1' if int(sid[1:]) <= 12 else '2'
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
def check(p, q, opts, col, ans, right, fb, extra='', cc=''):
    # fb: one feedback line per option (the right option gets its reason); a mouse click shows it under the options
    L = 'col' if col else 'row'
    return f'''      <div class="card check{cc}" id="{p}-check" data-label="check">
        <p class="tag">Check</p>
        <p class="q">{q}</p>
        <ol class="opts{' col1' if L == 'col' else ''}{extra}" data-lay="{L}">{optli(p, opts, right, fb)}</ol>
        <div class="af"><p class="ans" id="{p}-ans" data-label="answer">{ans}</p><p class="fb" aria-live="polite"></p></div>
      </div>'''
def chips(label, items):
    # a value list with its meaning: a label line, then one chip per value (class g, mol or n: the quantity's color)
    return f'<span class="enrow"><span class="enl lbl">{label}</span><span class="chips">' + ''.join(f'<span class="chip {c}">{x}</span>' for x, c in items) + '</span></span>'
def use(i, label, cls='', vb='0 0 100 100'):
    return f'<svg class="{cls}" viewBox="{vb}" role="img" aria-label="{label}"><use href="#{i}"/></svg>'
def card(i, tag, text, lab, cls=''):
    return f'      <div class="card{(" " + cls) if cls else ""}" id="{i}" data-label="{lab}"><p class="tag">{tag}</p><p>{text}</p></div>'
def rail(p, names=('Think','Talk','Write','Self-check','Compare')):
    return '<ol class="rail">' + ''.join(f'<li id="{p}-r{k+1}">{t}</li>' for k, t in enumerate(names)) + '</ol>'
def sup(n): return f'10<sup>{n}</sup>'
def sci(c, n): return f'{c}&nbsp;×&nbsp;10<sup>{n}</sup>'
def fr(a, b): return f'<span class="fr"><span>{a}</span><span>{b}</span></span>'
NA = sci('6.022', '23')
CAP = 'Atom colors show the element, not the charge.'
DQ1 = 'One carat is exactly 0.200&nbsp;g, and a diamond is almost pure carbon.'
DQ2 = 'How can weighing a sample tell you how many atoms are in it?'

SPRITE = '''<svg class="sprite" aria-hidden="true" style="position:absolute;width:0;height:0;overflow:hidden"><defs>
<symbol id="ic-next" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M48 30v40l32-20Z" class="f-acc"/></symbol>
<symbol id="ic-back" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M72 30v40L40 50Z" class="f-acc"/></symbol>
<symbol id="ic-blank" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><rect x="34" y="30" width="52" height="34" rx="4" class="f-ink"/><path d="M52 74h16" class="k-ink" stroke-width="5" stroke-linecap="round"/></symbol>
<symbol id="ic-start" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M30 34v-8h10M90 34v-8H80M30 66v8h10M90 66v8H80" fill="none" class="k-acc" stroke-width="5" stroke-linecap="round"/><path d="M52 38v24l20-12Z" class="f-acc"/></symbol>
<symbol id="ic-ring" viewBox="0 0 100 100"><circle cx="50" cy="66" r="26" fill="none" class="k-warm" stroke-width="9"/><path d="M34 26h32l10 12-26 22-26-22Z" class="f-stone k-muted" stroke-width="3" stroke-linejoin="round"/><path d="M34 26l16 34 16-34M24 38h52" fill="none" class="k-muted" stroke-width="2"/></symbol>
<symbol id="ic-balance" viewBox="0 0 100 100"><rect x="10" y="62" width="80" height="30" rx="8" class="f-card2 k-ink" stroke-width="3"/><rect x="22" y="68" width="56" height="18" rx="4" class="f-card k-ink" stroke-width="2"/><path d="M8 58h84" class="k-ink" stroke-width="6" stroke-linecap="round"/><path d="M38 52h24l6-14H32Z" class="f-stone k-muted" stroke-width="3" stroke-linejoin="round"/></symbol>
<symbol id="ic-carbon" viewBox="0 0 100 100"><path d="M30 30 50 50 70 30M50 50v28" class="k-ink" stroke-width="6" stroke-linecap="round"/><g class="f-lead"><circle cx="50" cy="50" r="16"/><circle cx="26" cy="26" r="14"/><circle cx="74" cy="26" r="14"/><circle cx="50" cy="82" r="14"/></g><text x="50" y="62" text-anchor="middle" font-size="34" class="f-white">C</text></symbol>
<symbol id="ic-dots" viewBox="0 0 100 100"><g class="f-e"><circle cx="20" cy="30" r="5"/><circle cx="38" cy="22" r="5"/><circle cx="58" cy="30" r="5"/><circle cx="78" cy="24" r="5"/><circle cx="26" cy="50" r="5"/><circle cx="46" cy="44" r="5"/><circle cx="66" cy="52" r="5"/><circle cx="86" cy="46" r="5"/><circle cx="16" cy="72" r="5"/><circle cx="36" cy="68" r="5"/><circle cx="56" cy="74" r="5"/><circle cx="76" cy="70" r="5"/><circle cx="46" cy="88" r="5"/><circle cx="66" cy="90" r="5"/></g></symbol>
<symbol id="ic-molecule" viewBox="0 0 100 100"><path d="M50 46 22 70M50 46l28 24" class="k-ink" stroke-width="7" stroke-linecap="round"/><circle cx="50" cy="44" r="24" class="f-red2"/><circle cx="20" cy="72" r="14" class="f-white k-ink" stroke-width="3"/><circle cx="80" cy="72" r="14" class="f-white k-ink" stroke-width="3"/></symbol>
<symbol id="ic-da" viewBox="0 0 160 120"><text x="80" y="44" text-anchor="middle" font-size="36" class="f-acc">1 mol</text><path d="M14 60h132" class="k-muted" stroke-width="4"/><text x="58" y="100" text-anchor="middle" font-size="36" class="f-warm">12 g</text><path d="M78 108 104 72" class="k-bad" stroke-width="5" stroke-linecap="round"/></symbol>
<symbol id="ic-cf" viewBox="0 0 160 120"><text x="80" y="44" text-anchor="middle" font-size="36" class="f-acc">1 mol</text><path d="M8 60h144" class="k-muted" stroke-width="4"/><text x="80" y="100" text-anchor="middle" font-size="34" class="f-warm">12.011 g</text></symbol>
<symbol id="ic-mm" viewBox="0 0 160 120"><path d="M26 82h108l-14 24H40Z" class="f-metal k-ink" stroke-width="3" stroke-linejoin="round"/><g class="f-e"><circle cx="58" cy="74" r="8"/><circle cx="80" cy="74" r="8"/><circle cx="102" cy="74" r="8"/><circle cx="69" cy="60" r="8"/><circle cx="91" cy="60" r="8"/></g><text x="80" y="38" text-anchor="middle" font-size="36" class="f-warm">g/mol</text></symbol>
<symbol id="ic-an" viewBox="0 0 160 120"><g class="f-e"><circle cx="14" cy="28" r="6"/><circle cx="30" cy="14" r="6"/><circle cx="20" cy="50" r="6"/><circle cx="36" cy="36" r="6"/><circle cx="14" cy="76" r="6"/><circle cx="32" cy="64" r="6"/><circle cx="22" cy="100" r="6"/><circle cx="38" cy="88" r="6"/></g><text x="102" y="50" text-anchor="middle" font-size="34" class="f-e">6.022</text><text x="102" y="96" text-anchor="middle" font-size="34" class="f-e">×10²³</text></symbol>
<symbol id="ic-sn" viewBox="0 0 160 120"><text x="80" y="50" text-anchor="middle" font-size="36" class="f-ink">6.022</text><text x="80" y="100" text-anchor="middle" font-size="36" class="f-ink">×10²³</text></symbol>
<symbol id="ic-coef" viewBox="0 0 160 120"><rect x="24" y="12" width="112" height="52" rx="14" fill="none" class="k-warm" stroke-width="4"/><text x="80" y="50" text-anchor="middle" font-size="36" class="f-ink">6.022</text><text x="80" y="104" text-anchor="middle" font-size="36" class="f-ink">×10²³</text></symbol>
<symbol id="ic-exp" viewBox="0 0 160 120"><text x="80" y="44" text-anchor="middle" font-size="36" class="f-ink">6.022</text><text x="64" y="104" text-anchor="middle" font-size="36" class="f-ink">×10</text><circle cx="124" cy="78" r="26" fill="none" class="k-warm" stroke-width="4"/><text x="124" y="90" text-anchor="middle" font-size="34" class="f-warm">23</text></symbol>
<symbol id="ic-sub" viewBox="0 0 160 120"><text x="18" y="74" font-size="56" class="f-ink">H</text><circle cx="78" cy="80" r="22" fill="none" class="k-warm" stroke-width="5"/><text x="78" y="92" text-anchor="middle" font-size="36" class="f-warm">2</text><text x="104" y="74" font-size="56" class="f-ink">O</text></symbol>
<symbol id="ic-g2p" viewBox="0 0 100 100"><rect x="6" y="56" width="40" height="30" rx="6" class="f-card2 k-ink" stroke-width="3"/><path d="M50 50h20m-8-8 8 8-8 8" fill="none" class="k-muted" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><g class="f-e"><circle cx="82" cy="36" r="5"/><circle cx="92" cy="50" r="5"/><circle cx="80" cy="62" r="5"/><circle cx="90" cy="74" r="5"/></g><text x="26" y="44" text-anchor="middle" font-size="34" class="f-warm">g</text></symbol>
<symbol id="ic-p2g" viewBox="0 0 100 100"><g class="f-e"><circle cx="12" cy="36" r="5"/><circle cx="22" cy="50" r="5"/><circle cx="10" cy="62" r="5"/><circle cx="20" cy="74" r="5"/></g><path d="M50 50H30m8-8-8 8 8 8" fill="none" class="k-muted" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><rect x="54" y="56" width="40" height="30" rx="6" class="f-card2 k-ink" stroke-width="3"/><text x="74" y="44" text-anchor="middle" font-size="34" class="f-warm">g</text></symbol>
<symbol id="ic-atoms" viewBox="0 0 100 100"><path d="M50 46 22 70M50 46l28 24" class="k-ink" stroke-width="7" stroke-linecap="round"/><circle cx="50" cy="44" r="24" class="f-red2"/><circle cx="20" cy="72" r="14" class="f-white k-ink" stroke-width="3"/><circle cx="80" cy="72" r="14" class="f-white k-ink" stroke-width="3"/><circle cx="20" cy="72" r="21" fill="none" class="k-warm" stroke-width="4"/><circle cx="80" cy="72" r="21" fill="none" class="k-warm" stroke-width="4"/></symbol>
<symbol id="ic-calc" viewBox="0 0 100 100"><rect x="16" y="6" width="68" height="88" rx="10" class="f-card k-ink" stroke-width="3"/><rect x="24" y="14" width="52" height="22" rx="4" class="f-card2 k-ink" stroke-width="2"/><g class="f-card2 k-ink" stroke-width="2"><rect x="24" y="44" width="22" height="18" rx="4"/><rect x="54" y="44" width="22" height="18" rx="4"/><rect x="24" y="68" width="22" height="18" rx="4"/><rect x="54" y="68" width="22" height="18" rx="4"/></g></symbol>
</defs></svg>'''

S = []
R800 = f'''    <div class="r800">
      <div class="key">{use('ic-next','Next button','','0 0 120 100')}<b>Next</b><span>next step</span></div>
      <div class="key">{use('ic-back','Back button','','0 0 120 100')}<b>Back</b><span>one step back</span></div>
      <div class="key">{use('ic-blank','Blank button','','0 0 120 100')}<b>Blank</b><span>zoom part by part<br>twice fast: blank</span></div>
      <div class="key">{use('ic-start','Start button','','0 0 120 100')}<b>Start</b><span>full screen</span></div>
    </div>'''
# ---------- 1 cover
S.append(slide('s01','t-cover','Converting mass, moles and particles','Lesson 5.3','Reading §5.3',f'''    <div class="card dq reg"><p class="tag">Driving question</p><p>{DQ1} {DQ2}</p></div>
{R800}''',
 '<b>Safety.</b> Nothing dangerous in this lesson. Optional: weigh a paper clip on a kitchen scale (about 1 g), and show a calculator\'s EE key under the document camera; nothing in the deck depends on it. <b>Data and sources.</b> CIAAW abridged atomic masses as the readings print them (H 1.008, C 12.011, N 14.007, O 15.999, Na 22.990, Al 26.982, Cl 35.45, Fe 55.845, Cu 63.546, Au 196.97). BIPM SI Brochure, 9th edition: the mole and the Avogadro constant, exactly 6.02214076 × 10²³, rounded to 6.022 × 10²³. GIA: one metric carat is 200 mg; GIA Gems &amp; Gemology 2004: round brilliant proportions (table 57%, crown 15%, pavilion 43%, about 6.5 mm across for one carat). Ioffe Institute: diamond lattice constant 356.7 pm, density 3.515 g/cm³. U.S. Mint: nickel 5.000 g, 21.21 mm across, 1.95 mm thick. NIST CCCBDB geometries of water, carbon dioxide and methane; Cordero 2008 covalent radii; Shannon 1976 ionic radii. OpenStax Chemistry 2e, section 3.1. <b>Display rule.</b> Molar masses as the readings print them; answers to the significant figures of the data (0.200 g gives 1.00 × 10²² atoms). <b>Clicker.</b> Logitech R800: Next = PageDown, Back = PageUp (while zoomed: exit the zoom), Start/stop = F5 then Escape, Blank = period. Blank zooms one part of the slide per press, animation first; the press after the last part exits; two fast presses on an unzoomed slide blank the screen. Mouse: click an option to mark it right or wrong; click the slide number or the section label for the slide list. Laptop: N notes, O overview, T theme, Ctrl+P run-sheet. <b>Periods.</b> Period 1: grams to particles and back, one particle, the diamond, entering scientific notation. Period 2: the two entry errors, atoms of each element, checks before reporting, the routines.',
 [dict(note='Two periods. Read the driving question aloud; students copy it. Show the four clicker buttons once, so a zoom or a blank screen is on purpose.')]))
# ---------- 2 hook
S.append(slide('s02','t-hook','Count by the roll','Hook','Reading §5.3 opener (Lesson 5.1\'s nickels)','''    <div class="sim" id="s02-sim" data-sim="nickelChain" aria-label="The bank bag of nickels on a scale, a roll of nickels, and three stations: grams, rolls, nickels."></div>
    <div class="stack card band">
      <p class="line" id="s02-l0">Remember the bank's bag of nickels? They have a mass of 1,250.0&nbsp;g.</p>
      <p class="line" id="s02-l1" data-label="one roll">A roll of nickels holds 40 nickels. Its mass is 200.0&nbsp;g.</p>
      <p class="line" id="s02-l2" data-label="predict">Predict: how many rolls is the bag? How many nickels is that?</p>
      <p class="line" id="s02-l3" data-label="rolls">1,250.0&nbsp;g ÷ 200.0&nbsp;g per roll = 6.25 rolls. Grams cancel.</p>
      <p class="line" id="s02-l4" data-label="nickels">6.25 rolls × 40 nickels per roll = 250 nickels. Rolls cancel.</p>
      <p class="line" id="s02-l5" data-label="the middle stop">Same as 1,250.0&nbsp;g ÷ 5.000&nbsp;g = 250. The roll is the middle stop.</p>
      <p class="line" id="s02-l6" data-label="the thread">A mole works like a roll: a fixed count. Moles are the middle stop.</p>
    </div>''',
 'Narrative thread for 5.3: weigh it, stop at moles, then count. No new chemistry: the bag and the roll are Lesson 5.1\'s own data (the roll of 200.0 g holding 40 nickels was Lesson 5.1\'s first check). A roll is a counting unit like the dozen and the mole. For nickels a roll is 40 coins and 200.0 g; for carbon a mole is 6.022 × 10²³ atoms and 12.011 g. 200.0 g ÷ 40 = 5.000 g, so going straight through the mass of one nickel gives the same 250: a combined factor still passes through the roll (slide 7 makes the same point for atoms). The nickel returns beside the diamond on slide 10.',
 [dict(show='s02-l0',stage='s02-sim:bag',note='The bank\'s bag of nickels from Lesson 5.1 on its scale, zeroed with the empty bag: 1,250.0 g of nickels. Ask: how did the bank count them? (Divide by 5.000 g.)'),
  dict(hide='s02-l0',show='s02-l1',stage='s02-sim:roll',note='A roll of nickels: 40 nickels, 200.0 g. The paper is opened at one end so the coins show.'),
  dict(hide='s02-l1',show='s02-l2',stage='s02-sim:roll',note='Prediction: how many rolls, then how many nickels? Pairs write both numbers. Listen for "1,250.0 × 200.0" (multiplying the masses).'),
  dict(hide='s02-l2',show='s02-l3',stage='s02-sim:rolls',note='Grams to rolls: divide by 200.0 g per roll; the grams cancel (struck in red). 6.25 rolls is six rolls and a quarter: like moles, rolls can be fractions.'),
  dict(hide='s02-l3',show='s02-l4',stage='s02-sim:nickels',note='Rolls to nickels: multiply by 40 nickels per roll; the rolls cancel. 250 nickels.'),
  dict(hide='s02-l4',show='s02-l5',stage='s02-sim:middle',note='Check: 1,250.0 g ÷ 5.000 g = 250, the way the bank counted in Lesson 5.1. The roll sits in the middle, as the mole will.'),
  dict(hide='s02-l5',show='s02-l6',stage='s02-sim:middle',note='The thread line. Students write it at the top of the page: weigh it, stop at moles, then count.')]))
# ---------- 3 launch
S.append(slide('s03','t-launch','One carat','Launch','Reading §5.3 opener',f'''    <div class="trio" id="s03-trio">
      <div class="card pcard slot"><div data-b="s03-ring" data-label="a jeweler">{use('ic-ring','Icon: a diamond ring')}<p class="nm lbl">a jeweler</p><p class="cap">A jeweler weighs a diamond in carats.</p></div></div>
      <div class="card pcard slot"><div data-b="s03-bal" data-label="one carat">{use('ic-balance','Icon: a diamond on a balance')}<p class="nm lbl">one carat</p><p class="cap">One carat is exactly 0.200&nbsp;g.</p></div></div>
      <div class="card pcard slot"><div data-b="s03-c" data-label="carbon">{use('ic-carbon','Icon: carbon atoms')}<p class="nm lbl">carbon</p><p class="cap">A diamond is almost pure carbon.</p></div></div>
    </div>
    <div class="card dq reg" id="s03-dq" data-label="driving question"><p>{DQ2}</p></div>
    <div class="qrow" id="s03-st" data-label="write 60 s"><ol class="frames"><li>I think we can count the atoms by <span class="gap"></span>.</li></ol><div class="timer"></div></div>''',
 'The reading\'s opener: a jeweler weighs a diamond in carats; one carat is exactly 0.200 g (GIA); a diamond is almost pure carbon, so its mass tells how many carbon atoms it holds, once grams are converted to atoms. Lesson 5.1 linked moles and particles, Lesson 5.2 grams and moles; this lesson joins the two links into one calculation.',
 [dict(show='s03-ring',note='A jeweler weighs a diamond in carats. Ask: what does a carat measure? (Mass.)'),
  dict(show='s03-bal',note='One carat is exactly 0.200 g, by definition.'),
  dict(show='s03-c',note='A diamond is almost pure carbon. We treat it as pure carbon.'),
  dict(show='s03-dq',cls={'s03-trio':'small'},note='Read the driving question. Students copy it at the top of the notebook page.'),
  dict(show='s03-st',timer=60,note='Sixty seconds with the starter. Collect two answers; do not correct yet. Listen for "divide by 6.022 × 10²³" and "multiply by 12.011".')]))
# ---------- 4 predict now
def pq(p, n, q, opts, lab):
    o = ''.join(f'<li class="opt"><b>{l}</b><span>{t}</span></li>' for l, t in zip('ABC', opts))
    return f'      <div class="card check" id="{p}" data-label="{lab}" data-mode="pick"><p class="tag">Question {n}</p><p class="q">{q}</p><ol class="opts" data-lay="row">{o}</ol></div>'
S.append(slide('s04','t-routine pn','Predict now','Predict','Reading §5.3 Before you read',f'''    <div class="card prompt"><p>Hands up: one finger for A, two for B, three for C.</p></div>
    <div class="stack top">
{pq('s04-q1',1,'A one-carat diamond is 0.200&nbsp;g of carbon. About how many atoms is that?',['about '+sup('−26'),'about '+sup('22'),'about 6&nbsp;×&nbsp;'+sup('23')],'question 1')}
{pq('s04-q2',2,'Which keys enter '+NA+' on a calculator?',['6.022 × 10 EE 23','6.022 EE 23','6.022 × 23'],'question 2')}
{pq('s04-q3',3,'Think of 5.00&nbsp;g of water. How do its H atoms compare with its molecules?',['the same number','twice as many','half as many'],'question 3')}
    </div>''',
 'No answers on this slide. Students keep their letters; slide 23 returns all three answers.',
 [dict(show='s04-q1',note='Count hands for A, B, C and write the counts on the board. Do not react. A mouse click on an option only highlights it; there is no grading on this slide. Many choose A (dividing by Avogadro\'s number) or C (one mole).'),
  dict(hide='s04-q1',show='s04-q2',note='Count hands. A is the common calculator error: typing × 10 before EE.'),
  dict(hide='s04-q2',show='s04-q3',note='Count hands. "The same number" is the common idea: molecules counted as atoms. Keep the counts for slide 23.')]))
# ---------- 5 targets and words
W = [('ic-da','dimensional analysis','análisis dimensional','setting up factors so that units cancel'),
     ('ic-cf','conversion factor','factor de conversión','a ratio of two equal amounts in different units'),
     ('ic-mm','molar mass','masa molar','the mass of one mole, in g/mol'),
     ('ic-an','Avogadro\'s number','número de Avogadro',NA+' particles in one mole'),
     ('ic-sn','scientific notation','notación científica','a number from 1 to less than 10, times a power of ten'),
     ('ic-coef','coefficient','coeficiente','the 6.022 in '+NA),
     ('ic-exp','exponent','exponente','the 23 in '+NA),
     ('ic-sub','subscript','subíndice','the small number that counts atoms in a formula')]
def wcards(rng):
    return '\n'.join(f'        <div class="wcard" id="s05-w{k+1}">{use(W[k][0],"Icon: "+H.unescape(re.sub("<[^>]+>","",W[k][1])),"","0 0 160 120")}<p class="t">{W[k][1]} <span class="es">({W[k][2]})</span></p><p class="m">{W[k][3]}</p></div>' for k in rng)
S.append(slide('s05','t-words','Targets and words','Targets','Reading §5.3 Vocabulary',f'''    <div class="stack">
      <div class="card" id="s05-ican" data-label="targets"><p class="tag">I can</p><ul class="ican">
        <li><b>5.3.1</b>change grams into particles and back, through moles.</li>
        <li><b>5.3.2</b>type scientific notation on a calculator and spot two errors.</li>
        <li><b>5.3.3</b>count the atoms of each element in a sample, and check my answer.</li></ul></div>
      <div class="words w4" id="s05-wa" data-label="words 1 to 4">
{wcards(range(0,4))}
      </div>
      <div class="words w4" id="s05-wb" data-label="words 5 to 8">
{wcards(range(4,8))}
      </div>
    </div>
    <div class="legend" id="s05-leg" data-label="color code"><span><i class="i-g">g</i>grams (mass)</span><span><i class="i-mol">mol</i>moles (amount)</span><span><i class="i-n">#</i>particles (number)</span><span><i class="i-cat">+</i>cation</span><span><i class="i-an">−</i>anion</span><span><i class="i-atom">O</i>atom (CPK color = element)</span></div>''',
 'Unit 5 color code (plan section 3), the same in every Unit 5 deck: mass in grams amber, amount in moles teal, number of particles violet; a conversion factor is a gray bridge, the canceled unit struck in red and the remaining unit circled; ions keep Unit 4\'s red "+" and blue "−"; atoms keep CPK colors with the symbol on every sphere. Spanish cognates from the reading\'s glossary.',
 [dict(show='s05-ican',note='Read the three targets. Students copy 5.3.1 to 5.3.3; they rate themselves on slide 24.'),
  dict(hide='s05-ican',show='s05-wa',note='Choral reading: English term, then the Spanish cognate. Dimensional analysis: the units decide the setup. A conversion factor is a ratio of two equal amounts, so multiplying by it changes the unit, not the amount.'),
  dict(hide='s05-wa',show='s05-wb',note='Scientific notation: a coefficient from 1 to less than 10, times a power of ten. Point at 6.022 (coefficient) and 23 (exponent). Subscript: the small number in a formula.'),
  dict(show='s05-leg',note='Color code: grams amber, moles teal, particles violet; cation red with +, anion blue with −; atoms in CPK colors.')]))
# ---------- 6 from grams to particles
S.append(slide('s06','t-concept cw','From grams to particles','Grams and particles','Reading §5.3.1',f'''    <div class="sim" id="s06-sim" data-sim="convMap" aria-label="The conversion map: grams, moles and particles, with the diamond's two factors."></div>
    <div class="col acc">
{card('s06-c0','The map','Grams, moles, particles. Moles are the middle stop.','the map')}
{card('s06-c1','The diamond','A one-carat diamond: 0.200&nbsp;g, treated as pure carbon, 12.011&nbsp;g/mol.','the diamond')}
{card('s06-pred','Predict','To reach atoms, which factor comes first?','predict')}
{card('s06-c2','Factor 1','First divide by the molar mass. Grams cancel.','factor 1')}
{card('s06-c3','Moles','0.200&nbsp;g of carbon is 0.01665&nbsp;mol.','moles')}
{card('s06-c4','Factor 2','Then multiply by '+NA+' atoms per mole. Moles cancel.','factor 2')}
{card('s06-c5','Result',sci('1.00','22')+' C atoms: a huge count, a small number of moles.','result')}
{card('s06-rule','Rule','Grams to particles: divide by the molar mass. Then multiply by '+NA+'.','rule','rule reg')}
{check('s06','How many molecules are in 25.0&nbsp;g of ammonia, NH<sub>3</sub> (17.03&nbsp;g/mol)?',[sci('8.84','23')+' molecules',sci('2.56','26')+' molecules',sci('2.44','−24')+' molecules'],True,
  '25.0&nbsp;g ÷ 17.03&nbsp;g/mol = 1.468&nbsp;mol. 1.468&nbsp;mol × '+NA+' = '+sci('8.84','23')+' NH<sub>3</sub> molecules.','A',
  ['Divide by the molar mass, then multiply by 6.022 × 10²³.','That multiplies by the molar mass. Divide grams by g/mol.','That divides by Avogadro\'s number. A count must be large.'])}
    </div>''',
 'The reading\'s Watch (§5.3.1): 0.200 g C × 1 mol / 12.011 g × 6.022 × 10²³ atoms / 1 mol = 1.00 × 10²² C atoms. The model adds one factor at a time; "a unit on the top of one term and on the bottom of the next cancels." 1.00 × 10²² keeps three significant figures, like 0.200 g. The check is item u53-s2.',
 [dict(show='s06-c0',stage='s06-sim:map',focus='s06-sim',note='The map: grams on the left, moles in the middle, particles on the right. Going right: ÷ molar mass, then × 6.022 × 10²³ (labels above). Going left: the reverse (labels below).'),
  dict(show='s06-c1',stage='s06-sim:C/given',note='The diamond, treated as pure carbon: 0.200 g, and carbon\'s molar mass 12.011 g/mol on the first bridge.'),
  dict(hide=['s06-c0','s06-c1'],show='s06-pred',stage='s06-sim:C/given',note='Prediction: which factor first? Ask students to say which unit must cancel first (grams). Listen for "multiply by 6.022 × 10²³ first" (Avogadro\'s number counts a mole, not a gram).'),
  dict(hide='s06-pred',show='s06-c2',stage='s06-sim:C/f1',note='× 1 mol / 12.011 g: grams on the bottom, so grams cancel (struck in red); mol remains (circled). "Say which unit will cancel before each press."'),
  dict(show='s06-c3',stage='s06-sim:C/mol',note='0.200 ÷ 12.011 = 0.01665 mol: the middle stop.'),
  dict(hide='s06-c2',show='s06-c4',stage='s06-sim:C/f2',note='× 6.022 × 10²³ C atoms / 1 mol: mol on the bottom, so mol cancels; C atoms remain.'),
  dict(hide='s06-c3',show='s06-c5',stage='s06-sim:C/result',note='1.00 × 10²² C atoms: a huge count, but only 0.01665 mol. Read the check line together.'),
  dict(hide='s06-c4',show='s06-rule',note='Students copy the rule card (reading §5.3.1). Misconception: "Avogadro\'s number alone goes straight from grams to atoms."'),
  dict(hide=['s06-c5','s06-rule'],show='s06-check',stage='s06-sim:NH3/given',note='Hands up for A, B or C. The map shows 25.0 g of ammonia and 17.03 g/mol on the first bridge; no setup, no result.'),
  dict(show='s06-ans',cls={'s06-a':'right','s06-check':'done'},stage='s06-sim:NH3/result',note='A is right: 25.0 g ÷ 17.03 g/mol = 1.468 mol; × 6.022 × 10²³ = 8.84 × 10²³ NH₃ molecules. B (2.56 × 10²⁶): that multiplies by the molar mass; divide grams by g/mol. C (2.44 × 10⁻²⁴): that divides by Avogadro\'s number; a count in a visible sample must be large.')]))
# ---------- 7 let the units decide
opt7 = ['5.00&nbsp;g × '+fr('1&nbsp;mol','342.30&nbsp;g')+' × '+fr(NA+' molecules','1&nbsp;mol'),
        '5.00&nbsp;g × '+fr('342.30&nbsp;g','1&nbsp;mol')+' × '+fr(NA+' molecules','1&nbsp;mol'),
        '5.00&nbsp;g × '+fr('1&nbsp;mol','342.30&nbsp;g')+' × '+fr('1&nbsp;mol',NA+' molecules')]
S.append(slide('s07','t-concept cw c46','Let the units decide','Grams and particles','Reading §5.3.1',f'''    <div class="sim" id="s07-sim" data-sim="convMap" aria-label="The map with the diamond's right setup, then two wrong setups struck, then the combined factor."></div>
    <div class="col acc">
{card('s07-c0','The diamond','The diamond: 0.200&nbsp;g gives '+sci('1.00','22')+' C atoms.','the diamond')}
{card('s07-pred','Predict','What if we multiply by 12.011&nbsp;g/mol instead?','predict')}
{card('s07-c1','Times the molar mass','Grams do not cancel. '+sci('1.45','24')+' is about 144 times too many.','times the molar mass')}
{card('s07-c2','Avogadro\'s number alone',NA+' counts a mole, not a gram. The grams stay.','Avogadro\'s number alone')}
{card('s07-c3','Combined factor','Combined factor: '+sci('5.014','22')+' atoms per gram. It still goes through moles.','combined factor')}
{card('s07-term','New term','Setting up factors so that units cancel is called <b>dimensional analysis</b>.','dimensional analysis')}
{card('s07-rule','Rule','Put the unit you want to cancel on the bottom. Check the units left.','rule','rule reg')}
{check('s07','Which setup finds the number of molecules in 5.00&nbsp;g of sucrose?',opt7,True,
  'Grams cancel, then moles cancel: '+sci('8.80','21')+' molecules.','A',
  ['Grams cancel, then moles. Only molecules are left.','Grams sit on top of the first factor. They do not cancel.','The second factor is upside down. Moles do not cancel.'],' setups',' tight')}
    </div>''',
 'The reading: "If the units left at the end are the units the question asks for, the setup is right, even before you calculate." The blueprint\'s first two misconceptions: Avogadro\'s number alone goes straight from grams to atoms; grams to particles multiplies by the molar mass. "Before you read" statement 1 (you can turn grams into atoms with a single conversion factor): agree, once you build it. Items u53-r1, u53-r5. <b>Honors (notes only, never assessed).</b> The combined factor written as one number: 6.022 × 10²³ ÷ 12.011 g = 5.014 × 10²² carbon atoms per gram; 0.200 g × 5.014 × 10²² atoms/g = 1.00 × 10²² atoms. It is still the path through the mole, so the course writes the two steps separately.',
 [dict(show='s07-c0',stage='s07-sim:C/result',focus='s07-sim',note='The right setup from slide 6. Point at the struck units: grams, then moles.'),
  dict(show='s07-pred',stage='s07-sim:C/result',note='Prediction: what goes wrong if we multiply by 12.011 g/mol? Thumbs up or down for "nothing". Listen for "the answer just gets bigger".'),
  dict(hide=['s07-c0','s07-pred'],show='s07-c1',stage='s07-sim:C/wrongM',note='0.200 g × 12.011 g/mol: the two g are circled in red because they do not cancel (g × g). 1.45 × 10²⁴ is about 144 times the right 1.00 × 10²². The setup is struck.'),
  dict(show='s07-c2',stage='s07-sim:C/wrongNA',note='0.200 g × 6.022 × 10²³ atoms/mol: g and mol do not cancel. 1.20 × 10²³ would be the count in 0.200 mol, not in 0.200 g.'),
  dict(hide='s07-c1',show='s07-c3',stage='s07-sim:C/combined',note='6.022 × 10²³ ÷ 12.011 = 5.014 × 10²² C atoms per gram; 0.200 g × that = 1.00 × 10²². The moles station is ringed: the combined factor still goes through the mole. We write two steps so each unit is easy to check.'),
  dict(hide='s07-c2',show='s07-term',stage='s07-sim:C/combined',note='Read the term card; students add "dimensional analysis (análisis dimensional)" to the glossary.'),
  dict(hide='s07-c3',show='s07-rule',note='Students copy the rule card. Talk question (u53-s6): 10 g each of water, CO₂ and sucrose: which has the most molecules? Water: the smallest molar mass gives the most molecules per gram.'),
  dict(hide=['s07-term','s07-rule'],show='s07-check',stage='s07-sim:suc/given',note='Hands up for A, B or C. Students check the units of each setup before any arithmetic. The map shows 5.00 g of sucrose and 342.30 g/mol; no setup.'),
  dict(show='s07-ans',cls={'s07-a':'right','s07-check':'done'},stage='s07-sim:suc/result',note='A is right: grams cancel, then moles; 8.80 × 10²¹ molecules. B: grams sit on top of the first factor, so they do not cancel. C: the second factor is upside down, so moles do not cancel.')]))
# ---------- 8 from particles to grams
S.append(slide('s08','t-concept cw','From particles to grams','Grams and particles','Reading §5.3.1',f'''    <div class="sim" id="s08-sim" data-sim="convMap" aria-label="The map walked backward: a glass of water from molecules to grams."></div>
    <div class="col acc">
{card('s08-c0','A glass of water','A glass of water holds '+sci('2.41','24')+' water molecules.','a glass of water')}
{card('s08-pred','Predict','Going left to grams, which factor comes first?','predict')}
{card('s08-c1','Factor 1','First divide by '+NA+'. Molecules cancel.','factor 1')}
{card('s08-c2','Moles','That is 4.002&nbsp;mol of water.','moles')}
{card('s08-c3','Factor 2','Then multiply by 18.02&nbsp;g/mol. Moles cancel.','factor 2')}
{card('s08-c4','Result','72.1&nbsp;g of water. About 4 moles, so about 4 × 18&nbsp;g.','result')}
{card('s08-rule','Rule','Particles to grams: divide by '+NA+'. Then multiply by the molar mass.','rule','rule reg')}
{check('s08','A sample holds '+sci('3.01','23')+' aluminum atoms (26.982&nbsp;g/mol). What is its mass?',['13.5&nbsp;g','54.0&nbsp;g',sci('8.12','24')+'&nbsp;g'],False,
  sci('3.01','23')+' atoms is half a mole. Half of 26.982&nbsp;g is 13.5&nbsp;g.','A',
  ['Half a mole has half the molar mass: 13.5 g.','That divides by 0.500 mol. Half a mole has half the mass.','That multiplies atoms by g/mol. Change atoms to moles first.'])}
    </div>''',
 'The reading\'s Watch (§5.3.1, from particles to grams): 2.41 × 10²⁴ molecules × 1 mol / 6.022 × 10²³ molecules × 18.02 g / 1 mol = 72.1 g. Particles on the bottom of the first factor, moles on the bottom of the second. The gold ring (Finish it) is a you-do on slide 18. Item u53-r13.',
 [dict(show='s08-c0',stage='s08-sim:H2Ob/given',focus='s08-sim',note='A glass of water: 2.41 × 10²⁴ molecules, on the particles station. The backward route is lit (labels below the stations).'),
  dict(show='s08-pred',stage='s08-sim:H2Ob/given',note='Prediction: going left, which factor first? Listen for "× 6.022 × 10²³" (multiplying by Avogadro\'s number going left gives about 2.65 × 10⁴⁹ g in item u53-r4).'),
  dict(hide=['s08-c0','s08-pred'],show='s08-c1',stage='s08-sim:H2Ob/f1',note='× 1 mol / 6.022 × 10²³ molecules: molecules on the bottom, so they cancel; mol remains.'),
  dict(show='s08-c2',stage='s08-sim:H2Ob/mol',note='2.41 × 10²⁴ ÷ 6.022 × 10²³ = 4.002 mol of water.'),
  dict(hide='s08-c1',show='s08-c3',stage='s08-sim:H2Ob/f2',note='× 18.02 g / 1 mol: mol cancels, grams remain.'),
  dict(hide='s08-c2',show='s08-c4',stage='s08-sim:H2Ob/result',note='72.1 g of water. Check: about 4 moles, so about 4 × 18 g = 72 g.'),
  dict(hide='s08-c3',show='s08-rule',note='Students copy the rule card (reading §5.3.1).'),
  dict(hide=['s08-c4','s08-rule'],show='s08-check',stage='s08-sim:Al/given',note='Hands up for A, B or C. The map shows 3.01 × 10²³ Al atoms and 26.982 g/mol on the bridge; no result.'),
  dict(show='s08-ans',cls={'s08-a':'right','s08-check':'done'},stage='s08-sim:Al/result',note='A is right: 3.01 × 10²³ atoms is 0.500 mol; half of 26.982 g is 13.5 g. B (54.0 g): that divides 26.982 by 0.500 mol; half a mole has half the mass. C (8.12 × 10²⁴ g): that multiplies atoms by g/mol; change atoms to moles first.')]))
# ---------- 9 the mass of one particle
S.append(slide('s09','t-concept cw','The mass of one particle','One particle','Reading §5.3.1',f'''    <div class="sim" id="s09-sim" data-sim="convMap" aria-label="One mole of water, then one water molecule and its mass in grams, then an average copper atom."></div>
    <div class="col acc">
{card('s09-c0','One mole of water','One mole of water: 18.02&nbsp;g and '+NA+' molecules.','one mole of water')}
{card('s09-pred','Predict','One water molecule: more or less than 1&nbsp;g?','predict')}
{card('s09-c1','One molecule','18.02&nbsp;g ÷ '+NA+' = '+sci('2.99','−23')+'&nbsp;g per molecule.','one molecule')}
{card('s09-c2','In grams','That is the 18.02&nbsp;u of Lesson 5.2, written in grams.','in grams')}
{card('s09-c3','Copper','Copper: 63.546&nbsp;g ÷ '+NA+' = '+sci('1.055','−22')+'&nbsp;g. That is an average atom.','copper')}
{card('s09-rule','Rule','Mass of one particle: divide the molar mass by '+NA+'.','rule','rule reg')}
{check('s09','What is the mass of one water molecule?',[sci('2.99','−23')+'&nbsp;g','18.02&nbsp;g',sci('1.09','25')+'&nbsp;g'],False,
  '18.02&nbsp;g/mol ÷ '+NA+' molecules/mol = '+sci('2.99','−23')+'&nbsp;g.','A',
  ['A tiny mass, with a negative exponent.','18.02 g is one mole of molecules, not one molecule.','That multiplies by Avogadro\'s number. One molecule is far below 1 g.'])}
    </div>''',
 'The reading (§5.3.1): the mass of a single particle, 18.02 g ÷ 6.022 × 10²³ = 2.99 × 10⁻²³ g per water molecule, "the 18.02 u of Lesson 5.2, written in grams". A negative exponent means smaller than 1; slide 11 shows how to type it. Item u53-r12. <b>Honors (notes only, never assessed).</b> No real copper atom has the mass 63.546 u: each is copper-63 or copper-65, a little lighter or heavier, and 1.055 × 10⁻²² g is the mass of an average copper atom (the reading\'s On your own).',
 [dict(show='s09-c0',stage='s09-sim:one/ask',focus='s09-sim',note='One mole of water: 18.02 g, 1 mol, 6.022 × 10²³ molecules. One molecule beside it, its mass unknown.'),
  dict(show='s09-pred',stage='s09-sim:one/ask',note='Prediction: one molecule, more or less than 1 g? Hands up. Misconception: "18.02 g is the mass of one molecule" (u53-r12).'),
  dict(hide=['s09-c0','s09-pred'],show='s09-c1',stage='s09-sim:one/H2O',note='Divide the molar mass by Avogadro\'s number: 2.99 × 10⁻²³ g per molecule.'),
  dict(show='s09-c2',stage='s09-sim:one/H2O',note='The chip "= 18.02 u": the mass of one molecule in atomic mass units (Lesson 5.2) is the same mass written in grams.'),
  dict(hide='s09-c1',show='s09-c3',stage='s09-sim:one/Cu',note='Copper the same way: 63.546 g ÷ 6.022 × 10²³ = 1.055 × 10⁻²² g, the mass of an average copper atom.'),
  dict(hide='s09-c2',show='s09-rule',note='Students copy the rule card.'),
  dict(hide=['s09-c3','s09-rule'],show='s09-check',stage='s09-sim:one/ask',note='Hands up for A, B or C. The map returns to one mole of water and one molecule with "? g".'),
  dict(show='s09-ans',cls={'s09-a':'right','s09-check':'done'},stage='s09-sim:one/H2O',note='A is right: 18.02 g/mol ÷ 6.022 × 10²³ molecules/mol = 2.99 × 10⁻²³ g. B (18.02 g): that is one mole of molecules, not one molecule. C (1.09 × 10²⁵ g): that multiplies by Avogadro\'s number; one molecule is far below 1 g.')]))
# ---------- 10 the one-carat diamond (wide; the check in the band)
S.append(slide('s10','t-concept wide','The one-carat diamond','The diamond','Reading §5.3.1',f'''    <div class="sim" id="s10-sim" data-sim="diamondStone" data-band="236" aria-label="A one-carat diamond, a nickel and a ruler to one scale; the count; the crystal of carbon atoms; one atom and its four bonds; one cell."></div>
    <div class="ptrow tall blk" id="s10-row" data-label="the diamond"><div class="stack">
      <p class="caprow" id="s10-p0">A one-carat diamond, a nickel and a ruler, drawn to one scale.</p>
      <p class="caprow" id="s10-p1" data-label="the count">0.200&nbsp;g is 0.01665&nbsp;mol: {sci('1.00','22')} carbon atoms.</p>
      <p class="caprow" id="s10-p2" data-label="predict">Predict: how are the atoms arranged inside the stone?</p>
      <p class="caprow" id="s10-p3" data-label="the crystal">Inside, carbon atoms repeat in a 3D pattern: a crystal.</p>
      <p class="caprow" id="s10-p4" data-label="four bonds">Every atom is held in place from four directions. That is why diamond is so hard.</p>
      <p class="caprow" id="s10-p5" data-label="the cell">The smallest repeating block, the cell, is a cube 356.7&nbsp;pm on each edge.</p>
      <p class="caprow" id="s10-p6" data-label="8 atoms per cell">Corner and face atoms are shared: 8 atoms per cell.</p>
      <p class="caprow" id="s10-p7" data-label="cells across">The stone is about 18 million cells across.</p>
      <div class="card rule reg" id="s10-rule" data-label="rule"><p class="tag">Rule</p><p>A one-carat diamond holds {sci('1.00','22')} carbon atoms. Weighing it is enough to count them.</p></div>
      <div class="checkrow" id="s10-check" data-label="check">
        <p class="q" id="s10-q"><span class="tag">Check:</span> A two-carat diamond is 0.400&nbsp;g of carbon. About how many atoms does it hold?</p>
        <ol class="opts" data-lay="row">{optli('s10',['about 2&nbsp;×&nbsp;'+sup('22')+' atoms','about 1&nbsp;×&nbsp;'+sup('22')+' atoms','about 2.9&nbsp;×&nbsp;'+sup('24')+' atoms'],'A',['Double the mass, double the atoms: about 2 × 10²².','That is one carat. Two carats hold twice as many.','That multiplies by 12.011. Divide by the molar mass.'])}</ol>
        <div class="af"><p class="ans" id="s10-ans" data-label="answer">Twice the mass, so twice the moles and twice the atoms.</p><p class="fb" aria-live="polite"></p></div>
      </div>
    </div></div>''',
 'The reading (§5.3.1, the one-carat diamond): about 6.5 mm across, "smaller than a pencil eraser"; 0.200 g is 0.01665 mol and 1.00 × 10²² carbon atoms, "ten thousand billion billion atoms in a stone small enough to lose in a carpet". Inside, every carbon atom is bonded to four others; the cell is a cube 356.7 pm on each edge holding the equivalent of 8 atoms; the stone is about 18 million cells across (6.5 mm ÷ 356.7 pm = 1.82 × 10⁷). The stone, the nickel and the ruler are drawn to one scale; the nickel is Lesson 5.1\'s, from the hook of slide 2. The crystal is the pattern of Lesson 5.1\'s silicon sphere (diamond and silicon share it). The two-carat answer is "about", because 2.0055 × 10²² rounds to 2.01 × 10²². <b>Honors (notes only, never assessed): count the atoms a second way.</b> Volume 0.200 g ÷ 3.515 g/cm³ = 0.05690 cm³; one cell (356.7 × 10⁻¹⁰ cm)³ = 4.539 × 10⁻²³ cm³; 1.254 × 10²¹ cells; × 8 = 1.00 × 10²² atoms, the way Avogadro\'s number was measured before 2019 (Lesson 5.1).',
 [dict(show=['s10-row','s10-p0'],stage='s10-sim:scale',focus='s10-sim',note='The stone in side and top view, a nickel (21.21 mm, 1.95 mm thick) and a 20 mm ruler, all drawn to one scale. The stone is about 6.5 mm across, smaller than a pencil eraser.'),
  dict(hide='s10-p0',show='s10-p1',stage='s10-sim:count',note='Treated as pure carbon: 0.200 g → 0.01665 mol → 1.00 × 10²² C atoms (slide 6). "Ten thousand billion billion atoms in a stone small enough to lose in a carpet."'),
  dict(hide='s10-p1',show='s10-p2',stage='s10-sim:count',note='Prediction: how are the atoms arranged? Collect ideas: in a pile, in rows, in a pattern.'),
  dict(hide='s10-p2',show='s10-p3',stage='s10-sim:crystal',note='A crystal: the same pattern repeats in three dimensions. The model turns slowly.'),
  dict(hide='s10-p3',show='s10-p4',stage='s10-sim:four',note='One atom and its four neighbors (thin rings): four bonds. Every atom is held in place from four directions; that is why diamond is so hard.'),
  dict(hide='s10-p4',show='s10-p5',stage='s10-sim:cell',note='One cell: a cube 356.7 pm on each edge. The 18 atoms drawn are those that touch the cell.'),
  dict(hide='s10-p5',show='s10-p6',stage='s10-sim:cell',note='Corner and face atoms are shared with the next cells: 8 corners × 1/8 + 6 faces × 1/2 + 4 inside = 8 atoms per cell.'),
  dict(hide='s10-p6',show='s10-p7',stage='s10-sim:across',note='The stone, about 6.5 mm across, is about 18 million cells across.'),
  dict(hide='s10-p7',show='s10-rule',stage='s10-sim:across',note='Students copy the rule card. Weighing is enough to count the atoms.'),
  dict(hide='s10-rule',show='s10-check',stage='s10-sim:count',note='Hands up for A, B or C. The one carat\'s count returns: 0.200 g, 0.01665 mol, 1.00 × 10²² atoms.'),
  dict(show='s10-ans',cls={'s10-a':'right','s10-check':'done'},note='A is right: twice the mass, so twice the moles and twice the atoms, about 2 × 10²². B (about 1 × 10²²): that is one carat; two carats hold twice as many. C (about 2.9 × 10²⁴): that multiplies by 12.011; divide by the molar mass.')]))
# ---------- 11 scientific notation on a calculator
S.append(slide('s11','t-concept cw','Scientific notation on a calculator','Calculator','Reading §5.3.2',f'''    <div class="sim" id="s11-sim" data-sim="calcKeys" aria-label="Scientific notation, then a calculator: the EE key, the (−) key and the diamond keyed in."></div>
    <div class="col acc">
{card('s11-c0','Two parts','In '+NA+', 6.022 is the coefficient. 23 is the exponent.','two parts')}
{card('s11-c1','A small number',sci('2.99','−23')+' is less than 1: 22 zeros after the point.','a small number')}
{card('s11-pred','Predict','How do you type '+NA+' on a calculator?','predict')}
{card('s11-c2','The EE key','The EE (or EXP) key means × 10 to the power.','the EE key')}
{card('s11-c3','Type it','Press 6.022, EE, 23. The screen shows 6.022E23.','type it')}
{card('s11-c4','A negative exponent','For '+sup('−23')+', press (−) after EE, not the minus key.','a negative exponent')}
{card('s11-c5','The diamond','Key in the diamond. Write '+sci('1.00','22')+' C atoms, to three significant figures.','the diamond')}
{card('s11-rule','Rule','Enter '+NA+' as 6.022 EE 23. EE already means × 10.','rule','rule reg')}
{check('s11','A calculator screen shows 1.505E24. What number is that?',[sci('1.505','24'),'1.505 to the power 24','1.505 × 24'],False,
  'E24 means × '+sup('24')+': the number is '+sci('1.505','24')+'.','A',
  ['E stands for × 10 to the power.','E is not a power of 1.505. It means × 10 to the power.','E stands for × 10 to the power, not × 24.'])}
    </div>''',
 'The reading (§5.3.2): the EE or EXP key means "× 10 to the power"; to enter 6.022 × 10²³ press 6.022, EE, 23; the screen usually shows 6.022E23; for a negative exponent use the negative-sign key, (−), after EE, not the minus key. Students with a calculator follow along. The screen\'s 1.002747481E22 rounds to three significant figures, like 0.200 g. The ^ key appears only on slide 14. Items u53-r6, u53-r8.',
 [dict(show='s11-c0',stage='s11-sim:notation',focus='s11-sim',note='Scientific notation: a coefficient from 1 to less than 10 (6.022), times a power of ten; the small raised number is the exponent (23).'),
  dict(show='s11-c1',stage='s11-sim:small',note='A negative exponent gives a number smaller than 1: 2.99 × 10⁻²³ g has 22 zeros after the decimal point. The number is written out in full on the screen.'),
  dict(hide=['s11-c0','s11-c1'],show='s11-pred',stage='s11-sim:small',note='Prediction: which keys enter 6.022 × 10²³? Students write a key sequence. Listen for "6.022 × 10 EE 23" (slide 14 shows why that is ten times too large).'),
  dict(hide='s11-pred',show='s11-c2',stage='s11-sim:key',note='EE (on some calculators EXP) means × 10 to the power. Misconception: "EE means to the power of".'),
  dict(show='s11-c3',stage='s11-sim:type',note='6.022, EE, 23: the screen shows 6.022E23 (E for "× 10 to the power").'),
  dict(hide='s11-c2',show='s11-c4',stage='s11-sim:neg',note='For a negative exponent: 2.99, EE, (−), 23 gives 2.99E-23. The (−) key, not the minus key.'),
  dict(hide='s11-c3',show='s11-c5',stage='s11-sim:diamond',note='The diamond: 0.200 ÷ 12.011 × 6.022 EE 23 = gives 1.002747481E22; write 1.00 × 10²² C atoms, three significant figures like 0.200 g.'),
  dict(hide='s11-c4',show='s11-rule',note='Students copy the rule card.'),
  dict(hide=['s11-c5','s11-rule'],show='s11-check',stage='s11-sim:read',note='Hands up for A, B or C. The screen alone: 1.505E24.'),
  dict(show='s11-ans',cls={'s11-a':'right','s11-check':'done'},note='A is right: E24 means × 10²⁴, so the number is 1.505 × 10²⁴. B (1.505 to the power 24): E is not a power of 1.505; it means × 10 to the power. C (1.505 × 24): E stands for × 10 to the power, not × 24.')]))
# ---------- 12 one picture
def colh(n, ic, name, label):
    return f'      <div class="colh slot"><div class="colin" data-b="s12-c{n}" data-label="{name}">{use(ic,label)}<p>{name}</p></div></div>'
rows = [('Do this',['÷ molar mass, then × '+NA,'÷ '+NA+', then × molar mass','molar mass ÷ '+NA],'s12-r1','do this',''),
        ('Example',['0.200&nbsp;g of diamond → '+sci('1.00','22')+' C atoms',sci('2.41','24')+' molecules → 72.1&nbsp;g of water','one water molecule: '+sci('2.99','−23')+'&nbsp;g'],'s12-r2','example',''),
        ('Keys',['0.200 ÷ 12.011 × 6.022 EE 23 =','2.41 EE 24 ÷ 6.022 EE 23 × 18.02 =','18.02 ÷ 6.022 EE 23 ='],'s12-r3','keys',' keys')]
rh = ''
for name, cells, b, lab, kc in rows:
    rh += f'      <p class="rh">{name}</p>\n' + ''.join(f'      <p class="cell slot lbl{kc}"><span data-b="{b}"{" data-label=%s" % js(lab) if i==0 else ""}>{c}</span></p>\n' for i, c in enumerate(cells))
S.append(slide('s12','t-summary s3','One picture: grams, moles, particles','Summary','Reading §5.3.1 and §5.3.2',f'''    <div class="g3">
      <span></span>
{colh(1,'ic-balance','Grams → particles','Icon: a balance')}
{colh(2,'ic-dots','Particles → grams','Icon: a cloud of particles')}
{colh(3,'ic-molecule','One particle','Icon: one molecule')}
{rh}    </div>
    <div class="acc s3b">
      <p class="line" id="s12-thread" data-label="the thread">Weigh it. Stop at moles. Then count.</p>
      <div class="qrow" id="s12-w" data-label="write 90 s"><div><ol class="frames"><li>To count atoms from grams, <span class="gap"></span>.</li><li>Moles are the middle stop because <span class="gap"></span>.</li></ol><p class="bank"><b>Word bank:</b> <span>molar mass</span> <span>6.022&nbsp;×&nbsp;10<sup>23</sup></span> <span>divide</span> <span>multiply</span> <span>cancel</span></p></div><div class="timer"></div></div>
    </div>''',
 'One picture closes period 1. Students copy the three columns as one diagram. The keys row evaluates left to right to the printed values: 1.002747481E22, 72.11590834; 2.99E-23. Period 1 ends here: collect three notebooks as a quick check before period 2.',
 [dict(note='The empty table. Ask: what three conversions did we do today?'),
  dict(show='s12-c1',note='Grams to particles: the diamond.'),
  dict(show='s12-c2',note='Particles to grams: the glass of water.'),
  dict(show='s12-c3',note='One particle: one water molecule.'),
  dict(show='s12-r1',note='Do this: two factors meet at the mole; for one particle, divide the molar mass by Avogadro\'s number.'),
  dict(show='s12-r2',note='The three examples of the day, each result naming its particle or substance.'),
  dict(show='s12-r3',note='The keys, entered with EE. Students with a calculator check one column.'),
  dict(show='s12-thread',note='The thread line, said together: weigh it, stop at moles, then count.'),
  dict(hide='s12-thread',show='s12-w',cls={'s12':'wr'},timer=90,note='Ninety seconds of writing with the frames and the word bank. End of period 1.')]))
# ---------- 13 warm-up
S.append(slide('s13','t-turn two','Warm-up','Warm-up, period 2','Reading §5.3.1, §5.3.2',f'''    <div class="qrow">
      <div class="card"><p>Answer in your notebook.</p></div>
      <div class="timer"></div>
    </div>
    <table class="tbl fill wu" id="s13-tbl">
      <thead><tr><th>Question</th><th>Answer</th></tr></thead>
      <tbody>
        <tr><td>A calculator screen shows <span class="nw">2.99E-23</span>.<br>What number is that?</td><td class="slot"><span data-b="s13-a1" data-label="answer 1">{sci('2.99','−23')}: less than 1.<br>One water molecule's mass in grams.</span></td></tr>
        <tr><td>How many molecules are in<br>5.00&nbsp;g of water (18.02&nbsp;g/mol)?</td><td class="slot"><span data-b="s13-a2" data-label="answer 2">0.2775&nbsp;mol × {NA}<br>= {sci('1.67','23')} molecules.</span></td></tr>
        <tr><td>What is the mass of {sci('1.00','24')}<br>CO<sub>2</sub> molecules (44.01&nbsp;g/mol)?</td><td class="slot"><span data-b="s13-a3" data-label="answer 3">1.661&nbsp;mol × 44.01&nbsp;g/mol<br>= 73.1&nbsp;g of CO<sub>2</sub>.</span></td></tr>
      </tbody>
    </table>''',
 'Period 2 starts here. The screen question retrieves slide 11 without answering Predict now question 2 before its revisit on slide 23. Items u53-r3 and u53-r4; their wrong answers: 5.43 × 10²⁵ and 4.61 × 10⁻²⁵ molecules (multiplying by the molar mass; dividing by Avogadro\'s number), 26.5 g and 2.65 × 10⁴⁹ g. Slide 16 starts from the water answer.',
 [dict(note='Students read the questions while you take attendance.'),
  dict(timer=90,label='timer 90 s',note='Ninety seconds. Students answer in the notebook.'),
  dict(show='s13-a1',note='2.99E-23 means 2.99 × 10⁻²³: less than 1. It is the mass of one water molecule in grams (slide 9).'),
  dict(show='s13-a2',note='5.00 g ÷ 18.02 g/mol = 0.2775 mol; × 6.022 × 10²³ = 1.67 × 10²³ molecules. Wrong answers to listen for: 5.43 × 10²⁵ (× the molar mass) and 4.61 × 10⁻²⁵ (÷ Avogadro\'s number).'),
  dict(show='s13-a3',note='1.00 × 10²⁴ ÷ 6.022 × 10²³ = 1.661 mol; × 44.01 g/mol = 73.1 g of CO₂. Wrong answers: 26.5 g (44.01 ÷ 1.661) and 2.65 × 10⁴⁹ g (× Avogadro\'s number).')]))
# ---------- 14 two entry errors
S.append(slide('s14','t-concept cw','Two entry errors','Calculator','Reading §5.3.2',f'''    <div class="sim" id="s14-sim" data-sim="calcKeys" aria-label="The calculator: the right entry, the × 10 EE error, the parentheses error and its fix."></div>
    <div class="col acc">
{card('s14-c0','Right','Right: 6.022 EE 23 shows 6.022E23.','right')}
{card('s14-pred','Predict','A student types 6.022 × 10 EE 23. What will the screen show?','predict')}
{card('s14-c1','Error 1','6.022E24: ten times too large. EE already means × 10.','error 1')}
{card('s14-c2','Error 2','1.505 EE 24 ÷ 6.022 × 10 ^ 23 gives 2.499E46. Left to right, it divides by 6.022, then multiplies by '+sup('23')+'.','error 2')}
{card('s14-c3','The fix','Use EE, or put parentheses around (6.022 × 10 ^ 23). Now: 2.499&nbsp;mol of molecules.','the fix')}
{card('s14-rule','Rule','Never type × 10 before EE. Never divide by 6.022 × 10 ^ 23 without parentheses.','rule','rule reg')}
{check('s14','A student types 6.022 × 10 EE 23. Why is it ten times too large?',['EE already means × 10, so the extra × 10 multiplies by ten again','the calculator rounds large numbers up','EE means "to the power of"'],True,
  'Type 6.022 EE 23.','A',
  ['The extra × 10 is the error. Type 6.022 EE 23.','The calculator did exactly what was typed.','EE means × 10 to the power, not to the power.'])}
    </div>''',
 'The reading\'s box "Two common entry errors" (§5.3.2): typing × 10 before EE (6.022 × 10 EE 23 is 6.022 × 10 × 10²³, ten times too large; "EE already includes the × 10"), and dividing without parentheses (a calculator works × and ÷ from left to right, so 1.505 EE 24 ÷ 6.022 × 10 ^ 23 divides by 6.022 only, then multiplies by 10²³). Both put the power of ten in the wrong place: objective 5.3.2\'s "mistyping the power of ten". The blueprint misconception: "the calculator is wrong when it gives a strange answer"; it does exactly what was typed. Try both errors on purpose (the reading\'s trainer). Items u53-r6, u53-s3.',
 [dict(show='s14-c0',stage='s14-sim:type',focus='s14-sim',note='The right entry from slide 11: 6.022 EE 23 shows 6.022E23.'),
  dict(show='s14-pred',stage='s14-sim:type',note='Prediction: what will 6.022 × 10 EE 23 show? Students write the screen. Listen for "the same thing".'),
  dict(hide=['s14-c0','s14-pred'],show='s14-c1',stage='s14-sim:tenEE',note='6.022E24: ten times too large. The × and 10 keys are struck: EE already means × 10.'),
  dict(show='s14-c2',stage='s14-sim:paren',note='The task: 1.505 × 10²⁴ molecules, how many moles? Typed with ^ and no parentheses, the screen shows 2.499169711E46: left to right, ÷ 6.022, then × 10²³. Misconception: "the calculator is broken".'),
  dict(hide='s14-c1',show='s14-c3',stage='s14-sim:fix',note='Two right ways: EE, or parentheses around (6.022 × 10 ^ 23). Both show 2.499169711: 2.499 mol of molecules.'),
  dict(hide='s14-c2',show='s14-rule',note='Students copy the rule card.'),
  dict(hide=['s14-c3','s14-rule'],show='s14-check',stage='s14-sim:ask10',note='Hands up for A, B or C. The calculator shows the student\'s keys and 6.022E24, ten times too large, with no reason.'),
  dict(show='s14-ans',cls={'s14-a':'right','s14-check':'done'},stage='s14-sim:tenEE',note='A is right: EE already means × 10, so the extra × 10 multiplies by ten again; type 6.022 EE 23. B (the calculator rounds large numbers up): the calculator did exactly what was typed. C (EE means "to the power of"): EE means × 10 to the power, not to the power.')]))
# ---------- 15 divide or multiply
S.append(slide('s15','t-concept','Divide or multiply?','Checking answers','§5.3.2',f'''    <div class="sim" id="s15-sim" data-sim="sizeLine" aria-label="A line of powers of ten from 10 to the minus 30 to 10 to the 50, with the diamond's count done right and divided the wrong way."></div>
    <div class="col acc">
{card('s15-c0','Powers of ten','A line of powers of ten. Left of 1 means less than one.','powers of ten')}
{card('s15-c1','Done right','The diamond, done right: '+sci('1.00','22')+' C atoms.','done right')}
{card('s15-pred','Predict','Divide by '+NA+' instead. Where does the answer land?','predict')}
{card('s15-c2','Divided',sci('2.77','−26')+' atoms: less than one atom. Impossible for a visible stone.','divided')}
{card('s15-rule','Rule','Moles to particles: multiply by '+NA+'. A count below 1 means a division went the wrong way.','rule','rule reg')}
{check('s15','A student finds '+sci('1.66','−24')+' atoms in 12.0&nbsp;g of carbon. What went wrong?',['divided by '+NA+' instead of multiplying','should have multiplied by 12.011','nothing: atoms are tiny, so the count is small'],True,
  '12.0&nbsp;g is about one mole: '+sci('6.02','23')+' atoms.','A',
  ['A count below 1 means a division went the wrong way.','Dividing by 12.011 g/mol was right. The second step was wrong.','Each atom is tiny, so the count is enormous.'],'',' c36')}
    </div>''',
 'Objective 5.3.2\'s other error: dividing where you should multiply. The size of the answer catches it at once (§5.3.2): dividing by Avogadro\'s number gives a count far smaller than 1, such as 2.77 × 10⁻²⁶ atoms, "which cannot be right for a sample you can see". Slide 17 adds the other three checks. Item u53-r7.',
 [dict(show='s15-c0',stage='s15-sim:line',focus='s15-sim',note='A number line in powers of ten: each tick is ten times the one before. The marks: 1, and one mole, 6.022 × 10²³. Left of 1 means less than one.'),
  dict(show='s15-c1',stage='s15-sim:right',note='The diamond done right: 1.00 × 10²² C atoms, a little left of one mole (0.01665 mol).'),
  dict(hide=['s15-c0','s15-c1'],show='s15-pred',stage='s15-sim:right',note='Prediction: point at the line. Where does 0.01665 mol ÷ 6.022 × 10²³ land?'),
  dict(hide='s15-pred',show='s15-c2',stage='s15-sim:divided',note='2.77 × 10⁻²⁶ atoms: far left of 1, less than one atom. Impossible for a stone you can see.'),
  dict(hide='s15-c2',show='s15-rule',note='Students copy the rule card. Misconception: "atoms are tiny, so the number is small".'),
  dict(hide='s15-rule',show='s15-check',stage='s15-sim:ask12',note='Hands up for A, B or C. The line shows the student\'s answer, not judged.'),
  dict(show='s15-ans',cls={'s15-a':'right','s15-check':'done'},stage='s15-sim:ask12/x',note='A is right: a count below 1 means a division went the wrong way; 12.0 g is about one mole, about 6.02 × 10²³ atoms. B (should have multiplied by 12.011): dividing by 12.011 g/mol was right; the second step was wrong. C (nothing): each atom is tiny, so the count is enormous.')]))
# ---------- 16 atoms in a sample of a compound
S.append(slide('s16','t-concept cw','Atoms in a sample of a compound','Atoms in compounds','Reading §5.3.3',f'''    <div class="leftcol"><div class="sim" id="s16-sim" data-sim="atomCount" aria-label="Water, methane, sodium chloride and glucose: molecules or formula units, then the subscript, then the atoms or ions."></div><p class="simcap blk" id="s16-cap" data-zoom="caption">{CAP}</p></div>
    <div class="col acc">
{card('s16-c0','Water','5.00&nbsp;g of water. Each molecule has 2 H atoms and 1 O atom.','water')}
{card('s16-pred','Predict','More H atoms or more water molecules?','predict')}
{card('s16-c1','Molecules','First grams to molecules: '+sci('1.671','23')+' water molecules.','molecules')}
{card('s16-c2','H atoms','× 2 H atoms per molecule = '+sci('3.342','23')+' H atoms.','H atoms')}
{card('s16-c3','All atoms','× 3 atoms per molecule = '+sci('5.013','23')+' atoms in all.','all atoms')}
{card('s16-c4','Methane','10.0&nbsp;g of methane is '+sci('3.754','23')+' molecules. × 4 = '+sci('1.50','24')+' H atoms.','methane')}
{card('s16-c5','Sodium chloride','Sodium chloride has no molecules. 1.00&nbsp;g holds '+sci('1.03','22')+' formula units.','sodium chloride')}
{card('s16-c6','Ions','Each formula unit is one Na<sup>+</sup> and one Cl<sup>−</sup>: '+sci('2.06','22')+' ions.','ions')}
{card('s16-rule','Rule','To count one element\'s atoms, multiply by its subscript. Always name the particle.','rule','rule reg')}
{check('s16','How many carbon atoms are in 0.100&nbsp;mol of glucose, C<sub>6</sub>H<sub>12</sub>O<sub>6</sub>?',[sci('3.61','23')+' C atoms',sci('6.02','22')+' C atoms',sci('1.45','24')+' C atoms'],True,
  '0.100&nbsp;mol × 6 = 0.600&nbsp;mol of C atoms: '+sci('3.61','23')+'.','A',
  ['Six C atoms per molecule: 0.600 mol of C atoms.','That counts glucose molecules. Each one has six C atoms.','That counts all 24 atoms. Count only the six C atoms.'])}
    </div>''',
 'The reading (§5.3.3): the calculation first gives molecules or formula units; to count atoms of one element, multiply by that element\'s subscript; to count all the atoms, multiply by the total atoms in one particle. "Name the particle every time": sodium chloride has no molecules; never say "a molecule of NaCl" (u53-s8). "Before you read" statement 4 (5.00 g of water holds the same number of H atoms as molecules): disagree, twice as many. The blueprint misconception "the number of molecules is the number of atoms" (slide 18\'s CO₂ shows it again). Items u53-r9, u53-r10, u53-s5. Methane from NIST CCCBDB (C–H 108.7 pm, 109.5°), Cordero radii; the ion pair with Shannon radii.',
 [dict(show=['s16-c0','s16-cap'],stage='s16-sim:H2O/formula',focus='s16-sim',note='5.00 g of water (the warm-up\'s question). The formula H₂O: the subscript 2 is ringed, two H atoms per molecule. Read the caption: atom colors show the element, not the charge.'),
  dict(show='s16-pred',stage='s16-sim:H2O/formula',note='Prediction: more H atoms or more water molecules? Hands up. Misconception: "the number of molecules is the number of atoms".'),
  dict(hide=['s16-c0','s16-pred'],show='s16-c1',stage='s16-sim:H2O/molecules',note='Grams to molecules first: 5.00 g ÷ 18.02 g/mol × 6.022 × 10²³ = 1.671 × 10²³ molecules.'),
  dict(show='s16-c2',stage='s16-sim:H2O/H',note='Both H atoms ringed: × 2 H atoms per molecule = 3.342 × 10²³ H atoms, twice the molecules.'),
  dict(hide='s16-c1',show='s16-c3',stage='s16-sim:H2O/all',note='All three ringed: × 3 atoms per molecule = 5.013 × 10²³ atoms in all.'),
  dict(hide='s16-c2',show='s16-c4',stage='s16-sim:CH4/H',note='The gas stove\'s methane: 10.0 g ÷ 16.04 g/mol × 6.022 × 10²³ = 3.754 × 10²³ molecules; × 4 = 1.50 × 10²⁴ H atoms.'),
  dict(hide='s16-c3',show='s16-c5',stage='s16-sim:NaCl/units',note='Sodium chloride: one Na⁺ (red, +) and one Cl⁻ (blue, −). 1.00 g ÷ 58.44 g/mol × 6.022 × 10²³ = 1.03 × 10²² formula units. Not molecules: NaCl has none.'),
  dict(hide='s16-c4',show='s16-c6',stage='s16-sim:NaCl/ions',note='Each formula unit is two ions: × 2 = 2.06 × 10²² ions. Misconception: halving instead of doubling (u53-r10).'),
  dict(hide='s16-c5',show='s16-rule',note='Students copy the rule card. It works for molecules and for moles: multiply by the subscript.'),
  dict(hide=['s16-c6','s16-rule'],show='s16-check',stage='s16-sim:glu/formula',note='Hands up for A, B or C. A formula card: C₆H₁₂O₆ with its subscripts ringed, and 0.100 mol of glucose; no count.'),
  dict(show='s16-ans',cls={'s16-a':'right','s16-check':'done'},stage='s16-sim:glu/C',note='A is right: six C atoms per molecule, so 0.100 mol × 6 = 0.600 mol of C atoms, × 6.022 × 10²³ = 3.61 × 10²³. B (6.02 × 10²²): that counts glucose molecules; each has six C atoms. C (1.45 × 10²⁴): that counts all 24 atoms; count only the six C atoms.')]))
# ---------- 17 is the answer reasonable
S.append(slide('s17','t-concept','Is the answer reasonable?','Checking answers','Reading §5.3.3',f'''    <div class="sim" id="s17-sim" data-sim="sizeLine" aria-label="The line of powers of ten with the zones of a visible sample; a paper clip; answers that pass and fail the checks."></div>
    <div class="col acc">
{card('s17-c0','A visible sample','A sample you can see: about '+sup('20')+' to '+sup('25')+' particles.','a visible sample')}
{card('s17-c1','A paper clip','A paper clip is about 1&nbsp;g of iron, 55.845&nbsp;g/mol.','a paper clip')}
{card('s17-pred','Predict','A student gets '+sci('3.0','−26')+' atoms. Right or wrong?','predict')}
{card('s17-c2','Check 1: size',sci('3.0','−26')+' fails the size check. It divided instead of multiplying.','check 1: size')}
{card('s17-c3','Careful',  '1&nbsp;g is about 1/50 of iron\'s molar mass. The careful answer, '+sci('1.1','22')+', passes.','careful')}
{card('s17-c4','Check 2: one mole','The diamond × 12.011 gives '+sci('1.45','24')+'. That is more than a mole\'s count.','check 2: one mole')}
{card('s17-c5','Moles','And 2.499 × '+sup('46')+'&nbsp;mol? No sample you can see holds that.','moles')}
{card('s17-c6','Four quick checks','Four quick checks: 1 size, 2 compare with one mole, 3 units, 4 particle.','four quick checks')}
{card('s17-rule','Rule','Check before you report. A visible sample: a huge count, a small number of moles.','rule','rule reg')}
{check('s17','A paper clip is about 1&nbsp;g of iron. Which atom count must be wrong?',[sci('3.0','−26')+' atoms',sci('1.1','22')+' atoms','1&nbsp;×&nbsp;'+sup('22')+' atoms'],False,
  'A count below 1 is impossible. The right count is about '+sci('1.1','22')+'.','A',
  ['Below 1: the division by 6.022 × 10²³ went the wrong way.','This one is reasonable: 1 g ÷ 55.845 g/mol × 6.022 × 10²³.','This is a fair estimate: about 1/50 of a mole.'])}
    </div>''',
 'The reading\'s four checks (§5.3.3): 1. Size: particles in a visible sample, an enormous number; mass of one particle, a tiny number. 2. Compare with one mole: less than one molar mass holds fewer than 6.022 × 10²³ particles. 3. Units: only the unit the question asks for is left after cancelling. 4. Particle: atoms, molecules, formula units or ions, the answer names the right one. Check 1 is slide 15\'s size check. "Before you read" statement 5 (3 × 10⁻²⁶ atoms for a paper clip must be wrong): agree. The blueprint: "a visible sample cannot hold 10⁻²⁵ atoms or 10⁴⁶ moles." Item u53-s4.',
 [dict(show='s17-c0',stage='s17-sim:zones',focus='s17-sim',note='The zones of a visible sample, as pale bands: particles about 10²⁰ to 10²⁵; moles from about a thousandth to a few hundred; one small molecule\'s mass about 10⁻²³ to 10⁻²² g.'),
  dict(show='s17-c1',stage='s17-sim:clip/ask',note='A paper clip: about 1 g of iron, 55.845 g/mol.'),
  dict(hide=['s17-c0','s17-c1'],show='s17-pred',stage='s17-sim:clip/ask',note='Prediction: right or wrong? Thumbs up or down. Listen for "atoms are tiny, so it is fine".'),
  dict(hide='s17-pred',show='s17-c2',stage='s17-sim:clip',note='3.0 × 10⁻²⁶ atoms fails check 1 (size): it divides by Avogadro\'s number instead of multiplying.'),
  dict(show='s17-c3',stage='s17-sim:careful',note='Estimate first: 1 g is about 1/50 of 55.845 g, so expect about 1/50 of 6.022 × 10²³, about 1 × 10²². The careful answer, 1.1 × 10²², passes checks 1 and 2.'),
  dict(hide='s17-c2',show='s17-c4',stage='s17-sim:timesM',note='The diamond × 12.011 (slide 7): 1.45 × 10²⁴ atoms is inside the particle band but past one mole; 0.200 g is under one molar mass, so it fails check 2.'),
  dict(hide='s17-c3',show='s17-c5',stage='s17-sim:moles46',note='Slide 14\'s parentheses error: 2.499 × 10⁴⁶ mol, far beyond the moles band. No visible sample holds that.'),
  dict(hide='s17-c4',show='s17-c6',stage='s17-sim:moles46',note='The four checks in the reading\'s order: size, compare with one mole, units, particle.'),
  dict(hide='s17-c5',show='s17-rule',note='Students copy the rule card.'),
  dict(hide=['s17-c6','s17-rule'],show='s17-check',stage='s17-sim:clip/ask',note='Hands up for A, B or C. The paper clip returns, no pins.'),
  dict(show='s17-ans',cls={'s17-a':'right','s17-check':'done'},stage='s17-sim:clip',note='A is right: a count below 1 is impossible; the right count is about 1.1 × 10²². B (1.1 × 10²²) is reasonable: 1 g ÷ 55.845 g/mol × 6.022 × 10²³. C (1 × 10²²) is a fair estimate: about 1/50 of a mole.')]))
# ---------- 18 I do, we do, you do
S.append(slide('s18','t-example w52','Convert: I do, we do, you do','Converting','Reading §5.3.1 and §5.3.3',f'''    <div class="sim" id="s18-sim" data-sim="convMap" aria-label="The map for 11.0 g of carbon dioxide to oxygen atoms, then 10.0 g of aluminum foil to atoms."></div>
    <div class="acc">
      <div class="card stepscard" id="s18-steps" data-label="steps"><p class="tag">Steps</p><ol class="steps">
        <li><span class="k">Given</span><span>the number and its unit</span></li>
        <li><span class="k">Factors</span><span>molar mass and {NA}</span></li>
        <li><span class="k">Setup</span><span>the unit to cancel goes below</span></li>
        <li><span class="k">Result</span><span>name the particle</span></li>
        <li><span class="k">Check</span><span>size and one mole</span></li></ol></div>
{card('s18-i','I do','11.0&nbsp;g of carbon dioxide, CO<sub>2</sub>, to O atoms.','I do')}
{card('s18-ir','I do: result',sci('3.01','23')+' O atoms. A quarter of a mole, two O atoms each.','I do: result')}
{card('s18-w','We do','10.0&nbsp;g of aluminum foil to Al atoms.','we do')}
{card('s18-wr','We do: result',sci('2.23','23')+' Al atoms. Under one molar mass, so under '+NA+'.','we do: result')}
      <div class="qrow" id="s18-yq" data-label="you do"><div class="card"><p class="tag">You do</p><p>Name the particle. Then check the size.</p></div><div class="timer"></div></div>
      <table class="tbl compact yd" id="s18-yd" data-label="you do table"><tbody>
        <tr><td>1.00&nbsp;g of table sugar, sucrose<br>(342.30&nbsp;g/mol) → molecules</td><td class="slot"><span data-b="s18-a1" data-label="answer 1">{sci('1.76','21')} sucrose molecules. Under one molar mass, so under {NA}.</span></td></tr>
        <tr><td>A gold ring: {sci('1.20','22')} gold atoms<br>(196.97&nbsp;g/mol) → grams</td><td class="slot"><span data-b="s18-a2" data-label="answer 2">3.93&nbsp;g of gold. Fewer atoms than a mole, so under 196.97&nbsp;g.</span></td></tr>
        <tr><td>10.0&nbsp;g of methane, CH<sub>4</sub><br>(16.04&nbsp;g/mol) → atoms in all</td><td class="slot"><span data-b="s18-a3" data-label="answer 3">{sci('1.88','24')} atoms: {sci('3.754','23')} molecules × 5 atoms each.</span></td></tr>
      </tbody></table>
    </div>''',
 'I do, we do, you do (the reading\'s Watch, Finish it and On your own triples). The blueprint misconception "molecules = atoms": 11.0 g of CO₂ is 0.250 mol and 1.51 × 10²³ molecules, but 3.01 × 10²³ oxygen atoms. You do: circulate during the timer; look for multiplying by the molar mass, dividing by Avogadro\'s number, and molecules reported where atoms are asked. During the you-do the map steps aside, so the table has the full width. Item u53-r11.',
 [dict(show='s18-steps',stage='s18-sim:map',focus='s18-steps',note='The steps of every conversion: Given, Factors, Setup, Result, Check.'),
  dict(show='s18-i',stage='s18-sim:CO2/given',focus='s18-sim',note='I do: 11.0 g of carbon dioxide, CO₂ (44.01 g/mol), to O atoms. Think aloud: the given is in grams, so the first factor puts grams below.'),
  dict(stage='s18-sim:CO2/mol',label='CO₂ to moles',note='11.0 g × 1 mol / 44.01 g = 0.250 mol: grams cancel.'),
  dict(stage='s18-sim:CO2/molec',label='CO₂ molecules',note='× 6.022 × 10²³ = 1.51 × 10²³ CO₂ molecules: moles cancel.'),
  dict(stage='s18-sim:CO2/O',label='O atoms',note='A fourth factor beyond the particles station: × 2 O atoms per molecule = 3.01 × 10²³ O atoms. Both O atoms of the model are ringed.'),
  dict(show='s18-ir',stage='s18-sim:CO2/check',note='Check: a quarter of a mole; two O atoms in each molecule, so twice the molecules.'),
  dict(hide=['s18-steps','s18-i'],show='s18-w',stage='s18-sim:Alf/given',note='We do: 10.0 g of aluminum foil (26.982 g/mol) to Al atoms. Students say each factor before the press.'),
  dict(stage='s18-sim:Alf/f1',label='Al to moles',note='Students say which unit cancels: grams. 0.3706 mol.'),
  dict(stage='s18-sim:Alf/f2',label='Al atoms',note='Students say the second factor: 6.022 × 10²³ Al atoms over 1 mol; moles cancel.'),
  dict(show='s18-wr',stage='s18-sim:Alf/result',note='2.23 × 10²³ Al atoms. Check: under one molar mass, so under 6.022 × 10²³.'),
  dict(hide=['s18-ir','s18-w','s18-wr'],show=['s18-yq','s18-yd'],cls={'s18':'yd'},timer=180,label='you do, timer 3 min',note='You do: three conversions in the notebook, three minutes of silent work. Read the three rows aloud, then circulate.'),
  dict(show='s18-a1',cls={'s18':'yd'},note='1.00 g ÷ 342.30 g/mol = 0.002921 mol; × 6.022 × 10²³ = 1.76 × 10²¹ sucrose molecules.'),
  dict(show='s18-a2',cls={'s18':'yd'},note='1.20 × 10²² ÷ 6.022 × 10²³ = 0.01993 mol; × 196.97 g/mol = 3.93 g of gold (the reading\'s Finish it).'),
  dict(show='s18-a3',cls={'s18':'yd'},note='10.0 g ÷ 16.04 g/mol × 6.022 × 10²³ = 3.754 × 10²³ molecules; × 5 atoms per molecule (1 C, 4 H) = 1.88 × 10²⁴ atoms.')]))
# ---------- 19 checkpoint routine
steps = [('Think · 30 s','alone, no talking'),('Talk · 60 s','tell your partner, then listen'),('Write · 90 s','use the sentence frames'),('Self-check','tick each success criterion'),('Compare','read the sample and fix one line')]
sr = '\n'.join(f'        <li id="s19-s{k+1}"><b class="lbl">{a}</b><span>{b}</span></li>' for k,(a,b) in enumerate(steps))
S.append(slide('s19','t-routine','Checkpoint routine','Checkpoint','Objectives 5.3.1 to 5.3.3',f'''    <div class="card prompt"><p>Each checkpoint uses the same five steps.</p></div>
    {rail('s19')}
    <ol class="steprows">
{sr}
    </ol>''',
 'Routine for slides 20 to 22: think 30 s, talk 60 s, write 90 s, self-check 30 s, compare 45 s.',
 [dict(note='Explain that the routine repeats for each question.')]+
 [dict(cls=dict([(f's19-r{j+1}','done') for j in range(k)]+[(f's19-s{j+1}','') for j in range(k)]+[(f's19-r{k+1}','now'),(f's19-s{k+1}','now')]),label=['think','talk','write','self-check','compare'][k],note=n) for k,n in enumerate(['Think: silent, no pencils.','Talk: partner A first, then partner B.','Write: the sentence frames and word bank stay on screen.','Self-check: tick each criterion you met.','Compare: read the sample answer and fix one line.'])]))
# ---------- 20 to 22 checkpoints
def gap(): return '<span class="gap"></span>'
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
    return slide(sid,'t-routine',title,'Checkpoint',ref,body,'Routine: think 30 s, talk 60 s, write 90 s, self-check 30 s, compare 45 s. The question stays on screen on every frame.',fr)
S.append(checkpoint('s20','Checkpoint 1','Objective 5.3.1',
  'A student counts the atoms in 5.00&nbsp;g of copper (63.546&nbsp;g/mol): 5.00 × 63.546 × '+NA+' = '+sci('1.91','26')+' atoms. Find and fix the error.',
  'Read the question. Which factor is wrong?',
  ['The student '+gap()+' by the molar mass instead of '+gap()+'.','The grams do not '+gap()+'.','5.00&nbsp;g ÷ 63.546&nbsp;g/mol = '+gap()+'&nbsp;mol.','Then × '+NA+' = '+gap()+' Cu atoms.'],
  ['multiplied','dividing','cancel','0.07868',sci('4.74','22')],
  ['multiplying by the molar mass named?','grams must cancel?','0.07868&nbsp;mol?',sci('4.74','22')+' Cu atoms?'],
  'The student multiplied by the molar mass instead of dividing. Grams do not cancel. 5.00&nbsp;g ÷ 63.546&nbsp;g/mol = 0.07868&nbsp;mol. × '+NA+' = '+sci('4.74','22')+' Cu atoms.',
  ['Read the prompt aloud. Ask: which unit is left after 5.00 g × 63.546 g/mol? (g², not atoms.)','Compare with the sample. Reading §5.3.1: divide by the molar mass so grams cancel: 5.00 g ÷ 63.546 g/mol = 0.07868 mol; × 6.022 × 10²³ = 4.74 × 10²² Cu atoms. The wrong 1.91 × 10²⁶ also fails check 2: 5.00 g is under one molar mass, so the count must be under 6.022 × 10²³.'],
  '"divide by 6.022 × 10²³ too".'))
S.append(checkpoint('s21','Checkpoint 2','Objective 5.3.2',
  'A student wants the mass of one water molecule. They type 18.02 ÷ 6.022 × 10 ^ 23 = and get 2.992361342E23. What went wrong? Fix the keys.',
  'Read the question. Look at the order of the keys.',
  ['Left to right, the calculator divided by '+gap()+' only.','Then it '+gap()+' by '+sup('23')+'.','Type 18.02 ÷ 6.022 EE 23 =. The mass is '+gap()+'.'],
  ['6.022','multiplied','parentheses',sci('2.99','−23')+'&nbsp;g'],
  ['left to right named?','EE or parentheses?',sci('2.99','−23')+'&nbsp;g?','a tiny mass for one molecule?'],
  'The calculator divided by 6.022 only. Then it multiplied by '+sup('23')+'. Type 18.02 ÷ 6.022 EE 23 =. The mass is '+sci('2.99','−23')+'&nbsp;g.',
  ['Read the prompt aloud. Ask: can one molecule have a mass of 10²³ g? (No: check 1, size.)','Compare with the sample. Reading §5.3.2: a calculator works × and ÷ from left to right; use EE, or parentheses around (6.022 × 10 ^ 23). 18.02 ÷ 6.022 EE 23 = shows 2.99E-23.'],
  '"the calculator is broken".'))
S.append(checkpoint('s22','Checkpoint 3','Objective 5.3.3',
  'A student says 9.01&nbsp;g of water holds '+sci('3.01','23')+' hydrogen atoms. Water is 18.02&nbsp;g/mol. Is that right? Check it.',
  'Read the question. Molecules or atoms?',
  ['9.01&nbsp;g is '+gap()+'&nbsp;mol of water.',sci('3.01','23')+' is the number of '+gap()+'.','Each molecule has '+gap()+' H atoms, so the sample has '+gap()+' H atoms.'],
  ['0.500','molecules','two',sci('6.02','23')],
  ['0.500&nbsp;mol?',sci('3.01','23')+' named as molecules?','× 2 gives '+sci('6.02','23')+' H atoms?','the particle named?'],
  '9.01&nbsp;g is 0.500&nbsp;mol of water. '+sci('3.01','23')+' is the number of molecules. Two H atoms per molecule: '+sci('6.02','23')+' H atoms.',
  ['Read the prompt aloud. Ask: what does 3.01 × 10²³ count, molecules or H atoms?','Compare with the sample. Reading §5.3.3: multiply the number of molecules by the subscript to count the atoms of one element; 9.01 g ÷ 18.02 g/mol = 0.500 mol; × 6.022 × 10²³ = 3.01 × 10²³ molecules; × 2 = 6.02 × 10²³ H atoms.'],
  '"molecules and atoms are the same".'))
# ---------- 23 predictions and exit ticket
def pa(p, n, q, right, reason, lab, letter='B'):
    return f'''      <div class="card check done" id="{p}" data-label="{lab}" data-mode="none"><p class="tag">Question {n}</p><p class="q">{q}</p><ol class="opts" data-lay="row"><li class="opt right"><b>{letter}</b><span>{right}</span></li></ol><p class="reason">{reason}</p></div>'''
S.append(slide('s23','t-routine t-exit','Predictions and exit ticket','Exit ticket','Objectives 5.3.1 to 5.3.3',f'''    <div class="stack">
      <div class="phaseA" id="s23-A" data-label="answers">
        <div class="stack">
{pa('s23-p1',1,'A one-carat diamond is 0.200&nbsp;g of carbon. About how many atoms is that?','about '+sup('22'),'0.200&nbsp;g ÷ 12.011&nbsp;g/mol × '+NA+' = '+sci('1.00','22')+' atoms.','answer 1')}
{pa('s23-p2',2,'Which keys enter '+NA+' on a calculator?','6.022 EE 23','EE already means × 10. Never type × 10 before EE.','answer 2')}
{pa('s23-p3',3,'Think of 5.00&nbsp;g of water. How do its H atoms compare with its molecules?','twice as many','Each H<sub>2</sub>O molecule has two H atoms.','answer 3')}
        </div>
        <p class="handsup">Hands up if you predicted this.</p>
      </div>
      <div class="phaseB" id="s23-B" data-label="exit ticket">
        <div class="card prompt reg dq"><p>{DQ1} {DQ2}</p></div>
        <ol class="rail"><li id="s23-r1">Claim</li><li id="s23-r2">Evidence</li><li id="s23-r3">Reasoning</li><li id="s23-r4">Self-check</li><li id="s23-r5">Sample</li></ol>
        <div class="rt-main">
          <div class="acc">
            <div class="card phase" id="s23-fr" data-label="claim"><p class="tag">Write</p><ol class="frames">
              <li id="s23-f1">Claim: Weighing a sample gives its mass in grams. To count its atoms, <span class="gap"></span>.</li>
              <li id="s23-f2" data-label="evidence">Evidence: A one-carat diamond, 0.200&nbsp;g, holds <span class="gap"></span>.</li>
              <li id="s23-f3" data-label="reasoning">Reasoning: Moles are the middle step because <span class="gap"></span>. I know the answer is reasonable because <span class="gap"></span>.</li>
            </ol>
            <div class="bank" id="s23-bank"><b>Word bank:</b> <span>molar mass</span> <span>Avogadro's number</span> <span>mole</span> <span>conversion factor</span> <span>dimensional analysis</span> <span>cancel</span> <span>scientific notation</span> <span>exponent</span></div></div>
            <div class="card" id="s23-check" data-label="self-check"><p class="tag">Self-check: did you write</p><ul class="crit"><li>divide by the molar mass, then multiply by {NA}?</li><li>the diamond's count?</li><li>both factors meet at moles?</li><li>a size check?</li></ul></div>
            <div class="card reg" id="s23-sample" data-label="sample answer"><p class="tag">Sample answer</p><p>To count atoms, divide by the molar mass, then multiply by {NA}. A one-carat diamond holds {sci('1.00','22')} atoms. Both factors meet at moles. A huge count fits a visible stone.</p></div>
          </div>
          <div class="timer"></div>
        </div>
      </div>
    </div>''',
 'Predictions from slide 4 come back first; students check their letters. Then the CER exit ticket on the driving question, which stays on screen while the sample shows. Collect the exit tickets.',
 [dict(show=['s23-A','s23-p1'],note='Answer 1: about 10²². Hands up if you predicted it. Compare with the counts from slide 4. About 10⁻²⁶ divides by Avogadro\'s number; about 6 × 10²³ is one mole, 12.011 g.'),
  dict(hide='s23-p1',show='s23-p2',note='Answer 2: 6.022 EE 23. EE already means × 10, so typing × 10 before EE makes the number ten times too large.'),
  dict(hide='s23-p2',show='s23-p3',note='Answer 3: twice as many. Each H₂O molecule has two H atoms. "The same number" was the common wrong idea.'),
  dict(hide='s23-A',show=['s23-B','s23-fr','s23-f1'],cls={'s23-r1':'now'},note='Exit ticket. Claim first: how does weighing lead to a count of atoms?'),
  dict(show='s23-f2',cls={'s23-r1':'done','s23-r2':'now'},note='Evidence: the diamond\'s count from slides 6 and 10.'),
  dict(show='s23-f3',cls={'s23-r2':'done','s23-r3':'now'},timer=180,label='write 3 min',note='Reasoning: why the mole is the middle step, and a check that the answer is reasonable. Three minutes of writing.'),
  dict(show='s23-check',cls={'s23-r3':'done','s23-r4':'now'},note='Self-check with the four criteria.'),
  dict(show='s23-sample',cls={'s23-r4':'done','s23-r5':'now'},note='Compare with the sample. Collect the tickets.')]))
# ---------- 24 rate your learning
T = [('5.3.1','change grams into particles and back, through moles.','slides 6 to 10 and 18'),('5.3.2','type scientific notation on a calculator and spot two errors.','slides 11, 14 and 15'),
     ('5.3.3','count the atoms of each element in a sample, and check my answer.','slides 16 to 18')]
rt = '\n'.join(f'        <li id="s24-t{k+1}"><span><b class="mono lbl">{a}</b> {b}</span><span class="rev">Review: {c}</span></li>' for k,(a,b,c) in enumerate(T))
S.append(slide('s24','t-routine','Rate your learning','Reflect','All objectives',f'''    <div class="scale lbl"><span>1 finger: not yet</span><span>2 fingers: almost</span><span>3 fingers: I can teach it</span></div>
    <p class="tag">I can</p>
    <ol class="rate">
{rt}
    </ol>''',
 'Fingers 1 to 3 for each target. Students below 3 revisit the slides named on the right, then the missions: Grams to particles, Particles to grams, Atoms in compounds, Calculator trainer.',
 [dict(note='Explain the scale: 1 not yet, 2 almost, 3 I can teach it.')]+
 [dict(cls=dict([(f's24-t{j+1}','') for j in range(k)]+[(f's24-t{k+1}','now')]),label=f'target {k+1}',note=f'Fingers for target 5.3.{k+1}. Note who shows 1 and point to the review slides.') for k in range(3)]))
# ---------- 25 next
S.append(slide('s25','t-summary tnext','Next','Next','Missions 5.3','''    <div class="mrow">
      <div class="mission card"><svg viewBox="0 0 100 100" role="img" aria-label="Icon: grams to particles"><use href="#ic-g2p"/></svg><b>Grams to particles</b><span>4 cases</span></div>
      <div class="mission card"><svg viewBox="0 0 100 100" role="img" aria-label="Icon: particles to grams"><use href="#ic-p2g"/></svg><b>Particles to grams</b><span>4 cases</span></div>
      <div class="mission card"><svg viewBox="0 0 100 100" role="img" aria-label="Icon: atoms in a molecule"><use href="#ic-atoms"/></svg><b>Atoms in compounds</b><span>4 cases</span></div>
      <div class="mission card"><svg viewBox="0 0 100 100" role="img" aria-label="Icon: a calculator"><use href="#ic-calc"/></svg><b>Calculator trainer</b><span>key sequences to enter and to correct</span></div>
    </div>
    <div class="card"><p class="big">Lesson 5.4 asks what fraction of a compound's mass each element makes up.</p></div>''',
 'Missions for Lesson 5.3 (particles): Grams to particles (4 cases), Particles to grams (4 cases), Atoms in compounds (4 cases), Calculator trainer. Lesson 5.4 asks what fraction of a compound\'s mass each element makes up.',
 [dict(note='Point to the four missions. Preview Lesson 5.4: what fraction of a compound\'s mass each element makes up.')]))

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
