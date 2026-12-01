# Generates slides.html: the 26 slides of Lesson 5.2 (workshop/plan/5-2.md section 5). Run by build.py 5 2.
import json, os, re, html as H
OUT = os.path.join(os.path.dirname(__file__), 'slides.html')
def js(v): return json.dumps(v, ensure_ascii=False)
# minutes per frame (RULES 9: 0.25 per reveal, about 1 per check with its answer, 1 per rule card, timers at least their minutes);
# budget.json holds the sums. Period 1 41.5 min, period 2 45.75 min (plan section 5).
TIMES = {
 's01':[0.5], 's02':[0.25,0.25,0.75,0.5,0.25,0.5], 's03':[0.5,0.5,0.5,0.5,1], 's04':[0.75,0.5,0.75], 's05':[1,1,0.5],
 's06':[0.25,0.5,0.25,0.25,0.25,0.25,0.25,1,0.75,0.25], 's07':[0.25,0.5,0.25,0.25,0.25,1,0.75,0.25], 's08':[0.25,0.25,0.25,0.25,0.25,0.25,1,0.75,0.25],
 's09':[0.25,0.5,0.25,0.5,0.5,1,0.75,0.25], 's10':[0.25,0.25,0.5,0.25,0.25,0.25,1,1,0.25], 's11':[0.25,0.25,0.25,0.25,0.5,0.25,0.5,1,1,0.25],
 's12':[0.25,0.25,0.5,0.25,0.25,0.25,1,1,0.25], 's13':[0.5,0.25,0.25,0.25,0.25,0.5,1.5],
 's14':[0.25,1.5,0.25,0.25,0.25], 's15':[0.25,0.25,0.5,0.25,0.25,1,0.75,0.25], 's16':[0.25,0.25,0.5,0.25,0.25,0.25,0.25,1,0.75,0.25],
 's17':[0.25,0.5,0.25,0.25,0.25,0.25,0.25,1,0.75,0.25], 's18':[0.25,0.25,0.25,0.25,0.25,0.25,0.25,0.25,1,0.75,0.25],
 's19':[0.25,0.25,0.25,0.25,0.25,0.25,0.25,0.25,3,0.25,0.25,0.25], 's20':[0.5,0.1,0.1,0.1,0.1,0.1],
 's21':[0.25,0.5,1,1.5,0.5,0.75], 's22':[0.25,0.5,1,1.5,0.5,0.75], 's23':[0.25,0.5,1,1.5,0.5,0.75],
 's24':[0.5,0.25,0.25,0.5,0.25,3,0.25,0.5], 's25':[0.75,0.25,0.25,0.25], 's26':[0.5]}
def frames(sid, fr):
    assert len(TIMES[sid]) == len(fr), (sid, len(TIMES[sid]), len(fr))
    for f, t in zip(fr, TIMES[sid]): f['t'] = t
    rows = ['{' + ','.join(f"{k}:{js(f[k])}" for k in ['show','hide','stage','cls','timer','focus','label','cue','t','note'] if k in f) + '}' for f in fr]
    return f"<script>Deck.frames('{sid}',[\n    " + ',\n    '.join(rows) + "\n  ]);</script>"
def slide(sid, cls, title, sec, ref, body, notes, fr):
    per = '1' if int(sid[1:]) <= 13 else '2'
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
    # the plan marks every check "one row" (col=False) or "stacked" (col=True); fb: one feedback line per option (the right option's is its reason)
    L = 'col' if col else 'row'
    return f'''      <div class="card check" id="{p}-check" data-label="check">
        <p class="tag">Check</p>
        <p class="q">{q}</p>
        <ol class="opts{' col1' if col else ''}" data-lay="{L}">{optli(p, opts, right, fb)}</ol>
        <div class="af"><p class="ans" id="{p}-ans" data-label="answer">{ans}</p><p class="fb" aria-live="polite"></p></div>
      </div>'''
def chips(label, items):
    # a value list with its meaning: a label line, then one chip per value (class g, mol or n: the quantity's color)
    return f'<span class="enrow"><span class="enl lbl">{label}</span><span class="chips">' + ''.join(f'<span class="chip {c}">{x}</span>' for x, c in items) + '</span></span>'
def use(i, label, cls='', vb='0 0 100 100'):
    return f'<svg class="{cls}" viewBox="{vb}" role="img" aria-label="{label}"><use href="#{i}"/></svg>'
def card(i, tag, text, lab, cls=''):
    return f'      <div class="card{(" " + cls) if cls else ""}" id="{i}" data-label="{lab}"><p class="tag">{tag}</p><p>{text}</p></div>'
def rule(i, text):
    return card(i, 'Rule', text, 'rule', 'rule reg')
def pred(i, text):
    return card(i, 'Predict', text, 'predict')
def rail(p, names=('Think','Talk','Write','Self-check','Compare')):
    return '<ol class="rail">' + ''.join(f'<li id="{p}-r{k+1}">{t}</li>' for k, t in enumerate(names)) + '</ol>'
NA = '6.022&nbsp;×&nbsp;10<sup>23</sup>'
UG = '1.6605&nbsp;×&nbsp;10<sup>−24</sup>&nbsp;g'
CAP = 'Atom colors show the element, not the charge'
O2 = 'O<sub>2</sub>'; N2 = 'N<sub>2</sub>'; H2O = 'H<sub>2</sub>O'; CO2 = 'CO<sub>2</sub>'; GLU = 'C<sub>6</sub>H<sub>12</sub>O<sub>6</sub>'
AS = '(NH<sub>4</sub>)<sub>2</sub>SO<sub>4</sub>'; CAOH2 = 'Ca(OH)<sub>2</sub>'; CANO32 = 'Ca(NO<sub>3</sub>)<sub>2</sub>'; CACO3 = 'CaCO<sub>3</sub>'
SUC = 'C<sub>12</sub>H<sub>22</sub>O<sub>11</sub>'; NH4 = 'NH<sub>4</sub><sup>+</sup>'; SO4 = 'SO<sub>4</sub><sup>2−</sup>'; NAP = 'Na<sup>+</sup>'; CLM = 'Cl<sup>−</sup>'
def u(s): return s.replace(' g/mol', '&nbsp;g/mol').replace(' mol', '&nbsp;mol').replace(' g', '&nbsp;g')

SPRITE = '''<svg class="sprite" aria-hidden="true" style="position:absolute;width:0;height:0;overflow:hidden"><defs>
<symbol id="ic-next" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M48 30v40l32-20Z" class="f-acc"/></symbol>
<symbol id="ic-back" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M72 30v40L40 50Z" class="f-acc"/></symbol>
<symbol id="ic-blank" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><rect x="34" y="30" width="52" height="34" rx="4" class="f-ink"/><path d="M52 74h16" class="k-ink" stroke-width="5" stroke-linecap="round"/></symbol>
<symbol id="ic-start" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M30 34v-8h10M90 34v-8H80M30 66v8h10M90 66v8H80" fill="none" class="k-acc" stroke-width="5" stroke-linecap="round"/><path d="M52 38v24l20-12Z" class="f-acc"/></symbol>
<symbol id="ic-recipe" viewBox="0 0 100 100"><rect x="16" y="6" width="68" height="88" rx="8" class="f-card k-ink" stroke-width="3"/><path d="M28 26h44M28 42h44M28 58h30" class="k-muted" stroke-width="5" stroke-linecap="round"/><circle cx="68" cy="76" r="11" class="f-acc"/></symbol>
<symbol id="ic-balance" viewBox="0 0 100 100"><path d="M50 22v64M30 92h40M12 26h76" class="k-ink" stroke-width="6" stroke-linecap="round"/><path d="M12 28 2 56h20ZM88 28 78 56h20Z" class="f-metal k-ink" stroke-width="3" stroke-linejoin="round"/><circle cx="50" cy="20" r="7" class="f-ink"/></symbol>
<symbol id="ic-dots" viewBox="0 0 100 100"><g class="f-e"><circle cx="20" cy="30" r="5"/><circle cx="38" cy="22" r="5"/><circle cx="58" cy="30" r="5"/><circle cx="78" cy="24" r="5"/><circle cx="26" cy="50" r="5"/><circle cx="46" cy="44" r="5"/><circle cx="66" cy="52" r="5"/><circle cx="86" cy="46" r="5"/><circle cx="16" cy="72" r="5"/><circle cx="36" cy="68" r="5"/><circle cx="56" cy="74" r="5"/><circle cx="76" cy="70" r="5"/><circle cx="46" cy="88" r="5"/><circle cx="66" cy="90" r="5"/></g></symbol>
<symbol id="ic-molar" viewBox="0 0 104 100"><text x="52" y="44" text-anchor="middle" font-size="34" class="f-muted">g/mol</text><path d="M6 64h92l-12 16H18Z" class="f-metal k-ink" stroke-width="3" stroke-linejoin="round"/><path d="M52 80v10M32 94h40" class="k-ink" stroke-width="5" stroke-linecap="round"/></symbol>
<symbol id="ic-avgbox" viewBox="0 0 104 100"><rect x="2" y="2" width="100" height="96" rx="10" class="f-card k-ink" stroke-width="3"/><text x="52" y="46" text-anchor="middle" font-size="40" class="f-ink">C</text><text x="52" y="86" text-anchor="middle" font-size="34" class="f-ink">12.011</text></symbol>
<symbol id="ic-amu" viewBox="0 0 104 100"><circle cx="52" cy="50" r="45" class="f-card2 k-ink" stroke-width="3"/><path d="M52 50V5A45 45 0 0 1 74.5 11Z" class="f-warm"/><path d="M52 5v90M7 50h90M29.5 11l45 78M74.5 11l-45 78M13 27.5l78 45M91 27.5l-78 45" class="k-ink" stroke-width="2"/></symbol>
<symbol id="ic-diatomic" viewBox="0 0 104 100"><path d="M30 50h44" class="k-ink" stroke-width="10"/><circle cx="28" cy="50" r="26" fill="#e3332a"/><circle cx="76" cy="50" r="26" fill="#e3332a"/><text x="28" y="62" text-anchor="middle" font-size="34" class="f-white">O</text><text x="76" y="62" text-anchor="middle" font-size="34" class="f-white">O</text></symbol>
<symbol id="ic-poly" viewBox="0 0 104 100"><rect x="4" y="16" width="74" height="80" rx="18" fill="none" class="k-muted" stroke-width="3" stroke-dasharray="8 6"/><path d="M41 56 20 34M41 56l22-22M41 56 20 78M41 56l22 22" class="k-ink" stroke-width="5"/><circle cx="41" cy="56" r="16" fill="#3a5bf0"/><g fill="#f4f4f4" class="k-ink" stroke-width="2"><circle cx="20" cy="34" r="10"/><circle cx="63" cy="34" r="10"/><circle cx="20" cy="78" r="10"/><circle cx="63" cy="78" r="10"/></g><circle cx="88" cy="17" r="14" class="f-cat"/><path d="M80 17h16M88 9v16" class="k-on" stroke-width="4" stroke-linecap="round"/></symbol>
<symbol id="ic-funit" viewBox="0 0 100 100"><circle cx="30" cy="52" r="22" class="f-cat"/><circle cx="68" cy="52" r="30" class="f-an"/><path d="M20 52h20M30 42v20M56 52h24" class="k-on" stroke-width="6" stroke-linecap="round"/></symbol>
<symbol id="ic-lattice" viewBox="0 0 104 100"><path d="M30 26h56v56M30 26v56h56" fill="none" class="k-muted" stroke-width="2"/><g><circle cx="22" cy="22" r="11" class="f-cat"/><circle cx="52" cy="22" r="14" class="f-an"/><circle cx="82" cy="22" r="11" class="f-cat"/><circle cx="22" cy="52" r="14" class="f-an"/><circle cx="52" cy="52" r="11" class="f-cat"/><circle cx="82" cy="52" r="14" class="f-an"/><circle cx="22" cy="82" r="11" class="f-cat"/><circle cx="52" cy="82" r="14" class="f-an"/><circle cx="82" cy="82" r="11" class="f-cat"/></g></symbol>
<symbol id="ic-factor" viewBox="0 0 124 124"><text x="62" y="32" text-anchor="middle" font-size="34" class="f-acc">1 mol</text><path d="M4 46h116" class="k-muted" stroke-width="4" stroke-linecap="round"/><text x="62" y="80" text-anchor="middle" font-size="34" class="f-warm">18.02 g</text><text x="62" y="118" text-anchor="middle" font-size="34" class="f-ink">= 1</text></symbol>
<symbol id="ic-water" viewBox="0 0 104 100"><path d="M52 44 24 74M52 44l28 30" class="k-ink" stroke-width="7" stroke-linecap="round"/><circle cx="52" cy="42" r="26" fill="#e3332a"/><circle cx="22" cy="76" r="15" fill="#f4f4f4" class="k-ink" stroke-width="2"/><circle cx="82" cy="76" r="15" fill="#f4f4f4" class="k-ink" stroke-width="2"/></symbol>
<symbol id="ic-swap" viewBox="0 0 100 100"><rect x="4" y="34" width="30" height="32" rx="8" class="f-warm"/><circle cx="80" cy="50" r="17" class="f-acc"/><path d="M40 36h20m-8-8 8 8-8 8M60 64H40m8 8-8-8 8-8" fill="none" class="k-muted" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="ic-cubes" viewBox="0 0 100 100"><rect x="4" y="74" width="16" height="16" class="f-copper k-ink" stroke-width="2"/><rect x="26" y="64" width="26" height="26" class="f-card2 k-ink" stroke-width="2"/><rect x="58" y="44" width="40" height="46" class="f-card k-ink" stroke-width="2"/><path d="M2 92h96" class="k-ink" stroke-width="4" stroke-linecap="round"/></symbol>
</defs></svg>'''

S = []
DQ1 = 'No balance reads in moles.'
DQ2 = 'How can a chemist weigh out one mole of any substance?'
# ---------- 1 cover
S.append(slide('s01','t-cover','Molar mass','Lesson 5.2','Reading §5.2',f'''    <div class="card dq reg"><p class="tag">Driving question</p><p>{DQ1} {DQ2}</p></div>
    <div class="r800">
      <div class="key">{use('ic-next','Next button','','0 0 120 100')}<b>Next</b><span>next step</span></div>
      <div class="key">{use('ic-back','Back button','','0 0 120 100')}<b>Back</b><span>one step back</span></div>
      <div class="key">{use('ic-blank','Blank button','','0 0 120 100')}<b>Blank</b><span>zoom part by part<br>twice fast: blank</span></div>
      <div class="key">{use('ic-start','Start button','','0 0 120 100')}<b>Start</b><span>full screen</span></div>
    </div>''',
 '<b>Safety.</b> Nothing dangerous in this lesson. Optional live demo: weigh about 58 g of table salt and about 342 g of sugar on a kitchen scale, one mole each (a kitchen scale reads to the gram). Nothing in the deck depends on it. '
 '<b>Data and sources.</b> CIAAW abridged atomic masses as the reading prints them: H 1.008, C 12.011, N 14.007, O 15.999, Na 22.990, Al 26.982, S 32.06, Cl 35.45, Ca 40.078, Cu 63.546. '
 'NIST CODATA: 1 u = 1.6605 × 10⁻²⁴ g; the molar mass constant 1.000 000 001 05 g/mol (2022). BIPM: the mole. Densities near room temperature: copper 8.96, aluminum 2.70, sodium chloride 2.165, sucrose 1.587 g/cm³; water 0.99705 g/mL. '
 'NIST CCCBDB geometries of water, carbon dioxide and oxygen; Shannon 1976 ion radii (Na⁺ 102 pm, Cl⁻ 181 pm); Cordero 2008 covalent radii; NaCl cell 564 pm. OpenStax Chemistry 2e, section 3.1. '
 '<b>The display rule.</b> An element is shown as the periodic table prints it (carbon 12.011 g/mol); a compound or a diatomic element to two decimals (water 18.02 g/mol, O₂ 32.00 g/mol). '
 '<b>Clicker.</b> Logitech R800: Next = PageDown, Back = PageUp (while zoomed: exit the zoom), Start/stop = F5 then Escape, Blank = period. Blank zooms one part of the slide per press, animation first; the press after the last part exits; two fast presses on an unzoomed slide blank the screen. '
 'Mouse: click an option to mark it right or wrong; click the slide number or the section label for the slide list. Laptop: N notes, O overview, T theme, Ctrl+P run-sheet.',
 [dict(note='Two periods. Read the driving question aloud; students copy it. Show the four clicker buttons once, so a zoom or a blank screen is on purpose.')]))
# ---------- 2 hook
S.append(slide('s02','t-hook','A dozen of each','Hook','Reading §5.2 opener','''    <div class="sim" id="s02-sim" data-sim="dozenScale" aria-label="A market balance; a dozen grapes on the left pan, a dozen oranges on the right pan."></div>
    <div class="stack card band">
      <p class="line" id="s02-l0">A balance at the market. Two empty pans.</p>
      <p class="line" id="s02-l1" data-label="a dozen grapes">A dozen grapes go on the left pan.</p>
      <p class="line" id="s02-l2" data-label="predict">Predict: a dozen oranges go on the right. Which side goes down?</p>
      <p class="line" id="s02-l3" data-label="a dozen oranges">Same number. The oranges have more mass.</p>
      <p class="line" id="s02-l4" data-label="one of each">A dozen has 12 times the mass of one.</p>
      <p class="line" id="s02-l5" data-label="the thread">To weigh out a dozen, you need the mass of one.</p>
    </div>''',
 'Narrative thread for 5.2: read the table, add the formula, weigh it out. No chemistry yet and no numbers on the screen: no fruit masses are drawn, so nothing is invented. Slide 16 returns to the dozen with carbon-12 atoms (a dozen atoms: 144 u).',
 [dict(show='s02-l0',stage='s02-sim:pans',note='Ask: who has seen a balance like this at a market? Both pans are empty; the beam is level.'),
  dict(hide='s02-l0',show='s02-l1',stage='s02-sim:grapes',note='A dozen grapes go on the left pan, and that side goes down. Count them with the class: 12.'),
  dict(hide='s02-l1',show='s02-l2',stage='s02-sim:grapes',note='Prediction: a dozen oranges go on the right pan. Which side goes down? Hands up for left, right, level. Collect the counts; do not judge. Misconception to listen for: "the same number, so the same mass".'),
  dict(hide='s02-l2',show='s02-l3',stage='s02-sim:oranges',note='The oranges\' side goes down. Same number (12 each), different mass: one orange has more mass than one grape.'),
  dict(hide='s02-l3',show='s02-l4',stage='s02-sim:one',note='One grape and one orange lift off. A dozen has 12 times the mass of one, so the mass of one tells the mass of a dozen.'),
  dict(hide='s02-l4',show='s02-l5',note='The thread line. Students write it at the top of the page: to weigh out a dozen, you need the mass of one.')]))
# ---------- 3 launch
S.append(slide('s03','t-launch','One mole of copper, one mole of sugar','Launch','Reading §5.2 opener',f'''    <div class="trio" id="s03-trio">
      <div class="card pcard slot"><div data-b="s03-rec" data-label="the recipe">{use('ic-recipe','Icon: a lab recipe card')}<p class="nm lbl">lab recipe</p><p class="cap">A lab recipe: one mole of copper, one mole of sugar.</p></div></div>
      <div class="card pcard slot"><div data-b="s03-bal" data-label="the balance">{use('ic-balance','Icon: a balance')}<p class="nm lbl">balance</p><p class="cap">A balance shows grams. It never shows moles.</p></div></div>
      <div class="card pcard slot"><div data-b="s03-dots" data-label="atoms">{use('ic-dots','Icon: a cloud of tiny dots')}<p class="nm lbl">atoms</p><p class="cap">{NA} atoms. No one can count them.</p></div></div>
    </div>
    <div class="card dq reg" id="s03-dq" data-label="driving question"><p>{DQ1} {DQ2}</p></div>
    <div class="qrow" id="s03-st" data-label="write 60 s"><ol class="frames"><li>I think a chemist weighs out one mole by <span class="gap"></span>.</li></ol><div class="timer"></div></div>''',
 'The reading\'s opener: no balance reads in moles. A chemist who needs one mole of copper or one mole of sugar must weigh it out. This lesson finds the mass of one mole of any substance, then changes grams into moles and back.',
 [dict(show='s03-rec',note='A lab recipe asks for one mole of copper and one mole of sugar. Ask: what would you put on the balance?'),
  dict(show='s03-bal',note='The balance shows grams only. Nothing in the lab reads in moles.'),
  dict(show='s03-dots',note='A mole is 6.022 × 10²³ particles (Lesson 5.1). No one can count that many.'),
  dict(show='s03-dq',cls={'s03-trio':'small'},note='Read the driving question in two sentences. Students copy it at the top of the notebook page.'),
  dict(show='s03-st',timer=60,note='Sixty seconds with the starter. Collect two answers; do not correct yet. Listen for "weigh 1 g" and "weigh 6.022 × 10²³ g".')]))
# ---------- 4 predict now
def pq(p, n, q, opts, lab, row=False):
    o = ''.join(f'<li class="opt"><b>{l}</b><span>{t}</span></li>' for l, t in zip('ABC', opts))
    return f'      <div class="card check" id="{p}" data-label="{lab}" data-mode="pick"><p class="tag">Question {n}</p><p class="q">{q}</p><ol class="opts{"" if row else " col1"}" data-lay="{"row" if row else "col"}">{o}</ol></div>'
Q1 = f'One mole of oxygen gas, {O2}, has what mass?'
Q2 = f'In {AS}, what does the 2 after the parenthesis double?'
Q3 = 'To change grams into moles, what do you do?'
O_Q1 = ['16.00&nbsp;g', '32.00&nbsp;g', NA + '&nbsp;g']
O_Q2 = ['only the H atoms', 'the N and H atoms inside', 'every atom']
O_Q3 = ['multiply by the molar mass', 'divide by the molar mass', 'multiply by ' + NA]
S.append(slide('s04','t-routine pn','Predict now','Predict','Reading §5.2 Before you read',f'''    <div class="card prompt"><p>Hands up: one finger for A, two for B, three for C.</p></div>
    <div class="stack top">
{pq('s04-q1',1,Q1,O_Q1,'question 1',True)}
{pq('s04-q2',2,Q2,O_Q2,'question 2')}
{pq('s04-q3',3,Q3,O_Q3,'question 3')}
    </div>''',
 'No answers on this slide. Students keep their letters; slide 24 returns all three answers.',
 [dict(show='s04-q1',note='Count hands for A, B, C and write the counts on the board. Do not react. A mouse click on an option only highlights it; there is no grading on this slide. Many choose A (16.00 g): one oxygen atom.'),
  dict(hide='s04-q1',show='s04-q2',note='Count hands. "Only the H atoms" is the common idea: the 2 doubles only the atom beside it.'),
  dict(hide='s04-q2',show='s04-q3',note='Count hands. Many choose "multiply". Keep the counts for slide 24.')]))
# ---------- 5 targets and words
W = [('ic-molar','molar mass','masa molar','the mass of one mole, in g/mol',''),
     ('ic-avgbox','average atomic mass','masa atómica promedio','the table\'s average over isotopes',''),
     ('ic-amu','atomic mass unit','unidad de masa atómica','u, 1/12 of a carbon-12 atom\'s mass',''),
     ('ic-diatomic','diatomic molecule','molécula diatómica','two atoms joined, like '+O2,''),
     ('ic-poly','polyatomic ion','ion poliatómico','a charged group of atoms, like '+NH4,''),
     ('ic-funit','formula unit','unidad fórmula','one set of ions, like one '+NAP+' and one '+CLM,''),
     ('ic-lattice','crystal lattice','red cristalina','particles in a pattern that repeats in 3D',''),
     ('ic-factor','conversion factor','factor de conversión','a fraction equal to one that changes the unit','wf')]
def wicon(i, t, cls):
    vb = '0 0 124 124' if cls == 'wf' else ('0 0 100 100' if i == 'ic-funit' else '0 0 104 100')
    return use(i, 'Icon: ' + t, '', vb)
wc = '\n'.join(f'        <div class="wcard{(" " + c) if c else ""}" id="s05-w{k+1}">{wicon(i,t,c)}<p class="t">{t} <span class="es">({es})</span></p><p class="m">{m}</p></div>' for k,(i,t,es,m,c) in enumerate(W))
S.append(slide('s05','t-words','Targets and words','Targets','Reading §5.2 Vocabulary',f'''    <div class="stack">
      <div class="card" id="s05-ican" data-label="targets"><p class="tag">I can</p><ul class="ican">
        <li><b>5.2.1</b>find the molar mass of elements and compounds, even with parentheses.</li>
        <li><b>5.2.2</b>explain why molar mass in g/mol matches one particle's mass in u.</li>
        <li><b>5.2.3</b>change grams into moles, and moles into grams.</li></ul></div>
      <div class="words" id="s05-words" data-label="words">
{wc}
      </div>
    </div>
    <div class="legend" id="s05-leg" data-label="color code"><span><i class="i-g">g</i>grams (mass)</span><span><i class="i-mol">mol</i>moles (amount)</span><span><i class="i-n">#</i>particles (number)</span><span><i class="i-cat">+</i>cation</span><span><i class="i-an">−</i>anion</span><span><i class="i-atom">O</i>atom (CPK color = element)</span></div>''',
 'Unit 5 color code (plan section 3), the same in every Unit 5 deck: mass in grams amber, amount in moles teal, number of particles violet; a conversion factor such as the molar mass is a gray bridge; ions keep Unit 4\'s red "+" and blue "−"; atoms keep CPK colors with the symbol on every sphere. Shapes carry a sign or a symbol, so color-blind students can read every drawing. The Spanish terms are the reading\'s glossary.',
 [dict(show='s05-ican',note='Read the three targets. Students copy 5.2.1 to 5.2.3; they rate themselves on slide 25.'),
  dict(hide='s05-ican',show='s05-words',note='Choral reading: English term, then the Spanish cognate. Students add the words to the glossary with the icon. Stress: molar mass is in g/mol; a mass in u is the mass of one particle.'),
  dict(show='s05-leg',note='Color code: grams amber, moles teal, particles violet; cation red with +, anion blue with −; atoms in CPK colors (oxygen red, hydrogen white).')]))
# ---------- 6 the molar mass of an element
S.append(slide('s06','t-concept cw','The molar mass of an element','Molar mass','Reading §5.2.1',f'''    <div class="sim" id="s06-sim" data-sim="tableCell" aria-label="Carbon's box on the periodic table; then its labels, one mole of carbon, the two wrong answers, the isotope mix and two metals."></div>
    <div class="col acc">
{card('s06-c0','Carbon','Carbon\'s box on the periodic table has two numbers: 6 and 12.011.','carbon\'s box')}
{pred('s06-pred','Which number tells the mass of a carbon atom?')}
      <div class="card" id="s06-c1" data-label="the labels"><p class="tag">Two numbers</p>{chips('Carbon',[('atomic number 6',''),('average atomic mass 12.011&nbsp;u','g')])}<p>6 is the atomic number. 12.011&nbsp;u is the average mass of a carbon atom.</p></div>
{card('s06-c2','One mole','One mole of carbon atoms has a mass of 12.011&nbsp;g: 12.011&nbsp;g/mol.','one mole')}
{card('s06-c3','Not 6, not 12','Not 6: that counts protons. Not 12: that is carbon-12 only.','not 6 or 12')}
{card('s06-c4','Isotopes','Natural carbon is a mix. About 1.1% is carbon-13. The table gives the average.','isotopes')}
{card('s06-c5','Two metals','Copper: 63.546&nbsp;g/mol. Aluminum: 26.982&nbsp;g/mol.','two metals')}
{rule('s06-rule','Molar mass is the mass of one mole, in g/mol. For an element, read the average atomic mass from the table.')}
{check('s06','What is the molar mass of carbon?',['12.011&nbsp;g/mol','12&nbsp;g/mol','6&nbsp;g/mol'],False,'A. The table\'s average atomic mass, in g/mol.','A',
  ['Natural carbon is a mix of isotopes. Its average is 12.011.','12 is the mass number of carbon-12 only. Use the average.','6 is the atomic number. It counts protons, not mass.'])}
    </div>''',
 'Lesson 2.3 explained the average atomic mass: natural carbon is mostly carbon-12 with about 1.1% carbon-13, so the table gives 12.011. "Molar mass always uses these averages, because every real sample is a natural mixture." The isotope picture draws 90 carbon atoms at one size; the darker one stands for carbon-13 (about 1 in 90). No isotope masses are needed.',
 [dict(show='s06-c0',stage='s06-sim:cell',focus='s06-sim',note='Carbon\'s box exactly as the table prints it. Ask: what do the two numbers mean?'),
  dict(hide='s06-c0',show='s06-pred',stage='s06-sim:cell',note='Prediction: which number tells the mass of a carbon atom? Hands up for 6 and for 12.011. Misconception to listen for: "the mass number (12) or the atomic number (6)".'),
  dict(hide='s06-pred',show='s06-c1',stage='s06-sim:labels',note='6 is the atomic number (protons). 12.011 u is the average mass of one carbon atom, in atomic mass units.'),
  dict(show='s06-c2',stage='s06-sim:mole',note='The same number in grams is the mass of one mole: 12.011 g. Molar mass: 12.011 g/mol, grams per mole.'),
  dict(hide='s06-c1',show='s06-c3',stage='s06-sim:wrong',note='Not 6 g/mol: the atomic number counts protons. Not 12 g/mol: 12 is the mass number of carbon-12 alone.'),
  dict(hide='s06-c2',show='s06-c4',stage='s06-sim:isotopes',note='Natural carbon is a mix: about 1.1% carbon-13 (Lesson 2.3). One atom in 90 is drawn darker. The table gives the average, 12.011.'),
  dict(hide='s06-c3',show='s06-c5',stage='s06-sim:metals',note='Any element: read its box. Copper 63.546 g/mol; aluminum 26.982 g/mol.'),
  dict(hide='s06-c4',show='s06-rule',note='Students copy the rule card (reading §5.2.1).'),
  dict(hide=['s06-c5','s06-rule'],show='s06-check',stage='s06-sim:cell',note='Hands up for A, B or C. Carbon\'s box returns without labels, as the table prints it.'),
  dict(show='s06-ans',cls={'s06-a':'right','s06-check':'done'},note='A is right: the table\'s average atomic mass, in g/mol. B (12 g/mol): 12 is the mass number of carbon-12 only; use the average. C (6 g/mol): 6 is the atomic number; it counts protons, not mass.')]))
# ---------- 7 diatomic elements
S.append(slide('s07','t-concept cw','Diatomic elements','Molar mass','Reading §5.2.1',f'''    <div class="sim" id="s07-sim" data-sim="molarBuilder" aria-label="One oxygen atom; the oxygen molecule and its builder table; the seven diatomic elements; the particle named."></div>
    <div class="col acc">
{card('s07-c0','One O atom','One oxygen atom: 15.999&nbsp;u. One mole of O atoms: 15.999&nbsp;g.','one O atom')}
{pred('s07-pred','Oxygen gas is '+O2+'. What is the mass of one mole of it?')}
{card('s07-c1','Oxygen gas','Two atoms in each molecule: 2 × 15.999 = 32.00&nbsp;g/mol.','oxygen gas')}
{card('s07-c2','Seven elements','Seven elements form two-atom (diatomic) molecules.','seven elements')}
{card('s07-c3','Name it','Name the particle. O atoms: 15.999&nbsp;g/mol. '+O2+': 32.00&nbsp;g/mol.','name the particle')}
{rule('s07-rule','Seven elements form two-atom molecules, like '+O2+'. For them, double the atomic mass. Always name the particle.')}
{check('s07','Air is mostly nitrogen gas, '+N2+'. What is its molar mass?',['28.01&nbsp;g/mol','14.007&nbsp;g/mol','14&nbsp;g/mol'],False,'A. Two N atoms per molecule: 2 × 14.007 = 28.01&nbsp;g/mol.','A',
  ['N₂ has two atoms: 28.014, shown as 28.01.','That is one mole of N atoms. Nitrogen gas is N₂, so double it.','That is one atom and a mass number. Use 14.007, twice.'])}
    </div>''',
 'Reading §5.2.1: oxygen gas is O₂ molecules; one mole of O₂ holds two moles of oxygen atoms; 2 × 15.999 = 31.998, shown as 32.00 g/mol by the display rule. Hydrogen, nitrogen, fluorine, chlorine, bromine and iodine are diatomic in the same way. "The molar mass of oxygen" must say which particle it means.',
 [dict(show='s07-c0',stage='s07-sim:O2/atom',focus='s07-sim',note='One oxygen atom has a mass of 15.999 u; one mole of O atoms, 15.999 g.'),
  dict(hide='s07-c0',show='s07-pred',stage='s07-sim:O2/atom',note='Prediction: oxygen gas is O₂. One mole of it has what mass? Collect answers. Misconception to listen for: "oxygen gas is 16.00 g/mol".'),
  dict(hide='s07-pred',show='s07-c1',stage='s07-sim:O2/molecule',note='Two atoms in every molecule: 2 × 15.999 = 31.998, shown as 32.00 g/mol. The builder row: O, 2, × 15.999, = 31.998.'),
  dict(show='s07-c2',stage='s07-sim:O2/seven',note='Seven diatomic elements: H₂, N₂, O₂, F₂, Cl₂, Br₂, I₂. Their gases are molecules of two atoms.'),
  dict(hide='s07-c1',show='s07-c3',stage='s07-sim:O2/name',note='Always name the particle: O atoms 15.999 g/mol, O₂ molecules 32.00 g/mol.'),
  dict(hide='s07-c2',show='s07-rule',note='Students copy the rule card.'),
  dict(hide=['s07-c3','s07-rule'],show='s07-check',stage='s07-sim:O2/seven',note='Hands up for A, B or C. The seven diatomic elements stay on screen; N₂ is lit.'),
  dict(show='s07-ans',cls={'s07-a':'right','s07-check':'done'},note='A is right: 2 × 14.007 = 28.014, shown as 28.01 g/mol. B (14.007 g/mol): that is one mole of N atoms; nitrogen gas is N₂, so double it. C (14 g/mol): that is one atom and a mass number; use 14.007, twice.')]))
# ---------- 8 the molar mass of a compound
S.append(slide('s08','t-concept cw','The molar mass of a compound','Molar mass','Reading §5.2.1',f'''    <div class="sim" id="s08-sim" data-sim="molarBuilder" aria-label="A water molecule, its formula with the subscript ringed, and the builder table: count, multiply, add."></div>
    <div class="col acc">
{card('s08-c0','Water',f'Water, {H2O}: two H atoms and one O atom.','water')}
{pred('s08-pred','How can we find the mass of one mole of water?')}
{card('s08-c1','Count','Count: the subscripts give H 2 and O 1.','count')}
{card('s08-c2','Multiply','Multiply each count by its atomic mass.','multiply')}
{card('s08-c3','Add','Add: 2.016 + 15.999 = 18.015, shown as 18.02&nbsp;g/mol.','add')}
{card('s08-c4','Not 10','Not 1 + 1 + 8 = 10. Atomic numbers count protons, not mass.','not 10')}
{rule('s08-rule','Count each kind of atom. Multiply by its atomic mass. Then add.')}
{check('s08','Where do the masses for a molar mass come from?',['the table\'s average atomic masses','the mass numbers of common isotopes','the atomic numbers'],True,'A. They are averages over each element\'s natural isotopes.','A',
  ['The table\'s averages, such as 1.008 and 15.999.','Mass numbers are whole-number counts of protons and neutrons.','The atomic number counts protons, not mass.'])}
    </div>''',
 'Reading §5.2.1: a compound\'s molar mass is the sum of the molar masses of the atoms in its formula; each subscript gives the number of atoms; no subscript means one. "Multiply each element\'s atomic mass by its number of atoms, then add." Never from the atomic numbers or the mass numbers.',
 [dict(show='s08-c0',stage='s08-sim:H2O/formula',focus='s08-sim',note='Water: the subscript 2 is ringed; no subscript after O means one. The table is empty.'),
  dict(show='s08-pred',stage='s08-sim:H2O/formula',note='Prediction: how can we find the mass of one mole of water? Collect ideas. Misconception to listen for: "add the atomic numbers".'),
  dict(hide=['s08-c0','s08-pred'],show='s08-c1',stage='s08-sim:H2O/count',note='Count from the formula: H 2, O 1.'),
  dict(show='s08-c2',stage='s08-sim:H2O/mult',note='Multiply each count by the atomic mass from the table: × 1.008 and × 15.999.'),
  dict(hide='s08-c1',show='s08-c3',stage='s08-sim:H2O/add',note='2 × 1.008 = 2.016; 2.016 + 15.999 = 18.015, shown as 18.02 g/mol. Misconception: "17.01" (one H counted).'),
  dict(hide='s08-c2',show='s08-c4',stage='s08-sim:H2O/wrong',note='1 + 1 + 8 = 10 adds atomic numbers: that counts protons, not mass.'),
  dict(hide='s08-c3',show='s08-rule',note='Students copy the rule card: count, multiply, add.'),
  dict(hide=['s08-c4','s08-rule'],show='s08-check',stage='s08-sim:H2O/mult',note='Hands up for A, B or C. The water table shows the multiply step.'),
  dict(show='s08-ans',cls={'s08-a':'right','s08-check':'done'},note='A is right: averages over each element\'s natural isotopes. B (mass numbers): mass numbers are whole-number counts of protons and neutrons. C (atomic numbers): the atomic number counts protons, not mass.')]))
# ---------- 9 build a molar mass
S.append(slide('s09','t-concept cw','Build a molar mass','Molar mass','Reading §5.2.1',f'''    <div class="sim" id="s09-sim" data-sim="molarBuilder" aria-label="The glucose formula card and the builder table; then carbon dioxide."></div>
    <div class="col acc">
{card('s09-c0','Glucose',f'Glucose, {GLU}, is a sugar in sports drinks.','glucose')}
{pred('s09-pred','Which element adds the most mass?')}
{card('s09-c1','Count','Count: 6 C, 12 H and 6 O.','count')}
{card('s09-c2','Multiply','Multiply: 72.066, 12.096 and 95.994.','multiply')}
{card('s09-c3','Add','Add: 180.156, shown as 180.16&nbsp;g/mol. Oxygen and carbon carry most of it.','add')}
{card('s09-rule','How we write it',f'How we write molar masses: an element as the table prints it, Na 22.990. A compound or a diatomic element to two decimals: {H2O} 18.02, {O2} 32.00.','how we write it','rule reg')}
{check('s09','What is the molar mass of carbon dioxide, '+CO2+'?',['44.01&nbsp;g/mol','28.01&nbsp;g/mol','22&nbsp;g/mol'],False,'A. 12.011 + 2 × 15.999 = 44.01&nbsp;g/mol.','A',
  ['Both oxygen atoms counted: 44.009, shown as 44.01.','That counts one oxygen atom. The subscript 2 means two.','That adds the atomic numbers 6 + 8 + 8. Use the atomic masses.'])}
    </div>''',
 'Reading §5.2.1 Watch: glucose, C₆H₁₂O₆: 6 × 12.011 = 72.066; 12 × 1.008 = 12.096; 6 × 15.999 = 95.994; sum 180.156, shown as 180.16 g/mol. "Oxygen and carbon carry most of the mass; hydrogen adds only about 12 g/mol." The display rule changes only how a number is shown, not its accuracy. Glucose gets a formula card, no molecule drawing.',
 [dict(show='s09-c0',stage='s09-sim:glu/formula',focus='s09-sim',note='Glucose, a sugar in sports drinks. Each subscript is ringed.'),
  dict(show='s09-pred',stage='s09-sim:glu/formula',note='Prediction: which element adds the most mass? Hands up for C, H, O. Many say H (12 atoms).'),
  dict(hide=['s09-c0','s09-pred'],show='s09-c1',stage='s09-sim:glu/count',note='Count: 6 C, 12 H, 6 O.'),
  dict(show='s09-c2',stage='s09-sim:glu/mult',note='Multiply each count: 6 × 12.011 = 72.066; 12 × 1.008 = 12.096; 6 × 15.999 = 95.994.'),
  dict(hide='s09-c1',show='s09-c3',stage='s09-sim:glu/add',note='72.066 + 12.096 + 95.994 = 180.156, shown as 180.16 g/mol. Oxygen and carbon carry most of the mass, not the 12 H.'),
  dict(hide='s09-c2',show='s09-rule',note='The display rule: an element as the table prints it (Na 22.990); a compound or a diatomic element to two decimals (H₂O 18.02, O₂ 32.00). It changes how a number is shown, not its accuracy.'),
  dict(hide=['s09-c3','s09-rule'],show='s09-check',stage='s09-sim:CO2/formula',note='Hands up for A, B or C. The CO₂ molecule and its formula; the table is empty.'),
  dict(show='s09-ans',stage='s09-sim:CO2/add',cls={'s09-a':'right','s09-check':'done'},note='A is right: 12.011 + 2 × 15.999 = 44.009, shown as 44.01 g/mol. B (28.01 g/mol): that counts one oxygen atom; the subscript 2 means two. C (22 g/mol): that adds the atomic numbers 6 + 8 + 8; use the atomic masses.')]))
# ---------- 10 parentheses
S.append(slide('s10','t-concept cw','Parentheses multiply the group','Molar mass','Reading §5.2.1',f'''    <div class="leftcol"><div class="sim" id="s10-sim" data-sim="molarBuilder" aria-label="The formula of ammonium sulfate with its group boxed and the 2 ringed; two ammonium ions and a sulfate ion; the builder table."></div><p class="simcap" id="s10-cap" data-zoom="caption">{CAP}</p></div>
    <div class="col acc">
{card('s10-c0','Ammonium sulfate',f'Ammonium sulfate, {AS}, is a common fertilizer.','ammonium sulfate')}
{card('s10-c1','The ions',f'Two ammonium ions, {NH4}, and one sulfate ion, {SO4}.','the ions')}
{pred('s10-pred','How many H atoms are in one formula unit?')}
{card('s10-c2','Count','The 2 multiplies everything inside: 2 N and 8 H. Then 1 S and 4 O.','count')}
{card('s10-c3','Add','28.014 + 8.064 + 32.06 + 63.996 = 132.13&nbsp;g/mol.','add')}
{card('s10-c4','Wrong totals','One group only gives 114.10. Doubling only N gives 128.10.','wrong totals')}
{rule('s10-rule','A subscript after a parenthesis multiplies the group. Count each atom in it that many times.')}
{check('s10','In '+CAOH2+', what does the 2 after the parenthesis multiply?',['O and H: two hydroxide ions','the H only','the Ca'],True,'A. 1 Ca, 2 O and 2 H: 74.09&nbsp;g/mol.','A',
  ['Everything inside is doubled: 2 O and 2 H.','The subscript multiplies everything inside, the O as well.','The subscript belongs to the group, not to calcium.'])}
    </div>''',
 'Reading §5.2.1: a polyatomic ion is written in parentheses when there is more than one of it (Lessons 4.2 and 4.3); "a subscript after a parenthesis multiplies everything inside." (NH₄)₂SO₄: N 1 × 2 = 2, H 4 × 2 = 8, S 1, O 4; 132.134, shown as 132.13 g/mol. The ions are drawn as in Lesson 4.2: CPK atoms, a dashed outline around each group, one charge badge per group. The caption under the picture says that atom colors show the element: the red O atoms are not cations. Ca(NO₃)₂ (164.09 g/mol) is the warm-up of period 2.',
 [dict(show='s10-c0',stage='s10-sim:NH4SO4/formula',focus='s10-sim',note='Ammonium sulfate, a fertilizer. The group (NH₄) is boxed; the 2 after the parenthesis is ringed.'),
  dict(show='s10-c1',stage='s10-sim:NH4SO4/group',note='Two ammonium ions and one sulfate ion, as in Lesson 4.2: one badge per group. Read the caption: atom colors show the element, not the charge.'),
  dict(hide=['s10-c0','s10-c1'],show='s10-pred',stage='s10-sim:NH4SO4/group',note='Prediction: how many H atoms in one formula unit? Collect numbers. Misconception to listen for: "4", the 2 doubles only the atom beside it.'),
  dict(hide='s10-pred',show='s10-c2',stage='s10-sim:NH4SO4/count',note='The arrows run from the ringed 2 to every atom of the group: N 1 × 2 = 2, H 4 × 2 = 8. Then S 1 and O 4.'),
  dict(show='s10-c3',stage='s10-sim:NH4SO4/add',note='2 × 14.007 = 28.014; 8 × 1.008 = 8.064; 32.06; 4 × 15.999 = 63.996; sum 132.134, shown as 132.13 g/mol.'),
  dict(hide='s10-c2',show='s10-c4',stage='s10-sim:NH4SO4/wrong',note='One ammonium group only gives 114.10; doubling only N gives 128.10. Both are wrong.'),
  dict(hide='s10-c3',show='s10-rule',note='Students copy the rule card.'),
  dict(hide=['s10-c4','s10-rule'],show='s10-check',stage='s10-sim:CaOH2/formula',note='Hands up for A, B or C. Calcium hydroxide: one Ca²⁺ ion and two OH⁻ ions; the table is empty.'),
  dict(show='s10-ans',stage='s10-sim:CaOH2/add',cls={'s10-a':'right','s10-check':'done'},note='A is right: 1 Ca, 2 O, 2 H; 40.078 + 31.998 + 2.016 = 74.092, shown as 74.09 g/mol. B (the H only): the subscript multiplies everything inside, the O as well. C (the Ca): the subscript belongs to the group, not to calcium.')]))
# ---------- 11 formula units in a crystal
S.append(slide('s11','t-concept cw','Formula units in a crystal','Molar mass','Reading §5.2.1',f'''    <div class="leftcol"><div class="sim" id="s11-sim" data-sim="naclUnit" aria-label="A sodium chloride crystal; one formula unit lit; six neighbors; one Na atom and one Cl atom; the electron moves from Na to Cl."></div><p class="simcap blk" id="s11-cap" data-zoom="caption">{CAP}</p></div>
    <div class="col acc">
{card('s11-c0','Sodium chloride','Sodium chloride is a crystal lattice of ions. It has no molecules.','a crystal lattice')}
{card('s11-c1','One formula unit',f'One {NAP} and one {CLM} make one formula unit: a 1&nbsp;:&nbsp;1 ratio.','one formula unit')}
{card('s11-c2','Six neighbors',f'Each {NAP} has six {CLM} neighbors. The pair is not a separate particle.','six neighbors')}
{card('s11-c3','The atoms','Before the crystal: one Na atom and one Cl atom.','the atoms')}
{pred('s11-pred','Na gives an electron to Cl. Does the total mass change?')}
{card('s11-c4','The electron',f'The electron moves from Na to Cl. Now they are {NAP} and {CLM}.','the electron moves')}
{card('s11-c5','The mass','No mass is lost: 22.990 + 35.45 = 58.44&nbsp;g/mol per formula unit.','the mass')}
{rule('s11-rule','Ionic compounds have no molecules. Their molar mass is per formula unit. Add the masses as usual.')}
{check('s11','What does NaCl\'s molar mass, 58.44&nbsp;g/mol, describe?',[f'one mole of formula units, each {NAP} and {CLM}','one mole of NaCl molecules',f'one {NAP} plus one {CLM}, in grams'],True,'A. Per mole of formula units.','A',
  ['Per mole of formula units: one Na⁺ and one Cl⁻ each.','Sodium chloride is a lattice of ions. It has no molecules.','One ion pair is about 9.7 × 10⁻²³ g. 58.44 g is a mole of them.'])}
    </div>''',
 'Reading §5.2.1: an ionic compound has no molecules; NaCl is a crystal lattice of Na⁺ and Cl⁻ ions, and the formula gives the ratio. One Na⁺ and one Cl⁻ make one formula unit, "but they are not a separate particle"; each Na⁺ has six Cl⁻ neighbors. Say "a formula unit of NaCl", never "a molecule of NaCl". The hop is Unit 4\'s (Lesson 4.1, forming ions): "the electron that sodium loses is gained by chlorine", so the formula unit has the same total mass as one Na atom and one Cl atom. The crystal turns a little on each press and holds still between presses. The caption shows while the inset draws the neutral Na and Cl atoms.',
 [dict(show='s11-c0',stage='s11-sim:crystal',focus='s11-sim',note='The NaCl crystal of Unit 4: red + ions and blue − ions. No molecules anywhere.'),
  dict(show='s11-c1',stage='s11-sim:pair',note='One Na⁺ and one neighboring Cl⁻ lit: one formula unit, a 1 : 1 ratio.'),
  dict(hide='s11-c0',show='s11-c2',stage='s11-sim:six',note='One Na⁺ and its six Cl⁻ neighbors lit. The pair is a bookkeeping unit, not a separate particle.'),
  dict(hide='s11-c1',show=['s11-c3','s11-cap'],stage='s11-sim:atoms',note='Before the crystal formed: one Na atom and one Cl atom, as in Lesson 4.1. Read the caption: atom colors show the element, not the charge.'),
  dict(hide=['s11-c2','s11-c3'],show='s11-pred',stage='s11-sim:atoms',note='Prediction: Na gives an electron to Cl. Does the total mass change? Hands up for "more", "less", "the same". Misconception to listen for: "ions have a different mass from their atoms".'),
  dict(hide=['s11-pred','s11-cap'],show='s11-c4',stage='s11-sim:hop',note='The electron moves from the Na atom to the Cl atom; they become Na⁺ and Cl⁻. The electron\'s mass stays inside the formula unit.'),
  dict(show='s11-c5',stage='s11-sim:mass',note='22.990 + 35.45 = 58.44 g/mol per formula unit: the same total as one Na atom and one Cl atom.'),
  dict(hide='s11-c4',show='s11-rule',note='Students copy the rule card.'),
  dict(hide=['s11-c5','s11-rule'],show='s11-check',stage='s11-sim:pair',note='Hands up for A, B or C. The crystal returns with one formula unit lit.'),
  dict(show='s11-ans',cls={'s11-a':'right','s11-check':'done'},note='A is right: molar mass works for formula units just as for molecules, per mole of formula units. B (NaCl molecules): sodium chloride is a lattice of ions; it has no molecules. C (one ion pair, in grams): one ion pair is about 9.7 × 10⁻²³ g; 58.44 g is a mole of them.')]))
# ---------- 12 the one-mole bench (wide; the check in the band)
S.append(slide('s12','t-concept wide','The one-mole bench','One mole of each','Reading §5.2.1',f'''    <div class="sim" id="s12-sim" data-sim="moleBench" data-band="236" aria-label="One mole of copper, aluminum, sodium chloride, sucrose and water, drawn to one scale, with a 10 cm scale bar."></div>
    <div class="ptrow blk" id="s12-row" data-label="the bench"><div class="stack">
      <p class="caprow" id="s12-p0">One mole each of five substances, drawn to the same scale.</p>
      <p class="caprow" id="s12-p1" data-label="the count">Each holds {NA} particles: atoms, formula units or molecules.</p>
      <p class="caprow" id="s12-p2" data-label="predict">Predict: same number of particles. Same mass?</p>
      <p class="caprow" id="s12-p3" data-label="the masses">The masses differ, from 18.02&nbsp;g to 342.30&nbsp;g. The particles differ in mass.</p>
      <p class="caprow" id="s12-p4" data-label="the sizes">Sizes differ too: volume = molar mass ÷ density. Aluminum's cube is bigger, yet lighter.</p>
      <p class="caprow" id="s12-p5" data-label="sucrose">A sucrose molecule has 45 atoms. A mole of sucrose is 342.30&nbsp;g.</p>
      <div class="rulerow reg" id="s12-rule" data-label="rule"><p>One mole of anything holds {NA} particles.</p><p>The masses differ because the particles differ.</p><p>The sizes also depend on density.</p></div>
      <div class="checkrow side" id="s12-check" data-label="check">
        <p class="q" id="s12-q"><span class="tag">Check:</span> Which one-mole sample on the bench has the greatest mass?</p>
        <ol class="opts col1" data-lay="col">{optli('s12',[f'sucrose, {SUC}','copper','the same mass, since each is one mole'],'A',['Same count, and each sucrose molecule has the most mass: 342.30 g.','Copper is densest, so its cube is smallest. Its mole is 63.546 g.','Each is the same number of particles, not the same mass.'])}</ol>
        <div class="af"><p class="ans" id="s12-ans" data-label="answer">A. Sucrose: 342.30&nbsp;g. A sucrose molecule has the most mass.</p><p class="fb" aria-live="polite"></p></div>
      </div>
    </div></div>''',
 'A projector cannot show true size, so the bench is drawn to one scale with a 10 cm scale bar (the reading\'s 3D bench is "at true size"). Each sample holds 6.022 × 10²³ particles: atoms of copper and aluminum, formula units of sodium chloride, molecules of sucrose and water. Sucrose, C₁₂H₂₂O₁₁, is the sugar of the driving question: 342.30 g, "more than five times the mass of a mole of copper atoms". Volume = molar mass ÷ density: copper 63.546 g at 8.96 g/cm³ is a cube 1.92 cm on a side; aluminum has less than half copper\'s molar mass but is much less dense, so its cube is slightly larger, 2.15 cm. Sucrose is drawn as one solid crystal of 215.7 cm³; a heap of grains takes more room. The bench has no gas: the volume of a mole of gas comes in Unit 7.',
 [dict(show=['s12-row','s12-p0'],stage='s12-sim:bench',focus='s12-sim',note='One mole each of copper, aluminum, sodium chloride, sucrose and water, drawn to one scale, with a 10 cm scale bar. Ask: which looks biggest?'),
  dict(hide='s12-p0',show='s12-p1',stage='s12-sim:count',note='Every sample holds 6.022 × 10²³ particles; name each particle: atoms, atoms, formula units, molecules, molecules.'),
  dict(hide='s12-p1',show='s12-p2',stage='s12-sim:count',note='Prediction: same number of particles. Same mass? Hands up for yes and no. Misconception to listen for: "one mole of everything has the same mass".'),
  dict(hide='s12-p2',show='s12-p3',stage='s12-sim:mass',note='The masses differ, from 18.02 g (water) to 342.30 g (sucrose): the particles differ in mass.'),
  dict(hide='s12-p3',show='s12-p4',stage='s12-sim:size',note='Volume = molar mass ÷ density. Copper is dense: 63.546 g fit in a 1.92 cm cube. Aluminum has less than half the mass but a bigger cube, 2.15 cm. Misconception: "copper holds more particles because metals are denser".'),
  dict(hide='s12-p4',show='s12-p5',stage='s12-sim:sugar',note='A sucrose molecule has 45 atoms (12 C, 22 H, 11 O). One mole is 342.30 g, more than five times a mole of copper.'),
  dict(hide='s12-p5',show='s12-rule',note='Students copy the three lines of the rule.'),
  dict(hide='s12-rule',show='s12-check',stage='s12-sim:count',note='Hands up for A, B or C. The bench shows the counts; the masses are not on screen.'),
  dict(show='s12-ans',cls={'s12-a':'right','s12-check':'done'},note='A is right: sucrose, 342.30 g; a sucrose molecule has the most mass. B (copper): copper is densest, so its cube is smallest; its mole is 63.546 g. C (the same mass): each is the same number of particles, not the same mass.')]))
# ---------- 13 one picture
SUMCOLS = [('ic-avgbox','element','atoms','read the table','C 12.011&nbsp;g/mol','0 0 104 100'),
           ('ic-diatomic','diatomic element','molecules','double the atomic mass',O2+' 32.00&nbsp;g/mol','0 0 104 100'),
           ('ic-water','molecular compound','molecules','count, multiply, add',H2O+' 18.02&nbsp;g/mol','0 0 104 100'),
           ('ic-funit','ionic compound','formula units','the same; a parenthesis multiplies its group',AS+' 132.13&nbsp;g/mol','0 0 100 100')]
def scol(n, ic, name, part, do, ex, vb):
    return (f'      <div class="g4col" id="s13-k{n}" data-zoom="column" data-label="{name}"><div class="colh slot"><div class="colin" data-b="s13-c{n}">{use(ic,"Icon: "+name,"",vb)}<p class="lbl">{name}</p></div></div>'
            f'<p class="cell slot lbl"><span data-b="s13-c{n}">{part}</span></p><p class="cell slot lbl"><span data-b="s13-c{n}">{do}</span></p><p class="cell slot lbl"><span data-b="s13-c{n}">{ex}</span></p></div>')
S.append(slide('s13','t-summary s4','One picture: four kinds of molar mass','Summary','Reading §5.2.1',f'''    <div class="g4" id="s13-tbl">
      <div class="g4rh" id="s13-rh" data-zoom="column" data-label="the rows"><span></span><p class="rh">Particle</p><p class="rh">Do this</p><p class="rh">Example</p></div>
{chr(10).join(scol(k+1,*c) for k,c in enumerate(SUMCOLS))}
    </div>
    <div class="acc s4b">
      <p class="line" id="s13-thread" data-label="the thread">Read the table. Add the formula. Weigh it out.</p>
      <div class="qrow" id="s13-w" data-label="write 90 s"><div><ol class="frames"><li>Molar mass is <span class="gap"></span>. To find it from a formula, <span class="gap"></span>.</li></ol><p class="bank"><b>Word bank:</b> <span>the mass of one mole</span> <span>g/mol</span> <span>count the atoms</span> <span>multiply</span> <span>add</span></p></div><div class="timer"></div></div>
    </div>''',
 'One picture closes period 1. Students copy the four columns as one diagram. NaCl (58.44 g/mol) is the other ionic example. Period 1 ends here: collect three notebooks as a quick check before period 2.',
 [dict(note='The empty table. Ask: which kinds of substances did we find molar masses for today?'),
  dict(show='s13-c1',note='An element: atoms; read the table. Carbon 12.011 g/mol.'),
  dict(show='s13-c2',note='A diatomic element: molecules of two atoms; double the atomic mass. O₂ 32.00 g/mol.'),
  dict(show='s13-c3',note='A molecular compound: molecules; count, multiply, add. H₂O 18.02 g/mol.'),
  dict(show='s13-c4',note='An ionic compound: formula units; the same steps, and a parenthesis multiplies its group. (NH₄)₂SO₄ 132.13 g/mol.'),
  dict(show='s13-thread',note='The thread line, said together: read the table, add the formula, weigh it out.'),
  dict(hide='s13-thread',show='s13-w',timer=90,note='Ninety seconds of writing with the frame and the word bank. End of period 1.')]))
# ---------- 14 warm-up
S.append(slide('s14','t-turn two','Warm-up','Warm-up, period 2','Reading §5.2.1',f'''    <div class="qrow">
      <div class="card"><p>Answer in your notebook.</p></div>
      <div class="timer"></div>
    </div>
    <table class="tbl fill" id="s14-tbl">
      <thead><tr><th>Question</th><th>Answer</th></tr></thead>
      <tbody>
        <tr><td>What is the molar mass of<br>calcium nitrate, {CANO32}?</td><td class="slot"><span data-b="s14-a1" data-label="answer 1">164.09&nbsp;g/mol<br><span class="why">40.078 + 2 × 14.007 + 6 × 15.999</span></span></td></tr>
        <tr><td>Why is carbon's molar mass<br>12.011&nbsp;g/mol, not 12?</td><td class="slot"><span data-b="s14-a2" data-label="answer 2">Natural carbon is a mix of isotopes.<br>The table gives the average.</span></td></tr>
        <tr><td>What is the mass of {NA}<br>formula units of NaCl?</td><td class="slot"><span data-b="s14-a3" data-label="answer 3">58.44&nbsp;g, one mole<br>of formula units</span></td></tr>
      </tbody>
    </table>''',
 'Period 2 starts here. The three questions retrieve 5.2.1. The reading\'s wrong answers for Ca(NO₃)₂ are 102.08 (one nitrate group) and 116.09.',
 [dict(note='Students read the questions while you take attendance.'),
  dict(timer=90,label='timer 90 s',note='Ninety seconds. Students answer in the notebook.'),
  dict(show='s14-a1',note='40.078 + 2 × 14.007 + 6 × 15.999 = 164.086, shown as 164.09 g/mol. Misconceptions: 102.08 (one nitrate group) and 116.09 (only N doubled).'),
  dict(show='s14-a2',note='Natural carbon is a mix of isotopes, about 1.1% carbon-13; the table gives the average.'),
  dict(show='s14-a3',note='6.022 × 10²³ formula units is one mole: 58.44 g of NaCl.')]))
# ---------- 15 the mass of one atom
S.append(slide('s15','t-concept cw','The mass of one atom','From u to grams','Reading §5.2.2',f'''    <div class="sim" id="s15-sim" data-sim="atomToMole" aria-label="One carbon-12 atom; one u as one twelfth of it; one gram in u."></div>
    <div class="col acc">
{card('s15-c0','One atom','One carbon-12 atom has a mass of exactly 12&nbsp;u.','one atom')}
{card('s15-c1','One u',f'One u is one twelfth of a carbon-12 atom: {UG}.','one u')}
{pred('s15-pred','How many u make one gram?')}
{card('s15-c2','One gram',f'1&nbsp;g ÷ {UG} per u = {NA}&nbsp;u.','one gram')}
{card('s15-c3','Avogadro\'s number','That is Avogadro\'s number again.','Avogadro\'s number')}
{rule('s15-rule',f'One u is {UG}. So one gram is {NA}&nbsp;u.')}
{check('s15','How many atomic mass units make one gram?',[NA+'&nbsp;u','1.6605&nbsp;×&nbsp;10<sup>−24</sup>&nbsp;u','12&nbsp;u'],False,f'A. 1&nbsp;g ÷ {UG} per u = {NA}&nbsp;u.','A',
  ['One gram holds 6.022 × 10²³ u: Avogadro\'s number.','That is the mass of 1 u in grams. Divide 1 g by it.','12 u is the mass of one carbon-12 atom.'])}
    </div>''',
 'Reading §5.2.2: Lesson 2.2 gave 1 u = 1.6605 × 10⁻²⁷ kg = 1.6605 × 10⁻²⁴ g. "1 g ÷ 1.6605 × 10⁻²⁴ g per u = 6.022 × 10²³ u. That is Avogadro\'s number." The sliced disc is an illustration of one twelfth, not a picture of an atom. Misconception: "grams and atomic mass units are the same unit" (1 u is about 1.66 × 10⁻²⁴ g).',
 [dict(show='s15-c0',stage='s15-sim:one',focus='s15-sim',note='One carbon-12 atom: exactly 12 u. The u is the atomic mass unit.'),
  dict(show='s15-c1',stage='s15-sim:u',note='One u is one twelfth of a carbon-12 atom (the glossary): 1.6605 × 10⁻²⁴ g. The disc is only an illustration.'),
  dict(hide=['s15-c0','s15-c1'],show='s15-pred',stage='s15-sim:u',note='Prediction: how many u make one gram? Collect guesses: a thousand? a million? more?'),
  dict(hide='s15-pred',show='s15-c2',stage='s15-sim:gram',note='Divide: 1 g ÷ 1.6605 × 10⁻²⁴ g per u = 6.022 × 10²³ u.'),
  dict(show='s15-c3',stage='s15-sim:avogadro',note='The same number as Lesson 5.1\'s mole: Avogadro\'s number.'),
  dict(hide='s15-c2',show='s15-rule',note='Students copy the rule card (reading §5.2.2).'),
  dict(hide=['s15-c3','s15-rule'],show='s15-check',stage='s15-sim:u',note='Hands up for A, B or C. The u and its mass in grams stay on screen.'),
  dict(show='s15-ans',cls={'s15-a':'right','s15-check':'done'},note='A is right: 1 g ÷ 1.6605 × 10⁻²⁴ g per u = 6.022 × 10²³ u. B (1.6605 × 10⁻²⁴ u): that is the mass of 1 u in grams; divide 1 g by it. C (12 u): 12 u is the mass of one carbon-12 atom.')]))
# ---------- 16 from one atom to one mole
S.append(slide('s16','t-concept cw','From one atom to one mole','From u to grams','Reading §5.2.2',f'''    <div class="sim" id="s16-sim" data-sim="atomToMole" aria-label="One carbon-12 atom, a dozen, a mole; the mass in u becomes the mass in grams."></div>
    <div class="col acc">
{card('s16-c0','One atom','Start with one carbon-12 atom: 12&nbsp;u.','one atom')}
{card('s16-c1','A dozen','A dozen atoms: 12 × 12&nbsp;u = 144&nbsp;u.','a dozen')}
{pred('s16-pred','A mole of these atoms: what mass, in grams?')}
{card('s16-c2','A mole',f'A mole: {NA} × 12&nbsp;u = 7.226&nbsp;×&nbsp;10<sup>24</sup>&nbsp;u.','a mole')}
{card('s16-c3','Grams',f'Divide by {NA}&nbsp;u per gram: 12.00&nbsp;g.','grams')}
{card('s16-c4','The match','One atom: 12&nbsp;u. One mole: 12&nbsp;g. The same number.','the match')}
{card('s16-c5','Not a coincidence',f'Not a coincidence: the mole was chosen so that {NA}&nbsp;u is 1&nbsp;g.','not a coincidence')}
{rule('s16-rule',f'Molar mass in g/mol has the same number as one particle\'s mass in u. One gram is {NA}&nbsp;u.')}
{check('s16','One carbon-12 atom has a mass of 12&nbsp;u. What is the mass of one mole of them?',['12&nbsp;g','12&nbsp;u','7.2&nbsp;×&nbsp;10<sup>24</sup>&nbsp;g'],False,f'A. {NA} atoms × 12&nbsp;u = 7.226&nbsp;×&nbsp;10<sup>24</sup>&nbsp;u, which is 12&nbsp;g.','A',
  ['Same number, now in grams: 12 g.','12 u is one atom. A mole holds 6.022 × 10²³ atoms.','That forgets to change u into grams. 7.2 × 10²⁴ is in u.'])}
    </div>''',
 'Reading §5.2.2 Key idea: "The molar mass of a substance in g/mol has the same number as the average mass of one of its particles in u, because one gram is 6.022 × 10²³ u." The dozen of slide 2 returns: a dozen has 12 times the mass of one; a mole, 6.022 × 10²³ times. Lesson 4.5 compared boiling points of substances "whose molar masses are close". '
 '<b>Honors (notes only, never assessed).</b> Is it exactly the same number? Before 2019 the match was exact by definition (12 g of carbon-12). Since May 20, 2019 the mole fixes the Avogadro constant while the u is still one twelfth of a carbon-12 atom, so the two need not agree exactly. The molar mass constant is now measured: CODATA 2022, 1.000 000 001 05 g/mol, about one part in a billion from 1, "so chemists still write 1 u ↔ 1 g/mol".',
 [dict(show='s16-c0',stage='s16-sim:one',focus='s16-sim',note='One carbon-12 atom: 12 u.'),
  dict(show='s16-c1',stage='s16-sim:dozen',note='A dozen atoms in a carton: 12 × 12 u = 144 u, like the dozen of slide 2.'),
  dict(hide=['s16-c0','s16-c1'],show='s16-pred',stage='s16-sim:dozen',note='Prediction: a mole of these atoms, what mass in grams? Misconception to listen for: "7.2 × 10²⁴ g" (u never changed into grams).'),
  dict(hide='s16-pred',show='s16-c2',stage='s16-sim:mole',note='6.022 × 10²³ × 12 u = 7.226 × 10²⁴ u.'),
  dict(show='s16-c3',stage='s16-sim:grams',note='7.226 × 10²⁴ u ÷ 6.022 × 10²³ u per gram = 12.00 g.'),
  dict(hide='s16-c2',show='s16-c4',stage='s16-sim:match',note='One atom: 12 u; one mole: 12 g. Carbon: 12.011 u and 12.011 g/mol; water: 18.02 u and 18.02 g/mol.'),
  dict(hide='s16-c3',show='s16-c5',note='Blueprint misconception: "the match is a coincidence". It is not: the mole was chosen so that 6.022 × 10²³ u is 1 g.'),
  dict(hide='s16-c4',show='s16-rule',note='Students copy the rule card (reading §5.2.2 Key idea).'),
  dict(hide=['s16-c5','s16-rule'],show='s16-check',stage='s16-sim:one',note='Hands up for A, B or C. One carbon-12 atom, 12 u.'),
  dict(show='s16-ans',cls={'s16-a':'right','s16-check':'done'},note='A is right: 6.022 × 10²³ atoms × 12 u = 7.226 × 10²⁴ u, which is 12 g. B (12 u): 12 u is one atom; a mole holds 6.022 × 10²³ atoms. C (7.2 × 10²⁴ g): that forgets to change u into grams; 7.2 × 10²⁴ is in u.')]))
# ---------- 17 grams to moles
S.append(slide('s17','t-concept cw','Grams to moles','Grams and moles','Reading §5.2.3',f'''    <div class="sim" id="s17-sim" data-sim="massMap" aria-label="A map: grams, moles and particles; the molar mass is the bridge from grams to moles."></div>
    <div class="col acc">
{card('s17-c0','The map','A balance gives grams. Molar mass is the bridge to moles.','the map')}
{card('s17-c1','Two forms','1&nbsp;mol of water is 18.02&nbsp;g. So 1&nbsp;mol / 18.02&nbsp;g equals one, and so does 18.02&nbsp;g / 1&nbsp;mol.','two forms')}
{pred('s17-pred','36.0&nbsp;g of water. More or less than one mole?')}
{card('s17-c2','Setup','36.0&nbsp;g × 1&nbsp;mol / 18.02&nbsp;g. Grams go on the bottom.','setup')}
{card('s17-c3','Cancel','Grams cancel. Moles remain.','cancel')}
{card('s17-c4','Result',f'2.00&nbsp;mol of {H2O}. 36.0&nbsp;g is twice 18.02&nbsp;g.','result')}
{card('s17-c5','The formula','n = m / M: moles = grams ÷ molar mass.','n = m / M')}
{rule('s17-rule','To change grams into moles, divide by the molar mass. Choose the factor with grams on the bottom.')}
{check('s17','How many moles are in 100.0&nbsp;g of calcium carbonate, '+CACO3+' (100.09&nbsp;g/mol)?',['0.9991&nbsp;mol','10,009&nbsp;mol','1.001&nbsp;mol'],False,'A. 100.0&nbsp;g ÷ 100.09&nbsp;g/mol = 0.9991&nbsp;mol of '+CACO3+', just under one mole.','A',
  ['Divide by the molar mass: just under one mole.','That multiplies by the molar mass. Grams to moles means dividing.','That divides 100.09 by 100.0, the wrong way round.'])}
    </div>''',
 'Reading §5.2.3: molar mass links the mass a balance measures to the amount in moles; n = m / M. A conversion factor is a fraction equal to one: 1 mol H₂O and 18.02 g H₂O are the same amount, so both 1 mol / 18.02 g and 18.02 g / 1 mol equal one. "Choose the factor whose bottom unit cancels the unit you have." Quick check: a sample lighter than one mole\'s mass is less than one mole.',
 [dict(show='s17-c0',stage='s17-sim:map',focus='s17-sim',note='The map: grams (amber), moles (teal), particles (violet, faded: Lesson 5.1). The gray bridge is the molar mass.'),
  dict(show='s17-c1',stage='s17-sim:H2O/factors',note='Water\'s two factors, each equal to one: 1 mol / 18.02 g and 18.02 g / 1 mol.'),
  dict(hide=['s17-c0','s17-c1'],show='s17-pred',stage='s17-sim:H2O/given',note='Prediction: 36.0 g of water, more or less than one mole? Hands up. Misconception to listen for: "multiply to find moles".'),
  dict(hide='s17-pred',show='s17-c2',stage='s17-sim:H2O/setup',note='Write the factor with grams on the bottom: 36.0 g × 1 mol / 18.02 g.'),
  dict(show='s17-c3',stage='s17-sim:H2O/cancel',note='Grams cancel (struck in red); moles remain (circled).'),
  dict(hide='s17-c2',show='s17-c4',stage='s17-sim:H2O/result',note='2.00 mol of H₂O. Check: 36.0 g is twice 18.02 g, so two moles.'),
  dict(hide='s17-c3',show='s17-c5',note='The same step as a formula: n = m / M, moles = grams ÷ molar mass.'),
  dict(hide='s17-c4',show='s17-rule',note='Students copy the rule card.'),
  dict(hide=['s17-c5','s17-rule'],show='s17-check',stage='s17-sim:CaCO3/given',note='Hands up for A, B or C. 100.0 g of calcium carbonate on the grams station; the bridge 100.09 g/mol.'),
  dict(show='s17-ans',stage='s17-sim:CaCO3/result',cls={'s17-a':'right','s17-check':'done'},note='A is right: 100.0 g ÷ 100.09 g/mol = 0.9991 mol of CaCO₃, just under one mole. B (10,009 mol): that multiplies by the molar mass; grams to moles means dividing. C (1.001 mol): that divides 100.09 by 100.0, the wrong way round.')]))
# ---------- 18 moles to grams
S.append(slide('s18','t-concept cw','Moles to grams','Grams and moles','Reading §5.2.3',f'''    <div class="sim" id="s18-sim" data-sim="massMap" aria-label="The map again: from moles to grams; the factor turned over."></div>
    <div class="col acc">
{card('s18-c0','Sodium chloride','0.250&nbsp;mol of sodium chloride. What mass?','sodium chloride')}
{pred('s18-pred','Multiply or divide by 58.44&nbsp;g/mol?')}
{card('s18-c1','Setup','Turn the factor over: × 58.44&nbsp;g / 1&nbsp;mol.','setup')}
{card('s18-c2','Cancel','The unit mol cancels. Grams remain.','cancel')}
{card('s18-c3','Result','14.6&nbsp;g. A quarter of a mole is about a quarter of 58&nbsp;g.','result')}
{pred('s18-pred2',f'3.00&nbsp;mol of oxygen gas, {O2}. Use 15.999 or 32.00?')}
{card('s18-c4','Oxygen gas','3.00&nbsp;mol × 32.00&nbsp;g/mol = 96.0&nbsp;g. With 15.999, only half.','oxygen gas')}
{card('s18-c5','One mole','To weigh out one mole: copper 63.546&nbsp;g, sucrose 342.30&nbsp;g.','one mole')}
{rule('s18-rule','To change moles into grams, multiply by the molar mass (m = n × M). To weigh out one mole, weigh the molar mass in grams.')}
{check('s18','What is the mass of 2.00&nbsp;mol of water (18.02&nbsp;g/mol)?',['36.0&nbsp;g','9.01&nbsp;g','0.111&nbsp;g'],False,'A. 2.00&nbsp;mol × 18.02&nbsp;g/mol = 36.0&nbsp;g of water.','A',
  ['Multiply: mol cancels, grams remain.','That divides 18.02 by 2.00. Moles to grams means multiplying.','That divides 2.00 by 18.02. Multiply so that mol cancels.'])}
    </div>''',
 'Reading §5.2.3: "turn the factor over: m = n × M. Moles times grams per mole gives grams, because mol cancels. This is how a chemist answers the driving question: to weigh out one mole of any substance, add up its molar mass from the formula and put that many grams on the balance." The diatomic warning: 3.00 mol of O₂ × 32.00 g/mol = 96.0 g; 15.999 g/mol would give the mass of three moles of oxygen atoms, half as much.',
 [dict(show='s18-c0',stage='s18-sim:NaClm/given',focus='s18-sim',note='0.250 mol of sodium chloride on the moles station. What mass?'),
  dict(show='s18-pred',stage='s18-sim:NaClm/given',note='Prediction: multiply or divide by 58.44 g/mol? Hands up for each.'),
  dict(hide=['s18-c0','s18-pred'],show='s18-c1',stage='s18-sim:NaClm/setup',note='Turn the factor over: 58.44 g over 1 mol, so mol is on the bottom.'),
  dict(show='s18-c2',stage='s18-sim:NaClm/cancel',note='mol cancels (struck in red); grams remain (circled).'),
  dict(hide='s18-c1',show='s18-c3',stage='s18-sim:NaClm/result',note='14.6 g of NaCl. A quarter of a mole is about a quarter of 58 g.'),
  dict(hide=['s18-c2','s18-c3'],show='s18-pred2',stage='s18-sim:O2m/setup',note='Prediction: 3.00 mol of oxygen gas, O₂. Use 15.999 or 32.00 g/mol? Misconception to listen for: "15.999, oxygen is 16".'),
  dict(hide='s18-pred2',show='s18-c4',stage='s18-sim:O2m/result',note='3.00 mol × 32.00 g/mol = 96.0 g. With 15.999 you get 48.0 g: the mass of oxygen atoms, half as much.'),
  dict(show='s18-c5',stage='s18-sim:one',note='The answer to the driving question: to weigh out one mole, weigh the molar mass in grams. Copper 63.546 g; sucrose 342.30 g.'),
  dict(hide='s18-c4',show='s18-rule',note='Students copy the rule card.'),
  dict(hide=['s18-c5','s18-rule'],show='s18-check',stage='s18-sim:H2Om/given',note='Hands up for A, B or C. 2.00 mol of water on the moles station; the bridge 18.02 g/mol.'),
  dict(show='s18-ans',stage='s18-sim:H2Om/result',cls={'s18-a':'right','s18-check':'done'},note='A is right: 2.00 mol × 18.02 g/mol = 36.0 g of water. B (9.01 g): that divides 18.02 by 2.00; moles to grams means multiplying. C (0.111 g): that divides 2.00 by 18.02; multiply so that mol cancels.')]))
# ---------- 19 I do, we do, you do
S.append(slide('s19','t-example x52','Convert: I do, we do, you do','Grams and moles','Reading §5.2.3',f'''    <div class="sim" id="s19-sim" data-sim="massMap" aria-label="The grams and moles map for dry ice and for glucose."></div>
    <div class="acc">
      <div class="card stepscard" id="s19-steps" data-label="steps"><p class="tag">Steps</p><ol class="steps">
        <li><span class="k">Given</span><span>the number, its unit, the substance</span></li>
        <li><span class="k">Factor</span><span>the molar mass, from the formula</span></li>
        <li><span class="k">Setup</span><span>the unit to cancel goes below</span></li>
        <li><span class="k">Result</span><span>name the substance</span></li>
        <li><span class="k">Check</span><span>compare with one mole</span></li></ol></div>
{card('s19-i','I do: dry ice, 88.0 g of '+CO2,'2.00&nbsp;mol of '+CO2+'. 88.0&nbsp;g is twice 44.01&nbsp;g.','I do')}
{card('s19-w','We do: 0.500 mol of glucose','90.1&nbsp;g of glucose. Half a mole is half of 180.16&nbsp;g.','we do')}
      <div class="qrow yq" id="s19-yq" data-label="you do"><div class="card"><p class="tag">You do</p><p>Find each molar mass from the formula first.</p></div><div class="timer"></div></div>
      <table class="tbl compact yd" id="s19-yd" data-label="you do table"><tbody>
        <tr><td>10.0&nbsp;g of table salt,<br>NaCl → moles</td><td class="slot"><span data-b="s19-a1" data-label="answer 1">0.171&nbsp;mol. <span class="why">Less than 58.44&nbsp;g, so less than one mole.</span></span></td></tr>
        <tr><td>5.0&nbsp;g of water<br>→ moles</td><td class="slot"><span data-b="s19-a2" data-label="answer 2">0.28&nbsp;mol. <span class="why">Less than 18.02&nbsp;g, so less than one mole.</span></span></td></tr>
        <tr><td>0.500&nbsp;mol of {CAOH2}<br>→ grams</td><td class="slot"><span data-b="s19-a3" data-label="answer 3">37.0&nbsp;g. <span class="why">Half of 74.09&nbsp;g.</span></span></td></tr>
      </tbody></table>
    </div>''',
 'The reading\'s worked examples: dry ice, 88.0 g × 1 mol / 44.01 g = 2.00 mol of CO₂ (I do); 0.500 mol of glucose × 180.16 g/mol = 90.1 g (we do). You do (no molar masses given: find each from the formula first): 10.0 g ÷ 58.44 g/mol = 0.171 mol of NaCl; 5.0 g ÷ 18.02 g/mol = 0.28 mol of water (not "90 mol"); 0.500 mol × 74.09 g/mol = 37.0 g of Ca(OH)₂. Circulate; look for multiplying where dividing is needed, and for 15.999 used for O₂.',
 [dict(show=['s19-steps','s19-i'],stage='s19-sim:CO2g/given',focus='s19-sim',note='The steps of every conversion (the reading\'s form): Given, Factor, Setup, Result, Check. I do: a block of dry ice, 88.0 g of CO₂, to moles. Think aloud: the molar mass from the formula is 44.01 g/mol.'),
  dict(stage='s19-sim:CO2g/setup',label='setup',note='The given is in grams, so grams go on the bottom: 88.0 g × 1 mol / 44.01 g.'),
  dict(stage='s19-sim:CO2g/cancel',label='cancel',note='Grams cancel; moles remain.'),
  dict(stage='s19-sim:CO2g/result',label='result',note='2.00 mol of CO₂. Check: 88.0 g is twice 44.01 g.'),
  dict(show='s19-w',stage='s19-sim:glu/given',note='We do: 0.500 mol of glucose to grams. Students say the factor before the press: 180.16 g over 1 mol.'),
  dict(stage='s19-sim:glu/setup',label='setup',note='Students say which unit goes on the bottom: mol.'),
  dict(stage='s19-sim:glu/cancel',label='cancel',note='Students say which unit cancels: mol.'),
  dict(stage='s19-sim:glu/result',label='result',note='90.1 g of glucose. Check: half a mole is half of 180.16 g.'),
  dict(hide=['s19-steps','s19-i','s19-w'],show=['s19-yq','s19-yd'],timer=180,label='you do, 3 min',note='You do: three conversions in the notebook, three minutes. Read the rows aloud. No molar masses are given: find each from the formula first. Circulate.'),
  dict(show='s19-a1',note='10.0 g ÷ 58.44 g/mol = 0.171 mol of NaCl: less than 58.44 g, so less than one mole.'),
  dict(show='s19-a2',note='5.0 g ÷ 18.02 g/mol = 0.28 mol of water. The error "90 mol" multiplies; a 5 g sample is far less than one mole.'),
  dict(show='s19-a3',note='0.500 mol × 74.09 g/mol = 37.0 g of Ca(OH)₂: half of 74.09 g.')]))
# ---------- 20 checkpoint routine
steps = [('Think · 30 s','alone, no talking'),('Talk · 60 s','tell your partner, then listen'),('Write · 90 s','use the sentence frames'),('Self-check','tick each success criterion'),('Compare','read the sample and fix one line')]
sr = '\n'.join(f'        <li id="s20-s{k+1}"><b class="lbl">{a}</b><span>{b}</span></li>' for k,(a,b) in enumerate(steps))
S.append(slide('s20','t-routine','Checkpoint routine','Checkpoint','Objectives 5.2.1 to 5.2.3',f'''    <div class="card prompt"><p>Each checkpoint uses the same five steps.</p></div>
    {rail('s20')}
    <ol class="steprows">
{sr}
    </ol>''',
 'Routine for slides 21 to 23: think 30 s, talk 60 s, write 90 s, self-check 30 s, compare 45 s.',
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
        <div class="card phase" id="{p}-check" data-label="self-check"><p class="tag">Self-check: did you write that</p><ul class="crit">{cr}</ul></div>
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
G = '<span class="gap"></span>'
S.append(checkpoint('s21','Checkpoint 1','Objective 5.2.1',
  f'A student finds 114.10&nbsp;g/mol for ammonium sulfate, {AS}. What went wrong? Find the right value.',
  'Read the question. Count the atoms in the formula.',
  [f'The student counted only {G} ammonium group.',f'The 2 after the parenthesis multiplies {G}.',f'The molar mass is {G}.'],
  ['one','everything inside','2 N and 8 H','132.13&nbsp;g/mol'],
  ['one group counted?','the subscript multiplies the whole group?','132.13&nbsp;g/mol?'],
  'The student counted only one ammonium group. The 2 multiplies everything inside: 2 N and 8 H. The molar mass is 132.13&nbsp;g/mol.',
  ['Read the prompt aloud. Ask: how many ammonium groups are in the formula? (two).','Compare with the sample. Reading §5.2.1: a subscript after a parenthesis multiplies everything inside; (NH₄)₂SO₄ has 2 N, 8 H, 1 S and 4 O: 132.13 g/mol.'],
  '"the 2 doubles only the H".'))
S.append(checkpoint('s22','Checkpoint 2','Objective 5.2.2',
  'A carbon-12 atom is 12&nbsp;u. One mole of them is 12&nbsp;g. Why do the numbers match?',
  'Read the question. Think of one gram in u.',
  [f'One gram is {G} u.',f'One mole holds {G} atoms.',f'So 12 u per atom becomes {G} per mole.'],
  [NA,'12&nbsp;g','Avogadro\'s number'],
  [f'one gram is {NA}&nbsp;u?',f'a mole is {NA} particles?','the number carries over into grams?'],
  f'One gram is {NA}&nbsp;u. One mole holds {NA} atoms. So 12&nbsp;u per atom becomes 12&nbsp;g per mole.',
  ['Read the prompt aloud. Ask: how many u make one gram? (slide 15).','Compare with the sample. Reading §5.2.2 Key idea: the molar mass in g/mol has the same number as one particle\'s mass in u, because one gram is 6.022 × 10²³ u.'],
  '"it is a coincidence" and "grams and u are the same unit".'))
S.append(checkpoint('s23','Checkpoint 3','Objective 5.2.3',
  'A student finds that 10.0&nbsp;g of sucrose is 3,423&nbsp;mol. Find the error. Then fix it.',
  'Read the question. Is 3,423 mol a sensible answer?',
  [f'The student {G} instead of {G}.',f'10.0&nbsp;g ÷ 342.30&nbsp;g/mol = {G}.',f'One mole of sucrose is 342.30&nbsp;g, so 10.0&nbsp;g is {G}.'],
  ['multiplied','divided','0.0292&nbsp;mol','less than one mole'],
  ['multiplying named as the error?','0.0292&nbsp;mol?','a check against one mole?'],
  'The student multiplied instead of dividing. 10.0&nbsp;g ÷ 342.30&nbsp;g/mol = 0.0292&nbsp;mol. Far less than one mole, as a 10&nbsp;g spoonful should be.',
  ['Read the prompt aloud. Ask: one mole of sucrose is 342.30 g. Can 10.0 g be 3,423 moles?','Compare with the sample. Reading §5.2.3: grams to moles divides by the molar mass; 10.0 g × 342.30 gives 3,423, and dividing the wrong way gives 34.2: both far more than a 10 g spoonful could be.'],
  '"34.2" (the division upside down).'))
# ---------- 24 predictions and exit ticket
def pa(p, n, q, right, reason, lab, letter='B'):
    return f'''      <div class="card check done" id="{p}" data-label="{lab}" data-mode="none"><p class="tag">Question {n}</p><p class="q">{q}</p><ol class="opts" data-lay="row"><li class="opt right"><b>{letter}</b><span>{right}</span></li></ol><p class="reason">{reason}</p></div>'''
S.append(slide('s24','t-routine t-exit','Predictions and exit ticket','Exit ticket','Objectives 5.2.1 to 5.2.3',f'''    <div class="stack">
      <div class="phaseA" id="s24-A" data-label="answers">
        <div class="stack">
{pa('s24-p1',1,Q1,'32.00&nbsp;g','Oxygen gas is '+O2+': two atoms, 2 × 15.999 = 32.00&nbsp;g.','answer 1')}
{pa('s24-p2',2,Q2,'the N and H atoms inside','A subscript after a parenthesis multiplies everything inside: 2 N and 8 H.','answer 2')}
{pa('s24-p3',3,Q3,'divide by the molar mass','Grams go on the bottom of the factor, so grams cancel.','answer 3')}
        </div>
        <p class="handsup">Hands up if you predicted this.</p>
      </div>
      <div class="phaseB" id="s24-B" data-label="exit ticket">
        <div class="card prompt reg dq"><p>{DQ1} {DQ2}</p></div>
        <ol class="rail"><li id="s24-r1">Claim</li><li id="s24-r2">Evidence</li><li id="s24-r3">Reasoning</li><li id="s24-r4">Self-check</li><li id="s24-r5">Sample</li></ol>
        <div class="rt-main">
          <div class="acc">
            <div class="card phase" id="s24-fr" data-label="claim"><p class="tag">Write</p><ol class="frames">
              <li id="s24-f1">Claim: To weigh out one mole, a chemist {G}.</li>
              <li id="s24-f2" data-label="evidence">Evidence: The molar mass of a substance is {G}. To find it from a formula, {G}.</li>
              <li id="s24-f3" data-label="reasoning">Reasoning: One mole of copper and one mole of sucrose have different masses because {G}.</li>
            </ol>
            <p class="bank" id="s24-bank"><b>Word bank:</b> <span>molar mass</span> <span>g/mol</span> <span>average atomic mass</span> <span>subscript</span></p><p class="bank" id="s24-bank2"><span>parenthesis</span> <span>formula unit</span> <span>conversion factor</span> <span>density</span></p></div>
            <div class="card" id="s24-check" data-label="self-check"><p class="tag">Self-check: did you write</p><ul class="crit"><li>molar mass, defined in g/mol?</li><li>count, multiply, add?</li><li>weigh the molar mass in grams?</li><li>the particles differ in mass?</li></ul></div>
            <div class="card reg" id="s24-sample" data-label="sample answer"><p class="tag">Sample answer</p><p>To weigh out one mole, weigh its molar mass in grams. Molar mass is the mass of one mole. Add the atomic masses in the formula. Sucrose molecules have more mass than copper atoms.</p></div>
          </div>
          <div class="timer"></div>
        </div>
      </div>
    </div>''',
 'Predictions from slide 4 come back first; students check their letters. Then the CER exit ticket on the driving question, which stays on screen while the sample shows. The sentence starters are the reading\'s, laid out as claim, evidence and reasoning. Collect the exit tickets.',
 [dict(show=['s24-A','s24-p1'],note='Answer 1: 32.00 g. Hands up if you predicted it. Compare with the counts from slide 4. "16.00 g" was one oxygen atom.'),
  dict(hide='s24-p1',show='s24-p2',note='Answer 2: the N and H atoms inside. Ask a student who changed their mind to say why.'),
  dict(hide='s24-p2',show='s24-p3',note='Answer 3: divide by the molar mass. "Multiply" was the common wrong idea.'),
  dict(hide='s24-A',show=['s24-B','s24-fr','s24-f1'],cls={'s24-r1':'now'},note='Exit ticket. Claim first: how does a chemist weigh out one mole?'),
  dict(show='s24-f2',cls={'s24-r1':'done','s24-r2':'now'},note='Evidence: what molar mass is and how to find it from a formula.'),
  dict(show='s24-f3',cls={'s24-r2':'done','s24-r3':'now'},timer=180,label='write 3 min',note='Reasoning: why one mole of copper and one mole of sucrose differ in mass. Three minutes of writing.'),
  dict(show='s24-check',cls={'s24-r3':'done','s24-r4':'now'},note='Self-check with the four criteria.'),
  dict(show='s24-sample',cls={'s24-r4':'done','s24-r5':'now'},note='Compare with the sample. Collect the tickets.')]))
# ---------- 25 rate your learning
T = [('5.2.1','find the molar mass of elements and compounds, even with parentheses.','slides 6 to 13'),('5.2.2','explain why molar mass in g/mol matches one particle\'s mass in u.','slides 15 and 16'),
     ('5.2.3','change grams into moles, and moles into grams.','slides 17 to 19')]
rt = '\n'.join(f'        <li id="s25-t{k+1}"><span><b class="mono lbl">{a}</b> {b}</span><span class="rev">Review: {c}</span></li>' for k,(a,b,c) in enumerate(T))
S.append(slide('s25','t-routine','Rate your learning','Reflect','All objectives',f'''    <div class="scale lbl"><span>1 finger: not yet</span><span>2 fingers: almost</span><span>3 fingers: I can teach it</span></div>
    <p class="tag">I can</p>
    <ol class="rate">
{rt}
    </ol>''',
 'Fingers 1 to 3 for each target. Students below 3 revisit the slides named on the right, then the missions: Molar mass, Grams and moles, The one-mole bench.',
 [dict(note='Explain the scale: 1 not yet, 2 almost, 3 I can teach it.')]+
 [dict(cls=dict([(f's25-t{j+1}','') for j in range(k)]+[(f's25-t{k+1}','now')]),label=f'target {k+1}',note=f'Fingers for target 5.2.{k+1}. Note who shows 1 and point to the review slides.') for k in range(3)]))
# ---------- 26 next
S.append(slide('s26','t-summary tnext','Next','Next','Missions 5.2','''    <div class="mrow">
      <div class="mission card"><svg viewBox="0 0 104 100" role="img" aria-label="Icon: a pan with g/mol"><use href="#ic-molar"/></svg><b>Molar mass</b><span>4 cases</span></div>
      <div class="mission card"><svg viewBox="0 0 100 100" role="img" aria-label="Icon: grams and moles, both ways"><use href="#ic-swap"/></svg><b>Grams and moles</b><span>5 cases</span></div>
      <div class="mission card"><svg viewBox="0 0 100 100" role="img" aria-label="Icon: cubes of different sizes"><use href="#ic-cubes"/></svg><b>The one-mole bench</b><span>3 cases</span></div>
    </div>
    <div class="card"><p class="big">Lesson 5.3 joins grams, moles and particles in one problem.</p></div>''',
 'Missions for Lesson 5.2: Molar mass (4 cases), Grams and moles (5 cases), The one-mole bench (3 cases). Lesson 5.3 joins grams, moles and particles in one calculation (the reading\'s words; the slide says "in one problem" to keep the line at grade 8).',
 [dict(note='Point to the three missions. Preview Lesson 5.3: grams, moles and particles in one calculation.')]))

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
assert '…' not in html, 'no ellipsis character in the deck'
open(OUT, 'w', encoding='utf-8').write(html)
print('slides:', len(S))
