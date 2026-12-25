# Generates slides.html: the 26 slides of Lesson 9.1, What makes an acid or a base (workshop/plan/9-1.md revision 2, section 5; brief
# 01 section C). Run by build.py 9 1. Helpers copied and adapted from parts/lessons/7-1/gen_slides.py (7.1's pattern; lessons never
# import each other).
# Each animation is placed only in the rooms the scratch bench proved for its stage (gen_scratch.py ROOMS): the hook; the launch with
# its band; a wide concept slide's picture over its band b11 (one caption row, one model-caption row); slide 15's hf/start beside the
# 691 px side column (its rule card, then its Watch card); slide 13's picture over the review table; slide 19's left column. A card, a
# rule card, a prediction with no picture or a check covers the picture area (pcover; a check pchk), one at a time, as 7.1.
import json, os, re, html as H
OUT = os.path.join(os.path.dirname(__file__), 'slides.html')
def js(v): return json.dumps(v, ensure_ascii=False)
# minutes per frame (RULES 9's floors: 0.25 per reveal or Watch line, 1 per check and per rule card, 0.5 per prediction, answer frame or
# short card; timers at least their minutes); each slide sums to plan section 5's minutes; budget.json holds the sums (46.25 + 46.25)
TIMES = {
 's01':[0.5], 's02':[0.25,0.5,0.25,0.5,0.25,0.5], 's03':[0.25,0.5,0.25,0.5,0.25,0.25,0.5,1.0], 's04':[0.5,0.75,0.75], 's05':[0.5,0.75,0.75,0.5],
 's06':[0.25,0.5,0.5,0.25,0.25,0.25,0.5,0.25,1.0,1.0,0.5], 's07':[0.5,0.25,0.25,0.25,1.0,0.5,0.25,1.0,0.5],
 's08':[1.0,0.25,0.5,0.25,0.25,0.5,0.25,0.5,0.25,1.0,0.5], 's09':[1.0,0.25,0.5,0.25,0.25,0.25,0.25,1.0,0.5],
 's10':[0.25,0.25,0.25,0.25,0.5,0.25,0.5,1.0,0.5], 's11':[1.0,0.25,0.5,0.25,0.25,0.25,1.0,0.5,0.5],
 's12':[0.25,0.5,0.25,0.25,0.5,0.5,0.25,0.5,1.0,0.5,0.5], 's13':[0.25,0.25,0.25,0.25,1.5,0.5],
 's14':[0.25,1.5,0.25,0.25,0.25], 's15':[1.0,0.25,0.5,0.25,0.25,0.25,0.25,0.25,1.0,0.5], 's16':[0.25,0.25,0.5,1.0,0.25,0.5,0.25,0.5,1.0,0.5],
 's17':[1.0,0.25,0.25,0.25,0.25,0.25,0.25,0.25,0.25,0.5,1.0,0.5], 's18':[0.25,0.25,0.5,0.5,0.25,0.25,0.25,0.5,1.0,0.5],
 's19':[0.5,0.25,0.25,0.25,0.25,0.25,0.25,0.25,0.25,4.0,0.25,0.25,0.25],
 's20':[0.5,0.1,0.1,0.1,0.1,0.1], 's21':[0.2,0.5,1,1.5,0.025,0.025], 's22':[0.2,0.5,1,1.5,0.025,0.025], 's23':[0.2,0.5,1,1.5,0.025,0.025],
 's24':[0.5,0.25,0.25,0.25,3.0,0.25,0.25,0.25,0.5], 's25':[0.2,0.2,0.2,0.2,0.2], 's26':[0.5]}
NOTES_ALL = {}
def frames(sid, fr):
    assert len(TIMES[sid]) == len(fr), (sid, len(TIMES[sid]), len(fr))
    for f, t in zip(fr, TIMES[sid]): f['t'] = t
    # the runtime's cue names the next frame by its first shown block's data-label: containers (hosts, bands, covers, the side column)
    # go after the block the frame is about
    for f in fr:
        if isinstance(f.get('show'), list):
            f['show'] = sorted(f['show'], key=lambda i: bool(re.search(r'-(sim\d?|row[a-z]?|side|cv\d?|cq|tl|col)$', i)))
    NOTES_ALL.setdefault(sid, []).extend(f.get('note', '') for f in fr)
    on = []
    for f in fr:
        sh = f.get('show', []); sh = [sh] if isinstance(sh, str) else sh
        hd = f.get('hide', []); hd = [hd] if isinstance(hd, str) else list(hd)
        new = [i for i in sh if re.fullmatch(r's\d\d-p\d+', i)]
        if new:
            stale = [i for i in on if i not in new and i not in hd]
            if stale: f['hide'] = hd + stale
            on = [i for i in on if i not in hd and i not in stale] + new
        else:
            on = [i for i in on if i not in hd]
    rows = ['{' + ','.join(f"{k}:{js(f[k])}" for k in ['show','hide','stage','cls','timer','focus','label','cue','t','note'] if k in f) + '}' for f in fr]
    return f"<script>Deck.frames('{sid}',[\n    " + ',\n    '.join(rows) + "\n  ]);</script>"
# a quantity never breaks across lines on screen: a number and its unit joined with a non-breaking space; an operator kept with the
# number after it; then the formulas' Unicode subscripts and charges as <sub> and <sup> (6.1's formulas, 6.3's sup-gap rule)
UNITS = r'mol/L|mS/cm|mol|M|°C|L|s|min'
def nb_text(t):
    t = re.sub(rf'(\d\.?) ({UNITS})(?![\w/²³])', r'\1&nbsp;\2', t)
    t = re.sub(r'(\S) ([×=]) ([\d(])', r'\1&nbsp;\2&nbsp;\3', t)
    return t
def chem_text(t):
    t = re.sub(r'[₀₁₂₃₄₅₆₇₈₉]+', lambda m: '<sub>' + m.group(0).translate(str.maketrans('₀₁₂₃₄₅₆₇₈₉', '0123456789')) + '</sub>', t)
    t = re.sub(r'[⁰¹²³⁴⁵⁶⁷⁸⁹]*[⁺⁻]', lambda m: '<sup>' + m.group(0).translate(str.maketrans('⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻', '0123456789+−')) + '</sup>', t)
    return t
def nb_html(h):
    out, skip = [], 0
    for part in re.split(r'(<[^>]+>)', h):
        if part.startswith('<'):
            if re.match(r'<(script|aside|svg|style)\b', part): skip += 1
            elif re.match(r'</(script|aside|svg|style)>', part): skip -= 1
            out.append(part)
        else:
            out.append(part if skip else chem_text(nb_text(part)))
    return ''.join(out)
# a write-frame blank keeps its punctuation (6.1)
def gapkeep(h):
    return re.sub(r'<span class="gap"></span>([.,;:?!)])', r'<span class="gapk"><span class="gap"></span>\1</span>', h)
def eqline(s):
    parts = s.split(' = ')
    return ' '.join(f'<span class="nw">{p}{" =" if k < len(parts) - 1 else ""}</span>' for k, p in enumerate(parts))
def slide(sid, cls, title, sec, ref, body, notes, fr):
    per = '1' if int(sid[1:]) <= 13 else '2'
    body = gapkeep(nb_html(body))
    NOTES_ALL.setdefault(sid, []).append(notes)
    return f'''<section class="slide {cls}" id="{sid}" data-period="{per}" data-title="{title}" data-sec="{sec}" data-ref="{ref}">
  <h2>{nb_html(title)}</h2>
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
def check(p, item, q, opts, col, ans, right, fb):
    # one row (col False) or stacked (col True), never 2 + 1; fb: the page's feedback per option, cut (the right one first "Right.");
    # data-item: the bank id (or "deck") the blueprint's Checks table lists for this slide
    L = 'col' if col else 'row'
    return f'''      <div class="card check" id="{p}-check" data-label="check" data-item="{item}">
        <p class="tag">Check</p>
        <p class="q" id="{p}-q">{q}</p>
        <ol class="opts{' col1' if col else ''}" id="{p}-opts" data-lay="{L}">{optli(p, opts, right, fb)}</ol>
        <div class="af"><p class="ans" id="{p}-ans" data-label="answer">{ans}</p><p class="fb" aria-live="polite"></p></div>
      </div>'''
def card(i, tag, lines, lab, cls='', extra=''):
    ps = ''.join(f'<p>{t}</p>' for t in lines)
    return f'      <div class="card{(" " + cls) if cls else ""}" id="{i}" data-label="{lab}"><p class="tag">{tag}</p>{ps}{extra}</div>'
def rail(p, names=('Think','Talk','Write','Self-check','Compare')):
    return '<ol class="rail">' + ''.join(f'<li id="{p}-r{k+1}">{t}</li>' for k, t in enumerate(names)) + '</ol>'
def sim(sid, name, label, extra=''):
    return f'<div class="sim{extra}" id="{sid}" data-sim="{name}" aria-label="{label}"></div>'
def ans_note(right, reason, wrong, dropped):
    # the answer frame's note: the right option and its reason, each wrong option with its feedback, the dropped option with its own
    return (f'{right} is right: {reason} ' + ' '.join(f'{l} ({o}): {f}' for l, o, f in wrong) +
            f' The page\'s fourth option, dropped here: "{dropped[0]}" Its feedback: "{dropped[1]}"')
# the model captions: labels in the band (34 px, --muted, .lbl), filled by the animation itself (sims-91 captions()); a zoom unit
def mcaps(host, i):
    return f'<p class="simcap lbl" id="{i}-m0" data-cap="{host}" data-k="0" data-label="model caption" data-zoom="caption"></p>'
def band(bid, cls, caps=(), host=None):
    cs = ''.join(f'\n      <p class="caprow{(" " + c) if c else ""}" id="{i}" data-label={js(lab)}>{t}</p>' for i, t, lab, c in caps)
    st = f'<div class="stack">{cs}\n    </div>' if caps else ''
    ms = mcaps(host, bid) if host else ''
    return f'''    <div class="ptrow rows {cls}" id="{bid}" data-label="caption">{st}{ms}</div>'''
def caps(p, rows, start=0):
    return [(f'{p}-p{k+start}', r[0], r[1], r[2] if len(r) > 2 else '') for k, r in enumerate(rows)]
def cover(i, inner, lab, cls='pcover'):
    return f'    <div class="{cls}" id="{i}" data-label="{lab}">{inner}</div>'
def bigcard(i, text, lab, cls='prompt', tag=None):
    t = f'<p class="tag">{tag}</p>' if tag else ''
    return f'<div class="card {cls}" id="{i}" data-label="{lab}">{t}<p class="big">{text}</p></div>'
def rulecard(i, lines, tag='Rule', cls=''):
    return f'<div class="card rule reg{(" " + cls) if cls else ""}" id="{i}" data-label="rule"><p class="tag">{tag}</p>' + ''.join(f'<p class="big">{t}</p>' for t in lines) + '</div>'
def watch(i, tag, steps, lab='watch'):
    # a Watch card: one step per press (each step a block of its own)
    li = ''.join(f'<li id="{i}-{k+1}" data-label="step {k+1}">{t}</li>' for k, t in enumerate(steps))
    return f'<div class="card watch" id="{i}" data-label="{lab}"><p class="tag">{tag}</p><ol class="wsteps">{li}</ol></div>'
GAP = '<span class="gap"></span>'
def bank(xs): return '<p class="bank"><b>Word bank:</b> ' + ' '.join(f'<span>{b}</span>' for b in xs) + '</p>'
# the lesson sheet's misconceptions (by number) and their corrections, for the notes
MIS = {1: ('"In water, an H⁺ ion travels alone, as a bare proton."', '"It bonds to a water molecule as the hydronium ion, H₃O⁺. H⁺(aq) is shorthand for it (§9.1.2)."'),
       2: ('"A base must have hydroxide, OH, in its formula."', '"Ammonia, NH₃, has no OH, yet it is a base: it takes an H⁺ from water, and that leaves OH⁻ ions behind (§9.1.3)."'),
       3: ('"An acid-base reaction needs water."', '"Hydrogen chloride gas passes an H⁺ to ammonia gas and forms solid ammonium chloride (§9.1.3)."'),
       4: ('"Conducting electricity shows that a solution is acidic."', '"Basic solutions conduct too: both contain ions. Litmus tells the two apart (§9.1.1; u91-r1)."'),
       5: ('"The conjugate base is the base of the reaction."', '"It is the acid\'s leftover, a product. In HSO₄⁻ + H₂O, the base that takes the H⁺ is H₂O (§9.1.4; u91-r12)."'),
       6: ('"H₃O⁺ and OH⁻ are a conjugate pair."', '"They differ by two H⁺. A conjugate pair differs by exactly one, as H₂O and OH⁻ do (§9.1.4; u91-r7)."')}
def mis(n): return f'Misconception {n} (the lesson sheet): {MIS[n][0]} Its correction: {MIS[n][1]}'
SAFE = 'Safety (the page\'s box): goggles and gloves; the teacher prepares every acid solution, and only the teacher handles hydrochloric acid; bases harm eyes and skin too; nothing is tasted.'
PCAP = 'A model of single particles. Atom colors show the element, not acid or base.'

S = []
DQ = ['Hydrogen chloride and ammonia react in the air, with no solution at all.', 'What makes a substance an acid or a base?', 'Why do chemists need more than one definition?']
DQREAD = '"Hydrogen chloride and ammonia react in the air, with no solution at all, yet chemists call it an acid-base reaction. What makes a substance an acid or a base, and why do chemists need more than one definition?"'
dqcard = lambda i, cls='': f'<div class="card dq reg{(" " + cls) if cls else ""}" id="{i}" data-label="driving question"><p class="tag">Driving question</p>' + ''.join(f'<p>{t}</p>' for t in DQ) + '</div>'
# ---------- 1 cover
S.append(slide('s01','t-cover','What makes an acid or a base','Lesson 9.1','Reading §9.1',f'''    {dqcard('s01-dq')}
    <div class="r800">
      <div class="key"><svg viewBox="0 0 120 100" role="img" aria-label="Next button"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M48 30v40l32-20Z" class="f-acc"/></svg><b>Next</b><span>next step</span></div>
      <div class="key"><svg viewBox="0 0 120 100" role="img" aria-label="Back button"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M72 30v40L40 50Z" class="f-acc"/></svg><b>Back</b><span>one step back</span></div>
      <div class="key"><svg viewBox="0 0 120 100" role="img" aria-label="Blank button"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><rect x="34" y="30" width="52" height="34" rx="4" class="f-ink"/><path d="M52 74h16" class="k-ink" stroke-width="5" stroke-linecap="round"/></svg><b>Blank</b><span>zoom part by part<br>twice fast: blank</span></div>
      <div class="key"><svg viewBox="0 0 120 100" role="img" aria-label="Start button"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M30 34v-8h10M90 34v-8H80M30 66v8h10M90 66v8H80" fill="none" class="k-acc" stroke-width="5" stroke-linecap="round"/><path d="M52 38v24l20-12Z" class="f-acc"/></svg><b>Start</b><span>full screen</span></div>
    </div>''',
 '<b>Driving question.</b> The page\'s, in full: ' + DQREAD + ' On screen it is split into three sentences of 14 words or fewer, the page\'s own first sentence first (plan revision 2, item 1). Slide 3 shows the white cloud; slide 11 answers it; the exit ticket (slide 24) argues it. '
 '<b>Periods.</b> Two periods: period 1 is slides 1 to 13 (tests, conducting, Arrhenius, its limits, Brønsted-Lowry and the gas reaction, ammonia in water, the one-picture summary); period 2 is slides 14 to 26 (follow the H⁺, conjugate pairs, writing conjugates, water plays both parts, I do, we do, you do, the checkpoints, the exit ticket). '
 '<b>Unit 9\'s order.</b> 9.1 defines acids and bases; 9.2 names them; 9.3 measures acidity; 9.4 sorts strong from weak (Lesson 9.4); 9.5 neutralization and titration. '
 '<b>Safety for the whole deck.</b> Goggles and gloves. The teacher prepares every acid solution, and only the teacher tests hydrochloric acid. Bases harm eyes and skin too. Nothing is tasted. The white cloud (slide 3) is a teacher demonstration in a fume hood only, with concentrated reagents the teacher alone handles. '
 '<b>Models.</b> The particle pictures are models of single particles: each atom a sphere at its covalent radius, its color the element (not acid or base). The color code: acid tags red, base tags blue, the H⁺ on the move violet (lilac in the dark theme). '
 '<b>Honors.</b> The page\'s Honors box (a third definition of acids and bases, by electron pairs) is for slide 11\'s notes only: never on screen, never assessed. '
 '<b>Sources.</b> The page\'s list: OpenStax Chemistry 2e 14.1; the conductivity of 0.100 M HCl, 39.1 mS/cm at 25 °C (the page\'s value); NIST CCCBDB for the drawn geometries; Cordero 2008 for the covalent radii. '
 '<b>Clicker.</b> Logitech R800: Next = PageDown, Back = PageUp (while zoomed: exit the zoom), Start/stop = F5 then Escape, Blank = period. Blank zooms one part of the slide per press, animation first; the press after the last part exits; two fast presses on an unzoomed slide blank the screen. Mouse: click an option to mark it right or wrong; click the slide number or the section label for the slide list. Laptop: N notes, O overview, T theme, Ctrl+P run-sheet.',
 [dict(note='Two periods. Read the driving question aloud; students copy it. Show the four clicker buttons once, so a zoom or a blank screen is on purpose.')]))
# ---------- 2 hook: pass the ball (a playground analogy; no chemistry; plan call 2)
HL = [('One player has the ball.', None), ('Watch the pass. What moves, and what stays put?', 'predict'), ('The ball moved. The players stayed.', 'pass'),
      ('Can the first player get the ball back? How?', 'predict'), ('Yes: the second player passes it back.', 'back')]
S.append(slide('s02','t-hook','Pass the ball','Hook','Reading §9.1.3 (a playground pass)',f'''    {sim('s02-sim','catch','A playground drawing: two players 700 pixels apart, a violet ball in the left player\'s hands; the ball arcs to the right player, then back.')}
    <div class="stack card band">
''' + '\n'.join(f'      <p class="line" id="s02-l{k}"{(" data-label=" + js(l)) if l else ""}>{t}</p>' for k, (t, l) in enumerate(HL)) + '''
      <div class="anl" id="s02-an" data-label="a playground puzzle"><p class="tag">A playground puzzle</p><p class="anlt">Chemists follow a tiny ball too: an H⁺ ion.</p><p class="anlt">Who gives it? Who takes it?</p></div>
    </div>''',
 'No chemistry yet: a playground analogy (plan call 2). The page\'s own model is called Pass the proton (slides 8 to 19). '
 'The first prediction is the analogy\'s point: the ball moves, the players stay. The second is the conjugates\' point (slide 16): the one who gave can take it back. '
 'The analogy\'s limit, said on slide 16: the players stay the same; particles change when the H⁺ moves. Listen for "the ball is the acid" (the acid is the particle that gives the H⁺, not the H⁺ itself).',
 [dict(show='s02-l0',stage='s02-sim:still',focus='s02-sim',note='A playground. One player has the ball. No chemistry yet.'),
  dict(hide='s02-l0',show='s02-l1',note='Prediction: watch the pass. What moves, and what stays put? Collect two answers; do not judge.'),
  dict(hide='s02-l1',show='s02-l2',stage='s02-sim:pass',note='The ball moved. The players stayed. The prediction\'s answer: only the ball moves.'),
  dict(hide='s02-l2',show='s02-l3',note='Prediction: can the first player get the ball back? How? Collect two answers.'),
  dict(hide='s02-l3',show='s02-l4',stage='s02-sim:back',note='Yes: the second player passes it back. Slide 16 comes back to this.'),
  dict(hide='s02-l4',show='s02-an',note='A playground puzzle: chemists follow a tiny ball too, an H⁺ ion. Who gives it? Who takes it? Leave it open; slide 11 names the giver and the taker. Listen for "the ball is the acid".')]))
# ---------- 3 launch: the white cloud (the page's opening scene; a teacher demonstration in a fume hood only)
LL = [('A fume hood holds two open bottles, a short distance apart.', None, False),
      ('One holds concentrated hydrochloric acid.<br>The other holds concentrated ammonia solution.<br>A teacher demonstration only.', 'the bottles', True),
      ('Invisible gases escape: hydrogen chloride and ammonia.', 'gases', False), ('The two gases meet. What will you see?', 'predict', False),
      ('A white cloud appears where they meet.', 'white cloud', False), ('It settles as a fine white solid: ammonium chloride.', 'white solid', False),
      ('No solution is involved. There is no water at all.<br>Chemists still call it an acid-base reaction.', 'no water', True)]
S.append(slide('s03','t-launch','The white cloud','Launch','Reading §9.1 (the opening)',f'''    {sim('s03-sim','cloud','A fume hood drawn in outline: two open bottles, concentrated hydrochloric acid and concentrated ammonia solution; dashed wisps of gas rise from both, a white cloud forms where they meet, then a white solid settles on the floor of the hood.')}
    <div class="card band fband" id="s03-band"><div class="stack">
''' + '\n'.join(f'      <p class="line{" lcard" if c else ""}" id="s03-l{k}"{(" data-label=" + js(l)) if l else ""}>{t}</p>' for k, (t, l, c) in enumerate(LL)) + f'''
    </div>
    {mcaps('s03-sim', 's03-band')}</div>
    {dqcard('s03-dq')}
    <div class="qrow" id="s03-st" data-label="write 60 s"><div><ol class="frames"><li>I think it is acid-base because {GAP}.</li></ol>{bank(["gas","water","solid","pass","particle"])}</div><div class="timer"></div></div>''',
 'The page\'s opening: hydrogen chloride and ammonia gases meet in the air and form a white cloud of ammonium chloride, with no solution at all. ' + SAFE + ' The fume hood and the concentrated reagents are the teacher\'s only; the deck shows a drawing, not a demonstration students run. '
 'Collect ideas for the question; slide 11 answers it (a proton passes from HCl to NH₃). Do not resolve it here. Listen for "it needs water" (' + mis(3) + ')',
 [dict(show='s03-l0',stage='s03-sim:bottles',focus='s03-sim',note='A fume hood holds two open bottles, a short distance apart. The caption says it: a teacher demonstration in a fume hood only.'),
  dict(hide='s03-l0',show='s03-l1',note='One holds concentrated hydrochloric acid; the other concentrated ammonia solution. A teacher demonstration only: the teacher alone handles these.'),
  dict(hide='s03-l1',show='s03-l2',stage='s03-sim:gases',note='Invisible gases escape from both: hydrogen chloride and ammonia. The dashed wisps are a drawing; the gases cannot be seen.'),
  dict(hide='s03-l2',show='s03-l3',note='Prediction: the two gases meet. What will you see? Collect three answers; do not judge.'),
  dict(hide='s03-l3',show='s03-l4',stage='s03-sim:cloud',note='A white cloud appears where they meet. The prediction\'s answer.'),
  dict(hide='s03-l4',show='s03-l5',stage='s03-sim:solid',note='It settles as a fine white solid: ammonium chloride.'),
  dict(hide='s03-l5',show='s03-l6',note='No solution is involved; there is no water at all. Yet chemists still call it an acid-base reaction. Ask: how can that be?'),
  dict(hide=['s03-sim','s03-band'],show=['s03-dq','s03-st'],timer=60,note='The driving question, with the starter and the bank: sixty seconds of writing. Collect two ideas; do not correct. Slide 11 answers it; the exit ticket argues it.')]))
# ---------- 4 predict now (the page's agree statements ag2, ag3, ag5 as A, B or C)
def pq(p, n, q, opts, lab):
    o = ''.join(f'<li class="opt"><b>{l}</b><span>{t}</span></li>' for l, t in zip('ABC', opts))
    return f'      <div class="card check" id="{p}" data-label="{lab}" data-mode="pick"><p class="tag">Question {n}</p><p class="q">{q}</p><ol class="opts col1" data-lay="col">{o}</ol></div>'
Q1, Q2, Q3 = 'In water, what happens to an H⁺ ion?', 'Must a base have OH in its formula?', 'Can water act as an acid in one reaction and a base in another?'
QO1 = ['It travels alone, as a bare proton.', 'It bonds to a water molecule.', 'It turns into hydrogen gas.']
QO2 = ['Yes: every base has OH in it.', 'Yes: a base gives its OH away.', 'No: some bases have no OH.']
QO3 = ['Yes: it can give or take an H⁺.', 'No: water is always neutral.', 'No: only dissolved compounds can.']
S.append(slide('s04','t-routine pn','Predict now','Predict','Reading §9.1 Agree or disagree',f'''    <div class="scale lbl"><span>A = 1 finger</span><span>B = 2 fingers</span><span>C = 3 fingers</span></div>
    <div class="pnq">
      <div class="stack top">
{pq('s04-q1',1,Q1,QO1,'question 1')}
{pq('s04-q2',2,Q2,QO2,'question 2')}
{pq('s04-q3',3,Q3,QO3,'question 3')}
      </div>
    </div>''',
 'No answers on this slide (B, C, A); students keep their letters; slide 24 returns all three. The questions are the page\'s agree-or-disagree statements ag2, ag3 and ag5 as A, B or C (the options the deck\'s own); ag1 (litmus) is slide 6\'s test and check; ag4 is the launch\'s question.',
 [dict(show='s04-q1',note='Hands up: one finger A, two B, three C. Count and write the counts on the board. Do not react; a click only highlights. Listen for "it travels alone" (' + mis(1) + ')'),
  dict(hide='s04-q1',show='s04-q2',note='Count hands. Listen for "every base has OH" (' + mis(2) + ')'),
  dict(hide='s04-q2',show='s04-q3',note='Count hands. Keep the three counts for slide 24.')]))
# ---------- 5 targets and words (eight word cards of fifteen terms, plan call 7; the Unit 9 legend)
W = [('acid-base indicator','indicador ácido-base','A dye whose color depends on how acidic or basic a solution is.'),
     ('hydronium ion','ion hidronio','H₃O⁺: a water molecule bonded to an H⁺ ion.'),
     ('Arrhenius acid','ácido de Arrhenius','A compound that forms H⁺ ions in water.'),
     ('Arrhenius base','base de Arrhenius','A compound that forms OH⁻ ions in water.'),
     ('Brønsted-Lowry acid','ácido de Brønsted-Lowry','A proton donor: it gives an H⁺ ion.'),
     ('Brønsted-Lowry base','base de Brønsted-Lowry','A proton acceptor: it takes an H⁺ ion.'),
     ('conjugate acid-base pair','par ácido-base conjugado','Two particles that differ by exactly one H⁺.'),
     ('amphiprotic','anfiprótico','Able to act as an acid or as a base.')]
wcs = [f'        <div class="wcard" id="s05-w{k+1}"><p class="t">{t}</p><p class="es">{es}</p><p class="m">{m}</p></div>' for k, (t, es, m) in enumerate(W)]
ICAN = [('9.1.1','tell acidic and basic solutions apart, and handle both safely.'),('9.1.2','use the Arrhenius definitions: the ions formed in water.'),
        ('9.1.3','find the acid and the base: who gives H⁺, who takes it.'),('9.1.4','name conjugate pairs, and explain how water plays both parts.')]
# the legend's four entries (plan section 3, word for word): an --cat pill, an --an pill, an H sphere in its --e ring, three CPK atoms
SWE = '<svg class="sw" viewBox="0 0 60 46" aria-hidden="true"><circle cx="30" cy="23" r="12" fill="#f2f4f3" class="k-ink" stroke-width="2"/><circle cx="30" cy="23" r="18" fill="none" class="k-e" stroke-width="5"/></svg>'
SWA = '<svg class="sw" viewBox="0 0 120 46" aria-hidden="true"><circle cx="22" cy="23" r="14" fill="#e5484d" class="k-ink" stroke-width="2"/><circle cx="60" cy="23" r="14" fill="#3d6fd6" class="k-ink" stroke-width="2"/><circle cx="98" cy="23" r="14" fill="#2fb35a" class="k-ink" stroke-width="2"/></svg>'
LEG = (f'<span><i class="i-cat">&nbsp;</i>acid (gives H⁺)</span><span><i class="i-an">&nbsp;</i>base (takes H⁺)</span>'
       f'<span>{SWE}H⁺ on the move</span><span>{SWA}atom (color = which element)</span>')
S.append(slide('s05','t-words','Targets and words','Targets','Reading §9.1 Vocabulary',f'''    <div class="stack">
      <div class="card" id="s05-ican" data-label="targets"><p class="tag">I can</p><ul class="ican">
''' + '\n'.join(f'        <li><b>{a}</b><span>{b}</span></li>' for a, b in ICAN) + f'''</ul></div>
      <div class="words" id="s05-wa" data-label="words 1 to 4">
{chr(10).join(wcs[:4])}
      </div>
      <div class="words" id="s05-wb" data-label="words 5 to 8">
{chr(10).join(wcs[4:])}
      </div>
    </div>
    <div class="legend" id="s05-leg" data-label="color code">{LEG}</div>''',
 'The Unit 9 color code, set by this deck (plan section 3; docs/handoff-9-1.md records it for 9.2 to 9.5), the legend\'s four entries word for word: acid (gives H⁺) red; base (takes H⁺) blue; H⁺ on the move violet (lilac in the dark theme), the moving hydrogen\'s ring, its "H⁺" tag in flight and the dashed arrow; atom (color = which element), the page\'s atom colors. '
 'Charges are "+" and "−" badges on a light card on every drawn ion; water and solutions a pale blue-gray; ions that are neither acid nor base (Na⁺, Ba²⁺, K⁺) and sugar gray. '
 'Eight word cards of the page\'s fifteen glossary terms (plan call 7), each meaning cut to 14 words or fewer, with the Spanish. The other seven, said on their slides: acid-base reaction (reacción ácido-base), conjugate acid (ácido conjugado), conjugate base (base conjugada), dissociation (disociación), ionization (ionización), neutralization (neutralización), strong electrolyte (electrolito fuerte).',
 [dict(show='s05-ican',note='Read the four targets. Students copy 9.1.1 to 9.1.4. They rate themselves on slide 25.'),
  dict(hide='s05-ican',show='s05-wa',note='Choral reading: English term, then the Spanish. Acid-base indicator: a dye whose color depends on how acidic or basic a solution is. Hydronium ion: H₃O⁺, a water molecule bonded to an H⁺ ion. Arrhenius acid and base: compounds that form H⁺ or OH⁻ ions in water.'),
  dict(hide='s05-wa',show='s05-wb',note='Brønsted-Lowry acid: a proton donor; Brønsted-Lowry base: a proton acceptor. Conjugate acid-base pair: two particles that differ by exactly one H⁺. Amphiprotic: able to act as an acid or as a base.'),
  dict(show='s05-leg',note='The color code: acid red, base blue, the H⁺ on the move violet; atom colors show the element, never acid or base.')]))
# ---------- 6 tests for acids and bases (wide; the tests over b11; the safety card, the zinc card and the rule card cover the picture,
# one at a time; the check alone)
S.append(slide('s06','t-concept wide','Tests for acids and bases','Tests','Reading §9.1.1',f'''    {sim('s06-sim','tests','A lab drawing: two beakers of clear solution, solution 1 and solution 2; a blue litmus strip dips into solution 1 and its wet end turns red; a red strip dips into solution 2 and turns blue; zinc pieces in solution 1 give bubbles; a carbonate chip in a fresh beaker of solution 1 gives bubbles.')}
{band('s06-row','b11',caps('s06',[('Two clear solutions. Which is acidic? Never taste: test instead.','two solutions'),('Litmus paper is an indicator, a dye. What might a blue strip do?','predict'),
  ('Blue litmus turns red: solution 1 is acidic.','blue litmus'),('Red litmus turns blue: solution 2 is basic.','red litmus'),('Zinc in the acidic solution gives hydrogen gas.','zinc'),
  ('A carbonate in the acidic solution gives carbon dioxide gas.','carbonate')]),'s06-sim')}
{cover('s06-cv1',card('s06-c1','Safety',['Wear goggles and gloves. Acids irritate eyes and skin.','The teacher prepares every acid solution.','Bases harm eyes and skin too. Nothing is tasted.'],'safety'),'safety')}
{cover('s06-cv2',card('s06-c2','Careful',['Zinc and aluminum react with strong bases too.','So use a metal test only when you know the solution is not basic.'],'metals'),'metals')}
{cover('s06-cv3',rulecard('s06-c3',['Acidic: blue litmus turns red. Gas with zinc or a carbonate.','Basic: red litmus turns blue.','Mixed in the right amounts, they cancel each other (neutralize).']),'rule')}
{cover('s06-cq',check('s06','u91-r1','A student tests an unknown solution. Which observation shows it is acidic?',['It conducts an electric current.','It gives off a gas with zinc.','It turns blue litmus paper red.'],True,
  'C. Acidic solutions turn blue litmus red; basic ones turn red litmus blue.','C',
  ['Basic solutions conduct too: both contain ions. Conducting does not tell the two apart.','Zinc also reacts with strong bases. A gas alone does not show it is acidic.','Right. Acidic solutions turn blue litmus red; basic solutions turn red litmus blue.']),'check','pcover pchk')}''',
 'The page\'s §9.1.1: acidic and basic solutions are told apart by tests, never by taste. ' + SAFE + ' Litmus is an acid-base indicator (a dye); magnesium also gives hydrogen with an acid; baking soda is a hydrogen carbonate and gives carbon dioxide (Unit 6). The page\'s sour-taste sentence is history only: never a test. '
 'The rule card is the page\'s table, cut; "neutralize" is the glossary\'s neutralization (neutralización), said here once. The check is u91-r1; it stands alone. Listen for "it conducts, so it is acidic" (' + mis(4) + ')',
 [dict(show=['s06-sim','s06-row','s06-p0'],stage='s06-sim:two',focus='s06-sim',note='Two clear solutions. Which is acidic? Never taste: test instead. The caption says it: the teacher prepares every solution.'),
  dict(hide=['s06-sim','s06-row'],show=['s06-cv1','s06-c1'],note='The page\'s safety box: goggles and gloves; acids irritate eyes and skin; the teacher prepares every acid solution; bases harm eyes and skin too; nothing is tasted.'),
  dict(hide='s06-cv1',show=['s06-sim','s06-row','s06-p1'],note='Prediction: litmus paper is an indicator, a dye. What might a blue strip do in solution 1? Collect two answers; do not judge.'),
  dict(show='s06-p2',stage='s06-sim:blue',note='Blue litmus turns red: solution 1 is acidic. The prediction\'s answer.'),
  dict(show='s06-p3',stage='s06-sim:red',note='Red litmus turns blue: solution 2 is basic.'),
  dict(show='s06-p4',stage='s06-sim:zinc',note='Zinc in the acidic solution gives hydrogen gas: the bubbles. Magnesium does the same.'),
  dict(hide=['s06-sim','s06-row'],show=['s06-cv2','s06-c2'],note='Careful: zinc and aluminum react with strong bases too, so a gas with a metal is a test only when the solution is known not to be basic.'),
  dict(hide='s06-cv2',show=['s06-sim','s06-row','s06-p5'],stage='s06-sim:carb',note='A carbonate chip in a fresh beaker of the acidic solution gives carbon dioxide gas. Baking soda does the same (Unit 6).'),
  dict(hide=['s06-sim','s06-row'],show=['s06-cv3','s06-c3'],note='The rule, the page\'s table: acidic, blue litmus turns red and a gas with zinc or a carbonate; basic, red litmus turns blue; mixed in the right amounts, they cancel each other (neutralize).'),
  dict(hide='s06-cv3',show=['s06-cq','s06-check'],note='Hands up for A, B or C. The check stands alone. Listen for "it conducts, so it is acidic" (misconception 4).'),
  dict(show='s06-ans',hide='s06-q',cls={'s06-c':'right','s06-check':'done'},note='The question steps back for the answer line. ' + ans_note('C','acidic solutions turn blue litmus red; basic solutions turn red litmus blue.',[('A','it conducts','basic solutions conduct too: both contain ions. Conducting does not tell the two apart.'),('B','a gas with zinc','zinc also reacts with strong bases, so a gas alone does not show that the solution is acidic.')],('It turns red litmus paper blue.','That is what a basic solution does. An acidic solution turns blue litmus red.')))]))
# ---------- 7 both kinds conduct (wide; the prediction covers the picture; the lamp over b11; the check alone, asked as the prediction;
# the answer picture ions; two cards)
S.append(slide('s07','t-concept wide','Both kinds conduct','Conducting','Reading §9.1.1',f'''    {sim('s07-sim','lamp','A lab drawing: a conductivity tester with two electrodes and a bulb, and three beakers, hydrochloric acid, sodium hydroxide solution and sugar water; the bulb lights in the acid and in the base and stays dark in the sugar water; then a close-up circle over each beaker shows its particles.')}
{band('s07-row','b11',caps('s07',[('Hydrochloric acid: the bulb lights.','acid'),('Sodium hydroxide solution: the bulb lights too.','base'),('Sugar water: the bulb stays dark.','sugar water'),
  ('Acid and base: ions. Sugar water: whole molecules.','close-ups')]),'s07-sim')}
{cover('s07-cv0',bigcard('s07-c0','A conductivity tester\'s bulb lights when a solution carries a current. Which will light?','predict',tag='Predict'),'predict')}
{cover('s07-cq',check('s07','u91-r10','Acidic and basic solutions both conduct. What do they have in common?',['Both contain dissolved ions.','Both contain H₃O⁺ as the main ion.','Both contain whole molecules.'],True,
  'A. Only charged particles that can move carry a current.','A',
  ['Right. Only charged particles that can move carry a current. Acids and bases both form ions in water.','In a basic solution OH⁻ is the main ion, and H₃O⁺ is very scarce. Both simply contain ions.','Whole neutral molecules carry no current: sugar water barely conducts. Ions do.']),'check','pcover pchk')}
{cover('s07-cv1',card('s07-c1','The page\'s number',['0.100 M HCl reads 39.1 mS/cm at 25 °C.','That is more than three times the reading of 0.100 M sodium chloride.','HCl is a strong electrolyte: in water it is almost all ions.'],'39.1 mS/cm'),'one number')}
{cover('s07-cv2',bigcard('s07-c2','Conducting does not tell an acid from a base. Litmus does.','conducting and litmus'),'conducting and litmus')}''',
 'The page\'s §9.1.1: both acidic and basic solutions conduct, because both contain ions; sugar water does not. The tester is the course\'s bulb tester (Units 4 and 8; plan call 8); no reading is drawn: the page\'s only number, 39.1 mS/cm for 0.100 M HCl at 25 °C, stands on a card (plan call 6). ' + SAFE + ' '
 'The H₃O⁺ ions move through water unusually fast (the page). A strong electrolyte (electrolito fuerte) is almost all ions in water (Unit 8). The check is u91-r10, asked as the prediction\'s follow-up; the close-ups are its answer picture. Listen for "only acids conduct" (' + mis(4) + ')',
 [dict(show=['s07-cv0','s07-c0'],note='Prediction: a conductivity tester\'s bulb lights when a solution carries a current. Which will light: hydrochloric acid, sodium hydroxide solution, sugar water? Hands up for each.'),
  dict(hide='s07-cv0',show=['s07-sim','s07-row','s07-p0'],stage='s07-sim:acid',focus='s07-sim',note='Hydrochloric acid: the bulb lights. The teacher alone tests hydrochloric acid.'),
  dict(show='s07-p1',stage='s07-sim:base',note='Sodium hydroxide solution: the bulb lights too. Bases harm eyes and skin too.'),
  dict(show='s07-p2',stage='s07-sim:sugar',note='Sugar water: the bulb stays dark.'),
  dict(hide=['s07-sim','s07-row'],show=['s07-cq','s07-check'],note='Hands up for A, B or C. Listen for "acids conduct because of H₃O⁺" and "only acids conduct" (misconception 4).'),
  dict(show='s07-ans',hide='s07-q',cls={'s07-a':'right','s07-check':'done'},note='The question steps back for the answer line. ' + ans_note('A','only charged particles that can move carry a current; acids and bases both form ions in water.',[('B','H₃O⁺ as the main ion','in a basic solution OH⁻ is the main ion, and H₃O⁺ is very scarce. Both simply contain ions.'),('C','whole molecules','whole neutral molecules carry no current: sugar water barely conducts. Ions do.')],('Both contain free electrons.','Electrons carry current in metal wires. In a solution the ions carry it (Unit 8).'))),
  dict(hide='s07-cq',show=['s07-sim','s07-row','s07-p3'],stage='s07-sim:ions',focus='s07-sim',note='The answer picture: in the acid, H₃O⁺ and Cl⁻ ions; in the base, Na⁺ and OH⁻ ions; in sugar water, whole sugar molecules. The caption: ions carry the current; whole molecules do not.'),
  dict(hide=['s07-sim','s07-row'],show=['s07-cv1','s07-c1'],note='The page\'s one number: 0.100 M HCl reads 39.1 mS/cm at 25 °C, more than three times the reading of 0.100 M sodium chloride. HCl is a strong electrolyte: in water it is almost all ions (Unit 8).'),
  dict(hide='s07-cv1',show=['s07-cv2','s07-c2'],note='Conducting does not tell an acid from a base; litmus does (slide 6).')]))
# ---------- 8 Arrhenius: ions in water (wide; the rule card first; hcl, then naoh over b11; the check alone)
S.append(slide('s08','t-concept wide','Arrhenius: ions in water','Arrhenius','Reading §9.1.2',f'''    {sim('s08-sim','pass','A ball-and-stick model: one hydrogen chloride molecule beside one water molecule; the hydrogen leaves the chlorine and bonds to the water\'s oxygen, giving a hydronium ion and a chloride ion, which drift apart; then a small cluster of solid sodium hydroxide whose sodium and hydroxide ions separate into water.')}
{band('s08-row','b11',caps('s08',[('A model: one HCl molecule beside one water molecule.','the model'),('Watch the H. Where will it end up?','predict'),
  ("Follow the H⁺: the H⁺ leaves the Cl and bonds to the water's O.",'the pass'),('HCl had no ions. In water it forms H₃O⁺ and Cl⁻ (ionization).','ions'),
  ('Solid sodium hydroxide: its Na⁺ and OH⁻ ions are already there.','solid NaOH'),('Drop it in water. What will its ions do?','predict'),
  ('In water the ions separate (dissociation). Each NaOH adds one OH⁻.','dissociation')]),'s08-sim')}
{cover('s08-cv0',rulecard('s08-c0',['In 1884, Svante Arrhenius defined acids and bases by their ions.','An Arrhenius acid forms H⁺ ions in water.','An Arrhenius base forms OH⁻ ions in water.']),'rule')}
{cover('s08-cv1',card('s08-c1','Hydronium',['H₃O⁺ is the hydronium ion. A bare H⁺ never travels alone in water.','H⁺(aq) is shorthand for H₃O⁺(aq).'],'hydronium'),'hydronium')}
{cover('s08-cq',check('s08','u91-r2','By the Arrhenius definitions, which compound is a base?',['HBr: it forms Br⁻ ions in water','KOH: it forms OH⁻ ions in water','NaCl: it forms Na⁺ ions in water'],True,
  'B. KOH(s) → K⁺(aq) + OH⁻(aq): it forms hydroxide ions.','B',
  ['HBr forms H₃O⁺ and Br⁻ in water, so it is an Arrhenius acid.','Right. An Arrhenius base forms hydroxide ions in water: KOH(s) → K⁺(aq) + OH⁻(aq).','NaCl forms Na⁺ and Cl⁻, but neither H⁺ nor OH⁻. It is neither an acid nor a base.']),'check','pcover pchk')}''',
 'The page\'s §9.1.2, the Arrhenius definitions (1884). The model is the page\'s Pass the proton: a model of single particles, each atom at its covalent radius; atom colors show the element, never acid or base. HCl forms ions it did not have (ionization, ionización); solid NaOH\'s ions were already there and separate (dissociation, disociación). '
 'Said as a second acid, the page\'s Watch (we1): HNO₃(aq) + H₂O(l) → H₃O⁺(aq) + NO₃⁻(aq); atoms match, and charges 0 = (+1) + (−1). The equations\' state symbols: (g) gas, (l) liquid, (s) solid, (aq) dissolved in water. Listen for "H⁺ floats alone" (' + mis(1) + ')',
 [dict(show=['s08-cv0','s08-c0'],note='The rule, the page\'s words: in 1884, Svante Arrhenius defined acids and bases by their ions. An Arrhenius acid forms H⁺ ions in water; an Arrhenius base forms OH⁻ ions in water.'),
  dict(hide='s08-cv0',show=['s08-sim','s08-row','s08-p0'],stage='s08-sim:hcl/start',focus='s08-sim',note='A model: one HCl molecule beside one water molecule, in water (the pale panel). The caption: a model of single particles; atom colors show the element, not acid or base.'),
  dict(show='s08-p1',note='Prediction: watch the H. Where will it end up? Collect two answers; do not judge.'),
  dict(show='s08-p2',stage='s08-sim:hcl/pass',note='Follow the H⁺: it leaves the Cl and bonds to the water\'s O. The ring marks it; it moves without its electron, as H⁺. Water becomes H₃O⁺, the hydronium ion; Cl becomes Cl⁻, the chloride ion.'),
  dict(show='s08-p3',stage='s08-sim:hcl/ions',note='HCl had no ions. In water it forms H₃O⁺ and Cl⁻: ionization. The badges show the charges. By Arrhenius, HCl is an acid: it forms H⁺, as H₃O⁺, in water.'),
  dict(hide=['s08-sim','s08-row'],show=['s08-cv1','s08-c1'],note='H₃O⁺ is the hydronium ion. A bare H⁺ never travels alone in water; H⁺(aq) is shorthand for H₃O⁺(aq). Misconception 1.'),
  dict(hide='s08-cv1',show=['s08-sim','s08-row','s08-p4'],stage='s08-sim:naoh/crystal',focus='s08-sim',note='Solid sodium hydroxide: its Na⁺ and OH⁻ ions are already there, in the crystal. Bases harm eyes and skin too.'),
  dict(show='s08-p5',note='Prediction: drop it in water. What will its ions do? Collect two answers.'),
  dict(show='s08-p6',stage='s08-sim:naoh/apart',note='In water the ions separate: dissociation. Each NaOH adds one OH⁻. By Arrhenius, NaOH is a base: it forms OH⁻ ions in water.'),
  dict(hide=['s08-sim','s08-row'],show=['s08-cq','s08-check'],note='Hands up for A, B or C. Listen for "HBr is a base because it forms ions".'),
  dict(show='s08-ans',hide='s08-q',cls={'s08-b':'right','s08-check':'done'},note='The question steps back for the answer line. ' + ans_note('B','an Arrhenius base forms hydroxide ions in water: KOH(s) → K⁺(aq) + OH⁻(aq).',[('A','HBr','HBr forms H₃O⁺ and Br⁻ in water, so it is an Arrhenius acid.'),('C','NaCl','NaCl forms Na⁺ and Cl⁻, but neither H⁺ nor OH⁻: it is neither an acid nor a base.')],('HNO₃, because it has O and H atoms','Holding O and H atoms is not enough. HNO₃ forms H₃O⁺ in water: an Arrhenius acid.')))]))
# ---------- 9 counting H₃O⁺ and OH⁻ (wide; the rule card first; ba over b11; the Finish-it card one line per press; the check alone)
FI = ['0.25 mol of Ba(OH)₂ dissolves. How many moles of OH⁻?', '0.25 mol × 2 mol OH⁻ per 1 mol Ba(OH)₂', '= 0.50 mol OH⁻. With the 0.25 mol of Ba²⁺: 0.75 mol of ions.']
S.append(slide('s09','t-concept wide','Counting H₃O⁺ and OH⁻','Arrhenius','Reading §9.1.2',f'''    {sim('s09-sim','pass','A ball-and-stick model: one formula unit of barium hydroxide, a large barium ion between two hydroxide ions; in water the barium ion and the two hydroxide ions separate.')}
{band('s09-row','b11',caps('s09',[('One formula unit of barium hydroxide, Ba(OH)₂.','one unit'),('How many OH⁻ ions will one Ba(OH)₂ give?','predict'),
  ('Ba(OH)₂ → Ba²⁺ + 2OH⁻: two OH⁻ from each unit.','two OH⁻')]),'s09-sim')}
{cover('s09-cv0',rulecard('s09-c0',['The formula tells how many OH⁻ ions each unit gives.','Coefficients are mole ratios, as in Units 6 and 8.']),'rule')}
{cover('s09-cv1',watch('s09-fi','Finish it',FI,'finish it'),'finish it')}
{cover('s09-cq',check('s09','u91-r3','Each dissolves completely in water. Which gives the most moles of OH⁻?',['0.12 mol of Ba(OH)₂','0.20 mol of KOH','0.15 mol of NaOH'],False,
  'A. Each Ba(OH)₂ gives two OH⁻: 0.12 × 2 = 0.24 mol.','A',
  ['Right. Each Ba(OH)₂ gives two OH⁻: 0.12 × 2 = 0.24 mol.','0.20 mol of KOH gives 0.20 mol of OH⁻. That is less than 0.24 mol.','0.15 mol of NaOH gives 0.15 mol of OH⁻. Ba(OH)₂ gives two OH⁻ per formula unit: 0.24 mol.']),'check','pcover pchk')}''',
 'The page\'s §9.1.2 on counting: the formula tells how many OH⁻ each unit gives; coefficients are mole ratios (Units 6 and 8). The Finish it is the page\'s we2: 0.25 mol × 2 = 0.50 mol OH⁻; with the 0.25 mol of Ba²⁺, 0.75 mol of ions. Its wrong answers: 0.25 (no subscript) and 0.75 (all the ions). '
 'For a fast group, the page\'s we3: 0.500 L × 0.020 mol/L = 0.010 mol Ba(OH)₂; × 2 = 0.020 mol OH⁻. Barium hydroxide is a base: it harms eyes and skin.',
 [dict(show=['s09-cv0','s09-c0'],note='The rule: the formula tells how many OH⁻ ions each unit gives. Coefficients are mole ratios, as in Units 6 and 8.'),
  dict(hide='s09-cv0',show=['s09-sim','s09-row','s09-p0'],stage='s09-sim:ba/start',focus='s09-sim',note='One formula unit of barium hydroxide, Ba(OH)₂: one Ba²⁺ between two OH⁻. The badges show the charges.'),
  dict(show='s09-p1',note='Prediction: how many OH⁻ ions will one Ba(OH)₂ give? Hands up: one, two, three.'),
  dict(show='s09-p2',stage='s09-sim:ba/apart',note='Ba(OH)₂ → Ba²⁺ + 2OH⁻: two OH⁻ from each unit. The equation\'s 2OH⁻ is blue, a base\'s ions.'),
  dict(hide=['s09-sim','s09-row'],show=['s09-cv1','s09-fi','s09-fi-1'],note='Finish it, one line per press. 0.25 mol of Ba(OH)₂ dissolves. How many moles of OH⁻? Students say the next step before the press.'),
  dict(show='s09-fi-2',note='0.25 mol × 2 mol OH⁻ per 1 mol Ba(OH)₂: the subscript of OH gives the mole ratio.'),
  dict(show='s09-fi-3',note='= 0.50 mol OH⁻. With the 0.25 mol of Ba²⁺, that is 0.75 mol of ions. The page\'s wrong answers: 0.25 (forgetting the subscript) and 0.75 (all the ions).'),
  dict(hide='s09-cv1',show=['s09-cq','s09-check'],note='Hands up for A, B or C. Listen for "0.20 mol KOH, the biggest number".'),
  dict(show='s09-ans',hide='s09-q',cls={'s09-a':'right','s09-check':'done'},note='The question steps back for the answer line. ' + ans_note('A','each Ba(OH)₂ gives two OH⁻: 0.12 × 2 = 0.24 mol, more than any of the others.',[('B','0.20 mol of KOH','0.20 mol of KOH gives 0.20 mol of OH⁻, less than the 0.24 mol from 0.12 mol of Ba(OH)₂.'),('C','0.15 mol of NaOH','0.15 mol of NaOH gives 0.15 mol of OH⁻. Ba(OH)₂ gives two OH⁻ per formula unit: 0.24 mol.')],('0.18 mol of LiOH','0.18 mol of LiOH gives 0.18 mol of OH⁻. Multiply the Ba(OH)₂ by 2: 0.24 mol.')))]))
# ---------- 10 what Arrhenius cannot explain (wide, no picture: the page's table one row per press, the prediction, the ammonia row, the
# card; the check alone (the deck's own item))
T10 = [('Hydrogen chloride, HCl','HCl + H₂O → H₃O⁺ + Cl⁻','acid'),('Nitric acid, HNO₃','HNO₃ + H₂O → H₃O⁺ + NO₃⁻','acid'),
       ('Sodium hydroxide, NaOH','NaOH → Na⁺ + OH⁻','base'),('Barium hydroxide, Ba(OH)₂','Ba(OH)₂ → Ba²⁺ + 2OH⁻','base'),('Ammonia, NH₃','its solution contains OH⁻','base, but how?')]
t10 = '\n'.join(f'          <tr id="s10-r{k+1}" data-label="{a.split(",")[0].lower()}"><td>{a}</td><td>{b}</td><td>{c}</td></tr>' for k, (a, b, c) in enumerate(T10))
S.append(slide('s10','t-concept wide','What Arrhenius cannot explain','Arrhenius','Reading §9.1.2',f'''    <div class="tcol" id="s10-col">
      <table class="tbl ar" id="s10-tbl" data-label="the page's table">
        <thead><tr><th>Substance</th><th>In water</th><th>Arrhenius</th></tr></thead>
        <tbody>
{t10}
        </tbody>
      </table>
      <div class="card prompt" id="s10-pr" data-label="predict"><p class="tag">Predict</p><p class="big">Ammonia, NH₃, turns red litmus blue. Where could its OH⁻ come from?</p></div>
      <div class="card" id="s10-c1" data-label="two limits"><p class="tag">Two limits</p><p>Limit 1: Arrhenius describes only water. The white cloud had none.</p><p>Limit 2: NH₃ has no OH, yet its solution has OH⁻.</p></div>
    </div>
{cover('s10-cq',check('s10','deck',"Ammonia's solution contains OH⁻ ions. What can't the Arrhenius definition explain?",['Why the solution turns red litmus blue.','Why ammonia dissolves in water.','Where the OH⁻ ions come from.'],True,
  'C. NH₃ has no OH of its own. The next slides show where it comes from.','C',
  ['The OH⁻ explains the litmus. The puzzle is where it comes from.','Dissolving is not the puzzle. The OH⁻ ions are.','Right. NH₃ has no OH of its own. The next slides show where it comes from.']),'check','pcover pchk')}''',
 'The page\'s §9.1.2, its table (Substance | In water | Arrhenius) and its last paragraph: "Ammonia counts as an Arrhenius base because its solution contains OH⁻, but the definition cannot explain where those ions come from." Two limits: Arrhenius describes only water (the white cloud had none), and NH₃ has no OH yet its solution has OH⁻. '
 'The check is the deck\'s own item (plan call 1), written from that paragraph; its three options and feedback are the deck\'s. Listen for "a base must have OH" (' + mis(2) + ')',
 [dict(show=['s10-col','s10-tbl','s10-r1'],note='The page\'s table, one row per press. Hydrogen chloride: HCl + H₂O → H₃O⁺ + Cl⁻; an Arrhenius acid (slide 8).'),
  dict(show='s10-r2',note='Nitric acid: HNO₃ + H₂O → H₃O⁺ + NO₃⁻; an acid (the page\'s Watch, we1).'),
  dict(show='s10-r3',note='Sodium hydroxide: NaOH → Na⁺ + OH⁻; a base (slide 8).'),
  dict(show='s10-r4',note='Barium hydroxide: Ba(OH)₂ → Ba²⁺ + 2OH⁻; a base (slide 9).'),
  dict(show='s10-pr',note='Prediction: ammonia, NH₃, turns red litmus blue. Where could its OH⁻ come from? Collect two ideas; slide 12 answers.'),
  dict(hide='s10-pr',show='s10-r5',note='The ammonia row: its solution contains OH⁻; base, but how? NH₃ has no OH of its own.'),
  dict(show='s10-c1',note='Limit 1: Arrhenius describes only water; the white cloud had none. Limit 2: NH₃ has no OH, yet its solution has OH⁻. Two puzzles for one definition.'),
  dict(hide='s10-col',show=['s10-cq','s10-check'],note='Hands up for A, B or C. The check is the deck\'s own item (plan call 1).'),
  dict(show='s10-ans',hide='s10-q',cls={'s10-c':'right','s10-check':'done'},note='The question steps back for the answer line. C is right: NH₃ has no OH of its own; the next slides show where the OH⁻ comes from. A (the litmus): the OH⁻ explains the litmus; the puzzle is where it comes from. B (dissolving): dissolving is not the puzzle; the OH⁻ ions are. (The deck\'s own item: no option was dropped.)')]))
