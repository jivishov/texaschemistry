# Generates slides.html: the 22 slides of Lesson 2.2, Inside the atom: particles, isotopes, ions (workshop/plan/2-2.md revision 2,
# section 5; brief 01 section B). Run by build.py 2 2. Helpers copied and adapted from parts/lessons/2-1/gen_slides.py (2.1's pattern;
# lessons never import each other; content22.py is this lesson's own file, shared with gen_scratch.py).
# Each animation is placed only in the rooms the scratch bench proved for its stage (gen_scratch.py ROOMS): the hook (slide 2); the
# launch (slide 3); a wide concept slide's picture over its two-line caption band d1, over its one-line band d0 (the drawn atoms of
# slides 7 and 8), over no band (full: slide 7's mass), beside the 691 px side column (side: slide 6's cards beside helium and the
# collision, slide 12's check beside the meter) or over slide 10's one-row check in its band (ck10); slide 13's summary; the t-example
# picture beside its column (ex: slides 9 and 15).
# A card, a rule card, a prediction with no picture or a check that stands alone covers the picture area, one at a time (2.1's pcover).
# A stage that moves opens at rest on its own frame and plays on the next press: every play's frame follows a frame that shows its host
# at rest, and a host that comes back after a cover gets its new stage on the cover's frame (the runtime sets it there while the host is
# hidden), so it enters at rest.
import json, os, re, sys, html as H
sys.dont_write_bytecode = True
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from content22 import nb_html, optli, checkrow, CK10
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'slides.html')
def js(v): return json.dumps(v, ensure_ascii=False)
# minutes per frame (RULES 9, plan section 8: 0.25 per reveal, 0.5 per prediction, 1 per check, 1 per rule card, 0.5 per answer, timers
# at least their minutes); each slide sums to the plan's minutes (B11) but the checkpoints (3.25: their timers fill 3.0 and every frame
# needs minutes); budget.json holds the sums (period 1 43.75, period 2 25.75)
TIMES = {
 's01':[0.5], 's02':[0.25,0.25,0.5,0.5,1.0,0.5], 's03':[0.25,0.25,0.5,1.0], 's04':[0.5,0.75,0.75], 's05':[0.25,0.5,0.75,0.5,0.5],
 's06':[0.5,0.5,0.25,0.25,0.5,0.25,1.0,0.5,0.25,0.5,1.0,0.5], 's07':[0.25,0.5,0.25,0.5,1.0,0.5,0.25,1.0],
 's08':[0.25,0.5,0.25,1.0,1.0,1.0,0.5,0.5], 's09':[0.25,0.25,0.25,0.25,0.25,0.25,0.25,0.25,0.25,1.0,0.5,0.25],
 's10':[0.25,0.25,0.5,0.25,1.0,0.25,1.0,0.5,0.25], 's11':[0.5,0.25,0.25,1.0,0.5,0.5,0.25],
 's12':[0.25,0.5,0.5,1.0,1.0,0.5,0.5,0.25,1.0], 's13':[0.75,0.75],
 's14':[0.25,1.0,0.5,0.75,0.5], 's15':[0.25,0.25,0.25,0.25,0.25,0.25,0.25,0.25,0.25,1.0,0.5,0.25,0.5], 's16':[0.5,0.1,0.1,0.1,0.1,0.1],
 's17':[0.2,0.5,1,1.5,0.025,0.025], 's18':[0.2,0.5,1,1.5,0.025,0.025], 's19':[0.2,0.5,1,1.5,0.025,0.025],
 's20':[0.5,0.25,0.25,0.5,0.25,3,0.25,0.25,0.25], 's21':[0.75,0.75], 's22':[0.5]}
def frames(sid, fr):
    assert len(TIMES[sid]) == len(fr), (sid, len(TIMES[sid]), len(fr))
    for f, t in zip(fr, TIMES[sid]): f['t'] = t
    # the runtime's cue names the next frame by its first shown block's data-label: containers (hosts, bands, covers, the side column)
    # go after the block the frame is about
    for f in fr:
        if isinstance(f.get('show'), list):
            f['show'] = sorted(f['show'], key=lambda i: bool(re.search(r'-(sim|row|ck|side|cv\d?|cq|tw|col)$', i)))
    rows = ['{' + ','.join(f"{k}:{js(f[k])}" for k in ['show','hide','stage','cls','timer','focus','label','cue','t','note'] if k in f) + '}' for f in fr]
    return f"<script>Deck.frames('{sid}',[\n    " + ',\n    '.join(rows) + "\n  ]);</script>"
# a write-frame blank keeps its punctuation (2.1)
def gapkeep(h):
    return re.sub(r'<span class="gap"></span>([.,;:?!)])', r'<span class="gapk"><span class="gap"></span>\1</span>', h)
def slide(sid, cls, title, sec, ref, body, notes, fr):
    per = '1' if int(sid[1:]) <= 13 else '2'
    body = gapkeep(nb_html(body))
    return f'''<section class="slide {cls}" id="{sid}" data-period="{per}" data-title="{H.escape(title, quote=True)}" data-sec="{sec}" data-ref="{ref}">
  <h2>{title}</h2>
  <div class="body">
{body}
  </div>
  <aside class="notes">{notes}</aside>
  {frames(sid, fr)}
</section>
'''
def check(p, q, opts, col, ans, right, fb, extra='', tag='Check'):
    # 2.1's check(): options stacked (col True), in one row when they fit, else stacked (col False), or 2 x 2 (col 'g22'); fb one feedback line per option, the right one its reason
    L = 'g22' if col == 'g22' else 'col' if col else 'row'
    k = {'g22': ' g22', 'col': ' col1', 'row': ''}[L]
    return f'''      <div class="card check" id="{p}-check" data-label="check">
        <p class="tag">{tag}</p>
        <p class="q" id="{p}-q">{q}</p>{extra}
        <ol class="opts{k}" id="{p}-opts" data-lay="{L}">{optli(p, opts, right, fb)}</ol>
        <div class="af"><p class="ans" id="{p}-ans" data-label="answer">{ans}</p><p class="fb" aria-live="polite"></p></div>
      </div>'''
def use(i, label, cls='', vb='0 0 160 120'):
    return f'<svg class="{cls}" viewBox="{vb}" role="img" aria-label="{label}"><use href="#{i}"/></svg>'
def sim(sid, name, label):
    return f'<div class="sim" id="{sid}" data-sim="{name}" aria-label="{H.escape(label, quote=True)}"></div>'
def ans_note(right, reason, wrong):
    # the answer frame's note: the right option and its reason, then each wrong option with its feedback
    return f'{right} is right: {reason} ' + ' '.join(f'{l} ({o}): {f}' for l, o, f in wrong)
def band(bid, rows, cls='d1'):
    # the caption band under a wide slide's picture: d1 two 44 px lines (124 px), d0 one 40 px line (48 px); one caption row per frame
    cs = ''.join(f'\n      <p class="caprow{(" " + c) if c else ""}" id="{i}" data-label={js(lab)}>{t}</p>' for i, t, lab, c in rows)
    return f'    <div class="ptrow rows {cls}" id="{bid}" data-label="caption"><div class="stack">{cs}\n    </div></div>'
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
def bank(xs, i=None, label=True): return f'<p class="bank"{(" id=" + js(i)) if i else ""}>' + ('<b>Word bank:</b> ' if label else '') + ' '.join(f'<span>{b}</span>' for b in xs) + '</p>'
def rail(p, names=('Think','Talk','Write','Self-check','Compare')):
    return '<ol class="rail">' + ''.join(f'<li id="{p}-r{k+1}">{t}</li>' for k, t in enumerate(names)) + '</ol>'

# the word, particle and mission icons (lesson sprite, new). Colors as plan section 3: positive --cat with "+", negative and electrons
# --an with "−", counts --e; marks inside a fill in the fixed --on-ion ink. No --neu disc here: the neutron's gray enters with slide 6's
# table. The four clicker icons are 2.1's.
def dots():
    import math
    out = []
    for k in range(40):
        a = k * 2.399963; r = 18 + 34 * math.sqrt(k / 40)
        out.append(f'<circle cx="{80 + r * math.cos(a):.1f}" cy="{60 + r * .9 * math.sin(a):.1f}" r="3.5" class="f-an"/>')
    return ''.join(out)
SPRITE = '''<svg class="sprite" aria-hidden="true" style="position:absolute;width:0;height:0;overflow:hidden"><defs>
<radialGradient id="g-cl22" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="var(--an)" stop-opacity=".34"/><stop offset="1" stop-color="var(--an)" stop-opacity="0"/></radialGradient>
<symbol id="ic-next" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M48 30v40l32-20Z" class="f-acc"/></symbol>
<symbol id="ic-back" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M72 30v40L40 50Z" class="f-acc"/></symbol>
<symbol id="ic-blank" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><rect x="34" y="30" width="52" height="34" rx="4" class="f-ink"/><path d="M52 74h16" class="k-ink" stroke-width="5" stroke-linecap="round"/></symbol>
<symbol id="ic-start" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M30 34v-8h10M90 34v-8H80M30 66v8h10M90 66v8H80" fill="none" class="k-acc" stroke-width="5" stroke-linecap="round"/><path d="M52 38v24l20-12Z" class="f-acc"/></symbol>
<symbol id="ic-sub" viewBox="0 0 160 120"><circle cx="80" cy="60" r="52" fill="none" class="k-ink" stroke-width="3" stroke-dasharray="6 6"/><circle cx="62" cy="52" r="20" class="f-cat"/><path d="M62 42v20M52 52h20" class="k-on" stroke-width="5" stroke-linecap="round"/><circle cx="104" cy="78" r="15" class="f-an"/><path d="M96 78h16" class="k-on" stroke-width="5" stroke-linecap="round"/></symbol>
<symbol id="ic-proton" viewBox="0 0 160 120"><circle cx="80" cy="60" r="46" class="f-cat"/><path d="M80 38v44M58 60h44" class="k-on" stroke-width="9" stroke-linecap="round"/></symbol>
<symbol id="ic-electron" viewBox="0 0 160 120"><circle cx="80" cy="60" r="46" class="f-an"/><path d="M58 60h44" class="k-on" stroke-width="9" stroke-linecap="round"/></symbol>
<symbol id="ic-nucleus" viewBox="0 0 160 120"><circle cx="80" cy="60" r="52" fill="none" class="k-ink" stroke-width="3" stroke-dasharray="6 6"/><circle cx="80" cy="60" r="16" class="f-cat"/><path d="M80 51v18M71 60h18" class="k-on" stroke-width="4" stroke-linecap="round"/></symbol>
<symbol id="ic-cloud" viewBox="0 0 160 120"><ellipse cx="80" cy="60" rx="60" ry="54" fill="url(#g-cl22)"/>''' + dots() + '''<circle cx="80" cy="60" r="7" class="f-cat"/></symbol>
<symbol id="ic-mfile" viewBox="0 0 160 120"><path d="M20 28h44l10 12h66v66H20Z" class="f-card2 k-ink" stroke-width="4" stroke-linejoin="round"/><circle cx="88" cy="72" r="20" fill="none" class="k-acc" stroke-width="6"/><path d="M103 87l18 16" class="k-acc" stroke-width="9" stroke-linecap="round"/></symbol>
<symbol id="ic-mbuild" viewBox="0 0 160 120"><circle cx="80" cy="60" r="58" fill="url(#g-cl22)"/><circle cx="80" cy="60" r="56" fill="none" class="k-ink" stroke-width="3" stroke-dasharray="6 6"/><circle cx="68" cy="56" r="17" class="f-cat"/><path d="M68 47v18M59 56h18" class="k-on" stroke-width="5" stroke-linecap="round"/><circle cx="94" cy="66" r="17" class="f-neu"/><circle cx="34" cy="34" r="12" class="f-an"/><path d="M28 34h12" class="k-on" stroke-width="4" stroke-linecap="round"/><circle cx="128" cy="88" r="12" class="f-an"/><path d="M122 88h12" class="k-on" stroke-width="4" stroke-linecap="round"/></symbol>
<symbol id="ic-mwork" viewBox="0 0 160 120"><rect x="36" y="38" width="88" height="44" rx="22" class="f-card2 k-ink" stroke-width="4"/><path d="M80 38v44" class="k-ink" stroke-width="4"/><path d="M118 16v22M107 27h22" class="k-cat" stroke-width="6" stroke-linecap="round"/></symbol>
</defs></svg>'''

S = []
DQ = ['What makes an atom the element it is?', 'How can atoms of one element differ?']
DQH = ''.join(f'<p>{q}</p>' for q in DQ)
THREAD = ['Count the protons: they name the element.', 'Neutrons make isotopes. Electrons set the charge.']
# ---------- 1 cover
S.append(slide('s01','t-cover','Inside the atom: particles, isotopes, ions','Lesson 2.2','Reading §2.2',f'''    <div class="card dq reg"><p class="tag">Driving question</p>{DQH}</div>
    <div class="r800">
      <div class="key">{use('ic-next','Next button',vb='0 0 120 100')}<b>Next</b><span>next step</span></div>
      <div class="key">{use('ic-back','Back button',vb='0 0 120 100')}<b>Back</b><span>one step back</span></div>
      <div class="key">{use('ic-blank','Blank button',vb='0 0 120 100')}<b>Blank</b><span>zoom part by part<br>twice fast: blank</span></div>
      <div class="key">{use('ic-start','Start button',vb='0 0 120 100')}<b>Start</b><span>full screen</span></div>
    </div>''',
 '<b>Driving question.</b> The reading\'s own question, in full: "What makes an atom the element it is, and how can atoms of one element differ?" (16 words; the deck prints it as two sentences). Slide 3 asks it; the exit ticket (slide 20) answers it. '
 '<b>Order of the unit.</b> 2.1 atomic models; 2.2 inside the atom: particles, isotopes, ions (this deck); 2.3 average atomic mass; 2.4 light and the quantized atom; 2.5 arranging electrons. '
 '<b>Pacing: one and a half periods.</b> Period 1 (slides 1 to 13, about 44 minutes): the neutron, where the particles are, Z and A, isotopes and ions (objectives 2.2.1 to 2.2.5); it ends with the summary. Period 2 (slides 14 to 22, about 25 minutes): the warm-up, the ions\' I do, we do, you do and the routines; the missions fill the rest of that period. '
 '<b>Out of core, never shown.</b> Average atomic mass and its arithmetic (Lesson 2.3; the periodic table\'s 35.45 is said only on slide 22); why ions take their charges and electron configurations (Lesson 2.5); kinds of radioactivity, decay, half-life and how carbon dating works (the nuclear chemistry unit); mass spectrometry; the elementary charge and the masses in kilograms (Honors, notes only); bonding and compounds (Unit 4: Na⁺ and Cl⁻ are single ions here, never "salt is NaCl"). '
 '<b>Simulation.</b> Chadwick\'s apparatus (slide 6) is a drawing labeled "Simulation only."; alpha sources are radioactive and are never a class activity. Every drawn nucleus is far too large and says so. '
 '<b>Honors.</b> The reading\'s box "The actual masses" is in slide 6\'s notes only, and "Hydrogen\'s three isotopes" in slide 10\'s notes only: never on screen, never assessed. '
 '<b>Sources</b> (the reading\'s own): OpenStax Chemistry 2e, 2.3 Atomic Structure and Symbolism; NIST CODATA (the particle masses); NobelPrize.org on James Chadwick; J. Chadwick, "Possible Existence of a Neutron", Nature 129, 312 (1932); World Nuclear Association (radioisotopes in medicine); RadiologyInfo (radioactive iodine therapy); MedlinePlus (electrolytes). '
 '<b>Clicker.</b> Logitech R800: Next = PageDown, Back = PageUp (while zoomed: exit the zoom), Start/stop = F5 then Escape, Blank = period. Blank zooms one part of the slide per press, animation first; '
 'the press after the last part exits; two fast presses on an unzoomed slide blank the screen. Mouse: click an option to mark it right or wrong; click the slide number or the section label for the slide list. '
 'Laptop: N notes, O overview, T theme, Ctrl+P run-sheet.',
 [dict(note='One and a half periods. Read the driving question aloud, both sentences; students copy it. Show the four clicker buttons once, so a zoom or a blank screen is on purpose.')]))

# ---------- 2 hook: two kinds of iodine (the salt card first; the shaker and the capsule over the band; the think card; the 1932 card)
HL = [('Doctors can treat an overactive thyroid with an iodine capsule.','the capsule'),('Salt is safe to eat. The capsule is a medicine. How can both be iodine?','predict'),
      ('Both hold iodine atoms with the same 53 protons.','inside the atoms')]
S.append(slide('s02','t-hook','Two kinds of iodine','Hook','Reading §2.2 opener',f'''    {sim('s02-sim','iodinePair','A salt shaker labeled iodized table salt and a treatment capsule, each beside an iodine atom drawn as a purple sphere with the symbol I; then under each atom the chips 53 protons and iodine.')}
    <div class="stack card band" id="s02-row" data-label="caption">
''' + '\n'.join(f'      <p class="line" id="s02-l{k}" data-label={js(l)}>{t}</p>' for k, (t, l) in enumerate(HL)) + f'''
    </div>
{cover('s02-cv', bigcard('s02-c0',['Table salt often has a little iodine added.','The label says “iodized.”'],'iodized salt',tag='Look'), 'iodized salt')}
{cover('s02-cv2', bigcard('s02-th',['Only one of them is a medicine.','What could be different deep inside the two atoms?'],'think 30 s',tag='Think')+'<div class="timer"></div>', 'think 30 s', 'pcover ptime')}
{cover('s02-cv3', bigcard('s02-c1',['The difference is a particle found in 1932.'],'1932',tag=''), '1932')}''',
 'The reading\'s opener: "Doctors can treat an overactive thyroid with a capsule of iodine. Table salt has iodine too, and salt is harmless. Both are iodine atoms with the same number of protons. The difference is in a particle deep inside the atom, found in 1932." Its figure\'s caption: "Both are iodine. The thyroid gland takes up both kinds. Only one of them is a medicine." '
 'The thyroid gland collects iodine (said on slide 11). Do not resolve the question here: slide 11 answers it with the neutron counts and its check (b-r9). The iodine sphere is purple, the Jmol color of iodine (atom colors show the element, not the charge).',
 [dict(show=['s02-cv','s02-c0'],note='Hold up the idea of a salt label: table salt often has a little iodine added, and the label says "iodized". Ask who has seen it at home.'),
  dict(hide='s02-cv',show=['s02-sim','s02-row','s02-l0'],stage='s02-sim:start',focus='s02-sim',note='Left, the iodized table salt; right, a treatment capsule. Doctors can treat an overactive thyroid with an iodine capsule. Both pictures show an iodine atom (the purple sphere, I).'),
  dict(hide='s02-l0',show='s02-l1',note='Prediction: salt is safe to eat; the capsule is a medicine. How can both be iodine? Students write one line. Collect three ideas; do not judge. Listen for "the capsule has more iodine" (a dose idea): say it is about the atoms themselves.'),
  dict(hide='s02-l1',show='s02-l2',stage='s02-sim:same',note='Both hold iodine atoms with the same 53 protons: the chips under each atom. Same protons, same element. So the difference is not the element.'),
  dict(hide=['s02-sim','s02-row'],show=['s02-cv2','s02-th'],timer=30,note='Think, 30 seconds, alone: only one of them is a medicine. What could be different deep inside the two atoms? No answer yet; collect two ideas after the timer.'),
  dict(hide='s02-cv2',show=['s02-cv3','s02-c1'],note='The difference is a particle found in 1932. Do not name it: slide 6 finds it, and slide 11 comes back to the salt and the capsule.')]))

# ---------- 3 launch: what was known by 1920 (Rutherford's model over the band; the driving question; the starter with its timer)
S.append(slide('s03','t-launch','What was known by 1920','Launch','Reading §2.2.1',f'''    {sim('s03-sim','atomScale',"Rutherford's model as Lesson 2.1 draws it: a dashed edge, a small positive nucleus with a plus sign and two electrons, labeled electron (1897) and positive nucleus (1911); the caption Rutherford's model (Lesson 2.1). Not to scale.")}
    <div class="card band" id="s03-band" data-label="caption"><div class="stack">
      <p class="line" id="s03-l0" data-label="by 1920">By 1920, scientists knew two particles inside atoms.</p>
      <p class="line" id="s03-l1" data-label="protons">The positive particles of the nucleus were named protons.</p>
    </div></div>
    <div class="card dq reg" id="s03-dq" data-label="driving question"><p class="tag">Driving question</p>{DQH}</div>
    <div class="qrow" id="s03-st" data-label="write 60 s"><div><ol class="frames"><li>I think an atom's element depends on its {GAP}.</li></ol>{bank(["mass","size","protons","electrons"],label=False)}</div><div class="timer"></div></div>''',
 'The reading\'s §2.2.1: "By 1920 scientists knew two particles inside atoms. The electron was found in 1897. The nucleus was found in 1911, and its positive particles were named protons." Rutherford\'s model is drawn exactly as Lesson 2.1 draws it (its not-to-scale caption). '
 'The starter\'s bank is the students\' first guesses; do not resolve the question here: slide 8 answers it (protons), and the exit ticket (slide 20) closes it.',
 [dict(show=['s03-sim','s03-band','s03-l0'],stage='s03-sim:known',focus='s03-sim',note='Rutherford\'s model from Lesson 2.1: by 1920, scientists knew two particles inside atoms. The electron (Thomson, 1897) and the positive nucleus (Rutherford, 1911). The caption: not to scale.'),
  dict(hide='s03-l0',show='s03-l1',note='The positive particles of the nucleus were named protons, in 1920. Ask: what else might be inside the nucleus? Do not answer.'),
  dict(hide=['s03-sim','s03-band'],show='s03-dq',note='Read the driving question, both sentences: what makes an atom the element it is? How can atoms of one element differ? Students copy it at the top of the notebook page.'),
  dict(show='s03-st',timer=60,note='Sixty seconds with the starter and the bank. Collect two answers; do not correct. Listen for "mass" and "size" (slide 8 shows that the protons alone name the element).')]))

# ---------- 4 predict now (the reading's anticipation guide ag1, ag4, ag2 as A, B or C; plan call 5)
def pq(p, n, q, opts, lab):
    o = ''.join(f'<li class="opt"><b>{l}</b><span>{t}</span></li>' for l, t in zip('ABC', opts))
    return f'      <div class="card check" id="{p}" data-label="{lab}" data-mode="pick"><p class="tag">Question {n}</p><p class="q">{q}</p><ol class="opts col1" data-lay="col">{o}</ol></div>'
Q1, Q2, Q3 = 'Add a neutron to an atom. Does it become a different element?', 'Do all atoms of one element have the same mass?', 'How does an atom get a positive charge?'
QO1 = ['Yes, always', 'No, it stays the same element', 'Only if it is a large atom']
QO2 = ['No, some are heavier', 'Yes, always the same', 'Only in a pure sample']
QO3 = ['It gains a proton.', 'It gains an electron.', 'It loses an electron.']
S.append(slide('s04','t-routine pn','Predict now','Predict','Reading §2.2 Before you read',f'''    <div class="card prompt"><p>A = 1 finger, B = 2, C = 3.</p></div>
    <div class="pnq">
      <div class="stack top">
{pq('s04-q1',1,Q1,QO1,'question 1')}
{pq('s04-q2',2,Q2,QO2,'question 2')}
{pq('s04-q3',3,Q3,QO3,'question 3')}
      </div>
    </div>''',
 'No answers on this slide. Students keep their letters; slide 20 returns all three answers. The questions are the reading\'s anticipation guide statements ag1, ag4 and ag2 as A, B or C. '
 'ag3 (most of the mass in the nucleus) and ag5 (electrons in fixed paths) are Lesson 2.1\'s Predict now ideas, so they are not asked again. "Neutron" here is the reading\'s own word, a name only; slide 6 finds the particle.',
 [dict(show='s04-q1',note='Hands up: one finger A, two B, three C. Count and write the counts on the board. Do not react. A mouse click on an option only highlights it; there is no grading on this slide. Listen for "yes, always" (a neutron changes the element: ag1).'),
  dict(hide='s04-q1',show='s04-q2',note='Count hands. Listen for "yes, always the same" (Dalton\'s idea that atoms of one element are identical in mass: ag4).'),
  dict(hide='s04-q2',show='s04-q3',note='Count hands. Listen for "it gains a proton" (ions from protons: ag2). Keep the counts for slide 20.')]))

# ---------- 5 targets and words (two groups of word cards, each replacing the last; then the Unit 2 legend, 2.1's word for word)
W1 = [('ic-sub','subatomic particle','partícula subatómica','a particle smaller than an atom','a dashed atom with a positive and a negative particle inside'),
      ('ic-proton','proton','protón','a positively charged particle in the nucleus','a red-orange disc with a plus sign'),
      ('ic-electron','electron','electrón','a negatively charged particle found in all atoms, outside the nucleus','a blue disc with a minus sign')]
W2 = [('ic-nucleus','nucleus','núcleo','the tiny, dense, positively charged center of an atom','a tiny positive center inside a dashed atom'),
      ('ic-cloud','electron cloud','nube electrónica','the fuzzy region around the nucleus where electrons are likely to be','a soft blue cloud of dots around a tiny center')]
def wcards(p, W, k0=1):
    return '\n'.join(f'        <div class="wcard" id="{p}-w{k0+k}" data-label={js(t)}>{use(i,"Icon: "+d)}<p class="t">{t} <span class="es">({e})</span></p><p class="m">{m}</p></div>' for k,(i,t,e,m,d) in enumerate(W))
ICAN = [('2.2.1','Compare the relative mass and charge of protons, neutrons and electrons.'),
        ('2.2.2','Locate each particle in the atom and describe how small the nucleus is.'),
        ('2.2.3','Use atomic number to identify an element and mass number to count neutrons.'),
        ('2.2.4','Explain isotopes and read and write isotope notation.'),
        ('2.2.5',"Explain how ions form and find an ion's charge from its protons and electrons.")]
def ican(p, L, sfx='', lab='targets'):
    # the five targets in two cards, each replacing the last (2.2.1 and 2.2.2, then 2.2.3 to 2.2.5: the 35-word budget)
    return f'      <div class="card ican-c" id="{p}-ican{sfx}" data-label="{lab}"><p class="tag">I can</p><ul class="ican tg">\n' + '\n'.join(f'        <li><b>{a}</b><span>{b}</span></li>' for a, b in L) + '</ul></div>'
ARROW = '<svg class="larr" viewBox="0 0 64 30" aria-hidden="true"><path d="M4 15h46" class="k-acc" stroke-width="7" stroke-linecap="round"/><path d="M44 4l16 11-16 11Z" class="f-acc"/></svg>'
LEG = (f'<div class="legend" id="s05-leg" data-label="color code"><span><i class="i-cat">+</i>positive charge</span><span><i class="i-an">−</i>negative charge</span>'
       f'<span><i class="i-g">g</i>mass</span><span><i class="i-n">#</i>count or whole-number ratio</span><span>{ARROW}probe, beam or alpha particle</span>'
       f'<span><i class="i-atom">O</i>atom (CPK color = element)</span><p class="lcap lbl">Atom colors show the element, not the charge.</p></div>')
S.append(slide('s05','t-words','Targets and words','Targets','Reading §2.2 Vocabulary',f'''    <div class="stack">
{ican('s05', ICAN[:2], '', 'targets 2.2.1 and 2.2.2')}
{ican('s05', ICAN[2:], '2', 'targets 2.2.3 to 2.2.5')}
      <div class="words w3" id="s05-wa" data-label="words 1 to 3">
{wcards('s05', W1)}
      </div>
      <div class="words w2" id="s05-wb" data-label="words 4 and 5">
{wcards('s05', W2, 4)}
      </div>
    </div>
    {LEG}''',
 'The targets are the reading\'s target lines; 2.2.1 drops "using the evidence for the neutron" and 2.2.3 is reworded to 14 words (plan call 4), keeping the blueprint\'s "relative mass" and "identify". The word meanings are the glossary\'s, cut so they answer no later check; the Spanish is the glossary\'s. '
 'Three meanings are cut on purpose: the electron drops "with very little mass" and the nucleus drops "It holds almost all of the atom\'s mass." (slide 7\'s check), and subatomic particle drops "Atoms are built from three kinds: protons, neutrons and electrons." (slide 6\'s prediction). '
 'The Unit 2 color code, 2.1\'s six entries word for word: positive charge red-orange with "+", negative charge and electrons blue with "−", mass amber, counts violet (yellow in the dark theme), probes, beams and alpha particles teal, atoms in CPK colors with the symbol on every sphere. '
 'The neutron\'s gray is not in the legend: a "no charge" entry would answer slide 6\'s check. It enters with slide 6\'s particle table. The words neutron, relative mass, atomic number, element, mass number, neutral atom, isotope, isotope notation, radioactive, ion, cation, anion and electrolyte get their Spanish on the card after their evidence (slides 6, 8, 10, 12 and 15).',
 [dict(show='s05-ican',note='The five targets of the lesson, in two parts. Read targets 2.2.1 and 2.2.2: the three particles and where they are. Students copy them.'),
  dict(hide='s05-ican',show='s05-ican2',note='Read targets 2.2.3 to 2.2.5: atomic number and mass number, isotopes, ions. Students copy them. They rate themselves on slide 21.'),
  dict(hide='s05-ican2',show='s05-wa',note='Choral reading: English term, then the Spanish cognate. A subatomic particle is a particle smaller than an atom. A proton is a positively charged particle in the nucleus. An electron is a negatively charged particle found in all atoms, outside the nucleus. Students met all three in Lesson 2.1.'),
  dict(hide='s05-wa',show='s05-wb',note='The nucleus: the tiny, dense, positively charged center of an atom. The electron cloud: the fuzzy region around the nucleus where electrons are likely to be (Lesson 2.1: electrons do not follow paths).'),
  dict(show='s05-leg',note='The color code for all of Unit 2, from Lesson 2.1: positive red-orange with +, negative blue with −, mass amber, counts violet, probes and beams teal, atoms in CPK colors. Read the caption: atom colors show the element, not the charge. A new color joins on slide 6.')]))

# ---------- 6 finding the neutron (wide; helium beside its card, then over d1; the apparatus over d1; the check alone; the collision
# beside its card; the rule card and the particle table cover the picture)
CH = dict(q='The radiation passed straight through electric and magnetic fields. What does that tell us about its particles?',
          opts=['They are very fast electrons.','They have no charge.','They are positive, like protons.'], right='B',
          ans='B. Fields bend charged particles. No bend means no charge.',
          fb=['Fields bend electrons at any speed. This radiation did not bend.','Right. Fields bend charged particles. No bend means no charge.',
              'A positive particle bends toward the negative plate. This one did not bend.'])
def pdisc(k):
    sg = {'p':'+','n':'','e':'−'}[k]
    return f'<span class="pd pd-{k}" aria-hidden="true">{sg}</span>'
PT = [('p','proton p⁺','1','+1','cat','nucleus'),('n','neutron n⁰','1','0','neu','nucleus'),('e','electron e⁻','about 1/1836','−1','an','electron cloud')]
S.append(slide('s06','t-concept wide','Finding the neutron','Particles','Reading §2.2.1',f'''    {sim('s06-sim','chadwick',"A helium nucleus with 2 protons and a dashed outline marked with a question mark where more mass must be, the chips charge +2 and mass: about 4 times a proton's. Then Chadwick's apparatus, left to right: alpha source, beryllium, a gap, paraffin wax and detector, with the badge Simulation only; alpha particles hit the beryllium, a dashed unknown radiation crosses the gap and protons are knocked out of the wax into the detector. Then charged plates and a magnet beside the gap: the radiation is not bent. Then a zoom on the wax: one particle of the radiation strikes one proton, which leaves at its speed while the particle stops, like one billiard ball hitting another.")}
{band('s06-row',caps('s06',[("Helium's nucleus has a charge of +2, so it has 2 protons.<br>Yet its mass is about 4 times a proton's.",'helium'),('What else could add mass to the nucleus?','predict'),
  ('In 1932, James Chadwick fired alpha particles at beryllium metal.','the apparatus'),('An unknown radiation came out. It knocked protons out of wax.','the radiation'),
  ('Charged plates and a magnet go beside it. Will its path bend?','predict'),('Its path did not bend at all.','the fields'),("To knock protons out fast, it needs about a proton's mass.",'the collision')]))}
{cover('s06-cq', check('s06',CH['q'],CH['opts'],False,CH['ans'],CH['right'],CH['fb']), 'check', 'pcover pchk')}
{cover('s06-cv', rulecard('s06-rule',['This particle is the neutron '+es('neutrón')+'.','It has no charge and about the same mass as a proton.','Neutrons and protons together make up the nucleus.'],tag='Key idea'), 'rule')}
    <div class="mtw" id="s06-tw" data-label="the particle table">
      <p class="tlab lbl" id="s06-tl" data-zoom="none">Relative mass {es('masa relativa')}: compared with a proton</p>
      <table class="tbl ptab" id="s06-tbl" data-label="the particle table"><thead><tr><th>Particle</th><th>Relative mass</th><th>Charge</th><th>Location</th></tr></thead><tbody>
''' + '\n'.join(f'        <tr id="s06-r{k+1}"><td>{pdisc(d)}<span>{n}</span></td><td class="gram">{m}</td><td class="chg c-{c}">{q}</td><td>{l}</td></tr>' for k, (d, n, m, q, c, l) in enumerate(PT)) + '''
      </tbody></table>
    </div>''',
 'The reading\'s §2.2.1 and its figure "Chadwick\'s 1932 experiment, simplified": "alpha source", "beryllium", "neutral radiation, not bent by fields", "paraffin wax", "protons knocked out fast", "detector"; its caption: "The neutral radiation could be detected only through the protons it knocked loose." '
 'The puzzle (std): "A helium nucleus has a charge of +2, so it holds 2 protons, yet its mass is about 4 times a proton\'s." James Chadwick worked in Cambridge, England; the reading\'s "much as one billiard ball sends another rolling". Chadwick won the 1935 Nobel Prize in Physics for the discovery of the neutron. '
 'The apparatus is a simulation ("Simulation only." on every apparatus stage): alpha sources are radioactive. No word "neutral", "no charge" or "neutron" and no gray particle before the answer frame; the radiation stays "unknown radiation" until then. '
 'The particle table is the reading\'s: "Proton p⁺ | 1 | +1 | nucleus"; "Neutron n⁰ | 1 | 0 | nucleus"; "Electron e⁻ | about 1/1836 | −1 | electron cloud". Its note: "Simplified: both relative masses of 1 are rounded. A neutron has slightly more mass than a proton." The neutron\'s gray, the one addition to the Unit 2 color code, enters here. '
 '<b>Honors, notes only, never assessed</b> (the reading\'s box "The actual masses"): proton 1.673 × 10⁻²⁷ kg, 1.00728 u; neutron 1.675 × 10⁻²⁷ kg, 1.00866 u; electron 9.109 × 10⁻³¹ kg, 0.000549 u; 1 u = 1.6605 × 10⁻²⁷ kg; 1.673 × 10⁻²⁷ ÷ 9.109 × 10⁻³¹ ≈ 1837 (precisely 1836.15). '
 'The check is the slide item b-s-chad; the bank\'s stem ends in an ellipsis after "so its particles", so it is written as a question. It stands alone; the apparatus showed its badge earlier on the slide, so the check carries none.',
 [dict(show=['s06-p0','s06-sim','s06-row'],stage='s06-sim:helium',focus='s06-sim',note='A helium nucleus: its charge is +2, so it has 2 protons. Yet its mass is about 4 times a proton\'s: the dashed outline marks where more mass must be. The caption: not to scale.'),
  dict(hide='s06-p0',show='s06-p1',note='Prediction: what else could add mass to the nucleus? Students write one line. Collect three ideas; do not judge. Listen for "more protons" (then the charge would be larger) and "electrons" (far too light).'),
  dict(hide='s06-p1',show='s06-p2',stage='s06-sim:setup',note='In 1932, James Chadwick, in Cambridge, England, fired alpha particles at beryllium metal. Left to right: the alpha source, the beryllium, a gap, the paraffin wax and the detector. The badge: simulation only; alpha sources are radioactive.'),
  dict(hide='s06-p2',show='s06-p3',stage='s06-sim:fire',note='Alpha particles hit the beryllium. An unknown radiation came out, the dashed line, and it knocked protons out of the wax, fast, into the detector. A press during the play lets it finish.'),
  dict(hide='s06-p3',show='s06-p4',note='Prediction: charged plates and a magnet go beside it. Will its path bend? Hands up for bends toward +, bends toward −, does not bend. Listen for "it is fast electrons" (b-s-chad\'s wrong idea).'),
  dict(hide='s06-p4',show='s06-p5',stage='s06-sim:fields',note='The plates and the magnet go beside the gap. Its path did not bend at all. The prediction\'s answer: no bend. Do not say what that means yet: the check asks it.'),
  dict(hide=['s06-sim','s06-row'],show=['s06-check','s06-cq'],note='Hands up for A, B or C. The check stands alone. Listen for "very fast electrons".'),
  dict(show='s06-ans',hide='s06-q',cls={'s06-b':'right','s06-check':'done'},note='The question steps back for the answer line (the 35-word budget). ' + ans_note('B','fields bend charged particles; no bend means no charge. Chadwick had found a neutral particle.',[('A','fast electrons','fields bend electrons at any speed, which is how Thomson measured them; this radiation did not bend at all.'),('C','positive, like protons','a positive particle bends toward the negative plate; not bending means no charge.')])),
  dict(hide='s06-cq',show=['s06-sim','s06-row'],label='no bend',note='Back to the apparatus: its path did not bend at all, so the radiation has no charge. Now, how much mass does it have? Look at the wax.'),
  dict(hide='s06-p5',show='s06-p6',stage='s06-sim:knock',note='The zoom on the wax: one particle of the radiation, now drawn gray, strikes one proton at rest. The proton leaves at the incoming speed and the particle stops: equal masses, like one billiard ball hitting another (the reading\'s "much as one billiard ball sends another rolling"). To knock protons out fast, it needs about a proton\'s mass. Ask the bank\'s b-r2 aloud: the radiation was not bent by fields, yet it knocked protons out of wax; what did that tell Chadwick? A particle with no charge and a mass close to a proton\'s. Not a stream of electrons (fields bend them, and they are far too light to knock a proton loose), and not protons (they are positive, so fields would bend them).'),
  dict(hide=['s06-sim','s06-row'],show=['s06-cv','s06-rule'],note='Students copy the key idea: this particle is the neutron (neutrón). It has no charge and about the same mass as a proton. Neutrons and protons together make up the nucleus. Chadwick won the 1935 Nobel Prize in Physics for it.'),
  dict(hide='s06-cv',show='s06-tw',note='The reading\'s particle table; each row starts with its particle\'s disc: the proton red-orange with +, the neutron gray with no sign (the new color of the Unit 2 code), the electron blue with −. Relative mass (masa relativa): compared with a proton. Both relative masses of 1 are rounded: a neutron has slightly more mass than a proton. Ask the bank\'s b-r1 aloud: which particle has about 1/1836 of the mass of a proton? The electron: it takes about 1,836 electrons to equal one proton. Not the neutron (about the same mass as a proton), and not the nucleus (not a single particle; it holds the protons and neutrons). The Honors box is in the slide notes.')]))

# ---------- 7 where the particles are (wide; the atom over d0; the card and the check cover it; mass over no band; the rule card)
CK7 = dict(q="Electrons fill nearly all of an atom's space. Why do they add almost no mass?",
           opts=['Electrons have no mass.','Electrons are outside the atom.',"Each has about 1/1836 of a proton's mass."], right='C',
           ans='C. Space is not mass. The cloud is huge but nearly massless.',
           fb=['Electrons do have mass, but each one has very little.','Electrons are part of the atom. The cloud gives an atom its size.',
               'Right. Space is not mass. The cloud is huge but nearly massless.'])
S.append(slide('s07','t-concept wide','Where the particles are','Particles','Reading §2.2.2',f'''    {sim('s07-sim','atomScale','A carbon-12 atom: a soft blue electron cloud with 6 electrons, blue discs with minus signs, and the nucleus enlarged, 6 protons with plus signs and 6 gray neutrons, labeled nucleus (drawn far too large) and electron cloud; the caption Not to scale. Then the nucleus shrinks to its true size, too small to draw: a dashed marker circle labeled the nucleus is in here, far too small to see. Then two bars beside the atom: share of the mass, nucleus more than 99.9%; share of the space, electron cloud almost all.')}
{band('s07-row',caps('s07',[('Carbon-12: protons and neutrons in the nucleus, electrons in the cloud.','carbon-12','sm'),('Recall Lesson 2.1. At true size, what would we see of the nucleus?','recall'),
  ('The nucleus is too small to see, but it is still there.','true size')]),'d0')}
{cover('s07-cv', card('s07-c1','A stadium',['Remember Lesson 2.1: if an atom were a stadium, its nucleus would be a marble.','But an atom has no walls. Its edge is a fuzzy cloud.'],'a stadium','reg'), 'card')}
{cover('s07-cq', check('s07',CK7['q'],CK7['opts'],True,CK7['ans'],CK7['right'],CK7['fb']), 'check', 'pcover pchk')}
{cover('s07-cv2', rulecard('s07-rule',["Nearly all of an atom's mass is in its tiny nucleus.",'Nearly all of its space is the electron cloud.'],tag='Key idea'), 'rule')}''',
 'The reading\'s §2.2.2: "Protons and neutrons are in the nucleus, at the center. Electrons are in the electron cloud around the nucleus. Electrons do not move in fixed paths. The cloud shows where they are likely to be." Its figure caption (std): "Electrons are shown as dots where they are likely to be found, not as points on a path." '
 'The nucleus is about 1/10,000 to 1/100,000 as wide as the atom, yet it holds more than 99.9% of the mass (carbon-12 computes to 99.97%: 12.0956 u of 12.0989 u). The stadium is Lesson 2.1\'s scale card, recalled, so the slide does not repeat its mass line before the check. '
 'The prediction is a recall of Lesson 2.1: the c12 stage carries only "Not to scale." so the screen does not answer it. '
 'The bank\'s b-r3 and b-s-mass are said aloud, not asked (b-s-mass is Lesson 2.1\'s Predict now Q1: "No repeat."). b-r4 asks why electrons add little mass, not where the mass is (Lesson 2.1\'s Thomson check asked where his model\'s mass was).',
 [dict(show=['s07-p0','s07-sim','s07-row'],stage='s07-sim:c12',focus='s07-sim',note='Carbon-12: protons and neutrons in the nucleus, electrons in the cloud. The nucleus is drawn far too large (its label), so we can see its 6 protons and 6 neutrons. The electrons are dots where they are likely to be, not points on a path. Ask the bank\'s b-r3 aloud: where are an atom\'s protons and neutrons? Packed together in the nucleus. Not moving in fixed orbits (they are the nucleus, and no particle follows a fixed orbit), and not spread through the whole atom (that was Thomson\'s model).'),
  dict(hide='s07-p0',show='s07-p1',note='Recall Lesson 2.1: at true size, what would we see of the nucleus? Students answer from memory (the stadium and the marble). Collect two answers.'),
  dict(hide='s07-p1',show='s07-p2',stage='s07-sim:scale',note='The nucleus shrinks to its true size at this scale, too small to draw: the dashed circle only marks where it is. The nucleus is about 1/10,000 to 1/100,000 as wide as the atom. The electrons stay.'),
  dict(hide=['s07-sim','s07-row'],show=['s07-cv','s07-c1'],note='Remember Lesson 2.1: if an atom were a stadium, its nucleus would be a marble at the center. But an atom has no walls: its edge is a fuzzy cloud with no sharp boundary (the reading\'s limit of the analogy).'),
  dict(hide='s07-cv',show=['s07-check','s07-cq'],note='Hands up for A, B or C. The check stands alone. Listen for "electrons have no mass" and "the big cloud holds the mass".'),
  dict(show='s07-ans',hide='s07-q',stage='s07-sim:mass',cls={'s07-c':'right','s07-check':'done'},note='The question steps back for the answer line (the 35-word budget). ' + ans_note('C','space is not mass: the cloud is huge but nearly massless; each electron has only about 1/1836 of a proton\'s mass.',[('A','no mass','electrons do have mass, 9.109 × 10⁻³¹ kg each, but it is very small.'),('B','outside the atom','electrons are part of the atom; the electron cloud gives an atom its size.')])),
  dict(hide='s07-cq',show='s07-sim',focus='s07-sim',label='mass and space',note='Two bars beside the atom. Share of the mass: the nucleus, more than 99.9%. Share of the space: the electron cloud, almost all. Say the bank\'s b-s-mass aloud (not asked): more than 99.9% of the mass is in the nucleus, not in the cloud, because volume is not mass.'),
  dict(hide='s07-sim',show=['s07-cv2','s07-rule'],note='Students copy the key idea: nearly all of an atom\'s mass is in its tiny nucleus. Nearly all of its space is the electron cloud.')]))

# ---------- 8 atomic number and mass number (wide; the builder over d0; the rule cards and the check cover it; the answer sets addn
# under the cover; carbon-13 then comes back over d0 with the neutral-atom line)
CK8 = dict(q='You add one neutron to a carbon-12 atom. What do you have now?',
           opts=['Carbon-13: still carbon, mass number 13','Nitrogen, because it is one particle heavier','A carbon ion'], right='A',
           ans='A. 6 protons still means carbon. The neutron only raises the mass number.',
           fb=['Right. 6 protons still means carbon. The neutron only raises the mass number.','Mass does not set the element. Nitrogen has 7 protons.',
               'Neutrons have no charge, so adding one cannot make an ion.'])
S.append(slide('s08','t-concept wide','Atomic number and mass number','Z and A','Reading §2.2.3',f'''    {sim('s08-sim','buildAtom','The carbon-12 atom with its readouts: element carbon, protons 6, neutrons 6, electrons 6. Then one proton slides into the nucleus and one electron into the cloud: element nitrogen, protons 7, neutrons 6, electrons 7. Then, from carbon-12, one neutron slides in: element carbon, protons 6, neutrons 7, electrons 6, mass number A 13, carbon-13. The caption Not to scale.')}
{band('s08-row',caps('s08',[('This carbon atom has 6 protons, 6 neutrons and 6 electrons.','carbon'),('Add one proton and one electron. Is it still carbon?','predict'),
  ('Now it has 7 protons. It is nitrogen, a different element.','one more proton'),('A neutral atom '+es('átomo neutro')+' has as many electrons as protons.','neutral atom')]),'d0')}
{cover('s08-cv', rulecard('s08-r1',['How many protons? That count is the atomic number, Z '+es('número atómico')+'.','It names the element '+es('elemento')+': 6 is carbon, 7 is nitrogen.'],tag='Atomic number'), 'rule')}
{cover('s08-cv2', rulecard('s08-r2',['The mass number, A '+es('número másico')+', counts protons plus neutrons.','Electrons are not counted, because they are so light.'],tag='Mass number',formula='neutrons = A − Z'), 'rule')}
{cover('s08-cq', check('s08',CK8['q'],CK8['opts'],True,CK8['ans'],CK8['right'],CK8['fb']), 'check', 'pcover pchk')}''',
 'The reading\'s §2.2.3: "The atomic number, Z, is the number of protons. It tells you the element. Six protons always means carbon. Seven protons always means nitrogen. The periodic table is in order of atomic number." "The mass number, A, is protons plus neutrons. Electrons are not counted because they are so light. If you know A and Z, you can find the neutrons." Box: "mass number A = protons + neutrons · neutrons = A − Z". '
 'The builder adds a proton with an electron (plan call 13), so the new atom is neutral nitrogen, not an unnamed ion before slide 12. The mass number is a whole-number count, not the average atomic mass on the periodic table (Lesson 2.3; the reading\'s note). '
 'The check is the slide item b-s-z; it stands alone (the builder and its readouts leave no room beside or under it). Its answer frame sets the stage addn under the check; carbon-13 then comes back on the next press, at rest, with the neutral-atom line.',
 [dict(show=['s08-p0','s08-sim','s08-row'],stage='s08-sim:c12',focus='s08-sim',note='The same carbon-12 atom as slide 7, with its readouts: this carbon atom has 6 protons, 6 neutrons and 6 electrons.'),
  dict(hide='s08-p0',show='s08-p1',note='Prediction: add one proton and one electron. Is it still carbon? Hands up for yes, no, not sure. Listen for "it is still carbon, just heavier".'),
  dict(hide='s08-p1',show='s08-p2',stage='s08-sim:addp',note='One proton slides into the nucleus and one electron into the cloud. Now it has 7 protons: it is nitrogen, a different element. The prediction\'s answer: no. The reading\'s builder: changing the number of protons changed the element.'),
  dict(hide=['s08-sim','s08-row'],show=['s08-cv','s08-r1'],note='Students copy the rule: how many protons? That count is the atomic number, Z (número atómico). It names the element (elemento): 6 is carbon, 7 is nitrogen, always. "Z" is read "the atomic number". The periodic table is in order of atomic number.'),
  dict(hide='s08-cv',show=['s08-cv2','s08-r2'],note='Students copy the rule: the mass number, A (número másico), counts protons plus neutrons. Electrons are not counted, because they are so light. The formula line: neutrons = A − Z, read "mass number minus atomic number". The mass number is a count, not the average mass printed on the periodic table (Lesson 2.3).'),
  dict(hide='s08-cv2',show=['s08-check','s08-cq'],stage='s08-sim:c12',note='Hands up for A, B or C. The check stands alone; the builder goes back to carbon-12 behind it. Listen for "nitrogen, it is heavier" (ag1: heavier means a new element).'),
  dict(show='s08-ans',hide='s08-q',stage='s08-sim:addn',cls={'s08-a':'right','s08-check':'done'},note='The question steps back for the answer line (the 35-word budget); behind it the builder adds one neutron. ' + ans_note('A','6 protons still means carbon; the neutron only raises the mass number, now 13: carbon-13.',[('B','nitrogen, heavier','mass does not set the element; protons do. Nitrogen has 7 protons.'),('C','a carbon ion','neutrons have no charge, so adding one cannot make an ion. Ions form by gaining or losing electrons (slide 12).')])),
  dict(hide=['s08-cq','s08-p2'],show=['s08-p3','s08-sim','s08-row'],note='Carbon-13: 6 protons, 7 neutrons, 6 electrons, mass number 13. Still carbon. A neutral atom (átomo neutro) has as many electrons as protons: here 6 and 6. Ask the bank\'s b-r5 aloud: an atom has 8 protons, 9 neutrons and 8 electrons; what element is it? Oxygen, because its atomic number is 8. Not fluorine (9 is the number of neutrons; neutrons never determine the element) and not phosphorus (8 + 9 = 17 is the mass number).')]))

# ---------- 9 counting particles: I do, we do, you do (t-example: the builder left, the column right; the you do's check in the column)
CK9 = dict(q='An atom has 26 protons and mass number 56. How many neutrons does it have, and which element is it?',
           opts=['manganese (Z = 25)','iron (Z = 26)','cobalt (Z = 27)','zinc (Z = 30)'], right='B',
           ans='B. 56 − 26 = 30 neutrons. 26 protons always means iron: iron-56.',
           fb=['Manganese has 25 protons. This atom has 26.','Right. 56 − 26 = 30 neutrons. 26 protons always means iron: iron-56.',
               'Cobalt has 27 protons. This atom has 26.','30 is the number of neutrons. Protons, 26, set the element.'])
def crow(p, tag, ev, steps, lab):
    st = ''.join(f'<p class="st" id="{p}{k+1}" data-label={js(l)}>{t}</p>' for k, (t, l) in enumerate(steps))
    return f'<div class="card crow" id="{p}" data-label="{lab}"><p class="tag">{tag}</p><p class="ev" id="{p}-ev">{ev}</p>{st}</div>'
STEPS9 = ['1. Protons = Z, the atomic number.','2. Neutrons = A − Z.','3. Electrons = protons, in a neutral atom.']
S.append(slide('s09','t-example w67','Counting particles: I do, we do, you do','Practice','Reading §2.2.3',f'''    <div class="leftcol"><div class="stack">
      {sim('s09-sim','buildAtom','The atom builder with its readouts: atomic number Z 9 and mass number A 19 with a question mark nucleus, then fluorine-19 drawn with 9 protons, 10 neutrons and 9 electrons; then aluminum-27, 13 protons, 14 neutrons and 13 electrons; then protons 26 and mass number A 56 with the element and the neutrons as question marks, then iron-56, 26 protons and 30 neutrons, a count disc. The caption Not to scale.')}
    </div></div>
    <div class="col acc cnt" id="s09-col">
      <div class="card head reg" id="s09-h" data-label="the steps"><p class="tag">Steps</p>{''.join(f'<p>{t}</p>' for t in STEPS9)}</div>
      {crow('s09-i','I do','A fluorine atom has atomic number 9 and mass number 19.',[('Protons = Z = 9','protons'),('Neutrons = 19 − 9 = 10','neutrons'),('Electrons = 9','electrons')],'I do')}
      {crow('s09-w','We do','An aluminum atom has atomic number 13 and mass number 27.',[('Protons = 13','protons'),('Neutrons = 27 − 13 = 14','neutrons'),('Electrons = 13, one for each proton','electrons')],'we do')}
      {crow('s09-y','You do','An atom has 26 protons and mass number 56.',[('56 − 26 = 30 neutrons.','the result'),('26 protons always means iron: iron-56.','the element')],'you do')}
    </div>
{cover('s09-cq', check('s09',CK9['q'],CK9['opts'],'g22',CK9['ans'],CK9['right'],CK9['fb'],tag='You do'), 'check', 'pcover pchk')}''',
 'The reading\'s §2.2.3 worked examples: Watch (fluorine-19: "Protons = Z = 9", "A − Z = 19 − 9 = 10", "Neutral atom, so electrons = protons = 9"), Finish it (aluminum-27: 14 neutrons, 13 electrons, one for each proton; the hint "Find the neutrons first.") and On your own (26 protons, mass number 56: iron-56, the check). The steps card is the reading\'s "Not yet." line. '
 'The you do\'s check covers the picture and the column, its four options 2 × 2 (one row would not fit at 44 px; the 475 px column could hold neither). The builder shows the question\'s stage first, then takes iron-56 under the check, so it comes back at rest with the you do\'s result lines. Earlier rows shrink to their tag line as the column fills.',
 [dict(show=['s09-h','s09-i','s09-sim'],stage='s09-sim:f19q',focus='s09-h',note='The steps, from the reading: protons = Z, the atomic number; neutrons = A − Z; electrons = protons, in a neutral atom. I do: a fluorine atom has atomic number 9 and mass number 19. The builder shows only Z and A.'),
  dict(show='s09-i1',stage='s09-sim:f19',note='Think aloud: protons = Z = 9. The builder draws fluorine-19: 9 protons, 10 neutrons, 9 electrons.'),
  dict(show='s09-i2',stage='s09-sim:f19',note='Neutrons = A − Z = 19 − 9 = 10. The hint: find the neutrons first.'),
  dict(show='s09-i3',stage='s09-sim:f19',note='Electrons = 9: a neutral atom has as many electrons as protons.'),
  dict(hide=['s09-i1','s09-i2','s09-i3'],show='s09-w',stage='s09-sim:al27q',note='We do: an aluminum atom has atomic number 13 and mass number 27. Students say each step before the press.'),
  dict(show='s09-w1',stage='s09-sim:al27',note='Protons = 13. The builder draws aluminum-27: its 27 nucleons at 48 px, so the nucleus fits.'),
  dict(show='s09-w2',note='Neutrons = 27 − 13 = 14.'),
  dict(show='s09-w3',note='Electrons = 13, one for each proton. Ask the bank\'s b-r6 aloud: a sodium atom has a mass number of 23 (atomic number 11); how many neutrons? 23 − 11 = 12. Not 23 (that is the mass number) and not 34 (23 + 11: the mass number already includes the protons).'),
  dict(hide=['s09-w1','s09-w2','s09-w3'],show='s09-y',stage='s09-sim:fe56q',note='You do: an atom has 26 protons and mass number 56. The builder shows only the protons and A. Students read the question; the check follows.'),
  dict(hide=['s09-sim','s09-col'],show=['s09-check','s09-cq'],note='You do, the reading\'s On your own: an atom has 26 protons and mass number 56. Students work in the notebook, then hands up for A, B, C or D. The hint: find the neutrons first. Listen for "zinc, 30" (the neutrons taken for the element).'),
  dict(show='s09-ans',hide='s09-q',stage='s09-sim:fe56',cls={'s09-b':'right','s09-check':'done'},note='The question steps back for the answer line; behind the check the builder takes iron-56. ' + ans_note('B','56 − 26 = 30 neutrons; an atom with 26 protons is iron, whatever its number of neutrons: iron-56.',[('A','manganese','manganese has 25 protons; this atom has 26.'),('C','cobalt','cobalt has 27 protons; this atom has 26.'),('D','zinc','30 is the number of neutrons; the protons, 26, set the element.')])),
  dict(hide='s09-cq',show=['s09-y1','s09-y2','s09-sim','s09-col'],note='The builder shows iron-56: 26 protons and 30 neutrons as a count disc, too many to draw one by one. 56 − 26 = 30 neutrons; 26 protons always means iron: iron-56.')]))

# ---------- 10 isotopes (wide; the cards and the prediction cover the picture; the nuclei over d1; the rule card; the notation over d1, then
# over the one-row check in its band; the radioactive card covers it)
S.append(slide('s10','t-concept wide','Isotopes','Isotopes','Reading §2.2.4',f'''    {sim('s10-sim','isoSymbol','Two nuclei side by side, carbon-12 with 6 protons and 6 neutrons and carbon-14 with 6 protons and 8 neutrons, the chips under them; the caption Not to scale. Then three isotope symbols, carbon-12, carbon-13 and carbon-14, the mass number at the top left and the atomic number at the bottom left, with leader labels mass number A: protons + neutrons and atomic number Z: protons, and under each its name and its protons and neutrons.')}
    <div class="ptrow rows d1" id="s10-row" data-label="caption"><div class="stack">
      <p class="caprow" id="s10-p0" data-label="carbon-12 and carbon-14">Both have 6 protons. Carbon-14 has two more neutrons.</p>
      <p class="caprow" id="s10-p1" data-label="isotope notation">Isotope notation {es('notación isotópica')}: A at the top left, Z at the bottom left.<br>We can also write the name: carbon-14.</p>
    </div></div>
    <div class="ptrow ck" id="s10-ck" data-label="check">{checkrow('s10',CK10['q'],CK10['opts'],CK10['ans'],CK10['right'],CK10['fb'])}</div>
{cover('s10-cv', card('s10-c1','Dalton',['Dalton thought all atoms of one element had the same mass.'],'Dalton'), 'card')}
{cover('s10-cv2', card('s10-c2','Neon, 1913',['In 1913, Thomson found neon atoms with two different masses.'],'neon'), 'card')}
{cover('s10-cv3', bigcard('s10-pr','Carbon-12 and carbon-14 are both carbon. What could be different about them?','predict'), 'predict')}
{cover('s10-cv4', rulecard('s10-rule',['Isotopes '+es('isótopos')+' are atoms of one element with different numbers of neutrons.','Each has its own mass number.'],tag='Key idea'), 'rule')}
{cover('s10-cv5', card('s10-c3','Stable or radioactive',['Some isotopes are stable. Some, like carbon-14, are radioactive '+es('radiactivo')+'.','Their nuclei are not stable and give off radiation.'],'radioactive','reg'), 'card')}''',
 'The reading\'s §2.2.4: "Dalton thought all atoms of one element had the same mass. In 1913, Thomson found two kinds of neon atoms with different masses. These are isotopes: same element, same protons, different numbers of neutrons." (std: "now called neon-20 and neon-22. The same year Frederick Soddy named such atoms isotopes.") '
 '"Isotope notation puts the mass number at the top left of the symbol and the atomic number at the bottom left. You can also write the name and the mass number: carbon-14." The reading\'s table: carbon-12 ¹²₆C 6 and 6; carbon-13 ¹³₆C 6 and 7; carbon-14 ¹⁴₆C 6 and 8. '
 'Isotopes react almost the same way in chemistry: held for slide 11, because it answers b-r9. Carbon-14 dating is a later unit. '
 '<b>Honors, notes only, never assessed</b> (the reading\'s box "Hydrogen\'s three isotopes"): hydrogen-1 has no neutrons; deuterium, hydrogen-2, has 1 neutron and is stable; tritium, hydrogen-3, has 2 neutrons and is radioactive; all three have 1 proton. "The nuclear chemistry unit explains why some isotopes are radioactive and what radiation they emit." '
 'The check is the bank\'s b-r8, its options drawn as symbols (plan call 5; the reading writes them in words); it stands in its band under the notation, three symbols in one row.',
 [dict(show=['s10-cv','s10-c1'],stage='s10-sim:pair',note='Dalton thought all atoms of one element had the same mass (his postulate 2, Lesson 2.1). Ask: is that still true?'),
  dict(hide='s10-cv',show=['s10-cv2','s10-c2'],note='In 1913, Thomson found neon atoms with two different masses, now called neon-20 and neon-22. The same year Frederick Soddy named such atoms.'),
  dict(hide='s10-cv2',show=['s10-cv3','s10-pr'],note='Prediction (the bank\'s b-r7, said as a prediction): carbon-12 and carbon-14 are both carbon. What could be different about them? Students write one line. Listen for "the protons" (then it would not be carbon) and "the electrons" (that makes an ion, a separate idea).'),
  dict(hide='s10-cv3',show=['s10-p0','s10-sim','s10-row'],focus='s10-sim',note='Both have 6 protons: both are carbon. Carbon-14 has two more neutrons: 8 against 6. The prediction\'s answer: the number of neutrons. The caption: not to scale.'),
  dict(hide=['s10-sim','s10-row'],show=['s10-cv4','s10-rule'],stage='s10-sim:notation',note='Students copy the key idea: isotopes (isótopos) are atoms of one element with different numbers of neutrons. Each has its own mass number. Soddy named them in 1913.'),
  dict(hide=['s10-cv4','s10-p0'],show=['s10-p1','s10-sim','s10-row'],focus='s10-sim',note='Isotope notation (notación isotópica): the mass number A at the top left, the atomic number Z at the bottom left. ¹⁴₆C is read "carbon-14": mass number 14, atomic number 6. We can also write the name: carbon-14, or C-14. Under each symbol: its protons and neutrons.'),
  dict(hide='s10-row',show=['s10-check','s10-ck'],note='Hands up for A, B or C. The check stands in its band under the notation; the three options are drawn symbols. Listen for "20 on the bottom" (the neutrons taken for Z).'),
  dict(show='s10-ans',cls={'s10-c':'right','s10-check':'done'},note=ans_note('C','the mass number, 37, goes on top; the atomic number, 17, the protons, goes below.',[('A','17 over 37','the numbers are swapped; the larger number, the mass number, goes on top.'),('B','37 over 20','20 is the number of neutrons; the bottom number is the atomic number, the protons: 17.')])),
  dict(hide=['s10-sim','s10-ck'],show=['s10-cv5','s10-c3'],note='Some isotopes are stable. Some, like carbon-14, are radioactive (radiactivo): their nuclei are not stable and give off radiation on their own. Why, and what radiation, is the nuclear chemistry unit. The Honors box on hydrogen\'s three isotopes is in the slide notes.')]))

# ---------- 11 isotopes at work (wide; the iodine pair over d1; the cards and the check cover it)
CK11 = dict(q='A patient swallows iodine-131. Why does the thyroid take it up like iodine-127?',
            opts=['Both are iodine, with the same protons and electrons.','Iodine-131 has more protons.','Iodine-131 is a different element.'], right='A',
            ans='A. Isotopes have the same electrons, so they react almost the same way.',
            fb=['Right. Isotopes have the same electrons, so they react almost the same way.','Every iodine atom has 53 protons. The 131 counts protons plus neutrons.',
                'Changing neutrons never changes the element. It is still iodine.'])
S.append(slide('s11','t-concept wide','Isotopes at work','Isotopes','Reading §2.2.4',f'''    {sim('s11-sim','iodinePair','The salt shaker and the capsule, each beside an iodine atom with the chips 53 protons and iodine. Then each atom becomes its nucleus, a count disc: iodine-127 with 53 protons and 74 neutrons, stable; iodine-131 with 53 protons and 78 neutrons, radioactive; the caption Not to scale.')}
{band('s11-row',caps('s11',[('Back to the salt and the capsule. What is different inside their iodine atoms?','predict'),('Iodine-127 has 74 neutrons. Iodine-131 has 78. They are isotopes.','the nuclei')]))}
{cover('s11-cv', card('s11-c1','The thyroid',['The thyroid gland collects iodine from the blood to make its hormones.'],'the thyroid'), 'card')}
{cover('s11-cq', check('s11',CK11['q'],CK11['opts'],True,CK11['ans'],CK11['right'],CK11['fb']), 'check', 'pcover pchk')}
{cover('s11-cv2', card('s11-c2','Iodine-131',["Inside the thyroid, iodine-131's radiation destroys overactive cells.",'Iodine-127 in salt is stable and safe to eat.'],'iodine-131','reg'), 'card')}
{cover('s11-cv3', card('s11-c3','Technetium-99m',['Technetium-99m helps doctors see bones and organs.','About 80% of nuclear-medicine scans use it.'],'technetium-99m','reg'), 'card')}''',
 'The hook answered (slide 2). The reading\'s "Isotopes at work": "Iodine-131: The thyroid collects iodine and cannot tell isotopes apart. Swallowed iodine-131 gathers there, and its radiation destroys overactive or cancer cells. Iodine-127 has 74 neutrons; iodine-131 has 78." '
 '"Technetium-99m: It is the most used medical isotope. About 80% of nuclear-medicine scans use it. A camera detects the gamma rays it gives off, so doctors can see bones and organs. The m means the nucleus has extra energy." Do not give its counts here: the warm-up (slide 14) asks them. '
 '"Carbon-14: All living things contain a little carbon-14. It acts like carbon-12, so living things take it in. Scientists use it to find the age of old wood and bone." (said briefly; dating is a later unit). The check is the bank\'s b-r9, cut to the register; it stands alone.',
 [dict(show=['s11-p0','s11-sim','s11-row'],stage='s11-sim:same',focus='s11-sim',note='Back to the salt and the capsule of slide 2: both iodine, both 53 protons. Prediction: what is different inside their iodine atoms? Students use the new word from slide 10. Collect two answers.'),
  dict(hide='s11-p0',show='s11-p1',stage='s11-sim:inside',note='Each atom becomes its nucleus. Iodine-127 has 74 neutrons; iodine-131 has 78. They are isotopes: iodine-127 is stable, iodine-131 is radioactive. The prediction\'s answer: the number of neutrons. The caption: not to scale.'),
  dict(hide=['s11-sim','s11-row'],show=['s11-cv','s11-c1'],note='The thyroid gland, in the neck, collects iodine from the blood to make its hormones.'),
  dict(hide='s11-cv',show=['s11-check','s11-cq'],note='Hands up for A, B or C. The check stands alone. Listen for "it has more protons" and "it is a different element".'),
  dict(show='s11-ans',hide='s11-q',cls={'s11-a':'right','s11-check':'done'},note='The question steps back for the answer line (the 35-word budget). The thyroid cannot tell isotopes apart. ' + ans_note('A','isotopes of one element behave the same way in chemical reactions; only the nucleus differs, 78 neutrons instead of 74.',[('B','more protons','every iodine atom has 53 protons; the 131 counts protons plus neutrons.'),('C','a different element','changing neutrons does not change the element; it is still iodine, which is exactly why the thyroid takes it up.')])),
  dict(hide='s11-cq',show=['s11-cv2','s11-c2'],note='Inside the thyroid, iodine-131\'s radiation destroys overactive or cancer cells. Iodine-127 in salt is stable and safe to eat. That answers slide 2\'s question.'),
  dict(hide='s11-cv2',show=['s11-cv3','s11-c3'],note='Technetium-99m helps doctors see bones and organs: a camera detects the gamma rays it gives off. About 80% of nuclear-medicine scans use it. The m means the nucleus has extra energy. Do not give its counts: the warm-up asks them. Carbon-14, briefly: all living things contain a little; scientists use it to find the age of old wood and bone (a later unit).')]))

# ---------- 12 ions (wide; the meter over d1; the rule cards cover it; the check beside the meter at cl-q; the proton play over d1)
CK12 = dict(q='A particle has 17 protons and 18 electrons. What is it?',
            opts=['An argon atom, because it has 18 electrons','A chlorine cation, Cl⁺','A chloride anion, Cl⁻'], right='C',
            ans='C. 17 − 18 = −1. 17 protons always means chlorine.',
            fb=['Electrons do not set the element. 17 protons always means chlorine.','More electrons than protons gives a negative charge, not a positive one.',
                'Right. 17 − 18 = −1. 17 protons always means chlorine.'])
S.append(slide('s12','t-concept wide','Ions: gaining and losing electrons','Ions','Reading §2.2.5',f'''    {sim('s12-sim','ionMeter','An ion charge meter: a dial from 3− to 3+ with the needle, and two tally rows, 11 protons with plus signs in the nucleus and 11 electrons with minus signs in the cloud, every proton matched: charge 0, sodium. Then one electron leaves: 10 electrons, the unmatched proton ringed, charge +1, Na⁺. Then 17 protons and 18 electrons with the charge as a question mark; then charge −1, chlorine, Cl⁻, an anion. Then a proton joins sodium: 12 protons, magnesium, a different element, not a sodium ion.')}
{band('s12-row',caps('s12',[('A neutral sodium atom: 11 protons, 11 electrons, no charge.','sodium'),('Sodium loses one electron. What will its charge be?','predict'),
  ('11 protons, 10 electrons: a charge of +1. It is now an ion '+es('ion')+'.','one electron leaves'),('What if sodium gained a proton instead?','predict'),
  ('12 protons make magnesium, a new element, not a sodium ion.','a proton')]))}
    <div class="sidecol col acc" id="s12-side">
{check('s12',CK12['q'],CK12['opts'],True,CK12['ans'],CK12['right'],CK12['fb'])}
    </div>
{cover('s12-cv', rulecard('s12-r1',['Lose electrons: a positive ion, a cation '+es('catión')+'.','Gain electrons: a negative ion, an anion '+es('anión')+'.'],tag='Ions',formula='charge = protons − electrons'), 'rule')}
{cover('s12-cv2', rulecard('s12-r2',['Ions form when atoms lose or gain electrons.','The protons, and so the element, stay the same.'],tag='Key idea'), 'rule')}''',
 'The reading\'s §2.2.5: "In a neutral atom, the numbers of protons and electrons are equal, so the charges cancel. Atoms can lose or gain electrons. Then the atom has a charge and is called an ion." Box "charge = protons − electrons". "Sodium loses 1 electron and becomes Na⁺ (11 − 10 = +1)." "Chlorine gains 1 and becomes Cl⁻ (17 − 18 = −1)." '
 '"Ions never form by changing protons. Protons stay in the nucleus during chemical changes. Changing the protons would make a different element." (std: "an atom with 12 protons is magnesium"). The meter\'s simnote: in real atoms the protons are held in the nucleus and cannot be added or removed by chemical change, so the proton stage never happens in chemistry. '
 'On the proton stage the needle still reads +1, because 12 protons and 11 electrons do not cancel, but the particle is magnesium, not a sodium ion (plan call 15). Why sodium loses exactly one electron is Lesson 2.5. '
 'Before the rule card the meter shows no "anion" or "cation" and the sodium ion\'s chip reads "ion": the rule card names them. The check is the bank\'s b-r11; it stands beside the meter at cl-q, where the unmatched line reads "Compare the two rows." (the check\'s subject, not its answer).',
 [dict(show=['s12-p0','s12-sim','s12-row'],stage='s12-sim:na',focus='s12-sim',note='The ion charge meter. A neutral sodium atom: 11 protons in the nucleus, 11 electrons in the cloud. Every proton is matched: no charge, the needle at 0.'),
  dict(hide='s12-p0',show='s12-p1',note='Prediction: sodium loses one electron. What will its charge be? Students write a number with its sign. Listen for "−1" (losing a negative particle leaves the positive ones unmatched).'),
  dict(hide='s12-p1',show='s12-p2',stage='s12-sim:na+',note='One electron leaves the cloud. 11 protons, 10 electrons: a charge of +1, the unmatched proton ringed. It is now an ion (ion): Na⁺, read "sodium ion, charge plus one". The prediction\'s answer: +1. Ask the bank\'s b-r10 aloud: a sodium atom becomes Na⁺; what happened? It lost one electron. Not "it gained one proton" (that would make magnesium), and not "it gained one electron" (that would make the charge negative).'),
  dict(hide=['s12-sim','s12-row'],show=['s12-cv','s12-r1'],stage='s12-sim:cl-q',note='Students copy the rule card: charge = protons − electrons. Lose electrons: a positive ion, a cation (catión). Gain electrons: a negative ion, an anion (anión).'),
  dict(hide='s12-cv',show=['s12-check','s12-sim','s12-side'],focus='s12-sim',note='Hands up for A, B or C. The check stands beside the meter: 17 protons, 18 electrons, the charge as a question mark. Compare the two rows. Listen for "argon, 18 electrons" (electrons taken for the element) and "a cation" (more electrons taken for positive).'),
  dict(show='s12-ans',hide='s12-q',stage='s12-sim:cl-',cls={'s12-c':'right','s12-check':'done'},note='The meter shows 1 unmatched electron: charge −1, chlorine, Cl⁻, an anion. The question steps back for the answer line. ' + ans_note('C','17 − 18 = −1; with 17 protons it is chlorine, and a negative ion is an anion: Cl⁻.',[('A','argon','electrons do not determine the element; protons do. 17 protons always means chlorine.'),('B','a chlorine cation','more electrons than protons gives a negative charge; cations are positive and have fewer electrons than protons.')])),
  dict(hide=['s12-side','s12-p2'],show=['s12-p3','s12-row'],stage='s12-sim:na',note='Back to neutral sodium. Prediction: what if sodium gained a proton instead? Hands up: a sodium ion, Na⁺; or something else? Listen for "it gained a proton" (ag2: a positive ion from a proton).'),
  dict(hide='s12-p3',show='s12-p4',stage='s12-sim:proton',note='A proton joins the nucleus: 12 protons make magnesium, a new element, not a sodium ion. The needle still reads +1, because 12 protons and 11 electrons do not cancel, but the particle is magnesium. In chemistry this never happens: protons stay in the nucleus during chemical changes.'),
  dict(hide=['s12-sim','s12-row'],show=['s12-cv2','s12-r2'],note='Students copy the key idea: ions form when atoms lose or gain electrons. The protons, and so the element, stay the same. Why sodium loses exactly one electron is Lesson 2.5.')]))

# ---------- 13 the three particles (t-summary: carbon-12 with its three callouts beside the thread card)
S.append(slide('s13','t-summary s13','The three particles','Summary','Reading §2.2 Review',f'''    {sim('s13-sim','atomScale','The carbon-12 atom of slide 7 with three callouts: protons (+1), the element; neutrons (0), the isotope; electrons (−1), the charge. The caption Not to scale.')}
    <div class="card thread" id="s13-th" data-label="the thread"><p class="tag">The three particles</p><p id="s13-t1" data-label="protons">{THREAD[0]}</p><p id="s13-t2" data-label="neutrons and electrons">{THREAD[1]}</p></div>''',
 'The reading\'s chapter review table, "What it determines": proton, the element (Z); neutron, the isotope (with Z, gives A); electron, the charge (ion or neutral). The thread of the lesson: count the protons, they name the element. Period 1 ends here.',
 [dict(show=['s13-t1','s13-th'],stage='s13-sim:sum',focus='s13-sim',note='The same carbon-12 atom as slides 7 and 8, with three callouts. Protons, charge +1: they set the element. Students say the thread together: count the protons; they name the element.'),
  dict(show='s13-t2',note='Neutrons, charge 0: they make isotopes (slides 10 and 11). Electrons, charge −1: they set the charge (slide 12). End of period 1.')]))

# ---------- 14 warm-up (period 2 starts; the questions first, then the timer with the frames and the bank, then one answer per press)
S.append(slide('s14','t-turn two','Warm-up','Warm-up','Reading §2.2 Review',f'''    <div class="stack s14s">
      <div class="phaseA" id="s14-A">
        <div class="qrow" id="s14-q" data-label="answer in your notebook, 60 s">
          <div class="card"><p>Answer in your notebook.</p><ol class="frames"><li>Protons and neutrons are in the {GAP}.</li><li>Technetium-99m (Z = 43) has {GAP} neutrons.</li><li>Isotopes of one element differ in their number of {GAP}.</li></ol>{bank(["nucleus","electron cloud","56","99","neutrons","protons"])}</div>
          <div class="timer"></div>
        </div>
        <table class="tbl fill wu" id="s14-tbl">
          <thead><tr><th>Question</th><th>Answer</th></tr></thead>
          <tbody>
            <tr><td>Where are protons and neutrons?</td><td class="slot"><span data-b="s14-a1" data-label="answer 1">In the tiny nucleus at the center.</span></td></tr>
            <tr><td>Technetium-99m has atomic number 43. How many neutrons does it have?</td><td class="slot"><span data-b="s14-a2" data-label="answer 2">99 − 43 = 56 neutrons.</span></td></tr>
            <tr><td>How do isotopes of one element differ?</td><td class="slot"><span data-b="s14-a3" data-label="answer 3">In their numbers of neutrons, so their mass numbers.</span></td></tr>
          </tbody>
        </table>
      </div>
    </div>''',
 'Period 2 starts here: no new targets (the five were set on slide 5). The three questions retrieve period 1: where the particles are (slide 7), counting neutrons (slides 8 and 9), isotopes (slide 10). The second question is the bank\'s b-s-iso; the reading gives technetium-99m 43 protons and 56 neutrons. The frames and the bank support the written answers.',
 [dict(note='Students read the three questions while you take attendance.'),
  dict(show='s14-q',timer=60,note='Sixty seconds. Students answer in the notebook with the three frames; the word bank stays up.'),
  dict(show='s14-a1',note='Protons and neutrons are in the tiny nucleus at the center; electrons are in the cloud (slide 7). Listen for "in orbits around the nucleus".'),
  dict(show='s14-a2',note='99 − 43 = 56 neutrons (the bank\'s b-s-iso). Not 99 (the mass number, protons plus neutrons) and not 43 (the protons). The m only means the nucleus holds extra energy; it changes no particle counts.'),
  dict(show='s14-a3',note='Isotopes of one element differ in their numbers of neutrons, so their mass numbers (slide 10). Listen for "in their electrons" (that makes an ion).')]))

# ---------- 15 ions: I do, we do, you do (t-example: the meter left, the column right; the you do's check in the column; then the card)
CK15 = dict(q='An aluminum ion has 13 protons and 10 electrons. What is its charge, and what kind of ion is it?',
            opts=['anion, Al³⁻','cation, Al³⁺','neutral atom'], right='B',
            ans='B. 13 − 10 = +3. It lost 3 electrons: the cation Al³⁺.',
            fb=['Fewer electrons than protons gives a positive charge, not a negative one.','Right. 13 − 10 = +3. It lost 3 electrons: the cation Al³⁺.',
                '13 protons and 10 electrons do not cancel. The charge is +3.'])
STEPS15 = ['1. Count the electrons after the change.','2. charge = protons − electrons','3. Positive is a cation. Negative is an anion.']
S.append(slide('s15','t-example w67','Ions: I do, we do, you do','Practice','Reading §2.2.5',f'''    <div class="leftcol"><div class="stack">
      {sim('s15-sim','ionMeter','The ion charge meter: magnesium with 12 protons and 12 electrons, then two electrons leave: 10 electrons, charge +2, Mg²⁺, a cation. Then oxygen with 8 and 8, then two electrons join: 10 electrons, charge −2, O²⁻, an anion. Then 13 protons and 10 electrons, aluminum, the charge as a question mark; then charge +3, Al³⁺, a cation.')}
    </div></div>
    <div class="col acc cnt" id="s15-col">
      <div class="card head reg" id="s15-h" data-label="the steps"><p class="tag">Steps</p>{''.join(f'<p>{t}</p>' for t in STEPS15)}</div>
      {crow('s15-i','I do','A magnesium atom (12 protons) loses 2 electrons.',[('12 − 2 = 10 electrons','electrons'),('charge = 12 − 10 = +2','charge'),('The cation Mg²⁺. It is still magnesium.','the ion')],'I do')}
      {crow('s15-w','We do','An oxygen atom (8 protons) gains 2 electrons.',[('8 + 2 = 10 electrons','electrons'),('charge = 8 − 10 = −2','charge'),('The anion O²⁻, the oxide ion.','the ion')],'we do')}
      {crow('s15-y','You do','An aluminum ion has 13 protons and 10 electrons.',[('13 − 10 = +3.','the result'),('It lost 3 electrons: the cation Al³⁺.','the ion')],'you do')}
      {card('s15-c1','Electrolytes',['Ions in your body are electrolytes '+es('electrolitos')+'.','Na⁺ and K⁺ carry nerve signals. Ca²⁺ makes muscles contract.'],'electrolytes','reg')}
    </div>
{cover('s15-cq', check('s15',CK15['q'],CK15['opts'],False,CK15['ans'],CK15['right'],CK15['fb'],tag='You do'), 'check', 'pcover pchk')}''',
 'The reading\'s §2.2.5 worked examples: Watch (magnesium loses 2 electrons: "12 − 2 = 10 electrons", "protons − electrons = 12 − 10 = +2", "the cation Mg²⁺. It is still magnesium, with 12 protons."), Finish it (oxygen gains 2: "8 + 2 = 10 electrons", "8 − 10 = −2", "the anion O²⁻, called the oxide ion"; the hint "Find the charge first.") and On your own (13 protons, 10 electrons: Al³⁺, the check). '
 '"Ions in your body": "Your body fluids contain ions called electrolytes. Na⁺ and K⁺ carry signals in your nerves. Ca²⁺ makes muscles contract. Cl⁻ helps balance water in your body. Sweat removes some of these ions, so sports drinks add sodium and potassium back." '
 'The full symbol ²³₁₁Na⁺ (11 protons, 12 neutrons, 10 electrons) is said as the step that joins isotope notation and ions. The you do\'s check covers the picture and the column, its three options in one row; the meter shows the question\'s stage first, then takes Al³⁺ under the check and comes back at rest with the result lines.',
 [dict(show=['s15-h','s15-i','s15-sim'],stage='s15-sim:mg',focus='s15-h',note='The steps: count the electrons after the change; charge = protons − electrons; positive is a cation, negative is an anion. I do: a magnesium atom, 12 protons, loses 2 electrons. The meter shows neutral magnesium, 12 and 12.'),
  dict(show='s15-i1',stage='s15-sim:mg2+',note='Two electrons leave the cloud: 12 − 2 = 10 electrons. A press during the play lets it finish.'),
  dict(show='s15-i2',stage='s15-sim:mg2+',note='charge = protons − electrons = 12 − 10 = +2: two unmatched protons, ringed.'),
  dict(show='s15-i3',stage='s15-sim:mg2+',note='A positive ion: the cation Mg²⁺, read "magnesium ion, charge two plus". It is still magnesium, with 12 protons.'),
  dict(hide=['s15-i1','s15-i2','s15-i3'],show='s15-w',stage='s15-sim:o',note='We do: an oxygen atom, 8 protons, gains 2 electrons. Students say each step before the press. The hint: find the charge first.'),
  dict(show='s15-w1',stage='s15-sim:o2-',note='Two electrons join the cloud: 8 + 2 = 10 electrons.'),
  dict(show='s15-w2',note='charge = 8 − 10 = −2: two unmatched electrons.'),
  dict(show='s15-w3',note='The anion O²⁻, the oxide ion. It is still oxygen, with 8 protons. Ask the bank\'s b-s-ion aloud: a potassium atom, 19 protons, becomes K⁺; how many electrons? 18. Not 20 (19 − 20 = −1) and not "19, with one extra proton" (20 protons would be calcium).'),
  dict(hide=['s15-w1','s15-w2','s15-w3'],show='s15-y',stage='s15-sim:al-q',note='You do: an aluminum ion has 13 protons and 10 electrons. The meter shows both rows with the charge as a question mark. Students read the question; the check follows.'),
  dict(hide=['s15-sim','s15-col'],show=['s15-check','s15-cq'],note='You do, the reading\'s On your own: an aluminum ion has 13 protons and 10 electrons. What is its charge, and what kind of ion is it? Students work in the notebook, then hands up. Count the electrons first.'),
  dict(show='s15-ans',hide='s15-q',stage='s15-sim:al3+',cls={'s15-b':'right','s15-check':'done'},note='The question steps back for the answer line; behind the check the meter takes Al³⁺. ' + ans_note('B','13 − 10 = +3; it lost 3 electrons, so it is the cation Al³⁺.',[('A','anion, Al³⁻','fewer electrons than protons gives a positive charge, not a negative one.'),('C','neutral atom','13 protons and 10 electrons do not cancel; the charge is +3.')])),
  dict(hide='s15-cq',show=['s15-y1','s15-y2','s15-sim','s15-col'],note='The meter shows +3: three unmatched protons, Al³⁺. 13 − 10 = +3; it lost 3 electrons: the cation Al³⁺, still aluminum with 13 protons.'),
  dict(show='s15-c1',note='Ions in your body are electrolytes (electrolitos). Na⁺ and K⁺ carry nerve signals; Ca²⁺ makes muscles contract; Cl⁻ helps balance water. Sweat removes some of these ions, so sports drinks add sodium and potassium back. The full symbol ²³₁₁Na⁺: 11 protons, 23 − 11 = 12 neutrons, 10 electrons: isotope notation and ions together.')]))

# ---------- 16 checkpoint routine
steps = [('Think · 30 s','alone, no talking'),('Talk · 60 s','tell your partner, then listen'),('Write · 90 s','use the sentence frames'),('Self-check','tick each criterion; did you count the protons?'),('Compare','read the sample and fix one line')]
sr = '\n'.join(f'        <li id="s16-s{k+1}"><b class="lbl">{a}</b><span>{b}</span></li>' for k,(a,b) in enumerate(steps))
S.append(slide('s16','t-routine','Checkpoint routine','Checkpoint','Reading §2.2 Review',f'''    <div class="card prompt"><p>Each checkpoint uses five steps.</p></div>
    {rail('s16')}
    <ol class="steprows">
{sr}
    </ol>''',
 'Routine for slides 17 to 19: think 30 s, talk 60 s, write 90 s, self-check, compare, as Lesson 2.1. The self-check adds: "Did you count the protons?"',
 [dict(note='Explain that the routine repeats for each question.')]+
 [dict(cls=dict([(f's16-r{j+1}','done') for j in range(k)]+[(f's16-s{j+1}','') for j in range(k)]+[(f's16-r{k+1}','now'),(f's16-s{k+1}','now')]),label=['think','talk','write','self-check','compare'][k],note=n) for k,n in enumerate(['Think: silent, no pencils.','Talk: partner A first, then partner B.','Write: the sentence frames and word bank stay on screen.','Self-check: tick each criterion you met. Did you count the protons?','Compare: read the sample answer and fix one line.'])]))

# ---------- 17 to 19 checkpoints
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
          dict(show=f'{p}-check',cls={f'{p}-r3':'done',f'{p}-r4':'now'},note='Students tick each criterion they met and fix one line. Did they count the protons?'),
          dict(show=f'{p}-sample',hide=f'{p}-pr',cls={f'{p}-r4':'done',f'{p}-r5':'now'},note='The question steps back for the sample (the 35-word budget). ' + notes[1])]
    return slide(sid,'t-routine',title,'Checkpoint',ref,body,'Routine: think 30 s, talk 60 s, write 90 s, self-check, compare. The question stays on screen until the sample.',fr)
S.append(checkpoint('s17','Checkpoint 1','Reading §2.2.4',
  'A student says carbon-14 is not carbon, because it is heavier. Explain the error.',
  'Read the question. How many protons does every carbon atom have?',
  [f'Carbon-14 has {GAP} protons, like every carbon atom.',f'Protons set the {GAP}.',f'Its two extra {GAP} make it heavier.',f'So carbon-14 is an {GAP} of carbon.'],
  ['6','element','neutrons','isotope','electrons'],
  ['6 protons?','protons set the element?','neutrons change the mass number?','an isotope?'],
  'Carbon-14 has 6 protons, like every carbon atom. Protons set the element. Its two extra neutrons make it heavier. So carbon-14 is an isotope of carbon.',
  ['Read the prompt aloud. Ask: how many protons does every carbon atom have? What does "heavier" come from?','Compare with the sample. The criteria: 6 protons; protons set the element; neutrons change the mass number; an isotope (slides 8 and 10).'],
  '"heavier means a new element" (ag1, ag4).'))
S.append(checkpoint('s18','Checkpoint 2','Reading §2.2.5',
  'A student says Ca²⁺ has 22 protons. Explain the error.',
  'Read the question. When an ion forms, what changes?',
  [f'Ions form when atoms lose or gain {GAP}.',f'Ca²⁺ still has {GAP} protons.',f'It lost 2 electrons, so it has {GAP} electrons.',f'With 22 protons, it would be a different {GAP}.'],
  ['electrons','20','18','element','protons'],
  ['ions form from electrons?','still 20 protons?','18 electrons?','22 protons: another element?'],
  'Ions form when atoms lose or gain electrons. Ca²⁺ still has 20 protons. It lost 2 electrons, so it has 18 electrons. With 22 protons, it would be a different element.',
  ['Read the prompt aloud (the bank\'s b-r12, written). Ask: when an ion forms, do the protons change?','Compare with the sample. The criteria: ions form from electrons; calcium keeps its 20 protons; 20 − 18 = +2; 22 protons would be titanium, a different element (slide 12).'],
  '"a 2+ ion has 2 extra protons" (b-r12\'s common mix-up).'))
S.append(checkpoint('s19','Checkpoint 3','Reading §2.2.1',
  'Why was the neutron so much harder to find than the electron?',
  'Read the question. What do fields do to a charged particle?',
  [f'A neutron has no {GAP}.',f'So electric and magnetic fields do not {GAP} it.',f'Chadwick found it through the {GAP} it knocked out of wax.'],
  ['charge','bend','protons','mass','electrons'],
  ['no charge?','fields do not bend it?','found through the protons it knocked out?'],
  'A neutron has no charge. So electric and magnetic fields do not bend it. Chadwick found it through the protons it knocked out of wax.',
  ['Read the prompt aloud. Ask: how did Thomson find the electron in Lesson 2.1? Fields bent its beam.','Compare with the sample. The criteria: no charge; fields do not bend it; Chadwick saw only the protons it knocked loose (slide 6). The reading: neutral particles are hard to find because fields do not bend them.'],
  '"it was too small to see" (size is not the reason).'))

# ---------- 20 predictions and exit ticket (2.1 slide 25's layout: the three answers, then the CER on the driving question, visible
# throughout; the reading's four starters; the sample in two frames)
def pa(p, n, q, letter, right, reason, lab):
    return f'''      <div class="card check done" id="{p}" data-label="{lab}" data-mode="none"><p class="tag">Question {n}</p><p class="q">{q}</p><ol class="opts" data-lay="row"><li class="opt right"><b>{letter}</b><span>{right}</span></li></ol><p class="reason">{reason}</p></div>'''
SELF = ['claim','evidence','reasoning','a science word']
S.append(slide('s20','t-routine t-exit','Predictions and exit ticket','Exit ticket','Reading §2.2 Review',f'''    <div class="stack">
      <div class="phaseA" id="s20-A" data-label="answers">
        <div class="stack">
{pa('s20-p1',1,Q1,'B',QO1[1],'Only protons set the element. An extra neutron makes an isotope.','answer 1')}
{pa('s20-p2',2,Q2,'A',QO2[0],'Isotopes of one element have different numbers of neutrons.','answer 2')}
{pa('s20-p3',3,Q3,'C',QO3[2],'A positive ion has lost electrons. Its protons never change.','answer 3')}
        </div>
        <p class="handsup">Hands up if you predicted this.</p>
      </div>
      <div class="phaseB" id="s20-B" data-label="exit ticket">
        <div class="card prompt reg dq">{DQH}</div>
        <ol class="rail"><li id="s20-r1">Claim</li><li id="s20-r2">Evidence</li><li id="s20-r3">Reasoning</li><li id="s20-r4">Self-check</li><li id="s20-r5">Sample</li></ol>
        <div class="rt-main">
          <div class="acc">
            <div class="card phase" id="s20-fr" data-label="claim"><p class="tag">Write</p><ol class="frames">
              <li id="s20-f1">An atom's element is determined by {GAP}.</li>
              <li id="s20-f2" data-label="evidence">Two atoms of the same element can differ in {GAP}, which makes them {GAP}.</li>
              <li id="s20-f3" data-label="reasoning">An atom becomes an ion when it {GAP}, but never when {GAP}.</li>
              <li id="s20-f4" data-label="example">For example, iodine-131 and iodine-127 {GAP}.</li>
            </ol>
            {bank(['protons','neutrons','isotopes','loses or gains electrons','its protons change'])}</div>
            <div class="card" id="s20-check" data-label="self-check"><p class="tag">Self-check: did you write</p><p class="chips">{''.join(f'<span class="chip"><span class="line">{c}</span></span>' for c in SELF)}</p></div>
            <div class="card reg" id="s20-sample" data-label="sample: claim and evidence"><p class="tag">Sample: claim and evidence</p><p>An atom's element is determined by its protons. Two atoms of the same element can differ in neutrons, which makes them isotopes.</p></div>
            <div class="card reg" id="s20-sample2" data-label="sample: reasoning"><p class="tag">Sample: reasoning</p><p>An atom becomes an ion when it loses or gains electrons. Its protons never change. For example, iodine-131 and iodine-127 both have 53 protons.</p></div>
          </div>
          <div class="timer"></div>
        </div>
      </div>
    </div>''',
 'Predictions from slide 4 come back first; students check their letters. Each reason is the anticipation guide\'s own feedback, cut. Then the CER exit ticket on the driving question, which stays on screen throughout, also while the sample shows. '
 'The four frames are the reading\'s own starters, blanks in place of its ellipses (plan call 16). The bank is the deck\'s, from the glossary (the reading gives none). The sample shows in two frames to stay inside 35 words; its third starter is split at the comma into two sentences: "An atom becomes an ion when it loses or gains electrons. Its protons never change." '
 'The criteria: a claim that answers the question (protons name the element); evidence that atoms of one element differ in neutrons (isotopes); reasoning that ions change electrons, never protons; an example with numbers; at least one science word. The sample\'s iodine line ties back to the hook. Collect the exit tickets.',
 [dict(show=['s20-A','s20-p1'],note='Question 1 from slide 4: add a neutron to an atom; does it become a different element? Answer B, no, it stays the same element: only protons set the element; an extra neutron makes an isotope (slides 8 and 10). Hands up if you predicted this. Compare with the counts from slide 4.'),
  dict(hide='s20-p1',show='s20-p2',note='Question 2: do all atoms of one element have the same mass? Answer A, no, some are heavier: isotopes of one element have different numbers of neutrons (slide 10). Hands up.'),
  dict(hide='s20-p2',show='s20-p3',note='Question 3: how does an atom get a positive charge? Answer C, it loses an electron: a positive ion has lost electrons; its protons never change (slide 12). Hands up.'),
  dict(hide='s20-A',show=['s20-B','s20-fr','s20-f1'],cls={'s20-r1':'now'},note='Exit ticket on the driving question: what makes an atom the element it is? How can atoms of one element differ? Claim first, with the first starter.'),
  dict(show='s20-f2',cls={'s20-r1':'done','s20-r2':'now'},note='Evidence: how atoms of one element can differ, and what that makes them (slides 10 and 11).'),
  dict(show=['s20-f3','s20-f4'],cls={'s20-r2':'done','s20-r3':'now'},timer=180,label='write 3 min',note='Reasoning: when an atom becomes an ion, and when it never does (slide 12); then the example of the two iodines (slide 11). Three minutes of writing.'),
  dict(show='s20-check',cls={'s20-r3':'done','s20-r4':'now'},note='Self-check with the four chips: a claim, evidence, reasoning, a science word.'),
  dict(show='s20-sample',cls={'s20-r4':'done','s20-r5':'now'},note='Compare the claim and the evidence with the sample; the question stays on screen.'),
  dict(hide=['s20-fr','s20-check'],show='s20-sample2',note='Compare the reasoning with the sample; the whole sample is on screen. Collect the tickets.')]))

# ---------- 21 rate your learning (five targets in two frames: two, then three; the 35-word budget)
REV = ['slide 6','slide 7','slides 8 and 9','slides 10 and 11','slides 12 and 15']
rt = '\n'.join(f'        <li id="s21-t{k+1}"><span><b class="mono lbl">{a}</b> {b}</span><span class="rev small">Review: {c}</span></li>' for k,((a,b),c) in enumerate(zip(ICAN, REV)))
S.append(slide('s21','t-routine','Rate your learning','Reflect','Reading §2.2 Review',f'''    <div class="scale lbl"><span>1 finger: not yet</span><span>2 fingers: almost</span><span>3 fingers: I can teach it</span></div>
    <p class="tag">I can</p>
    <ol class="rate">
{rt}
    </ol>''',
 'Fingers 1 to 3 for each target: the deck\'s target lines of slide 5. Students below 3 revisit the review slides named on the right, then the missions.',
 [dict(show=['s21-t1','s21-t2'],label='targets 2.2.1 and 2.2.2',note='Explain the scale: 1 not yet, 2 almost, 3 I can teach it. Fingers for targets 2.2.1 and 2.2.2, one at a time. Note who shows 1 and point to the review slides.'),
  dict(hide=['s21-t1','s21-t2'],show=['s21-t3','s21-t4','s21-t5'],label='targets 2.2.3 to 2.2.5',note='Fingers for targets 2.2.3 to 2.2.5, one at a time. Note who shows 1 and point to the review slides.')]))

# ---------- 22 next
S.append(slide('s22','t-summary tnext','Next','Next','Reading §2.2 Next',f'''    <div class="mrow m3">
      <div class="mission card">{use('ic-mfile','Icon: a folder with a magnifying glass','')}<b>Evidence file</b><span>6 cases</span></div>
      <div class="mission card">{use('ic-mbuild','Icon: an atom with its nucleus and electrons','')}<b>Atom builder</b><span>6 atoms or ions</span></div>
      <div class="mission card">{use('ic-mwork','Icon: a capsule with a medical cross','')}<b>Atoms at work</b><span>6 cases</span></div>
    </div>
    <div class="card"><p class="big">Next lesson: Average atomic mass</p></div>''',
 'Missions for Lesson 2.2 (the missions page, missions-2-2.html): Evidence file ("Historical and lab evidence", six cases), Atom builder ("Construct each atom or ion", six targets), Atoms at work (six cases). '
 'Next lesson: 2.3, Average atomic mass (the blueprint\'s lesson map). The bridge, the bank\'s b-s-am said aloud: every chlorine atom has 17 protons; chlorine-35 and chlorine-37 both exist. Is "the mass number of chlorine" a single number? No: each isotope has its own mass number, and the periodic table\'s 35.45 is an average (Lesson 2.3). Not "yes, 35.45" (that is the average atomic mass, not a mass number, which is always a whole number), and not "yes, 17" (that is the atomic number).',
 [dict(note='Point to the three missions. Then the bridge (the bank\'s b-s-am, said aloud): chlorine-35 and chlorine-37 both exist, so "the mass number of chlorine" is not one number; the periodic table\'s 35.45 is an average. Next lesson: average atomic mass.')]))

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
open(OUT, 'w', encoding='utf-8').write(html)
print('slides:', len(S))
