# Generates slides.html: the 19 slides of Lesson 2.3, Average atomic mass (workshop/plan/2-3.md revision 2, section 5; brief 01
# section B). Run by build.py 2 3. Helpers copied and adapted from parts/lessons/2-2/gen_slides.py (2.2's pattern; lessons never
# import each other; content23.py is this lesson's own file and computes every number the slides print).
# Each animation is placed only in the rooms the scratch bench proved for its stage (gen_scratch.py ROOMS): the hook (slide 2); the
# launch (slide 3); a wide concept slide's picture over its two-line caption band d1 (slides 7 and 10), with its caption band in the
# top right corner (dr4: slide 6; dr2: slide 8), beside the 691 px side column (side: slide 7's check beside copper's spectrum, slide
# 10's checks beside the mass line) or beside slide 8's 560 px column (side560: the check and its answer beside the jar); slide 12's
# summary (sum); the t-example picture beside its column (ex: slide 9, the spectrum 55%).
# A card, a rule card, a table or a check that stands alone covers the picture area, one at a time (2.2's pcover). A stage that moves
# opens at rest on its own frame and plays on the next press: massSpec beam follows parts, isoJar sort follows jar, each on a shown host.
import json, os, re, sys, html as H
sys.dont_write_bytecode = True
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import content23 as C
from content23 import nb_html, optli, eqline
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'slides.html')
def js(v): return json.dumps(v, ensure_ascii=False)
# minutes per frame (RULES 9, plan section 5: 0.25 per reveal, 0.5 per prediction, 1 per check, 0.5 per answer, 1 per rule card, timers
# at least their minutes); each slide sums to the plan's minutes (brief B9) and budget.json holds the sums (46.5 in one period)
TIMES = {
 's01':[0.5], 's02':[0.25,0.25,0.5,0.5,0.5], 's03':[0.25,0.25,0.5], 's04':[0.5,0.5,0.5], 's05':[0.25,0.25,0.25,0.5,0.25],
 's06':[0.25,0.25,0.5,1.0,0.5,1.0], 's07':[0.25,0.5,0.5,0.25,0.25,1.0,0.5,1.0], 's08':[0.25,1.0,0.5,0.25,1.0,1.0,0.5],
 's09':[0.25,0.25,0.25,0.5,0.25,0.25,0.25,0.5,1.0,0.5], 's10':[0.25,1.0,0.5,1.0,0.5,1.0,0.5], 's11':[0.5,1.0,0.5,1.0],
 's12':[0.5,0.25], 's13':[0.25,0.05,0.05,0.05,0.05,0.05],
 's14':[0.2,0.5,1,1.5,0.025,0.025], 's15':[0.2,0.5,1,1.5,0.025,0.025], 's16':[0.2,0.5,1,1.5,0.025,0.025],
 's17':[0.25,0.25,0.25,2.5,0.25,0.25,0.25], 's18':[0.25,0.25], 's19':[0.5]}
def frames(sid, fr):
    assert len(TIMES[sid]) == len(fr), (sid, len(TIMES[sid]), len(fr))
    for f, t in zip(fr, TIMES[sid]): f['t'] = t
    # the runtime's cue names the next frame by its first shown block's data-label: containers (hosts, bands, covers, the side column)
    # go after the block the frame is about
    for f in fr:
        if isinstance(f.get('show'), list):
            f['show'] = sorted(f['show'], key=lambda i: bool(re.search(r'-(sim\d?|row|band|side|cv\d?|cq\d?|tw|col)$', i)))
    rows = ['{' + ','.join(f"{k}:{js(f[k])}" for k in ['show','hide','stage','cls','timer','focus','label','cue','t','note'] if k in f) + '}' for f in fr]
    return f"<script>Deck.frames('{sid}',[\n    " + ',\n    '.join(rows) + "\n  ]);</script>"
# a write-frame blank keeps its punctuation (2.1)
def gapkeep(h):
    return re.sub(r'<span class="gap"></span>([.,;:?!)])', r'<span class="gapk"><span class="gap"></span>\1</span>', h)
def slide(sid, cls, title, sec, ref, body, notes, fr):
    body = gapkeep(nb_html(body))
    return f'''<section class="slide {cls}" id="{sid}" data-period="1" data-title="{H.escape(title, quote=True)}" data-sec="{sec}" data-ref="{ref}">
  <h2>{title}</h2>
  <div class="body">
{body}
  </div>
  <aside class="notes">{notes}</aside>
  {frames(sid, fr)}
</section>
'''
def check(p, q, opts, col, ans, right, fb, extra='', tag='Check', tail=''):
    # 2.2's check(): options stacked (col True), in one row when they fit, else stacked (col False), or 2 x 2 (col 'g22'); fb one
    # feedback line per option, the right one its reason; tail after the answer line (slide 9's timer slot)
    L = 'g22' if col == 'g22' else 'col' if col else 'row'
    k = {'g22': ' g22', 'col': ' col1', 'row': ''}[L]
    return f'''      <div class="card check" id="{p}-check" data-label="check">
        <p class="tag">{tag}</p>
        <p class="q" id="{p}-q">{q}</p>{extra}
        <ol class="opts{k}" id="{p}-opts" data-lay="{L}">{optli(p, opts, right, fb)}</ol>
        <div class="af"><p class="ans" id="{p}-ans" data-label="answer">{ans}</p><p class="fb" aria-live="polite"></p></div>{tail}
      </div>'''
def use(i, label, cls='', vb='0 0 160 120'):
    return f'<svg class="{cls}" viewBox="{vb}" role="img" aria-label="{label}"><use href="#{i}"/></svg>'
def sim(sid, name, label):
    return f'<div class="sim" id="{sid}" data-sim="{name}" aria-label="{H.escape(label, quote=True)}"></div>'
def ans_note(right, reason, wrong):
    # the answer frame's note: the right option and its reason, then each wrong option with its feedback
    return f'{right} is right: {reason} ' + ' '.join(f'{l} ({o}): {f}' for l, o, f in wrong)
def band(bid, rows, cls='d1'):
    # the caption band of a wide slide: d1 under the picture (two 44 px lines, 124 px); dr4 and dr2 in the picture's top right corner
    # (sims-23 room() 'band-r'); one caption row per frame
    cs = ''.join(f'\n      <p class="caprow{(" " + c) if c else ""}" id="{i}" data-label={js(lab)}>{t}</p>' for i, t, lab, c in rows)
    k = {'d1': 'd1', 'dr4': 'dr dr4', 'dr2': 'dr dr2'}[cls]
    return f'    <div class="ptrow rows {k}" id="{bid}" data-label="caption"><div class="stack">{cs}\n    </div></div>'
def caps(p, rows, start=0):
    return [(f'{p}-p{k+start}', r[0], r[1], r[2] if len(r) > 2 else '') for k, r in enumerate(rows)]
def cover(i, inner, lab, cls='pcover'):
    return f'    <div class="{cls}" id="{i}" data-label="{lab}">{inner}</div>'
def bigcard(i, text, lab, tag='Predict', cls='prompt reg'):
    t = f'<p class="tag">{tag}</p>' if tag else ''
    return f'<div class="card {cls}" id="{i}" data-label="{lab}">{t}' + ''.join(f'<p class="big">{x}</p>' for x in (text if isinstance(text, list) else [text])) + '</div>'
def card(i, tag, lines, lab, cls=''):
    return f'<div class="card{(" " + cls) if cls else ""}" id="{i}" data-label="{lab}"><p class="tag">{tag}</p>' + ''.join(f'<p>{t}</p>' for t in lines) + '</div>'
def rulecard(i, lines, tag='Rule', cls='', formula=None):
    f = f'<p class="fml" data-zoom="none">{formula}</p>' if formula else ''
    return f'<div class="card rule reg{(" " + cls) if cls else ""}" id="{i}" data-label="rule"><p class="tag">{tag}</p>' + ''.join(f'<p class="big">{t}</p>' for t in lines) + f + '</div>'
def es(t): return f'<span class="es">({t})</span>'
GAP = '<span class="gap"></span>'
def bank(xs, i=None, label=True): return f'<p class="bank"{(" id=" + js(i)) if i else ""}>' + ('<b>Word bank:</b> ' if label else '') + ' '.join(f'<span class="term">{b}</span>' for b in xs) + '</p>'
def rail(p, names=('Think','Talk','Write','Self-check','Compare')):
    return '<ol class="rail">' + ''.join(f'<li id="{p}-r{k+1}">{t}</li>' for k, t in enumerate(names)) + '</ol>'

# the word and mission icons (lesson sprite, new). Colors as plan section 3: protons --cat, neutrons --neu, masses --warm, counts and
# shares --e, beams --accent, the magnet --muted, apparatus --card2 with --ink outlines, chlorine its CPK green. The four clicker icons
# are 2.1's.
SPRITE = '''<svg class="sprite" aria-hidden="true" style="position:absolute;width:0;height:0;overflow:hidden"><defs>
<symbol id="ic-next" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M48 30v40l32-20Z" class="f-acc"/></symbol>
<symbol id="ic-back" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M72 30v40L40 50Z" class="f-acc"/></symbol>
<symbol id="ic-blank" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><rect x="34" y="30" width="52" height="34" rx="4" class="f-ink"/><path d="M52 74h16" class="k-ink" stroke-width="5" stroke-linecap="round"/></symbol>
<symbol id="ic-start" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M30 34v-8h10M90 34v-8H80M30 66v8h10M90 66v8H80" fill="none" class="k-acc" stroke-width="5" stroke-linecap="round"/><path d="M52 38v24l20-12Z" class="f-acc"/></symbol>
<symbol id="ic-iso" viewBox="0 0 160 120"><circle cx="40" cy="50" r="14" class="f-cat"/><circle cx="60" cy="50" r="14" class="f-neu"/><circle cx="40" cy="72" r="14" class="f-neu"/><circle cx="60" cy="72" r="14" class="f-cat"/><circle cx="104" cy="44" r="14" class="f-cat"/><circle cx="124" cy="44" r="14" class="f-neu"/><circle cx="104" cy="66" r="14" class="f-neu"/><circle cx="124" cy="66" r="14" class="f-cat"/><circle cx="114" cy="86" r="14" class="f-neu"/></symbol>
<symbol id="ic-massnum" viewBox="0 0 160 120"><circle cx="38" cy="50" r="13" class="f-cat"/><circle cx="58" cy="50" r="13" class="f-neu"/><circle cx="38" cy="70" r="13" class="f-neu"/><circle cx="58" cy="70" r="13" class="f-cat"/><path d="M80 60h14" class="k-ink" stroke-width="5" stroke-linecap="round"/><path d="M104 40v40M116 40v40M128 40v40M140 40v40" class="k-e" stroke-width="7" stroke-linecap="round"/></symbol>
<symbol id="ic-amu" viewBox="0 0 160 120"><rect x="14" y="56" width="132" height="34" class="f-card2 k-ink" stroke-width="3"/><rect x="14" y="56" width="11" height="34" class="f-warm"/><path d="M25 56v34M36 56v34M47 56v34M58 56v34M69 56v34M80 56v34M91 56v34M102 56v34M113 56v34M124 56v34M135 56v34" class="k-ink" stroke-width="2"/><rect x="14" y="56" width="132" height="34" fill="none" class="k-ink" stroke-width="3"/><path d="M14 46v-10h11v10" fill="none" class="k-warm" stroke-width="4" stroke-linejoin="round"/></symbol>
<symbol id="ic-spec" viewBox="0 0 160 120"><rect x="58" y="16" width="56" height="88" rx="8" class="f-muted" opacity=".35"/><path d="M8 60h50" class="k-acc" stroke-width="6" stroke-linecap="round"/><path d="M58 60a40 40 0 0 0 40 -28" fill="none" class="k-acc" stroke-width="6"/><path d="M58 60a64 64 0 0 0 52 -22" fill="none" class="k-acc" stroke-width="6"/><rect x="134" y="8" width="14" height="64" rx="4" class="f-card2 k-ink" stroke-width="3"/></symbol>
<symbol id="ic-mspec" viewBox="0 0 160 120"><path d="M24 12v92h124" fill="none" class="k-ink" stroke-width="5" stroke-linecap="round"/><rect x="50" y="28" width="26" height="76" class="f-e"/><rect x="104" y="78" width="26" height="26" class="f-e"/></symbol>
<symbol id="ic-mwork" viewBox="0 0 160 120"><path d="M62 10h36M70 10v62a10 10 0 0 0 20 0V10" fill="none" class="k-ink" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M71 44h18v28a9 9 0 0 1 -18 0Z" class="f-e"/><circle cx="118" cy="72" r="20" fill="none" class="k-acc" stroke-width="6"/><path d="M132 87l16 16" class="k-acc" stroke-width="9" stroke-linecap="round"/></symbol>
<symbol id="ic-mmix" viewBox="0 0 160 120"><path d="M58 10h44v12q18 8 18 26v54q0 8 -8 8H48q-8 0 -8 -8V48q0 -18 18 -26Z" class="f-card2 k-ink" stroke-width="4" stroke-linejoin="round"/><circle cx="62" cy="60" r="10" fill="#35c635"/><circle cx="84" cy="60" r="10" fill="#35c635"/><circle cx="106" cy="60" r="10" fill="#35c635" class="k-ink" stroke-width="4"/><circle cx="62" cy="84" r="10" fill="#35c635"/><circle cx="84" cy="84" r="10" fill="#35c635" class="k-ink" stroke-width="4"/><circle cx="106" cy="84" r="10" fill="#35c635"/></symbol>
</defs></svg>'''

S = []
DQ = ['Every atom is built from whole particles.', 'So why is the atomic mass on the periodic table a decimal?']
DQH = ''.join(f'<p>{q}</p>' for q in DQ)
THREAD = ['Each isotope counts by its share of the atoms.', 'So the average is a decimal near the most common isotope.']
CL35, CL37 = C.name('Cl', 0), C.name('Cl', 1)
M35, M37 = C.ISO['Cl'][1][0][1], C.ISO['Cl'][1][1][1]
P35, P37 = C.ISO['Cl'][1][0][2], C.ISO['Cl'][1][1][2]
# ---------- 1 cover
S.append(slide('s01','t-cover','Average atomic mass','Lesson 2.3','Reading §2.3',f'''    <div class="card dq reg"><p class="tag">Driving question</p>{DQH}</div>
    <div class="r800">
      <div class="key">{use('ic-next','Next button',vb='0 0 120 100')}<b>Next</b><span>next step</span></div>
      <div class="key">{use('ic-back','Back button',vb='0 0 120 100')}<b>Back</b><span>one step back</span></div>
      <div class="key">{use('ic-blank','Blank button',vb='0 0 120 100')}<b>Blank</b><span>zoom part by part<br>twice fast: blank</span></div>
      <div class="key">{use('ic-start','Start button',vb='0 0 120 100')}<b>Start</b><span>full screen</span></div>
    </div>''',
 '<b>Driving question.</b> The reading\'s own question, in full: "If every atom is built from whole particles, why is the atomic mass on the periodic table a decimal?" (19 words; the deck prints it as two sentences). Slide 3 asks it; the exit ticket (slide 17) answers it. '
 '<b>Order of the unit.</b> 2.1 atomic models; 2.2 inside the atom: particles, isotopes, ions; 2.3 average atomic mass (this deck); 2.4 light and the quantized atom; 2.5 arranging electrons. '
 '<b>Pacing: one period.</b> All 19 slides take about 46.5 minutes: the hook and the launch; the atomic mass unit and the mass spectrometer (objective 2.3.1); the weighted average and its worked examples (2.3.2); why the periodic table shows a decimal, and isotope ratios (2.3.3); the summary, three checkpoints, the exit ticket and the rating. The missions follow: Spectrum lab, Isotopes at work and Mix lab. '
 '<b>Out of core, never shown.</b> Moles, molar mass and grams per mole (Unit 5); the gram masses 1.66 × 10⁻²⁴ g and 6 × 10⁻²³ g as numbers to compute with (said once, never computed); the spectrometer\'s physics (voltage, field strength, radius formulas); neon\'s data (the missions); alpha decay and helium\'s origin; the airport drift method beyond the reading\'s sentence; bonding and compounds. '
 '<b>Simulation.</b> The mass spectrometer (slide 7) is a simplified drawing labeled "Simulation only.": the bend is exaggerated, and the real beam is invisible. '
 '<b>Honors.</b> The reading\'s box "Find the abundance from the average" is in slide 10\'s notes only: never on screen, never assessed. '
 '<b>Sources</b> (the reading\'s own): NIST Atomic Weights and Isotopic Compositions; IUPAC CIAAW standard atomic weights; OpenStax Chemistry 2e, 2.3; NobelPrize.org on Francis W. Aston, Chemistry 1922; Cawley and Flenker (2008) on carbon isotope ratios in doping control. '
 '<b>Clicker.</b> Logitech R800: Next = PageDown, Back = PageUp (while zoomed: exit the zoom), Start/stop = F5 then Escape, Blank = period. Blank zooms one part of the slide per press, animation first; '
 'the press after the last part exits; two fast presses on an unzoomed slide blank the screen. Mouse: click an option to mark it right or wrong; click the slide number or the section label for the slide list. '
 'Laptop: N notes, O overview, T theme, Ctrl+P run-sheet.',
 [dict(note='One period. Read the driving question aloud, both sentences; students copy it. Show the four clicker buttons once, so a zoom or a blank screen is on purpose.')]))

# ---------- 2 hook: points per basket (the hoop over its band; the think card covers it)
G = (C.G_TOTAL, C.G_N, C.G_AVG, C.G_HALF)
HL = [('A player scores only 2-point and 3-point baskets.','two kinds of basket'),
      (f'In one game, she makes {C.GAME[0][1]} two-point baskets and {C.GAME[1][1]} three-point baskets.','the game'),
      ('What is her average number of points per basket?','predict'),
      (eqline(f'{G[0]} points ÷ {G[1]} baskets = {G[2]} points per basket.'),'the average')]
S.append(slide('s02','t-hook','Points per basket','Hook','Reading §2.3 opener',f'''    {sim('s02-sim','baskets','A basketball hoop in front view: the backboard, the rim, the net and a ball just above the rim; the chips 2-point basket and 3-point basket. Then two rows of balls: 2-point baskets: 9, nine balls, and 3-point baskets: 3, three balls, the points under each. Then the chips 27 points and 12 baskets, and a number line from 2 to 3 points with a dashed mark at halfway: 2.5 and a pointer at average: 2.25 points per basket.')}
    <div class="stack card band" id="s02-row" data-label="caption">
''' + '\n'.join(f'      <p class="line" id="s02-l{k}" data-label={js(l)}>{t}</p>' for k, (t, l) in enumerate(HL)) + f'''
    </div>
{cover('s02-cv', bigcard('s02-th',[f'No basket is worth {G[2]} points.',f'So how can the average be {G[2]}?'],'think 30 s',tag='Think')+'<div class="timer"></div>', 'think 30 s', 'pcover ptime')}''',
 'The deck\'s own hook (plan call 3), at a kid\'s level: every basket is a whole number of points, yet the average is a decimal, and the more common kind pulls it below halfway. '
 'The totals (27 points, 12 baskets) appear only with the answer, so the class works them out first. The 3 to 1 mix is chlorine\'s: about three chlorine-35 atoms for every chlorine-37 (said on slide 8). Do not resolve the think question: slide 10 comes back to it.',
 [dict(show=['s02-l0','s02-sim','s02-row'],stage='s02-sim:start',focus='s02-sim',note='A player scores only 2-point and 3-point baskets: the hoop and the two kinds of basket. Ask: can one basket be worth 2.5 points? No: every basket is a whole number of points.'),
  dict(hide='s02-l0',show='s02-l1',stage='s02-sim:tally',note='In one game, she makes 9 two-point baskets and 3 three-point baskets: one ball per basket, its points under it. No totals yet: the class works them out.'),
  dict(hide='s02-l1',show='s02-l2',note='Prediction: what is her average number of points per basket? Students write a number. Collect three answers; do not judge. Listen for "2.5", halfway between 2 and 3 (the plain mean, ag2): ask whether the answer could be below it.'),
  dict(hide='s02-l2',show='s02-l3',stage='s02-sim:avg',note='The answer: 9 × 2 = 18 and 3 × 3 = 9, so 27 points in 12 baskets; 27 ÷ 12 = 2.25 points per basket. The pointer sits at 2.25, below the dashed halfway mark at 2.5: there are three times as many 2-point baskets, so they pull the average toward 2.'),
  dict(hide=['s02-sim','s02-row'],show=['s02-th','s02-cv'],timer=30,note='Think, 30 seconds, alone: no basket is worth 2.25 points. So how can the average be 2.25? Collect two ideas after the timer; do not resolve it. Slide 10 comes back to it.')]))

# ---------- 3 launch: why 35.45? (chlorine's tile over its band; the driving question with the starter and its timer)
S.append(slide('s03','t-launch','Why 35.45?','Launch','Reading §2.3 opener',f'''    {sim('s03-sim','tile',"Chlorine's periodic table tile: 17 at the top left, the symbol Cl, the name Chlorine and 35.45. Then beside it two count discs, chlorine-35 with the chips 17 protons and 18 neutrons, and chlorine-37 with 17 protons and 20 neutrons; the caption Not to scale. A real nucleus is far too small to see.")}
    <div class="card band" id="s03-band" data-label="caption"><div class="stack">
      <p class="line" id="s03-l0" data-label="the tile">The periodic table lists chlorine's atomic mass as {C.CL_AVG}.</p>
      <p class="line" id="s03-l1" data-label="the nuclei">Every chlorine atom has 17 protons and 18 or 20 neutrons.<br>An atom cannot have part of a neutron.</p>
    </div></div>
    <div class="card dq reg" id="s03-dq" data-label="driving question"><p class="tag">Driving question</p>{DQH}</div>
    <div class="qrow" id="s03-st" data-label="think 30 s"><div><ol class="frames"><li>I think the decimal comes from {GAP}.</li></ol>{bank(["part of a neutron","the electrons","rounding","different atoms"],label=False)}</div><div class="timer"></div></div>''',
 'The reading\'s opener: "The periodic table says chlorine has an atomic mass of 35.45. But a chlorine atom has 17 protons and 18 or 20 neutrons. An atom cannot have part of a neutron. So the decimal must come from somewhere else." Its next sentence, "It comes from how chlorine atoms are mixed in nature.", is the lesson\'s answer: do not say it yet. '
 'Lesson 2.2\'s bridge: chlorine-35 and chlorine-37 both exist. The starter\'s bank is the students\' first guesses; do not resolve the question here: the exit ticket (slide 17) closes it.',
 [dict(show=['s03-l0','s03-sim','s03-band'],stage='s03-sim:tile',focus='s03-sim',note='Chlorine\'s tile: atomic number 17, the symbol Cl, the name and 35.45. The periodic table lists chlorine\'s atomic mass as 35.45. Ask: what could that number be measured in? Do not answer yet (slide 6).'),
  dict(hide='s03-l0',show='s03-l1',stage='s03-sim:parts',note='Two count discs from Lesson 2.2: chlorine-35 has 17 protons and 18 neutrons; chlorine-37 has 17 protons and 20 neutrons. An atom cannot have part of a neutron. The caption: not to scale. Listen for "it has 18.45 neutrons".'),
  dict(hide=['s03-sim','s03-band'],show=['s03-dq','s03-st'],timer=30,note='Read the driving question, both sentences: every atom is built from whole particles; so why is the atomic mass on the periodic table a decimal? Students copy it. Thirty seconds with the starter and the bank; collect two answers, do not correct. Listen for "part of a neutron" and "rounding".')]))

# ---------- 4 predict now (the reading's anticipation guide ag4, ag1, ag2 as A, B or C; plan call 5)
def pq(p, n, q, opts, lab, lay='col'):
    o = ''.join(f'<li class="opt"><b>{l}</b><span>{t}</span></li>' for l, t in zip('ABC', opts))
    k = ' col1' if lay == 'col' else ''
    return f'      <div class="card check" id="{p}" data-label="{lab}" data-mode="pick"><p class="tag">Question {n}</p><p class="q">{q}</p><ol class="opts{k}" data-lay="{lay}">{o}</ol></div>'
Q1 = 'Chlorine-35 has 35 protons and neutrons. Is its mass exactly 35 atomic mass units?'
Q2 = f"Chlorine's {C.CL_AVG} on the periodic table is the mass of what?"
Q3 = f"How is chlorine's {C.CL_AVG} found from its isotopes' masses?"
QO1 = ['Yes, exactly 35', 'No, a little less than 35', f'No, it is {C.CL_AVG}']
QO2 = ['The average of a mix of chlorine atoms', 'One typical chlorine atom', 'The heaviest chlorine atom']
QO3 = ['Average the mass numbers, 35 and 37.', 'Add the two masses and divide by 2.', 'Count each mass by how common it is.']
S.append(slide('s04','t-routine pn','Predict now','Predict','Reading §2.3 Before you read',f'''    <div class="card prompt"><p>A = 1 finger, B = 2, C = 3.</p></div>
    <div class="pnq">
      <div class="stack top">
{pq('s04-q1',1,Q1,QO1,'question 1','row')}
{pq('s04-q2',2,Q2,QO2,'question 2')}
{pq('s04-q3',3,Q3,QO3,'question 3')}
      </div>
    </div>''',
 'No answers on this slide. Students keep their letters; slide 17 returns all three answers. The questions are the reading\'s anticipation guide statements ag4, ag1 and ag2 as A, B or C, in that order, so that no question\'s words answer another (ag2\'s would name the average that ag1 asks about). '
 'ag3 (the average is pulled toward the most abundant isotope) would state slide 8\'s answer, and ag5 (a mass spectrometer shows the share of each isotope) is a yes-or-no: both are said as true statements on slide 17. Question 3\'s option A is the bank\'s m-r6 mass-number distractor.',
 [dict(show='s04-q1',note='Hands up: one finger A, two B, three C. Count and write the counts on the board. Do not react. A mouse click on an option only highlights it; there is no grading on this slide. Listen for "yes, exactly 35" (the mass number taken for the mass: ag4).'),
  dict(hide='s04-q1',show='s04-q2',note='Count hands. Listen for "one typical chlorine atom" (ag1: the listed mass taken for the mass of one atom).'),
  dict(hide='s04-q2',show='s04-q3',note='Count hands. Listen for "add the two masses and divide by 2" (the plain mean: ag2). Keep the counts for slide 17.')]))

# ---------- 5 targets and words (two groups of word cards, each replacing the last; then the Unit 2 legend, 2.1's word for word)
W1 = [('ic-iso','isotope','isótopo','atoms of one element with different numbers of neutrons','two small nuclei of red-orange protons and gray neutrons, the second with one more neutron'),
      ('ic-massnum','mass number','número másico','the number of protons plus neutrons in a nucleus','a small nucleus beside four count marks')]
W2 = [('ic-amu','atomic mass unit','unidad de masa atómica',"a unit for atom masses, u: one twelfth of a carbon-12 atom's mass",'a bar of twelve equal parts with the first part marked'),
      ('ic-spec','mass spectrometer','espectrómetro de masas','an instrument that sorts ions by their mass','a beam bending in two paths through a magnet onto a detector')]
def wcards(p, W, k0=1):
    return '\n'.join(f'        <div class="wcard" id="{p}-w{k0+k}" data-label={js(t)}>{use(i,"Icon: "+d)}<p class="t">{t} <span class="es">({e})</span></p><p class="m">{m}</p></div>' for k,(i,t,e,m,d) in enumerate(W))
ICAN = [('2.3.1','Read isotopic masses and percent abundances from a mass spectrum. Tell isotopic mass apart from mass number.'),
        ('2.3.2','Calculate average atomic mass as a weighted average. The fractions must add up to 1.'),
        ('2.3.3','Explain why average atomic mass is a decimal, and what that number describes.')]
def ican(p, L, sfx='', lab='targets'):
    # the three targets in two cards, each replacing the last (2.3.1 and 2.3.2, then 2.3.3: the 35-word budget)
    return f'      <div class="card ican-c" id="{p}-ican{sfx}" data-label="{lab}"><p class="tag">I can</p><ul class="ican tg">\n' + '\n'.join(f'        <li><b>{a}</b><span>{b}</span></li>' for a, b in L) + '</ul></div>'
ARROW = '<svg class="larr" viewBox="0 0 64 30" aria-hidden="true"><path d="M4 15h46" class="k-acc" stroke-width="7" stroke-linecap="round"/><path d="M44 4l16 11-16 11Z" class="f-acc"/></svg>'
LEG = (f'<div class="legend" id="s05-leg" data-label="color code"><span><i class="i-cat">+</i>positive charge</span><span><i class="i-an">−</i>negative charge</span>'
       f'<span><i class="i-g">g</i>mass</span><span><i class="i-n">#</i>count or whole-number ratio</span><span>{ARROW}probe, beam or alpha particle</span>'
       f'<span><i class="i-atom">O</i>atom (CPK color = element)</span><p class="lcap lbl">Atom colors show the element, not the charge.</p></div>')
S.append(slide('s05','t-words','Targets and words','Targets','Reading §2.3 Vocabulary',f'''    <div class="stack">
{ican('s05', ICAN[:2], '', 'targets 2.3.1 and 2.3.2')}
{ican('s05', ICAN[2:], '2', 'target 2.3.3')}
      <div class="words w2" id="s05-wa" data-label="words 1 and 2">
{wcards('s05', W1)}
      </div>
      <div class="words w2" id="s05-wb" data-label="words 3 and 4">
{wcards('s05', W2, 3)}
      </div>
    </div>
    {LEG}''',
 'The targets are the reading\'s target lines (plan call 4): 2.3.1 printed as two sentences; 2.3.2 the reading\'s line; 2.3.3 cut to "Explain why average atomic mass is a decimal, and what that number describes." because the reading\'s line ("pulled toward the most abundant isotope", "no single atom has that mass") states the answers of slide 8\'s first check and slide 10\'s two checks. '
 'The word meanings are the glossary\'s, cut; the Spanish is the glossary\'s. The mass spectrometer\'s meaning drops "and measures how many of each there are" (slide 7\'s check reads the counts). '
 'Isotopic mass, mass spectrum, percent abundance, average atomic mass, weighted average and isotope ratio take their Spanish on the card after their evidence (slides 6, 7, 8 and 11). '
 'The Unit 2 color code, 2.1\'s six entries word for word: positive charge red-orange with "+", negative charge and electrons blue with "−", mass amber, counts violet (purple in the dark theme), probes and beams teal, atoms in CPK colors with the symbol on every sphere. The neutron\'s gray is Lesson 2.2\'s.',
 [dict(show='s05-ican',note='The three targets of the lesson, in two parts. Read targets 2.3.1 and 2.3.2: reading a mass spectrum, and calculating a weighted average. Students copy them.'),
  dict(hide='s05-ican',show='s05-ican2',note='Read target 2.3.3: why average atomic mass is a decimal, and what that number describes. Students copy it. They rate themselves on slide 18.'),
  dict(hide='s05-ican2',show='s05-wa',note='Choral reading: English term, then the Spanish cognate. From Lesson 2.2: isotopes are atoms of one element with different numbers of neutrons. The mass number is the number of protons plus neutrons in a nucleus.'),
  dict(hide='s05-wa',show='s05-wb',note='New words. The atomic mass unit, written u and read "atomic mass unit": one twelfth of a carbon-12 atom\'s mass (slide 6). A mass spectrometer is an instrument that sorts ions by their mass (slide 7).'),
  dict(show='s05-leg',note='The color code for all of Unit 2, from Lesson 2.1: positive red-orange with +, negative blue with −, mass amber, counts violet, probes and beams teal, atoms in CPK colors. Read the caption: atom colors show the element, not the charge. In this lesson every isotopic mass is amber and every percent violet.')]))

# ---------- 6 weighing atoms (wide; carbon-12 with its 12 u bar beside the corner band dr4; the table, the check and the rule card cover it)
CK6 = dict(q=f'Copper-65 has mass number 65 and isotopic mass {C.ISO["Cu"][1][1][1]} u. Which statement about copper-65 is correct?',
           opts=[f'They are the same; {C.ISO["Cu"][1][1][1]} rounds to 65.', f'65 counts protons and neutrons. {C.ISO["Cu"][1][1][1]} u is a measured mass.', f'The atom has {C.ISO["Cu"][1][1][1]} protons and neutrons.'], right='B',
           ans='B. One is a count of particles. The other is a mass in u.',
           fb=['Close values are not the same quantity. Mass numbers give a slightly wrong average.', 'Right. One is a count of particles. The other is a mass in u.',
               'Particles always come in whole numbers. The decimal is the mass in u.'])
TB6 = [('carbon-12','12','12 u exactly'),(CL35,'35',M35+' u'),(CL37,'37',M37+' u')]
S.append(slide('s06','t-concept wide','Weighing atoms','The unit','Reading §2.3.1',f'''    {sim('s06-sim','amu',"A carbon-12 atom: 6 protons and 6 neutrons in the nucleus, labeled nucleus (drawn far too large), and 6 electrons in its cloud; the caption Not to scale. Under the atom, as wide as the atom, a bar of 12 equal parts labeled the whole carbon-12 atom: exactly 12 u, with a bracket over one part labeled 1 u: one twelfth of the atom's mass. Then beside the atom three particles: a proton, about 1 u; a neutron, about 1 u; an electron, almost 0 u.")}
{band('s06-row',caps('s06',[("One atom's mass in grams is a tiny number.<br>So chemists compare every atom with carbon-12, exactly 12 u.",'carbon-12'),
  ('A proton and a neutron are each about 1 u.<br>An electron adds almost nothing to the mass.','the particles')]),'dr4')}
    <div class="mtw" id="s06-tw" data-label="the table">
      <table class="tbl itab" id="s06-tbl" data-label="the table"><thead><tr><th>Isotope</th><th>Mass number</th><th>Isotopic mass {es('masa isotópica')}</th></tr></thead><tbody>
''' + '\n'.join(f'        <tr id="s06-r{k+1}"><td>{a}</td><td class="cnum">{b}</td><td class="gram">{c}</td></tr>' for k, (a, b, c) in enumerate(TB6)) + f'''
      </tbody></table>
    </div>
{cover('s06-cq', check('s06',CK6['q'],CK6['opts'],True,CK6['ans'],CK6['right'],CK6['fb']), 'check', 'pcover pchk')}
{cover('s06-cv', rulecard('s06-rule',['Mass number counts the protons and neutrons.','Isotopic mass is the measured mass, in u.','Use isotopic masses to calculate an average.'],tag='Key idea'), 'rule')}''',
 'The reading\'s §2.3.1: "In grams, the mass of one atom is a tiny number. So chemists use a special unit, the atomic mass unit (u). A carbon-12 atom has a mass of exactly 12 u. That is the standard. The masses of all other atoms are compared with carbon-12." (std: "1 u is one twelfth of the mass of a carbon-12 atom, about 1.66 × 10⁻²⁴ g"; "a chlorine atom is about 6 × 10⁻²³ g": said once, never computed.) '
 'The particles (std): a proton is 1.007276 u and a neutron 1.008665 u, both close to 1 u; an electron is only 0.000549 u; a proton has about 1,836 times the mass of an electron. '
 'Why isotopic masses are not whole numbers (Honors boundary, one sentence only): protons and neutrons are each a little more than 1 u, and when a nucleus forms a little mass is released as energy; only carbon-12 is exact, because the unit is based on it. '
 'The bar of 12 parts measures the whole atom\'s mass, not its particles: 12 parts against 18 particles, so it never says that each particle is exactly 1 u (plan revision 2). The table is the reading\'s ("Mass number (a count) | Isotopic mass (measured)"). The check is the slide item m-s-mn; it stands alone. Checkpoint 1 (slide 14) asks the bank\'s m-r3.',
 [dict(show=['s06-p0','s06-sim','s06-row'],stage='s06-sim:c12',focus='s06-sim',note='A carbon-12 atom, its nucleus drawn far too large (the label and the caption: not to scale). One atom\'s mass in grams is a tiny number: a chlorine atom is about 6 × 10⁻²³ g; say it once, never compute with it. So chemists compare every atom with carbon-12, exactly 12 u: the bar under the atom, as wide as the whole atom. 1 u is one twelfth of the atom\'s mass, about 1.66 × 10⁻²⁴ g. '
       'Ask the bank\'s m-r1 aloud: how is the atomic mass unit defined? As one twelfth of the mass of a carbon-12 atom. Not as the mass of one proton (1.007276 u, slightly more than 1 u), not as one hydrogen atom (early chemists compared with hydrogen; hydrogen-1 is 1.007825 u) and not as one gram (far too large). '
       'Then the slide item m-s-amu: why is carbon-12 exactly 12 u, when chlorine-35 is 34.968853 u? Because the unit is defined from carbon-12. Not because its particles are perfectly round, and not because it was measured more carefully: it is the standard.'),
  dict(hide='s06-p0',show='s06-p1',stage='s06-sim:parts',note='Three particles beside the atom: a proton is about 1 u (1.007276 u), a neutron about 1 u (1.008665 u), an electron almost 0 u (0.000549 u). A proton has about 1,836 times the mass of an electron, so electrons add almost nothing to the mass.'),
  dict(hide=['s06-sim','s06-row'],show='s06-tw',note='The reading\'s table. Recall Predict now question 1 (slide 4): is chlorine-35\'s mass exactly 35 atomic mass units? The mass number, 35, is a count of protons and neutrons; the isotopic mass (masa isotópica), 34.968853 u, is measured, a little less than 35. Only carbon-12 is a whole number, 12 u exactly, because the unit is based on it. Listen for "35 u exactly" (ag4).'),
  dict(hide='s06-tw',show=['s06-check','s06-cq'],note='Hands up for A, B or C. The check stands alone. Listen for "they are the same, it rounds to 65" and "64.927790 protons and neutrons" (a decimal count).'),
  dict(show='s06-ans',hide='s06-q',cls={'s06-b':'right','s06-check':'done'},note='The question steps back for the answer line (the 35-word budget). ' + ans_note('B','65 counts protons and neutrons, and 64.927790 u is a measured mass: one is a count of particles, the other a mass in u.',[('A','they are the same','close values are not the same quantity; mass numbers give a slightly wrong average.'),('C','64.927790 protons and neutrons','particles always come in whole numbers; the decimal is the mass in u.')])),
  dict(hide='s06-cq',show=['s06-rule','s06-cv'],note='Students copy the key idea: mass number counts the protons and neutrons. Isotopic mass is the measured mass, in u. Use isotopic masses to calculate an average (slide 9).')]))

# ---------- 7 the mass spectrometer (wide; the instrument over d1, then the spectrum over d1; the check beside copper's spectrum; the rule card)
CU = C.ISO['Cu'][1]
CK7 = dict(q=f"Copper's spectrum: {C.m2('Cu',0)} u at {CU[0][2]}% and {C.m2('Cu',1)} u at {CU[1][2]}%. Which statement is correct?",
           opts=[f'About {round(C.pct("Cu",0))} of every 100 copper atoms have a mass of {C.m2("Cu",0)} u.', f'Copper-63 atoms are {CU[0][2]}% heavier than copper-65 atoms.', f'Each copper atom is {CU[0][2]}% copper-63.'], right='A',
           ans='A. Position gives the isotopic mass, and height gives the share of atoms.',
           fb=['Right. Position gives the isotopic mass, and height gives the share of atoms.', "A bar's height is not a mass. Copper-63 is the lighter isotope, just more common.",
               'Each atom is wholly one isotope. The percent counts how many atoms are copper-63.'])
S.append(slide('s07','t-concept wide','The mass spectrometer','Spectrometer','Reading §2.3.1',f'''    {sim('s07-sim','massSpec','A mass spectrometer, simplified, left to right: the sample enters a chamber labeled 1 ionize; two plates with slits, + then −, labeled 2 accelerate; the magnet, 3 bend; a detector plate, 4 detect; the badge Simulation only. Then the beam runs straight through both slits and splits in the magnet into two curved paths, chlorine-35 bends more and chlorine-37 bends less, each running straight to its own spot on the detector. Then the counts at the spots: 7,576 chlorine-35 and 2,424 chlorine-37, and 10,000 ions counted.')}
    {sim('s07-sim2','spectrum',"A mass spectrum: the axis mass (u) and the axis abundance (%), one violet bar per isotope with its percent above it and its name and mass under the axis. Chlorine: chlorine-35 at 34.97 u, 75.76%; chlorine-37 at 36.97 u, 24.24%. Then copper: copper-63 at 62.93 u, 69.15%; copper-65 at 64.93 u, 30.85%.")}
{band('s07-row',caps('s07',[('A mass spectrometer gives atoms a +1 charge and makes them move fast.','the spectrometer'),
  ('A magnet bends the moving ions.<br>Which chlorine isotope will bend more?','predict'),
  ('Light ions bend more than heavy ones.<br>So chlorine-35 bends more than chlorine-37.','the beam'),
  ('The detector counts the ions of each isotope.','the count'),
  ('The counts make a graph called a mass spectrum '+es('espectro de masas')+'.','the mass spectrum')]))}
    <div class="sidecol col acc" id="s07-side">
{check('s07',CK7['q'],CK7['opts'],True,CK7['ans'],CK7['right'],CK7['fb'])}
    </div>
{cover('s07-cv', rulecard('s07-rule',['Each bar on the graph is one isotope.','Its position shows the isotopic mass.','Its height shows the percent abundance '+es('abundancia porcentual')+', the share of atoms.'],tag='Key idea'), 'rule')}''',
 'The reading\'s §2.3.1: "A mass spectrometer measures isotopic masses. It gives atoms a charge, makes them move fast and bends them with a magnet. Light ions bend more than heavy ones. So each isotope hits a different spot, and a detector counts them." (std: "Strictly, the bend depends on an ion\'s mass divided by its charge. Here every ion carries the same +1 charge": Honors boundary.) Francis Aston built one of the first in 1919; he showed that many elements are mixtures of isotopes and won the 1922 Nobel Prize in Chemistry. '
 'The drawing is a simulation ("Simulation only."), simplified as its caption says: the paths curve only inside the magnet and run straight before and after it, through slits in the plates, and the real beam is invisible. The counts of 10,000 ions are the deck\'s, computed from the abundances. '
 'Mass spectrometers at work (the reading): crime labs use them to identify drugs and poisons; health labs test the blood of newborn babies; the Curiosity rover uses one on Mars; airport explosive detectors mostly use a similar method that sorts ions as they drift through air. The check is the slide item m-s-read, beside copper\'s spectrum.',
 [dict(show=['s07-p0','s07-sim','s07-row'],stage='s07-sim:parts',focus='s07-sim',note='A mass spectrometer, left to right: the sample enters the chamber where atoms get a +1 charge (1 ionize); two plates with slits make the ions move fast (2 accelerate); the magnet (3 bend); the detector (4 detect). The badge: simulation only.'),
  dict(hide='s07-p0',show='s07-p1',note='Prediction: a magnet bends the moving ions. Which chlorine isotope will bend more, chlorine-35 or chlorine-37? Hands up for each. Listen for "the heavier one bends more".'),
  dict(hide='s07-p1',show='s07-p2',stage='s07-sim:beam',note='The beam runs straight through both slits, then splits in the magnet: light ions bend more than heavy ones, so chlorine-35 bends more than chlorine-37. After the magnet each path runs straight to the detector. A press during the play lets it finish. Ask the next prediction aloud: which spot will count more ions?'),
  dict(hide='s07-p2',show='s07-p3',stage='s07-sim:count',note='The detector counts the ions of each isotope: of 10,000 ions counted, 7,576 are chlorine-35 and 2,424 chlorine-37. The prediction\'s answer: the chlorine-35 spot, about three of every four ions.'),
  dict(hide=['s07-p3','s07-sim'],show=['s07-p4','s07-sim2'],stage='s07-sim2:cl',focus='s07-sim2',note='The counts make a graph called a mass spectrum (espectro de masas). Each bar is one isotope: its position on the axis is the isotopic mass (34.97 u, 36.97 u), its height the percent of atoms (75.76%, 24.24%); together they make 100%. '
       'Ask the bank\'s m-r2 aloud: the bar at 34.97 u reaches 75.76%; what does its height tell you? 75.76% of chlorine atoms are chlorine-35. Not "a chlorine-35 atom has a mass of 75.76 u" (the mass is read from the axis), not "75.76% of each atom" (each atom is wholly one isotope) and not "75.76% heavier" (the height is not a mass comparison).'),
  dict(hide='s07-row',show=['s07-check','s07-side'],stage='s07-sim2:cu',note='Hands up for A, B or C. The check stands beside copper\'s spectrum: 62.93 u at 69.15% and 64.93 u at 30.85%. Listen for "the height is the mass" and "69.15% of each atom".'),
  dict(show='s07-ans',hide='s07-q',cls={'s07-a':'right','s07-check':'done'},note='The question steps back for the answer line (the 35-word budget). ' + ans_note('A','about 69 of every 100 copper atoms have a mass of 62.93 u: position gives the isotopic mass, and height gives the share of atoms.',[('B','69.15% heavier','a bar\'s height is not a mass; copper-63 is the lighter isotope, just more common.'),('C','69.15% copper-63','each atom is wholly one isotope; the percent counts how many atoms are copper-63.')])),
  dict(hide=['s07-sim2','s07-side'],show=['s07-rule','s07-cv'],note='Students copy the key idea: each bar on the graph is one isotope. Its position shows the isotopic mass. Its height shows the percent abundance (abundancia porcentual), the share of atoms.')]))

# ---------- 8 the weighted average (wide; the jar beside dr2, then beside the 560 px check column; the rule card and m-r5 cover it)
CK8 = dict(q=f'This jar holds {C.JAR["Cl"][0]} {CL35} and {C.JAR["Cl"][1]} {CL37}. Where does its average mass sit, and why?',
           opts=[f'Above {C.CL_MEAN} u: the heavier atoms count more.', f'At {C.CL_MEAN} u: halfway between the two masses.', f'Below {C.CL_MEAN} u: chlorine-35 atoms are more common.'], right='C',
           ans='C. Chlorine-35 atoms outnumber chlorine-37 about three to one, so they count more.',
           fb=['A heavier isotope does not count for more. Chlorine-37 atoms are the fewer kind.', 'Halfway is the plain mean of the two masses. It fits only equally common isotopes.',
               'Right. Chlorine-35 atoms outnumber chlorine-37 about three to one, so they count more.'])
F37 = C.frac_str(P37)
CK8B = dict(q=f'Chlorine-37 is {P37}% of chlorine atoms. Which number goes into the calculation?',
            opts=[P37, F37, f'{float(P37)/10:g}', '37'], right='B',
            ans=f'B. Divide the percent by 100 to get {F37}. All the fractions add up to 1. <span class="aeq">{eqline(C.CL_FR)}</span>',
            fb=['Using the percent makes the answer 100 times too large.', f'Right. Divide the percent by 100 to get {F37}. All the fractions add up to 1.',
                'That divides by 10, not by 100. Percent means out of every hundred.', "37 is chlorine-37's mass number, not a fraction. The weight is the fraction of atoms."])
assert CK8B['opts'] == ['24.24', '0.2424', '2.424', '37'], CK8B['opts']
# the formula line keeps each term whole and breaks only between terms (one "=" part is wider than the card)
FORMULA = eqline('average = (mass₁ × fraction₁) + (mass₂ × fraction₂) + and so on')
S.append(slide('s08','t-concept wide','The weighted average','Weighted average','Reading §2.3.2',f'''    {sim('s08-sim','isoJar','A jar with a neck and an open mouth holding 100 green chlorine atoms in a 10 by 10 grid, 24 of them ringed; beside it the key: chlorine-35, a green disc with Cl, and chlorine-37, a ringed green disc with Cl, the chips 76 chlorine-35 and 24 chlorine-37; the caption Not to scale. A real sample has far more atoms. Then the atoms sort: the 76 chlorine-35 fill the grid first and the 24 chlorine-37 the last rows. Then beside the jar four lines: 76 × 34.968853 u = 2,657.63 u; 24 × 36.965903 u = 887.18 u; 2,657.63 u + 887.18 u = 3,544.81 u; 3,544.81 u ÷ 100 atoms = 35.45 u.')}
{band('s08-row',caps('s08',[(f'Imagine a jar of 100 chlorine atoms: {C.JAR["Cl"][0]} {CL35} and {C.JAR["Cl"][1]} {CL37}.','the jar'),
  ('Add all 100 masses, then divide by 100.','the average')]),'dr2')}
    <div class="sidecol col acc w560" id="s08-side">
{check('s08',CK8['q'],CK8['opts'],True,CK8['ans'],CK8['right'],CK8['fb'])}
    </div>
{cover('s08-cv', rulecard('s08-rule',['The table shows the average atomic mass '+es('masa atómica promedio')+'.','It is a weighted average '+es('promedio ponderado')+'.','Each mass counts by its fraction of the atoms.'],tag='Key idea',formula=FORMULA), 'rule')}
{cover('s08-cq', check('s08r',CK8B['q'],CK8B['opts'],False,CK8B['ans'],CK8B['right'],CK8B['fb']), 'check', 'pcover pchk')}''',
 'The reading\'s §2.3.2: "Imagine a jar of 100 chlorine atoms: 76 chlorine-35 and 24 chlorine-37. To find the average, add up all their masses and divide by 100. Or, the short way: multiply each mass by its fraction of the atoms, then add. This is a weighted average." (std: "the real 75.76% and 24.24%, rounded to whole atoms".) '
 'The jar\'s lines: 76 × 34.968853 u = 2,657.63 u; 24 × 36.965903 u = 887.18 u; 2,657.63 u + 887.18 u = 3,544.81 u; 3,544.81 u ÷ 100 atoms = 35.45 u. "Change each percent to a fraction: divide by 100. So 75.76% becomes 0.7576. All the fractions must add up to 1. Check this first." '
 'The check m-s-mean is the slide\'s prediction, asked as a check beside the jar; its options carry their reasons, because slide 3\'s tile already shows 35.45 (plan revision 2). The formula line ends "+ and so on" (the reading writes an ellipsis). "Plain mean" is the reading\'s word. The second check is the bank\'s m-r5; it stands alone.',
 [dict(show=['s08-p0','s08-sim','s08-row'],stage='s08-sim:jar',focus='s08-sim',note='Imagine a jar of 100 chlorine atoms: 76 chlorine-35 and 24 chlorine-37. Both isotopes share chlorine\'s green; chlorine-37 carries a dark ring. The caption: not to scale; a real sample has far more atoms. The hook\'s mix again: about three to one (slide 2).'),
  dict(hide='s08-row',show=['s08-check','s08-side'],note='Hands up for A, B or C, with the reason. The jar stands beside the check. A student who remembers the tile\'s 35.45 (slide 3) is right: ask why the jar gives it. Listen for "halfway, 35.97 u" (ag2, the plain mean) and "the heavier atoms count more".'),
  dict(show='s08-ans',hide='s08-q',stage='s08-sim:sort',cls={'s08-c':'right','s08-check':'done'},note='The jar sorts itself: the 76 chlorine-35 fill the grid first, the 24 chlorine-37 the last rows; the same 100 atoms, none leaves. The question steps back for the answer line (the 35-word budget). ' + ans_note('C','below 35.97 u: chlorine-35 atoms outnumber chlorine-37 about three to one, so they count more. The jar gives 35.45 u.',[('A','above 35.97 u','a heavier isotope does not count for more; chlorine-37 atoms are the fewer kind.'),('B','at 35.97 u','halfway is the plain mean of the two masses; it fits only equally common isotopes.')])),
  dict(hide=['s08-side','s08-p0'],show=['s08-p1','s08-row'],stage='s08-sim:avg',note='Add all 100 masses, then divide by 100: 76 × 34.968853 u = 2,657.63 u and 24 × 36.965903 u = 887.18 u; together 3,544.81 u; ÷ 100 atoms = 35.45 u. The hook did the same: 27 points ÷ 12 baskets.'),
  dict(hide=['s08-sim','s08-row'],show=['s08-rule','s08-cv'],note='Students copy the key idea: the table shows the average atomic mass (masa atómica promedio). It is a weighted average (promedio ponderado). Each mass counts by its fraction of the atoms. Read the formula line as "the first isotope\'s mass times its fraction, plus the second\'s, and so on". '
       'The reading\'s grade weights: tests count 70% and homework 30%, so a 90 on tests and a 60 on homework give 0.70 × 90 + 0.30 × 60 = 81, not the plain mean of 75. The difference: a teacher picks grade weights; for isotopes, nature sets them: the weight is the share of atoms.'),
  dict(hide='s08-cv',show=['s08r-check','s08-cq'],note='Hands up for A, B, C or D. The check stands alone. Listen for "24.24" (the percent itself) and "37" (the mass number).'),
  dict(show='s08r-ans',cls={'s08r-b':'right','s08r-check':'done'},note=ans_note('B','divide the percent by 100 to get 0.2424; all the fractions add up to 1: 0.7576 + 0.2424 = 1.',[('A','24.24','using the percent makes the answer 100 times too large.'),('C','2.424','that divides by 10, not by 100; percent means out of every hundred.'),('D','37',"37 is chlorine-37's mass number, not a fraction; the weight is the fraction of atoms.")]) +
       ' Then ask the bank\'s m-r7 aloud: boron is 19.9% boron-10 and 80.1% boron-11; which numbers are ready to multiply by the isotopic masses? 0.199 and 0.801, which add up to 1. Not 19.9 and 80.1 (percents: an answer 100 times too large, 1,081 u), not 0.5 and 0.5 (equal weights are a plain mean, but boron-11 is four times as common) and not 10 and 11 (the mass numbers).')]))

# ---------- 9 average atomic mass: I do, we do, you do (t-example: the spectrum left, the column right; the you do's check in the column)
def crow(p, tag, ev, steps, lab):
    st = ''.join(f'<p class="st" id="{p}{k+1}" data-label={js(l)}>{t}</p>' for k, (t, l) in enumerate(steps))
    return f'<div class="card crow" id="{p}" data-label="{lab}"><p class="tag">{tag}</p><p class="ev" id="{p}-ev">{ev}</p>{st}</div>'
STEPS9 = ['1. Change each percent to a fraction by dividing by 100.','2. Check that the fractions add up to 1.',"3. Multiply each isotope's mass by its fraction.",'4. Add the products to get the average.']
def close(s, most):
    return f'close to {C.name(s, C.top(s))}, the {most} common isotope'
BA = C.ISO['B'][1]
CK9 = dict(q=C.statement_lines('B') + " Work out boron's average atomic mass in your notebook.", opts=C.B_OPTS, right='C',
           ans=f'C. {eqline(C.sum_line("B"))}. It is closer to {C.name("B", C.top("B"))}, {BA[C.top("B")][2]}% of the atoms.',
           fb=[f'{C.B_OPTS[0]} is the plain mean of the two masses. Boron-11 is far more common than boron-10.', f'{C.B_OPTS[1]} comes from the mass numbers 10 and 11. Use the isotopic masses to calculate.',
               f'Right. {C.sum_line("B")}. It is closer to boron-11, 80.1% of the atoms.', 'The percents were not divided by 100 here. That makes the answer 100 times too large.'])
S.append(slide('s09','t-example w55','Average atomic mass: I do, we do, you do','Practice','Reading §2.3.2',f'''    <div class="leftcol"><div class="stack">
      {sim('s09-sim','spectrum',"A mass spectrum: the axis mass (u) and the axis abundance (%), one violet bar per isotope with its percent, name and mass. Chlorine, then an arrow at average 35.45 u; magnesium's three bars, then an arrow at average 24.31 u; boron's two bars, then an arrow at average 10.81 u.")}
    </div></div>
    <div class="col acc cnt" id="s09-col">
      <div class="card head reg" id="s09-h" data-label="the steps"><p class="tag">Steps</p>{''.join(f'<p>{t}</p>' for t in STEPS9)}</div>
      {crow('s09-i','I do',C.statement_lines('Cl'),[(eqline(C.fr_line('Cl')),'the fractions'),(eqline(C.prod_line('Cl',0)),'the products'),(eqline(C.prod_line('Cl',1)),'the products'),(eqline(C.sum_line('Cl')),'the sum'),(close('Cl','more'),'the sense check')],'I do')}
      {crow('s09-w','We do',C.statement_lines('Mg'),[(eqline(C.fr_line('Mg')),'the fractions'),(C.prod_list('Mg'),'the products'),(eqline(C.sum_line('Mg')),'the sum'),(close('Mg','most'),'the sense check')],'we do')}
{check('s09',CK9['q'],CK9['opts'],'g22',CK9['ans'],CK9['right'],CK9['fb'],tag='You do',tail='<div class="timer"></div>')}
    </div>''',
 'The reading\'s §2.3.2 worked examples: Watch (chlorine: "0.7576 + 0.2424 = 1"; "0.7576 × 34.968853 = 26.4924 u and 0.2424 × 36.965903 = 8.9605 u"; "26.4924 + 8.9605 = 35.4529, so the average is 35.45 u"; "It lies between the two masses and close to chlorine-35, the more common isotope."), Finish it (magnesium: "0.7899 + 0.1000 + 0.1101 = 1"; 18.9458 u, 2.4986 u and 2.8607 u; "24.3051, so 24.31 u: close to magnesium-24, the most common isotope"; the hint "Fill in both boxes, then check.") '
 'and On your own (boron, the check: its options are numbers only, 10.51 u the plain mean, 10.80 u from the mass numbers, 10.81 u, and 1,081 u from undivided percents, so only the calculation tells 10.81 u from 10.80 u; its question "which isotope is it closer to?" is answered on the answer frame). '
 'The steps card is the reading\'s "Not yet." line with its "Check this first." The reading\'s "Check every answer three ways": the fractions add up to 1; the average lies between the lightest and the heaviest isotope mass; the average is pulled toward the most abundant isotope. Earlier rows shrink to their result as the column fills. The check stands in the column beside boron\'s spectrum, its four options 2 × 2 (one row does not fit the column).',
 [dict(show=['s09-h','s09-i','s09-sim','s09-col'],stage='s09-sim:cl',focus='s09-h',note='The steps, from the reading: change each percent to a fraction by dividing by 100; check first that the fractions add up to 1; multiply each isotope\'s mass by its fraction; add the products. I do: chlorine-35 is 34.968853 u at 75.76%, chlorine-37 is 36.965903 u at 24.24%: the spectrum on the left.'),
  dict(show='s09-i1',stage='s09-sim:cl',note='Think aloud: 75.76% becomes 0.7576 and 24.24% becomes 0.2424. Check this first: 0.7576 + 0.2424 = 1.'),
  dict(show=['s09-i2','s09-i3'],stage='s09-sim:cl',note='Multiply each mass by its fraction: 0.7576 × 34.968853 u = 26.4924 u and 0.2424 × 36.965903 u = 8.9605 u.'),
  dict(show=['s09-i4','s09-i5'],stage='s09-sim:cl-avg',note='Add the products: 26.4924 u + 8.9605 u = 35.4529 u, about 35.45 u: the arrow on the spectrum. The sense check: it lies between the two masses and close to chlorine-35, the more common isotope.'),
  dict(hide=['s09-i-ev','s09-i1','s09-i2','s09-i3','s09-i5'],show='s09-w',stage='s09-sim:mg',note='We do: magnesium has three isotopes. Students say each step before the press. Ask the bank\'s m-r4 aloud: out of 1,000 magnesium atoms, about how many are magnesium-26? About 110 (11.01% of 1,000). Not 11 (that is out of 100), not 26 (the mass number) and not 790 (that is magnesium-24, the tallest bar).'),
  dict(show='s09-w1',stage='s09-sim:mg',note='The fractions first: 0.7899 + 0.1000 + 0.1101 = 1.'),
  dict(show='s09-w2',stage='s09-sim:mg',note='The products: 0.7899 × 23.985042 u = 18.9458 u, 0.1000 × 24.985837 u = 2.4986 u and 0.1101 × 25.982593 u = 2.8607 u. The reading\'s hint: fill in both boxes, then check.'),
  dict(show=['s09-w3','s09-w4'],stage='s09-sim:mg-avg',note='Add: 18.9458 u + 2.4986 u + 2.8607 u = 24.3051 u, about 24.31 u: close to magnesium-24, the most common isotope. Check every answer three ways: the fractions add up to 1; the average lies between the lightest and the heaviest mass; it sits nearest the most common isotope.'),
  dict(hide=['s09-h','s09-i','s09-w-ev','s09-w1','s09-w2','s09-w4'],show='s09-check',stage='s09-sim:b',timer=60,note='The steps card and the I do step back; the we do\'s sum stays as the model. You do, the reading\'s On your own: boron-10 is 10.012937 u at 19.9%, boron-11 is 11.009305 u at 80.1%. Sixty seconds in the notebook, then hands up for A, B, C or D. The options are numbers only: only the calculation tells them apart. Listen for "10.80 u" (the mass numbers) and "1,081 u" (the percents not divided by 100).'),
  dict(show='s09-ans',hide='s09-w',stage='s09-sim:b-avg',cls={'s09-c':'right','s09-check':'done'},note=ans_note('C','0.199 × 10.012937 u = 1.9926 u and 0.801 × 11.009305 u = 8.8185 u; 1.9926 u + 8.8185 u = 10.8111 u, about 10.81 u. It is closer to boron-11, 80.1% of the atoms: the arrow on the spectrum.',[('A','10.51 u','the plain mean of the two masses; boron-11 is far more common than boron-10.'),('B','10.80 u','it comes from the mass numbers 10 and 11; use the isotopic masses to calculate.'),('D','1,081 u','the percents were not divided by 100, which makes the answer 100 times too large.')]) +
       ' Then ask the bank\'s m-r8 aloud: why is boron\'s 10.81 u much closer to boron-11? About 80% of boron atoms are boron-11. Not "heavier isotopes always count more" (chlorine\'s average sits near its lighter isotope), not "boron-11 has more protons" (both have 5) and not "the table rounds every mass up" (no rounding rule is involved).')]))

# ---------- 10 why the table shows a decimal (wide; the mass line over d1, then beside the side column's two checks; the cards cover it)
CK10 = dict(q='Imagine measuring chlorine atoms one by one. Will any have a mass of 35.45 u?',
            opts=['Yes. Most chlorine atoms have that mass.', f'No. Each atom is about {C.m2("Cl",0)} u or about {C.m2("Cl",1)} u.', 'Yes. Some atoms have 18.45 neutrons.'], right='B',
            ans=f'B. No atom has the average mass. {C.CL_AVG} u describes the whole mix.',
            fb=['No chlorine atom has the average mass. Most chlorine atoms are chlorine-35, at 34.97 u.', f'Right. No atom has the average mass. {C.CL_AVG} u describes the whole mix.',
                'A neutron is a whole particle, never part of one. An atom has 18 or 20 neutrons.'])
CK10C = dict(q=f'Copper is {CU[0][2]}% copper-63 ({CU[0][1]} u) and {CU[1][2]}% copper-65 ({CU[1][1]} u). Without calculating, which average atomic mass is reasonable?',
             opts=[f'{C.CU_AVG} u', f'{C.CU_MEAN} u', f'{C.CU65} u'], right='A',
             ans='A. It lies between the masses, closer to the more common copper-63.',
             fb=['Right. It lies between the masses, closer to the more common copper-63.', f'{C.CU_MEAN} u is the plain mean, halfway between. Copper-63 is more common, so the average sits nearer it.',
                 f'{C.CU65} u is the mass of copper-65 alone. The less common isotope cannot set the average.'])
S.append(slide('s10','t-concept wide','Why the table shows a decimal','Decimal','Reading §2.3.3',f'''    {sim('s10-sim','massLine','Chlorine on a mass line in u: a large green dot at chlorine-35, 34.97 u, 75.76%, and a small one at chlorine-37, 36.97 u, 24.24%; a dashed line at plain mean 35.97 u and a solid arrow at average atomic mass 35.45 u. Then copper: a large copper dot at copper-63, 62.93 u, 69.15%, and a small one at copper-65, 64.93 u, 30.85%, with average = ? in the corner; then the plain mean 63.93 u and the average atomic mass 63.55 u.')}
{band('s10-row',caps('s10',[('Chlorine on a mass line.<br>Dot size shows how common each isotope is.','the mass line')]))}
    <div class="sidecol col acc" id="s10-side">
{check('s10',CK10['q'],CK10['opts'],True,CK10['ans'],CK10['right'],CK10['fb'])}
{check('s10c',CK10C['q'],CK10C['opts'],True,CK10C['ans'],CK10C['right'],CK10C['fb'])}
    </div>
{cover('s10-cv', rulecard('s10-rule',['Average atomic mass is a decimal pulled toward the most abundant isotope.','It describes a mix, so no single atom has that mass.'],tag='Key idea'), 'rule')}
{cover('s10-cv2', card('s10-c1','Why a decimal',['Isotopic masses are not whole numbers either.','Even helium, almost all helium-4, averages 4.0026 u.','Fluorine has one isotope, so every atom has the listed mass.'],'why a decimal','reg'), 'card')}''',
 'The reading\'s §2.3.3: "The most common isotope pulls the average toward it. Three quarters of chlorine atoms are chlorine-35. So the average, 35.45 u, is close to chlorine-35. The plain mean, 35.97 u, would only be right if both isotopes were equally common." "No chlorine atom has a mass of 35.45 u. Each atom is chlorine-35 or chlorine-37. The number 35.45 describes the whole mixture. A class can have an average score of 83.5 even if every score is a whole number." '
 '"Two more reasons for the decimal: isotopic masses are not whole numbers, and the percents are not round numbers. Even helium, which is almost all helium-4, has an average of 4.0026 u." (std: about 99.9999% helium-4, 4.002603 u.) "An element with only one natural isotope, such as fluorine, is different: all its atoms have the listed mass." The checks are the bank\'s m-r9 (its stem cut for the 35-word budget) and m-r10, each beside the mass line; the cu-q stage names no value ("average = ?" stands in the corner). '
 '<b>Honors, notes only, never assessed</b> (the reading\'s box "Find the abundance from the average"): let x be copper-63\'s fraction and 1 − x copper-65\'s. 62.929598 x + 64.927790 (1 − x) = 63.546, so x = (64.927790 − 63.546) ÷ (64.927790 − 62.929598) = 1.381790 ÷ 1.998192 = 0.6915: 69.15% copper-63 and 30.85% copper-65 (rounding the average to 63.55 first gives 68.95%). '
 'Try it: gallium averages 69.723 u from gallium-69 (68.9255735 u) and gallium-71 (70.92470258 u): about 60.11% gallium-69; the measured value is 60.108%. The slide item m-s-rev asks it: gallium\'s average is 69.723 u, its isotopes 68.926 u and 70.925 u; about what fraction of gallium atoms is gallium-69? About 0.60 (not about 0.40, and not about 0.50).',
 [dict(show=['s10-p0','s10-sim','s10-row'],stage='s10-sim:cl-avg',focus='s10-sim',note='Chlorine on a mass line. Dot size shows how common each isotope is: the large dot is chlorine-35 (75.76%), the small one chlorine-37 (24.24%). The dashed line is the plain mean, 35.97 u, halfway; the solid arrow is the average atomic mass, 35.45 u, near chlorine-35. Listen for "the heavier isotope counts more".'),
  dict(hide='s10-row',show=['s10-check','s10-side'],note='Hands up for A, B or C. The check stands beside the mass line: if you measured chlorine atoms one at a time, would you ever find an atom of 35.45 u? Listen for "most chlorine atoms have that mass" and "18.45 neutrons".'),
  dict(show='s10-ans',hide='s10-q',cls={'s10-b':'right','s10-check':'done'},note='The question steps back for the answer line (the 35-word budget). ' + ans_note('B','each atom is about 34.97 u or about 36.97 u; no atom has the average mass: 35.45 u describes the whole mix, like a class test average of 83.5 when every score is a whole number.',[('A','most chlorine atoms have that mass','no chlorine atom has the average mass; most chlorine atoms are chlorine-35, at 34.97 u.'),('C','18.45 neutrons','a neutron is a whole particle, never part of one; an atom has 18 or 20 neutrons.')]) +
       ' Back to the hook (slide 2): no basket is worth 2.25 points; the average describes the game, not one basket.'),
  dict(hide='s10-check',show='s10c-check',stage='s10-sim:cu-q',note='Copper\'s two dots, and "average = ?" in the corner: where the average sits is the question. Hands up for A, B or C, without calculating. Listen for "63.93 u" (halfway, the plain mean) and "64.93 u" (the heavier isotope).'),
  dict(show='s10c-ans',stage='s10-sim:cu',cls={'s10c-a':'right','s10c-check':'done'},note='Both markers appear: the plain mean, 63.93 u, halfway; the average atomic mass, 63.55 u, nearer copper-63. ' + ans_note('A','63.55 u lies between the masses, closer to the more common copper-63.',[('B','63.93 u','that is the plain mean, halfway between; copper-63 is more common, so the average sits nearer it.'),('C','64.93 u','that is the mass of copper-65 alone; the less common isotope cannot set the average.')])),
  dict(hide=['s10-sim','s10-side'],show=['s10-rule','s10-cv'],note='Students copy the key idea: average atomic mass is a decimal pulled toward the most abundant isotope. It describes a mix, so no single atom has that mass. '
       'Ask the slide item m-s-near aloud: bromine is 50.69% bromine-79 (78.92 u) and 49.31% bromine-81 (80.92 u); where does its average sit? Almost exactly halfway, at 79.90 u: the abundances are nearly equal, so the weighted average is close to the plain mean, slightly nearer bromine-79. Not "near 79 u, because the lighter isotope always counts more" (the more abundant one pulls, not the lighter) and not "exactly 80.00 u" (halfway between the mass numbers).'),
  dict(hide='s10-cv',show=['s10-c1','s10-cv2'],note='Two more reasons for the decimal, first: isotopic masses are not whole numbers either, and the percents are not round numbers. Even helium, almost all helium-4 (about 99.9999%, 4.002603 u), averages 4.0026 u. Fluorine has one natural isotope, so every fluorine atom has the listed mass: the exception to "no single atom". The Honors box is in the slide notes.')]))

# ---------- 11 isotope ratios at work (t-concept; the carbon card, the check, the rule card, each covering the body)
CK11 = dict(q="Why could an athlete's testosterone have less carbon-13 than the body's own?",
            opts=["The athlete's carbon atoms have fewer protons.", "Carbon's periodic-table mass has changed.", 'It came from outside the body, made from plant chemicals.'], right='C',
            ans='C. Factory-made testosterone comes from plant chemicals with less carbon-13.',
            fb=['Every carbon atom has 6 protons. Carbon-13 differs only in neutrons.', "One sample's shift only tells where it came from. Carbon's table value, 12.011 u, does not change.",
                'Right. Factory-made testosterone comes from plant chemicals with less carbon-13.'])
S.append(slide('s11','t-concept','Isotope ratios at work','Isotope ratios','Reading §2.3.3',f'''{cover('s11-cv', card('s11-c1','Carbon',['Carbon is about 98.9% carbon-12 and 1.1% carbon-13.','Plants and foods differ slightly in carbon-13.'],'carbon','reg'), 'card')}
{cover('s11-cq', check('s11',CK11['q'],CK11['opts'],True,CK11['ans'],CK11['right'],CK11['fb']), 'check', 'pcover pchk')}
{cover('s11-cv2', rulecard('s11-rule',["A sample's isotope ratio "+es('relación isotópica')+' is a clue.','It can show where the sample came from.'],tag='Key idea'), 'rule')}''',
 'The reading\'s §2.3.3, "Isotope ratios as fingerprints": "The periodic table uses the percents in ordinary samples from Earth. Real samples are a little different from each other. A sample\'s isotope ratio can show where it came from. Carbon is mostly carbon-12, with about 1.1% carbon-13." (std: about 98.9% carbon-12.) '
 '"Sports doping tests. Factory-made testosterone comes from plant chemicals. It has less carbon-13 than the body\'s own. Labs measure carbon-13 in urine to detect doping." (std: "often from soy"; "A low carbon-13 share indicates that the testosterone came from outside the body.") '
 '"Honey and food. Corn and sugarcane sugar have more carbon-13 than most honey. Labs use this to find honey mixed with syrup. Other isotope ratios can show where a food was made." "Because samples are a little different, some elements have a range of values. Bromine is 79.901 to 79.907. School tables round it to 79.90 u." '
 'The check is the slide item m-s-ratio, its stem and two options cut for the 35-word budget; it stands alone. The missions\' "Isotopes at work" cases follow this lesson.',
 [dict(show=['s11-c1','s11-cv'],note='Carbon is about 98.9% carbon-12 and 1.1% carbon-13. Plants and foods differ slightly in carbon-13: a sample\'s mix of isotopes is a little different from plant to plant and place to place.'),
  dict(hide='s11-cv',show=['s11-check','s11-cq'],note='Hands up for A, B or C. The setting: an anti-doping lab finds testosterone in an athlete\'s urine with less carbon-13 than the athlete\'s own natural steroids. Listen for "fewer protons" (isotopes differ only in neutrons).'),
  dict(show='s11-ans',hide='s11-q',cls={'s11-c':'right','s11-check':'done'},note='The question steps back for the answer line (the 35-word budget). ' + ans_note('C','factory-made testosterone comes from plant chemicals, often soy, with less carbon-13; the isotope ratio reveals the source.',[('A','fewer protons','every carbon atom has 6 protons; carbon-13 differs only in neutrons.'),('B','the table mass has changed',"one sample's shift only tells where it came from; carbon's table value, 12.011 u, does not change.")])),
  dict(hide='s11-cq',show=['s11-rule','s11-cv2'],note='Students copy the key idea: a sample\'s isotope ratio (relación isotópica) is a clue; it can show where the sample came from. Honey: corn and sugarcane sugar have more carbon-13 than most honey, so labs can find honey mixed with syrup. Bromine\'s value is a range, 79.901 to 79.907, because samples differ; school tables print 79.90 u.')]))

# ---------- 12 the summary (t-summary: chlorine's mass line with its three callouts beside the thread card)
S.append(slide('s12','t-summary s12','Average atomic mass','Summary','Reading §2.3 Review',f'''    {sim('s12-sim','massLine','Chlorine on the mass line with three callouts: isotopic masses, read from the mass spectrum; each mass × its fraction, then add: a weighted average; 35.45 u: a decimal that describes the mix.')}
    <div class="card thread" id="s12-th" data-label="the thread"><p class="tag">The thread</p><p id="s12-t1" data-label="each isotope counts">{THREAD[0]}</p><p id="s12-t2" data-label="a decimal">{THREAD[1]}</p></div>''',
 'The thread of the lesson: each isotope counts by its share of the atoms. The callouts are the chapter review: isotopic masses are read from the mass spectrum (slide 7); "each mass × its fraction, then add" is a weighted average (slides 8 and 9); 35.45 u is a decimal that describes the mix (slide 10).',
 [dict(show=['s12-t1','s12-th'],stage='s12-sim:sum',focus='s12-sim',note='Chlorine\'s mass line with three callouts: the isotopic masses come from the mass spectrum; each mass times its fraction, then add, is a weighted average; 35.45 u is a decimal that describes the mix. Students say the thread together: each isotope counts by its share of the atoms.'),
  dict(show='s12-t2',note='So the average is a decimal near the most common isotope. No single chlorine atom has it: it describes the mix.')]))

# ---------- 13 checkpoint routine
steps = [('Think · 30 s','alone, no talking'),('Talk · 60 s','tell your partner, then listen'),('Write · 90 s','use the sentence frames'),('Self-check','tick each criterion; did you weight each mass by its fraction?'),('Compare','read the sample and fix one line')]
sr = '\n'.join(f'        <li id="s13-s{k+1}"><b class="lbl">{a}</b><span>{b}</span></li>' for k,(a,b) in enumerate(steps))
S.append(slide('s13','t-routine','Checkpoint routine','Checkpoint','Reading §2.3 Review',f'''    <div class="card prompt"><p>Each checkpoint uses five steps.</p></div>
    {rail('s13')}
    <ol class="steprows">
{sr}
    </ol>''',
 'Routine for slides 14 to 16: think 30 s, talk 60 s, write 90 s, self-check, compare, as Lessons 2.1 and 2.2. The self-check adds: "Did you weight each mass by its fraction?"',
 [dict(note='Explain that the routine repeats for each question.')]+
 [dict(cls=dict([(f's13-r{j+1}','done') for j in range(k)]+[(f's13-s{j+1}','') for j in range(k)]+[(f's13-r{k+1}','now'),(f's13-s{k+1}','now')]),label=['think','talk','write','self-check','compare'][k],note=n) for k,n in enumerate(['Think: silent, no pencils.','Talk: partner A first, then partner B.','Write: the sentence frames and word bank stay on screen.','Self-check: tick each criterion you met. Did you weight each mass by its fraction?','Compare: read the sample answer and fix one line.'])]))

# ---------- 14 to 16 checkpoints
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
          dict(show=f'{p}-check',cls={f'{p}-r3':'done',f'{p}-r4':'now'},note='Students tick each criterion they met and fix one line. Did they weight each mass by its fraction, or say why no atom has the average?'),
          dict(show=f'{p}-sample',hide=f'{p}-pr',cls={f'{p}-r4':'done',f'{p}-r5':'now'},note='The question steps back for the sample (the 35-word budget). ' + notes[1])]
    return slide(sid,'t-routine',title,'Checkpoint',ref,body,'Routine: think 30 s, talk 60 s, write 90 s, self-check, compare. The question stays on screen until the sample.',fr)
S.append(checkpoint('s14','Checkpoint 1','Reading §2.3.1',
  f"A student says chlorine-37's mass is exactly 37 u. Explain what the student got wrong.",
  'Read the question. Is 37 a count or a measured mass?',
  [f'37 is the mass {GAP}, a count of protons and neutrons.',f'The isotopic mass is measured: {GAP} u.',f'Only {GAP} is exactly a whole number of u.'],
  ['number',M37,'carbon-12',CL35,'mass'],
  ['37 is the mass number, a count?',f'the measured mass, {M37} u?','only carbon-12 is a whole number?'],
  f'37 is the mass number, a count of protons and neutrons. The isotopic mass is measured: {M37} u. Only carbon-12 is exactly a whole number of u.',
  ['Read the prompt aloud (the bank\'s m-r3, written). Ask: is 37 a count or a measured mass? Which atom is exactly a whole number of u?','Compare with the sample. The criteria: 37 is the mass number, a count of protons and neutrons; the isotopic mass is measured, 36.965903 u; only carbon-12 is a whole number, by definition (slide 6). The difference is real, not an error: protons and neutrons are not exactly 1 u each.'],
  '"the instrument is not accurate enough" (m-r3\'s distractor: the difference is real).'))
S.append(checkpoint('s15','Checkpoint 2','Reading §2.3.2',
  eqline(f'A student finds chlorine\'s atomic mass as ({M35} u + {M37} u) ÷ 2 = {C.CL_MEAN} u.') + ' Explain what the student got wrong.',
  'Read the question. Are both isotopes equally common?',
  [f'The student found the {GAP} mean.',f'It treats both isotopes as equally {GAP}.',f'But about {C.JAR["Cl"][0]}% of chlorine atoms are {GAP}.',f'A weighted average counts each mass by its {GAP}.'],
  ['plain','common',CL35,'fraction','heavy',CL37],
  ['the plain mean?','equally common?',f'about {C.JAR["Cl"][0]}% {CL35}?','weighted by its fraction?'],
  f'The student found the plain mean. It treats both isotopes as equally common. But about {C.JAR["Cl"][0]}% of chlorine atoms are {CL35}. A weighted average counts each mass by its fraction.',
  ['Read the prompt aloud (the bank\'s m-r6, written). Ask: are both isotopes equally common? What does a weighted average do?','Compare with the sample. The criteria: the plain mean; it treats both isotopes as equally common; about 76% of chlorine atoms are chlorine-35; a weighted average counts each mass by its fraction, which gives 35.45 u (slides 8 and 9).'],
  '"the table rounds 35.97 down" (m-r6\'s distractor: rounding cannot turn 35.97 into 35.45).'))
S.append(checkpoint('s16','Checkpoint 3','Reading §2.3.3',
  f"A friend says chlorine's {C.CL_AVG} u means the average chlorine atom has 18.45 neutrons. Write sentences that correct your friend's idea.",
  'Read the question. Can an atom have part of a neutron?',
  [f'Each chlorine atom has {GAP} or {GAP} neutrons.',f'The value {C.CL_AVG} u describes the {GAP} of isotopes.',f'No single chlorine atom has a mass of {GAP}.'],
  ['18','20','mix',f'{C.CL_AVG} u','18.45','17'],
  ['18 or 20 neutrons?',f'{C.CL_AVG} u describes the mix?',f'no single atom has {C.CL_AVG} u?'],
  f'Each chlorine atom has 18 or 20 neutrons. The value {C.CL_AVG} u describes the mix of isotopes. No single chlorine atom has a mass of {C.CL_AVG} u.',
  ['Read the prompt aloud (the reading\'s "Explain it in your notebook", its two starters as frames). Ask: can an atom have part of a neutron? What does 35.45 u describe?','Compare with the sample. The criteria: each chlorine atom has 18 or 20 neutrons, whole particles; 35.45 u describes the mix of isotopes; no single chlorine atom has that mass (slide 10).'],
  '"part of a neutron" (the decimal taken for part of a particle).'))

# ---------- 17 predictions and exit ticket (2.2 slide 20's layout: the three answers, then the CER on the driving question, visible
# throughout; the reading's four starters; the sample in two frames, the second replacing the first)
def pa(p, n, q, letter, right, reason, lab):
    return f'''      <div class="card check done" id="{p}" data-label="{lab}" data-mode="none"><p class="tag">Question {n}</p><p class="q">{q}</p><ol class="opts" data-lay="row"><li class="opt right"><b>{letter}</b><span>{right}</span></li></ol><p class="reason">{reason}</p></div>'''
SELF = ['claim','evidence','reasoning','a science word']
S.append(slide('s17','t-routine t-exit','Predictions and exit ticket','Exit ticket','Reading §2.3 Review',f'''    <div class="stack">
      <div class="phaseA" id="s17-A" data-label="answers">
        <div class="stack">
{pa('s17-p1',1,Q1,'B',QO1[1],f'Its mass number is 35, but its mass is {M35} u.','answer 1')}
{pa('s17-p2',2,Q2,'A',QO2[0],'No single atom has that mass: it is a weighted average.','answer 2')}
{pa('s17-p3',3,Q3,'C',QO3[2],'A plain mean ignores abundance, so weight each mass by its fraction.','answer 3')}
        </div>
        <p class="handsup">Hands up if you predicted this.</p>
      </div>
      <div class="phaseB" id="s17-B" data-label="exit ticket">
        <div class="card prompt reg dq">{DQH}</div>
        <ol class="rail"><li id="s17-r1">Claim</li><li id="s17-r2">Evidence</li><li id="s17-r3">Reasoning</li><li id="s17-r4">Self-check</li><li id="s17-r5">Sample</li></ol>
        <div class="rt-main">
          <div class="acc">
            <div class="card phase" id="s17-fr" data-label="write 150 s"><p class="tag">Write</p><ol class="frames">
              <li>Most elements are a mixture of {GAP}.</li>
              <li>A mass spectrometer shows that chlorine is {GAP}.</li>
              <li>The average atomic mass is a weighted average, so {GAP}.</li>
              <li>No single chlorine atom has a mass of {C.CL_AVG} u because {GAP}.</li>
            </ol>
            {bank(['isotopes',f'{P35}% {CL35}',f'it sits near {CL35}','each atom is one isotope','weighted average'])}</div>
            <div class="card" id="s17-check" data-label="self-check"><p class="tag">Self-check: did you write</p><p class="chips">{''.join(f'<span class="chip"><span class="line">{c}</span></span>' for c in SELF)}</p></div>
            <div class="card reg" id="s17-sample" data-label="sample: claim and evidence"><p class="tag">Sample: claim and evidence</p><p>Most elements are a mixture of isotopes. A mass spectrometer shows that chlorine is {P35}% {CL35} and {P37}% {CL37}.</p></div>
            <div class="card reg" id="s17-sample2" data-label="sample: reasoning"><p class="tag">Sample: reasoning</p><p>The average atomic mass is a weighted average, so it sits near {CL35}. No single chlorine atom has a mass of {C.CL_AVG} u because each is one isotope.</p></div>
          </div>
          <div class="timer"></div>
        </div>
      </div>
    </div>''',
 'Predictions from slide 4 come back first; students check their letters. Each reason is the anticipation guide\'s own feedback, cut for the 35-word budget. Then say ag3 and ag5 as true statements: an element\'s average atomic mass is pulled toward the mass of its most abundant isotope (slide 10); a mass spectrometer can show what share of an element\'s atoms are each isotope, because each isotope gives its own peak and the peak height gives its percent abundance (slide 7). '
 'Then the CER exit ticket on the driving question, which stays on screen throughout, also while the sample shows. The four starters are the reading\'s, blanks in place of its ellipses. The bank is the deck\'s, from the glossary (the reading gives none). The sample shows in two frames, the second replacing the first, to stay inside 35 words. '
 'The criteria: a claim that names the mix of isotopes; evidence from the spectrum (75.76% chlorine-35 and 24.24% chlorine-37); reasoning that the weighted average sits near the common isotope, and that each atom is one isotope, so none has 35.45 u; at least one science word. Collect the exit tickets.',
 [dict(show=['s17-p1','s17-A'],note='Question 1 from slide 4: is chlorine-35\'s mass exactly 35 atomic mass units? Answer B, no, a little less than 35: its mass number is 35, but its mass is 34.968853 u (slide 6). Hands up if you predicted this. Compare with the counts from slide 4.'),
  dict(hide='s17-p1',show='s17-p2',note='Question 2: chlorine\'s 35.45 on the periodic table is the mass of what? Answer A, the average of a mix of chlorine atoms: no single atom has that mass; it is a weighted average (slide 10). Hands up.'),
  dict(hide='s17-p2',show='s17-p3',note='Question 3: how is chlorine\'s 35.45 found from its isotopes\' masses? Answer C, count each mass by how common it is: a plain mean ignores abundance, so weight each mass by its fraction (slides 8 and 9). Hands up. Then say ag3 and ag5 as true statements (the slide notes).'),
  dict(hide='s17-A',show=['s17-fr','s17-B'],cls={'s17-r1':'now','s17-r2':'now','s17-r3':'now'},timer=150,label='write 150 s',note='Exit ticket on the driving question: every atom is built from whole particles; so why is the atomic mass on the periodic table a decimal? Claim, evidence and reasoning with the four starters and the bank. Two and a half minutes of writing.'),
  dict(show='s17-check',cls={'s17-r1':'done','s17-r2':'done','s17-r3':'done','s17-r4':'now'},note='Self-check with the four chips: a claim, evidence, reasoning, a science word.'),
  dict(show='s17-sample',cls={'s17-r4':'done','s17-r5':'now'},note='Compare the claim and the evidence with the sample; the question stays on screen.'),
  dict(hide=['s17-fr','s17-check','s17-sample'],show='s17-sample2',note='Compare the reasoning with the sample, which replaces the first half. Collect the tickets.')]))

# ---------- 18 rate your learning (three targets in two frames: two, then one; the 35-word budget). Target 2.3.3 prints whole now that it
# is taught; target 2.3.1 opens "Use a mass spectrum to read" so its line holds no capital R before "Review:" (the shared
# review-line regex, plan slide 18)
RATE = [('2.3.1','Use a mass spectrum to read isotopic masses and percent abundances. Tell isotopic mass apart from mass number.'),
        ('2.3.2',ICAN[1][1]),
        ('2.3.3','Explain why average atomic mass is a decimal pulled toward the most abundant isotope. Explain why, in a mix of isotopes, no single atom has that mass.')]
assert all('R' not in t for _, t in RATE)
REV = ['slides 6 and 7','slides 8 and 9','slides 10 and 11']
rt = '\n'.join(f'        <li id="s18-t{k+1}"><span><b class="mono lbl">{a}</b> {b}</span><span class="rev small">Review: {c}</span></li>' for k,((a,b),c) in enumerate(zip(RATE, REV)))
S.append(slide('s18','t-routine','Rate your learning','Reflect','Reading §2.3 Review',f'''    <div class="scale lbl"><span>1 finger: not yet</span><span>2 fingers: almost</span><span>3 fingers: I can teach it</span></div>
    <p class="tag">I can</p>
    <ol class="rate">
{rt}
    </ol>''',
 'Fingers 1 to 3 for each target: the targets of slide 5, with 2.3.3 now printed whole, as the reading writes it, in two sentences. Target 2.3.1 is reworded to open "Use a mass spectrum to read", the same target. Students below 3 revisit the review slides named on the right, then the missions.',
 [dict(show=['s18-t1','s18-t2'],label='targets 2.3.1 and 2.3.2',note='Explain the scale: 1 not yet, 2 almost, 3 I can teach it. Fingers for targets 2.3.1 and 2.3.2, one at a time. Note who shows 1 and point to the review slides.'),
  dict(hide=['s18-t1','s18-t2'],show='s18-t3',label='target 2.3.3',note='Fingers for target 2.3.3. Note who shows 1 and point to the review slides.')]))

# ---------- 19 next
S.append(slide('s19','t-summary tnext','Next','Next','Reading §2.3 Next',f'''    <div class="mrow m3">
      <div class="mission card">{use('ic-mspec','Icon: a bar graph with a tall bar and a short bar','')}<b>Spectrum lab</b><span>6 cases</span></div>
      <div class="mission card">{use('ic-mwork','Icon: a test tube and a magnifying glass','')}<b>Isotopes at work</b><span>6 cases</span></div>
      <div class="mission card">{use('ic-mmix','Icon: a jar of green atoms, some ringed','')}<b>Mix lab</b><span>4 jars</span></div>
    </div>
    <div class="card"><p class="big">Next lesson: Light and the quantized atom.</p></div>''',
 'Missions for Lesson 2.3 (the missions page, missions-2-3.html): Spectrum lab ("Read the data, then calculate", six cases), Isotopes at work ("Labs, sport and food", six cases), Mix lab ("Build the natural mix", four jars: each jar starts as a 50 : 50 mix, and students swap atoms until the jar\'s weighted average matches the periodic-table value). '
 'Next lesson: 2.4, Light and the quantized atom (the blueprint\'s lesson map). The bridge: atoms give off light of set colors; Lesson 2.4 explains why.',
 [dict(note='Point to the three missions. Then the bridge: heated atoms give off light of set colors, and Lesson 2.4 explains why. Next lesson: light and the quantized atom.')]))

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
assert '…' not in html
assert len(S) == 19
open(OUT, 'w', encoding='utf-8').write(html)
print('slides:', len(S))
