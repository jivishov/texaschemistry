# Generates slides.html: the 27 slides of Lesson 2.1, The development of atomic models (workshop/plan/2-1.md revision 2, section 5;
# brief 01 section B). Run by build.py 2 1. Helpers copied and adapted from parts/lessons/6-6/gen_slides.py (6.6's pattern; lessons never
# import each other; content21.py is this lesson's own file, shared with gen_scratch.py).
# Each animation is placed only in the rooms the scratch bench proved for its stage (gen_scratch.py ROOMS): the hook; the launch; a wide
# concept slide's picture over its two-line caption band d1, over no band (full: slide 7's ratio steps), beside the 691 px side column
# (side: slide 8's postulates card; slide 12's r6 check and its answer beside the lab and its vote beside Thomson's prediction; slide 18's
# r12 check and its answer beside the cloud at thousand), over a one-row check in its band (slides 7, 9 and 16) or over slide 16's rule
# card B with the orbit caption; slide 14's summary; slide 20's t-example column.
# A card, a rule card, a prediction with no picture or a check that stands alone covers the picture area, one at a time (6.6's known
# limitation: cards replace the picture on card frames). A stage that moves opens at rest on its own frame and plays on the next press:
# every play's frame follows a frame that shows its host at rest (plan section 4).
import json, os, re, sys, html as H
sys.dont_write_bytecode = True
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from content21 import nb_html, optli, checkrow, CK7, CK9, CK16, rulecard_b
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'slides.html')
def js(v): return json.dumps(v, ensure_ascii=False)
# minutes per frame (RULES 9, plan section 8: 0.25 per reveal, 0.5 per prediction, 1 per check, 1 per rule card, 0.5 per answer, timers at
# least their minutes); each slide sums to the plan's minutes (B11); budget.json holds the sums (period 1 46, period 2 45.75)
TIMES = {
 's01':[0.5], 's02':[0.5,0.25,0.5,0.25,0.25,0.5,0.25,0.25,0.25], 's03':[0.25,0.25,0.5,1.0], 's04':[0.5,0.75,0.75], 's05':[0.5,0.75,0.5,0.5,0.25],
 's06':[0.5,1.0,0.25,0.5,0.25,1.0,0.25,1.0,0.5], 's07':[0.25,0.5,0.25,0.25,1.0,0.5,0.5,1.0,0.5], 's08':[0.5,0.25,1.0,1.0,0.5,0.25,0.75,0.5],
 's09':[0.5,0.25,0.5,0.25,1.0,0.5], 's10':[0.5,0.25,0.25,0.5,0.25,0.5,0.25,1.0,0.5,1.0], 's11':[0.5,0.25,0.25,0.25,1.0,0.5,0.5],
 's12':[0.25,0.25,1.0,0.5,0.25,0.5,0.25,0.5,0.5], 's13':[0.25,0.5,0.25,1.0,1.0,0.5,0.5,0.25], 's14':[0.5,0.25,0.25,0.75],
 's15':[0.25,1.0,0.25,0.25,0.25,0.5,0.5,0.75], 's16':[0.25,0.5,0.25,0.25,1.0,1.0,0.5,0.25,1.0,0.5,0.25,0.25,0.25],
 's17':[0.25,0.5,0.25,0.5,0.25,1.0,1.0,0.5], 's18':[0.5,0.25,0.25,0.25,1.0,0.5,1.0,0.25,0.25], 's19':[0.25,0.5,0.25,1.0,0.5,1.0],
 's20':[0.5,0.25,0.25,0.5,0.5,0.5,2.25,0.75], 's21':[0.5,0.1,0.1,0.1,0.1,0.1], 's22':[0.2,0.5,1,1.5,0.025,0.025], 's23':[0.2,0.5,1,1.5,0.025,0.025],
 's24':[0.2,0.5,1,1.5,0.025,0.025], 's25':[0.5,0.25,0.25,0.5,0.25,3,0.25,0.25,0.25], 's26':[0.75,0.75], 's27':[0.5]}
def frames(sid, fr):
    assert len(TIMES[sid]) == len(fr), (sid, len(TIMES[sid]), len(fr))
    for f, t in zip(fr, TIMES[sid]): f['t'] = t
    # the runtime's cue names the next frame by its first shown block's data-label: containers (hosts, bands, covers, the side column)
    # go after the block the frame is about
    for f in fr:
        if isinstance(f.get('show'), list):
            f['show'] = sorted(f['show'], key=lambda i: bool(re.search(r'-(sim|row|ck|rb|side|cv\d?|cq|tw)$', i)))
    rows = ['{' + ','.join(f"{k}:{js(f[k])}" for k in ['show','hide','stage','cls','timer','focus','label','cue','t','note'] if k in f) + '}' for f in fr]
    return f"<script>Deck.frames('{sid}',[\n    " + ',\n    '.join(rows) + "\n  ]);</script>"
# a write-frame blank keeps its punctuation (6.1)
def gapkeep(h):
    return re.sub(r'<span class="gap"></span>([.,;:?!)])', r'<span class="gapk"><span class="gap"></span>\1</span>', h)
def slide(sid, cls, title, sec, ref, body, notes, fr):
    per = '1' if int(sid[1:]) <= 14 else '2'
    body = gapkeep(nb_html(body))
    return f'''<section class="slide {cls}" id="{sid}" data-period="{per}" data-title="{title}" data-sec="{sec}" data-ref="{ref}">
  <h2>{title}</h2>
  <div class="body">
{body}
  </div>
  <aside class="notes">{notes}</aside>
  {frames(sid, fr)}
</section>
'''
def check(p, q, opts, col, ans, right, fb, extra=''):
    # 6.6's check(): options in one row (col False) or stacked (col True); fb one feedback line per option, the right one its reason
    L = 'col' if col else 'row'
    return f'''      <div class="card check" id="{p}-check" data-label="check">
        <p class="tag">Check</p>
        <p class="q" id="{p}-q">{q}</p>{extra}
        <ol class="opts{' col1' if col else ''}" id="{p}-opts" data-lay="{L}">{optli(p, opts, right, fb)}</ol>
        <div class="af"><p class="ans" id="{p}-ans" data-label="answer">{ans}</p><p class="fb" aria-live="polite"></p></div>
      </div>'''
def use(i, label, cls='', vb='0 0 160 120'):
    return f'<svg class="{cls}" viewBox="{vb}" role="img" aria-label="{label}"><use href="#{i}"/></svg>'
def sim(sid, name, label, extra=''):
    return f'<div class="sim{extra}" id="{sid}" data-sim="{name}" aria-label="{label}"></div>'
def ans_note(right, reason, wrong):
    # the answer frame's note: the right option and its reason, then each wrong option with its feedback
    return f'{right} is right: {reason} ' + ' '.join(f'{l} ({o}): {f}' for l, o, f in wrong)
def band(bid, rows):
    # the two-line caption band under a wide slide's picture (d1, 124 px, css-21): one caption row per frame, 44 px (40 px where marked)
    cs = ''.join(f'\n      <p class="caprow{(" " + c) if c else ""}" id="{i}" data-label={js(lab)}>{t}</p>' for i, t, lab, c in rows)
    return f'    <div class="ptrow rows d1" id="{bid}" data-label="caption"><div class="stack">{cs}\n    </div></div>'
def caps(p, rows, start=0):
    return [(f'{p}-p{k+start}', r[0], r[1], r[2] if len(r) > 2 else '') for k, r in enumerate(rows)]
def cover(i, inner, lab, cls='pcover'):
    return f'    <div class="{cls}" id="{i}" data-label="{lab}">{inner}</div>'
def bigcard(i, text, lab, tag='Predict', cls='prompt reg'):
    t = f'<p class="tag">{tag}</p>' if tag else ''
    return f'<div class="card {cls}" id="{i}" data-label="{lab}">{t}<p class="big">{text}</p></div>'
def card(i, tag, lines, lab, cls=''):
    return f'<div class="card{(" " + cls) if cls else ""}" id="{i}" data-label="{lab}"><p class="tag">{tag}</p>' + ''.join(f'<p>{t}</p>' for t in lines) + '</div>'
def rulecard(i, lines, tag='Rule', cls=''):
    return f'<div class="card rule reg{(" " + cls) if cls else ""}" id="{i}" data-label="rule"><p class="tag">{tag}</p>' + ''.join(f'<p class="big">{t}</p>' for t in lines) + '</div>'
def es(t): return f'<span class="es">({t})</span>'
GAP = '<span class="gap"></span>'
def chips(xs): return '<p class="chips">' + ''.join(f'<span class="chip"><span>{c}</span></span>' for c in xs) + '</p>'
def bank(xs, i=None, label=True): return f'<p class="bank"{(" id=" + js(i)) if i else ""}>' + ('<b>Word bank:</b> ' if label else '') + ' '.join(f'<span>{b}</span>' for b in xs) + '</p>'
def rail(p, names=('Think','Talk','Write','Self-check','Compare')):
    return '<ol class="rail">' + ''.join(f'<li id="{p}-r{k+1}">{t}</li>' for k, t in enumerate(names)) + '</ol>'

# the word, legend and mission icons (lesson sprite, new). Colors as plan section 3: positive --cat with "+", negative and electrons --an
# with "−", mass --warm, counts --e, probes and alpha particles --accent, Dalton's atom the reading's gray; marks inside a fill in the
# fixed --on-ion ink (6.3's rule). The four clicker icons are 6.6's.
def dots():
    import math
    out = []
    for k in range(46):
        a = k * 2.399963; r = 6 + 44 * math.sqrt(k / 46)
        out.append(f'<circle cx="{80 + r * math.cos(a):.1f}" cy="{60 + r * .82 * math.sin(a):.1f}" r="{4.5 if k < 20 else 3.5}" class="f-an"/>')
    return ''.join(out)
SPRITE = '''<svg class="sprite" aria-hidden="true" style="position:absolute;width:0;height:0;overflow:hidden"><defs>
<radialGradient id="g-dal21" cx=".35" cy=".32" r=".75"><stop offset="0" stop-color="#d9dbe6"/><stop offset="1" stop-color="#7b8097"/></radialGradient>
<symbol id="ic-next" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M48 30v40l32-20Z" class="f-acc"/></symbol>
<symbol id="ic-back" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M72 30v40L40 50Z" class="f-acc"/></symbol>
<symbol id="ic-blank" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><rect x="34" y="30" width="52" height="34" rx="4" class="f-ink"/><path d="M52 74h16" class="k-ink" stroke-width="5" stroke-linecap="round"/></symbol>
<symbol id="ic-start" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M30 34v-8h10M90 34v-8H80M30 66v8h10M90 66v8H80" fill="none" class="k-acc" stroke-width="5" stroke-linecap="round"/><path d="M52 38v24l20-12Z" class="f-acc"/></symbol>
<symbol id="ic-model" viewBox="0 0 160 120"><rect x="20" y="12" width="120" height="96" rx="10" class="f-card2 k-ink" stroke-width="3"/><circle cx="80" cy="60" r="32" fill="none" class="k-ink" stroke-width="4"/><path d="M80 28v64M48 60h64" class="k-ink" stroke-width="2" stroke-dasharray="5 5"/></symbol>
<symbol id="ic-evid" viewBox="0 0 160 120"><circle cx="46" cy="74" r="8" class="f-ink"/><circle cx="68" cy="56" r="8" class="f-ink"/><circle cx="90" cy="70" r="8" class="f-ink"/><circle cx="68" cy="64" r="38" fill="none" class="k-acc" stroke-width="6"/><path d="M96 92l42 22" class="k-acc" stroke-width="12" stroke-linecap="round"/></symbol>
<symbol id="ic-law" viewBox="0 0 160 120">''' + ''.join(f'<circle cx="{x}" cy="40" r="13" class="f-ink"/><rect x="{x-15}" y="66" width="30" height="30" rx="5" fill="none" class="k-ink" stroke-width="4"/>' for x in (30, 80, 130)) + '''</symbol>
<symbol id="ic-theory" viewBox="0 0 160 120"><path d="M14 12h132v70H62l-28 26V82H14Z" class="f-card2 k-ink" stroke-width="3" stroke-linejoin="round"/><text x="80" y="60" text-anchor="middle" font-size="38" font-weight="700" class="f-acc">why?</text></symbol>
<symbol id="ic-atom" viewBox="0 0 160 120"><circle cx="80" cy="60" r="48" fill="url(#g-dal21)" class="k-ink" stroke-width="3"/></symbol>
<symbol id="ic-post" viewBox="0 0 160 120">''' + ''.join(f'<text x="22" y="{y+9}" font-size="28" font-weight="700" class="f-acc">{n}</text><path d="M48 {y}h96" class="k-ink" stroke-width="7" stroke-linecap="round"/>' for n, y in ((1, 28), (2, 60), (3, 92))) + '''</symbol>
<symbol id="ic-cathode" viewBox="0 0 160 120"><rect x="8" y="34" width="144" height="58" rx="29" fill="none" class="k-ink" stroke-width="3"/><path d="M30 48v30" class="k-an" stroke-width="9" stroke-linecap="round"/><path d="M40 63h96" class="k-acc" stroke-width="7" stroke-linecap="round"/><text x="30" y="26" text-anchor="middle" font-size="30" font-weight="700" class="f-an">−</text></symbol>
<symbol id="ic-ratio" viewBox="0 0 160 120"><text x="80" y="44" text-anchor="middle" font-size="36" font-weight="700" class="f-ink">charge</text><path d="M28 62h104" class="k-ink" stroke-width="6" stroke-linecap="round"/><rect x="50" y="72" width="60" height="44" rx="8" class="f-warm"/><text x="80" y="104" text-anchor="middle" font-size="34" font-weight="700" class="f-on">g</text></symbol>
<symbol id="ic-alpha" viewBox="0 0 160 120"><path d="M12 60h62" class="k-acc" stroke-width="6" stroke-linecap="round" stroke-dasharray="3 12"/><circle cx="110" cy="60" r="32" class="f-acc"/><path d="M110 44v32M94 60h32" class="k-on" stroke-width="6" stroke-linecap="round"/></symbol>
<symbol id="ic-electron" viewBox="0 0 160 120"><circle cx="80" cy="60" r="46" class="f-an"/><path d="M58 60h44" class="k-on" stroke-width="8" stroke-linecap="round"/></symbol>
<symbol id="ic-nucleus" viewBox="0 0 160 120"><circle cx="80" cy="60" r="50" fill="none" class="k-ink" stroke-width="3" stroke-dasharray="6 6"/><circle cx="80" cy="60" r="16" class="f-cat"/><path d="M80 51v18M71 60h18" class="k-on" stroke-width="4" stroke-linecap="round"/></symbol>
<symbol id="ic-photon" viewBox="0 0 160 120"><path d="M10 60c10-22 20-22 30 0s20 22 30 0 20-22 30 0 20 22 30 0" fill="none" class="k-ink" stroke-width="5" stroke-linecap="round"/><path d="M132 44l20 16-20 16" fill="none" class="k-ink" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="ic-mom" viewBox="0 0 160 120"><circle cx="48" cy="60" r="28" class="f-warm"/><path d="M86 60h56M126 44l16 16-16 16" fill="none" class="k-ink" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="ic-prob" viewBox="0 0 160 120">''' + dots() + '''</symbol>
<symbol id="ic-mcourt" viewBox="0 0 160 120"><path d="M80 14v90M48 104h64M28 30h104" class="k-ink" stroke-width="5" stroke-linecap="round"/><path d="M28 30 12 66h32ZM132 30l-16 36h32Z" fill="none" class="k-ink" stroke-width="4" stroke-linejoin="round"/><path d="M10 66a18 10 0 0 0 36 0M114 66a18 10 0 0 0 36 0" class="f-card2 k-ink" stroke-width="4"/></symbol>
<symbol id="ic-mbuild" viewBox="0 0 160 120"><circle cx="30" cy="60" r="22" fill="url(#g-dal21)" class="k-ink" stroke-width="2"/><circle cx="80" cy="60" r="22" class="f-pos k-ink" stroke-width="2"/><circle cx="74" cy="54" r="5" class="f-an"/><circle cx="88" cy="66" r="5" class="f-an"/><circle cx="130" cy="60" r="22" fill="none" class="k-ink" stroke-width="2" stroke-dasharray="4 4"/><circle cx="130" cy="60" r="6" class="f-cat"/></symbol>
<symbol id="ic-mwork" viewBox="0 0 160 120"><path d="M58 20h28l8 40H66Z" class="f-card2 k-ink" stroke-width="4" stroke-linejoin="round"/><path d="M80 60v24M44 106h80M64 106c0-14 8-22 16-22s16 8 16 22" fill="none" class="k-ink" stroke-width="5" stroke-linecap="round"/><circle cx="116" cy="40" r="14" class="f-acc"/></symbol>
</defs></svg>'''

S = []
DQ = 'How do scientists build a model of something they cannot see?'
# the narrative thread (plan section 7) and the not-to-scale lines
THREAD = 'A model must fit all the evidence.'
# ---------- 1 cover
S.append(slide('s01','t-cover','The development of atomic models','Lesson 2.1','Reading §2.1',f'''    <div class="card dq reg"><p class="tag">Driving question</p><p>{DQ}</p></div>
    <div class="r800">
      <div class="key">{use('ic-next','Next button',vb='0 0 120 100')}<b>Next</b><span>next step</span></div>
      <div class="key">{use('ic-back','Back button',vb='0 0 120 100')}<b>Back</b><span>one step back</span></div>
      <div class="key">{use('ic-blank','Blank button',vb='0 0 120 100')}<b>Blank</b><span>zoom part by part<br>twice fast: blank</span></div>
      <div class="key">{use('ic-start','Start button',vb='0 0 120 100')}<b>Start</b><span>full screen</span></div>
    </div>''',
 '<b>Driving question.</b> The reading\'s own question (11 words); the blueprint prints none. Slide 3 asks it; the exit ticket (slide 25) answers it. '
 '<b>Order of the unit.</b> 2.1 atomic models (this deck); 2.2 inside the atom: particles, isotopes, ions; 2.3 average atomic mass; 2.4 light and the quantized atom; 2.5 arranging electrons. '
 '<b>Periods.</b> Period 1 (slides 1 to 14): the sealed box, the mass laws, Dalton, Thomson and Rutherford (objectives 2.1.1 to 2.1.3, with 2.1.6\'s law and theory). Period 2 (slides 15 to 27): Bohr, Heisenberg, the order of the models, the evidence court and the routines (2.1.4 to 2.1.6). '
 '<b>Out of core, never shown.</b> Photon energies, E = hf and c = λf, level energies in eV (Lesson 2.4); protons, neutrons and electrons as counted particles, atomic number, mass number, isotopes and ions (Lesson 2.2; protons are named only as "named in 1920"); sublevels, orbital shapes and configurations (Lesson 2.5); the magnetic force law and the e/m arithmetic; h/4π (slide 17\'s notes only); alpha decay (Unit 11). '
 '<b>Simulations.</b> The cathode-ray tube (slides 9 and 10), the gold-foil lab (slide 12) and the hydrogen lamp and its lines (slide 16) are drawings labeled "Simulation only." A real cathode-ray tube and a hydrogen lamp run at high voltage, and alpha sources are radioactive: none is a class activity. The models are drawings; every drawn nucleus is far too large and says so. '
 '<b>Honors.</b> The reading\'s Honors box ("How light is an electron?") is in slide 10\'s notes only: never on screen, never assessed. '
 '<b>Sources</b> (the reading\'s own): OpenStax Chemistry 2e, 2.2 Evolution of Atomic Theory and 6.2 The Bohr Model; the AIP History Center on Thomson\'s 1897 experiments. '
 '<b>Clicker.</b> Logitech R800: Next = PageDown, Back = PageUp (while zoomed: exit the zoom), Start/stop = F5 then Escape, Blank = period. Blank zooms one part of the slide per press, animation first; '
 'the press after the last part exits; two fast presses on an unzoomed slide blank the screen. Mouse: click an option to mark it right or wrong; click the slide number or the section label for the slide list. '
 'Laptop: N notes, O overview, T theme, Ctrl+P run-sheet.',
 [dict(note='Two periods. Read the driving question aloud; students copy it. Show the four clicker buttons once, so a zoom or a blank screen is on purpose.')]))

# ---------- 2 hook: the sealed box (the gift card first; the box over its band; plan revision 2)
HL = [('A shape is sealed inside this box, and we cannot open it.','the box'),('Can probes from outside the box tell us the shape?','predict'),
      ('We send three probes into the box.<br>Each dot marks where a probe hit.','three probes'),('Three shapes fit all three probes.<br>Probes 1 and 3 rule out the triangle.','after three'),
      ('Where should the next two probes go?','predict'),('Probes 4 and 5 go in near the corners.<br>Which shapes still fit all five probes?','two more probes'),
      ('Only the circle fits all five probes.','after five'),('We never opened the box, yet the probes built a model.<br><b>A model must fit all the evidence.</b>','the model')]
S.append(slide('s02','t-hook','The sealed box','Hook','Reading §2.1.1 Try it',f'''    {sim('s02-sim','sealedBox','A sealed box with an aiming margin, and four candidate outlines beside it: circle, triangle, square and diamond. Three probes enter and stop at their hits; then chips show the circle, square and diamond fit and the triangle is ruled out by probes 1 and 3; then probes 4 and 5 enter near the corners, only the circle fits, and its outline appears inside the box.')}
    <div class="stack card band" id="s02-row" data-label="caption">
''' + '\n'.join(f'      <p class="line" id="s02-l{k}" data-label={js(l)}>{t}</p>' for k, (t, l) in enumerate(HL)) + f'''
    </div>
{cover('s02-cv', bigcard('s02-gift','You get a wrapped gift and may not peek. How could you tell what is inside?','a wrapped gift',tag='Think'), 'a wrapped gift')}''',
 'The reading\'s §2.1.1 Try it, made deterministic: the hidden shape is the reading\'s circle (center 0.5, 0.5, radius 0.3 of the side); a probe fits a shape when it stops within 0.035 of the side of that shape\'s edge. '
 'The reading\'s lines: "A model of the atom does not need to look like an atom. It needs to match the evidence." and "like finding the shape inside a sealed box by poking it". '
 'The alpha particles of slide 12 are probes of the atom: say that there, not here. The thread of the lesson ends the slide: a model must fit all the evidence.',
 [dict(show=['s02-cv','s02-gift'],note='The everyday frame: you get a wrapped gift and may not peek. How could you tell what is inside? Collect three ideas (shake it, weigh it, press on it). Do not judge.'),
  dict(hide='s02-cv',show=['s02-sim','s02-row','s02-l0'],stage='s02-sim:start',focus='s02-sim',note='A shape is sealed inside this box, and we cannot open it. Beside it, four candidates: circle, triangle, square, diamond.'),
  dict(hide='s02-l0',show='s02-l1',note='Prediction: can probes from outside the box tell us the shape? Hands up for yes, no, not sure. Count; do not judge.'),
  dict(hide='s02-l1',show='s02-l2',stage='s02-sim:p3',note='Three probes go in, one after another: from the left at the middle, from the top at the middle, from the left a little lower. Each dot marks where a probe hit. A press during the play lets it finish.'),
  dict(hide='s02-l2',show='s02-l3',stage='s02-sim:fit3',note='Three shapes still fit all three probes: circle, square and diamond. Probes 1 and 3 rule out the triangle. The reading\'s message: "Two models can both fit limited evidence. Probe where the shapes would differ."'),
  dict(hide='s02-l3',show='s02-l4',note='Prediction: where should the next two probes go? Students point on the screen. Listen for "where the shapes differ", near the corners.'),
  dict(hide='s02-l4',show='s02-l5',stage='s02-sim:p5',note='Probes 4 and 5 go in near the corners, where a circle, a square and a diamond differ. Ask: which shapes still fit all five probes?'),
  dict(hide='s02-l5',show='s02-l6',stage='s02-sim:fit5',note='Only the circle fits all five probes: probes 4 and 5 rule out the square and the diamond. The circle\'s outline appears in the box: our model of what is inside.'),
  dict(hide='s02-l6',show='s02-l7',note='We never opened the box, yet the probes built a model. Students copy the thread: a model must fit all the evidence. Today, scientists probe atoms the same way.')]))

# ---------- 3 launch: too small to see
S.append(slide('s03','t-launch','Too small to see','Launch','Reading §2.1 opener',f'''    {sim('s03-sim','atomRow','An illustration of a microscope image: rows of rounded gray bumps, each one atom; then the chip one million atoms in a row are about the width of one hair.')}
    <div class="card band" id="s03-band" data-label="caption"><div class="stack">
      <p class="line" id="s03-l0" data-label="the bumps">In this picture, each bump is one atom.</p>
      <p class="line" id="s03-l1" data-label="one hair">A million atoms in a row are about as wide as one hair.</p>
    </div></div>
    <div class="card dq reg" id="s03-dq" data-label="driving question"><p>{DQ}</p></div>
    <div class="qrow" id="s03-st" data-label="write 60 s"><div><ol class="frames"><li>To learn what is inside an atom, I would {GAP}.</li></ol>{bank(["probe it","shoot particles at it","send electricity through it","study its light"],label=False)}</div><div class="timer"></div></div>''',
 'The reading\'s opener: "Atoms are too small to see inside. Scientists still learned what is inside them. They learned it from experiments." and "A row of one million atoms would be roughly as wide as a human hair is thick." '
 'The image is the deck\'s own illustration of a scanning-tunneling-microscope image, not a photograph; its fuller caption ("a fuzzy cloud, not a hard ball with orbits") is held for slide 18. The starter\'s bank is the reading\'s §2.1.1 methods. Do not resolve the question here: slides 6 to 20 answer it.',
 [dict(show=['s03-sim','s03-band','s03-l0'],stage='s03-sim:bumps',focus='s03-sim',note='An illustration of a microscope image: in this picture, each bump is one atom. It is a drawing, not a photograph.'),
  dict(hide='s03-l0',show='s03-l1',stage='s03-sim:hair',note='A million atoms in a row are about as wide as one hair. Atoms are too small to see inside, yet scientists learned what is inside them, from experiments.'),
  dict(hide=['s03-sim','s03-band'],show='s03-dq',note='Read the driving question: how do scientists build a model of something they cannot see? Students copy it at the top of the notebook page.'),
  dict(show='s03-st',timer=60,note='Sixty seconds with the starter and the bank. Collect two answers; do not correct. Listen for "take a picture of it" (slide 17 returns to that idea).')]))

# ---------- 4 predict now (the reading's anticipation guide ag4, ag5, ag3 as A, B or C; plan call 6)
def pq(p, n, q, opts, lab):
    o = ''.join(f'<li class="opt"><b>{l}</b><span>{t}</span></li>' for l, t in zip('ABC', opts))
    return f'      <div class="card check" id="{p}" data-label="{lab}" data-mode="pick"><p class="tag">Question {n}</p><p class="q">{q}</p><ol class="opts col1" data-lay="col">{o}</ol></div>'
Q1, Q2, Q3 = "Where is most of an atom's mass?", "Could better instruments ever track an electron's exact path?", 'Is a model of the atom useless once it is replaced?'
QO1 = ['Spread evenly through it','In a tiny center','In its electrons']
QO2 = ['Yes, someday','Only for slow electrons','No, never']
QO3 = ['No, parts of it are still used','Yes, it was proved wrong','Only if it is very old']
S.append(slide('s04','t-routine pn','Predict now','Predict','Reading §2.1 Before you read',f'''    <div class="card prompt"><p>A = 1 finger, B = 2, C = 3.</p></div>
    <div class="pnq">
      <div class="stack top">
{pq('s04-q1',1,Q1,QO1,'question 1')}
{pq('s04-q2',2,Q2,QO2,'question 2')}
{pq('s04-q3',3,Q3,QO3,'question 3')}
      </div>
    </div>''',
 'No answers on this slide. Students keep their letters; slide 25 returns all three answers. The questions are the reading\'s anticipation guide statements ag4, ag5 and ag3 as A, B or C. '
 'ag1 (photographed orbits) is ag5\'s idea; ag2 (empty space) comes from the same experiment as ag4. "Electron" here is the students\' own prior word; the deck names it on slide 10.',
 [dict(show='s04-q1',note='Hands up: one finger A, two B, three C. Count and write the counts on the board. Do not react. A mouse click on an option only highlights it; there is no grading on this slide. Listen for "spread evenly" (Thomson\'s picture, slide 11).'),
  dict(hide='s04-q1',show='s04-q2',note='Count hands. Listen for "yes, someday" (the blueprint\'s misconception: "Uncertainty exists because our instruments are not good enough.").'),
  dict(hide='s04-q2',show='s04-q3',note='Count hands. Listen for "yes, it was proved wrong" (the blueprint\'s misconception: "Old models were wrong, so they are useless."). Keep the counts for slide 25.')]))

# ---------- 5 targets and words (three groups of word cards, each replacing the last; then the Unit 2 legend)
W1 = [('ic-model','model','modelo','a simple picture or set of rules that explains and predicts','a simple drawing of a ball on a card'),
      ('ic-evid','evidence','evidencia','observations or data that support or contradict an idea','three data dots under a magnifying glass'),
      ('ic-law','scientific law','ley científica','describes a pattern in nature: what happens, not why','the same pattern of a dot and a square three times'),
      ('ic-theory','scientific theory','teoría científica','a well-tested explanation of why patterns in nature happen','a speech bubble asking why')]
W2 = [('ic-atom','atom','átomo','the smallest particle of an element that keeps its identity in reactions','a solid gray ball'),
      ('ic-post','postulate','postulado','a basic statement that starts a theory','a numbered list of three lines'),
      ('ic-cathode','cathode ray','rayo catódico','a beam from the negative plate in a tube with almost no air','a glass tube with a beam from a negative plate')]
W3 = [('ic-ratio','charge-to-mass ratio','relación carga-masa',"a particle's charge divided by its mass",'the word charge over a mass in grams'),
      ('ic-alpha','alpha particle','partícula alfa','a fast, positively charged particle','a positive particle moving fast')]
def wcards(p, W, k0=1):
    return '\n'.join(f'        <div class="wcard" id="{p}-w{k0+k}" data-label={js(t)}>{use(i,"Icon: "+d)}<p class="t">{t} <span class="es">({e})</span></p><p class="m">{m}</p></div>' for k,(i,t,e,m,d) in enumerate(W))
ICAN1 = [('2.1.1',"Build Dalton's model and connect it to mass data."),('2.1.2',"Explain what cathode rays revealed and build Thomson's model."),
         ('2.1.3','Use gold-foil results to build a new model of the atom.')]
ICAN2 = [('2.1.4',"Explain hydrogen's light with Bohr's model."),('2.1.5',"Explain what the uncertainty principle says about an electron's path."),
         ('2.1.6','Explain why models change and what each model explained.')]
def ican(p, L):
    return f'      <div class="card" id="{p}-ican" data-label="targets"><p class="tag">I can</p><ul class="ican">\n' + '\n'.join(f'        <li><b>{a}</b><span>{b}</span></li>' for a, b in L) + '</ul></div>'
ARROW = '<svg class="larr" viewBox="0 0 64 30" aria-hidden="true"><path d="M4 15h46" class="k-acc" stroke-width="7" stroke-linecap="round"/><path d="M44 4l16 11-16 11Z" class="f-acc"/></svg>'
LEG = (f'<div class="legend" id="s05-leg" data-label="color code"><span><i class="i-cat">+</i>positive charge</span><span><i class="i-an">−</i>negative charge</span>'
       f'<span><i class="i-g">g</i>mass</span><span><i class="i-n">#</i>count or whole-number ratio</span><span>{ARROW}probe, beam or alpha particle</span>'
       f'<span><i class="i-atom">O</i>atom (CPK color = element)</span><p class="lcap lbl">Atom colors show the element, not the charge.</p></div>')
S.append(slide('s05','t-words','Targets and words','Targets','Reading §2.1 Vocabulary',f'''    <div class="stack">
{ican('s05', ICAN1)}
      <div class="words w4" id="s05-wa" data-label="words 1 to 4">
{wcards('s05', W1)}
      </div>
      <div class="words w3" id="s05-wb" data-label="words 5 to 7">
{wcards('s05', W2, 5)}
      </div>
      <div class="words w2" id="s05-wc" data-label="words 8 and 9">
{wcards('s05', W3, 8)}
      </div>
    </div>
    {LEG}''',
 'The period-1 targets are the reading\'s target lines; 2.1.2 and 2.1.3 are reworded so they answer no later prediction (plan call 6). The word meanings are the glossary\'s, cut to 14 words or fewer; the Spanish is the glossary\'s. '
 'The Unit 2 color code, set by this deck for the whole unit: positive charge red-orange with "+", negative charge and electrons blue with "−", mass amber (grams), counts and whole-number ratios violet (yellow in the dark theme), probes, beams and alpha particles teal, atoms in CPK colors with the symbol on every sphere. '
 'Its caption matters: red oxygen is not a positive charge. "Simulation only." badges are gray and dashed, never a quantity color. "Electron" and "nucleus" get their cards on slide 15, after their evidence (slides 10 and 13).',
 [dict(show='s05-ican',note='Read the three targets. Students copy 2.1.1 to 2.1.3. They rate themselves on slide 26.'),
  dict(hide='s05-ican',show='s05-wa',note='Choral reading: English term, then the Spanish cognate. Model: a simple picture or set of rules that explains and predicts. Evidence: observations or data that support or contradict an idea. A scientific law describes a pattern, what happens; a scientific theory explains why it happens.'),
  dict(hide='s05-wa',show='s05-wb',note='Atom: the smallest particle of an element that keeps its identity in reactions. Postulate: a basic statement that starts a theory (Dalton\'s, slide 8). Cathode ray: a beam from the negative plate in a tube with almost no air (slide 9).'),
  dict(hide='s05-wb',show='s05-wc',note='Charge-to-mass ratio: a particle\'s charge divided by its mass (slide 10). Alpha particle: a fast, positively charged particle (slide 12).'),
  dict(show='s05-leg',note='The color code for all of Unit 2: positive red-orange with +, negative blue with −, mass amber, counts violet, probes and beams teal, atoms in CPK colors. Read the caption: atom colors show the element, not the charge.')]))

# ---------- 6 weighing the evidence (wide; no animation: the mass table is the picture; the cards cover it; the check beside the table)
MT = [('Water, Lake Travis','25.0 g','2.80 g','11.2%'),('Water, made in a lab','9.00 g','1.01 g','11.2%'),('Water, melted ice','50.0 g','5.60 g','11.2%')]
PER = ('Hydrogen peroxide','17.0 g','1.01 g','5.9%')
def mrow(k, r, extra=''):
    return (f'<tr id="s06-r{k}"{extra}><td>{r[0]}</td><td class="gram">{r[1]}</td><td class="gram">{r[2]}</td>'
            f'<td class="pct"><span class="q">?</span><span class="v" data-b="s06-v{k}">{r[3]}</span></td></tr>')
S.append(slide('s06','t-concept wide','Weighing the evidence','Mass laws','Reading §2.1.2',f'''    <div class="mtw" id="s06-tw" data-label="the mass table">
      <table class="tbl mass" id="s06-tbl" data-label="the mass table"><thead><tr><th>Sample</th><th>Mass of sample</th><th>Mass of hydrogen</th><th>Hydrogen by mass</th></tr></thead><tbody>
        {mrow(1,MT[0])}
        {mrow(2,MT[1])}
        {mrow(3,MT[2])}
        <tr id="s06-r4" data-label="hydrogen peroxide"><td>{PER[0]}</td><td class="gram">{PER[1]}</td><td class="gram">{PER[2]}</td><td class="pct"><span class="v on1">{PER[3]}</span></td></tr>
      </tbody></table>
    </div>
{cover('s06-cv', bigcard('s06-pr','Around 1800, chemists weighed reactions very carefully. A reaction runs in a sealed flask. Will the total mass change?','predict'), 'predict')}
{cover('s06-cv2', rulecard('s06-law1',['Lavoisier weighed sealed flasks before and after reactions.','The mass after a reaction equals the mass before.'],tag='Conservation of mass '+es('ley de conservación de la masa')+', Lavoisier, 1780s'), 'rule')}
{cover('s06-cv3', rulecard('s06-law2',['A compound always has the same makeup by mass.'],tag='Definite proportions '+es('ley de las proporciones definidas')+', Proust, 1790s'), 'rule')}
{cover('s06-cv4', bigcard('s06-pr2','Will the percent of hydrogen differ from source to source?','predict'), 'predict')}
    <div class="sidecol col acc" id="s06-side">
{check('s06','Water is always 11.2% hydrogen, and peroxide is always 5.9%. What do these fixed percents show?',['Hydrogen peroxide is just impure water.','They are two compounds, each with fixed proportions.','Mass is not conserved when peroxide forms.'],True,
  'B. Each compound has a fixed makeup, so different proportions mean a different compound.','B',
  ['Every pure peroxide sample is 5.9% hydrogen, so it is a different compound.','Right. Each compound has a fixed makeup, so different proportions mean a different compound.','Conservation compares the mass before and after one reaction, not two compounds.'])}
    </div>''',
 'The reading\'s §2.1.2 and its mass table (U2.massTable): three water samples, "11.2% hydrogen by mass, from any source", and hydrogen peroxide at 5.9%. The table shows the percent column only (plan call 9; the reading\'s oxygen-per-gram column is not shown). '
 'Percent = mass of hydrogen ÷ mass of sample × 100%: 2.80 ÷ 25.0, 1.01 ÷ 9.00 and 5.60 ÷ 50.0 each give 11.2%; 1.01 ÷ 17.0 gives 5.9%. Lesson 5.4 returns to percent composition (11.19% at four figures). '
 'The check is the slide item s-cmp; it stands alone in the column beside the table, its numbers in the stem; the table steps back to its sample and percent columns. Misconception (the bank\'s s-cmp): hydrogen peroxide as impure water.',
 [dict(show=['s06-cv','s06-pr'],note='Around 1800, chemists weighed reactions very carefully. Prediction: a reaction runs in a sealed flask; will the total mass change? Hands up for more, less, the same. Collect; do not judge.'),
  dict(hide='s06-cv',show=['s06-cv2','s06-law1'],note='Students copy the law card. Lavoisier weighed sealed flasks before and after reactions, in the 1780s: the mass after a reaction equals the mass before. The law of conservation of mass. The prediction\'s answer: the same.'),
  dict(hide='s06-cv2',show='s06-tw',focus='s06-tw',note='The reading\'s mass table: three samples of water from three sources, the grams of each sample and of the hydrogen in it. Read one row aloud: Lake Travis water, 25.0 g, with 2.80 g of hydrogen.'),
  dict(hide='s06-tw',show=['s06-cv4','s06-pr2'],note='Prediction: will the percent of hydrogen differ from source to source? Hands up for differ, the same, not sure. Percent = mass of hydrogen ÷ mass of sample × 100%.'),
  dict(hide='s06-cv4',show=['s06-tw','s06-v1','s06-v2','s06-v3'],cls={'s06-tbl':'filled'},label='hydrogen by mass',note='The column fills: 11.2%, 11.2%, 11.2%. Every water sample is 11.2% hydrogen by mass, from any source. The prediction\'s answer: the same.'),
  dict(hide='s06-tw',show=['s06-cv3','s06-law2'],note='Students copy the law card: a compound always has the same makeup by mass. Proust, 1790s: the law of definite proportions. Ask the bank\'s r2 aloud: water from Lake Travis, from a lab and from melted ice is always 11.2% hydrogen by mass; which law does this show? Definite proportions. Not conservation of mass (that compares the total mass before and after a reaction), and not multiple proportions (that compares two different compounds of the same elements).'),
  dict(hide='s06-cv3',show=['s06-tw','s06-r4'],note='A new row: hydrogen peroxide, 17.0 g with 1.01 g of hydrogen: 5.9% hydrogen by mass. Same two elements, a different percent.'),
  dict(show=['s06-check','s06-side'],cls={'s06-tbl':'filled narrow'},note='Hands up for A, B or C. The check stands alone beside the table; the table steps back to its percents. Listen for "peroxide is impure water".'),
  dict(show='s06-ans',hide='s06-q',cls={'s06-b':'right','s06-check':'done'},note='The question steps back for the answer line (the 35-word budget). ' + ans_note('B','each compound has a fixed makeup, so different proportions mean a different compound.',[('A','impure water','every pure peroxide sample is 5.9% hydrogen, a fixed and repeatable value, so it is a different compound, not a contaminated one.'),('C','mass not conserved','conservation compares the mass before and after one reaction, not two compounds.')]))]))

# ---------- 7 carbon and oxygen (wide; the bars over d1, the ratio steps in the full room; the law card covers the picture; the you do
# in its band under s/given, four options in one row; no formula on this slide, call 7)
S.append(slide('s07','t-concept wide','Carbon and oxygen','Mass laws','Reading §2.1.2',f'''    {sim('s07-sim','daltonPair','Mass bars: compound 1 and compound 2, each with 1.00 g of carbon; compound 1 has 1.33 g of oxygen, compound 2 an empty oxygen bar marked with a question mark, then 2.66 g; then the steps fix 1.00 g of carbon and divide 2.66 by 1.33 to get 2.0, the ratio 2 : 1. Then nitrogen: 0.571 g and 1.14 g of oxygen per 1.00 g of nitrogen, 2 : 1. Then sulfur: 0.998 g and 1.497 g of oxygen per 1.00 g of sulfur.')}
{band('s07-row',caps('s07',[('Carbon forms two compounds with oxygen. Both start with 1.00 g of carbon.','I do'),('Compound 2 has more oxygen than compound 1. How much more do you think?','predict'),
  ('Compound 2 has 2.66 g of oxygen.','compound 2'),('Nitrogen also forms two compounds with oxygen. Per 1.00 g of nitrogen: 0.571 g and 1.14 g of oxygen.','we do')]))}
    <div class="ptrow ck" id="s07-ck" data-label="check">{checkrow('s07',CK7['q'],CK7['opts'],CK7['ans'],CK7['right'],CK7['fb'])}</div>
{cover('s07-cv', rulecard('s07-law',['Fix the mass of one element in two compounds.',"The other element's masses then form a small whole-number ratio."],tag='Multiple proportions '+es('ley de las proporciones múltiples')+', Dalton, 1803'), 'rule')}''',
 'The reading\'s §2.1.2 worked examples: Watch (carbon: 1.33 g and 2.66 g of oxygen per 1.00 g of carbon), Finish it (nitrogen: 0.571 g and 1.14 g) and On your own (sulfur: 0.998 g and 1.497 g). '
 'No formula appears on this slide (plan call 7): the reading\'s Finish it and On your own print N₂O and NO, SO₂ and SO₃, which would let a student read the ratio from the subscripts. The formulas and what they mean in atoms are said on slide 8, after Dalton\'s model. '
 'The reading\'s hint: "Divide the larger oxygen mass by the smaller one, then match the decimal to a whole-number ratio." 1.14 ÷ 0.571 is 1.996, shown as 2.0. The check is the reading\'s On your own; it stands in its band under the sulfur bars, four options in one row.',
 [dict(show=['s07-sim','s07-row','s07-p0'],stage='s07-sim:c/one',focus='s07-sim',note='I do, the reading\'s Watch. Carbon forms two compounds with oxygen; both start with 1.00 g of carbon. Compound 1 has 1.33 g of oxygen; compound 2\'s oxygen bar is empty.'),
  dict(hide='s07-p0',show='s07-p1',note='Prediction: compound 2 has more oxygen than compound 1. How much more do you think? Students write a number. Listen for "a little more" and for "twice".'),
  dict(hide='s07-p1',show='s07-p2',stage='s07-sim:c/two',note='The bar grows: compound 2 has 2.66 g of oxygen.'),
  dict(hide='s07-row',stage='s07-sim:c/ratio',label='the ratio',note='Fix: both are per 1.00 g of carbon. Divide the larger oxygen mass by the smaller: 2.66 ÷ 1.33 = 2.0. A whole-number ratio, 2 : 1. The prediction\'s answer: twice as much.'),
  dict(hide='s07-sim',show=['s07-cv','s07-law'],stage='s07-sim:n/given',note='Students copy the law card: fix the mass of one element in two compounds; the other element\'s masses then form a small whole-number ratio. Dalton, 1803: the law of multiple proportions.'),
  dict(hide=['s07-cv','s07-p2'],show=['s07-sim','s07-row','s07-p3'],note='We do, the reading\'s Finish it. Nitrogen also forms two compounds with oxygen: per 1.00 g of nitrogen, 0.571 g and 1.14 g of oxygen. Students say the next step before the press: divide the larger by the smaller.'),
  dict(hide='s07-row',stage='s07-sim:n/ratio',label='the ratio',note='1.14 ÷ 0.571 = 2.0 (1.996 before rounding), so the ratio is 2 : 1.'),
  dict(show=['s07-check','s07-ck'],stage='s07-sim:s/given',note='You do, the reading\'s On your own: sulfur, 0.998 g and 1.497 g of oxygen per 1.00 g of sulfur. Students divide in the notebook, then hands up for A, B, C or D. The reading\'s hint: divide the larger oxygen mass by the smaller one, then match the decimal to a whole-number ratio.'),
  dict(show='s07-ans',cls={'s07-c':'right','s07-check':'done'},note=ans_note('C','1.497 ÷ 0.998 = 1.50, which is the ratio 3 : 2.',[('A','1 : 1','a 1 : 1 ratio would mean equal masses, and these differ.'),('B','2 : 1','a 2 : 1 ratio needs a quotient of 2.0, not 1.50.'),('D','4 : 3','a 4 : 3 ratio is 1.33, but this quotient is 1.50.')]))]))

# ---------- 8 Dalton's answer (wide; the prediction and the card cover the picture; the model beside its postulates card; the check alone;
# Dalton's figure over d1; the theory card and the limit card cover it)
POST = ['1. Matter is made of tiny atoms that cannot be split.','2. Atoms of one element are identical in mass.','3. Atoms combine in small whole-number ratios.',
        '4. A reaction rearranges atoms but never creates or destroys them.']
S.append(slide('s08','t-concept wide',"Dalton's answer",'Dalton','Reading §2.1.1, §2.1.2',f'''    {sim('s08-sim','atomModels',"Dalton's atom, a solid gray ball with no parts; then Dalton's figure: carbon monoxide as one carbon sphere and one oxygen sphere, 1 C : 1 O, and carbon dioxide as one carbon and two oxygen spheres, 1 C : 2 O.")}
{band('s08-row',caps('s08',[('One more oxygen atom per carbon atom: same carbon, twice the oxygen.','his figure')]))}
    <div class="sidecol col acc" id="s08-side"><div class="card rule reg post" id="s08-post" data-label="the postulates"><p class="tag">Dalton, 1808</p>{''.join(f'<p>{t}</p>' for t in POST)}</div></div>
{cover('s08-cv', bigcard('s08-pr','What could make the ratios whole numbers every time?','predict'), 'predict')}
{cover('s08-cv2', card('s08-c1','Countable pieces',['Whole numbers suggest countable pieces, which Dalton called atoms.'],'an idea'), 'card')}
{cover('s08-cq', check('s08','Which postulate best explains conservation of mass?',['Atoms are rearranged, never created or destroyed.','Atoms of one element are identical.','Atoms combine in whole-number ratios.'],True,
  'A. Every atom is still there after the reaction, so the total mass cannot change.','A',
  ['Right. Every atom is still there after the reaction, so the total mass cannot change.','That postulate explains fixed proportions, not why the total mass is conserved.','That postulate explains definite and multiple proportions, not conserved mass.']), 'check', 'pcover pchk')}
{cover('s08-cv3', card('s08-c2','Laws and theories',['The mass laws describe what happens, and Dalton\'s theory explains why.','A theory never turns into a law, because they have different jobs.'],'laws and theories','reg'), 'card')}
{cover('s08-cv4', card('s08-c3','A new test',["Dalton's model fit the mass data.",'Would it also fit a new kind of experiment?'],'a new test'), 'card')}''',
 'The reading\'s postulates in full: "1. Matter is made of extremely small particles called atoms, which cannot be divided. 2. Atoms of one element are identical in mass and properties. 3. Atoms combine in small whole-number ratios to form compounds. 4. A chemical reaction rearranges atoms; atoms are never created, destroyed or changed into atoms of another element." '
 'Which postulate explains which law (the reading\'s chips): 2 → definite proportions; 3 → definite and multiple proportions; 4 → conservation of mass. '
 'The formulas of slide 7 in atoms: N₂O and NO (the we do): per nitrogen atom, NO has twice the oxygen; SO₂ and SO₃ (the you do): 3 oxygen atoms for every 2, per sulfur atom. '
 'The reading\'s limits of Dalton\'s model ("Atoms have smaller parts inside. Also, atoms of one element can have different masses. Postulate 4 is still true for chemical reactions.") are said on slide 10, after the evidence. '
 'Misconception 7 (the blueprint): "A theory becomes a law when it is proven." Correction: laws describe patterns (conservation of mass); theories explain them (atomic theory); neither turns into the other.',
 [dict(show=['s08-cv','s08-pr'],stage='s08-sim:dalton',note='Prediction: what could make the ratios whole numbers every time? Students write one line. Collect three answers; do not judge.'),
  dict(hide='s08-cv',show=['s08-cv2','s08-c1'],note='Whole numbers suggest countable pieces, which Dalton called atoms. A half of an atom never joins a compound.'),
  dict(hide='s08-cv2',show=['s08-sim','s08-side','s08-post'],focus='s08-post',note='Dalton\'s atom, 1808: a solid ball with no parts. Students copy the four postulates. Postulate 2 adds "and properties"; postulate 4 adds "or changed into atoms of another element" (the reading\'s full lines).'),
  dict(hide=['s08-sim','s08-side'],show=['s08-cq','s08-check'],note='Hands up for A, B or C. The check stands alone; the postulates are its options.'),
  dict(show='s08-ans',hide='s08-q',stage='s08-sim:co',cls={'s08-a':'right','s08-check':'done'},note='The question steps back for the answer line (the 35-word budget). ' + ans_note('A','every atom is still there after the reaction, so the total mass cannot change.',[('B','identical atoms','that postulate explains fixed proportions, not why the total mass is conserved.'),('C','whole-number ratios','that postulate explains definite and multiple proportions, not conserved mass.')])),
  dict(hide='s08-cq',show=['s08-sim','s08-row','s08-p0'],focus='s08-sim',note='Dalton\'s figure: carbon monoxide, one carbon and one oxygen, 1 C : 1 O; carbon dioxide, one carbon and two oxygen, 1 C : 2 O. One more oxygen atom per carbon atom: same carbon, twice the oxygen. That is slide 7\'s 2 : 1. Slide 7\'s formulas in atoms: per nitrogen atom, NO has twice the oxygen of N₂O; per sulfur atom, SO₃ has 3 oxygen atoms for every 2 in SO₂.'),
  dict(hide=['s08-sim','s08-row'],show=['s08-cv3','s08-c2'],note='The mass laws describe what happens; Dalton\'s theory explains why. A theory never turns into a law: they have different jobs. Ask the bank\'s r1 aloud: "In a chemical reaction, the total mass stays the same." What kind of statement is this? A scientific law: it describes a pattern. Not a theory (a theory explains why; atomic theory explains this law), and not a hypothesis (it has been confirmed in countless experiments). Listen for "a theory becomes a law when it is proven" (misconception 7).'),
  dict(hide='s08-cv3',show=['s08-cv4','s08-c3'],note='Dalton\'s model fit the mass data. Would it also fit a new kind of experiment? Leave the question open: slide 9 runs one.')]))

# ---------- 9 a beam in a tube (wide; the tube over d1; the check in its band under the plates, one row)
S.append(slide('s09','t-concept wide','A beam in a tube','Thomson','Reading §2.1.3',f'''    {sim('s09-sim','cathodeTube','A glass tube with almost no air: the cathode, negative, at the left, the positive anode and a screen at the far end; the badge Simulation only. A beam travels from the cathode and the screen glows; then charged plates go above and below the beam, the top plate positive, and the beam bends toward the top plate.')}
{band('s09-row',caps('s09',[('Two metal plates sit in a glass tube with almost no air.','the tube'),('High voltage makes a beam flow from the negative plate, the cathode. No one knew what the beam was.','the beam'),
  ('Charged plates go beside the beam, with the top plate +. Which way will the beam bend?','predict'),('The beam bends toward the + plate.','the bend')]))}
    <div class="ptrow ck" id="s09-ck" data-label="check">{checkrow('s09',CK9['q'],CK9['opts'],CK9['ans'],CK9['right'],CK9['fb'])}</div>''',
 'The reading\'s §2.1.3: "In the late 1800s, scientists studied glass tubes with almost all the air pumped out (a near vacuum). A metal plate sat at each end. When a high voltage was applied, a glowing beam flowed from the negative plate, the cathode." '
 'A real tube runs at high voltage and is shown only as a simulation ("Simulation only." on every frame of the tube). The bank\'s r4 is this check\'s twin and is not asked. '
 'Misconception (the bank\'s s-neg): like charges attract. The check stands in its band under the plates, its subject in the stem, three options in one row; the tube\'s badge was shown earlier on the slide, so the check carries none.',
 [dict(show=['s09-sim','s09-row','s09-p0'],stage='s09-sim:off',focus='s09-sim',note='Two metal plates sit in a glass tube with almost no air. The badge: simulation only. A real tube runs at high voltage; it is never a class activity.'),
  dict(hide='s09-p0',show='s09-p1',stage='s09-sim:on',note='High voltage makes a beam flow from the negative plate, the cathode; the far screen glows where it strikes. No one knew what the beam was: a wave, or particles?'),
  dict(hide='s09-p1',show='s09-p2',note='Prediction: charged plates go beside the beam, with the top plate +. Which way will the beam bend? Hands up: up, down, not at all.'),
  dict(hide='s09-p2',show='s09-p3',stage='s09-sim:plates',note='The beam bends toward the + plate. The prediction\'s answer: up, toward +.'),
  dict(hide='s09-row',show=['s09-check','s09-ck'],note='Hands up for A, B or C. The check stands in its band under the plates. Listen for "positive, it goes to the positive plate".'),
  dict(show='s09-ans',cls={'s09-c':'right','s09-check':'done'},note=ans_note('C','opposite charges attract, so the beam is negative.',[('A','positive','like charges repel, so a positive beam would bend away from the + plate.'),('B','no charge','a neutral beam would not bend near charged plates.')]))]))

# ---------- 10 Thomson's measurements (wide; the tube over d1; the cards cover it; the check alone)
S.append(slide('s10','t-concept wide',"Thomson's measurements",'Thomson','Reading §2.1.3',f'''    {sim('s10-sim','cathodeTube','The tube with the charged plates, the beam bent toward the positive top plate; then a magnet bends the beam back and it runs straight, balanced; then the cathode metal steps through aluminum, copper, iron and platinum and the gas through air, hydrogen and carbon dioxide, with the same bend every time.')}
{band('s10-row',caps('s10',[('A magnet bends the beam the other way. Can it undo the bend from the plates?','predict'),('The magnet bends the beam back, and the beam runs straight.','the magnet'),
  ('If we change the metal or the gas, will the bend change?','predict'),('Four metals and three gases give the same bend every time.','other materials')]))}
{cover('s10-cv', card('s10-c1','Charge and mass',['The bends gave Thomson the charge divided by the mass (charge-to-mass ratio).'],'charge-to-mass ratio'), 'card')}
{cover('s10-cv2', bigcard('s10-pr',"Its ratio is over 1,000 times a charged hydrogen atom's. Assume the charges are about the same. Does the particle have more mass, or less?",'predict'), 'predict')}
{cover('s10-cv3', card('s10-c2','Far less mass',['It has far less mass than any atom.'],'the mass'), 'card')}
{cover('s10-cq', check('s10','Every metal and gas gives the same bend. What does that show about the particles?',['They are part of all atoms.','They come from the glass tube.','They are found only in metals.'],True,
  'A. A particle that comes from every material must be part of all atoms.','A',
  ['Right. A particle that comes from every material must be part of all atoms.','The beam starts at the cathode and never changes with the materials.','Changing the gas gave the same particles, so they are not just in metals.']), 'check', 'pcover pchk')}
{cover('s10-cv4', rulecard('s10-key',['Today we call each particle an electron '+es('electrón')+'.','Electrons are negative, very light and found in all atoms.','So atoms do have smaller parts inside them.'],tag='Key idea'), 'rule')}''',
 'The reading\'s §2.1.3: Thomson, 1897, balanced the bend from the charged plates with a magnet and found the charge-to-mass ratio; it was the same for every cathode metal and every gas he tried, and more than 1,000 times that of a hydrogen ion. '
 'A charged hydrogen atom is a hydrogen ion. The values, here only: 1.76 × 10¹¹ C/kg for the electron, 9.58 × 10⁷ C/kg for a hydrogen ion, about 1,836 times smaller (Thomson\'s 1897 estimate: more than 1,000). The magnetic force law and the e/m arithmetic stay out of core. '
 'The reading\'s limits of Dalton\'s model, said at the key-idea card, after the evidence: "Atoms have smaller parts inside. Also, atoms of one element can have different masses (Lesson 2.2). Postulate 4 is still true for chemical reactions." '
 '<b>Honors, notes only, never assessed</b> (the reading\'s box "How light is an electron?"): "In 1909 Robert Millikan measured the electron\'s charge: e = 1.60 × 10⁻¹⁹ C. Combine it with the charge-to-mass ratio, e/m = 1.76 × 10¹¹ C/kg: m = e ÷ (e/m) ≈ 9.1 × 10⁻³¹ kg. A hydrogen atom has a mass of 1.67 × 10⁻²⁷ kg, so an electron has about 1/1,800 the mass of the lightest atom." '
 'The check is the slide item s-all; it stands alone, its subject in the stem. The tube\'s badge was shown earlier on the slide, so the check carries none.',
 [dict(show=['s10-sim','s10-row','s10-p0'],stage='s10-sim:plates',focus='s10-sim',note='The tube from slide 9, the beam bent toward the + plate. Prediction: a magnet bends the beam the other way. Can it undo the bend from the plates? Hands up for yes, no, not sure.'),
  dict(hide='s10-p0',show='s10-p1',stage='s10-sim:balance',note='The magnet bends the beam back, and the beam runs straight: the two bends cancel. The prediction\'s answer: yes.'),
  dict(hide=['s10-sim','s10-row'],show=['s10-cv','s10-c1'],note='The two bends gave Thomson the charge divided by the mass: the charge-to-mass ratio (slide 5\'s word). The magnetic force law is not needed here.'),
  dict(hide='s10-cv',show=['s10-cv2','s10-pr'],note='Prediction (the bank\'s r5b condition): its ratio is over 1,000 times a charged hydrogen atom\'s, that is, a hydrogen ion\'s. Assume the charges are about the same. Does the particle have more mass, or less? Hands up.'),
  dict(hide='s10-cv2',show=['s10-cv3','s10-c2'],stage='s10-sim:plates',note='It has far less mass than any atom: a charge of the same size divided by a much smaller mass gives a much larger ratio. The bank\'s r5b wrong ideas: far more mass (a larger mass makes the ratio smaller) and 1,000 times more charge (the charges are about the same size, so the difference comes from the mass). The values: 1.76 × 10¹¹ C/kg against 9.58 × 10⁷ C/kg, about 1,836 times.'),
  dict(hide=['s10-cv3','s10-p1'],show=['s10-sim','s10-row','s10-p2'],note='Prediction: if we change the metal or the gas, will the bend change? Hands up for yes, no, not sure.'),
  dict(hide='s10-p2',show='s10-p3',stage='s10-sim:swap',note='The magnet is off. Aluminum, copper, iron, platinum; air, hydrogen, carbon dioxide: the same bend every time, so the same ratio.'),
  dict(hide=['s10-sim','s10-row'],show=['s10-cq','s10-check'],note='Hands up for A, B or C. The check stands alone, its subject in the stem. Listen for "only in metals".'),
  dict(show='s10-ans',hide='s10-q',cls={'s10-a':'right','s10-check':'done'},note='The question steps back for the answer line (the 35-word budget). ' + ans_note('A','a particle that comes from every material must be part of all atoms.',[('B','the glass tube','the beam starts at the cathode, and it never changes with the materials; the particles come from atoms in general.'),('C','only metals','changing the gas gave the same particles, so they are not just in metals.')])),
  dict(hide='s10-cq',show=['s10-cv4','s10-key'],note='Students copy the key idea: today we call each particle an electron (electrón). Electrons are negative, very light and found in all atoms. So atoms do have smaller parts inside them. Dalton\'s limits, after the evidence: atoms have smaller parts inside; atoms of one element can have different masses (Lesson 2.2); postulate 4 is still true for chemical reactions.')]))

# ---------- 11 Thomson's model (wide; the cards cover the picture; the model over d1; the check alone)
S.append(slide('s11','t-concept wide',"Thomson's model",'Thomson','Reading §2.1.3',f'''    {sim('s11-sim','atomModels',"Thomson's model: a large pale sphere of positive charge with plus marks spread through it; then electrons, blue discs with minus signs, sit inside it; the label Thomson, 1904.")}
{band('s11-row',caps('s11',[('Thomson spread the positive charge through a ball.','the ball'),('Electrons sit inside it, like raisins in a pudding.','the electrons')]))}
{cover('s11-cv', bigcard('s11-pr','A whole atom has no overall charge. Electrons are negative, so what else must every atom hold?','predict'), 'predict')}
{cover('s11-cv2', card('s11-c1','Positive charge',['It must hold the same amount of positive charge.'],'the charge'), 'card')}
{cover('s11-cq', check('s11',"Thomson's electrons have very little mass. Where is most of his atom's mass?",['Mostly at the edge of the ball','Spread through the whole ball','Packed in a tiny center'],True,
  'B. His electrons have little mass, so the mass is spread through the ball.','B',
  ["Nothing in Thomson's model puts the mass at the edge.","Right. His electrons have little mass, so the mass is spread through the ball.","Thomson's atom has no tiny center, so nothing is packed anywhere."]), 'check', 'pcover pchk')}
{cover('s11-cv3', card('s11-c2','Two features',["Thomson's model has two features to test.",'Its positive charge is spread out, and so is its mass.'],'two features'), 'card')}''',
 'The reading\'s §2.1.3 and its model builder: Thomson, 1904, pictured a sphere of positive charge with the electrons inside it ("plum pudding"). The check is the model builder\'s mass row for Thomson (U2.TARGETS: "Spread through the atom"), with a third option that excludes the other two (plan call 5). '
 'Misconception 2 (the blueprint): "Thomson\'s model had protons scattered in it." Correction: "Thomson pictured a spread-out sphere of positive charge, not particles. Protons were identified later." The reading: "The next experiment tested these two ideas."',
 [dict(show=['s11-cv','s11-pr'],stage='s11-sim:thomson/sphere',note='Prediction: a whole atom has no overall charge. Electrons are negative, so what else must every atom hold? Students write one line.'),
  dict(hide='s11-cv',show=['s11-cv2','s11-c1'],note='It must hold the same amount of positive charge, so the charges cancel. The prediction\'s answer.'),
  dict(hide='s11-cv2',show=['s11-sim','s11-row','s11-p0'],focus='s11-sim',note='Thomson, 1904, spread the positive charge through a ball: the plus marks show charge, not particles. Listen for "protons" (misconception 2): protons were identified later.'),
  dict(hide='s11-p0',show='s11-p1',stage='s11-sim:thomson/full',note='Electrons sit inside it, like raisins in a pudding (the "plum pudding" model).'),
  dict(hide=['s11-sim','s11-row'],show=['s11-cq','s11-check'],note='Hands up for A, B or C. The check stands alone, its subject in the stem.'),
  dict(show='s11-ans',hide='s11-q',cls={'s11-b':'right','s11-check':'done'},note='The question steps back for the answer line (the 35-word budget). ' + ans_note('B','his electrons have little mass, so the mass is spread through the ball.',[('A','the edge','nothing in Thomson\'s model puts the mass at the edge.'),('C','a tiny center','Thomson\'s atom has no tiny center, so nothing is packed anywhere.')])),
  dict(hide='s11-cq',show=['s11-cv3','s11-c2'],note='Thomson\'s model has two features to test: its positive charge is spread out, and so is its mass. The reading: the next experiment tested these two ideas.')]))

# ---------- 12 gold foil (wide; the lab over d1; the card covers it; the check and its answer beside the lab at rest (fix 01a); the vote
# beside Thomson's prediction; the result card covers the picture)
S.append(slide('s12','t-concept wide','Gold foil','Rutherford','Reading §2.1.4',f'''    {sim('s12-sim','goldFoil',"The gold-foil lab: an alpha source at the left, a thin gold foil at the center, a ring detector screen with 0 and 180 degrees, four counters (fired, nearly straight, turned 10 to 90 degrees, bounced back) and the badge Simulation only. Thomson's prediction: 20,000 fired, 20,000 nearly straight. Then the real experiment: after 100, 99 straight and 1 turned; after 20,000, 19,869 straight, 130 turned and 1 bounced back.")}
{band('s12-row',caps('s12',[("From 1909, Rutherford's team fired alpha particles at very thin gold foil.",'the lab'),("Thomson's prediction: all 20,000 go nearly straight.","Thomson's prediction"),
  ('After 100 alpha particles, most go straight through.','100 fired'),('20,000 fired: 19,869 straight, 130 turned, 1 bounced back.','20,000 fired')]))}
    <div class="sidecol col acc" id="s12-side">
{check('s12',"Thomson's model spreads the positive charge thinly. What does this model predict here?",['Almost all pass through, bent by a degree or less.','Many bounce straight back.','All are absorbed by the foil.'],True,
  'A. Spread-out charge is too weak to turn a fast, heavy particle around.','A',
  ['Right. Spread-out charge is too weak to turn a fast, heavy particle around.','Bouncing back needs a strong push from a packed charge, and Thomson has none.','Nothing in the model is dense enough to stop them.'])}
      <div class="card check" id="s12-vote" data-label="vote" data-mode="pick"><p class="tag">Vote</p><p class="q">Now the team runs the real experiment. What do you predict will happen?</p><ol class="opts col1" data-lay="col"><li class="opt"><b>A</b><span>Most pass through, but a few bounce back</span></li><li class="opt"><b>B</b><span>All pass through. None bounce back</span></li><li class="opt"><b>C</b><span>Most bounce back</span></li></ol></div>
    </div>
{cover('s12-cv', card('s12-c1','Alpha particles',['Alpha particles are fast, heavy and positive.'],'alpha particles'), 'card')}
{cover('s12-cv2', card('s12-c2','The result',['About 1 in 20,000 bounced back from the foil.'],'the result'), 'card')}''',
 'The reading\'s §2.1.4: from 1909, Hans Geiger and Ernest Marsden worked in Rutherford\'s lab in Manchester. Their first result, in 1909 with platinum foil, was about 1 in 8,000 turned back; Rutherford\'s 1911 paper gives about 1 in 20,000 for gold. The foil was "less than a thousandth of a millimeter thick". '
 'The alpha particles are probes, like the probes of the sealed box on slide 2. "Alpha particle" means "a fast, positive particle" here (a helium nucleus may be said; Unit 11). The 7,300 waits for slide 13\'s answer. '
 'The lab is a simulation ("Simulation only."): alpha sources are radioactive. The counts follow Rutherford\'s 1911 result, about 1 in 20,000 turned through 90° or more (the canvas\'s simulation caption on the real runs). '
 'Rutherford, in full: "It was quite the most incredible event that has ever happened to me in my life. It was almost as incredible as if you fired a 15-inch shell at a piece of tissue paper and it came back and hit you." '
 'The check is the bank\'s r6; it and its answer frame stand beside the lab at rest, so "here" points at the lab. The vote is the slide item s-gold: a highlight only, not graded; its feedback lines are in the notes of its frame.',
 [dict(show=['s12-sim','s12-row','s12-p0'],stage='s12-sim:lab',focus='s12-sim',note='From 1909, Rutherford\'s team, Hans Geiger and Ernest Marsden in Manchester, fired alpha particles at very thin gold foil, less than a thousandth of a millimeter thick. The ring is a detector screen; each hit makes a flash. The counters are at 0. The badge: simulation only; alpha sources are radioactive.'),
  dict(hide=['s12-sim','s12-row'],show=['s12-cv','s12-c1'],note='Alpha particles are fast, heavy and positive. Think of them as probes, like the probes of the sealed box on slide 2.'),
  dict(hide='s12-cv',show=['s12-check','s12-sim','s12-side'],note='Hands up for A, B or C. The check stands beside the lab, at rest: what does Thomson\'s spread-out model predict here, in this lab?'),
  dict(show='s12-ans',hide='s12-q',cls={'s12-a':'right','s12-check':'done'},note='The question steps back for the answer line (the 35-word budget); the lab stays beside the check, at rest. ' + ans_note('A','spread-out charge is too weak to turn a fast, heavy particle around.',[('B','many bounce back','bouncing back needs a strong push from a packed charge, and Thomson\'s model has none.'),('C','all absorbed','nothing in the model is dense enough to stop them; they should pass through.')])),
  dict(hide=['s12-side','s12-check','s12-p0'],show=['s12-row','s12-p1'],stage='s12-sim:thomson',note='Thomson\'s prediction, played out: all 20,000 go nearly straight, bent by a degree or less.'),
  dict(hide='s12-row',show=['s12-vote','s12-side'],note='Vote, not graded: now the team runs the real experiment. What do you predict will happen? Hands up for A, B or C; a click only highlights. Feedback (the slide item s-gold): A, most pass through but a few bounce back: about 1 in 20,000 bounced back from gold foil, and that requires a tiny, dense, positive center. B, all pass through: that is what Thomson\'s model predicts, and it is why the result astonished physicists. C, most bounce back: most passed straight through, which shows the atom is mostly empty space.'),
  dict(hide=['s12-side','s12-p1'],show=['s12-row','s12-p2'],stage='s12-sim:real100',note='After 100 alpha particles, most go straight through: 99 nearly straight, 1 turned. The simulation caption: the counts follow Rutherford\'s 1911 result.'),
  dict(hide='s12-p2',show='s12-p3',stage='s12-sim:real20k',note='20,000 fired: 19,869 straight, 130 turned, 1 bounced back. Rutherford, in full: "It was almost as incredible as if you fired a 15-inch shell at a piece of tissue paper and it came back and hit you." The vote\'s answer: A.'),
  dict(hide=['s12-sim','s12-row'],show=['s12-cv2','s12-c2'],note='About 1 in 20,000 bounced back from the foil (gold, Rutherford 1911). Geiger and Marsden\'s first result, in 1909 with platinum foil, was about 1 in 8,000. Ask: what could turn a fast, heavy particle back? Slide 13 answers.')]))

# ---------- 13 inside the gold atoms (wide; the atoms over d1; the rule card covers the picture; the check alone; the cards cover it)
S.append(slide('s13','t-concept wide','Inside the gold atoms','Rutherford','Reading §2.1.4',f'''    {sim('s13-sim','goldFoil',"A row of gold atoms with alpha particles, teal discs with plus signs, entering from the left. Through Thomson's atoms, pale spheres with spread-out charge, every path goes nearly straight. Through Rutherford's atoms, each with a tiny positive center drawn far too large, most paths go straight, a near miss is turned and a near hit is turned back; the caption Not to scale.")}
{band('s13-row',caps('s13',[("Through Thomson's atoms, every alpha particle goes nearly straight.","Thomson's atoms"),('What must be inside an atom to turn one back?','predict'),
  ('A tiny, tightly packed (dense), positive center turns back a near hit.',"Rutherford's atoms")]))}
{cover('s13-cv', rulecard('s13-rule',['The atom is mostly empty space.','Almost all its mass and positive charge sit in a tiny center.','This center is the nucleus '+es('núcleo')+'.','Electrons move in the empty space around it.'],tag='The nuclear model, 1911'), 'rule')}
{cover('s13-cq', check('s13',"A few alpha particles bounced back. Why can't electrons be the cause?",['Electrons are positive and repel them.','Gold atoms have no electrons at all.','An electron is too light to turn one back.'],True,
  'C. An electron has about 1/7,300 the mass of an alpha particle.','C',
  ['Electrons are negative, so they would attract alpha particles.','All atoms have electrons, but they are far too light.','Right. An electron has about 1/7,300 the mass of an alpha particle.']), 'check', 'pcover pchk')}
{cover('s13-cv2', card('s13-c1','Scale',['If an atom were a football stadium, its nucleus would be a marble.','That marble would hold more than 99.9% of the mass.'],'scale'), 'card')}
{cover('s13-cv3', card('s13-c2','Two puzzles',['Older physics said electrons should fall into the nucleus.','Yet real atoms do not collapse.','The model also could not explain the light atoms give off.'],'two puzzles'), 'card')}''',
 'The reading\'s §2.1.4 "Zoom into atoms" and its nuclear model (1911): "The atom is mostly empty space. Almost all of its mass and all of its positive charge sit in a tiny, dense center, the nucleus. Electrons move in the empty space around it." '
 'An alpha particle is about 7,300 times an electron\'s mass (the reading; the bank\'s r7 says 1/7,300). Misconception 3 (the blueprint): "Alpha particles bounced off electrons." Correction: electrons are far lighter than an alpha particle and cannot reverse it; only a massive, concentrated charge can. '
 'Misconception 4: "The nucleus is a large part of the atom." Correction: the nucleus is about 1/10,000 to 1/100,000 of the atom\'s diameter, like a marble at the center of a football stadium. An atom has no hard outer wall: its edge is the fuzzy electron cloud (slide 18). '
 'The bank\'s r8 is said at the rule card with its distractor "the foil had holes" (the foil was continuous, more than a thousand atoms thick). The reading\'s second limit in full ("why each element gives off only certain colors of light") is held for slide 16. Protons were named in 1920 and neutrons found in 1932 (Lesson 2.2). '
 'The check is the bank\'s r7, cut to the budget (revision 2); its answer frame steps back the stem and the two wrong options (the 35-word budget).',
 [dict(show=['s13-sim','s13-row','s13-p0'],stage='s13-sim:atoms/thomson',focus='s13-sim',note='Zoom into the foil: a row of gold atoms. Through Thomson\'s atoms, every alpha particle goes nearly straight: the spread-out charge is too weak to turn one. There is no caption: these are Thomson\'s pale spheres.'),
  dict(hide='s13-p0',show='s13-p1',note='Prediction: what must be inside an atom to turn one back? Students write one line. Listen for "something heavy" and "something positive".'),
  dict(hide='s13-p1',show='s13-p2',stage='s13-sim:atoms/real',note='A tiny, tightly packed (dense), positive center turns back a near hit. Most paths go straight through; a near miss is turned. The caption: not to scale, the real center is far too small to see.'),
  dict(hide=['s13-sim','s13-row'],show=['s13-cv','s13-rule'],note='Students copy the rule card, the nuclear model of 1911: the atom is mostly empty space; almost all its mass and positive charge sit in a tiny center, the nucleus (núcleo); electrons move in the empty space around it. Ask the bank\'s r8 aloud: most alpha particles went straight through the foil; what does this show? Most of the atom is empty space. Not "the nucleus fills most of the atom" (then many would turn), and not "the foil had holes" (it was continuous, more than a thousand atoms thick).'),
  dict(hide='s13-cv',show=['s13-cq','s13-check'],note='Hands up for A, B or C. The check stands alone. Listen for "they bounced off electrons" (misconception 3).'),
  dict(show='s13-ans',hide='s13-q',cls={'s13-c':'right','s13-check':'done'},note='The question steps back for the answer line (the 35-word budget); say the ping-pong comparison aloud. ' + ans_note('C','an electron has about 1/7,300 the mass of an alpha particle; like a ping-pong ball hitting a bowling ball, it cannot reverse it.',[('A','electrons are positive','electrons are negative, so they would attract alpha particles, not push them back.'),('B','no electrons','all atoms have electrons, but they are far too light to reverse an alpha particle.')])),
  dict(hide='s13-cq',show=['s13-cv2','s13-c1'],note='Scale: if an atom were a football stadium, its nucleus would be a marble at the center, holding more than 99.9% of the mass. The nucleus is about 1/10,000 to 1/100,000 of the atom\'s diameter. Listen for "the nucleus is a big part of the atom" (misconception 4).'),
  dict(hide='s13-cv2',show=['s13-cv3','s13-c2'],note='Two puzzles for period 2. Older physics said electrons should spiral into the nucleus, yet real atoms do not collapse. The model also could not explain the light atoms give off. Do not answer them: slide 16 does.')]))

# ---------- 14 three models so far (t-summary: the three models across the top, one line under each, the thread)
S14 = ['Dalton, 1808: mass data showed atoms.','Thomson, 1904: cathode rays showed electrons.','Rutherford, 1911: gold foil showed a nucleus.']
S.append(slide('s14','t-summary tfill s14g','Three models so far','Summary','Reading §2.1 Review',f'''    {sim('s14-sim','atomModels',"Three models side by side with their years: Dalton's solid ball, 1808; Thomson's sphere of positive charge with electrons inside, 1904; Rutherford's tiny positive center drawn far too large with electrons in empty space, 1911; the caption Not to scale.")}
    <div class="s14l">''' + ''.join(f'<p id="s14-l{k+1}" data-label={js(t.split(",")[0])} data-zoom="strip">{t}</p>' for k, t in enumerate(S14)) + f'''</div>
    <p class="line" id="s14-th" data-label="the thread">{THREAD}</p>''',
 'Each new result forced a new model: mass data built Dalton\'s atom; cathode rays broke it and built Thomson\'s; gold foil broke Thomson\'s and built Rutherford\'s. The two puzzles of slide 13 open period 2. Period 1 ends here.',
 [dict(show='s14-l1',stage='s14-sim:row3',focus='s14-sim',note='Three models so far. Dalton, 1808: mass data showed atoms (slides 6 to 8).'),
  dict(show='s14-l2',note='Thomson, 1904: cathode rays showed electrons (slides 9 to 11).'),
  dict(show='s14-l3',note='Rutherford, 1911: gold foil showed a nucleus (slides 12 and 13).'),
  dict(show='s14-th',note='The thread, said together: a model must fit all the evidence. Each new result forced a new model. Remind the class of the two puzzles: atoms do not collapse, and atoms give off only certain colors of light. End of period 1.')]))

# ---------- 15 warm-up (period 2 starts; the questions first, then the timer with the frames and the bank, then one answer per press; then
# the period-2 targets and five word cards in two groups)
W4 = [('ic-electron','electron','electrón','a negative particle with very little mass, found in all atoms','a small negative particle'),
      ('ic-nucleus','nucleus','núcleo',"the tiny, dense, positive center of an atom, with almost all its mass",'a tiny positive center inside a dashed atom')]
W5 = [('ic-photon','photon','fotón','a single packet of light energy','a wavy arrow of light'),
      ('ic-mom','momentum','cantidad de movimiento','mass times velocity: a measure of motion','a ball with an arrow of motion'),
      ('ic-prob','probability','probabilidad','how likely something is, from 0 (never) to 1 (always)','a cloud of dots, dense in the middle')]
S.append(slide('s15','t-turn two','Warm-up','Warm-up','Reading §2.1 Review',f'''    <div class="stack s15s">
      <div class="phaseA" id="s15-A">
        <div class="qrow" id="s15-q" data-label="answer in your notebook, 60 s">
          <div class="card"><p>Answer in your notebook.</p><ol class="frames"><li>Whole-number mass ratios suggest {GAP}.</li><li>Cathode rays showed that atoms contain {GAP}.</li><li>A few alpha particles bounced back from a tiny {GAP}.</li></ol>{bank(["atoms","electrons","nucleus","empty space"])}</div>
          <div class="timer"></div>
        </div>
        <table class="tbl fill wu" id="s15-tbl">
          <thead><tr><th>Question</th><th>Answer</th></tr></thead>
          <tbody>
            <tr><td>What did whole-number mass ratios suggest?</td><td class="slot"><span data-b="s15-a1" data-label="answer 1">Matter is made of countable pieces called atoms.</span></td></tr>
            <tr><td>What did cathode rays show?</td><td class="slot"><span data-b="s15-a2" data-label="answer 2">Atoms contain electrons: negative, very light, in all atoms.</span></td></tr>
            <tr><td>Why did a few alpha particles bounce back?</td><td class="slot"><span data-b="s15-a3" data-label="answer 3">They came near a tiny, dense, positive nucleus.</span></td></tr>
          </tbody>
        </table>
      </div>
{ican('s15', ICAN2)}
      <div class="words w2" id="s15-wa" data-label="words 1 and 2">
{wcards('s15', W4)}
      </div>
      <div class="words w3" id="s15-wb" data-label="words 3 to 5">
{wcards('s15', W5, 3)}
      </div>
    </div>''',
 'Period 2 starts here. The three questions retrieve period 1: the mass ratios (slides 7 and 8), the cathode rays (slides 9 and 10), the gold foil (slides 12 and 13). The frames and the bank are the support for the written answers. '
 'Then the period-2 targets (2.1.4 and 2.1.5 in the deck\'s wording, so they answer no later prediction) and five word cards: electron and nucleus, now that their evidence is in, and photon, momentum and probability for slides 16 to 18. The meanings are the glossary\'s, cut; the Spanish is the glossary\'s.',
 [dict(note='Students read the three questions while you take attendance.'),
  dict(show='s15-q',timer=60,note='Sixty seconds. Students answer in the notebook with the three frames; the word bank stays up.'),
  dict(show='s15-a1',note='Whole-number mass ratios suggest that matter is made of countable pieces called atoms (Dalton, slide 8). Listen for "a theory becomes a law" (misconception 7).'),
  dict(show='s15-a2',note='Cathode rays showed that atoms contain electrons: negative, very light, in all atoms (Thomson, slide 10).'),
  dict(show='s15-a3',note='A few alpha particles bounced back because they came near a tiny, dense, positive nucleus (Rutherford, slide 13). Listen for "they bounced off electrons" (misconception 3).'),
  dict(hide='s15-A',show='s15-ican',note='Read the three targets for today. Students copy 2.1.4 to 2.1.6. They rate themselves on slide 26.'),
  dict(hide='s15-ican',show='s15-wa',note='Choral reading, English then Spanish. Electron: a negative particle with very little mass, found in all atoms. Nucleus: the tiny, dense, positive center of an atom, with almost all its mass.'),
  dict(hide='s15-wa',show='s15-wb',note='Photon: a single packet of light energy (slide 16). Momentum: mass times velocity, a measure of motion (slide 17). Probability: how likely something is, from 0, never, to 1, always (slide 18).')]))

# ---------- 16 hydrogen's light (wide; the lamp over d1; the cards and rule card A cover it; the ladder over rule card B; the check in its
# band under the ladder and strip, one row; drop62 plays with the answer)
RA = ['1. The electron can have only certain energies. Each is an energy level '+es('nivel de energía')+'.','2. In one level, the electron does not lose energy.']
S.append(slide('s16','t-concept wide',"Hydrogen's light",'Bohr','Reading §2.1.5',f'''    {sim('s16-sim','bohrLadder','A hydrogen gas tube glowing pink-purple, with the badge Simulation only; then a prism spreads its light onto a dark strip with four lines: 656 nanometers red, 486 blue-green, 434 blue-violet and 410 violet. Then the energy ladder, levels n = 1 to 6, the electron on level 3 beside the strip; the electron drops from 3 to 2 and a red photon leaves; then from 6 to 2, a violet photon; then four drop arrows from levels 3, 4, 5 and 6 to level 2.')}
{band('s16-row',caps('s16',[('Electricity passes through hydrogen gas, and the gas glows pink-purple.','the lamp'),('A glass wedge (a prism) spreads the light into colors. Will we see a full rainbow?','predict'),
  ('We see only a few colored lines, and four are bright.','the spectrum'),('The electron drops from n = 3 to n = 2. Which of the four lines will brighten?','predict'),
  ('The smallest drop to n = 2 gives red light, 656 nm.','one drop'),('Four drops make the four bright lines.','four drops')]))}
    <div class="ptrow rb" id="s16-rb" data-label="rule">{rulecard_b('s16')}</div>
    <div class="ptrow ck" id="s16-ck" data-label="check">{checkrow('s16',CK16['q'],CK16['opts'],CK16['ans'],CK16['right'],CK16['fb'])}</div>
{cover('s16-cv', card('s16-c1','Line spectrum',['Each element has its own set of lines: its line spectrum '+es('espectro de líneas')+'.'],'line spectrum'), 'card')}
{cover('s16-cv2', rulecard('s16-ra',RA,tag='Bohr, 1913'), 'rule')}
{cover('s16-cv3', card('s16-c2','Steps',['Only some energy values are allowed, like steps on a staircase.','Energy that comes in steps is quantized '+es('cuantizado')+'.'],'steps'), 'card')}
{cover('s16-cv4', card('s16-c3','A limit',["Bohr's model worked for hydrogen but failed for atoms with more electrons."],'a limit'), 'card')}''',
 'The reading\'s §2.1.5 and its energy ladder (U2.bohr): the levels drawn to scale from E = −13.6/n² above an axis break below n = 2; the four bright visible lines 656 nm (red), 486 nm (blue-green), 434 nm (blue-violet) and 410 nm (violet) come from the drops from n = 3, 4, 5 and 6 to n = 2. The level energies in eV are never shown (Lesson 2.4). '
 'The reading\'s key idea: "A line spectrum is evidence that an electron\'s energy is quantized." This answers the second puzzle of slide 13 (the reading\'s limit in full: why each element gives off only certain colors of light). '
 'The ladder draws levels, not orbits: orbit sizes are not to scale, and electrons do not move in circles (slide 18). "You will calculate these photon energies with E = hf in Lesson 2.4." (the only mention). '
 'The lamp is a high-voltage tube, shown as a simulation ("Simulation only." on the lamp and the lines). The check is the slide item s-bohr; it stands in its band under the ladder and the strip as on drop32, three options in one row; the answer frame plays drop62.',
 [dict(show=['s16-sim','s16-row','s16-p0'],stage='s16-sim:lamp',focus='s16-sim',note='Electricity passes through hydrogen gas, and the gas glows pink-purple. The badge: simulation only; a real hydrogen lamp runs at high voltage.'),
  dict(hide='s16-p0',show='s16-p1',note='Prediction: a glass wedge, a prism, spreads the light into colors. Will we see a full rainbow? Hands up for yes, no, not sure.'),
  dict(hide='s16-p1',show='s16-p2',stage='s16-sim:lines',note='We see only a few colored lines, and four are bright: 656 nm red, 486 nm blue-green, 434 nm blue-violet, 410 nm violet ("nm" is read "nanometers"). The prediction\'s answer: no rainbow. Ask the bank\'s r9 aloud: how did Bohr explain only a few lines? The electron can have only certain energies, so only certain drops and colors happen. Not "any energy" (that would give a rainbow), and not "four elements" (pure hydrogen gives these lines).'),
  dict(hide=['s16-sim','s16-row'],show=['s16-cv','s16-c1'],note='Each element has its own set of lines, its line spectrum (espectro de líneas): a fingerprint of the element.'),
  dict(hide='s16-cv',show=['s16-cv2','s16-ra'],stage='s16-sim:ladder',note='Students copy Bohr\'s first two ideas, 1913: the electron can have only certain energies, each an energy level (nivel de energía); in one level, the electron does not lose energy. That answers the first puzzle of slide 13: atoms do not collapse.'),
  dict(hide=['s16-cv2','s16-p2'],show=['s16-sim','s16-rb','s16-rbc'],focus='s16-sim',note='The energy ladder: levels n = 1 to 6, the electron on level 3 ("n = 3" is read "level 3"). Students copy the third idea: a drop between levels gives off one photon, and the photon\'s energy equals the energy of the drop. The caption: Bohr pictured each level as a circular path, an orbit; the sizes are not to scale.'),
  dict(hide='s16-rb',show=['s16-row','s16-p3'],note='Prediction: the electron drops from n = 3 to n = 2. Which of the four lines will brighten? Hands up for red, blue-green, blue-violet, violet.'),
  dict(hide='s16-p3',show='s16-p4',stage='s16-sim:drop32',note='The smallest drop to n = 2 gives red light, 656 nm: the red line brightens. The chip: red carries the least energy, violet the most. The prediction\'s answer: red.'),
  dict(hide='s16-row',show=['s16-check','s16-ck'],note='Hands up for A, B or C. The check stands in its band under the ladder and the strip. Listen for "the smallest drop".'),
  dict(show='s16-ans',stage='s16-sim:drop62',cls={'s16-b':'right','s16-check':'done'},note='The electron is raised to level 6 and drops to level 2: the violet line brightens. ' + ans_note('B','the largest drop to n = 2 gives the most energy: violet, 410 nm.',[('A','n = 3 to n = 2','this is the smallest drop to n = 2, which gives red at 656 nm.'),('C','n = 4 to n = 2','this drop gives the blue-green line at 486 nm, so violet needs a larger drop.')]) + ' The bank\'s r10 (which drop gives the most energy) is this check\'s twin: 6 to 2; 3 to 2 is the smallest; 4 to 2 lies between.'),
  dict(hide=['s16-ck','s16-p4'],show=['s16-row','s16-p5'],stage='s16-sim:all',note='Four drops make the four bright lines: from levels 3, 4, 5 and 6 to level 2. Only these drops end on level 2 with visible light.'),
  dict(hide=['s16-sim','s16-row'],show=['s16-cv3','s16-c2'],note='Only some energy values are allowed, like steps on a staircase: you can stand on a step, not between steps. Energy that comes in steps is quantized (cuantizado). The reading\'s key idea: a line spectrum is evidence that an electron\'s energy is quantized. You will calculate these photon energies with E = hf in Lesson 2.4.'),
  dict(hide='s16-cv3',show=['s16-cv4','s16-c3'],note='A limit: Bohr\'s model worked for hydrogen but failed for atoms with more electrons. Slide 19 returns to what it kept.')]))

# ---------- 17 pinning down an electron (wide; two cards cover the picture; the curves over d1; the rule card and the check alone)
S.append(slide('s17','t-concept wide','Pinning down an electron','Heisenberg','Reading §2.1.6',f'''    {sim('s17-sim','uncertainty','Two bell curves side by side in relative units: where is it, the position, with its spread delta x; where is it going, the momentum, with its spread delta p, and momentum equals mass times velocity. Then the position curve narrows to a third of its width while the momentum curve widens three times: narrow here, wide there.')}
{band('s17-row',caps('s17',[('One curve shows where it is. The other shows where it is going.','the two curves'),('Pin the position down tighter. What happens to the other spread?','predict'),
  ('Narrow here, wide there.','pinned down')]))}
{cover('s17-cv', card('s17-c1','Finding something',['To find where something is, you bounce light off it.'],'finding something'), 'card')}
{cover('s17-cv2', card('s17-c2','A tiny target',['Light barely moves a baseball, but it does move an electron.'],'a tiny target'), 'card')}
{cover('s17-cv3', rulecard('s17-rule',['We can never know both exactly where an electron is and how it moves.','The better we know one, the worse we know the other.','This limit is the uncertainty principle '+es('principio de incertidumbre')+'.'],tag='Heisenberg, 1927'), 'rule')}
{cover('s17-cq', check('s17',"Can a new microscope film an electron's orbit?",['No: no instrument can measure exact position and momentum together.','Yes, if the microscope magnifies enough.','Yes, if the electron is slowed down first.'],True,
  'A. Uncertainty is a property of nature, not of instruments.','A',
  ['Right. The uncertainty principle is a property of nature, not of instruments.','No instrument beats this limit, however much it magnifies.','Slowing it does not help: pinning down position still blurs momentum.']), 'check', 'pcover pchk')}''',
 'The reading\'s §2.1.6 and its uncertainty slider (U2.uncertainty): two spreads whose product never falls below a fixed minimum; the curves are in relative units. Momentum = mass × velocity (slide 15\'s word). Δx is read "the spread in position", Δp "the spread in momentum". '
 'The minimum is h/4π, here only, as "a fixed minimum". Misconception 6 (the blueprint): "Uncertainty exists because our instruments are not good enough." Correction: "It is a property of nature, not a measurement flaw. Better tools cannot remove it." '
 'The bank\'s r11 is said at the rule card: why can no microscope, however good, show an electron\'s exact path? Exact position and exact momentum cannot both be known; that is a property of nature. Its wrong options: "Today\'s microscopes are not powerful enough yet." (This is a common misconception.) and "Electrons move too fast to film." (Speed is not the issue.) '
 'The check is the slide item s-unc, cut to the budget (revision 2); the bank\'s full stem is read aloud: "A company says its new microscope will film an electron orbiting a nucleus." Its answer frame steps back the two wrong options (the 35-word budget).',
 [dict(show=['s17-cv','s17-c1'],note='To find where something is, you bounce light off it: that is how we see anything.'),
  dict(hide='s17-cv',show=['s17-cv2','s17-c2'],note='Light barely moves a baseball, but it does move an electron. Ask: what happens to an electron hit by the light we use to find it? It gets a push.'),
  dict(hide='s17-cv2',show=['s17-sim','s17-row','s17-p0'],stage='s17-sim:start',focus='s17-sim',note='Two curves, in relative units. One shows where the electron is: the spread in position, Δx. The other shows where it is going: the spread in momentum, Δp. Momentum = mass × velocity.'),
  dict(hide='s17-p0',show='s17-p1',note='Prediction: pin the position down tighter. What happens to the other spread? Hands up for narrower, wider, no change.'),
  dict(hide='s17-p1',show='s17-p2',stage='s17-sim:pin',note='Narrow here, wide there: the position curve narrows to a third, and the momentum curve widens three times. The prediction\'s answer: wider.'),
  dict(hide=['s17-sim','s17-row'],show=['s17-cv3','s17-rule'],note='Students copy the rule card, Heisenberg, 1927: we can never know both exactly where an electron is and how it moves; the better we know one, the worse we know the other. This limit is the uncertainty principle (principio de incertidumbre). The product of the two spreads never falls below a fixed minimum (h/4π). Ask the bank\'s r11 aloud with its wrong options: "today\'s microscopes are not powerful enough yet" (this is a common misconception) and "electrons move too fast to film" (speed is not the issue).'),
  dict(hide='s17-cv3',show=['s17-cq','s17-check'],note='Read the bank\'s full story: a company says its new microscope will film an electron orbiting a nucleus. Hands up for A, B or C. Listen for "a better microscope" (misconception 6).'),
  dict(show='s17-ans',hide='s17-q',cls={'s17-a':'right','s17-check':'done'},note='The question steps back for the answer line (the 35-word budget); the plan\'s answer in full: the uncertainty principle is a property of nature, not of instruments. ' + ans_note('A','the uncertainty principle is a property of nature, not of instruments; better equipment cannot overcome it.',[('B','magnifies enough','no instrument beats this limit, however much it magnifies.'),('C','slowed down','slowing it does not help: pinning down position still blurs momentum, and the reverse.')]))]))

# ---------- 18 find the electron (wide; the cloud over d1; the check and its answer beside the cloud at thousand, at rest, before the rule
# card (fix 01a); the rule card and the card cover the picture)
S.append(slide('s18','t-concept wide','Find the electron','Quantum model','Reading §2.1.6',f'''    {sim('s18-sim','cloud',"A 3D cloud of measurements around a center labeled nucleus, drawn far too large: first one dot, then 100 scattered dots, then 1,000 dots, dense near the center and thin farther out, turning slowly; then a dashed ring, Bohr's orbit, with the share of dots inside it. The caption: a model, each dot is one measurement.")}
{band('s18-row',caps('s18',[("Measure the electron's place again and again. Where will most of the points land?",'predict'),('Each measurement finds it at one point.','one'),
  ('A hundred measurements give scattered points, not a path.','100'),('A cloud appears: dense near the nucleus, thin farther out.','1,000'),
  ("Bohr's orbit marks the most likely distance, but the electron is often elsewhere.","Bohr's orbit")]))}
    <div class="sidecol col acc" id="s18-side">
{check('s18','In this cloud of points, what does a dense region mean?',['Many electrons are packed into it.','The electron is stuck in that place.','The electron is more likely to be found there.'],True,
  'C. The cloud maps where the electron is likely to be.','C',
  ['Hydrogen has one electron, yet its cloud still has dense and thin parts.','The electron is not fixed; a dense region is only where it is likely.','Right. The cloud is a map of where the electron is likely to be.'])}
    </div>
{cover('s18-cv', rulecard('s18-rule',['An electron does not follow a path around the nucleus.','A map of likely places is the electron cloud '+es('nube electrónica')+'.','Each likely region is an orbital '+es('orbital')+'.'],tag='The quantum model'), 'rule')}
{cover('s18-cv2', card('s18-c1','Fuzzy, not hard',["Remember slide 3's bumps? Each atom is a fuzzy cloud, not a hard ball."],'fuzzy, not hard'), 'card')}''',
 'The reading\'s §2.1.6 "Find the electron" (U2.cloud): positions drawn from the reading\'s sampler, P(r) ∝ r²·e^(−2r/a₀); the dots\' radial histogram peaks at Bohr\'s radius a₀, and about a third of them lie inside it (the drawn sample gives 33%; the exact share is 32.3%). '
 'The quantum mechanical model, 1925 to 1927: Heisenberg, Schrödinger and others. Electrons do not really move in circles. "Orbital" means only "a region where an electron is likely to be found"; orbital shapes are Lesson 2.5. The reading\'s "Energy levels are still part of the modern model." is held for slide 19\'s answer. '
 'Misconception 5 (the blueprint): "Today\'s model has electrons orbiting like planets." Correction: "The uncertainty principle rules out exact paths. Orbitals are regions of probability." '
 'The check is the bank\'s r12; it and its answer frame stand beside the cloud at rest, before the rule card (revision 2), and its answer frame steps back the stem (the 35-word budget).',
 [dict(show=['s18-sim','s18-row','s18-p0'],stage='s18-sim:start',focus='s18-sim',note='A center, the nucleus, drawn far too large. Prediction: measure the electron\'s place again and again. Where will most of the points land? Students sketch a guess. Listen for "on a circle" (misconception 5).'),
  dict(hide='s18-p0',show='s18-p1',stage='s18-sim:one',note='Each measurement finds the electron at one point.'),
  dict(hide='s18-p1',show='s18-p2',stage='s18-sim:hundred',note='A hundred measurements give scattered points, not a path. A press during the play lets it finish.'),
  dict(hide='s18-p2',show='s18-p3',stage='s18-sim:thousand',note='A thousand: a cloud appears, dense near the nucleus and thin farther out. The prediction\'s answer: most land close to the nucleus, with no circle.'),
  dict(hide='s18-row',show=['s18-check','s18-side'],note='Hands up for A, B or C. The check stands beside the cloud of a thousand points, at rest, before the rule card. Listen for "many electrons".'),
  dict(show='s18-ans',hide='s18-q',cls={'s18-c':'right','s18-check':'done'},note='The question steps back for the answer line (the 35-word budget). ' + ans_note('C','the cloud is a map of where the electron is likely to be: a map of probability.',[('A','many electrons','hydrogen has one electron, yet its cloud still has dense and thin parts; density shows probability, not a crowd of electrons.'),('B','stuck','the electron is not fixed; a dense region is only where it is likely.')])),
  dict(hide=['s18-side','s18-sim'],show=['s18-cv','s18-rule'],stage='s18-sim:orbit',note='Students copy the rule card: an electron does not follow a path around the nucleus. A map of likely places is the electron cloud (nube electrónica). Each likely region is an orbital (orbital): only "a region where an electron is likely to be found"; shapes come in Lesson 2.5.'),
  dict(hide=['s18-cv','s18-p3'],show=['s18-sim','s18-row','s18-p4'],note='Bohr\'s orbit, the dashed ring, marks the most likely distance, but the electron is often elsewhere: about a third of the dots lie inside it (the chip). Electrons do not really move in circles.'),
  dict(hide=['s18-sim','s18-row'],show=['s18-cv2','s18-c1'],note='Remember slide 3\'s bumps? Each atom is a fuzzy cloud, not a hard ball with orbits. That is the illustration\'s fuller caption.')]))

# ---------- 19 putting the models in order (wide; the five models over d1, the think in the band with its timer; the check alone; the card)
S.append(slide('s19','t-concept wide','Putting the models in order','Models in order','Reading §2.1.7',f'''    {sim('s19-sim','atomModels',"The five models in order with their years: Dalton, 1808; Thomson, 1904; Rutherford, 1911; Bohr, 1913, a center with three level rings; the quantum model, 1925 to 1927, a cloud around the center; then a key-evidence chip under each: whole-number mass ratios, cathode rays, gold-foil scattering, hydrogen's line spectrum, uncertainty principle; the caption Not to scale.")}
    <div class="ptrow rows d1 tband" id="s19-row" data-label="caption"><div class="stack">
      <p class="caprow" id="s19-p0" data-label="five models">Five models were built between 1808 and 1927.</p>
      <p class="caprow" id="s19-p1" data-label="think 30 s">What new evidence forced each change?</p>
      <p class="caprow" id="s19-p2" data-label="the evidence">Each change came from new evidence.</p>
    </div><div class="timer"></div></div>
{cover('s19-cq', check('s19',"Which statement about Bohr's model is accurate?",['It was wrong, so none of it is used today.','It was replaced, but its energy levels live on today.','It is still the model used today.'],True,
  "B. Energy levels are part of today's model.",'B',
  ['Its fixed energy levels still explain line spectra today.',"Right. Energy levels are still part of today's model, because new models keep what works.",'It failed for atoms with more electrons, and the quantum model replaced it.']), 'check', 'pcover pchk')}
{cover('s19-cv', rulecard('s19-key',['Each new model kept the good parts of the old one.','Replacing a model does not mean it was useless.'],tag='Key idea'), 'rule')}''',
 'The reading\'s §2.1.7 table, read aloud row by row (Model; Key evidence; Explained; Could not explain): '
 'Dalton, 1808: whole-number mass ratios; the mass laws; electrons, which atoms have inside. Thomson, 1904: cathode rays; electrons in all atoms; the bounce-back in gold foil. Rutherford, 1911: gold-foil scattering; the tiny, dense, positive nucleus; why atoms do not collapse, and hydrogen\'s lines. '
 'Bohr, 1913: hydrogen\'s line spectrum; hydrogen\'s lines with fixed energy levels; atoms with more electrons. Quantum model, 1925 to 1927: the uncertainty principle; electrons as clouds of probability, with energy levels; it is today\'s model. '
 'The reading: "A new model must explain everything the old one did, and the new evidence too." The bank\'s r1b is asked aloud at the key-idea card. Misconception 1 (the blueprint): "Old models were wrong, so they are useless." Correction: "Each model correctly explained the evidence of its time. Chemists still use Dalton\'s idea to balance equations." '
 'The check is the slide item s-keep; it stands alone; its answer frame steps back the two wrong options (the 35-word budget).',
 [dict(show=['s19-sim','s19-row','s19-p0'],stage='s19-sim:row5',focus='s19-sim',note='Five models were built between 1808 and 1927: Dalton, Thomson, Rutherford, Bohr and the quantum model. The not-to-scale caption: every center is drawn far too large.'),
  dict(hide='s19-p0',show='s19-p1',timer=30,note='Think, 30 seconds, alone: what new evidence forced each change? Students point to one pair of models.'),
  dict(hide='s19-p1',show='s19-p2',stage='s19-sim:row5/ev',note='Each change came from new evidence: whole-number mass ratios, cathode rays, gold-foil scattering, hydrogen\'s line spectrum, the uncertainty principle. Read the reading\'s §2.1.7 table row by row (the notes above).'),
  dict(hide=['s19-sim','s19-row'],show=['s19-cq','s19-check'],note='Hands up for A, B or C. The check stands alone. Listen for "it was wrong, so it is useless" (misconception 1).'),
  dict(show='s19-ans',hide='s19-q',cls={'s19-b':'right','s19-check':'done'},note='The question steps back for the answer line (the 35-word budget); the plan\'s answer in full: energy levels are still part of today\'s model, because new models keep what works. The reading: "Energy levels are still part of the modern model." ' + ans_note('B','energy levels are still part of today\'s model, because new models keep what works.',[('A','wrong and unused','its fixed energy levels are still part of the quantum model and still explain line spectra.'),('C','still today\'s model','it failed for atoms with more than one electron, and the quantum model replaced it between 1925 and 1927.')])),
  dict(hide='s19-cq',show=['s19-cv','s19-key'],note='Students copy the key idea: each new model kept the good parts of the old one; replacing a model does not mean it was useless. Chemists still use Dalton\'s atoms to balance equations. Ask the bank\'s r1b aloud: when do scientists replace a model of the atom? When reliable new evidence cannot be explained by it. Not "when a newer model is easier to draw" (Bohr\'s is easier to draw than the quantum model, yet it was replaced), and not "when the scientist retires" (models are judged by evidence).')]))

# ---------- 20 evidence court: I do, we do, you do (t-example: the picture left, an accumulating column right; 6.6's slide 19)
YB = ["Rutherford's model","Bohr's model",'energy levels','certain drops','any color']
S.append(slide('s20','t-example w58','Evidence court: I do, we do, you do','Practice','Reading §2.1.7',f'''    <div class="leftcol"><div class="stack">
      {sim('s20-sim','atomModels',"The evidence court, one pair at a time, the old model then an arrow to the new one: Dalton's solid ball to Thomson's sphere with electrons; Thomson's sphere to Rutherford's tiny center; Rutherford's model to Bohr's levels. Every drawn center is far too large, with its not-to-scale caption.")}
      <div class="qrow ydo" id="s20-y" data-label="you do: write 2 min">
        <div class="card"><p class="tag">You do</p><p class="ev">Hydrogen's light shows only a few colored lines.</p><ol class="frames"><li>{GAP} could not explain it. {GAP} fit, because {GAP}.</li></ol>{bank(YB)}</div>
        <div class="timer"></div>
      </div>
    </div></div>
    <div class="col acc court" id="s20-col">
      <div class="card head" id="s20-h" data-label="the task"><p>For each piece of evidence: which model failed, and which model fit?</p></div>
      <div class="card crow" id="s20-i" data-label="I do"><p class="tag">I do</p><p class="ev">Cathode rays bend toward the + plate, in every metal and gas.</p><p class="fail" id="s20-i2" data-label="I do: failed">Dalton's atom could not explain it, because it had no parts.</p><p class="fit" id="s20-i3" data-label="I do: fit">Thomson's model fit, with electrons in every atom.</p></div>
      <div class="card crow" id="s20-w" data-label="we do"><p class="tag">We do</p><p class="ev">A few alpha particles bounce back from gold foil.</p><p class="fail" id="s20-w2" data-label="we do: failed">Thomson's model could not explain it, because its charge was spread out.</p><p class="fit" id="s20-w3" data-label="we do: fit">Rutherford's model fit, with a tiny, dense, positive nucleus.</p></div>
      <div class="card crow" id="s20-ya" data-label="answer"><p class="tag">You do: answer</p><p class="ev">Hydrogen's light shows only a few colored lines.</p><p class="fail">Rutherford's model could not explain it.</p><p class="fit">Bohr's model fit, because only certain energy drops can happen.</p></div>
    </div>''',
 'The evidence court: for each piece of evidence, which model failed and which model fit. I do: cathode rays (slides 9 and 10). We do: the gold-foil bounce-back (slides 12 and 13); students say each part before the press. You do: hydrogen\'s line spectrum (slide 16); students write with the frame and the bank for two minutes. '
 'Each pair\'s picture comes with its answer, never before it. The mission "Evidence court" (missions page) has seven cases of this kind, each with its own data and a follow-up question. Listen for "the old model was wrong, so it was useless" (misconception 1). Earlier rows shrink to their evidence line as the column fills.',
 [dict(show=['s20-h','s20-i'],stage='s20-sim:court/1',focus='s20-h',note='The task for every row: for each piece of evidence, which model failed, and which model fit? I do: cathode rays bend toward the + plate, in every metal and gas. The picture: Dalton\'s atom, then Thomson\'s.'),
  dict(show='s20-i2',stage='s20-sim:court/1',note='Think aloud: Dalton\'s atom could not explain it, because it had no parts. A solid ball has nothing to give off.'),
  dict(show='s20-i3',stage='s20-sim:court/1',note='Thomson\'s model fit, with electrons in every atom: negative, light, from every material.'),
  dict(hide=['s20-i2','s20-i3'],show='s20-w',note='We do: a few alpha particles bounce back from gold foil. Students say which model failed, and why, before the press.'),
  dict(show='s20-w2',note='Thomson\'s model could not explain it, because its charge was spread out, too weak to turn a fast, heavy particle back.'),
  dict(show='s20-w3',stage='s20-sim:court/2',note='Rutherford\'s model fit, with a tiny, dense, positive nucleus. The picture: Thomson\'s sphere, then Rutherford\'s tiny center.'),
  dict(hide=['s20-sim','s20-w2','s20-w3'],show='s20-y',stage='s20-sim:court/3',timer=120,note='You do, two minutes in the notebook: hydrogen\'s light shows only a few colored lines. The frame: ____ could not explain it. ____ fit, because ____. The word bank stays up. Circulate; read the reasons, not only the names.'),
  dict(hide='s20-y',show=['s20-sim','s20-ya'],note='Rutherford\'s model could not explain it. Bohr\'s model fit, because only certain energy drops can happen (slide 16). Listen for "any color" (the bank\'s r9 distractor: any energy would give a rainbow).')]))

# ---------- 21 checkpoint routine
steps = [('Think · 30 s','alone, no talking'),('Talk · 60 s','tell your partner, then listen'),('Write · 90 s','use the sentence frames'),('Self-check','tick each criterion; did you name the evidence?'),('Compare','read the sample and fix one line')]
sr = '\n'.join(f'        <li id="s21-s{k+1}"><b class="lbl">{a}</b><span>{b}</span></li>' for k,(a,b) in enumerate(steps))
S.append(slide('s21','t-routine','Checkpoint routine','Checkpoint','Reading §2.1 Review',f'''    <div class="card prompt"><p>Each checkpoint uses five steps.</p></div>
    {rail('s21')}
    <ol class="steprows">
{sr}
    </ol>''',
 'Routine for slides 22 to 24: think 30 s, talk 60 s, write 90 s, self-check, compare, as 6.6. The self-check adds: "Did you name the evidence?"',
 [dict(note='Explain that the routine repeats for each question.')]+
 [dict(cls=dict([(f's21-r{j+1}','done') for j in range(k)]+[(f's21-s{j+1}','') for j in range(k)]+[(f's21-r{k+1}','now'),(f's21-s{k+1}','now')]),label=['think','talk','write','self-check','compare'][k],note=n) for k,n in enumerate(['Think: silent, no pencils.','Talk: partner A first, then partner B.','Write: the sentence frames and word bank stay on screen.','Self-check: tick each criterion you met. Did you name the evidence?','Compare: read the sample answer and fix one line.'])]))

# ---------- 22 to 24 checkpoints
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
          dict(show=f'{p}-check',cls={f'{p}-r3':'done',f'{p}-r4':'now'},note='Students tick each criterion they met and fix one line. Did they name the evidence?'),
          dict(show=f'{p}-sample',hide=f'{p}-pr',cls={f'{p}-r4':'done',f'{p}-r5':'now'},note='The question steps back for the sample (the 35-word budget). ' + notes[1])]
    return slide(sid,'t-routine',title,'Checkpoint',ref,body,'Routine: think 30 s, talk 60 s, write 90 s, self-check, compare. The question stays on screen until the sample.',fr)
S.append(checkpoint('s22','Checkpoint 1','Reading §2.1.4',
  'A student draws the nucleus as half of the atom. Use the gold-foil results to explain the error.',
  'Read the question. What did most alpha particles do?',
  [f'Most alpha particles passed {GAP}.',f'So the atom is mostly {GAP}.',f'Only about 1 in 20,000 came close enough to {GAP}.',f'So the nucleus is {GAP}, not half the atom.'],
  ['straight through','empty space','bounce back','tiny','dense'],
  ['most passed through, so mostly empty space?','only near hits bounced back?','a tiny, dense center?'],
  'Most alpha particles passed straight through. So the atom is mostly empty space. Only about 1 in 20,000 came close enough to bounce back. So the nucleus is tiny, not half the atom.',
  ['Read the prompt aloud. Ask: what did most alpha particles do in the gold foil?','Compare with the sample. The criteria: most passed through, so the atom is mostly empty space; only near hits bounced back, so the center is tiny and dense; the nucleus is a marble in a stadium (slides 12 and 13).'],
  '"the nucleus is a large part of the atom" (misconception 4) and "they bounced off electrons" (misconception 3).'))
S.append(checkpoint('s23','Checkpoint 2','Reading §2.1.5',
  'A student says glowing hydrogen should give every color, like a rainbow. Explain the error.',
  'Read the question. What can an electron\'s energy be?',
  [f'The electron can have only certain {GAP}.',f'Each drop between levels gives off one {GAP}.',f'Each drop has a fixed energy, so a fixed {GAP}.'],
  ['energy levels','photon','color','quantized','any energy'],
  ['fixed energy levels?','one photon per drop?','only certain drops, so only certain colors?'],
  'The electron can have only certain energy levels. Each drop between levels gives off one photon. Each drop has a fixed energy, so a fixed color.',
  ['Read the prompt aloud. Ask: can the electron in hydrogen have any energy?','Compare with the sample. The criteria: fixed levels; one photon per drop, its energy the drop\'s; only certain drops, so only certain colors (slide 16).'],
  '"electrons can have any energy" (the bank\'s r9 distractor).'))
S.append(checkpoint('s24','Checkpoint 3','Reading §2.1.1',
  'A student says atomic theory will become a law once it is proven. Explain the error.',
  'Read the question. What does a law do? What does a theory do?',
  [f'A law describes {GAP}, like conservation of mass.',f'A theory explains {GAP}, like atomic theory.',f'A theory never {GAP}.'],
  ['what happens','why it happens','turns into a law','describes','explains'],
  ['a law describes a pattern?','a theory explains it?','neither turns into the other?'],
  'A law describes what happens, like conservation of mass. A theory explains why it happens, like atomic theory. A theory never turns into a law.',
  ['Read the prompt aloud. Ask: what does the law of conservation of mass tell us, and what does atomic theory tell us?','Compare with the sample. The criteria: a law describes a pattern; a theory explains it; neither turns into the other; both are well tested (slide 8). SEP 1(H).'],
  '"a theory becomes a law when it is proven" (misconception 7) and "a theory is just a guess".'))

# ---------- 25 predictions and exit ticket (6.6's slide 24: the three answers, then the CER on the driving question, visible throughout)
def pa(p, n, q, letter, right, reason, lab):
    return f'''      <div class="card check done" id="{p}" data-label="{lab}" data-mode="none"><p class="tag">Question {n}</p><p class="q">{q}</p><ol class="opts" data-lay="row"><li class="opt right"><b>{letter}</b><span>{right}</span></li></ol><p class="reason">{reason}</p></div>'''
SELF = ['claim','evidence','reasoning','a science word']
S.append(slide('s25','t-routine t-exit','Predictions and exit ticket','Exit ticket','Reading §2.1 Review',f'''    <div class="stack">
      <div class="phaseA" id="s25-A" data-label="answers">
        <div class="stack">
{pa('s25-p1',1,Q1,'B',QO1[1],'More than 99.9% of the mass is in the tiny nucleus.','answer 1')}
{pa('s25-p2',2,Q2,'C',QO2[2],'Uncertainty is a property of nature, not of instruments.','answer 2')}
{pa('s25-p3',3,Q3,'A',QO3[0],"Each model explained the evidence it had, and good parts survive.",'answer 3')}
        </div>
        <p class="handsup">Hands up if you predicted this.</p>
      </div>
      <div class="phaseB" id="s25-B" data-label="exit ticket">
        <div class="card prompt reg dq"><p>{DQ}</p></div>
        <ol class="rail"><li id="s25-r1">Claim</li><li id="s25-r2">Evidence</li><li id="s25-r3">Reasoning</li><li id="s25-r4">Self-check</li><li id="s25-r5">Sample</li></ol>
        <div class="rt-main">
          <div class="acc">
            <div class="card phase" id="s25-fr" data-label="claim"><p class="tag">Write</p><ol class="frames">
              <li id="s25-f1">Scientists could not see inside atoms, so they {GAP}.</li>
              <li id="s25-f2" data-label="evidence">For example, the gold-foil experiment showed that {GAP}.</li>
              <li id="s25-f3" data-label="reasoning">When new evidence did not fit a model, scientists {GAP}.</li>
            </ol>
            {bank(['experiments','evidence','model','nucleus','empty space','electron cloud','changed'])}</div>
            <div class="card" id="s25-check" data-label="self-check"><p class="tag">Self-check: did you write</p><p class="chips">{''.join(f'<span class="chip"><span class="line">{c}</span></span>' for c in SELF)}</p></div>
            <div class="card reg" id="s25-sample" data-label="sample: claim and evidence"><p class="tag">Sample: claim and evidence</p><p>Scientists could not see inside atoms, so they built models from evidence. For example, the gold-foil experiment showed that most of an atom is empty space.</p></div>
            <div class="card reg" id="s25-sample2" data-label="sample: reasoning"><p class="tag">Sample: reasoning</p><p>When new evidence did not fit a model, scientists changed the model. Each new model kept the good parts of the old one.</p></div>
          </div>
          <div class="timer"></div>
        </div>
      </div>
    </div>''',
 'Predictions from slide 4 come back first; students check their letters. Each reason is the anticipation guide\'s own feedback, cut. Then the CER exit ticket on the driving question, which stays on screen throughout, also while the sample shows. '
 'The three frames are the reading\'s own starters as claim, evidence and reasoning; the reading\'s fourth starter, "Today\'s model describes electrons as ____.", is for students who finish early. The bank is the deck\'s, from the glossary (the reading gives none). '
 'The criteria: a claim that answers the question; one experiment as evidence, with what it showed; reasoning that says what scientists did when the evidence did not fit; at least one science word. Collect the exit tickets.',
 [dict(show=['s25-A','s25-p1'],note='Question 1 from slide 4: where is most of an atom\'s mass? Answer B, in a tiny center: more than 99.9% of the mass is in the tiny nucleus (slide 13). Hands up if you predicted this. Compare with the counts from slide 4.'),
  dict(hide='s25-p1',show='s25-p2',note='Question 2: could better instruments ever track an electron\'s exact path? Answer C, no, never: uncertainty is a property of nature, not of instruments (slide 17). Hands up.'),
  dict(hide='s25-p2',show='s25-p3',note='Question 3: is a model of the atom useless once it is replaced? Answer A, no, parts of it are still used: each model explained the evidence it had, and good parts survive (slide 19). Hands up.'),
  dict(hide='s25-A',show=['s25-B','s25-fr','s25-f1'],cls={'s25-r1':'now'},note='Exit ticket on the driving question: how do scientists build a model of something they cannot see? Claim first.'),
  dict(show='s25-f2',cls={'s25-r1':'done','s25-r2':'now'},note='Evidence: one experiment and what it showed, for example the gold foil (slides 12 and 13).'),
  dict(show='s25-f3',cls={'s25-r2':'done','s25-r3':'now'},timer=180,label='write 3 min',note='Reasoning: what did scientists do when new evidence did not fit (slide 19)? Three minutes of writing. Early finishers: the reading\'s fourth starter, "Today\'s model describes electrons as ____."'),
  dict(show='s25-check',cls={'s25-r3':'done','s25-r4':'now'},note='Self-check with the four chips: a claim, evidence, reasoning, a science word.'),
  dict(show='s25-sample',cls={'s25-r4':'done','s25-r5':'now'},note='Compare the claim and the evidence with the sample; the question stays on screen.'),
  dict(hide=['s25-fr','s25-check'],show='s25-sample2',note='Compare the reasoning with the sample; the whole sample is on screen. Collect the tickets.')]))

# ---------- 26 rate your learning (six targets in two frames of three)
REV = ['slides 6 to 8','slides 9 to 11','slides 12 and 13','slide 16','slides 17 and 18','slides 19 and 20']
rt = '\n'.join(f'        <li id="s26-t{k+1}"><span><b class="mono lbl">{a}</b> {b}</span><span class="rev small">Review: {c}</span></li>' for k,((a,b),c) in enumerate(zip(ICAN1+ICAN2, REV)))
S.append(slide('s26','t-routine','Rate your learning','Reflect','Reading §2.1 Review',f'''    <div class="scale lbl"><span>1 finger: not yet</span><span>2 fingers: almost</span><span>3 fingers: I can teach it</span></div>
    <p class="tag">I can</p>
    <ol class="rate">
{rt}
    </ol>''',
 'Fingers 1 to 3 for each target: the deck\'s target lines of slides 5 and 15. Students below 3 revisit the review slides named on the right, then the missions.',
 [dict(show=['s26-t1','s26-t2','s26-t3'],label='targets 2.1.1 to 2.1.3',note='Explain the scale: 1 not yet, 2 almost, 3 I can teach it. Fingers for targets 2.1.1 to 2.1.3, one at a time. Note who shows 1 and point to the review slides.'),
  dict(hide=['s26-t1','s26-t2','s26-t3'],show=['s26-t4','s26-t5','s26-t6'],label='targets 2.1.4 to 2.1.6',note='Fingers for targets 2.1.4 to 2.1.6, one at a time. Note who shows 1 and point to the review slides.')]))

# ---------- 27 next
S.append(slide('s27','t-summary tnext','Next','Next','Reading §2.1 Next',f'''    <div class="mrow m3">
      <div class="mission card">{use('ic-mcourt','Icon: a balance scale','')}<b>Evidence court</b><span>7 cases</span></div>
      <div class="mission card">{use('ic-mbuild','Icon: three model atoms in a row','')}<b>Model builder</b><span>5 models</span></div>
      <div class="mission card">{use('ic-mwork','Icon: a microscope','')}<b>Models at work</b><span>7 cases</span></div>
    </div>
    <div class="card"><p class="big">Next lesson: Inside the atom: particles, isotopes, ions</p></div>''',
 'Missions for Lesson 2.1 (the missions page, missions-2-1.html): Evidence court ("Historical experiments", seven cases), Model builder ("Construct each model", the five models), Models at work ("Today\'s technology", seven cases). '
 'Next lesson: 2.2, Inside the atom: particles, isotopes, ions (the blueprint\'s lesson map).',
 [dict(note='Point to the three missions. Next lesson: inside the atom: particles, isotopes, ions.')]))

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
