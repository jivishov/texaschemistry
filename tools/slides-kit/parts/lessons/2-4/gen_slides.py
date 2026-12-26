# Generates slides.html: the 25 slides of Lesson 2.4, Light and the quantized atom (workshop/plan/2-4.md revision 2, section 5; brief 01
# section B). Run by build.py 2 4. Helpers copied and adapted from parts/lessons/2-3/gen_slides.py (2.3's pattern, itself 2.2's; lessons
# never import each other; content24.py is this lesson's own file and computes every number the slides print).
# Each animation is placed only in the rooms the scratch bench proved for its stage (gen_scratch.py ROOMS): the hook (slide 2); the
# launch (slide 3); a wide concept slide's picture over its two-line caption band d1 (slides 7, 9, 11, 14, 15 and 18) or its three-line
# band d3 (slides 6 and 16), or beside the 691 px side column (side: the checks, their answers and the cards beside the picture on slides
# 7, 9, 11, 14, 15, 16 and 18); slide 12's summary (sum); the t-example picture beside its column (ex: slides 8, 10 and 17, the picture
# 55%). A card, a rule card, a table or a check that stands alone covers the picture area, one at a time (2.2's pcover); slide 6's first
# check, alone on its frame, steps down into the d3 band on its answer frame (the class pband), under the regions it answers.
# A stage that moves plays only on a host the frame before showed (waves pass, photons fade, levels drop32 and drop42, flame li and na,
# stove spill); a host that comes back with a new stage gets that stage on the frame before, while it is hidden, so it opens at rest.
import json, os, re, sys, html as H
sys.dont_write_bytecode = True
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import content24 as C
from content24 import nb_html, optli, eqline, uni, P
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'slides.html')
def js(v): return json.dumps(v, ensure_ascii=False)
# minutes per frame (RULES 9, plan section 5's brackets: 0.25 per reveal, 0.5 per prediction, 1 per check, 0.5 per answer, 1 per rule
# card, timers at most their frame's minutes); each slide sums to the plan's minutes (brief B9) and budget.json holds the sums
# (period 1 36.75, period 2 43.75). Slide 19 and the checkpoints split their minutes over their frames as 2.3's do.
TIMES = {
 's01':[0.5], 's02':[0.5,0.5,0.5,0.5], 's03':[0.25,0.5,0.75], 's04':[0.5,0.5,0.5], 's05':[0.5,0.5,0.5,0.5,0.5,0.25],
 's06':[0.5,1,0.75,1,0.5,1,0.75], 's07':[0.75,1,0.75,1], 's08':[0.75,0.25,0.5,0.25,0.5,0.25,0.25,0.5,0.25,1,0.5],
 's09':[0.75,1,1,0.5,0.5], 's10':[0.75,0.25,0.5,0.25,0.5,0.25,1.5,0.5], 's11':[0.75,0.25,0.5,0.25,1,0.5,1,0.5], 's12':[0.75,0.75],
 's13':[0.5,1,0.5,0.5,0.5], 's14':[0.5,0.5,0.25,0.25,1,0.5,0.75,1], 's15':[0.5,0.5,1,0.5,1.25], 's16':[0.5,0.5,0.5,0.5,1,0.5,1,0.5],
 's17':[0.75,0.25,0.5,0.5,0.25,0.5,0.5,1.5,0.5,0.25], 's18':[0.5,1,0.5,1,0.5,0.75], 's19':[0.25,0.05,0.05,0.05,0.05,0.05],
 's20':[0.2,0.5,1,1.5,0.025,0.025], 's21':[0.2,0.5,1,1.5,0.025,0.025], 's22':[0.2,0.5,1,1.5,0.025,0.025],
 's23':[0.5,0.5,0.5,3,0.25,0.25,0.25], 's24':[0.5,0.5,0.5], 's25':[0.5]}
def frames(sid, fr):
    assert len(TIMES[sid]) == len(fr), (sid, len(TIMES[sid]), len(fr))
    for f, t in zip(fr, TIMES[sid]):
        f['t'] = t
        f['note'] = uni(f.get('note', ''))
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
    per = 1 if int(sid[1:]) <= 12 else 2
    return f'''<section class="slide {cls}" id="{sid}" data-period="{per}" data-title="{H.escape(title, quote=True)}" data-sec="{sec}" data-ref="{ref}">
  <h2>{title}</h2>
  <div class="body">
{body}
  </div>
  <aside class="notes">{uni(notes)}</aside>
  {frames(sid, fr)}
</section>
'''
def check(p, q, opts, col, ans, right, fb, extra='', tag='Check', tail=''):
    # 2.3's check(): options stacked (col True), in one row (col False); fb one feedback line per option, the right one its reason;
    # tail after the answer line (the you-do's timer slot, slide 6's chips)
    L = 'col' if col else 'row'
    k = {'col': ' col1', 'row': ''}[L]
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
    # the caption band of a wide slide under the picture: d1 two 44 px lines (124 px), d3 three (172 px); one caption row per frame
    cs = ''.join(f'\n      <p class="caprow{(" " + c) if c else ""}" id="{i}" data-label={js(lab)}>{t}</p>' for i, t, lab, c in rows)
    return f'    <div class="ptrow rows {cls}" id="{bid}" data-label="caption"><div class="stack">{cs}\n    </div></div>'
def caps(p, rows, start=0):
    return [(f'{p}-p{k+start}', r[0], r[1], r[2] if len(r) > 2 else '') for k, r in enumerate(rows)]
def cover(i, inner, lab, cls='pcover', zoom=''):
    return f'    <div class="{cls}" id="{i}" data-label="{lab}"' + (f' data-zoom="{zoom}"' if zoom else '') + f'>{inner}</div>'
def side(i, inner):
    return f'    <div class="sidecol col acc" id="{i}">\n{inner}\n    </div>'
def bigcard(i, text, lab, tag='Predict', cls='prompt reg'):
    t = f'<p class="tag">{tag}</p>' if tag else ''
    return f'<div class="card {cls}" id="{i}" data-label="{lab}">{t}' + ''.join(f'<p class="big">{x}</p>' for x in (text if isinstance(text, list) else [text])) + '</div>'
def card(i, tag, lines, lab, cls=''):
    return f'<div class="card{(" " + cls) if cls else ""}" id="{i}" data-label="{lab}"><p class="tag">{tag}</p>' + ''.join(f'<p>{t}</p>' for t in lines) + '</div>'
def rulecard(i, lines, tag='Rule', cls='', formula=None, after=''):
    f = f'<p class="fml" data-zoom="none">{formula}</p>' if formula else ''
    return f'<div class="card rule reg{(" " + cls) if cls else ""}" id="{i}" data-label="rule"><p class="tag">{tag}</p>' + ''.join(f'<p class="big">{t}</p>' for t in lines) + f + '</div>' + after
def es(t): return f'<span class="es">({t})</span>'
def chips(i, items, lab, cls=''):
    # word chips: a term with its Spanish (plan call 4: on the card or a chip, after the evidence); each chip one line (2.3's self-check)
    return f'<p class="chips{(" " + cls) if cls else ""}" id="{i}" data-label="{lab}">' + ''.join(f'<span class="chip"><span class="line">{t} {es(e)}</span></span>' for t, e in items) + '</p>'
GAP = '<span class="gap"></span>'
def bank(xs, i=None, label=True): return f'<p class="bank"{(" id=" + js(i)) if i else ""}>' + ('<b>Word bank:</b> ' if label else '') + ' '.join(f'<span class="term">{b}</span>' for b in xs) + '</p>'
def rail(p, names=('Think','Talk','Write','Self-check','Compare')):
    return '<ol class="rail">' + ''.join(f'<li id="{p}-r{k+1}">{t}</li>' for k, t in enumerate(names)) + '</ol>'

# the constants as the slides print them (the reading's U2.C and U2.H)
CS = f'{P(C.C, 4)} m/s'
HS = f'{P(C.H_, 4)} J·s'
assert CS == '2.998 × 10^8 m/s' and HS == '6.626 × 10^−34 J·s'
def neg(s): return s.replace('-', '−')
def eq_if(t): return eqline(t) if ' = ' in t else t
def stepf(t): return re.sub(r'([fEλ] = [^,.]+?)(?=[,.])', r'<span class="nw">\1</span>', t)  # a step's short formula keeps together

# the word and mission icons (lesson sprite, new). Colors as plan section 3 and call 7: light waves --accent, packets with an --ink
# keyline, the strip 2.1's dark #0b0b12 with spectral lines in their colors. The four clicker icons are 2.1's.
SPRITE = '''<svg class="sprite" aria-hidden="true" style="position:absolute;width:0;height:0;overflow:hidden"><defs>
<symbol id="ic-next" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M48 30v40l32-20Z" class="f-acc"/></symbol>
<symbol id="ic-back" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M72 30v40L40 50Z" class="f-acc"/></symbol>
<symbol id="ic-blank" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><rect x="34" y="30" width="52" height="34" rx="4" class="f-ink"/><path d="M52 74h16" class="k-ink" stroke-width="5" stroke-linecap="round"/></symbol>
<symbol id="ic-start" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M30 34v-8h10M90 34v-8H80M30 66v8h10M90 66v8H80" fill="none" class="k-acc" stroke-width="5" stroke-linecap="round"/><path d="M52 38v24l20-12Z" class="f-acc"/></symbol>
<symbol id="ic-emr" viewBox="0 0 160 120"><path d="M12 60q14 -34 28 0t28 0t28 0t28 0" fill="none" class="k-acc" stroke-width="7" stroke-linecap="round"/><path d="M128 42l22 18-22 18Z" class="f-acc"/></symbol>
<symbol id="ic-wl" viewBox="0 0 160 120"><path d="M10 74q20 -50 40 0t40 0t40 0" fill="none" class="k-acc" stroke-width="7" stroke-linecap="round"/><path d="M30 34v-14M110 34v-14M30 27h80" fill="none" class="k-ink" stroke-width="5" stroke-linecap="round"/></symbol>
<symbol id="ic-freq" viewBox="0 0 160 120"><path d="M8 64q12 -36 24 0t24 0t24 0t24 0t24 0t24 0" fill="none" class="k-acc" stroke-width="7" stroke-linecap="round"/><path d="M80 12v96" class="k-ink" stroke-width="5" stroke-dasharray="10 8"/></symbol>
<symbol id="ic-photon" viewBox="0 0 160 120"><rect x="16" y="34" width="128" height="52" rx="26" class="f-card2 k-ink" stroke-width="5"/><path d="M36 60q8 -20 16 0t16 0t16 0t16 0t16 0t16 0" fill="none" class="k-acc" stroke-width="6" stroke-linecap="round"/></symbol>
<symbol id="ic-mnum" viewBox="0 0 160 120"><rect x="40" y="8" width="80" height="104" rx="12" class="f-card2 k-ink" stroke-width="5"/><rect x="52" y="20" width="56" height="24" rx="4" class="f-ink"/><circle cx="62" cy="62" r="7" class="f-acc"/><circle cx="80" cy="62" r="7" class="f-acc"/><circle cx="98" cy="62" r="7" class="f-acc"/><circle cx="62" cy="84" r="7" class="f-acc"/><circle cx="80" cy="84" r="7" class="f-acc"/><circle cx="98" cy="84" r="7" class="f-e"/></symbol>
<symbol id="ic-mdet" viewBox="0 0 160 120"><rect x="8" y="22" width="112" height="44" rx="6" fill="#0b0b12" class="k-ink" stroke-width="3"/><path d="M30 26v36" stroke="#ff2a1f" stroke-width="8"/><path d="M66 26v36" stroke="#00c2ff" stroke-width="8"/><path d="M82 26v36" stroke="#5a2bff" stroke-width="8"/><path d="M94 26v36" stroke="#8a2be2" stroke-width="8"/><circle cx="112" cy="78" r="22" fill="none" class="k-ink" stroke-width="7"/><path d="M128 94l20 20" class="k-ink" stroke-width="10" stroke-linecap="round"/></symbol>
<symbol id="ic-mlamp" viewBox="0 0 160 120"><path d="M80 10a34 34 0 0 1 20 62v12H60V72a34 34 0 0 1 20 -62Z" class="f-card2 k-ink" stroke-width="5" stroke-linejoin="round"/><path d="M62 92h36M66 102h28" class="k-ink" stroke-width="6" stroke-linecap="round"/><path d="M71 38q0 -12 10 -12t10 10q0 8 -10 12v8" fill="none" class="k-acc" stroke-width="6" stroke-linecap="round"/><circle cx="81" cy="64" r="4" class="f-acc"/></symbol>
</defs></svg>'''

S = []
DQ = 'How does the light from an element reveal what is happening inside its atoms?'
DQH = f'<p>{DQ}</p>'
THREAD = ['One wavelength, one frequency, one photon energy', 'Shorter wavelength, higher frequency, more energy per photon']
R = C.NM
# ---------- 1 cover
S.append(slide('s01','t-cover','Light and the quantized atom','Lesson 2.4','Reading §2.4',f'''    <div class="card dq reg"><p class="tag">Driving question</p>{DQH}</div>
    <div class="r800">
      <div class="key">{use('ic-next','Next button',vb='0 0 120 100')}<b>Next</b><span>next step</span></div>
      <div class="key">{use('ic-back','Back button',vb='0 0 120 100')}<b>Back</b><span>one step back</span></div>
      <div class="key">{use('ic-blank','Blank button',vb='0 0 120 100')}<b>Blank</b><span>zoom part by part<br>twice fast: blank</span></div>
      <div class="key">{use('ic-start','Start button',vb='0 0 120 100')}<b>Start</b><span>full screen</span></div>
    </div>''',
 '<b>Driving question.</b> The reading\'s own question, in full (14 words): "How does the light from an element reveal what is happening inside its atoms?" Slide 3 asks it; the exit ticket (slide 23) answers it. '
 '<b>Order of the unit.</b> 2.1 atomic models (Bohr\'s levels and hydrogen\'s lines); 2.2 inside the atom: particles, isotopes, ions; 2.3 average atomic mass; 2.4 light and the quantized atom (this deck); 2.5 arranging electrons. '
 '<b>Pacing: two periods.</b> Period 1 (slides 1 to 12, about 36.75 minutes) is the light half: the spectrum, c = λf and E = hf (objectives 2.4.1 to 2.4.3); start the mission Light by the numbers with the time left. '
 'Period 2 (slides 13 to 25, about 43.75 minutes) is the atoms half: the warm-up, flame tests, spectra, energy levels and fingerprints (2.4.4 to 2.4.6), three checkpoints, the exit ticket and the rating. The missions follow: Light by the numbers, Spectrum detectives and Mystery lamps. '
 '<b>Out of core, never shown.</b> Chemical bonds (Units 4 to 6; the reading\'s "break a bond" is said in the notes only); the flame lab\'s molecular bands and potassium\'s lines past 700 nm; photon energies in eV; electron configurations, sublevels and orbitals (Lesson 2.5); the region bounds as numbers to compute with; the case file\'s frequency and energy tasks for helium\'s line; MRI and helium supply. '
 '<b>Simulations and safety.</b> The flame lab (slide 14), the lamps and the dye (slide 11) are simulations: the flame is labeled "Simulation only.". A real flame test is a teacher demonstration only, with eye protection, a clean wire loop and the room\'s fire rules; students never handle the burner. '
 '<b>Honors.</b> The Honors boxes are in slide 10\'s notes (E = hc ÷ λ in one step) and slide 16\'s notes (hydrogen\'s level energies and the drop to n = 1): never on screen, never assessed. '
 '<b>Sources</b> (the reading\'s own): NIST CODATA for c and h; NIST Handbook of Basic Atomic Spectroscopic Data, lines in air; OpenStax Chemistry 2e, 6.1 and 6.2; NASA Science, Tour of the Electromagnetic Spectrum; C&amp;EN, Fireworks. '
 '<b>Clicker.</b> Logitech R800: Next = PageDown, Back = PageUp (while zoomed: exit the zoom), Start/stop = F5 then Escape, Blank = period. Blank zooms one part of the slide per press, animation first; '
 'the press after the last part exits; two fast presses on an unzoomed slide blank the screen. Mouse: click an option to mark it right or wrong; click the slide number or the section label for the slide list. '
 'Laptop: N notes, O overview, T theme, Ctrl+P run-sheet.',
 [dict(note='Two periods. Read the driving question aloud; students copy it. Show the four clicker buttons once, so a zoom or a blank screen is on purpose.')]))

# ---------- 2 hook: salt in the flame (the stove over its band; the think card covers it)
HL = [('Salty pasta water boils in a pot on a gas stove.<br>The gas burns with a blue flame.','the stove'),
      ('The water boils over onto the flame.<br>What will you see in the flame?','predict'),
      ('Where the salty water lands, the flame turns yellow-orange.','the flame')]
S.append(slide('s02','t-hook','Salt in the flame','Hook','Reading §2.4 opener',f'''    {sim('s02-sim','stove','A pot of salty pasta water on a gas stove, the flame ring under the pot burning blue, labeled blue flame; the caption Illustration. Then the water boils over: drips run down the pot onto the flame, and where they land the flame turns yellow-orange, labeled yellow-orange flame.')}
    <div class="stack card band" id="s02-row" data-label="caption">
''' + '\n'.join(f'      <p class="line" id="s02-l{k}" data-label={js(l)}>{t}</p>' for k, (t, l) in enumerate(HL)) + f'''
    </div>
{cover('s02-cv', bigcard('s02-th',['No new fuel was added to the flame.','So where does the yellow-orange color come from?'],'think 30 s',tag='Think')+'<div class="timer"></div>', 'think 30 s', 'pcover ptime')}''',
 'The deck\'s own hook (plan call 3): salty pasta water boils over and turns a blue gas flame yellow-orange where it lands. It is a flame test of sodium in every kitchen. '
 'Do not resolve it: slide 14 comes back to it (a flame test of sodium chloride, and its rule card names the stove), slide 18 (sodium\'s street lamp) and the exit ticket\'s last starter (sodium\'s lines at 589.0 and 589.6 nm).',
 [dict(show=['s02-l0','s02-sim','s02-row'],stage='s02-sim:start',focus='s02-sim',note='Salty pasta water boils in a pot on a gas stove. The gas burns with a blue flame. The caption: an illustration. Ask: who has seen a pot boil over?'),
  dict(hide='s02-l0',show='s02-l1',note='Prediction, aloud: the water boils over onto the flame. What will you see in the flame? Collect three guesses; do not judge. Listen for "it goes out" and "steam".'),
  dict(hide='s02-l1',show='s02-l2',stage='s02-sim:spill',note='The water runs down the pot onto the flame. Where the salty water lands, the flame turns yellow-orange. Ask who predicted a color change.'),
  dict(hide=['s02-sim','s02-row'],show=['s02-th','s02-cv'],timer=30,note='Think, 30 seconds, alone: no new fuel was added to the flame. So where does the yellow-orange color come from? Collect the guesses ("the water burns", "the salt burns", "the pot is hot"); do not resolve. Slide 14 comes back to it, then slide 18.')]))

# ---------- 3 launch: colors in the sky (the fireworks over their band; the driving question with the starter and its timer)
S.append(slide('s03','t-launch','Colors in the sky','Launch','Reading §2.4 opener',f'''    {sim('s03-sim','fireworks','A night sky with four firework bursts over a dark skyline; the caption Illustration. Then each burst is labeled with its metal and its color: strontium, red; barium, green; sodium, yellow; copper, blue.')}
    <div class="card band" id="s03-band" data-label="caption"><div class="stack">
      <p class="line" id="s03-l0" data-label="the sky">Chemists pick the colors in fireworks.</p>
      <p class="line" id="s03-l1" data-label="the metals">Strontium gives red, and barium gives green.<br>Sodium gives yellow, and copper gives blue.</p>
    </div></div>
    <div class="card dq reg" id="s03-dq" data-label="driving question"><p class="tag">Driving question</p>{DQH}</div>
    <div class="qrow" id="s03-st" data-label="think 30 s"><div><p class="fuel">The fuel is about the same in every shell.</p><ol class="frames"><li>I think each color comes from {GAP}.</li></ol>{bank(["the fuel","the heat","the metal","its electrons"],label=False)}</div><div class="timer"></div></div>''',
 'The reading\'s opener: fireworks get their colors from metal salts packed into each shell, and chemists pick the metals. Its question: "So why does each metal always give its own color?" Do not answer it yet. '
 'Sodium is yellow here and yellow-orange on the stove (slide 2): the same light, in the reading\'s two color words. The starter\'s bank is the students\' first guesses; collect them and do not resolve: the exit ticket (slide 23) closes the question.',
 [dict(show=['s03-l0','s03-sim','s03-band'],stage='s03-sim:sky',focus='s03-sim',note='Fireworks over a city. Chemists pick the colors in fireworks. The caption: an illustration.'),
  dict(hide='s03-l0',show='s03-l1',stage='s03-sim:metals',note='Each color comes from a metal: strontium gives red, barium gives green, sodium gives yellow and copper gives blue. Ask: has anyone seen a yellow firework? The stove\'s yellow-orange was sodium too (said only if a student asks).'),
  dict(hide=['s03-sim','s03-band'],show=['s03-dq','s03-st'],timer=30,note='Read the driving question: how does the light from an element reveal what is happening inside its atoms? Students copy it. The fuel is about the same in every shell. Thirty seconds with the starter and the bank; collect two answers, do not correct. Listen for "the fuel" and "the heat" (ag3).')]))

# ---------- 4 predict now (the reading's anticipation guide ag2, ag1, ag4 as A, B or C; plan call 5)
def pq(p, n, q, opts, lab, lay='col'):
    o = ''.join(f'<li class="opt"><b>{l}</b><span>{t}</span></li>' for l, t in zip('ABC', opts))
    k = ' col1' if lay == 'col' else ''
    return f'      <div class="card check" id="{p}" data-label="{lab}" data-mode="pick"><p class="tag">Question {n}</p><p class="q">{q}</p><ol class="opts{k}" data-lay="{lay}">{o}</ol></div>'
Q1 = 'Are radio waves and X-rays both forms of light?'
Q2 = 'Light carries energy in tiny packets.<br>Which of these packets carries more energy?'
Q3 = 'Can an electron in an atom have any amount of energy?'
QO1 = ['No. Only what we can see is light.', 'Yes. Both are forms of light.', 'No. Radio waves are a kind of sound.']
QO2 = ['A red packet', 'They carry the same energy', 'A violet packet']
QO3 = ['No. Only certain amounts.', 'Yes. Any amount at all.', 'Only when the atom is hot.']
S.append(slide('s04','t-routine pn','Predict now','Predict','Reading §2.4 Before you read',f'''    <div class="card prompt"><p>A = 1 finger, B = 2, C = 3.</p></div>
    <div class="pnq">
      <div class="stack top">
{pq('s04-q1',1,Q1,QO1,'question 1')}
{pq('s04-q2',2,Q2,QO2,'question 2','row')}
{pq('s04-q3',3,Q3,QO3,'question 3')}
      </div>
    </div>''',
 'No answers on this slide. Students keep their letters; slide 23 returns all three answers. The questions are the reading\'s anticipation guide statements ag2, ag1 and ag4 as A, B or C, in that order. '
 'Questions 2 and 3 recall Lesson 2.1 (its red and violet lines, and Bohr\'s fixed levels): the hands show who kept it (plan call 5). ag3 (a flame\'s color comes from the fuel) and ag5 (each element emits its own pattern) are not asked, because slides 2 and 3 already point at their answers: both are said as statements on slide 23.',
 [dict(show='s04-q1',note='Hands up: one finger A, two B, three C. Count and write the counts on the board. Do not react. A mouse click on an option only highlights it; there is no grading on this slide. Listen for "only what we can see is light" (ag2).'),
  dict(hide='s04-q1',show='s04-q2',note='Count hands. This recalls Lesson 2.1\'s red and violet lines. Listen for "the red packet, red is hotter" (ag1: a longer wavelength taken for more energy).'),
  dict(hide='s04-q2',show='s04-q3',note='Count hands. This recalls Lesson 2.1\'s Bohr model. Listen for "any amount at all" (ag4). Keep the counts for slide 23.')]))

# ---------- 5 targets and words (the six targets, two a frame with their period chips; two groups of word cards; the Unit 2 legend)
W1 = [('ic-emr','electromagnetic radiation','radiación electromagnética','energy that moves through space as a wave','a wave moving to the right, with an arrowhead'),
      ('ic-wl','wavelength','longitud de onda','the distance from one wave top to the next, λ','a wave with a bracket from one top to the next')]
W2 = [('ic-freq','frequency','frecuencia','how many wave tops pass a point each second, f','a wave passing a dashed line'),
      ('ic-photon','photon','fotón','a single packet of light energy','a short wave inside a rounded packet')]
def wcards(p, W, k0=1):
    return '\n'.join(f'        <div class="wcard" id="{p}-w{k0+k}" data-label={js(t)}>{use(i,"Icon: "+d)}<p class="t">{t} <span class="es">({e})</span></p><p class="m">{m}</p></div>' for k,(i,t,e,m,d) in enumerate(W))
ICAN = [('2.4.1','Describe the electromagnetic spectrum and order its regions by wavelength, frequency and energy.',1),
        ('2.4.2','Use c = λf to calculate the wavelength or frequency of light.',1),
        ('2.4.3','Use E = hf to calculate the energy of a photon.',1),
        ('2.4.4','Investigate flame-test and spectroscope data and tell three kinds of spectra apart.',2),
        ('2.4.5','Explain emission lines as photons released when electrons drop between fixed energy levels.',2),
        ('2.4.6','Identify elements from their line patterns in fireworks, street lights and stars.',2)]
def ican(p, L, sfx='', lab='targets'):
    return f'      <div class="card ican-c" id="{p}-ican{sfx}" data-label="{lab}"><p class="tag">I can</p><ul class="ican tg">\n' + '\n'.join(f'        <li><b>{a}</b><span>{b} <span class="chip lbl pchip">period {n}</span></span></li>' for a, b, n in L) + '</ul></div>'
ARROW = '<svg class="larr" viewBox="0 0 64 30" aria-hidden="true"><path d="M4 15h46" class="k-acc" stroke-width="7" stroke-linecap="round"/><path d="M44 4l16 11-16 11Z" class="f-acc"/></svg>'
LEG = (f'<div class="legend" id="s05-leg" data-label="color code"><span><i class="i-cat">+</i>positive charge</span><span><i class="i-an">−</i>negative charge</span>'
       f'<span><i class="i-g">g</i>mass</span><span><i class="i-n">#</i>count or whole-number ratio</span><span>{ARROW}probe, beam or alpha particle</span>'
       f'<span><i class="i-atom">O</i>atom (CPK color = element)</span><p class="lcap lbl">Atom colors show the element, not the charge.</p></div>')
S.append(slide('s05','t-words','Targets and words','Targets','Reading §2.4 Vocabulary',f'''    <div class="stack">
{ican('s05', ICAN[0:2], '', 'targets 2.4.1 and 2.4.2')}
{ican('s05', ICAN[2:4], '2', 'targets 2.4.3 and 2.4.4')}
{ican('s05', ICAN[4:6], '3', 'targets 2.4.5 and 2.4.6')}
      <div class="words w2" id="s05-wa" data-label="words 1 and 2">
{wcards('s05', W1)}
      </div>
      <div class="words w2" id="s05-wb" data-label="words 3 and 4">
{wcards('s05', W2, 3)}
      </div>
    </div>
    {LEG}''',
 'The six targets are the reading\'s own target lines (plan call 4), two a frame, each with its period. The four word meanings are the glossary\'s, cut as the plan cuts them; the Spanish is the glossary\'s. '
 'The words whose meanings state a result not yet seen take their Spanish after their evidence: nanometer, infrared, visible light, ultraviolet, electromagnetic spectrum and speed of light (slide 6); hertz and inverse relationship (slide 7); Planck\'s constant and direct relationship (slide 9); flame test (slide 14); spectroscope and the three spectra (slide 15); ground state, excited state and quantized (slide 16). '
 'The Unit 2 color code, 2.1\'s six entries word for word. In this lesson light waves and paths are teal (the probe and beam color), spectral lines and photon packets are drawn in their own colors with a keyline, energies, frequencies and wavelengths are ink with their units, and the electron is blue with "−".',
 [dict(show='s05-ican',note='The six targets, two at a time. Period 1 does the first three. Read targets 2.4.1 and 2.4.2: the electromagnetic spectrum, and c = λf. "λ" is read "lambda, the wavelength". Students copy them.'),
  dict(hide='s05-ican',show='s05-ican2',note='Read targets 2.4.3 and 2.4.4: E = hf, and flame tests with a spectroscope (period 2). Students copy them.'),
  dict(hide='s05-ican2',show='s05-ican3',note='Read targets 2.4.5 and 2.4.6: emission lines from electron drops, and elements from their line patterns (period 2). Students copy them. They rate themselves on slide 24.'),
  dict(hide='s05-ican3',show='s05-wa',note='Choral reading: English term, then the Spanish cognate. Electromagnetic radiation is energy that moves through space as a wave. Wavelength is the distance from one wave top to the next, written λ.'),
  dict(hide='s05-wa',show='s05-wb',note='Frequency is how many wave tops pass a point each second, written f. A photon is a single packet of light energy (slide 9).'),
  dict(show='s05-leg',note='The color code for all of Unit 2, from Lesson 2.1: positive red-orange with +, negative blue with −, mass amber, counts violet, probes and beams teal, atoms in CPK colors. Read the caption: atom colors show the element, not the charge. In this lesson light waves are teal, and each spectral line is drawn in its own color.')]))

# ---------- 6 light is more than you can see (wide; the spectrum over d3; s-r1 alone, then down in the band under the regions; s-s1
# alone; the two rule cards cover it)
CK6 = dict(q='Which list runs from longest to shortest wavelength?',
           opts=['X-rays, ultraviolet, visible light, infrared, radio waves','radio waves, infrared, visible light, ultraviolet, X-rays','visible light, radio waves, infrared, ultraviolet, X-rays'], right='B',
           ans='B. Radio waves have the longest wavelengths of all.<br>X-rays and gamma rays have the shortest.',
           fb=['This list runs from shortest to longest. Radio waves have the longest wavelengths.','Right. Radio waves have the longest wavelengths of all. X-rays and gamma rays have the shortest.',
               'Visible light sits in the middle of the list. It lies between infrared and ultraviolet.'])
CK6S = dict(q='Light can cross the empty space between the Sun and Earth.<br>Which of these is not electromagnetic radiation?',
            opts=['Microwaves in an oven','X-rays at a dentist','Sound from a speaker'], right='C',
            ans='C. Sound is a vibration of air. It cannot cross empty space like light.',
            fb=['Microwaves are electromagnetic radiation with waves a few centimeters long.','X-rays are electromagnetic radiation with very short waves.','Right. Sound is a vibration of air. It cannot cross empty space like light.'])
CHIPS6 = [('infrared','infrarrojo'),('visible light','luz visible'),('ultraviolet','ultravioleta')]
S.append(slide('s06','t-concept wide','Light is more than you can see','Spectrum','Reading §2.4.1',f'''    {sim('s06-sim','emSpectrum','The visible band, red at the left and violet at the right, with ticks every 50 nm from 700 to 400 nm, labeled red, about 700 nm, and violet, about 380 nm; the axis words longer wavelength and shorter wavelength; the caption Not to scale. Then the band shrinks into its place in one long bar of seven regions, longest wavelength at the left: radio waves, microwaves, infrared, visible, ultraviolet, X-rays, gamma rays, a wave above the bar getting shorter to the right, and a source under each region.')}
{band('s06-row',caps('s06',[('Visible light runs from violet, about 380 nm, to red, about 700 nm.<br>A nanometer '+es('nanómetro')+' is one billionth of a meter.','visible light')]),'d3')}
{cover('s06-cq', check('s06',CK6['q'],CK6['opts'],True,CK6['ans'],CK6['right'],CK6['fb'],tail=chips('s06-ch',CHIPS6,'three regions','ch3')).replace('id="s06-check"','id="s06-check" data-zoom="card"',1), 'check', 'pcover pchk')}
{cover('s06-cq2', check('s06s',CK6S['q'],CK6S['opts'],False,CK6S['ans'],CK6S['right'],CK6S['fb']), 'check', 'pcover pchk')}
{cover('s06-cv', rulecard('s06-rule',['All of these are electromagnetic radiation, energy moving as a wave.','They differ only in their wavelength.','Lined up by wavelength, they make the spectrum.'],tag='Key idea')+chips('s06-ch2',[('electromagnetic spectrum','espectro electromagnético')],'the word','ch1'), 'rule')}
{cover('s06-cv2', rulecard('s06-rule2',['In empty space, all of it moves at one speed.','That is the speed of light '+es('velocidad de la luz')+':<br>'+eqline(f'c = {CS}.')],tag='Key idea'), 'rule')}''',
 'The reading\'s §2.4.1: visible light is only a narrow band; radio waves, microwaves, infrared, ultraviolet, X-rays and gamma rays are all electromagnetic radiation, energy moving as a wave, and they differ only in their wavelength. In science "light" often means the whole spectrum. '
 'The region bounds (the reading\'s explorer) are approximate: ultraviolet below about 380 nm, infrared to about 1 mm, microwaves to about 1 m, radio beyond. A dental X-ray is about 2 × 10^−11 m (notes only). '
 'The first check is the bank\'s s-r1, asked as the slide\'s prediction; it stands alone, then steps down into the band under the full spectrum for its answer. The second is the slide item s-s1. The bank\'s s-r2 is said after the rule cards. The spectrum runs long wavelengths at the left, as the reading\'s explorer draws it; the line strips of period 2 run 380 nm at the left.',
 [dict(show=['s06-p0','s06-sim','s06-row'],stage='s06-sim:visible',focus='s06-sim',note='The visible band: red at the left, about 700 nm; violet at the right, about 380 nm. A nanometer (nanómetro) is one billionth of a meter, 10^−9 m. The caption: not to scale. Ask: what lies past red, and past violet?'),
  dict(hide=['s06-sim','s06-row'],show=['s06-check','s06-cq'],stage='s06-sim:regions',note='Hands up for A, B or C. The check stands alone: which list runs from longest to shortest wavelength? Listen for "X-rays are longest, they are the strongest" and "visible light first".'),
  dict(show=['s06-ans','s06-ch','s06-sim','s06-row'],hide=['s06-q','s06-opts','s06-p0'],cls={'s06-b':'right','s06-check':'done','s06-cq':'pband'},note='The check steps down into the band; above it, the visible band has taken its place in the whole spectrum. Read the regions from the left: radio waves, microwaves, infrared, visible, ultraviolet, X-rays, gamma rays. Choral reading of the three chips: infrared (infrarrojo), visible light (luz visible), ultraviolet (ultravioleta). '
       + ans_note('B','radio waves have the longest wavelengths of all; X-rays and gamma rays have the shortest.',[('A','X-rays first','this list runs from shortest to longest; radio waves have the longest wavelengths.'),('C','visible light first','visible light sits in the middle of the list, between infrared and ultraviolet.')]) + ' The heat you feel from a campfire is infrared.'),
  dict(hide=['s06-sim','s06-row','s06-cq'],show=['s06s-check','s06-cq2'],note='Hands up for A, B or C. Light crosses the empty space between the Sun and Earth. Which of these is not electromagnetic radiation? Listen for "X-rays are not light".'),
  dict(show='s06s-ans',hide='s06s-q',cls={'s06s-c':'right','s06s-check':'done'},note='The question steps back for the answer line (the 35-word budget). ' + ans_note('C','sound is a vibration of air; it cannot cross empty space like light, and it travels far slower.',[('A','microwaves','microwaves are electromagnetic radiation with waves a few centimeters long.'),('B','X-rays','X-rays are electromagnetic radiation with very short waves.')])),
  dict(hide='s06-cq2',show=['s06-rule','s06-ch2','s06-cv'],note='Students copy the key idea: all of these are electromagnetic radiation, energy moving as a wave. They differ only in their wavelength. Lined up by wavelength, they make the electromagnetic spectrum (espectro electromagnético): the chip.'),
  dict(hide='s06-cv',show=['s06-rule2','s06-cv2'],note='Students copy: in empty space, all of it moves at one speed, the speed of light (velocidad de la luz): c = 2.998 × 10^8 m/s, read "c equals two point nine nine eight times ten to the eight meters per second". '
       'Ask the bank\'s s-r2 aloud: a student says, "Radio waves are not light, because you cannot see them." What is the best reply? Radio waves are electromagnetic radiation, the same kind of wave as visible light, with a much longer wavelength. '
       'Not "the student is right: light means only the colors we can see" (radio, infrared, ultraviolet and X-rays are all electromagnetic radiation at the speed of light) and not "radio waves are sound waves" (sound needs air; radio waves cross empty space from satellites). Listen for "light is only what we see" (ag2).')]))

# ---------- 7 wavelength and frequency (wide; the waves over d1, then beside the side column's check; the rule card covers it)
CK7 = dict(q="Both lights move at the same speed, but A's wavelength is twice B's.<br>Which is true of their frequencies?",
           opts=["A has half of B's frequency.","A has twice B's frequency.",'Both have the same frequency.'], right='A',
           ans='A. In the same time, half as many tops of A pass the point.',
           fb=['Right. In the same time, half as many tops of A pass the point.','Then λ × f would be four times the speed of light.',
               'The speed is the same, but c = λf. A longer wavelength must have a lower frequency.'])
S.append(slide('s07','t-concept wide','Wavelength and frequency','Waves','Reading §2.4.2',f'''    {sim('s07-sim','waves','Two waves in one teal color moving right toward a dashed line labeled the point: light A, with a bracket over one wavelength twice as long as light B\'s; the caption Slowed down. Not to scale. Then both waves move at the same speed, and a counter at the point counts the tops that pass: in the same time, light B passes twice as many tops as light A.')}
{band('s07-row',caps('s07',[('Frequency (f) is how many wave tops pass a point each second.<br>Its unit is the hertz '+es('hercio')+', Hz: one wave per second.','frequency')]))}
{side('s07-side', check('s07',CK7['q'],CK7['opts'],True,CK7['ans'],CK7['right'],CK7['fb']))}
{cover('s07-cv', rulecard('s07-rule',[eqline('c = λf: speed = wavelength × frequency.'),'The speed of light, c, never changes.','So wavelength and frequency have an inverse relationship '+es('relación inversa')+'.','Double one, and the other halves.'],tag='Key idea'), 'rule')}''',
 'The reading\'s §2.4.2: all light moves at the speed of light, c; the wavelength λ and the frequency f are linked by c = λf. Its figure: "In one second, far more crests of the short wave pass a given point." '
 'Light A and light B are one color with wavelengths 2 : 1 (the bank\'s s-r3), not red and violet, whose ratio is about 1.6 : 1 (plan call 10). Radio stations are named by frequency: KUT in Austin broadcasts at 90.5 MHz, 9.05 × 10^7 Hz (the warm-up, slide 13, asks its wavelength). '
 'Red light\'s frequency is about 4.57 × 10^14 Hz: hundreds of trillions of tops each second. The check is the bank\'s s-r3, asked as the prediction, beside the waves.',
 [dict(show=['s07-p0','s07-sim','s07-row'],stage='s07-sim:two',focus='s07-sim',note='Two waves of the same color, light A and light B: A\'s wavelength is twice B\'s. Frequency (f) is how many wave tops pass a point each second. Its unit is the hertz (hercio), Hz, read "hertz": one wave per second. The caption: slowed down, not to scale.'),
  dict(hide='s07-row',show=['s07-check','s07-side'],note='Hands up for A, B or C, with a reason. The waves stand beside the check. Both lights move at the same speed, but A\'s wavelength is twice B\'s. Listen for "same speed, same frequency".'),
  dict(show='s07-ans',hide='s07-q',stage='s07-sim:pass',cls={'s07-a':'right','s07-check':'done'},note='Both waves move at the same speed; the counter at the point counts the tops. In the same time, half as many tops of A pass. The question steps back for the answer line (the 35-word budget). ' + ans_note('A','A has half of B\'s frequency: c = λf and c is fixed, so doubling λ halves f.',[('B','twice B\'s frequency','then λ × f would be four times the speed of light.'),('C','the same frequency','the speed is the same, but c = λf: a longer wavelength must have a lower frequency.')])),
  dict(hide=['s07-sim','s07-side'],show=['s07-rule','s07-cv'],note='Students copy the key idea: c = λf, read "c equals lambda f": speed = wavelength × frequency. The speed of light, c, never changes. So wavelength and frequency have an inverse relationship (relación inversa): double one, and the other halves.')]))

# ---------- 8 c = λf: I do, we do, you do (t-example: the spectrum left, the column right; the you do's check in the column)
def crow(p, tag, ev, steps, lab):
    st = ''.join(f'<p class="st" id="{p}{k+1}" data-label={js(l)}>{t}</p>' for k, (t, l) in enumerate(steps))
    return f'<div class="card crow" id="{p}" data-label="{lab}"><p class="tag">{tag}</p><p class="ev" id="{p}-ev">{ev}</p>{st}</div>'
STEPS8 = ['1. Change nm to m: multiply by 10^−9 m/nm.','2. Rearrange: f = c ÷ λ, or λ = c ÷ f.','3. Divide the numbers, then work out the power of ten.']
R8 = [eqline(f'{R["red"]} nm × 10^−9 m/nm = {C.m_str(R["red"])} m'), eqline('f = c ÷ λ'), eqline(f'f = {CS} ÷ {C.m_str(R["red"])} m = {P(C.F_RED)} Hz')]
W8 = [eqline(f'{R["na"]} nm × 10^−9 m/nm = {C.m_str(R["na"])} m'), eqline(f'f = {CS} ÷ {C.m_str(R["na"])} m = {P(C.F_NA)} Hz'), f"Higher than red's {P(C.F_RED)} Hz: {R['na']} nm is shorter."]
MW = f'{P(C.F_MW)} Hz'
CK8 = dict(q=f'A microwave oven works at {C.MW_GHZ} GHz, {MW}.<br>Find the wavelength in meters in your notebook.',
           opts=[f'{C.L_MW_SLIP_FC:.2f} m', f'{P(C.L_MW_SLIP_GHZ)} m', f'{C.L_MW:.3f} m'], right='C',
           ans='C. ' + eqline(f'λ = {CS} ÷ {MW} = {C.L_MW:.3f} m, about {C.L_MW_CM} cm.') + ' That is a microwave, far longer than visible light.',
           fb=['This answer divides f by c instead of c by f.', f'Change GHz to Hz first: {MW}.',
               f'Right. λ = c ÷ f = {C.L_MW:.3f} m, about {C.L_MW_CM} cm, a microwave.'])  # short: the answer frame gives the working
assert CK8['opts'] == ['8.17 m', '1.22 × 10^8 m', '0.122 m'], CK8['opts']
S.append(slide('s08','t-example w55','c = λf: I do, we do, you do','Practice','Reading §2.4.2',f'''    <div class="leftcol"><div class="stack">
      {sim('s08-sim','emSpectrum',"The electromagnetic spectrum's bar of seven regions with its wave and the axis words, longest wavelength at the left. A marker at hydrogen's red line, 656.3 nm, in the visible band; then a marker at the sodium lamp, 589.0 nm; then a marker in the microwave region labeled microwave oven.")}
    </div></div>
    <div class="col acc cnt" id="s08-col">
      <div class="card head reg" id="s08-h" data-label="the steps"><p class="tag">Steps</p>{''.join(f'<p>{stepf(t)}</p>' for t in STEPS8)}</div>
      {crow('s08-i','I do',"Hydrogen's red line: λ = 656.3 nm. Find f.",[(R8[0],'nm to m'),(R8[1],'rearrange'),(R8[2],'divide')],'I do')}
      {crow('s08-w','We do','A sodium street lamp: λ = 589.0 nm. Find f.',[(W8[0],'nm to m'),(W8[1],'divide'),(W8[2],'the sense check')],'we do')}
{check('s08',CK8['q'],CK8['opts'],False,CK8['ans'],CK8['right'],CK8['fb'],tag='You do',tail='<div class="timer"></div>')}
    </div>''',
 'The reading\'s §2.4.2 worked examples: Watch (hydrogen\'s red line, 656.3 nm, to 4.57 × 10^14 Hz), Finish it (the sodium street lamp, 589.0 nm, to 5.09 × 10^14 Hz) and On your own (the microwave oven at 2.45 GHz, the check: its options are numbers only, 8.17 m from f ÷ c, 1.22 × 10^8 m from GHz not changed to Hz, and 0.122 m, so only the working picks the answer). '
 'The steps card is the reading\'s method. The reading\'s "Not yet." help for the we do: divide 2.998 by 5.890 to get 0.509; then 8 − (−7) = 15, so 0.509 × 10^15 Hz = 5.09 × 10^14 Hz. The hook\'s sodium (slide 2) is the we do\'s lamp. Earlier rows shrink to their result as the column fills.',
 [dict(show=['s08-h','s08-sim','s08-col'],stage='s08-sim:h656',focus='s08-h',note='The steps, from the reading: change nm to m by multiplying by 10^−9 m/nm; rearrange c = λf to f = c ÷ λ or λ = c ÷ f; divide the numbers, then work out the power of ten. "10^−9" is read "ten to the minus nine". The spectrum on the left marks hydrogen\'s red line.'),
  dict(show='s08-i',stage='s08-sim:h656',note='I do: hydrogen\'s red line, λ = 656.3 nm. Find f. The marker sits at 656.3 nm in the visible band.'),
  dict(show='s08-i1',stage='s08-sim:h656',note='Think aloud: c is in meters per second, so λ must be in meters. 656.3 nm × 10^−9 m/nm = 6.563 × 10^−7 m. '
       'Ask the bank\'s s-r4 aloud: before you use c = λf with a wavelength of 486.1 nm, what must you do? Convert it to meters: 486.1 nm = 4.861 × 10^−7 m. Not "nothing" (using 486.1 as if it were meters gives an answer a billion times too small) and not "multiply by 10^9" (a nanometer is smaller than a meter, so the number in meters must be smaller).'),
  dict(show='s08-i2',note='Rearrange c = λf: divide both sides by λ, so f = c ÷ λ.'),
  dict(show='s08-i3',note='f = 2.998 × 10^8 m/s ÷ 6.563 × 10^−7 m. Divide the numbers: 2.998 ÷ 6.563 = 0.4568. The powers: 8 − (−7) = 15. So 0.4568 × 10^15 Hz = 4.57 × 10^14 Hz, three significant figures. "Hz" is read "hertz".'),
  dict(hide=['s08-i-ev','s08-i1','s08-i2'],show='s08-w',stage='s08-sim:na589',note='We do: a sodium street lamp, λ = 589.0 nm. Find f. Students say each step before the press. The marker moves to 589.0 nm, the yellow of the stove\'s flame (slide 2).'),
  dict(show='s08-w1',note='589.0 nm × 10^−9 m/nm = 5.890 × 10^−7 m.'),
  dict(show='s08-w2',note='f = 2.998 × 10^8 m/s ÷ 5.890 × 10^−7 m = 5.09 × 10^14 Hz. The reading\'s "Not yet." help: divide 2.998 by 5.890 to get 0.509; 8 − (−7) = 15; then adjust: 0.509 × 10^15 = 5.09 × 10^14.'),
  dict(show='s08-w3',note='The sense check: higher than red\'s 4.57 × 10^14 Hz, because 589.0 nm is shorter. A shorter wavelength means a higher frequency.'),
  dict(hide=['s08-h','s08-i','s08-w'],show='s08-check',stage='s08-sim:mw',timer=60,note='The steps card, the I do and the we do step back: the you do stands alone, with room for the feedback line of a clicked option. You do, the reading\'s On your own: a microwave oven works at 2.45 GHz, 2.45 × 10^9 Hz. Find the wavelength in meters. Sixty seconds in the notebook, then hands up for A, B or C. Listen for "8.17 m" (f ÷ c) and "1.22 × 10^8 m" (GHz not changed to Hz).'),
  dict(show='s08-ans',hide='s08-q',cls={'s08-c':'right','s08-check':'done'},note=ans_note('C','λ = c ÷ f = 2.998 × 10^8 m/s ÷ 2.45 × 10^9 Hz = 0.122 m, about 12.2 cm: a microwave, far longer than visible light (the marker in the microwave region).',[('A','8.17 m','this answer divides f by c instead of c by f.'),('B','1.22 × 10^8 m','change GHz to Hz first: 2.45 GHz = 2.45 × 10^9 Hz.')]))]))

# ---------- 9 photons and energy (wide; the packets over d1; the rule card covers it; the check beside the packets; the card covers it)
CK9 = dict(q='Which photon carries the most energy?',
           opts=[f'Red light at {R["red"]} nm', f'Violet light at {R["vi"]} nm', f'Blue-green light at {R["bg"]} nm', 'All three, since all light has one speed'], right='B',
           ans='B. Shortest wavelength, highest frequency, most energy.',
           fb=['Red has the longest wavelength here. So it has the lowest frequency and least energy.','Right. Shortest wavelength, highest frequency, most energy.',
               'Blue-green is between red and violet in energy.','All light has one speed, but frequencies differ. So their photons carry different energies.'])
S.append(slide('s09','t-concept wide','Photons and energy','Photons','Reading §2.4.3',f'''    {sim('s09-sim','photons','Three photon packets, each a short wave in a rounded packet with its color and its wavelength: red, 656.3 nm; blue-green, 486.1 nm; violet, 410.2 nm; the caption Not to scale. Then beside each packet an energy bar, the violet bar the longest and the red bar the shortest, with no numbers.')}
{band('s09-row',caps('s09',[("Light also comes in tiny packets of energy called photons.<br>One photon's energy depends only on its frequency.",'photons')]))}
{cover('s09-cv', rulecard('s09-rule',[eqline(f'E = hf, with h = {HS}.'),"h is Planck's constant.",'Higher frequency means more energy: a direct relationship.'],tag='Key idea')+chips('s09-ch',[("Planck's constant",'constante de Planck'),('direct relationship','relación directa')],'the words','ch1'), 'rule')}
{side('s09-side', check('s09',CK9['q'],CK9['opts'],True,CK9['ans'],CK9['right'],CK9['fb']))}
{cover('s09-cv2', card('s09-c1','Red and violet',['Longer wavelength means lower frequency and less energy.','Red photons carry less energy than violet ones.'],'red and violet'), 'card')}''',
 'The reading\'s §2.4.3: light also comes in tiny packets of energy called photons, and one photon\'s energy depends only on its frequency: E = hf. Max Planck proposed the packets in 1900; in 1905 Albert Einstein used them to explain how light ejects electrons from metals. A joule (J) is a unit of energy. '
 'The check is the bank\'s s-r5, its four options stacked beside the packets; the bars print no numbers, so slide 10\'s worked values are not on screen early. The slide item s-s3 is in the warm-up (slide 13).',
 [dict(show=['s09-p0','s09-sim','s09-row'],stage='s09-sim:packets',focus='s09-sim',note='Light also comes in tiny packets of energy called photons: three packets, red at 656.3 nm, blue-green at 486.1 nm, violet at 410.2 nm, the lines of Lesson 2.1. One photon\'s energy depends only on its frequency. The caption: not to scale.'),
  dict(hide=['s09-sim','s09-row'],show=['s09-rule','s09-ch','s09-cv'],note='Students copy the key idea: E = hf, read "E equals h f": energy = Planck\'s constant × frequency, with h = 6.626 × 10^−34 J·s, read "joule seconds". h is Planck\'s constant (constante de Planck). Higher frequency means more energy: a direct relationship (relación directa). A joule is a unit of energy.'),
  dict(hide='s09-cv',show=['s09-check','s09-sim','s09-side'],note='Hands up for A, B, C or D. The packets stand beside the check. Listen for "red, red is hotter" (ag1) and "all three, same speed".'),
  dict(show='s09-ans',hide='s09-q',stage='s09-sim:bars',cls={'s09-b':'right','s09-check':'done'},note='The energy bars: the violet bar is the longest. The question steps back for the answer line (the 35-word budget). ' + ans_note('B','violet has the shortest wavelength, so the highest frequency, so E = hf is largest: 4.84 × 10^−19 J (slide 10).',[('A','red','red has the longest wavelength here, so the lowest frequency and the least energy, 3.03 × 10^−19 J.'),('C','blue-green','its energy, 4.09 × 10^−19 J, lies between red\'s and violet\'s.'),('D','all three','all light has one speed, but the frequencies differ, so the photons carry different energies.')])),
  dict(hide=['s09-sim','s09-side'],show=['s09-c1','s09-cv2'],note='Students copy: longer wavelength means lower frequency and less energy. Red photons carry less energy than violet ones. Listen again for "red is hotter, so it has more energy" (ag1).')]))

# ---------- 10 E = hf: I do, we do, you do (t-example: the packets and bars left, the column right)
STEPS10 = ['1. Find f first: f = c ÷ λ, with λ in meters.','2. Multiply: E = h × f.','3. Check: a shorter wavelength gives more energy.']
CK10 = dict(q=f'A germicidal lamp gives ultraviolet light at {R["uv"]} nm.<br>Find the energy of one photon in your notebook.',
            opts=[f'{P(C.E_UV)} J', f'{P(C.E_UV_SLIP_NM)} J', f'{P(C.F_UV)} J'], right='A',
            ans='A. ' + eqline(f'f = {P(C.F_UV)} Hz, so E = {P(C.E_UV)} J.') + f" That is about {C.UV_RED:.1f} times a red photon's energy.",
            fb=[f'Right. f = {P(C.F_UV)} Hz, so E = {P(C.E_UV)} J. That is about {C.UV_RED:.1f} times a red photon\'s energy.', f'{R["uv"]} nm was not changed to meters first. That makes the answer a billion times too small.',
                f'{P(C.F_UV)} Hz is the frequency, not the energy. Multiply it by h to get E.'])
assert CK10['opts'] == ['7.82 × 10^−19 J', '7.82 × 10^−28 J', '1.18 × 10^15 J'], CK10['opts']
S.append(slide('s10','t-example w55','E = hf: I do, we do, you do','Practice','Reading §2.4.3',f'''    <div class="leftcol"><div class="stack">
      {sim('s10-sim','photons',"A red packet and a violet packet with their wavelengths, 656.3 nm and 410.2 nm; the caption Not to scale. Then an energy chart: red's bar labeled 3.03 × 10⁻¹⁹ J; then violet's bar beside it, 4.84 × 10⁻¹⁹ J. Then an ultraviolet lamp with its packet, UV light shown in false color, 254 nm, and E = ? J; then the chart with the UV bar, 7.82 × 10⁻¹⁹ J.")}
    </div></div>
    <div class="col acc cnt" id="s10-col">
      <div class="card head reg" id="s10-h" data-label="the steps"><p class="tag">Steps</p>{''.join(f'<p>{stepf(t)}</p>' for t in STEPS10)}</div>
      {crow('s10-i','I do',f"Hydrogen's red line: f = {P(C.F_RED)} Hz (slide 8).",[(eqline(f'E = {HS} × {P(C.F_RED)} Hz = {P(C.E_RED)} J'),'multiply')],'I do')}
      {crow('s10-w','We do',f"Hydrogen's violet line: f = {P(C.F_VI)} Hz.",[(eqline(f'E = {HS} × {P(C.F_VI)} Hz = {P(C.E_VI)} J'),'multiply'),(f"More than red's {P(C.E_RED)} J: shorter wavelength, more energy.",'the sense check')],'we do')}
{check('s10',CK10['q'],CK10['opts'],False,CK10['ans'],CK10['right'],CK10['fb'],tag='You do',tail='<div class="timer"></div>')}
    </div>''',
 'The reading\'s §2.4.3 worked examples: Watch (the red line, 4.57 × 10^14 Hz, to 3.03 × 10^−19 J), Finish it (the violet line, 7.31 × 10^14 Hz, to 4.84 × 10^−19 J) and On your own (the germicidal lamp at 254 nm, the check: 7.82 × 10^−28 J keeps 254 as if it were meters, 1.18 × 10^15 J stops at the frequency). '
 'The germicidal lamp\'s photons carry enough energy to damage the DNA of microorganisms (the reading). '
 '<b>Honors, notes only, never assessed</b>: E = hc ÷ λ in one step. For the red line, E = 6.626 × 10^−34 J·s × 2.998 × 10^8 m/s ÷ 6.563 × 10^−7 m = 3.03 × 10^−19 J. One step avoids rounding f along the way.',
 [dict(show=['s10-h','s10-sim','s10-col'],stage='s10-sim:pair',focus='s10-h',note='The steps, from the reading: find f first, f = c ÷ λ with λ in meters; multiply, E = h × f; check that a shorter wavelength gives more energy. The red and violet packets on the left.'),
  dict(show='s10-i',note='I do: hydrogen\'s red line, f = 4.57 × 10^14 Hz, worked on slide 8.'),
  dict(show='s10-i1',stage='s10-sim:e-red',note='E = 6.626 × 10^−34 J·s × 4.57 × 10^14 Hz. Multiply the numbers: 6.626 × 4.57 = 30.28. Add the powers: −34 + 14 = −20. So 30.28 × 10^−20 J = 3.03 × 10^−19 J, read "joules". The chart shows red\'s bar.'),
  dict(hide=['s10-i-ev'],show='s10-w',note='We do: hydrogen\'s violet line, f = 7.31 × 10^14 Hz. Students say the step before the press.'),
  dict(show='s10-w1',stage='s10-sim:e-violet',note='E = 6.626 × 10^−34 J·s × 7.31 × 10^14 Hz = 4.84 × 10^−19 J. The reading\'s "Not yet." help: multiply 6.626 by 7.31 to get 48.44; −34 + 14 = −20; then adjust: 48.44 × 10^−20 = 4.84 × 10^−19. Violet\'s bar joins the chart.'),
  dict(show='s10-w2',note='The sense check: more than red\'s 3.03 × 10^−19 J, because violet has the shorter wavelength, so more energy.'),
  dict(hide=['s10-h','s10-i','s10-w'],show='s10-check',stage='s10-sim:uv-q',timer=90,note='The steps card, the I do and the we do step back: the you do stands alone, with room for the feedback line of a clicked option. You do, the reading\'s On your own: a germicidal lamp gives ultraviolet light at 254 nm (shown in false color). Find the energy of one photon. Two steps: f first, then E. Ninety seconds in the notebook, then hands up. Listen for "7.82 × 10^−28 J" (nm not changed to m) and "1.18 × 10^15" (the frequency, not the energy).'),
  dict(show='s10-ans',stage='s10-sim:uv',cls={'s10-a':'right','s10-check':'done'},note='The chart adds the UV bar. ' + ans_note('A','254 nm = 2.54 × 10^−7 m; f = 2.998 × 10^8 m/s ÷ 2.54 × 10^−7 m = 1.18 × 10^15 Hz; E = 6.626 × 10^−34 J·s × 1.18 × 10^15 Hz = 7.82 × 10^−19 J, about 2.6 times a red photon\'s 3.03 × 10^−19 J.',[('B','7.82 × 10^−28 J','254 nm was not changed to meters first, which makes the answer a billion times too small.'),('C','1.18 × 10^15 J','that is the frequency in hertz, not the energy: multiply it by h to get E.')]))]))

# ---------- 11 brightness and energy (wide; the table covers it; the lamps over d1; the check beside the faded dye; the cards cover it)
CK11 = dict(q='Why can dim UV fade the dye when bright red cannot?',
            opts=['The red lamp is not bright enough.','Red light has more energy, spread out.','Each UV photon has more energy than a red one.'], right='C',
            ans='C. Brightness only adds more photons of the same energy.',
            fb=['Brighter light means more photons, not stronger ones. Each red photon has only about 3 × 10^−19 J.','A longer wavelength means less energy per photon. Red light has the lowest frequency we can see.',
                'Right. Brightness only adds more photons of the same energy.'])
TB11 = ''.join(f'<tr id="s11-r{k+1}"><td>{s}</td><td class="num">{l}</td><td class="num">{f}</td><td class="num">{e}</td></tr>' for k, (s, l, f, e) in enumerate(C.TABLE))
S.append(slide('s11','t-concept wide','Brightness and energy','Brightness','Reading §2.4.3',f'''    {sim('s11-sim','photons','A very bright red lamp, sending many red packets, and a dim ultraviolet lamp, sending a few packets in false color with a dashed keyline, labeled UV light, shown in false color, both aimed at a strip of dyed cloth; the caption Not to scale. Then the cloth under the UV lamp fades and the cloth under the red lamp keeps its color. Then the per-photon chips: red photon, about 3.03 × 10⁻¹⁹ J; UV photon, 7.82 × 10⁻¹⁹ J.')}
{band('s11-row',caps('s11',[('A very bright red lamp and a dim UV lamp shine on a dye.','the lamps'),('Which lamp will fade the dye?','predict'),('The dim UV lamp fades the dye.<br>The bright red lamp does not change it.','the dye')]))}
    <div class="pcover ptab" id="s11-tw" data-label="the table"><div class="card tcard" data-zoom="none">
      <table class="tbl ltab" id="s11-tbl"><thead><tr><th>Source</th><th>λ</th><th>f (Hz)</th><th>E per photon (J)</th></tr></thead><tbody>
        {TB11}
      </tbody></table>
      <p class="tl" data-zoom="line">Down the table, the wavelength gets shorter.<br>Frequency and energy per photon get bigger.</p></div>
    </div>
{side('s11-side', check('s11',CK11['q'],CK11['opts'],True,CK11['ans'],CK11['right'],CK11['fb']))}
{cover('s11-cv', rulecard('s11-rule',['Brightness is the number of photons.','It does not change the energy of each photon.'],tag='Key idea'), 'rule')}
{cover('s11-cv2', card('s11-c1','A snack machine',['A snack machine takes only one coin at a time.','It sells a snack for one dollar.','A pile of pennies will never buy a snack.','Each photon is like one of the coins.'],'the snack machine'), 'card')}''',
 'The reading\'s table "Light across the spectrum", its six rows exactly, and its reading: going down the table, λ gets smaller and f and E get bigger. A UV photon has over ten million times the energy of a radio photon: 7.82 × 10^−19 J ÷ 6.00 × 10^−26 J = 1.30 × 10^7. '
 'One radio photon cannot break a chemical bond, but one UV photon can (said only, Units 4 to 6). That is why UV can burn skin and red light cannot. Very strong radio or microwave beams can still heat the body, because many photons add up. '
 'The lamps and the dye are a simulation of the reading\'s idea. The analogy is the reading\'s; its limit: photon energies are not a few coin values, they run smoothly with frequency. The check is the bank\'s s-r6, beside the faded dye.',
 [dict(show='s11-tw',note='The reading\'s table: six sources from KUT radio to the germicidal lamp. Down the table, the wavelength gets shorter; frequency and energy per photon get bigger. A UV photon has over ten million times the energy of a radio photon (1.30 × 10^7 times).'),
  dict(hide='s11-tw',show=['s11-p0','s11-sim','s11-row'],stage='s11-sim:lamps',focus='s11-sim',note='A very bright red lamp, many packets, and a dim UV lamp, a few packets shown in false color, shine on a dye. The caption: not to scale.'),
  dict(hide='s11-p0',show='s11-p1',note='Prediction, aloud: which lamp will fade the dye? Hands up for red, for UV. Listen for "the bright one, it has more energy" (s-r6: brightness taken for energy per photon).'),
  dict(hide='s11-p1',show='s11-p2',stage='s11-sim:fade',note='The dim UV lamp fades the dye. The bright red lamp does not change it. Ask who predicted the UV lamp.'),
  dict(hide='s11-row',show=['s11-check','s11-side'],note='Hands up for A, B or C. The faded dye stands beside the check: why can dim UV light fade the dye when bright red cannot? Listen for "the red lamp is not bright enough".'),
  dict(show='s11-ans',hide='s11-q',stage='s11-sim:each',cls={'s11-c':'right','s11-check':'done'},note='The chips show the energy per photon: red about 3.03 × 10^−19 J, UV 7.82 × 10^−19 J. The question steps back for the answer line (the 35-word budget). ' + ans_note('C','each UV photon carries more energy than any red photon; brightness only adds more photons of the same energy. Changing the dye needs a big enough packet in one photon.',[('A','not bright enough','brighter light means more photons, not stronger ones; each red photon has only about 3 × 10^−19 J.'),('B','more energy, spread out','a longer wavelength means less energy per photon; red light has the lowest frequency we can see.')])),
  dict(hide=['s11-sim','s11-side'],show=['s11-rule','s11-cv'],note='Students copy the key idea: brightness is the number of photons. It does not change the energy of each photon. UV can burn skin; red light cannot.'),
  dict(hide='s11-cv',show=['s11-c1','s11-cv2'],note='The reading\'s analogy: a snack machine takes only one coin at a time, and it sells a snack for one dollar. A pile of pennies will never buy a snack. Each photon is like one of the coins: one photon must carry enough energy by itself. The limit: photon energies are not a few coin values.')]))

# ---------- 12 the summary (t-summary: the spectrum with its trend rows beside the thread card)
S.append(slide('s12','t-summary s12','Light by the numbers','Summary','Reading §2.4 Review',f'''    {sim('s12-sim','emSpectrum','The electromagnetic spectrum, longest wavelength at the left, with three trend rows under it: wavelength, longer → shorter; frequency, lower → higher; energy per photon, less → more.')}
    <div class="card thread" id="s12-th" data-label="the thread"><p class="tag">The thread</p><p id="s12-t1" data-label="one photon energy">{THREAD[0]}</p><p id="s12-t2" data-label="the trend">{THREAD[1]}</p></div>''',
 'The thread of the lesson\'s first half: one wavelength, one frequency, one photon energy. Period 2 builds on it: each line of an element is one photon energy, and each photon comes from one drop. The period ends here; any time left starts the mission Light by the numbers (6 cases).',
 [dict(show=['s12-t1','s12-th'],stage='s12-sim:trends',focus='s12-sim',note='The whole spectrum with its three trends: from left to right, the wavelength gets shorter, the frequency higher, the energy per photon more. Students say the thread together: one wavelength, one frequency, one photon energy.'),
  dict(show='s12-t2',note='Shorter wavelength, higher frequency, more energy per photon. End of period 1: start Light by the numbers with the time left.')]))

# ---------- 13 warm-up (period 2 starts; the questions first, then the timer with the frames and the bank, then one answer per press)
KUT = f'λ = {CS} ÷ {P(C.F_KUT)} Hz = {C.L_KUT:.2f} m'
S.append(slide('s13','t-turn two','Warm-up','Warm-up','Reading §2.4 Review',f'''    <div class="stack s13s">
      <div class="phaseA" id="s13-A">
        <div class="qrow" id="s13-q" data-label="notebook, 60 s">
          <div class="card"><p class="chips"><span class="chip lbl">notebook</span></p><ol class="frames"><li>Longest first: {GAP}, visible light, {GAP}.</li><li>{eqline(f"λ = c ÷ f = {GAP} m.")}</li><li>From red to violet, photon energy {GAP}.</li></ol>{bank(["radio waves","X-rays",f"{C.L_KUT:.2f}",f"{C.L_KUT_SLIP_FC:.3f}","increases","decreases"])}</div>
          <div class="timer"></div>
        </div>
        <table class="tbl fill wu" id="s13-tbl">
          <thead><tr><th>Question</th><th>Answer</th></tr></thead>
          <tbody>
            <tr><td>Put in order, longest wavelength first: X-rays, radio waves, visible light.</td><td class="slot"><span data-b="s13-a1" data-label="answer 1">Radio waves, visible light, X-rays.</span></td></tr>
            <tr><td>Austin's KUT broadcasts at {C.KUT_MHZ} MHz. What is its wavelength in meters?</td><td class="slot"><span data-b="s13-a2" data-label="answer 2">{eqline(KUT)}</span></td></tr>
            <tr><td>From red toward violet, what happens to photon energy?</td><td class="slot"><span data-b="s13-a3" data-label="answer 3">It increases: shorter wavelength, higher frequency.</span></td></tr>
          </tbody>
        </table>
      </div>
    </div>''',
 'Period 2 starts here: no new targets (the six were set on slide 5). The three questions retrieve period 1: the order of the spectrum (slide 6), c = λf (slides 7 and 8) and E = hf (slides 9 to 11). The second is the slide item s-s2 (its stem with 90.5 MHz, as the bank has it), the third the slide item s-s3, reworded as a question. '
 'Slide 11\'s table showed 3.31 m once, so ask for the working, not just the number. The stove and fireworks question is still open: this period answers it.',
 [dict(note='Students read the three questions while you take attendance.'),
  dict(show='s13-q',timer=60,note='Sixty seconds. Students answer in the notebook with the three frames; the word bank stays up. "MHz" is read "megahertz": 90.5 MHz = 9.05 × 10^7 Hz.'),
  dict(show='s13-a1',note='Radio waves, visible light, X-rays: radio waves have the longest wavelengths, X-rays among the shortest (slide 6).'),
  dict(show='s13-a2',note='λ = c ÷ f = 2.998 × 10^8 m/s ÷ 9.05 × 10^7 Hz = 3.31 m (the slide item s-s2). Not 0.302 m (that uses f ÷ c; wavelength is c ÷ f) and not 3.31 × 10^6 m (that used 90.5 Hz; 90.5 MHz = 9.05 × 10^7 Hz).'),
  dict(show='s13-a3',note='It increases: violet has a shorter wavelength, a higher frequency and more energy per photon (the slide item s-s3). "Decreases" is ag1\'s misconception (a longer wavelength taken for more energy); "stays the same" forgets that the frequencies differ.')]))

# ---------- 14 flame tests (wide; the flame over d1, then beside the side column's check; the table and the rule card cover it)
CK14 = dict(q='Lithium chloride gives red, and sodium chloride gives yellow-orange.<br>What causes the two different colors?',
            opts=['The fuel burning at different temperatures.','Electrons in the metal atoms.','The chlorine in the salts.'], right='B',
            ans='B. Only the metal changed, so the metal makes the color.',
            fb=['The fuel and the burner did not change.','Right. Only the metal changed, so the metal makes the color.','Both salts contain chlorine, yet the colors differ.'])
SALTS = [('lithium chloride','red','calcium chloride','orange-red'),('sodium chloride','yellow-orange','strontium chloride','red'),
         ('potassium chloride','lilac','barium chloride','yellow-green'),(None,None,'copper(II) chloride','green or blue-green')]
def nwh(x): return re.sub(r'(\S+-\S+)', r'<span class="nw">\1</span>', x)
TB14 = ''.join('<tr>' + (f'<td>{a}</td><td>{nwh(b)}</td>' if a else '<td class="none" colspan="2"></td>') + f'<td>{c}</td><td>{nwh(d)}</td></tr>' for a, b, c, d in SALTS)
S.append(slide('s14','t-concept wide','Flame tests','Flame tests','Reading §2.4.4',f'''    {sim('s14-sim','flame','A lab burner on a bench with a pale blue flame, labeled pale blue flame, and a wire loop on a stand beside it; the badge Simulation only. Then the loop holds lithium chloride in the flame, and the flame turns red, labeled lithium chloride, red; then sodium chloride, yellow-orange; then barium chloride, yellow-green.')}
{band('s14-row',caps('s14',[('In a flame test, a metal salt is held in a flame.<br>The burner alone gives a pale blue flame.','the burner'),('Now we hold lithium chloride in the same flame.<br>What do you think will change?','predict'),('Lithium chloride gives a red flame.','lithium'),('Sodium chloride gives a yellow-orange flame.','sodium')]))}
{side('s14-side', check('s14',CK14['q'],CK14['opts'],True,CK14['ans'],CK14['right'],CK14['fb']))}
    <div class="pcover ptab" id="s14-tw" data-label="the table"><div class="card tcard" data-zoom="none">
      <table class="tbl stab" id="s14-tbl"><thead><tr><th>Salt</th><th>Flame color</th><th>Salt</th><th>Flame color</th></tr></thead><tbody>
        {TB14}
      </tbody></table>
      <p class="tl" data-zoom="line">Every salt is a chloride, and the burner never changes.<br>Only the metal changes, and the color changes with it.</p></div>
    </div>
{cover('s14-cv', rulecard('s14-rule',["Heat gives energy to the metal's electrons.",'They give it back as light of certain colors.','This is a flame test '+es('prueba de llama')+'.',"The stove's yellow-orange came from sodium in the salt."],tag='Key idea'), 'rule')}''',
 'The reading\'s §2.4.4: in a flame test, a chemist dips a clean wire loop into a metal salt and holds it in a burner flame; the heat gives energy to the metal\'s electrons, and they give it back as light of certain colors. The flame lab is a simulation ("Simulation only."); a real flame test is a teacher demonstration with eye protection. '
 'The table is the reading\'s seven salts. Potassium is lilac (pale violet), calcium orange-red, strontium red like lithium (checkpoint 3). The fireworks of slide 3 are flame tests in the sky, and their color words differ a little from the lab\'s: barium "green" in a firework and "yellow-green" in the lab flame; copper "blue" in a firework and "green or blue-green" for copper(II) chloride in the lab. Each metal\'s color is its own. '
 'The reading\'s lab: test three salts, then identify the mystery salt. The check is the bank\'s s-r7, its stem cut; the slide item s-s4 is said after the table.',
 [dict(show=['s14-p0','s14-sim','s14-row'],stage='s14-sim:burner',focus='s14-sim',note='In a flame test, a metal salt is held in a flame on a clean wire loop. The burner alone gives a pale blue flame: that is the fuel\'s own light. The badge: simulation only; a real flame test is a teacher demonstration.'),
  dict(hide='s14-p0',show='s14-p1',note='Prediction, aloud: now we hold lithium chloride in the same flame. What do you think will change? Collect two guesses. Listen for "it burns hotter" and "nothing".'),
  dict(hide='s14-p1',show='s14-p2',stage='s14-sim:li',note='Lithium chloride: red. Same burner, same gas.'),
  dict(hide='s14-p2',show='s14-p3',stage='s14-sim:na',note='Sodium chloride: yellow-orange, the stove\'s color (slide 2). Do not name the cause yet: the check asks it.'),
  dict(hide='s14-row',show=['s14-check','s14-side'],note='Hands up for A, B or C. The sodium flame stands beside the check: what causes the two different colors? Listen for "the fuel burns at different temperatures" (ag3) and "the chlorine".'),
  dict(show='s14-ans',hide='s14-q',stage='s14-sim:ba',cls={'s14-b':'right','s14-check':'done'},note='Barium chloride in the same flame: yellow-green. The question steps back for the answer line (the 35-word budget). ' + ans_note('B','electrons in the metal atoms: the fuel and the chloride are the same in both tests; only the metal changed, so the metal\'s electrons make the color.',[('A','the fuel','the fuel and the burner did not change; the heat only gives energy to the metal\'s electrons.'),('C','the chlorine','both salts contain chlorine, yet the colors differ.')])),
  dict(hide=['s14-sim','s14-side'],show='s14-tw',note='The reading\'s seven salts. Every salt is a chloride, and the burner never changes. Only the metal changes, and the color changes with it. '
       'Say the slide item s-s4 aloud: which observation shows that the metal, not the fuel, colors the flame? Changing only the salt changes the color: same burner, same fuel, different metal, different color. Not "the flame gets hotter near the top" (temperature does not explain red against yellow-orange in the same flame) and not "the burner alone gives a pale blue flame" (that is the fuel\'s own color, which shows the fuel does not make the red or the yellow).'),
  dict(hide='s14-tw',show=['s14-rule','s14-cv'],note='Students copy the key idea: heat gives energy to the metal\'s electrons. They give it back as light of certain colors. This is a flame test (prueba de llama). The stove\'s yellow-orange came from sodium in the salt: the hook of slide 2 is answered. Listen for "the fuel makes the color" (ag3).')]))

# ---------- 15 looking through a spectroscope (wide; the scope over d1, then beside the side column's check and its rule card)
CK15 = dict(q='White light now shines through cooler hydrogen gas.<br>What will you see in the spectroscope?',
            opts=['Four bright lines on black','A plain rainbow with no lines',f'A rainbow with dark lines at {R["red"]}, {R["bg"]}, {R["bv"]} and {R["vi"]} nm'], right='C',
            ans='C. The cooler gas takes in the same colors it gives off.',
            fb=['Bright lines on black come from the gas glowing. Here, white light passes through cooler gas.','A plain rainbow would have no gaps. The hydrogen removes its own colors.',
                'Right. The cooler gas takes in the same colors it gives off.'])
SPEC = [('continuous spectrum','espectro continuo'),('emission spectrum','espectro de emisión'),('absorption spectrum','espectro de absorción')]
S.append(slide('s15','t-concept wide','Looking through a spectroscope','Spectroscope','Reading §2.4.4',f'''    {sim('s15-sim','scope','A hand spectroscope, a tube with a slit at the front and a grating at the eyepiece, with an eye at the eyepiece; a light bulb in front of the slit; under it a strip labeled what you see, 380 to 700 nm, showing a full rainbow. Then the source is glowing hydrogen gas, and the strip shows four bright lines on black. Then white light passes through a cell of cooler hydrogen gas into the spectroscope, with a question mark on the strip; the caption Simplified. Then the strip shows a rainbow with four dark lines. Then the three strips stacked: continuous, emission, absorption, with the lines lined up.')}
{band('s15-row',caps('s15',[('A spectroscope '+es('espectroscopio')+' splits light into its separate colors.<br>A hot bulb gives every color: a continuous spectrum.','the bulb'),('Glowing hydrogen gas gives only a few bright lines.','glowing hydrogen')]))}
{side('s15-side', check('s15',CK15['q'],CK15['opts'],True,CK15['ans'],CK15['right'],CK15['fb']) + '\n      ' + '<div class="rk" id="s15-rk" data-label="rule">' + rulecard('s15-rule',['Continuous spectrum: every color.','Emission spectrum: bright lines on black.','Absorption spectrum: dark lines on a rainbow.','The lines sit at the same wavelengths.'],tag='Key idea') + chips('s15-ch',SPEC,'the words','ch3 ch2l') + '</div>')}''',
 'The reading\'s §2.4.4: a spectroscope uses a slit and a prism or grating to split light into its separate wavelengths. A hot solid gives a continuous spectrum; a glowing gas gives an emission spectrum of bright lines; white light through a cooler gas gives an absorption spectrum, dark lines at the same wavelengths. Each line is one wavelength, and so one photon energy (the thread). '
 'The absorption drawing is simplified ("Simplified."): hydrogen shows these dark lines only when some electrons already sit in level 2, as in a star\'s outer gas (say it only if asked). The strips read 380 nm at the left, the other way round from slide 6\'s spectrum (plan call 8). The Sun\'s surface gives a continuous spectrum, and its outer gas the dark lines of slide 18. '
 'The check is the bank\'s s-r8, asked as the prediction, beside the cooler-gas set-up; the slide item s-s5 is said with the rule card.',
 [dict(show=['s15-p0','s15-sim','s15-row'],stage='s15-sim:cont',focus='s15-sim',note='A hand spectroscope: light enters the slit, the grating splits it, the eye looks in. A spectroscope (espectroscopio) splits light into its separate colors. A hot bulb gives every color: a continuous spectrum, the strip under it. The strip reads 380 nm at the left, the other way round from slide 6.'),
  dict(hide='s15-p0',show='s15-p1',stage='s15-sim:emis',note='Glowing hydrogen gas gives only a few bright lines: red 656.3 nm, blue-green 486.1 nm, blue-violet 434.0 nm and violet 410.2 nm, Lesson 2.1\'s lines.'),
  dict(hide='s15-row',show=['s15-check','s15-side'],stage='s15-sim:ask',note='Hands up for A, B or C, with a reason. Beside the check: white light through a cell of cooler hydrogen gas into the spectroscope (the caption: simplified). Listen for "four bright lines" (emission and absorption mixed up) and "a plain rainbow".'),
  dict(show='s15-ans',hide='s15-q',stage='s15-sim:abs',cls={'s15-c':'right','s15-check':'done'},note='The strip: a rainbow with four dark lines. The question steps back for the answer line (the 35-word budget). ' + ans_note('C','a rainbow with dark lines at 656.3, 486.1, 434.0 and 410.2 nm: that is an absorption spectrum; the cooler gas takes in exactly the colors it gives off when glowing.',[('A','four bright lines on black','that is hydrogen\'s emission spectrum, seen when the gas itself glows; here white light passes through cooler gas.'),('B','a plain rainbow','a plain rainbow is a continuous spectrum with no gaps; the hydrogen removes its own colors.')])),
  dict(hide='s15-check',show='s15-rk',stage='s15-sim:same',note='The three strips stacked, the lines lined up. Students copy the key idea, and the chips give the Spanish: continuous spectrum (espectro continuo), every color; emission spectrum (espectro de emisión), bright lines on black; absorption spectrum (espectro de absorción), dark lines on a rainbow. The lines sit at the same wavelengths. '
       'Say the slide item s-s5 aloud: dark lines on a rainbow form what kind of spectrum? An absorption spectrum. Not an emission spectrum (bright lines on black, from a glowing gas) and not a continuous spectrum (no gaps at all).')]))

# ---------- 16 lines reveal energy levels (wide; the ladder over d3, then beside the side column's check; the cards cover it)
E42 = P(C.DROPS[4])
CK16 = dict(q=f'What does a {E42} J photon tell you about hydrogen?',
            opts=[f'An electron dropped between levels {E42} J apart.','An electron lost all of its energy.',f'The atom took in {E42} J.'], right='A',
            ans=f'A. That is the drop from n = 4 to n = 2.<br>It makes the blue-green line, {R["bg"]} nm.',
            fb=[f'Right. That is the drop from n = 4 to n = 2. It makes the blue-green line, {R["bg"]} nm.','The electron drops to a lower level, not to zero.',
                'Giving off a photon means the atom lost energy. Taking in a photon is the reverse.'])
FML16 = eqline('E<sub>photon</sub> = E<sub>upper</sub> − E<sub>lower</sub> = hf')
HON16 = (f'<b>Honors, notes only, never assessed.</b> Hydrogen\'s level energies are E_n = −2.18 × 10^−18 J ÷ n²: E₂ = {neg(P(C.E2))} J, E₄ = {neg(P(C.E4))} J. They are negative because a free electron, far from the atom, is set at zero. '
         f'The drop 4 → 2: E₄ − E₂ = {neg(P(C.E4))} J − ({neg(P(C.E2))} J) = {E42} J. The drop 2 → 1 gives {P(C.E21)} J, an ultraviolet line at about {round(C.L21)} nm that the eye cannot see.')
S.append(slide('s16','t-concept wide','Lines reveal energy levels','Energy levels','Reading §2.4.5',f'''    {sim('s16-sim','levels','Hydrogen\'s energy ladder: levels n = 1 to n = 6 drawn to scale in joules above a break, n = 1 labeled n = 1, ground state, with the electron, a blue disc with −, on it. Then the electron jumps up to n = 3, labeled excited state, with the arrow energy from electricity. Then the electron drops from n = 3 to n = 2 along a red arrow, and a red photon leaves, labeled 3.03 × 10⁻¹⁹ J, red, 656.3 nm. Then the arrow from n = 4 to n = 2 with no electron and no line named; then the electron drops along it and a blue-green photon leaves, labeled 4.09 × 10⁻¹⁹ J, blue-green, 486.1 nm.')}
{band('s16-row',caps('s16',[('In Lesson 2.1, Bohr said electrons have fixed energy levels.<br>The lowest level is the ground state '+es('estado fundamental')+'.','the levels'),
  ('Electricity or heat pushes the electron up.<br>Now it is in an excited state '+es('estado excitado')+'.','excited'),
  (f"The electron drops back from n = 3 to n = 2.<br>Hydrogen's red photon carries {P(C.E_RED)} J (slide 10).<br>How much energy does the electron lose in this drop?",'predict'),
  (f'It loses {P(C.E_RED)} J, and one red photon leaves.','the drop')]),'d3')}
{side('s16-side', check('s16',CK16['q'],CK16['opts'],True,CK16['ans'],CK16['right'],CK16['fb']))}
{cover('s16-cv', rulecard('s16-rule',[FML16,"The photon's energy equals the size of the drop."],tag='Key idea'), 'rule')}
{cover('s16-cv2', card('s16-c1','A staircase',['Only certain drops can happen,<br>so energy is quantized '+es('cuantizado')+'.','Energy levels are like a staircase, not a ramp.'],'the staircase'), 'card')}''',
 'The reading\'s §2.4.5: Bohr\'s fixed energy levels (Lesson 2.1) explain the lines. When an electron drops from a higher level to a lower one, the atom gives off one photon whose energy equals the difference: E_photon = E_upper − E_lower = hf. Only certain drops can happen, so the energy is quantized. '
 'Lesson 2.1\'s ladder was in electron volts and printed computed lines (656.4, 486.2, 434.1 nm); the reading prints the measured lines (656.3, 486.1, 434.0, 410.2 nm), and so does this deck (plan call 15). The ladder is in joules, to scale above a break; the level energies are never printed. '
 'The levels get closer together at higher energy: the staircase\'s limit. Each line comes from one kind of drop, made by many atoms, each giving one photon. The check is the bank\'s s-r10, beside the 4 → 2 arrow. ' + HON16,
 [dict(show=['s16-p0','s16-sim','s16-row'],stage='s16-sim:ladder',focus='s16-sim',note='Hydrogen\'s energy ladder. In Lesson 2.1, Bohr said electrons have fixed energy levels. The lowest level, n = 1, is the ground state (estado fundamental): the electron sits there.'),
  dict(hide='s16-p0',show='s16-p1',stage='s16-sim:up',note='Electricity or heat pushes the electron up, here to n = 3. Now it is in an excited state (estado excitado). An excited state does not last: the electron drops back.'),
  dict(hide='s16-p1',show='s16-p2',note='Prediction, aloud (recall of Lesson 2.1, with period 1\'s number): the electron drops back from n = 3 to n = 2. Hydrogen\'s red photon carries 3.03 × 10^−19 J (slide 10). How much energy does the electron lose in this drop? Collect answers. Listen for "all of it" and "none, it just moves".'),
  dict(hide='s16-p2',show='s16-p3',stage='s16-sim:drop32',note='The electron drops from n = 3 to n = 2, and one red photon leaves: it loses 3.03 × 10^−19 J, exactly the red photon\'s energy. The prediction\'s answer. A press during the drop lets it finish. '
       'Say the bank\'s s-r9 aloud (Lesson 2.1\'s r9, said, not asked): why does glowing hydrogen give separate lines instead of a full rainbow? Its electron can be only in certain energy levels, so only certain drops, and photon energies, are possible. Not "the prism hides some colors" (a prism spreads every wavelength it receives) and not "the gas is too cool" (heating makes the lines brighter but does not fill the gaps).'),
  dict(hide='s16-row',show=['s16-check','s16-side'],stage='s16-sim:ask42',note='Hands up for A, B or C. Beside the check, the arrow from n = 4 to n = 2, with no line named. Listen for "the electron lost all its energy" and "the atom took it in".'),
  dict(show='s16-ans',hide='s16-q',stage='s16-sim:drop42',cls={'s16-a':'right','s16-check':'done'},note='The electron drops from n = 4 to n = 2 and a blue-green photon leaves. The question steps back for the answer line (the 35-word budget). ' + ans_note('A','the electron dropped between two levels that differ by exactly 4.09 × 10^−19 J, n = 4 to n = 2: the blue-green line at 486.1 nm.',[('B','lost all of its energy','the electron drops to a lower level, not to zero; the photon carries only the difference.'),('C','took in','giving off a photon means the atom lost energy; taking in a photon, absorption, is the reverse.')])),
  dict(hide=['s16-sim','s16-side'],show=['s16-rule','s16-cv'],note='Students copy the key idea: E photon = E upper − E lower = hf, read "the photon\'s energy equals the upper level\'s energy minus the lower level\'s, equals h f". The photon\'s energy equals the size of the drop.'),
  dict(hide='s16-cv',show=['s16-c1','s16-cv2'],note='Only certain drops can happen, so energy is quantized (cuantizado). Energy levels are like a staircase, not a ramp: you stand on a step, never between steps. The limit: the steps get closer together near the top. The Honors box is in the slide notes.')]))

# ---------- 17 from a drop to a line: I do, we do, you do (t-example: the ladder left, the column right)
STEPS17 = ["1. The photon's energy equals the drop.", '2. Find f = E ÷ h.', '3. Find λ = c ÷ f, then change meters to nm.']
def drop_rows(n, W, word):
    E, f, lam, nm = W
    return [(eqline(f'f = {P(E)} J ÷ {HS} = {P(f)} Hz'),'f = E ÷ h'), (eqline(f'λ = {CS} ÷ {P(f)} Hz = {P(lam)} m = {nm} nm, {word}'),'λ = c ÷ f')]
E52 = P(C.W52[0])
CK17 = dict(q=f'The drop n = 5 → 2 gives a photon of {E52} J.<br>Find the wavelength of its line in your notebook.',
            opts=[f'{P(C.L52_SLIP_FC)} m', f'{P(C.W52[2])} m', f'{P(C.W52[1])} m'], right='B',
            ans='B. ' + eqline(f'f = {P(C.W52[1])} Hz, so λ = {P(C.W52[2])} m = {C.W52[3]} nm.') + f" That is hydrogen's blue-violet line, {R['bv']} nm.",
            fb=['This answer divides f by c instead of c by f.', f'Right. f = {P(C.W52[1])} Hz, so λ = {P(C.W52[2])} m = {C.W52[3]} nm. That is hydrogen\'s blue-violet line.',
                f'{P(C.W52[1])} is the frequency in hertz, not meters. One more step: λ = c ÷ f.'])
assert CK17['opts'] == ['2.30 × 10^6 m', '4.34 × 10^−7 m', '6.91 × 10^14 m'], CK17['opts']
S.append(slide('s17','t-example w55','From a drop to a line: I do, we do, you do','Practice','Reading §2.4.5',f'''    <div class="leftcol"><div class="stack">
      {sim('s17-sim','levels',"Hydrogen's energy ladder from n = 1 to n = 6, to scale above a break, with the arrow n = 3 → 2 labeled 3.03 × 10⁻¹⁹ J; then the arrow n = 4 → 2 labeled 4.09 × 10⁻¹⁹ J; then the arrow n = 5 → 2 labeled 4.58 × 10⁻¹⁹ J and λ = ? Then all four drops to n = 2 with their energies and, under the ladder, a strip with the four lines they make, 656.3, 486.1, 434.0 and 410.2 nm.")}
    </div></div>
    <div class="col acc cnt" id="s17-col">
      <div class="card head reg" id="s17-h" data-label="the steps"><p class="tag">Steps</p>{''.join(f'<p>{stepf(t)}</p>' for t in STEPS17)}</div>
      {crow('s17-i','I do',f'The drop n = 3 → 2 gives a photon of {P(C.W32[0])} J.',drop_rows(3, C.W32, 'red'),'I do')}
      {crow('s17-w','We do',f'The drop n = 4 → 2 gives a photon of {P(C.W42[0])} J.',drop_rows(4, C.W42, 'blue-green'),'we do')}
{check('s17',CK17['q'],CK17['opts'],False,CK17['ans'],CK17['right'],CK17['fb'],tag='You do',tail='<div class="timer"></div>')}
      <div class="card four" id="s17-four" data-label="four lines"><p>Four drops, four photon energies, four lines.</p></div>
    </div>''',
 'The reading\'s drop table (§2.4.5): the drops 3 → 2, 4 → 2, 5 → 2 and 6 → 2 give 3.03, 4.09, 4.58 and 4.84 × 10^−19 J, the lines 656.3, 486.1, 434.0 and 410.2 nm. The worked rows go from a photon\'s energy to its line: f = E ÷ h, then λ = c ÷ f, three significant figures (656 and 486 nm, against the measured 656.3 and 486.1 nm). '
 'The you do is the deck\'s own check from the reading\'s table: its options are all in meters (2.30 × 10^6 m from f ÷ c, 6.91 × 10^14 m stopping at the frequency), so only the working picks the answer. Lesson 2.1 named 434 nm for the 5 → 2 drop, so a student may recognize it. '
 'The reading\'s Try it (drops to n = 1 are ultraviolet) is Honors: slide 16\'s notes.',
 [dict(show=['s17-h','s17-sim','s17-col'],stage='s17-sim:e32',focus='s17-h',note='The steps: the photon\'s energy equals the drop; find f = E ÷ h; find λ = c ÷ f, then change meters to nm (divide by 10^−9 m/nm). The ladder on the left with the 3 → 2 drop.'),
  dict(show='s17-i',note='I do: the drop n = 3 → 2 gives a photon of 3.03 × 10^−19 J (slide 16). '
       'Say the slide item s-s6 aloud: the drop from n = 3 to n = 2 releases 3.03 × 10^−19 J; which line does it make? The red line at 656.3 nm. Not the violet line at 410.2 nm (violet needs more energy, 4.84 × 10^−19 J, from the larger drop 6 → 2) and not every visible color at once (one drop releases one photon with one energy: one wavelength, one line).'),
  dict(show='s17-i1',note='f = E ÷ h = 3.03 × 10^−19 J ÷ 6.626 × 10^−34 J·s. Divide: 3.03 ÷ 6.626 = 0.4573; the powers: −19 − (−34) = 15. So 0.457 × 10^15 Hz = 4.57 × 10^14 Hz, slide 8\'s red frequency.'),
  dict(show='s17-i2',note='λ = c ÷ f = 2.998 × 10^8 m/s ÷ 4.57 × 10^14 Hz = 6.56 × 10^−7 m. Change to nm: 6.56 × 10^−7 m ÷ 10^−9 m/nm = 656 nm, red. The measured line is 656.3 nm; three figures give 656.'),
  dict(hide=['s17-i-ev','s17-i1'],show='s17-w',stage='s17-sim:e42',note='We do: the drop n = 4 → 2 gives a photon of 4.09 × 10^−19 J. Students say each step before the press.'),
  dict(show='s17-w1',note='f = 4.09 × 10^−19 J ÷ 6.626 × 10^−34 J·s = 6.17 × 10^14 Hz.'),
  dict(show='s17-w2',note='λ = 2.998 × 10^8 m/s ÷ 6.17 × 10^14 Hz = 4.86 × 10^−7 m = 486 nm, blue-green (measured: 486.1 nm).'),
  dict(hide=['s17-h','s17-i','s17-w'],show='s17-check',stage='s17-sim:ask52',timer=90,note='The steps card, the I do and the we do step back: the you do stands alone, with room for the feedback line of a clicked option. You do: the drop n = 5 → 2 gives a photon of 4.58 × 10^−19 J. Find the wavelength of its line. Two steps. Ninety seconds in the notebook, then hands up. Listen for "6.91 × 10^14" (stopped at the frequency) and "2.30 × 10^6 m" (f ÷ c).'),
  dict(show='s17-ans',hide='s17-q',stage='s17-sim:all',cls={'s17-b':'right','s17-check':'done'},note='All four drops and their lines. ' + ans_note('B','f = 4.58 × 10^−19 J ÷ 6.626 × 10^−34 J·s = 6.91 × 10^14 Hz; λ = 2.998 × 10^8 m/s ÷ 6.91 × 10^14 Hz = 4.34 × 10^−7 m = 434 nm: hydrogen\'s blue-violet line, 434.0 nm.',[('A','2.30 × 10^6 m','this answer divides f by c instead of c by f.'),('C','6.91 × 10^14 m','that is the frequency in hertz, not meters; one more step, λ = c ÷ f.')])),
  dict(show='s17-four',note='Four drops, four photon energies, four lines: the thread, one line, one photon energy, one drop. The fourth, 6 → 2 at 4.84 × 10^−19 J, is the violet line at 410.2 nm.')]))

# ---------- 18 spectral fingerprints (wide; the library over d1, then beside the side column's two checks and the Sun's card)
HGL = ', '.join(C.HG[:-1]) + ' and ' + C.HG[-1]
CK18 = dict(q=f'A lamp shows lines at {HGL} nm.<br>Which element is in the lamp?',
            opts=['Sodium','Hydrogen','Mercury'], right='C',
            ans='C. All five lines match mercury, like a fingerprint.',
            fb=[f'Sodium gives a yellow pair at {R["na"]} and {R["na2"]} nm. 577.0 and 579.1 nm are close but do not match.',
                f"Hydrogen's four lines are at {R['red']}, {R['bg']}, {R['bv']} and {R['vi']} nm. None of them is in this lamp.",'Right. All five lines match mercury, like a fingerprint.'])
CK18S = dict(q=f'A street light shows one bright yellow pair, {R["na"]} and {R["na2"]} nm.<br>Which element is in the lamp?',
             opts=['Sodium','Neon','Helium'], right='A',
             ans="A. That yellow pair is sodium's fingerprint.<br>The stove's flame showed the same sodium light.",
             fb=["Right. That yellow pair is sodium's fingerprint.",'Neon gives many red-orange lines, not one yellow pair.',f"Helium's yellow line is {C.HE_SUN} nm, with other lines too."])
S.append(slide('s18','t-concept wide','Spectral fingerprints','Fingerprints','Reading §2.4.6',f'''    {sim('s18-sim','prints','A library of line strips, 380 to 720 nm, one per element: hydrogen, helium, sodium, neon and mercury, each with its own pattern of bright lines on black. Then a mystery lamp\'s strip with five lines; then the mystery strip matched to mercury\'s. Then a street light\'s strip with one yellow pair, shown apart in an inset at 589.0 and 589.6 nm. Then the Sun\'s strip, a rainbow with dark lines at hydrogen\'s four lines and sodium\'s pair; the caption Simplified. The real Sun shows thousands of dark lines.')}
{band('s18-row',caps('s18',[('Each element has its own energy levels.<br>So each one has its own pattern of lines, like a fingerprint.','the library')]))}
{side('s18-side', check('s18',CK18['q'],CK18['opts'],True,CK18['ans'],CK18['right'],CK18['fb']) + '\n' + check('s18s',CK18S['q'],CK18S['opts'],True,CK18S['ans'],CK18S['right'],CK18S['fb']) + '\n      ' + card('s18-c1','The Sun',['Sunlight shows dark lines across its rainbow.','In 1859, Kirchhoff matched two of them to sodium.',"Hydrogen's four lines are there too.",f'In 1868, a new yellow line, {C.HE_SUN} nm, led to helium.'],'the Sun'))}''',
 'The reading\'s §2.4.6: each element has its own energy levels, so its own pattern of lines, like a fingerprint. The whole pattern must match (the reading\'s lab). Fluorescent lamps contain mercury. A true neon sign glows red-orange from dozens of lines. '
 'Cesium was found in 1860 by Bunsen and Kirchhoff from two blue lines at 455.5 and 459.3 nm in mineral water; its name is Latin for "sky blue". Helium\'s 1868 line came from the Sun\'s light, and helium was found on Earth only in 1895 (the unit\'s case file, Evidence 1 and 2). '
 'The checks are the bank\'s s-r11 and the slide item s-s7, each beside its strip in the side column, options stacked.',
 [dict(show=['s18-p0','s18-sim','s18-row'],stage='s18-sim:library',focus='s18-sim',note='A library of line strips, one per element. Each element has its own energy levels, so each one has its own pattern of lines, like a fingerprint. The strips read 380 nm at the left.'),
  dict(hide='s18-row',show=['s18-check','s18-side'],stage='s18-sim:mystery',note='Hands up for A, B or C. The mystery lamp\'s strip stands beside the check: lines at 404.7, 435.8, 546.1, 577.0 and 579.1 nm. Listen for "close is good enough" (sodium\'s pair near 577 and 579).'),
  dict(show='s18-ans',hide='s18-q',stage='s18-sim:match',cls={'s18-c':'right','s18-check':'done'},note='The mystery strip slides onto mercury\'s: every line matches. The question steps back for the answer line (the 35-word budget). ' + ans_note('C','that set of five lines matches mercury exactly, like a fingerprint. Fluorescent lamps contain mercury.',[('A','sodium','sodium gives a yellow pair at 589.0 and 589.6 nm; 577.0 and 579.1 nm are close but do not match: identify an element by its whole pattern.'),('B','hydrogen','hydrogen\'s four lines are at 656.3, 486.1, 434.0 and 410.2 nm; none of them is in this lamp.')])),
  dict(hide='s18-check',show='s18s-check',stage='s18-sim:lamp',note='Hands up for A, B or C. A street light\'s strip: one bright yellow pair, 589.0 and 589.6 nm, drawn apart in the inset. Listen for "helium, it is yellow" and "neon".'),
  dict(show='s18s-ans',hide='s18s-q',cls={'s18s-a':'right','s18s-check':'done'},note='The question steps back for the answer line (the 35-word budget). ' + ans_note('A','the yellow pair at 589.0 and 589.6 nm is sodium\'s fingerprint. The stove\'s flame (slide 2) showed the same sodium light, and so did slide 14\'s flame test.',[('B','neon','neon gives many red-orange lines, such as 585.2, 614.3 and 640.2 nm, not a single yellow pair.'),('C','helium','helium\'s yellow line is at 587.6 nm, and helium has other lines too; this lamp shows only the 589 pair.')])),
  dict(hide='s18s-check',show='s18-c1',stage='s18-sim:sun',note='The Sun\'s strip: a rainbow with dark lines (the caption: simplified; the real Sun shows thousands of dark lines). In 1859, Kirchhoff matched two of them to sodium. Hydrogen\'s four lines are there too. In 1868, a new yellow line, 587.6 nm, matched no known element. It was a bright line, seen in light from the Sun\'s edge during the eclipse of August 1868, not one of the dark lines, so the strip does not draw it. It led to helium, named for the Sun (helios), found on Earth only in 1895.')]))

# ---------- 19 checkpoint routine
steps = [('Think · 30 s','alone, no talking'),('Talk · 60 s','tell your partner, then listen'),('Write · 90 s','use the sentence frames'),('Self-check','tick each criterion; did you name the electrons and the energy?'),('Compare','read the sample and fix one line')]
sr = '\n'.join(f'        <li id="s19-s{k+1}"><b class="lbl">{a}</b><span>{b}</span></li>' for k,(a,b) in enumerate(steps))
S.append(slide('s19','t-routine','Checkpoint routine','Checkpoint','Reading §2.4 Review',f'''    <div class="card prompt"><p>Each checkpoint uses five steps.</p></div>
    {rail('s19')}
    <ol class="steprows">
{sr}
    </ol>''',
 'Routine for slides 20 to 22: think 30 s, talk 60 s, write 90 s, self-check, compare, as Lessons 2.1 to 2.3. The self-check adds: "Did you name the electrons and the energy?"',
 [dict(note='Explain that the routine repeats for each question.')]+
 [dict(cls=dict([(f's19-r{j+1}','done') for j in range(k)]+[(f's19-s{j+1}','') for j in range(k)]+[(f's19-r{k+1}','now'),(f's19-s{k+1}','now')]),label=['think','talk','write','self-check','compare'][k],note=n) for k,n in enumerate(['Think: silent, no pencils.','Talk: partner A first, then partner B.','Write: the sentence frames and word bank stay on screen.','Self-check: tick each criterion you met. Did you name the electrons and the energy?','Compare: read the sample answer and fix one line.'])]))

# ---------- 20 to 22 checkpoints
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
          dict(show=f'{p}-check',hide=f'{p}-pr',cls={f'{p}-r3':'done',f'{p}-r4':'now'},note='The question steps back for the self-check (the 35-word budget). Students tick each criterion they met and fix one line. Did they name the electrons and the energy?'),
          dict(show=f'{p}-sample',cls={f'{p}-r4':'done',f'{p}-r5':'now'},note=notes[1])]
    return slide(sid,'t-routine',title,'Checkpoint',ref,body,'Routine: think 30 s, talk 60 s, write 90 s, self-check, compare. The question stays on screen until the self-check.',fr)
S.append(checkpoint('s20','Checkpoint 1','Reading §2.4.4',
  "A student says a flame's color comes from the burning fuel. Use the flame tests to explain what is wrong.",
  'Read the question. What stays the same in every flame test?',
  [f'Every flame test uses the same {GAP} and the same fuel.',f'Only the {GAP} in the salt changes.',f"So the color comes from the metal's {GAP}."],
  ['burner','metal','electrons','heat','chlorine'],
  ['the same burner and fuel?','only the metal changes?',"the metal's electrons?"],
  "Every flame test uses the same burner and the same fuel. Only the metal in the salt changes. So the color comes from the metal's electrons.",
  ['Read the prompt aloud (the slide item s-s4 with ag3, written). Ask: what stays the same in every flame test? What changes?','Compare with the sample. The criteria: the same burner and fuel; only the metal changes; the metal\'s electrons make the color (slide 14). The fuel\'s own light is the burner\'s pale blue.'],
  '"the chlorine makes the color" (s-r7\'s distractor: every salt is a chloride).'))
S.append(checkpoint('s21','Checkpoint 2','Reading §2.4.5',
  "A friend says an electron can have any energy. It is like a ball rolling down a ramp. Use hydrogen's spectrum to correct your friend.",
  'Read the question. Does glowing hydrogen give every color?',
  [f'If any energy were allowed, hydrogen would give {GAP}.',f'But hydrogen gives only a few {GAP}.',f'So an electron can be only in certain energy {GAP}.',f'Each drop gives one {GAP} with one energy.'],
  ['every color','lines','levels','photon','ramp','heat'],
  ['every color, if any energy were allowed?','only a few lines?','only certain energy levels?','one photon with one energy?'],
  'If any energy were allowed, hydrogen would give every color. But hydrogen gives only a few lines. So an electron can be only in certain energy levels. Each drop gives one photon with one energy.',
  ['Read the prompt aloud (ag4, written; it recalls Lesson 2.1, plan call 5). Ask: does glowing hydrogen give every color? What would a ramp give?','Compare with the sample. The criteria: any energy would give every color; hydrogen gives only a few lines; so only certain energy levels exist, like a staircase (slide 16); each drop gives one photon with one energy.'],
  '"the prism hides the other colors" (s-r9\'s distractor: a prism spreads every wavelength it receives).'))
S.append(checkpoint('s22','Checkpoint 3','Reading §2.4.6',
  'Lithium and strontium flames both look red. Explain how a chemist could tell which one is in a firework.',
  'Read the question. Can our eyes tell two reds apart?',
  [f'To our eyes, the two flames look the same {GAP}.',f"A spectroscope splits each flame's light into {GAP}.",f'Each element has its own pattern of {GAP}.',f'Only lithium has a strong line at {GAP} nm.'],
  ['red','lines','wavelengths',C.LI_NM,R['na'],'heat'],
  ['the same red to our eyes?','a spectroscope splits the light into lines?','each element its own pattern?',f'lithium\'s line at {C.LI_NM} nm?'],
  f"To our eyes, the two flames look the same red. A spectroscope splits each flame's light into lines. Each element has its own pattern of lines. Only lithium has a strong line at {C.LI_NM} nm.",
  ['Read the prompt aloud (the bank\'s s-r12, written). Ask: can our eyes tell two reds apart? What does a spectroscope show?','Compare with the sample. The criteria: the two flames look the same red; a spectroscope splits the light into lines; each element has its own pattern; only lithium has a strong line at 670.8 nm, which strontium does not (slides 15 and 18).'],
  '"look closely at the shade" and "measure the temperature" (s-r12\'s distractors: eyes blend wavelengths; temperature changes brightness, not the lines).'))

# ---------- 23 predictions and exit ticket (2.3 slide 17's layout: the three answers, then the CER on the driving question, visible
# throughout; the reading's four starters; the sample in two frames, the second replacing the first)
def pa(p, n, q, letter, right, reason, lab):
    return f'''      <div class="card check done" id="{p}" data-label="{lab}" data-mode="none"><p class="tag">Question {n}</p><p class="q">{q}</p><ol class="opts" data-lay="row"><li class="opt right"><b>{letter}</b><span>{right}</span></li></ol><p class="reason">{reason}</p></div>'''
SELF = ['claim','evidence','reasoning','a science word']
S.append(slide('s23','t-routine t-exit','Predictions and exit ticket','Exit ticket','Reading §2.4 Review',f'''    <div class="stack">
      <div class="phaseA" id="s23-A" data-label="answers">
        <div class="stack">
{pa('s23-p1',1,Q1,'B',QO1[1],'Both are electromagnetic radiation at the speed of light.<br>Only the wavelength differs.','answer 1')}
{pa('s23-p2',2,Q2,'C',QO2[2],'Violet has the shorter wavelength, so more energy.','answer 2')}
{pa('s23-p3',3,Q3,'A',QO3[0],'Separate lines show only certain levels exist.','answer 3')}
        </div>
        <p class="handsup">Hands up if you predicted this.</p>
      </div>
      <div class="phaseB" id="s23-B" data-label="exit ticket">
        <div class="card prompt reg dq">{DQH}</div>
        <ol class="rail"><li id="s23-r1">Claim</li><li id="s23-r2">Evidence</li><li id="s23-r3">Reasoning</li><li id="s23-r4">Self-check</li><li id="s23-r5">Sample</li></ol>
        <div class="rt-main">
          <div class="acc">
            <div class="card phase" id="s23-fr" data-label="write 180 s"><p class="tag">Write</p><ol class="frames">
              <li>When an electron drops to a lower energy level, the atom {GAP}.</li>
              <li>The photon's energy equals {GAP}, so its wavelength {GAP}.</li>
              <li>Because only certain levels exist, the spectrum shows {GAP}.</li>
              <li>For example, sodium's lines at {R['na']} and {R['na2']} nm {GAP}.</li>
            </ol>
            {bank(['photon','energy level','wavelength','frequency','quantized'])}</div>
            <div class="card" id="s23-check" data-label="self-check"><p class="tag">Self-check: did you write</p><p class="chips c2">{''.join(f'<span class="chip"><span class="line">{c}</span></span>' for c in SELF)}</p></div>
            <div class="card reg" id="s23-sample" data-label="sample: claim and evidence"><p class="tag">Sample: claim and evidence</p><p>When an electron drops to a lower energy level, the atom emits a photon. The photon's energy equals the drop. So its wavelength is fixed.</p></div>
            <div class="card reg" id="s23-sample2" data-label="sample: reasoning"><p class="tag">Sample: reasoning</p><p>Because only certain levels exist, the spectrum shows separate lines. For example, sodium's lines at {R['na']} and {R['na2']} nm show sodium's own levels.</p></div>
          </div>
          <div class="timer"></div>
        </div>
      </div>
    </div>''',
 'Predictions from slide 4 come back first; students check their letters. Each reason is the anticipation guide\'s own feedback, cut for the 35-word budget. Then say ag3 and ag5 as true statements: the color of a flame comes from the metal\'s electrons, not the fuel (slide 14); each element emits its own pattern of colors, which is how astronomers identify elements in stars (slide 18). '
 'Then the CER exit ticket on the driving question, which stays on screen throughout, also while the sample shows. The four starters are the reading\'s, blanks in place of its ellipses; the bank is the reading\'s. The sample shows in two frames, the second replacing the first, to stay inside 35 words. '
 'The criteria: a claim that an electron\'s drop gives off a photon; evidence that the photon\'s energy equals the drop and fixes the wavelength; reasoning that only certain levels exist, so the spectrum shows separate lines; an example (sodium\'s 589.0 and 589.6 nm, the stove\'s flame); at least one science word. Collect the exit tickets.',
 [dict(show=['s23-p1','s23-A'],note='Question 1 from slide 4: are radio waves and X-rays both forms of light? Answer B, yes: both are electromagnetic radiation at the speed of light; only the wavelength differs (slide 6). Hands up if you predicted this. Compare with the counts from slide 4.'),
  dict(hide='s23-p1',show='s23-p2',note='Question 2: light carries energy in tiny packets; which packet carries more energy? Answer C, a violet packet: violet has the shorter wavelength, so the higher frequency and more energy per photon (slides 9 and 10). Hands up.'),
  dict(hide='s23-p2',show='s23-p3',note='Question 3: can an electron in an atom have any amount of energy? Answer A, no, only certain amounts: separate lines, not a full rainbow, show that only certain energy levels exist (slide 16). Hands up. Then say ag3 and ag5 as true statements (the slide notes).'),
  dict(hide='s23-A',show=['s23-fr','s23-B'],cls={'s23-r1':'now','s23-r2':'now','s23-r3':'now'},timer=180,label='write 180 s',note='Exit ticket on the driving question: how does the light from an element reveal what is happening inside its atoms? Claim, evidence and reasoning with the four starters and the bank. Three minutes of writing.'),
  dict(show='s23-check',cls={'s23-r1':'done','s23-r2':'done','s23-r3':'done','s23-r4':'now'},note='Self-check with the four chips: a claim, evidence, reasoning, a science word.'),
  dict(show='s23-sample',cls={'s23-r4':'done','s23-r5':'now'},note='Compare the claim and the evidence with the sample; the question stays on screen.'),
  dict(hide=['s23-fr','s23-check','s23-sample'],show='s23-sample2',note='Compare the reasoning with the sample, which replaces the first half: sodium\'s pair, the stove\'s flame of slide 2. Collect the tickets.')]))

# ---------- 24 rate your learning (six targets in three frames of two; the 35-word budget); no capital R before "Review:" (the shared
# review-line regex, plan slide 24). The lines without their final period: a list of targets, as slide 5 lists them before their
# chips (the readability audit counts a line that ends in a period as prose; the targets' own words give FK 10.0)
RATE = [(a, b.rstrip('.')) for a, b, _ in ICAN]
assert all('R' not in t for _, t in RATE)
REV = ['slide 6','slides 7 and 8','slides 9 to 11','slides 14 and 15','slides 16 and 17','slide 18']
rt = '\n'.join(f'        <li id="s24-t{k+1}"><span><b class="mono lbl">{a}</b> {b}</span><span class="rev small">Review: {c}</span></li>' for k,((a,b),c) in enumerate(zip(RATE, REV)))
S.append(slide('s24','t-routine','Rate your learning','Reflect','Reading §2.4 Review',f'''    <div class="scale lbl"><span>1 finger: not yet</span><span>2 fingers: almost</span><span>3 fingers: I can teach it</span></div>
    <p class="tag">I can</p>
    <ol class="rate">
{rt}
    </ol>''',
 'Fingers 1 to 3 for each target: the six targets of slide 5, the reading\'s lines. Students below 3 revisit the review slides named on the right, then the missions.',
 [dict(show=['s24-t1','s24-t2'],label='targets 2.4.1 and 2.4.2',note='Explain the scale: 1 not yet, 2 almost, 3 I can teach it. Fingers for targets 2.4.1 and 2.4.2, one at a time. Note who shows 1 and point to the review slides.'),
  dict(hide=['s24-t1','s24-t2'],show=['s24-t3','s24-t4'],label='targets 2.4.3 and 2.4.4',note='Fingers for targets 2.4.3 and 2.4.4. Note who shows 1 and point to the review slides.'),
  dict(hide=['s24-t3','s24-t4'],show=['s24-t5','s24-t6'],label='targets 2.4.5 and 2.4.6',note='Fingers for targets 2.4.5 and 2.4.6. Note who shows 1 and point to the review slides.')]))

# ---------- 25 next
S.append(slide('s25','t-summary tnext','Next','Next','Reading §2.4 Next',f'''    <div class="mrow m3">
      <div class="mission card">{use('ic-mnum','Icon: a calculator','')}<b>Light by the numbers</b><span>6 cases</span></div>
      <div class="mission card">{use('ic-mdet','Icon: a strip of colored lines and a magnifying glass','')}<b>Spectrum detectives</b><span>7 cases</span></div>
      <div class="mission card">{use('ic-mlamp','Icon: a lamp bulb with a question mark','')}<b>Mystery lamps</b><span>5 lamps</span></div>
    </div>
    <div class="card"><p class="big">Next lesson: Arranging electrons</p></div>''',
 'Missions for Lesson 2.4 (the missions page, missions-2-4.html): Light by the numbers ("Wavelength, frequency and photon energy", six cases: KUT 90.5 FM, the microwave oven, the TV remote, the sodium street lamp, the germicidal lamp, two hydrogen colors), Spectrum detectives (seven cases), Mystery lamps (five lamps). '
 'Next lesson: 2.5, Arranging electrons (the blueprint\'s lesson map). The bridge, from the reading: "In Lesson 2.5 you will see how electrons fill these energy levels."',
 [dict(note='Point to the three missions. Then the bridge: in Lesson 2.5 you will see how electrons fill these energy levels. Next lesson: arranging electrons.')]))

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
# plan section 10 item 3 (2.3's check 17): no plain space between a number and its unit on screen, in a cue or a feedback line; the
# notes and the frame scripts keep their spaces (the teacher's text)
UNITS = r'(?:m/s|MHz|GHz|J·s|nm|cm|Hz|min|J|m|s)'
def joinu(h):
    parts = re.split(r'(<script>Deck\.frames[\s\S]*?</script>|<aside class="notes">[\s\S]*?</aside>)', h)
    for i in range(0, len(parts), 2):
        parts[i] = re.sub(r'(\d|</sup>|&lt;/sup&gt;|</b>) (' + UNITS + r')(?![\w/·])', '\\1&nbsp;\\2', parts[i])
    return ''.join(parts)
html = joinu(html)
# slide 15's three two-line word chips zoom as one unit (each alone, in the side column, would fill under 60% at the zoom's 2.2 cap)
html = html.replace('id="s15-ch" data-label', 'id="s15-ch" data-zoom="line" data-label', 1)
assert 'id="s15-ch" data-zoom="line"' in html
assert '^' not in re.sub(r'<script>Deck\.frames[\s\S]*?</script>|<aside class="notes">[\s\S]*?</aside>', '', html), 'a raw power of ten is left in the slide text'
assert len(S) == 25
open(OUT, 'w', encoding='utf-8').write(html)
print('slides:', len(S))
