# Generates slides.html: the 26 slides of Lesson 1.1, Scientific investigations (workshop/plan/1-1.md revision 2, section 5; brief 01
# section B). Run by build.py 1 1. Helpers copied and adapted from parts/lessons/6-6/gen_slides.py (6.6's pattern; lessons never import
# each other).
# Each animation is placed only in the rooms the scratch bench proved for its stage (gen_scratch.py ROOMS): the hook over its band; the
# launch over its band; a wide concept slide's picture beside its side column (640 px; 540 beside slide 16's scene and lists; 500 on
# slide 18 but its check frame) or over the check band of slides 6 and 9 (.ptrow.ckb, the side column hidden); slide 19's left column,
# full height or over the you do's block. The side column shows one card at a time beside the picture (a prediction, a card, a rule
# card, a check); a prediction that comes before any picture covers the body (pcover, the host hidden: slide 9).
import json, os, re, html as H
OUT = os.path.join(os.path.dirname(__file__), 'slides.html')
def js(v): return json.dumps(v, ensure_ascii=False)
# minutes per frame (RULES 9: about 0.25 per reveal, a check and a rule card about a minute each, timers at least their minutes); each
# slide sums to the plan's target minutes (B11); budget.json holds the sums (period 1 45.5, period 2 46.5)
TIMES = {
 's01':[0.5], 's02':[0.25,0.25,0.25,0.25,0.5,0.25,0.25,0.5], 's03':[0.5,0.5,0.75,0.5,1.25], 's04':[0.5,0.75,0.75], 's05':[0.75,0.75,1.0,0.75],
 's06':[0.5,1.0,0.25,0.25,0.25,0.25,0.25,1.0,0.75], 's07':[0.5,0.25,0.25,0.25,0.5,1.0,1.0,0.25], 's08':[0.25,0.5,1.0,1.0,0.75,0.5],
 's09':[0.25,0.5,0.5,0.5,1.0,1.0,0.5], 's10':[0.25,0.5,1.0,0.75,0.5,0.5,1.0,0.5], 's11':[0.25,0.25,0.5,1.0,1.0,0.5],
 's12':[0.75,0.25,0.25,0.5,0.25,0.25,0.5,0.75,1.0,0.5], 's13':[0.25,0.25,0.25,0.25,0.25,0.25,0.25,1.75],
 's14':[0.25,1.5,0.25,0.25,0.25], 's15':[0.5,1.0,0.5,1.0,0.75,1.0,0.5], 's16':[0.75,0.5,0.5,0.5,0.25,0.25,0.25,0.25,0.25,0.25,1.0,0.5],
 's17':[0.5,0.5,1.0,0.25,0.25,1.0,0.5,0.75], 's18':[1.0,0.5,0.25,0.25,0.5,1.0,0.5], 's19':[0.5,0.25,0.25,0.25,0.25,0.5,0.5,0.25,3.0,0.25,0.25,0.25],
 's20':[0.5,0.1,0.1,0.1,0.1,0.1], 's21':[0.2,0.5,1,1.5,0.025,0.025], 's22':[0.2,0.5,1,1.5,0.025,0.025], 's23':[0.2,0.5,1,1.5,0.025,0.025],
 's24':[0.5,0.25,0.25,0.5,0.25,3.0,0.25,0.25,0.25], 's25':[0.3,0.3,0.3,0.3,0.3], 's26':[0.5]}
def frames(sid, fr):
    assert len(TIMES[sid]) == len(fr), (sid, len(TIMES[sid]), len(fr))
    for f, t in zip(fr, TIMES[sid]): f['t'] = t
    # the runtime's cue names the next frame by its first shown block's data-label: containers (hosts, bands, covers, the side column)
    # go after the block the frame is about
    for f in fr:
        if isinstance(f.get('show'), list):
            f['show'] = sorted(f['show'], key=lambda i: bool(re.search(r'-(sim|side|cv\d?|ckb|band|log|loop|yd|yb|wq|A|B)$', i)))
    rows = ['{' + ','.join(f"{k}:{js(f[k])}" for k in ['show','hide','stage','cls','timer','focus','label','cue','t','note'] if k in f) + '}' for f in fr]
    return f"<script>Deck.frames('{sid}',[\n    " + ',\n    '.join(rows) + "\n  ]);</script>"
# a quantity never breaks across lines on screen: a number and its unit joined with a non-breaking space (6.1, 6.4, 6.5, 6.6; 1.1 adds
# the clock times, the days and the jars)
def nb_text(t):
    t = re.sub(r'(\d\.?) (°C|mL|L|cm|minutes|seconds|s|pinches|pinch|a\.m\.|p\.m\.)(?![\w/])', r'\1&nbsp;\2', t)
    t = re.sub(r'\b(Day|day|jar|Jar|Section|section|slide|slides) (\d)', r'\1&nbsp;\2', t)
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
    return re.sub(r'<span class="gap"></span>([.,;:?!)”])', r'<span class="gapk"><span class="gap"></span>\1</span>', h)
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
def optli(p, opts, right, fb):
    out = ''
    for l, t, f in zip('ABCD', opts, fb or [None] * 4):
        g = f' data-ok="{1 if l == right else 0}" data-fb="{H.escape(f, quote=True)}"' if f is not None else ''
        out += f'<li class="opt" id="{p}-{l.lower()}"{g}><b>{l}</b><span id="{p}-{l.lower()}t">{t}</span></li>'
    return out
def check(p, q, opts, col, ans, right, fb):
    # the plan marks every option list "one row" (col False) or "stacked" (col True); fb: one feedback line per option (the right one is
    # the bank's "Correct." and its reason); ans: the letter and the reason line, revealed on the answer frame
    L = 'col' if col else 'row'
    return f'''      <div class="card check" id="{p}-check" data-label="check">
        <p class="tag">Check</p>
        <p class="q" id="{p}-q">{q}</p>
        <ol class="opts{' col1' if col else ''}" id="{p}-opts" data-lay="{L}">{optli(p, opts, right, fb)}</ol>
        <div class="af"><p class="ans" id="{p}-ans" data-label="answer">{ans}</p><p class="fb" aria-live="polite"></p></div>
      </div>'''
def use(i, label, cls='', vb='0 0 120 100'):
    return f'<svg class="{cls}" viewBox="{vb}" role="img" aria-label="{label}"><use href="#{i}"/></svg>'
def card(i, tag, lines, lab, cls='', extra=''):
    # a card of the side column: its tag, then one paragraph per sentence group
    ps = ''.join(f'<p>{t}</p>' for t in ([lines] if isinstance(lines, str) else lines))
    t = f'<p class="tag">{tag}</p>' if tag else ''
    return f'      <div class="card{(" " + cls) if cls else ""}" id="{i}" data-label="{lab}">{t}{ps}{extra}</div>'
def predict(i, text, lab='predict', cls=''):
    return f'      <div class="card prompt reg pred{(" " + cls) if cls else ""}" id="{i}" data-label="{lab}"><p class="tag">Predict</p><p class="big">{text}</p></div>'
def rulecard(i, lines, tag='Rule', cls=''):
    return f'      <div class="card rule reg{(" " + cls) if cls else ""}" id="{i}" data-label="rule"><p class="tag">{tag}</p>' + ''.join(f'<p class="big">{t}</p>' for t in lines) + '</div>'
def rail(p, names=('Think','Talk','Write','Self-check','Compare')):
    return '<ol class="rail">' + ''.join(f'<li id="{p}-r{k+1}">{t}</li>' for k, t in enumerate(names)) + '</ol>'
def sim(sid, name, label, extra=''):
    return f'<div class="sim{extra}" id="{sid}" data-sim="{name}" aria-label="{label}"></div>'
def side(sid, inner, cls=''):
    return f'    <div class="sidecol col acc{(" " + cls) if cls else ""}" id="{sid}-side">\n{inner}\n    </div>'
def cover(i, inner, lab, cls='pcover'):
    return f'    <div class="{cls}" id="{i}" data-label="{lab}">{inner}</div>'
def ans_note(right, reason, wrong):
    # the answer frame's note: the right option and its reason, then each wrong option with its feedback
    return f'{right} is right: {reason} ' + ' '.join(f'{l} ({o}): {f}' for l, o, f in wrong)
GAP = '<span class="gap"></span>'
def chips(xs): return '<p class="chips">' + ''.join(f'<span class="chip"><span>{c}</span></span>' for c in xs) + '</p>'
def bank(xs): return '<p class="bank"><b>Word bank:</b> ' + ' '.join(f'<span>{b}</span>' for b in xs) + '</p>'
def q(t): return f'“{t}”'
# the misconceptions of the lesson sheet, in the blueprint's words (notes only)
MIS = {1: 'Misconception 1, in the blueprint\'s words: "The water is cloudy because bacteria are growing" is an observation. Correction: "Nobody has seen the bacteria. The cloudiness is the observation; the bacteria are an inference that needs a test."',
       2: 'Misconception 2, in the blueprint\'s words: "A scientific theory becomes a law once it has enough evidence." Correction: "A law describes a pattern and a theory explains it. More evidence never turns one into the other."',
       3: 'Misconception 3, in the blueprint\'s words: "A test can prove a hypothesis is true." Correction: "The jar test supports the hypothesis. A later test could always find a case it does not explain."',
       4: 'Misconception 4, in the blueprint\'s words: "A familiar chemical needs no safety equipment." Correction: "Ethanol is highly flammable and causes serious eye irritation, and its Safety Data Sheet calls for eye protection."',
       5: 'Misconception 5, in the blueprint\'s words: "Changing two things at once saves time in an experiment." Correction: "The mission case "Two changes at once" shows the result cannot tell which change caused it."'}
# the captions the animations draw on the canvas (sims-11; plan call 10), quoted in the notes
CAPQ = {'aq': 'Fictional classroom data. The probe shines light through 10 cm of water.', 'jar': 'Fictional classroom data.', 'lab': 'A drawing of a school lab.',
        'ghs': 'Drawn in code, simplified for the screen.', 'sds': 'A sample sheet made for this lesson.', 'lt': 'A model drawn for this lesson. The two colors are two kinds of atoms.'}
# the clicker icons (6.6's), the word icons, the mission icons and the safety-sign key (lesson sprite, new). Colors as the legend and
# plan section 3: observation --accent, inference --e, independent variable --iv, dependent variable --dv, the control group a dashed
# --ink ring; the tank water, the jars' water and the two kinds of atoms the lesson tints; the signs --safe and --warnY (fixed)
SPRITE = '''<svg class="sprite" aria-hidden="true" style="position:absolute;width:0;height:0;overflow:hidden"><defs>
<symbol id="ic-next" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M48 30v40l32-20Z" class="f-acc"/></symbol>
<symbol id="ic-back" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M72 30v40L40 50Z" class="f-acc"/></symbol>
<symbol id="ic-blank" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><rect x="34" y="30" width="52" height="34" rx="4" class="f-ink"/><path d="M52 74h16" class="k-ink" stroke-width="5" stroke-linecap="round"/></symbol>
<symbol id="ic-start" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M30 34v-8h10M90 34v-8H80M30 66v8h10M90 66v8H80" fill="none" class="k-acc" stroke-width="5" stroke-linecap="round"/><path d="M52 38v24l20-12Z" class="f-acc"/></symbol>
<symbol id="ic-obs" viewBox="0 0 160 120"><path d="M12 60C40 22 120 22 148 60C120 98 40 98 12 60Z" class="f-card2 k-ink" stroke-width="5" stroke-linejoin="round"/><circle cx="80" cy="60" r="22" class="f-acc"/><circle cx="80" cy="60" r="9" class="f-ink"/></symbol>
<symbol id="ic-inf" viewBox="0 0 160 120"><path d="M34 76a26 26 0 0 1 8-50a32 32 0 0 1 58-6a28 28 0 0 1 30 48a20 20 0 0 1-22 10Z" class="f-card2 k-ink" stroke-width="5" stroke-linejoin="round"/><circle cx="40" cy="96" r="8" class="f-card2 k-ink" stroke-width="4"/><circle cx="24" cy="112" r="5" class="f-card2 k-ink" stroke-width="3"/><text x="82" y="66" text-anchor="middle" font-size="46" font-weight="700" class="f-e">?</text></symbol>
<symbol id="ic-hyp" viewBox="0 0 160 120"><circle cx="38" cy="58" r="30" class="f-card2 k-ink" stroke-width="5"/><text x="38" y="74" text-anchor="middle" font-size="46" font-weight="700" class="f-ink">?</text><path d="M74 58h30" class="k-ink" stroke-width="6" stroke-linecap="round"/><path d="M100 46l14 12-14 12Z" class="f-ink"/><path d="M124 16h28M130 16v74a8 8 0 0 0 16 0V16" fill="none" class="k-ink" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><path d="M131 62h14v28a7 7 0 0 1-14 0Z" class="f-water"/></symbol>
<symbol id="ic-iv" viewBox="0 0 160 120"><circle cx="80" cy="64" r="40" class="f-card2 k-iv" stroke-width="7"/><path d="M80 64l24-24" class="k-iv" stroke-width="8" stroke-linecap="round"/><circle cx="80" cy="64" r="8" class="f-iv"/><path d="M40 112h80" class="k-ink" stroke-width="4" stroke-linecap="round"/></symbol>
<symbol id="ic-dv" viewBox="0 0 160 120"><path d="M24 92a56 56 0 0 1 112 0Z" class="f-card2 k-dv" stroke-width="7" stroke-linejoin="round"/><path d="M80 92l28-40" class="k-dv" stroke-width="7" stroke-linecap="round"/><path d="M40 92h80" class="k-ink" stroke-width="4"/></symbol>
<symbol id="ic-ctl" viewBox="0 0 160 120"><rect x="56" y="22" width="48" height="78" rx="8" class="f-water k-ink" stroke-width="4"/><rect x="52" y="14" width="56" height="12" rx="3" class="f-ink"/><rect x="40" y="6" width="80" height="108" rx="16" fill="none" class="k-ink" stroke-width="4" stroke-dasharray="10 8"/></symbol>
<symbol id="ic-law" viewBox="0 0 160 120"><rect x="10" y="30" width="56" height="56" rx="8" class="f-card2 k-ink" stroke-width="4"/><rect x="94" y="30" width="56" height="56" rx="8" class="f-card2 k-ink" stroke-width="4"/><path d="M70 52h20M70 66h20" class="k-ink" stroke-width="6" stroke-linecap="round"/></symbol>
<symbol id="ic-theo" viewBox="0 0 160 120"><circle cx="38" cy="44" r="20" class="f-atomA k-ink" stroke-width="4"/><circle cx="38" cy="84" r="20" class="f-atomB k-ink" stroke-width="4"/><path d="M68 64h28" class="k-ink" stroke-width="6" stroke-linecap="round"/><path d="M94 52l14 12-14 12Z" class="f-ink"/><circle cx="126" cy="44" r="20" class="f-atomA k-ink" stroke-width="4"/><circle cx="126" cy="84" r="20" class="f-atomB k-ink" stroke-width="4"/></symbol>
<symbol id="ic-mobs" viewBox="0 0 160 120"><rect x="14" y="24" width="96" height="70" rx="6" class="f-water k-ink" stroke-width="4"/><circle cx="104" cy="58" r="26" class="f-card2 k-ink" stroke-width="6"/><path d="M122 78l24 26" class="k-ink" stroke-width="10" stroke-linecap="round"/></symbol>
<symbol id="ic-mplan" viewBox="0 0 160 120"><rect x="10" y="34" width="30" height="62" rx="5" class="f-water k-ink" stroke-width="4"/><rect x="46" y="34" width="30" height="62" rx="5" class="f-water k-ink" stroke-width="4"/><rect x="82" y="34" width="30" height="62" rx="5" class="f-water k-ink" stroke-width="4"/><rect x="118" y="34" width="30" height="62" rx="5" class="f-water k-ink" stroke-width="4"/><path d="M6 100h148" class="k-ink" stroke-width="5" stroke-linecap="round"/><text x="25" y="26" text-anchor="middle" font-size="22" font-weight="700" class="f-iv">0</text><text x="61" y="26" text-anchor="middle" font-size="22" font-weight="700" class="f-iv">1</text><text x="97" y="26" text-anchor="middle" font-size="22" font-weight="700" class="f-iv">2</text><text x="133" y="26" text-anchor="middle" font-size="22" font-weight="700" class="f-iv">4</text></symbol>
<symbol id="ic-msds" viewBox="0 0 160 120"><path d="M34 8h66l22 22v84H34Z" class="f-card2 k-ink" stroke-width="4" stroke-linejoin="round"/><path d="M78 38l22 22-22 22-22-22Z" fill="#ffffff" stroke="#d8231f" stroke-width="5" stroke-linejoin="round"/><path d="M48 98h60" class="k-ink" stroke-width="4" stroke-linecap="round"/></symbol>
<symbol id="ic-sgreen" viewBox="0 0 40 40"><rect x="3" y="3" width="34" height="34" rx="5" fill="#1f7a4d" stroke="#ffffff" stroke-width="3"/><path d="M20 11v18M11 20h18" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/></symbol>
<symbol id="ic-syellow" viewBox="0 0 40 40"><path d="M20 3 38 36H2Z" fill="#f7c600" stroke="#1a1a1a" stroke-width="3" stroke-linejoin="round"/><path d="M20 14v11" stroke="#1a1a1a" stroke-width="4" stroke-linecap="round"/><circle cx="20" cy="30" r="2.4" fill="#1a1a1a"/></symbol>
</defs></svg>'''

S = []
DQ = 'How can a class find out why the aquarium water turned cloudy?'
DQLONG = '"On Monday the class aquarium was clear; by Friday the water was pale gray. How can a class find out why the aquarium water turned cloudy?"'
CLICKER = ('<b>Clicker.</b> Logitech R800: Next = PageDown, Back = PageUp (while zoomed: exit the zoom), Start/stop = F5 then Escape, Blank = period. '
           'Blank zooms one part of the slide per press, animation first; the press after the last part exits; two fast presses on an unzoomed slide blank the screen. '
           'Mouse: click an option to mark it right or wrong; click the slide number or the section label for the slide list. Laptop: N notes, O overview, T theme, Ctrl+P run-sheet.')
# ---------- 1 cover
S.append(slide('s01','t-cover','Scientific investigations','Lesson 1.1','Reading §1.1',f'''    <div class="card dq reg"><p class="tag">Driving question</p><p>{DQ}</p></div>
    <div class="r800">
      <div class="key">{use('ic-next','Next button')}<b>Next</b><span>next step</span></div>
      <div class="key">{use('ic-back','Back button')}<b>Back</b><span>one step back</span></div>
      <div class="key">{use('ic-blank','Blank button')}<b>Blank</b><span>zoom part by part<br>twice fast: blank</span></div>
      <div class="key">{use('ic-start','Start button')}<b>Start</b><span>full screen</span></div>
    </div>''',
 '<b>Driving question.</b> The slides carry the reading\'s question as written (12 words). The blueprint\'s long form: ' + DQLONG + ' Slide 3 shows the two days; slides 6 to 12 answer the question with a fair test; the exit ticket (slide 24) argues it. '
 '<b>Order.</b> The first lesson of the course: no earlier unit is assumed. Unit 1 runs 1.1 to 1.6: Lesson 1.2 uses the observations of 1.1 to sort matter; 1.4 rounds the conversions of 1.3; 1.5 needs both; 1.6 judges measurements made the 1.4 way. '
 '<b>Periods.</b> Two periods. Period 1 (slides 1 to 13): observations and inferences, data, testable questions, the three kinds of investigation, the jar test\'s variables, one change at a time, the hypothesis and its evidence (objectives 1.1.1, 1.1.2 and the first half of 1.1.3). '
 'Period 2 (slides 14 to 26): laws and theories, lab safety, the Safety Data Sheet and its pictograms, I do, we do, you do, the checkpoints and the exit ticket (the rest of 1.1.3 and 1.1.4). '
 '<b>The aquarium</b> is a classroom scenario, not advice on animal care. The class log and the jar test are fictional classroom data, and every picture of them says so ("Fictional classroom data."). '
 '<b>The Safety Data Sheet</b> on slides 17 and 19 is a sample sheet for ethanol made for this lesson ("A sample sheet made for this lesson."): its GHS classification follows PubChem (CID 702) and its sixteen sections OSHA\'s 29 CFR 1910.1200 Appendix D; it names no supplier. '
 '<b>The pictograms</b> are drawn in code, simplified for the screen. The lab on slide 16 is a drawing of a school lab. The law-and-theory picture on slide 15 is a model drawn for this lesson. No status badges: the deck runs no reaction and no lab activity (the jar test is a planned experiment with fictional data). '
 '<b>Careers</b> (C.4(C)): the reading\'s box is in slide 15\'s notes. '
 '<b>Sources.</b> OpenStax Chemistry 2e, 1.1 (the method); TEA Texas Safety Standards, 2nd ed., pages 4 and 7 (the student rules); OSHA 29 CFR 1910.1200 Appendices C and D (pictograms, signal words, the sixteen sections); NIOSH Pocket Guide (ethanol); BLS Occupational Outlook Handbook (careers). '
 + CLICKER,
 [dict(note='Two periods. Read the driving question aloud; students copy it. Show the four clicker buttons once, so a zoom or a blank screen is on purpose.')]))
# ---------- 2 hook: a phone at lunch (the deck's own everyday model; no chemistry; plan call 3)
HL = [('7:00 a.m. Your phone shows 100%.', None), ('What will it show at lunch?', 'predict'), ('12:00 p.m. The battery shows 20%.', 'noon'),
      ('By noon, the phone also feels warm.', 'warm'), ('Why did it drop so fast? Tell a partner.', 'talk')]
S.append(slide('s02','t-hook','A phone at lunch','Hook','Reading §1.1 opener',f'''    {sim('s02-sim','phone','A phone in portrait with its clock and battery: 7:00 a.m. and 100%; then the clock steps to 12:00 p.m. and the battery drains to 20%; then heat marks and the label feels warm beside the phone.')}
    <div class="stack card band">
''' + '\n'.join(f'      <p class="line" id="s02-l{k}"{(" data-label=" + js(l)) if l else ""}>{t}</p>' for k, (t, l) in enumerate(HL)) + '''
      <div class="anl" id="s02-saw" data-label="what you saw"><p class="tag">What you saw</p><p class="anlt">20% at noon. The phone feels warm.</p></div>
      <div class="anl" id="s02-think" data-label="what you think"><p class="tag">What you think</p><p class="anlt">A game ran all morning. The battery is old.</p></div>
      <p class="line" id="s02-l5" data-label="two different things">What you saw and why it happened are different things.</p>
    </div>''',
 'No chemistry: the deck\'s own everyday model (plan call 3; the reading has no analogy). Every student has an entry: their guesses are inferences; the 20% and the warmth are observations. '
 'Collect the students\' reasons and write two on the board. Slide 6 names the two jobs (observation, inference); the 20% is a number and "warm" is a feeling, and slide 7 comes back to this. Do not test anything yet.',
 [dict(show='s02-l0',stage='s02-sim:am',focus='s02-sim',note='A phone in the morning. Read the clock and the battery aloud: 7:00 a.m., 100%.'),
  dict(hide='s02-l0',show='s02-l1',note='Prediction: what will the battery show at lunch? Hands up with a number. Count; do not judge.'),
  dict(hide='s02-l1',show='s02-l2',stage='s02-sim:noon',note='The clock runs to noon and the battery drains: 12:00 p.m., 20%. Compare with the predictions.'),
  dict(hide='s02-l2',show='s02-l3',stage='s02-sim:warm',note='By noon the phone also feels warm. That is a feeling, not a number: keep it for slide 7.'),
  dict(hide='s02-l3',show='s02-l4',note='Talk for half a minute: why did it drop so fast? Then collect reasons; write two on the board. Every reason is welcome: do not test anything yet.'),
  dict(hide='s02-l4',show='s02-saw',note='What you saw: 20% at noon, and the phone feels warm. Anyone could check these.'),
  dict(hide='s02-saw',show='s02-think',note='What you think: a game ran all morning; the battery is old. These are possible reasons. Each could be wrong.'),
  dict(hide='s02-think',show='s02-l5',note='What you saw and why it happened are different things. Slide 6 gives the two their names: observation and inference.')]))
# ---------- 3 launch: the cloudy aquarium
LL = [(['Day 1, Monday: the class tank is clear.', '25.0 °C. The probe passes 98% of its light.'], None), (['Five days later, will the probe pass more light or less?'], 'predict'),
      (['Day 5, Friday: pale gray water. A white film covers the gravel.', '26.5 °C. Only 71% of the light passes through.'], 'day 5')]
S.append(slide('s03','t-launch','The cloudy aquarium','Launch','Reading §1.1 opener',f'''    {sim('s03-sim','aquarium','The class aquarium on Day 1: clear water, sharp plants at the back, 25.0 °C on the strip thermometer, the light probe passing 98% of its light; then Day 5: the water clouds to pale gray, the back plants blur, a white film forms on the gravel, 26.5 °C and 71%.')}
    <div class="card band lband" id="s03-band"><div class="stack">
''' + '\n'.join(f'      <div class="ll" id="s03-l{k}"{(" data-label=" + js(l)) if l else ""}>' + ''.join(f'<p class="line">{x}</p>' for x in t) + '</div>' for k, (t, l) in enumerate(LL)) + f'''
    </div></div>
    <div class="card dq reg" id="s03-dq" data-label="driving question"><p>{DQ}</p></div>
    <div class="qrow" id="s03-st" data-label="write 60 s"><ol class="frames"><li>I think the water turned cloudy because {GAP}.</li></ol><div class="timer"></div></div>''',
 'The reading\'s opener: "On Monday the class tank was clear. By Friday the water was pale gray. The plants at the back looked blurred. Students had ideas: too much food, a broken filter, or bacteria." The blueprint\'s long driving question: ' + DQLONG + ' '
 'The probe measures the share of its light that passes through 10 cm of tank water (the caption: "' + CAPQ['aq'] + '"). Collect reasons and do not resolve them. ' + MIS[1],
 [dict(show='s03-l0',stage='s03-sim:day1',focus='s03-sim',note='Day 1, Monday: the class tank is clear. Read the readings aloud: 25.0 degrees Celsius; the probe passes 98 percent of its light through 10 cm of water.'),
  dict(hide='s03-l0',show='s03-l1',note='Prediction: five days later, will the probe pass more light or less? Hands up for more, then less. Count; do not judge.'),
  dict(hide='s03-l1',show='s03-l2',stage='s03-sim:day5',note='Day 5, Friday: the water turns pale gray, the plants at the back blur, a white film covers the gravel. 26.5 degrees Celsius; only 71 percent of the light passes through. Compare with the predictions.'),
  dict(hide=['s03-sim','s03-band'],show='s03-dq',note='Read the driving question. Students copy it at the top of the notebook page.'),
  dict(show='s03-st',timer=60,note='Sixty seconds with the starter: I think the water turned cloudy because ____. Collect reasons (the reading\'s students said too much food, a broken filter, or bacteria); do not resolve them. Listen for "bacteria made it cloudy" said as a fact (misconception 1). Slides 6 to 12 answer the question; the exit ticket (slide 24) returns to it.')]))
# ---------- 4 predict now (the anticipation guide's ag1, ag4, ag5 as questions; plan call 5)
def pq(p, n, qt, opts, lab, row=False):
    o = ''.join(f'<li class="opt"><b>{l}</b><span>{t}</span></li>' for l, t in zip('ABC', opts))
    return f'      <div class="card check" id="{p}" data-label="{lab}" data-mode="pick"><p class="tag">Question {n}</p><p class="q">{qt}</p><ol class="opts{"" if row else " col1"}" data-lay="{"row" if row else "col"}">{o}</ol></div>'
Q1 = q('The water is cloudy because bacteria are growing.') + ' Is this an observation?'
Q2 = 'A test turns out as the hypothesis predicted. What does that show?'
Q3 = 'Ethanol is in hand sanitizer. Do you need goggles to pour it?'
QO1 = ['Yes, it is an observation.', 'No, the bacteria part is an inference.']
QO2 = ['The hypothesis is supported, not proven.', 'The hypothesis is proven true.', 'The hypothesis is now a law.']
QO3 = ['No, it is used on skin every day.', 'No, a dust mask is enough.', 'Yes, it can seriously irritate the eyes.']
S.append(slide('s04','t-routine pn','Predict now','Predict','Reading §1.1 Before you read',f'''    <div class="scale lbl" id="s04-sc"><span>A: 1 finger</span><span>B: 2 fingers</span><span>C: 3 fingers</span></div>
    <div class="pnq">
      <div class="stack top">
{pq('s04-q1',1,Q1,QO1,'question 1',row=True)}
{pq('s04-q2',2,Q2,QO2,'question 2')}
{pq('s04-q3',3,Q3,QO3,'question 3')}
      </div>
    </div>''',
 'No answers on this slide. Students keep their letters; slide 24 returns all three answers. A mouse click on an option only highlights it; there is no grading here. '
 'The questions are the reading\'s anticipation guide statements ag1, ag4 and ag5 turned into questions, one each for 1.1.1, 1.1.3 and 1.1.4 (plan call 5). Q2\'s wrong options are ag4\'s claim and u11-s5\'s wrong option; Q3\'s are u11-r12\'s two wrong options. '
 'ag2 ("A good experiment changes only one variable at a time.") is an "agree" statement and is said on slide 11; ag3 (a theory becomes a law) is checkpoint 2\'s and slide 15\'s prediction.',
 [dict(show='s04-q1',note='Hands up: one finger A, two B, three C. Count and write the counts on the board. Do not react. Listen for "it is an observation" (misconception 1).'),
  dict(hide='s04-q1',show='s04-q2',note='Count hands. Listen for "proven true" (misconception 3) and "now a law" (misconception 2).'),
  dict(hide='s04-q2',show='s04-q3',note='Count hands. Listen for "it is used on skin every day" (misconception 4). Keep the counts for slide 24.')]))
# ---------- 5 targets and words
W = [('ic-obs','observation','observación','what you see or measure: what is there, not why'),
     ('ic-inf','inference','inferencia','a possible reason for what you saw; it needs a test'),
     ('ic-hyp','hypothesis','hipótesis','a possible explanation that can be tested, often if-then'),
     ('ic-iv','independent variable','variable independiente','the variable you change on purpose'),
     ('ic-dv','dependent variable','variable dependiente','the variable you measure to see if it responds'),
     ('ic-ctl','control group','grupo de control','the trial that gets no change, for comparing'),
     ('ic-law','scientific law','ley científica','describes a pattern: what happens, not why'),
     ('ic-theo','scientific theory','teoría científica','a well-tested explanation of why patterns happen')]
WIC = {'ic-obs':'an eye with an accent-colored iris','ic-inf':'a thought bubble with a violet question mark','ic-hyp':'the words if and then joined by an arrow',
       'ic-iv':'a dial in orange','ic-dv':'a meter with a needle in blue','ic-ctl':'a jar of water inside a dashed ring',
       'ic-law':'two equal boxes with an equals sign between them','ic-theo':'two pairs of atoms in two tints, rearranged across an arrow'}
wcs = [f'        <div class="wcard" id="s05-w{k+1}">{use(i,"Icon: "+WIC[i],vb="0 0 160 120")}<p class="t">{t} <span class="es">({es})</span></p><p class="m">{m}</p></div>' for k,(i,t,es,m) in enumerate(W)]
ICAN = [('1.1.1','tell observations from inferences, record data and ask testable questions.'),
        ('1.1.2','name the kind of investigation, and the variables and control group of a test.'),
        ('1.1.3','tell hypotheses, laws and theories apart, and explain why theories never become laws.'),
        ('1.1.4','choose safety gear and practices, and find hazards on a Safety Data Sheet.')]
LEG = [('obs','observation','seen or measured'),('inf','inference','a possible reason'),('iv','independent variable','changed'),('dv','dependent variable','measured')]
OTHER13 = [('qualitative data','datos cualitativos'),('quantitative data','datos cuantitativos'),('testable question','pregunta investigable'),
           ('descriptive investigation','investigación descriptiva'),('comparative investigation','investigación comparativa'),('experimental investigation','investigación experimental'),
           ('controlled variable','variable controlada'),('law of conservation of mass','ley de conservación de la masa'),('Safety Data Sheet','hoja de datos de seguridad'),
           ('hazard pictogram','pictograma de peligro'),('signal word','palabra de advertencia'),('prediction','predicción'),('evidence','evidencia')]
S.append(slide('s05','t-words','Targets and words','Targets','Reading §1.1 Vocabulary',f'''    <div class="stack">
      <div class="card" id="s05-ican" data-label="targets"><p class="tag">I can</p><ul class="ican">
''' + '\n'.join(f'        <li id="s05-t{k+1}"><b>{a}</b><span id="s05-ts{k+1}">{b}</span></li>' for k, (a, b) in enumerate(ICAN)) + f'''</ul><p class="icnote">Write each one in your notebook.</p></div>
      <div class="words" id="s05-wa" data-label="words 1 to 4">
{chr(10).join(wcs[:4])}
      </div>
      <div class="words" id="s05-wb" data-label="words 5 to 8">
{chr(10).join(wcs[4:])}
      </div>
    </div>
    <div class="legend" id="s05-leg" data-label="color code">''' + ''.join(f'<span><i class="lg lg-{c}"></i><b class="r-{c}">{a}</b> ({b})</span>' for c, a, b in LEG) + '''</div>''',
 'The Unit 1 color code, the four legend entries word for word: observation in the accent color, inference violet, the independent variable orange, the dependent variable blue (plan section 3). '
 'Controlled variables are gray with an "=" mark; the control group has a dashed ink ring. Roles get colors, values never do: every number stays ink. The safety signs and the pictograms keep their real-world colors (slide 16 prints their key). '
 'Spanish cognates from the reading\'s glossary. The other thirteen terms of the glossary appear on their slides with the plain word first and the term once, without Spanish (plan call 14); their Spanish, to say aloud: '
 + '; '.join(f'{a} ({b})' for a, b in OTHER13) + '.',
 [dict(show=['s05-ican','s05-t1','s05-t2'],note='Read the first two targets. Students copy 1.1.1 and 1.1.2. They rate themselves on slide 25.'),
  dict(hide=['s05-ts1','s05-ts2'],show=['s05-t3','s05-t4'],cls={'s05-t1':'adone','s05-t2':'adone'},note='The first two shrink to their numbers. Read 1.1.3 and 1.1.4; students copy them.'),
  dict(hide='s05-ican',show=['s05-wa','s05-leg'],note='Choral reading: the English term, then the Spanish cognate. Observation: what you see or measure. Inference: a possible reason that needs a test. Hypothesis: a testable explanation, often if-then. Independent variable: the one you change on purpose. The legend: each role keeps its color all lesson.'),
  dict(hide='s05-wa',show='s05-wb',note='Dependent variable: the one you measure. Control group: the trial that gets no change. Scientific law: describes a pattern. Scientific theory: explains why patterns happen.')]))
# an answer line: the letter (a label, as the option's badge) and the reason
def A_(l, reason): return f'<b class="k">{l}.</b> {reason}'
def CK(p, right): return {f'{p}-{right.lower()}': 'right', f'{p}-check': 'done'}
# an answer frame past the 35-word budget: the stem steps back (6.6), and where that is not enough the wrong options keep only their
# letters (wrongs: the option ids whose text steps back)
def wrongs(p, right, n=3): return [f'{p}-{l}t' for l in 'abc'[:n] if l != right.lower()]
THREAD1 = 'From what we see to a fair test.'
THREAD2 = 'Test fairly, and work safely.'
# ---------- 6 what we see, what we think (wide; day5 beside the side column; the bins one entry per press; the check alone in the band)
AQUA = [('The water is pale gray, and the plants at the back look blurred.','obs','It reports only what can be seen.'),
        ('The fish were probably given too much food this week.','inf','It is a guess at a cause. It needs a test.'),
        ('The thermometer reads 26.5 °C.','obs','It is an instrument reading with a unit.'),
        ('The filter has stopped working.','inf','It is an explanation that could be wrong. Checking the filter would test it.')]
pend = ''.join(f'<p class="ent" id="s06-n{k+1}" data-label="next entry">{t}</p>' for k, (t, b, w) in enumerate(AQUA))
def ents(b): return ''.join(f'<p class="ent" id="s06-e{k+1}" data-label="sort the next entry">{t}</p>' for k, (t, bb, w) in enumerate(AQUA) if bb == b)
S.append(slide('s06','t-concept wide','What we see, what we think','Observations','Reading §1.1.1',f'''    {sim('s06-sim','aquarium','The class aquarium on Day 5: pale gray water, the plants at the back blurred, a white film on the gravel, 26.5 °C on the strip thermometer, the light probe passing 71% of its light.')}
    <div class="ptrow ckb" id="s06-ckb" data-label="check">
{check('s06', q('A white film covers the gravel.') + ' Is this an observation or an inference?', ['An inference','An observation'], False, A_('B','It reports what is seen, with no explanation.'), 'B',
  ['It says what is seen and explains nothing. An inference would be a cause, such as “bacteria made the film”.', 'Correct. It reports what is seen, with no explanation.'])}
    </div>
''' + side('s06', '\n'.join([predict('s06-pr', q('Bacteria are growing in the water.') + ' Has anyone seen bacteria in the tank?'),
  rulecard('s06-rule', ['What you see or measure is an observation. It says what is there, not why.', 'A possible reason is an inference. It can be wrong, so it needs a test.']),
  f'      <div class="card bins" id="s06-bins" data-label="sort" data-zoom="none"><p class="tag">Observation or inference?</p><div class="pend" data-zoom="entry" data-label="the entry to sort">{pend}</div><div class="bcols"><div class="bin b-obs" data-zoom="bin" data-label="the Observation bin"><p class="binh">Observation</p>{ents("obs")}</div><div class="bin b-inf" data-zoom="bin" data-label="the Inference bin"><p class="binh">Inference</p>{ents("inf")}</div></div></div>'])),
 'The reading\'s §1.1.1: "An investigation starts with an observation. You get it with your senses or with a tool." "An inference is a possible reason for what you saw. \'Bacteria are growing\' is an inference. Nobody has seen the bacteria. An inference can be wrong. It needs a test." '
 'The bank\'s u11-r1 is said, not asked: "The water is pale gray, and the far wall of the tank looks blurred." is the observation; "Bacteria are growing in the water." and "The fish were given too much food." are inferences. u11-r2: "The water is cloudy, so the filter must be broken." The second part is an inference, and it could be wrong until it is tested: a filter that runs normally would show it is wrong. '
 'The four sorted entries are the reading\'s sorter (SORTS.aqua); the film is the check\'s subject and is never sorted before it. Predict now question 1 is answered here. The thread: what we see comes first; a fair test starts from it.',
 [dict(show=['s06-pr','s06-side'],stage='s06-sim:day5',focus='s06-sim',note='Day 5 again, at rest. Prediction: "Bacteria are growing in the water." Has anyone seen bacteria in the tank? Hands up for yes, then no. Listen for "the bacteria made it cloudy" said as a fact. ' + MIS[1]),
  dict(hide='s06-pr',show='s06-rule',note='Students copy the rule card: what you see or measure is an observation; it says what is there, not why. A possible reason is an inference; it can be wrong, so it needs a test. The prediction\'s answer: nobody has seen bacteria, so "bacteria are growing" is an inference.'),
  dict(hide='s06-rule',show=['s06-n1','s06-bins'],note='The sort. Read the entry aloud, then ask: observation or inference? Hands up, then press.'),
  dict(hide='s06-n1',show=['s06-e1','s06-n2'],note=f'"{AQUA[0][0]}" Observation: {AQUA[0][2]} Ask about the next entry before the press.'),
  dict(hide='s06-n2',show=['s06-e2','s06-n3'],note=f'"{AQUA[1][0]}" Inference: {AQUA[1][2]}'),
  dict(hide='s06-n3',show=['s06-e3','s06-n4'],note=f'"{AQUA[2][0]}" Observation: {AQUA[2][2]}'),
  dict(hide='s06-n4',show='s06-e4',note=f'"{AQUA[3][0]}" Inference: {AQUA[3][2]}'),
  dict(hide='s06-side',show=['s06-check','s06-ckb'],note='Hands up for A or B. The check stands alone: the rule card and the bins step back; its subject is in the question.'),
  dict(show='s06-ans',cls=CK('s06','B'),note=ans_note('B','an observation. It reports what is seen, with no explanation.',[('A','an inference','it says what is seen and explains nothing. An inference would be a cause, such as "bacteria made the film".')]))]))
# ---------- 7 words or numbers (the log table left, 58/42; the column right one card at a time; the check alone)
LOGR = [('1','25.0','98','clear','none'),('3','25.8','86','slightly hazy','none'),('5','26.5','71','pale gray; white film on gravel','slightly sour')]
S.append(slide('s07','t-concept wide w58l','Words or numbers','Observations','Reading §1.1.1',f'''    <div class="card logc" id="s07-log" data-label="class log" data-zoom="none"><p class="tag">Class log</p>
      <table class="tbl log" id="s07-tbl"><thead><tr><th>Day</th><th>Temperature (°C)</th><th>Light passing through (%)</th><th>Appearance</th><th>Smell</th></tr></thead><tbody>
''' + '\n'.join(f'        <tr id="s07-r{k+1}" data-label="Day {r[0]}">' + ''.join(f'<td>{c}</td>' for c in r) + '</tr>' for k, r in enumerate(LOGR)) + '''
      </tbody></table>
      <p class="simcap lbl" data-zoom="caption">Fictional classroom data.</p></div>
    <div class="col acc s07c" id="s07-side">
''' + '\n'.join([card('s07-c1', 'The class log', ['The class kept a log as a table.', 'Each row is one day. The unit is in the heading.'], 'the log'),
  predict('s07-th', 'Which columns use words? Which use numbers with units?', 'think', ''),
  rulecard('s07-rule', ['Data in words, like a color or a smell, are qualitative.', 'Numbers, like a count of 3 yellow leaves, are quantitative.', 'A measured number with no unit is not a measurement.']),
  check('s07', 'Which entry in the class log is quantitative data?', ['The water smells slightly sour.', 'The water is cloudier than on Day 1.', 'Water temperature: 26.5 °C'], True,
        A_('C','Quantitative data are numbers with units, here from a thermometer.'), 'C',
        ['A smell described in words is qualitative data. Quantitative data have a number and a unit.', 'This compares in words, with no number or unit, so it is qualitative. A light probe reading would make it quantitative.', 'Correct. Quantitative data are numbers with units, here from a thermometer.'])]) + '''
    </div>''',
 'The reading\'s §1.1.1: "There are two kinds of data. Qualitative data use words, like a color or a smell. Quantitative data are numbers, like 26.5 °C or 3 yellow leaves. Most need a tool. A measured number with no unit is not a measurement." '
 'The class log is the reading\'s table, fictional classroom data: "A light probe measured how much of its beam passed through 10 cm of tank water." A table organizes the data: one row per day, one column per kind of observation, the unit in the heading (C.1(F)). Most quantitative data come from an instrument. '
 'The hook\'s phone again: the 20% is quantitative, "feels warm" is qualitative. The reading\'s second sorter (SORTS.qq), said aloud: "Water temperature: 26.5 °C" quantitative; "The water smells slightly sour." qualitative; "Light passing through: 71%" quantitative; "A white film covers the gravel." qualitative; "Water added this week: 2.0 L" quantitative; "The water is cloudier than on Day 1." qualitative (a light probe would turn it into a number). '
 'The check is u11-r3; its option B uses the sorter\'s wording "than on Day 1" (plan call 4). The thread: what we see can be written in words or in numbers.',
 [dict(show=['s07-c1','s07-log'],note='The class log. The class kept a log as a table: each row is one day, each column one kind of observation, and the unit is in the heading. Read the headings aloud: degrees Celsius, percent of the light.'),
  dict(show='s07-r1',note='Day 1: 25.0 °C, 98 percent, clear, no smell.'),
  dict(show='s07-r2',note='Day 3: 25.8 °C, 86 percent, slightly hazy, no smell.'),
  dict(show='s07-r3',note='Day 5: 26.5 °C, 71 percent, pale gray with a white film on the gravel, slightly sour.'),
  dict(hide='s07-c1',show='s07-th',note='Think: which columns use words? Which use numbers with units? Partners point at the columns. The phone on slide 2: the 20% is a number, "warm" is a feeling.'),
  dict(hide='s07-th',show='s07-rule',note='Students copy the rule card: data in words, like a color or a smell, are qualitative; numbers, like a count of 3 yellow leaves, are quantitative. A measured number with no unit is not a measurement.'),
  dict(hide='s07-rule',show='s07-check',note='Hands up for A, B or C. The check stands alone: the rule card steps back; the log stays as its subject.'),
  dict(show='s07-ans',cls=CK('s07','C'),note=ans_note('C','water temperature: 26.5 °C. Quantitative data are numbers with units, here from a thermometer.',[('A','the sour smell','a smell described in words is qualitative data. Quantitative data have a number and a unit.'),('B','cloudier than on Day 1','this compares in words, with no number or unit, so it is qualitative. A light probe reading would make it quantitative.')]))]))
# ---------- 8 a question a test can answer (wide; day5, then ask on the answer frame)
S.append(slide('s08','t-concept wide','A question a test can answer','Observations','Reading §1.1.1',f'''    {sim('s08-sim','aquarium','The class aquarium on Day 5: pale gray water, 26.5 °C, the light probe passing 71% of its light; on the answer, a food container at the top of the tank tagged change: the food and the probe tagged measure: the light.')}
''' + side('s08', '\n'.join([card('s08-c1', 'Questions', 'Seeing something leads to questions.', 'questions'),
  predict('s08-pr', q('Is cloudy water bad?') + ' Could a test answer that?'),
  rulecard('s08-rule', ['A testable question names something to change or measure.', q('Bad') + ' has no measurement, so no test can answer it.']),
  check('s08', 'Which question can an investigation answer?', ['Does more fish food reduce the light passing through the water?', 'Is the tank pretty?', 'What is the best kind of fish?'], True,
        A_('A','It names a change and a measurement.'), 'A',
        ['Correct. It names a change and a measurement.', '“Pretty” is an opinion. No measurement can settle it.', 'This asks for an opinion, and it is too broad to test. A testable question names one change and one measurement.']),
  f'      <div class="card thread" id="s08-th" data-label="the thread"><p class="tag">The thread</p><p class="line">{THREAD1}</p></div>'])),
 'The reading\'s §1.1.1: "Seeing something leads to questions. Some questions can be tested. A testable question names something to change or measure. \'Is cloudy water bad?\' cannot be tested." '
 'The bank\'s u11-r4 is said, not asked: "Does adding more fish food to tank water make less light pass through it after two days?" is testable (one change, one measurement); "Why is the aquarium so ugly?" is not ("Ugly" is an opinion); "Is cloudy water bad?" is not ("Bad" is not defined). '
 'The check is u11-s2 (its option C drops "in a class", plan call 4). The mission "Observe and question" practises this. The thread: from what we see to a question a fair test can answer.',
 [dict(show='s08-c1',stage='s08-sim:day5',focus='s08-sim',note='Day 5. Seeing something leads to questions. Ask: what questions does this tank raise? Collect three.'),
  dict(hide='s08-c1',show='s08-pr',note='Prediction: "Is cloudy water bad?" Could a test answer that? Hands up for yes, then no. Collect one reason each way.'),
  dict(hide='s08-pr',show='s08-rule',note='Students copy the rule card: a testable question names something to change or measure. "Bad" has no measurement, so no test can answer it. The prediction\'s answer: no.'),
  dict(hide='s08-rule',show='s08-check',note='Hands up for A, B or C. The check stands alone: the rule card steps back.'),
  dict(show='s08-ans',stage='s08-sim:ask',cls=CK('s08','A'),note=ans_note('A','it names a change and a measurement. The picture marks both: change the food, measure the light.',[('B','is the tank pretty','"Pretty" is an opinion. No measurement can settle it.'),('C','the best kind of fish','this asks for an opinion, and it is too broad to test. A testable question names one change and one measurement.')])),
  dict(hide='s08-check',show='s08-th',note='The thread of period 1, said together: from what we see to a fair test. Slide 9 chooses the test.')]))
# ---------- 9 three kinds of investigation (the prediction covers the body; the studies beside the column; the check alone in the band)
KR = [('Descriptive','observes and records what is there. Log one tank each morning.','desc'),('Comparative','compares groups that already differ. Five tanks, five filters.','comp'),
      ('Experimental','changes one variable on purpose. Four jars, different amounts of food.','exp')]
S.append(slide('s09','t-concept wide','Three kinds of investigation','Investigations','Reading §1.1.2',f'''{cover('s09-cv', predict('s09-pr','To show that food clouds the water, what study would you run?'), 'predict')}
    {sim('s09-sim','studies','The reading\'s three kinds of investigation, one picture each: descriptive, one tank beside a calendar marked every morning and a notebook; comparative, five small tanks, each with a different filter; experimental, four jars with 0, 1, 2 and 4 pinches of food.')}
    <div class="ptrow ckb" id="s09-ckb" data-label="check">
{check('s09', 'A team samples a pond, a creek and a lake on one day. It compares how clear each is. Which kind of investigation is it?', ['Descriptive','Comparative','Experimental'], False,
       A_('B','It compares places that already differ, and nothing is changed.'), 'B',
       ['It compares three places, so it is comparative.', 'Correct. It compares places that already differ, and nothing is changed.', 'No variable is changed on purpose, so it is not experimental.'])}
    </div>
''' + side('s09', '\n'.join(['      <div class="card kinds" id="s09-kinds" data-label="three kinds"><p class="tag">Three kinds of investigation</p>' + ''.join(f'<p class="kr" id="s09-k{k+1}" data-label="{a.lower()}"><b>{a}:</b> {b}</p>' for k, (a, b, c) in enumerate(KR)) + '</div>',
  rulecard('s09-rule', ['Ask two questions. Is anything compared? Is anything changed on purpose?', 'Only an experiment can show a cause.'])])),
 'The reading\'s §1.1.2: "There are three kinds of investigation. They differ in two ways. Is anything compared? Is anything changed on purpose? Pick the kind that fits the question." The cards are the reading\'s table, cut: descriptive "Observes and records what is there" (log one tank\'s temperature and clearness each morning); comparative "Compares groups or places that already differ" (measure the clearness of five tanks with different filters); experimental "Changes one variable on purpose and measures the result" (give four jars of tank water different amounts of food). '
 '"Only an experiment can show a cause. A comparative study can find a pattern. But the groups may differ in other ways too." The bank\'s u11-r5 (one tank every morning for two weeks: descriptive) and u11-r6 (five tanks that already have different filters: comparative, not experimental, because no one changed the filters on purpose) are said, not asked. '
 'The check is u11-s3, its stem split and "water from" dropped (plan call 4). The thread: to find a cause, the fair test is an experiment.',
 [dict(show=['s09-pr','s09-cv'],note='Prediction: to show that food clouds the water, what study would you run? Students write one line. Collect two answers; do not judge.'),
  dict(hide='s09-cv',show=['s09-k1','s09-kinds','s09-sim','s09-side'],stage='s09-sim:desc',focus='s09-sim',note='Descriptive: it observes and records what is there. The class logs one tank each morning. Nothing is compared and nothing is changed.'),
  dict(show='s09-k2',stage='s09-sim:comp',note='Comparative: it compares groups that already differ. Five tanks with five different filters. No one changed the filters on purpose. "A comparative study can find a pattern. But the groups may differ in other ways too."'),
  dict(show='s09-k3',stage='s09-sim:exp',note='Experimental: it changes one variable on purpose. Four jars get different amounts of food. The prediction\'s answer: to show a cause, run an experiment.'),
  dict(hide='s09-kinds',show='s09-rule',note='Students copy the rule card: ask two questions. Is anything compared? Is anything changed on purpose? Only an experiment can show a cause.'),
  dict(hide='s09-side',show=['s09-check','s09-ckb'],note='Hands up for A, B or C. The check stands alone in the band: the cards and the rule step back.'),
  dict(hide='s09-q',show='s09-ans',cls=CK('s09','B'),note='The stem steps back for the answer (the 35-word budget). ' + ans_note('B','comparative. It compares places that already differ, and nothing is changed.',[('A','descriptive','it compares three places, so it is comparative.'),('C','experimental','no variable is changed on purpose, so it is not experimental.')]))]))
# ---------- 10 the jar test (wide; the stages build the roles; the check back at setup, so no role label names its options)
S.append(slide('s10','t-concept wide','The jar test','Investigations','Reading §1.1.2',f'''    {sim('s10-sim','jarTest','The jar test: four jars of 500 mL of clean tank water on one shelf with 0, 1, 2 and 4 pinches of food; then the pinch chips marked as the independent variable; then one light probe on a jar, the dependent variable, light passing through; then the controlled variables, each with an equals mark; then the no-food jar ringed as the control group.')}
''' + side('s10', '\n'.join([card('s10-c1', 'The jar test', ['Four jars each hold 500 mL of clean tank water.', 'They get 0, 1, 2 or 4 pinches of food.'], 'the jar test'),
  predict('s10-pr', 'What does the class change on purpose?'),
  rulecard('s10-iv', ['The independent variable is the one you change on purpose.'], 'Independent variable', 'r-ivc'),
  rulecard('s10-dv', ['The dependent variable is the one you measure.'], 'Dependent variable', 'r-dvc'),
  card('s10-c2', 'Controlled variables', 'Controlled variables stay the same in every jar.', 'controlled variables'),
  card('s10-c3', 'Control group', ['The jar with no food is the control group.', 'The other jars are compared with it.'], 'control group'),
  check('s10', 'In the jar test, which is a controlled variable?', ['The temperature of the jars', 'The pinches of food', 'The light probe reading'], True,
        A_('A','It is kept the same so that only the food differs.'), 'A',
        ['Correct. It is kept the same so that only the food differs.', 'That is the independent variable, the one changed on purpose.', 'That is the dependent variable, the one measured.'])])),
 'The reading\'s §1.1.2: "The class planned the jar test. Four jars each hold 500 mL of clean tank water. They get 0, 1, 2 or 4 pinches of food. After two days, a light probe measures each jar." "The independent variable is the one you change on purpose. Here it is the food. The dependent variable is the one you measure. Here it is the light. Controlled variables stay the same in every jar, like the volume of water and the place." '
 '"The jar with no food is the control group. It gets no change. The other jars are compared with it." The reading\'s variables sorter (SORTS.jar), said aloud: pinches of fish food added, independent; light passing through after two days, dependent; the volume of water (500 mL), where the jars stand (the same shelf, out of the sun), the kind of fish food and the time before the reading (two days), controlled. '
 'The colors are the legend\'s: the independent variable orange, the dependent variable blue, controlled variables gray with "=". The bank\'s u11-r7 (the independent variable is the number of pinches; the light is the dependent variable; the volume is controlled) and u11-r8 (the control group is the jar with no food; not the 4-pinch jar, which has the largest change; not "the jar that ends up cloudiest": the control is chosen before the test, not by its result) are said, not asked. '
 'The check is u11-s4; on its frame the picture returns to the plain setup, so no role label names options A and B. The thread: a fair test changes one thing.',
 [dict(show='s10-c1',stage='s10-sim:setup',focus='s10-sim',note='The jar test, planned by the class: four jars each hold 500 mL of clean tank water; they get 0, 1, 2 or 4 pinches of food. After two days, a light probe measures each jar.'),
  dict(hide='s10-c1',show='s10-pr',note='Prediction: what does the class change on purpose? Students say it to a partner, then hands up.'),
  dict(hide='s10-pr',show='s10-iv',stage='s10-sim:iv',note='Students copy the rule card: the independent variable is the one you change on purpose. Here it is the food: the pinch chips turn orange. The prediction\'s answer.'),
  dict(hide='s10-iv',show='s10-dv',stage='s10-sim:dv',note='The dependent variable is the one you measure. Here it is the light passing through, read by one probe: blue.'),
  dict(hide='s10-dv',show='s10-c2',stage='s10-sim:ctrl',note='Controlled variables stay the same in every jar: 500 mL each, the same shelf out of the sun, the same kind of food, two days. Each carries an "=" mark.'),
  dict(hide='s10-c2',show='s10-c3',stage='s10-sim:control',note='The jar with no food is the control group: it gets no change, and the other jars are compared with it. The dashed ring marks it. It is chosen before the test (u11-r8).'),
  dict(hide='s10-c3',show='s10-check',stage='s10-sim:setup',note='Hands up for A, B or C. The check stands alone: the cards step back and the picture returns to the plain setup, with no role labels.'),
  dict(show='s10-ans',stage='s10-sim:control',cls=CK('s10','A'),note=ans_note('A','the temperature of the jars. It is kept the same so that only the food differs.',[('B','the pinches of food','that is the independent variable, the one changed on purpose.'),('C','the light probe reading','that is the dependent variable, the one measured.')]))]))
# ---------- 11 a jar on the windowsill (wide; window, then sun plays; the rule card holds "more food and more sun"; the check alone)
S.append(slide('s11','t-concept wide','A jar on the windowsill','Investigations','Reading §1.1.2',f'''    {sim('s11-sim','jarTest','The jar test on its shelf in the shade, a sunny window at the right with its sill; then the 4-pinch jar moves off the shelf onto the sunny windowsill.')}
''' + side('s11', '\n'.join([card('s11-c1', 'The windowsill', 'One group moves jar 4 to a sunny windowsill.', 'the windowsill'),
  predict('s11-pr', 'Suppose jar 4 changes the most. Was it the food or the sun?'),
  rulecard('s11-rule', ['Jar 4 now gets more food and more sun.', 'Change one thing at a time.', 'If two things change, you cannot tell which caused the result.']),
  check('s11', 'Why does the sunny windowsill weaken the jar test?', ['The windowsill jar becomes the control.', 'It does not; the probe still works.', 'Light and warmth now differ too, so the food may not explain it.'], True,
        A_('C','Every variable except the food must stay the same in all jars.'), 'C',
        ['The control gets no food. The problem is that light and warmth now differ too.', 'The probe measures well, but the jars now differ in two ways. The test can no longer show which one caused a change.', 'Correct. Every variable except the food must stay the same in all jars.'])])),
 'The reading\'s §1.1.2: "Change one thing at a time. If two things change, you cannot tell which one caused the result." No frame says which jar ends up cloudiest: slide 12 predicts that, and no source gives a windowsill result. '
 'The check is u11-r9, its stem and options cut to keep the check frame at 35 words (plan call 4): the bank\'s "either one, not the food, could explain a difference" is kept as "so the food may not explain it". ' + MIS[5] + ' '
 'The anticipation guide\'s ag2 ("A good experiment changes only one variable at a time.") is true: agree. "If two things change at once, the result cannot show which one caused it." The thread: a fair test stays fair only if one thing changes.',
 [dict(show='s11-c1',stage='s11-sim:window',focus='s11-sim',note='The same jar test. One group moves jar 4, the 4-pinch jar, to a sunny windowsill. The other jars stay on the shaded shelf.'),
  dict(stage='s11-sim:sun',label='jar 4 moves',note='Jar 4 moves onto the sill. Ask: what is different for jar 4 now?'),
  dict(hide='s11-c1',show='s11-pr',note='Prediction: suppose jar 4 changes the most. Was it the food or the sun? Hands up for the food, the sun, or cannot tell. Count; do not judge.'),
  dict(hide='s11-pr',show='s11-rule',note='Students copy the rule card: jar 4 now gets more food and more sun. Change one thing at a time. If two things change, you cannot tell which caused the result. The prediction\'s answer: you cannot tell. The anticipation guide\'s ag2 is true: a good experiment changes only one variable at a time.'),
  dict(hide='s11-rule',show='s11-check',note='Hands up for A, B or C. The check stands alone: the rule card steps back; the picture stays with jar 4 on the sill.'),
  dict(hide=['s11-q','s11-at','s11-bt'],show='s11-ans',cls=CK('s11','C'),note='The stem and the wrong options\' words step back for the answer (the 35-word budget); their letters stay. ' + ans_note('C','light and warmth now differ too, so the food may not explain it. Every variable except the food must stay the same in all jars.',[('A','the windowsill jar becomes the control','the control gets no food. The problem is that light and warmth now differ too.'),('B','it does not; the probe still works','the probe measures well, but the jars now differ in two ways. The test can no longer show which one caused a change.')]) + ' ' + MIS[5])]))
# ---------- 12 hypotheses and evidence (wide; control, then days plays, then the results and the trend; the check alone)
S.append(slide('s12','t-concept wide','Hypotheses and evidence','Evidence','Reading §1.1.3',f'''    {sim('s12-sim','jarTest','The jar test with the no-food jar ringed as the control group; then a two-day clock turns and the jars cloud by their food; then the light passing through after two days, 97%, 90%, 82% and 64%, with a bar under each; then an arrow under the bars and the chip more food, less light.')}
''' + side('s12', '\n'.join([rulecard('s12-rule1', ['A hypothesis is a possible reason that can be tested.', 'It is often an if-then sentence.']),
  card('s12-c1', 'Hypothesis', 'If extra food clouds the water, then more food will let less light through.', 'the hypothesis'),
  card('s12-c2', 'Prediction', 'The “then” part is a prediction.', 'prediction'),
  predict('s12-pr', 'After two days, which jar will pass the least light?'),
  card('s12-c3', 'Results', 'Light passing through after two days: 97%, 90%, 82%, 64%.', 'results'),
  card('s12-c4', 'Evidence', ['More food let less light through, as predicted.', 'The results are evidence for the hypothesis.'], 'evidence'),
  rulecard('s12-rule2', ['The results support the hypothesis. They do not prove it.', 'Another reason might also fit.', 'If the light had not changed, the hypothesis would be wrong.']),
  check('s12', 'Which statement about a hypothesis is right?', ['Once supported, it becomes a law.', 'A test can support it or show it wrong, but never prove it.', 'It does not need to be testable.'], True,
        A_('B','A later test could always find a case it does not explain.'), 'B',
        ['A supported hypothesis is still a hypothesis. A law describes a pattern; it is not a promoted hypothesis.', 'Correct. A later test could always find a case it does not explain.', 'It must be testable, or no evidence could support it or rule it out.'])])),
 'The reading\'s §1.1.3: "A hypothesis is a possible reason that can be tested. It is often an if-then sentence. \'If extra food clouds the water, then more food will let less light through.\' The \'then\' part is a prediction. It says what you expect to see." '
 'The results are the reading\'s fictional data: pinches of food 0 (control), 1, 2, 4; light passing through after two days 97, 90, 82, 64 percent. "More food let less light through. That is what the hypothesis predicted. The results are evidence." "The results support the hypothesis. They do not prove it. Another reason might also fit. A later test might not fit. If the light had not changed, the hypothesis would be wrong." '
 '<b>Engineering design</b> (C.1(B)\'s second clause; plan call 13), in the reading\'s words: "Engineering designs solutions to problems. The class could design a feeding plan. They test it on the tank for two weeks. They change it if the water clouds again. A design is judged by how well it works." Objective 1.1.2 names no design, so nothing on screen assesses it. '
 + MIS[3] + ' Predict now question 2 is answered here. The check is u11-s5 (its option C drops "A hypothesis" and "ever", plan call 4). The thread: the fair test gives evidence; period 1 ends on slide 13.',
 [dict(show='s12-rule1',stage='s12-sim:control',focus='s12-sim',note='The jar test again, the control group ringed. Students copy the rule card: a hypothesis is a possible reason that can be tested. It is often an if-then sentence.'),
  dict(hide='s12-rule1',show='s12-c1',note='The class\'s hypothesis: if extra food clouds the water, then more food will let less light through.'),
  dict(hide='s12-c1',show='s12-c2',note='The "then" part is a prediction: it says what you expect to see.'),
  dict(hide='s12-c2',show='s12-pr',note='Prediction: after two days, which jar will pass the least light? Hands up for jar 1, 2, 3 or 4 (0, 1, 2 or 4 pinches). Count; do not judge.'),
  dict(stage='s12-sim:days',label='two days',note='Two days pass: the jars cloud by their food. No readings yet.'),
  dict(hide='s12-pr',show='s12-c3',stage='s12-sim:results',note='The light probe readings after two days: 97, 90, 82 and 64 percent. The 4-pinch jar passes the least light: compare with the predictions. These are fictional classroom data.'),
  dict(hide='s12-c3',show='s12-c4',stage='s12-sim:trend',note='More food let less light through, as predicted. The results are evidence for the hypothesis.'),
  dict(hide='s12-c4',show='s12-rule2',note='Students copy the rule card: the results support the hypothesis; they do not prove it. Another reason might also fit. If the light had not changed, the hypothesis would be wrong. Listen for "the test proved it" (misconception 3).'),
  dict(hide='s12-rule2',show='s12-check',note='Hands up for A, B or C. The check stands alone: the rule card steps back.'),
  dict(hide=['s12-q','s12-at','s12-ct'],show='s12-ans',cls=CK('s12','B'),note='The stem and the wrong options\' words step back for the answer (the 35-word budget); their letters stay. ' + ans_note('B','a test can support it or show it wrong, but never prove it. A later test could always find a case it does not explain.',[('A','once supported, it becomes a law','a supported hypothesis is still a hypothesis. A law describes a pattern; it is not a promoted hypothesis.'),('C','it does not need to be testable','it must be testable, or no evidence could support it or rule it out.')]))]))
# ---------- 13 one picture: a fair test (t-summary tfill: the reading's "How the method works" as a loop of five steps, one per press;
# the band under it holds the thread line, then the write step)
LOOP = [('1. Observe', '<span class="rtag r-obs">observation</span>', 'pale gray water; 71% of the light'),
        ('2. Ask', '', 'Does more food let less light through?'),
        ('3. Hypothesis', '<span class="rtag r-inf">a possible reason</span>', 'more food, less light'),
        ('4. Test one change', '', '<span class="chip c-iv"><span>change: food</span></span><span class="chip c-dv"><span>measure: light</span></span><span class="chip c-eq"><span>= volume, place, time</span></span><span class="chip c-ctl"><span>control group: no food</span></span>'),
        ('5. Support or reject', '<span class="rtag r-sup">supported</span>', 'more food: 97% down to 64%')]
def lstep(k):
    # the five cards and their headings stand from frame 0; a press fills one card's body (its tag chip s13-tN and its line s13-xN)
    a, t, x = LOOP[k]
    body = f'<span class="lex chips">{x}</span>' if k == 3 else f'<span class="lex">{x}</span>'
    t = t.replace('<span class="rtag', f'<span id="s13-t{k+1}" class="rtag', 1) if t else ''
    return f'<div class="lstep l{k+1}" id="s13-l{k+1}" data-label="step {k+1}" data-zoom="step"><p class="lh"><b class="k">{a}</b>{(" " + t) if t else ""}</p><p class="lbl" id="s13-x{k+1}" data-label="step {k+1}">{body}</p></div>'
def lfill(k):
    # the ids a press shows to fill step k's body: its line first (the cue names it), then its tag chip
    return [f's13-x{k}'] + ([f's13-t{k}'] if LOOP[k-1][1] else [])
S.append(slide('s13','t-summary tfill','One picture: a fair test','Summary','Reading Review',f'''    <div class="card loop" id="s13-loop" data-label="the method" data-zoom="none"><div class="lgrid">
      {lstep(0)}<span class="larr ar-r a12" id="s13-a2" aria-hidden="true">→</span>{lstep(1)}<span class="larr ar-r a23" id="s13-a3" aria-hidden="true">→</span>{lstep(2)}
      <p class="lup lbl" id="s13-lp" data-label="the loop" data-zoom="step"><span class="larr" aria-hidden="true">↑</span> Share it. Others repeat the test.</p><span class="larr ar-d" id="s13-a4" aria-hidden="true">↓</span>
      {lstep(4)}<span class="larr ar-l" id="s13-a5" aria-hidden="true">←</span>{lstep(3)}
    </div></div>
    <div class="s13b">
      <p class="line" id="s13-thread" data-label="the thread">{THREAD1}</p>
      <div class="qrow" id="s13-w" data-label="write 90 s"><div><ol class="frames"><li>To test an idea fairly, I change {GAP} and measure {GAP}.</li><li>I keep {GAP} the same.</li></ol>{bank(["one variable","the result","everything else","the control group"])}</div><div class="timer"></div></div>
    </div>''',
 'One picture closes period 1: the reading\'s box "How the method works": "Observe, then ask a testable question. Propose a hypothesis and a prediction. Test it, keeping every other variable the same. Use the evidence to support or reject the hypothesis, and share the results so others can repeat the test. Scientists often loop back to an earlier step." '
 'Each step carries its aquarium example from the reading\'s review table: the observation (the water is pale gray; the probe passes 71% of its light), the testable question, the hypothesis, the test (change the food, measure the light, keep the volume, the place and the time the same, the jar with no food as the control group), the result (97% down to 64%: the hypothesis is supported). '
 'The colors are the legend\'s. Period 1 ends here: collect three notebooks.',
 [dict(show=lfill(1)+['s13-loop'],note='Step 1, observe: what you see or measure. The aquarium: pale gray water; the probe passes 71 percent of its light (slides 3 and 6).'),
  dict(show=lfill(2),note='Step 2, ask a testable question: does more food let less light through? It names a change and a measurement (slide 8).'),
  dict(show=lfill(3),note='Step 3, a hypothesis: a possible reason that can be tested. More food, less light (slide 12).'),
  dict(show=lfill(4),note='Step 4, test one change: change the food, measure the light, keep the volume, the place and the time the same; the jar with no food is the control group (slides 10 and 11).'),
  dict(show=lfill(5),note='Step 5, support or reject: with more food the light fell from 97 percent to 64 percent, so the hypothesis is supported, not proven (slide 12).'),
  dict(show='s13-lp',note='The loop: share it, so others can repeat the test. Scientists often loop back to an earlier step.'),
  dict(show='s13-thread',note='The thread of period 1, said together: from what we see to a fair test.'),
  dict(hide='s13-thread',show='s13-w',timer=90,note='Ninety seconds of writing with the frames and the word bank; the thread steps back for the write step. End of period 1: collect three notebooks.')]))
# ---------- 14 warm-up (period 2 starts; the questions first, then the timer with the frames and the bank, then one answer per press)
WU = [(q('The water smells slightly sour.') + ' Observation or inference?', 'An observation. It says what we smell, not why.'),
      ('In the jar test, what is the independent variable?', 'The pinches of fish food.'),
      ('Why do the results support the hypothesis but not prove it?', 'Another reason might also fit.')]
S.append(slide('s14','t-turn two','Warm-up','Warm-up','Reading §1.1.1 to §1.1.3',f'''    <div class="qrow" id="s14-q" data-label="answer in your notebook, 90 s">
      <div class="card"><p>Answer in your notebook.</p><ol class="frames"><li>It is an {GAP}. It says what we {GAP}, not why.</li><li>The independent variable is the one we {GAP} on purpose.</li><li>A test can {GAP} a hypothesis but never {GAP} it.</li></ol>{bank(["observation","smell","change","support","prove"])}</div>
      <div class="timer"></div>
    </div>
    <table class="tbl fill wu" id="s14-tbl">
      <thead><tr><th>Question</th><th>Answer</th></tr></thead>
      <tbody>
''' + '\n'.join(f'        <tr><td>{a}</td><td class="slot"><span id="s14-a{k+1}" data-label="answer {k+1}">{b}</span></td></tr>' for k, (a, b) in enumerate(WU)) + '''
      </tbody>
    </table>''',
 'Period 2 starts here. The three questions retrieve period 1: an observation (the sour smell, from the reading\'s sorter, not sorted in period 1), the independent variable of the jar test (slide 10), and why results support but never prove a hypothesis (slide 12). The frames and the bank are the support for the written answers.',
 [dict(note='Students read the three questions while you take attendance.'),
  dict(show='s14-q',timer=90,note='Ninety seconds. Students answer in the notebook with the three frames; the word bank stays up.'),
  dict(show='s14-a1',note='An observation: it says what we smell, not why. A smell is gathered with the senses: qualitative data. ' + MIS[1]),
  dict(show='s14-a2',note='The pinches of fish food: the one variable the class changes on purpose. The light is the dependent variable.'),
  dict(show='s14-a3',note='Another reason might also fit, and a later test might not fit. ' + MIS[3])]))
# ---------- 15 laws and theories (the prediction in the column beside law's closed boxes; then the law, the inside and the theory beside
# the column; the check alone; its answer with the reading's table on a cover left of the check)
LTT = [('Hypothesis','Proposes a testable explanation for one observation','Extra food clouds the tank water.'),('Law','Describes a pattern, often as an equation','Conservation of mass'),
       ('Theory','Explains why patterns happen, with many lines of evidence','Atomic theory')]
CAREERS = ('"Chemists and materials scientists study substances and develop new products and tests. The US Bureau of Labor Statistics gives a median pay of $95,060 a year in 2025 and a bachelor\'s degree as the usual entry level, with about 93,500 jobs. '
           'Chemical technicians run tests and keep lab instruments working; their median pay was $60,390, usually with an associate\'s degree. The Bureau\'s Occupational Outlook Handbook describes both jobs and how to prepare for them."')
LTTR = ''.join(f'<tr><td>{a}</td><td>{b}</td><td>{c}</td></tr>' for a, b, c in LTT)
S.append(slide('s15','t-concept wide','Laws and theories','Laws and theories','Reading §1.1.3',f'''    <div class="tcover" id="s15-tc" data-label="hypothesis, law and theory"><table class="tbl lt" id="s15-tbl"><thead><tr><th></th><th>What it does</th><th>Example</th></tr></thead><tbody>{LTTR}</tbody></table></div>
    {sim('s15-sim','lawTheory','A model drawn for this lesson: two boxes, before (reactants) and after (products), with the chip total mass: the same; then the before box opens on two like pairs of atoms in two tints; then the after box opens and the four atoms move into it and regroup as two mixed pairs, with the tally atoms before 4, atoms after 4.')}
''' + side('s15', '\n'.join([predict('s15-pr','A theory gets more and more evidence. Does it become a law?'),
  rulecard('s15-rule1', ['A scientific law describes a pattern. It says what happens, not why.', 'The law of conservation of mass is one.', 'In a reaction, the products have the same total mass as the reactants.']),
  predict('s15-pr2', 'Inside, are any atoms made or lost?'),
  rulecard('s15-rule2', ['A scientific theory explains why patterns happen. It is well tested.', 'A reaction moves atoms around. It does not make or destroy them.']),
  rulecard('s15-rule3', ['A theory never becomes a law. They do different jobs.', 'In science, a theory is not a guess.']),
  check('s15', 'What does a scientific theory do that a law does not?', ['It is a guess.', 'It always gives an equation.', 'It explains why a pattern happens.'], True,
        A_('C','A law states what happens; a theory explains why.'), 'C',
        ['A scientific theory is well tested and backed by many lines of evidence.', 'Laws are often equations. A theory is an explanation.', 'Correct. A law states what happens; a theory explains why.'])
  ])),
 'The reading\'s §1.1.3: "A scientific law describes a pattern in nature. It says what happens, not why. The law of conservation of mass is one. In a reaction, the products have the same total mass as the reactants. Unit 6 uses this law." Reactants are the substances you start with; products are the ones you make. '
 '"A scientific theory explains why patterns happen. It is well tested. Many kinds of evidence support it. Atomic theory says matter is made of atoms. A reaction moves atoms around but does not make or destroy them. That explains why mass stays the same." "A theory never becomes a law. They do different jobs. In science, a theory is not a guess. An untested guess is closer to a hypothesis." '
 'The picture is the deck\'s own model (plan call 11): two kinds of generic atoms, four of them, in pairs; no element and no mass value (the reading gives none). Its caption: "' + CAPQ['lt'] + '" ' + MIS[2] + ' '
 'The bank\'s u11-r10 (the law: "In a chemical reaction, the total mass of the products equals the total mass of the reactants."; "Matter is made of tiny particles called atoms, and this explains why mass is kept in a reaction." is part of a theory; "Extra fish food may make the water cloudy." is a hypothesis) and u11-r11 (atomic theory is not "just a theory": a theory and a law do different jobs) are said, not asked. '
 '<b>Careers</b> (C.4(C); the blueprint\'s "Deck 1.1 notes"; plan call 12), the reading\'s box in its words: ' + CAREERS + ' The thread: the fair test\'s evidence sits among hypotheses, laws and theories.',
 [dict(show=['s15-pr','s15-sim','s15-side'],stage='s15-sim:law',focus='s15-sim',note='Prediction: a theory gets more and more evidence. Does it become a law? Hands up for yes, then no. Count; do not judge. Listen for "when it is proven, it becomes a law" (misconception 2).'),
  dict(hide='s15-pr',show='s15-rule1',stage='s15-sim:law',focus='s15-sim',note='Students copy the rule card: a scientific law describes a pattern; it says what happens, not why. The law of conservation of mass is one: in a reaction, the products have the same total mass as the reactants. The boxes are closed: the law says nothing about what is inside. Unit 6 uses this law.'),
  dict(hide='s15-rule1',show='s15-pr2',stage='s15-sim:inside',note='The before box opens: two pairs of atoms, two kinds. Prediction: inside, are any atoms made or lost? Hands up for made, lost, neither.'),
  dict(hide='s15-pr2',show='s15-rule2',stage='s15-sim:theory',note='The atoms move into the after box and regroup: atoms before 4, atoms after 4. Students copy the rule card: a scientific theory explains why patterns happen; it is well tested. A reaction moves atoms around; it does not make or destroy them. That explains why mass stays the same. The prediction\'s answer: neither.'),
  dict(hide='s15-rule2',show='s15-rule3',note='A theory never becomes a law: they do different jobs. In science, a theory is not a guess; an untested guess is closer to a hypothesis. The first prediction\'s answer: no.'),
  dict(hide='s15-rule3',show='s15-check',note='Hands up for A, B or C. The check stands alone: the rule cards step back.'),
  dict(hide='s15-sim',show=['s15-ans','s15-tc'],cls=CK('s15','C'),note='The answer with the reading\'s table: hypothesis, law and theory, what each does and an example. ' + ans_note('C','it explains why a pattern happens. A law states what happens; a theory explains why.',[('A','it is a guess','a scientific theory is well tested and backed by many lines of evidence.'),('B','it always gives an equation','laws are often equations. A theory is an explanation.')]))]))
# ---------- 16 safety in the lab (wide; the scene beside a 540 px column for the lists; the rules column at 640 px, one rule per press)
EQ = ['1. Safety shower', '2. Fire extinguisher', '3. Eyewash station', '8. Fume hood']
HZ = ['4. Open ethanol bottle beside a hot plate', '5. Student pouring with goggles pushed up', '6. Drink on the bench', '7. Backpack in the aisle']
RULES = [('1. Wear splash goggles', ' until all chemicals are put away and the glassware is clean.'), ('2. Tie back long hair,', ' and wear shoes that cover the whole foot.'),
         ('3. Never eat or drink', ' in the lab.'), ('4. Know where the eyewash station,', ' the safety shower and the exits are.'),
         ('5. Report a spill at once.', ' Rinse a splash off skin or eyes with water for 15 minutes.'), ('6. Wash your hands', ' with soap for at least 20 seconds before you leave.')]
SPOTN = ['1. Safety shower. Pull the handle to rinse a large chemical splash off the skin and clothes for 15 minutes, or to put out clothing that is on fire.',
         '2. Fire extinguisher. Know where it is. The teacher decides whether to use it; students leave by the nearest exit.',
         '3. Eyewash station. After a splash, hold the eyes open in the stream for 15 minutes and tell the teacher.',
         '4. An open bottle of ethanol beside a hot plate. Its vapor catches fire easily. Cap it and keep it away from heat.',
         '5. A student pours a liquid with the goggles pushed up on the forehead. Splash goggles protect only when they cover the eyes, so they stay on until every chemical is put away.',
         '6. A drink on the lab bench. Never eat or drink in the lab, where food and drink can pick up chemicals.',
         '7. A backpack in the aisle. Someone carrying glassware could trip over it. Bags are stored away from the work area.',
         '8. Fume hood. A fan draws vapors out of the room, so work that gives off harmful vapors is done inside it.']
def slist(i, tag, items, icon, key, lab):
    return (f'      <div class="card spots" id="{i}" data-label="{lab}"><p class="tag">{tag}</p><ul class="slist">' + ''.join(f'<li>{x}</li>' for x in items) +
            f'</ul><p class="skey lbl">{use(icon, key, "sg", "0 0 40 40")}<span>{key}</span></p></div>')
S.append(slide('s16','t-concept wide','Safety in the lab','Safety','Reading §1.1.4',f'''    {sim('s16-sim','safetyLab','A drawing of a school lab with eight numbered spots, left to right: a safety shower, a fire extinguisher, an eyewash station, an open ethanol bottle beside a hot plate, a student pouring with the goggles pushed up, a drink on the bench, a backpack in the aisle, a fume hood; then green square signs on spots 1, 2, 3 and 8; then yellow warning triangles on spots 4 to 7.')}
''' + side('s16', '\n'.join([card('s16-c1', 'Safety', 'Lab work is safe only when everyone knows the dangers and the rules first.', 'safety', extra=f'<p class="lbl thr">{THREAD2}</p>'),
  predict('s16-pr', 'Which spots show safety equipment? Which show hazards?'),
  slist('s16-eq', 'Safety equipment', EQ, 'ic-sgreen', 'green sign: safety equipment', 'safety equipment'),
  slist('s16-hz', 'Hazards', HZ, 'ic-syellow', 'yellow sign: hazard', 'hazards'),
  '      <div class="card rules" id="s16-rules" data-label="rules"><p class="tag">Rules from the Texas Safety Standards</p>' + ''.join(f'<p class="rl" id="s16-r{k+1}" data-label="rule {k+1}"><span class="rf">{a}</span><span class="rr">{b}</span></p>' for k, (a, b) in enumerate(RULES)) + '</div>',
  check('s16', 'Ethanol splashes into a student’s eye. What is the first step?', ['Rinse the eye at the eyewash station for 15 minutes and tell the teacher.', 'Rub the eye and wait.', 'Wipe it with a paper towel.'], True,
        A_('A','The Texas Safety Standards call for 15 minutes of rinsing. The teacher needs to know at once.'), 'A',
        ['Correct. The Texas Safety Standards call for 15 minutes of rinsing. The teacher needs to know at once.', 'Rubbing can make it worse. Rinse at the eyewash station right away.', 'A towel does not remove the chemical. Rinse with water at the eyewash station.'])])),
 'The reading\'s §1.1.4: "Lab work is safe only when everyone knows the dangers and the rules first. In Texas, the rules come from a guide called the Texas Safety Standards." The lab is the reading\'s drawn scene ("' + CAPQ['lab'] + '"), its eight spots numbered left to right. The spots, in the reading\'s words: ' + ' '.join(SPOTN) + ' '
 'Add the school\'s own equipment list (fire blankets, goggles, a spill kit). Know where each one is before the first lab. '
 'The rules are the reading\'s box "Rules from the Texas Safety Standards", cut for the screen; in full, rule 1 reads "Wear splash-proof safety goggles until all chemicals are put away and the glassware is clean." and rule 5 "Rinse a splash off the skin or eyes with plenty of water for 15 minutes." '
 'The thread of period 2: test fairly, and work safely. The check is u11-s7 (its reason split into two sentences).',
 [dict(show='s16-c1',stage='s16-sim:scene',cls={'s16-side':'n540'},focus='s16-sim',note='Period 2\'s thread: test fairly, and work safely. A drawing of a school lab. Lab work is safe only when everyone knows the dangers and the rules first.'),
  dict(hide='s16-c1',show='s16-pr',note='Prediction: which spots show safety equipment? Which show hazards? Partners name two numbers of each. Collect answers; do not judge.'),
  dict(hide='s16-pr',show='s16-eq',stage='s16-sim:equip',note='Safety equipment, the green signs: 1 the safety shower (a large splash or clothing on fire), 2 the fire extinguisher (the teacher decides whether to use it; students leave by the nearest exit), 3 the eyewash station (15 minutes, then tell the teacher), 8 the fume hood (harmful vapors are worked inside it).'),
  dict(hide='s16-eq',show='s16-hz',stage='s16-sim:hazards',note='Hazards, the yellow signs: 4 an open ethanol bottle beside a hot plate (cap it, keep it away from heat), 5 a student pouring with the goggles pushed up (goggles protect only over the eyes), 6 a drink on the bench, 7 a backpack in the aisle (someone carrying glassware could trip).'),
  dict(hide='s16-hz',show=['s16-r1','s16-rules'],cls={'s16-side':''},note='The Texas Safety Standards, one rule per press. Rule 1: wear splash goggles until all chemicals are put away and the glassware is clean (the reading: "splash-proof safety goggles"). Spot 5 breaks it.'),
  dict(show='s16-r2',cls={'s16-r1':'adone'},note='Rule 2: tie back long hair, and wear shoes that cover the whole foot.'),
  dict(show='s16-r3',cls={'s16-r2':'adone'},note='Rule 3: never eat or drink in the lab. Spot 6 breaks it.'),
  dict(show='s16-r4',cls={'s16-r3':'adone'},note='Rule 4: know where the eyewash station, the safety shower and the exits are. Point to the room\'s own.'),
  dict(show='s16-r5',cls={'s16-r4':'adone'},note='Rule 5: report a spill at once. Rinse a splash off skin or eyes with water for 15 minutes (the reading: "with plenty of water").'),
  dict(show='s16-r6',cls={'s16-r5':'adone'},note='Rule 6: wash your hands with soap for at least 20 seconds before you leave.'),
  dict(hide='s16-rules',show='s16-check',note='Hands up for A, B or C. The check stands alone: the rules step back.'),
  dict(hide=['s16-q','s16-bt','s16-ct'],show='s16-ans',cls=CK('s16','A'),note='The stem and the wrong options\' words step back for the answer (the 35-word budget); their letters stay. ' + ans_note('A','rinse the eye at the eyewash station for 15 minutes and tell the teacher. The Texas Safety Standards call for 15 minutes of rinsing; the teacher needs to know at once.',[('B','rub the eye and wait','rubbing can make it worse. Rinse at the eyewash station right away.'),('C','wipe it with a paper towel','a towel does not remove the chemical. Rinse with water at the eyewash station.')]))]))
# ---------- 17 reading a Safety Data Sheet (wide; the sample sheet's grid, then sections 2, 9 and 4; the check with the sheet closed)
SDSN = ['Identification','Hazard(s) identification','Composition/information on ingredients','First-aid measures','Fire-fighting measures','Accidental release measures','Handling and storage',
        'Exposure controls/personal protection','Physical and chemical properties','Stability and reactivity','Toxicological information','Ecological information','Disposal considerations',
        'Transport information','Regulatory information','Other information']
S.append(slide('s17','t-concept wide','Reading a Safety Data Sheet','Safety','Reading §1.1.4',f'''    {sim('s17-sim','sds','A sample Safety Data Sheet for ethanol made for this lesson: sixteen section buttons in two rows; then section 2 opens: highly flammable liquid and vapor, causes serious eye irritation, keep away from heat, the flame and exclamation mark pictograms, signal word Danger; then section 9: boiling point 78 °C, flash point 13 °C; then section 4: for the eyes, rinse cautiously with water for several minutes.')}
''' + side('s17', '\n'.join([card('s17-c1', 'Safety Data Sheet', ['Every hazardous chemical comes with a Safety Data Sheet, or SDS.', 'Its 16 sections are in the same order on every sheet.'], 'the sheet'),
  predict('s17-pr', 'Ethanol is in hand sanitizer. Does its sheet warn of any danger?'),
  rulecard('s17-rule', ['Section 2 gives the hazards.', 'It lists the signal word, the hazard statements and the pictograms.']),
  card('s17-c2', 'Section 9', ['Section 9 gives properties, like the boiling point.', 'Flash point: 13 °C. Its vapor can catch fire at room temperature.'], 'section 9'),
  card('s17-c3', 'Section 4', 'Section 4 gives first aid. For the eyes, use the eyewash station.', 'section 4'),
  check('s17', 'You need to know if a chemical is flammable and what its pictograms are. Which SDS section do you check first?', ['Section 9, Physical and chemical properties', 'Section 2, Hazard(s) identification', 'Section 16, Other information'], True,
        A_('B','Section 2 gives the signal word, the hazard statements and the pictograms.'), 'B',
        ['Section 9 gives data such as the flash point. The hazard summary and pictograms are in section 2.', 'Correct. Section 2 gives the signal word, the hazard statements and the pictograms.', 'Section 16 gives the date the sheet was prepared or revised. The hazards are in section 2.']),
  card('s17-c4', 'Everyday use', ['Ethanol is in many hand sanitizers. Its sheet still says “Danger”.', 'Everyday use does not make a chemical safe.'], 'everyday use')])),
 'The reading\'s §1.1.4: "Every hazardous chemical comes with a Safety Data Sheet, or SDS. A federal rule sets its 16 sections. They are in the same order on every sheet. Section 2 gives the hazards. Section 4 gives first aid. Section 9 gives properties, like the boiling point." The rule is OSHA\'s Hazard Communication Standard. '
 'The sample sheet is made for this lesson and names no supplier ("' + CAPQ['sds'] + '"). Its sixteen sections, in OSHA\'s order: ' + '; '.join(f'{k+1} {n}' for k, n in enumerate(SDSN)) + '. '
 'The sample\'s other lines: section 1, "Ethanol (ethyl alcohol, C₂H₅OH), laboratory grade. Use: laboratory chemical; a solvent and a fuel."; section 5, "Small fire: dry chemical, carbon dioxide, water spray or alcohol-resistant foam. Warning: ethanol can burn with a flame that is almost invisible in daylight."; '
 'section 7, "Keep the container tightly closed, in a cool, well-ventilated place, away from flames."; section 8, "Wear: chemical splash goggles and gloves. Work with good air flow, or in a fume hood for large amounts."; section 13, "Never pour waste ethanol down the drain in class."; section 14, "UN number: 1170. Hazard class: 3, flammable liquid."; section 16, "Prepared: October 2026, as a sample sheet for this lesson." '
 'The reading\'s Try it: "Find the signal word, the flash point and the first aid for the eyes." The flash point is not defined beyond the reading\'s "its vapor can catch fire at room temperature" (plan call 18). ' + MIS[4] + ' Predict now question 3 is answered here. The check is u11-r13, its stem split into two sentences.',
 [dict(show='s17-c1',stage='s17-sim:grid',focus='s17-sim',note='A sample Safety Data Sheet for ethanol, made for this lesson. Every hazardous chemical comes with one; its 16 sections are in the same order on every sheet (OSHA\'s Hazard Communication Standard).'),
  dict(hide='s17-c1',show='s17-pr',note='Prediction: ethanol is in hand sanitizer. Does its sheet warn of any danger? Hands up for yes, then no. Listen for "it is safe, we put it on our hands" (misconception 4).'),
  dict(hide='s17-pr',show='s17-rule',stage='s17-sim:s2',note='Section 2 opens. Students copy the rule card: section 2 gives the hazards: the signal word, the hazard statements and the pictograms. Read them: highly flammable liquid and vapor; causes serious eye irritation; signal word Danger. The prediction\'s answer: yes.'),
  dict(hide='s17-rule',show='s17-c2',stage='s17-sim:s9',note='Section 9 gives properties: boiling point 78 °C; flash point 13 °C. Its vapor can catch fire at room temperature.'),
  dict(hide='s17-c2',show='s17-c3',stage='s17-sim:s4',note='Section 4 gives first aid. For the eyes: rinse cautiously with water for several minutes; in a school lab, the Texas Safety Standards call for 15 minutes at the eyewash station.'),
  dict(hide='s17-c3',show='s17-check',stage='s17-sim:grid',note='Hands up for A, B or C. The check stands alone: the cards step back and the sheet closes to its sixteen sections.'),
  dict(hide='s17-q',show='s17-ans',stage='s17-sim:s2',cls=CK('s17','B'),note='The stem steps back for the answer (the 35-word budget); section 2 opens again. ' + ans_note('B','section 2, Hazard(s) identification. Section 2 gives the signal word, the hazard statements and the pictograms.',[('A','section 9','section 9 gives data such as the flash point. The hazard summary and pictograms are in section 2.'),('C','section 16','section 16 gives the date the sheet was prepared or revised. The hazards are in section 2.')])),
  dict(hide='s17-check',show='s17-c4',note='Ethanol is in many hand sanitizers. Its sheet still says "Danger". Everyday use does not make a chemical safe. ' + MIS[4])]))
# ---------- 18 hazard pictograms (wide; the nine beside a 500 px column; the check at 640 px back at nine; the answer at ethanol)
GN = ['Flame: catches fire easily','Flame over circle: helps other things burn','Exclamation mark: irritates skin or eyes, or is harmful','Corrosion: burns skin, eyes or metal',
      'Skull and crossbones: poisonous in small amounts','Health hazard: serious long-term harm, such as cancer','Gas cylinder: gas under pressure','Exploding bomb: can explode','Environment: harms water life']
S.append(slide('s18','t-concept wide','Hazard pictograms','Safety','Reading §1.1.4',f'''    {sim('s18-sim','ghs','The nine hazard pictograms drawn in code, three by three, each a black symbol in a white diamond with a red border and its name: flame, flame over circle, exclamation mark, corrosion, skull and crossbones, health hazard, gas cylinder, exploding bomb, environment; then corrosion ringed with its meaning; then the flame and the exclamation mark ringed with their meanings.')}
''' + side('s18', '\n'.join([rulecard('s18-rule', ['A hazard pictogram is a black symbol in a white, red-bordered diamond.', 'US labels use eight of them. A ninth shows harm to water life.']),
  predict('s18-pr', 'Which one warns of a chemical that burns skin or metal?'),
  card('s18-c1', 'Ethanol', 'Ethanol’s sheet shows two: the flame and the exclamation mark.', 'ethanol'),
  card('s18-c2', 'Signal word', ['The signal word shows how bad the hazard is.', '“Danger” is more severe, and “Warning” is less severe.'], 'signal word'),
  check('s18', 'Ethanol’s SDS shows the flame pictogram. Which practice follows?', ['Store it in an open beaker.', 'Heat it on a hot plate to use it faster.', 'Keep it away from flames, hot plates and sparks.'], True,
        A_('C','The flame means flammable. Its precaution: keep it away from heat, sparks and flames.'), 'C',
        ['Keep the container tightly closed, because the vapor can catch fire.', 'A hot surface is an ignition source. The SDS says to keep ethanol away from heat.', 'Correct. The flame means flammable. Its precaution: keep it away from heat, sparks and flames.'])])),
 'The reading\'s §1.1.4: "A hazard pictogram is a black symbol on a white diamond with a red border. US labels use eight of them. A ninth shows harm to water life. All nine are shown below. The signal word shows how bad the hazard is. \'Danger\' is more severe. \'Warning\' is less severe." '
 'The nine, in the reading\'s chart order, with their meanings: ' + '; '.join(GN) + '. The environment symbol belongs to the UN global system only: OSHA does not cover environmental hazards. The symbols are drawn in code, simplified for the screen. '
 'Ethanol\'s sheet: H225 highly flammable liquid and vapor (the flame), H319 causes serious eye irritation (the exclamation mark), signal word Danger. The check is u11-s8 (its option A drops "The SDS says to"; its reason says "heat, sparks and flames" for "ignition sources", plan call 4). ' + MIS[4],
 [dict(show='s18-rule',stage='s18-sim:nine',cls={'s18-side':'n500'},focus='s18-sim',note='Students copy the rule card: a hazard pictogram is a black symbol in a white, red-bordered diamond. US labels use eight of them; a ninth shows harm to water life. Read the nine names aloud.'),
  dict(hide='s18-rule',show='s18-pr',note='Prediction: which one warns of a chemical that burns skin or metal? Students point; hands up for a name.'),
  dict(stage='s18-sim:corrosion',label='corrosion',note='Corrosion: burns skin, eyes or metal. The prediction\'s answer.'),
  dict(hide='s18-pr',show='s18-c1',stage='s18-sim:ethanol',note='Ethanol\'s sheet shows two: the flame (catches fire easily) and the exclamation mark (irritates skin or eyes, or is harmful).'),
  dict(hide='s18-c1',show='s18-c2',note='The signal word shows how bad the hazard is: "Danger" is more severe, and "Warning" is less severe. Ethanol\'s sheet says Danger.'),
  dict(hide='s18-c2',show='s18-check',stage='s18-sim:nine',cls={'s18-side':''},note='Hands up for A, B or C. The check stands alone: the cards step back and the chart returns to the nine, with no ring and no meaning.'),
  dict(hide=['s18-q','s18-at','s18-bt'],show='s18-ans',stage='s18-sim:ethanol',cls=dict(CK('s18','C'),**{'s18-side':'n500'}),note='The stem and the wrong options\' words step back for the answer (the 35-word budget); their letters stay. ' + ans_note('C','keep it away from flames, hot plates and sparks. The flame means flammable; its precaution: keep it away from heat, sparks and flames.',[('A','store it in an open beaker','keep the container tightly closed, because the vapor can catch fire.'),('B','heat it on a hot plate','a hot surface is an ignition source. The SDS says to keep ethanol away from heat.')]))]))
# ---------- 19 plan a fair test: I do, we do, you do (t-example w58: the picture left, the cards one at a time right; 6.6's slide 19)
STEPS5 = ['Write what you observe.','Ask a testable question.','Name what you change and what you measure.','Keep everything else the same.','Check the safety rules and the SDS.']
BANK19 = ['qualitative','quantitative','descriptive','compared','changed','theory','why']
YD = [('1. Write one qualitative and one quantitative observation of Day&nbsp;5.', f'Qualitative: the water {GAP}. Quantitative: the {GAP} reads {GAP}.', 'Qualitative: the water is pale gray. Quantitative: the thermometer reads 26.5 °C.'),
      ('2. ' + q('Count and sketch the plants in the school pond each month.') + ' Which kind of investigation?', f'It is {GAP}, because nothing is {GAP} or {GAP}.', 'Descriptive. It records what is there over time.'),
      ('3. ' + q('Matter is made of atoms, and this explains why mass is kept.') + ' Hypothesis, law or theory?', f'It is a {GAP}, because it explains {GAP}.', 'A theory. It explains why mass is kept.')]
ID = [('s19-i1','I do: the log','The log: 25.0 °C on Day 1, 26.5 °C on Day 5.','I do: the log'),
      ('s19-i2','I do: the question','Question: does warmer water let less light through after two days?','I do: the question'),
      ('s19-i3','I do: the plan','Plan: two jars at 20 °C, two at 30 °C, the same food.','I do: the plan'),
      ('s19-i4','I do: the variables','Change: temperature. Measure: light after two days. Same: food, volume, time.','I do: the variables')]
S.append(slide('s19','t-example w58','Plan a fair test: I do, we do, you do','Practice','Reading §1.1.1 to §1.1.4',f'''    <div class="leftcol">
      {sim('s19-sim','plan','I do: two jars of tank water at 20 °C and two at 30 °C, the temperature marked orange as the change, the light after two days marked blue as the measurement, a question mark on each, the same food in every jar; we do: a student pouring ethanol into a beaker with the flame and exclamation mark pictograms and the signal word Danger, then splash goggles and gloves; you do: the class aquarium on Day 5.')}
      <div class="card yblk" id="s19-yb" data-label="answer in your notebook" data-zoom="none"><p data-zoom="line">Answer in your notebook. Use the bank.</p>{bank(BANK19)}<div class="timer"></div></div>
    </div>
    <div class="col acc">
      <div class="card stepscard" id="s19-steps" data-label="steps"><p class="tag">Steps</p><ol class="steps">
''' + '\n'.join(f'        <li><span class="k">{k+1}.</span><span>{b}</span></li>' for k, b in enumerate(STEPS5)) + '</ol></div>\n' + '\n'.join(card(i, t, x, lab, 'ido') for i, t, x, lab in ID) + f'''
      <div class="card ido" id="s19-w" data-label="we do"><p class="tag">We do: pouring ethanol</p>
        <p id="s19-wq">A student will pour ethanol into a beaker. What gear and practices does this need?</p>
        <p id="s19-w1" data-label="we do: answer">Splash goggles and gloves: the SDS calls for both.</p>
        <p id="s19-w2">No hot plate or flame nearby: ethanol catches fire easily.</p>
        <p id="s19-w3">Know where the eyewash station is.</p></div>
      <table class="tbl yd ydstack" id="s19-yd" data-label="you do table"><tbody>
''' + '\n'.join(f'        <tr><td><span class="yq">{a}</span><span class="yfa"><span class="yf" id="s19-f{k+1}">{b}</span><span class="slot ya" data-b="s19-a{k+1}" data-label="answer {k+1}">{c}</span></span></td></tr>' for k, (a, b, c) in enumerate(YD)) + '''
      </tbody></table>
    </div>''',
 'The steps card turns the reading\'s method into five steps for any plan: write what you observe; ask a testable question; name what you change and what you measure; keep everything else the same; check the safety rules and the SDS. '
 'I do: the reading\'s temperature study (SORTS.kind: "Two jars at 20 °C and two at 30 °C, with the same food, compared by how much light passes through after two days."), its numbers from the class log (25.0 °C on Day 1, 26.5 °C on Day 5). Think aloud. If students mix up the change and the measurement, the reading\'s message: "Not yet. Find the one thing that is changed on purpose, then the one thing that is measured. Everything else must stay the same." '
 'We do: the bank\'s u11-r12, a student about to pour ethanol into a beaker; students say each answer before the press. The bank\'s right option is chemical splash goggles; its wrong options, "Nothing, because ethanol is used in hand sanitizer" (misconception 4) and "A dust mask" (it does not protect the eyes from a splash). The SDS\'s section 8 calls for chemical splash goggles and gloves; section 7 keeps ethanol away from flames. '
 'You do: row 1 is the reading\'s Try it (any Day 5 entry of each kind is right: 71%, the sour smell, the film); row 2 the reading\'s kinds sorter (SORTS.kind: descriptive); row 3 u11-r10\'s theory option. The bank serves all three rows.',
 [dict(show='s19-steps',stage='s19-sim:warm',focus='s19-sim',note='The steps of any plan today: write what you observe; ask a testable question; name what you change and what you measure; keep everything else the same; check the safety rules and the SDS.'),
  dict(hide='s19-steps',show='s19-i1',stage='s19-sim:warm',note='I do: a new question from the class log, temperature. Think aloud: the log says 25.0 °C on Day 1 and 26.5 °C on Day 5. The water warmed as it clouded. Step 1, what I observe.'),
  dict(hide='s19-i1',show='s19-i2',stage='s19-sim:warm',note='Step 2, a testable question: does warmer water let less light through after two days? It names one change and one measurement.'),
  dict(hide='s19-i2',show='s19-i3',stage='s19-sim:warm',note='Step 3, the plan: two jars at 20 °C, two at 30 °C, the same food in every jar. Two of each, so one odd jar cannot decide the result.'),
  dict(hide='s19-i3',show='s19-i4',stage='s19-sim:warm',note='Steps 3 and 4: change the temperature (orange), measure the light after two days (blue), keep the food, the volume and the time the same. The question marks: the results are not in yet.'),
  dict(hide='s19-i4',show=['s19-wq','s19-w'],stage='s19-sim:pour',note='We do: a student will pour ethanol into a beaker. What gear and practices does this need? Students say each answer before the press. Step 5: the safety rules and the SDS (slides 16 to 18).'),
  dict(hide='s19-wq',show=['s19-w1','s19-w2','s19-w3'],stage='s19-sim:gear',note='The question steps back for the answer (the 35-word budget); the card\'s title keeps the task. Splash goggles and gloves: the SDS calls for both (section 8). No hot plate or flame nearby: ethanol catches fire easily. Know where the eyewash station is. Not a dust mask, and not "nothing, because it is in hand sanitizer".'),
  dict(hide='s19-w',show=['s19-yd','s19-yb'],stage='s19-sim:tank',note='You do: three tasks in the notebook, one per row. Each row has a sentence frame; the word bank serves all three. Read the three rows aloud.'),
  dict(timer=180,label='timer 3 min',note='Three minutes of silent work. Circulate and read the frames.'),
  dict(hide='s19-f1',show='s19-a1',note='Qualitative: the water is pale gray. Quantitative: the thermometer reads 26.5 °C. Any Day 5 entry of each kind is right: the sour smell or the white film; 71% of the light.'),
  dict(hide='s19-f2',show='s19-a2',note='Descriptive: it records what is there over time. Nothing is compared and nothing is changed on purpose.'),
  dict(hide='s19-f3',show='s19-a3',note='A theory: it explains why mass is kept. The law only states that mass is kept (slide 15).')]))
# ---------- 20 checkpoint routine
steps = [('Think · 30 s','alone, no talking'),('Talk · 60 s','tell your partner, then listen'),('Write · 90 s','use the sentence frames'),('Self-check','tick each criterion; did you use a word from the bank?'),('Compare','read the sample and fix one line')]
sr = '\n'.join(f'        <li id="s20-s{k+1}"><b class="lbl">{a}</b><span>{b}</span></li>' for k,(a,b) in enumerate(steps))
S.append(slide('s20','t-routine','Checkpoint routine','Checkpoint','Objectives 1.1.1, 1.1.3, 1.1.4',f'''    <div class="card prompt"><p>Each checkpoint uses five steps.</p></div>
    {rail('s20')}
    <ol class="steprows">
{sr}
    </ol>''',
 'Routine for slides 21 to 23: think 30 s, talk 60 s, write 90 s, self-check, compare, as 6.6. The self-check adds: "Did you use a word from the bank?"',
 [dict(note='Explain that the routine repeats for each question.')]+
 [dict(cls=dict([(f's20-r{j+1}','done') for j in range(k)]+[(f's20-s{j+1}','') for j in range(k)]+[(f's20-r{k+1}','now'),(f's20-s{k+1}','now')]),label=['think','talk','write','self-check','compare'][k],note=n) for k,n in enumerate(['Think: silent, no pencils.','Talk: partner A first, then partner B.','Write: the sentence frames and word bank stay on screen.','Self-check: tick each criterion you met. Did you use a word from the bank?','Compare: read the sample answer and fix one line.'])]))
# ---------- 21 to 23 checkpoints (6.6's checkpoint(), its read line a neutral stage direction)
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
          dict(show=f'{p}-check',cls={f'{p}-r3':'done',f'{p}-r4':'now'},note='Students tick each criterion they met and fix one line. Did they use a word from the bank?'),
          dict(show=f'{p}-sample',hide=f'{p}-pr',cls={f'{p}-r4':'done',f'{p}-r5':'now'},note='The question steps back for the sample (the 35-word budget). ' + notes[1])]
    return slide(sid,'t-routine',title,'Checkpoint',ref,body,'Routine: think 30 s, talk 60 s, write 90 s, self-check, compare. The question stays on screen until the sample.',fr)
READ = 'Read the question. Find the error.'
S.append(checkpoint('s21','Checkpoint 1','Objective 1.1.1',
  'A student writes: ' + q('Observation: bacteria are making the water cloudy.') + ' Explain what is wrong.', READ,
  [f'Nobody has {GAP} the bacteria.', f'So the bacteria are an {GAP}, not an observation.', f'The observation is that the water is {GAP}.'],
  ['seen','inference','pale gray','test','observation'],
  ['nobody saw the bacteria?','a possible reason is an inference?','the observation is what was seen or measured?'],
  'Nobody has seen the bacteria. So the bacteria are an inference, not an observation. The observation is that the water is pale gray.',
  ['Read the prompt aloud. Ask: what did anyone actually see or measure?','Compare with the sample. Reading §1.1.1: an observation is what you see or measure; an inference is a possible reason, and it needs a test (slide 6). ' + MIS[1]],
  '"but it is probably true" (an inference can be right and still needs a test; misconception 1).'))
S.append(checkpoint('s22','Checkpoint 2','Objective 1.1.3',
  'A classmate says: ' + q('Atomic theory is just a theory. When it is proven, it will become a law.') + ' Explain the error.', READ,
  [f'A law describes {GAP} happens.', f'A theory explains {GAP} it happens.', f'More evidence never turns a theory into a {GAP}.'],
  ['what','why','law','guess','evidence'],
  ['a law: what happens?','a theory: why, well tested?','no theory becomes a law?'],
  'A law describes what happens. A theory explains why it happens. More evidence never turns a theory into a law.',
  ['Read the prompt aloud. Ask: what job does a law do, and what job does a theory do?','Compare with the sample. Reading §1.1.3: a law describes a pattern; a theory explains why patterns happen and is well tested; a theory never becomes a law, and in science a theory is not a guess (slide 15). ' + MIS[2]],
  '"a theory is just a guess" (misconception 2).'))
S.append(checkpoint('s23','Checkpoint 3','Objective 1.1.4',
  'A student says: ' + q('Ethanol is in hand sanitizer, so I do not need goggles.') + ' Explain the error.', READ,
  [f'Ethanol’s SDS shows the signal word {GAP}.', f'Ethanol catches fire easily and causes serious {GAP} irritation.', f'So the student must wear {GAP}.'],
  ['Danger','Warning','eye','splash goggles','flammable'],
  ['the signal word Danger?','flammable and a serious eye irritant?','splash goggles?'],
  'Ethanol’s SDS shows the signal word Danger. Ethanol catches fire easily and causes serious eye irritation. So the student must wear splash goggles.',
  ['Read the prompt aloud. Ask: what does ethanol\'s Safety Data Sheet say?','Compare with the sample. The sample SDS: section 2, signal word Danger, highly flammable liquid and vapor, causes serious eye irritation; section 8, chemical splash goggles and gloves (slides 17 and 18). ' + MIS[4]],
  '"people put it on their hands, so it is safe" (misconception 4).'))
# ---------- 24 predictions and exit ticket
def pa(p, n, q_, letter, right, reason, lab, extra=''):
    # the slide-4 stem is said, not shown (q_=None): each answer card stays inside the 35-word budget with the hands-up line
    qp = f'<p class="q">{q_}</p>' if q_ else ''
    return f'''      <div class="card check done" id="{p}" data-label="{lab}" data-mode="none"><p class="tag">Question {n}</p>{qp}<ol class="opts" data-lay="row"><li class="opt right"><b>{letter}</b><span>{right}</span></li></ol>{extra}<p class="reason">{reason}</p></div>'''
SELF = ['an observation','a testable question','change one thing','a control group','support, not prove']
BANK24 = ['observation','inference','testable question','hypothesis','independent variable','dependent variable','controlled variable','control group','evidence']
S.append(slide('s24','t-routine t-exit','Predictions and exit ticket','Exit ticket','Objectives 1.1.1 to 1.1.4',f'''    <div class="stack">
      <div class="phaseA" id="s24-A" data-label="answers">
        <div class="stack">
{pa('s24-p1',1,None,'B','No, the bacteria part is an inference','Nobody has seen the bacteria. The cloudiness is the observation.','answer 1')}
{pa('s24-p2',2,None,'A','Supported, not proven','A later test could always find a case it does not explain.','answer 2')}
{pa('s24-p3',3,None,'C','Yes, it can seriously irritate the eyes','Ethanol is highly flammable and causes serious eye irritation.','answer 3')}
        </div>
        <p class="handsup">Hands up if you predicted this.</p>
      </div>
      <div class="phaseB" id="s24-B" data-label="exit ticket">
        <div class="card prompt reg dq"><p>{DQ}</p></div>
        <ol class="rail"><li id="s24-r1">Claim</li><li id="s24-r2">Evidence</li><li id="s24-r3">Reasoning</li><li id="s24-r4">Self-check</li><li id="s24-r5">Sample</li></ol>
        <div class="rt-main">
          <div class="acc">
            <div class="card phase" id="s24-fr" data-label="claim"><p class="tag">Write</p><ol class="frames">
              <li id="s24-f1">The class can find out with a fair test. A testable question is {GAP}.</li>
              <li id="s24-f2" data-label="evidence">We observed that the water {GAP}. With more food, the light fell from {GAP} to {GAP}.</li>
              <li id="s24-f3" data-label="reasoning">One inference is {GAP}, but it needs a test. We would change {GAP}, measure {GAP} and keep {GAP} the same.</li>
            </ol>
            {bank(BANK24[:5])}<p class="bank" id="s24-bank2">{' '.join(f'<span>{b}</span>' for b in BANK24[5:])}</p></div>
            <div class="card" id="s24-check" data-label="self-check"><p class="tag">Self-check: did you write</p><p class="chips">{''.join(f'<span class="chip"><span class="line">{c}</span></span>' for c in SELF)}</p></div>
            <div class="card reg" id="s24-sample" data-label="sample 1"><p class="tag">Sample, part 1</p><p>We observed that the water turned pale gray. One inference is extra food, but it needs a test. A testable question is: does more food let less light through?</p></div>
            <div class="card reg" id="s24-sample2" data-label="sample 2"><p class="tag">Sample, part 2</p><p>We would change only the food, with a no-food jar as the control group. The light fell from 97% to 64%. This supports the idea but does not prove it.</p></div>
          </div>
          <div class="timer"></div>
        </div>
      </div>
    </div>''',
 'Predictions from slide 4 come back first; students check their letters. Each reason is the anticipation guide\'s own feedback, cut. Then the CER exit ticket on the driving question, which stays on screen throughout. '
 'The frames are the reading\'s four starters, all four used: the claim ("The class can find out with a fair test. A testable question is ____."), the evidence ("We observed that the water ____." and "With more food, the light fell from ____ to ____."), the reasoning ("One inference is ____, but it needs a test. We would change ____, measure ____ and keep ____ the same."). The bank is the reading\'s. '
 'The blueprint\'s long driving question: ' + DQLONG + ' Collect the exit tickets.',
 [dict(show=['s24-p1','s24-A'],note='Read question 1 again: "The water is cloudy because bacteria are growing." Is this an observation? (The stems are said, not shown: the 35-word budget.) Answer 1: B, no, the bacteria part is an inference. Nobody has seen the bacteria; the cloudiness is the observation (slide 6). Hands up if you predicted it. Compare with the counts from slide 4.'),
  dict(hide='s24-p1',show='s24-p2',note='Read question 2 again: a test turns out as the hypothesis predicted; what does that show? Answer 2: A, the hypothesis is supported, not proven. A later test could always find a case it does not explain (slide 12).'),
  dict(hide='s24-p2',show='s24-p3',note='Read question 3 again: ethanol is in hand sanitizer; do you need goggles to pour it? Answer 3: C, yes, it can seriously irritate the eyes. Ethanol is highly flammable and causes serious eye irritation, and its Safety Data Sheet calls for eye protection (slides 17 and 18).'),
  dict(hide='s24-A',show=['s24-f1','s24-B','s24-fr'],cls={'s24-r1':'now'},note='Exit ticket on the driving question. Claim first: the class can find out with a fair test. What testable question would it ask?'),
  dict(show='s24-f2',cls={'s24-r1':'done','s24-r2':'now'},note='Evidence: what the class observed (slides 3 and 6), and the jar test\'s light readings, 97% to 64% (slide 12).'),
  dict(show='s24-f3',cls={'s24-r2':'done','s24-r3':'now'},timer=180,label='write 3 min',note='Reasoning: an inference needs a test; one change, one measurement, everything else the same (slides 10 and 11). Three minutes of writing.'),
  dict(show='s24-check',cls={'s24-r3':'done','s24-r4':'now'},note='Self-check with the five chips: an observation; a testable question; change one thing; a control group; support, not prove.'),
  dict(hide=['s24-fr','s24-check'],show='s24-sample',cls={'s24-r4':'done','s24-r5':'now'},note='Compare with the first part of the sample: the observation, the inference and the testable question.'),
  dict(show='s24-sample2',cls={'s24-sample':'adone'},note='Compare with the second part: one change, a control group, the evidence, and support, not proof. Collect the tickets.')]))
# ---------- 25 rate your learning
# the four targets at their topics (the full lines pass the 35-word budget: 50 words)
TOP = ['observations, inferences, data and testable questions','kinds of investigation, variables and control groups','hypotheses, laws and theories','safety gear and practices, and Safety Data Sheets']
T = [(a, t, c) for (a, b), t, c in zip(ICAN, TOP, ['slides 6 to 8','slides 9 to 11','slides 12 and 15','slides 16 to 18'])]
rt = '\n'.join(f'        <li id="s25-t{k+1}"><span><b class="mono lbl">{a}</b> {b}</span><span class="rev small">Review: {c}</span></li>' for k,(a,b,c) in enumerate(T))
S.append(slide('s25','t-routine','Rate your learning','Reflect','All objectives',f'''    <div class="scale lbl"><span>1 finger: not yet</span><span>2 fingers: almost</span><span>3 fingers: I can teach it</span></div>
    <p class="tag">Targets</p>
    <ol class="rate">
{rt}
    </ol>''',
 'Fingers 1 to 3 for each target. Students below 3 revisit the review slides named on the right, then the missions.',
 [dict(note='Explain the scale: 1 not yet, 2 almost, 3 I can teach it.')]+
 [dict(cls=dict([(f's25-t{j+1}','') for j in range(k)]+[(f's25-t{k+1}','now')]),label=f'target {k+1}',note=f'Fingers for target 1.1.{k+1}. Note who shows 1 and point to the review slides.') for k in range(4)]))
# ---------- 26 next
S.append(slide('s26','t-summary tnext','Next','Next','Missions 1.1',f'''    <div class="mrow m3">
      <div class="mission card">{use('ic-mobs','Icon: a tank of water under a magnifying glass','',vb='0 0 160 120')}<b>Observe and question</b><span>4 cases</span></div>
      <div class="mission card">{use('ic-mplan','Icon: four jars marked 0, 1, 2 and 4','',vb='0 0 160 120')}<b>Plan the test</b><span>5 cases</span></div>
      <div class="mission card">{use('ic-msds','Icon: a sheet with a red-bordered hazard diamond','',vb='0 0 160 120')}<b>Safety Data Sheet hunt</b><span>6 questions</span></div>
    </div>
    <div class="card"><p class="big">Next: Lesson 1.2 sorts matter into three kinds. They are elements, compounds and mixtures.</p></div>''',
 'Missions for Lesson 1.1 (the missions page, missions-1-1.html): Observe and question (4 cases: Cloudy water; Light through the water; A warmer tank; Yellow leaves), Plan the test (5 cases: Three places, one day; Changing the food; Two changes at once; What the results show; A pattern and its explanation), Safety Data Sheet hunt (6 questions answered from the sample sheet). '
 'The reading\'s Next: "Missions for Lesson 1.1: Observe and question, Plan the test and the Safety Data Sheet hunt. Lesson 1.2 sorts matter into elements, compounds and mixtures." (shortened to one line). ' + MIS[5],
 [dict(note='Point to the three missions. Next: Lesson 1.2 sorts matter into elements, compounds and mixtures.')]))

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
