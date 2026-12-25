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
 's01':[0.5], 's02':[0.25,0.5,0.25,0.5,0.25,0.5], 's03':[0.25,0.5,0.25,0.5,0.25,0.25,0.5,1.0], 's04':[0.5,0.75,0.75], 's05':[0.25,0.25,0.75,0.75,0.5],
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
def bank(xs): return '<p class="bank"><b>Word bank:</b> ' + ' '.join(f'<span class="term">{b}</span>' for b in xs) + '</p>'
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
# the legend's four entries (plan section 3, word for word): an --cat pill, an --an pill, an H sphere in its --e ring, the H, O, N and Cl spheres
SWE = '<svg class="sw" viewBox="0 0 60 46" aria-hidden="true"><circle cx="30" cy="23" r="12" fill="#f2f4f3" class="k-ink" stroke-width="2"/><circle cx="30" cy="23" r="18" fill="none" class="k-e" stroke-width="5"/></svg>'
SWA = '<svg class="sw" viewBox="0 0 158 46" aria-hidden="true"><circle cx="22" cy="23" r="14" fill="#f2f4f3" class="k-ink" stroke-width="2"/><circle cx="60" cy="23" r="14" fill="#e5484d" class="k-ink" stroke-width="2"/><circle cx="98" cy="23" r="14" fill="#3d6fd6" class="k-ink" stroke-width="2"/><circle cx="136" cy="23" r="14" fill="#2fb35a" class="k-ink" stroke-width="2"/></svg>'
LEG = (f'<span><i class="i-cat">&nbsp;</i><span class="lt">acid (gives H⁺)</span></span><span><i class="i-an">&nbsp;</i><span class="lt">base (takes H⁺)</span></span>'
       f'<span>{SWE}<span class="lt">H⁺ on the move</span></span><span>{SWA}<span class="lt">atom (color = which element)</span></span>')
S.append(slide('s05','t-words','Targets and words','Targets','Reading §9.1 Vocabulary',f'''    <div class="stack">
      <div class="card" id="s05-ican" data-label="targets, period 1"><p class="tag">I can: period 1</p><ul class="ican">
''' + '\n'.join(f'        <li><b>{a}</b><span>{b}</span></li>' for a, b in ICAN[:2]) + f'''</ul></div>
      <div class="card" id="s05-ican2" data-label="targets, period 2"><p class="tag">I can: period 2</p><ul class="ican">
''' + '\n'.join(f'        <li><b>{a}</b><span>{b}</span></li>' for a, b in ICAN[2:]) + f'''</ul></div>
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
 [dict(show='s05-ican',note='Read the period 1 targets, 9.1.1 and 9.1.2. Students copy them.'),
  dict(hide='s05-ican',show='s05-ican2',note='The period 2 targets, 9.1.3 and 9.1.4. Students copy them. They rate themselves on all four on slide 25.'),
  dict(hide='s05-ican2',show='s05-wa',note='Choral reading: English term, then the Spanish. Acid-base indicator: a dye whose color depends on how acidic or basic a solution is. Hydronium ion: H₃O⁺, a water molecule bonded to an H⁺ ion. Arrhenius acid and base: compounds that form H⁺ or OH⁻ ions in water.'),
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
t10 = '\n'.join(f'          <tr><td>{a}</td><td class="slot"><span data-b="s10-a{k+1}" data-label="{a.split(",")[0].lower()}">{b}</span></td><td class="slot"><span data-b="s10-a{k+1}">{c}</span></td></tr>' for k, (a, b, c) in enumerate(T10))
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
 [dict(show=['s10-col','s10-tbl','s10-a1'],note='The page\'s table, its five substances, one row\'s cells per press. Hydrogen chloride: HCl + H₂O → H₃O⁺ + Cl⁻; an Arrhenius acid (slide 8).'),
  dict(show='s10-a2',note='Nitric acid: HNO₃ + H₂O → H₃O⁺ + NO₃⁻; an acid (the page\'s Watch, we1).'),
  dict(show='s10-a3',note='Sodium hydroxide: NaOH → Na⁺ + OH⁻; a base (slide 8).'),
  dict(show='s10-a4',note='Barium hydroxide: Ba(OH)₂ → Ba²⁺ + 2OH⁻; a base (slide 9).'),
  dict(show='s10-pr',note='Prediction: ammonia, NH₃, turns red litmus blue. Where could its OH⁻ come from? Collect two ideas; slide 12 answers.'),
  dict(hide='s10-pr',show='s10-a5',note='The ammonia row: its solution contains OH⁻; base, but how? NH₃ has no OH of its own.'),
  dict(show='s10-c1',note='Limit 1: Arrhenius describes only water; the white cloud had none. Limit 2: NH₃ has no OH, yet its solution has OH⁻. Two puzzles for one definition.'),
  dict(hide='s10-col',show=['s10-cq','s10-check'],note='Hands up for A, B or C. The check is the deck\'s own item (plan call 1).'),
  dict(show='s10-ans',hide='s10-q',cls={'s10-c':'right','s10-check':'done'},note='The question steps back for the answer line. C is right: NH₃ has no OH of its own; the next slides show where the OH⁻ comes from. A (the litmus): the OH⁻ explains the litmus; the puzzle is where it comes from. B (dissolving): dissolving is not the puzzle; the OH⁻ ions are. (The deck\'s own item: no option was dropped.)')]))
# ---------- 11 Brønsted-Lowry: a proton changes hands (wide; the rule card first; gas over b11; the check alone; the card)
S.append(slide('s11','t-concept wide','Brønsted-Lowry: a proton changes hands','Brønsted-Lowry','Reading §9.1.3',f'''    {sim('s11-sim','pass','A ball-and-stick model with no water: one hydrogen chloride molecule and one ammonia molecule; the hydrogen passes from hydrogen chloride to the ammonia, giving an ammonium ion and a chloride ion, which drift apart and pack with others into a small block of solid ammonium chloride.')}
{band('s11-row','b11',caps('s11',[('Back to the white cloud: HCl and NH₃ meet as gases.','the gases'),('Follow the H⁺. Which molecule gives it, and which takes it?','predict'),
  ('Follow the H⁺: HCl gives its H⁺ to NH₃.','the pass'),('Now there are two ions: NH₄⁺ and Cl⁻.','ions'),('The ions pack into the white solid, ammonium chloride.','the solid')]),'s11-sim')}
{cover('s11-cv0',rulecard('s11-c0',['In 1923, Brønsted and Lowry gave a broader definition.','A Brønsted-Lowry acid gives an H⁺ (proton donor).','A Brønsted-Lowry base takes an H⁺ (proton acceptor).']),'rule')}
{cover('s11-cq',check('s11','u91-r4','HCl(g) + NH₃(g) → NH₄Cl(s), with no water. Why is it acid-base?',['Both gases form H₃O⁺ where they meet.','HCl gives an H⁺ to NH₃: a proton transfer.','NH₃ gives OH⁻ ions to HCl.'],True,
  'B. HCl is the proton donor, NH₃ the acceptor: no water needed.','B',
  ['H₃O⁺ forms in water, and no water takes part. The H⁺ passes straight from HCl to NH₃.','Right. By Brønsted-Lowry, HCl is the proton donor and NH₃ the proton acceptor. No water is needed.','NH₃ has no OH⁻ to give. It takes an H⁺ from HCl instead.']),'check','pcover pchk')}
{cover('s11-cv1',bigcard('s11-c1','An acid-base reaction moves an H⁺ from the acid to the base.','acid-base reaction'),'acid-base reaction')}''',
 'The page\'s §9.1.3: in 1923 Brønsted and Lowry defined acids and bases by the H⁺ they give and take, with or without water. The launch\'s question answered: HCl gives its H⁺ to NH₃ in the air, a proton transfer, the idea Unit 6 used. A Brønsted-Lowry base needs a lone pair of electrons to bond the H⁺ (the glossary). The page\'s acid-base reaction (reacción ácido-base): an acid transfers H⁺ to a base. '
 'Honors, notes only and never assessed (the page\'s box "A third definition"): the Lewis definition, in which a base donates an electron pair and an acid accepts it; every Brønsted-Lowry reaction is also one. The white cloud is a teacher demonstration in a fume hood only. Listen for "an acid-base reaction needs water" (' + mis(3) + ')',
 [dict(show=['s11-cv0','s11-c0'],note='The rule, the page\'s words: in 1923, Brønsted and Lowry gave a broader definition. A Brønsted-Lowry acid gives an H⁺ (proton donor); a Brønsted-Lowry base takes an H⁺ (proton acceptor).'),
  dict(hide='s11-cv0',show=['s11-sim','s11-row','s11-p0'],stage='s11-sim:gas/start',focus='s11-sim',note='Back to the white cloud: HCl and NH₃ meet as gases. No water panel: there is no water at all.'),
  dict(show='s11-p1',note='Prediction: follow the H⁺. Which molecule gives it, and which takes it? Collect two answers.'),
  dict(show='s11-p2',stage='s11-sim:gas/pass',note='HCl gives its H⁺ to NH₃. HCl is the proton donor, the acid; NH₃ the proton acceptor, the base. The H⁺ bonds to the nitrogen\'s lone pair.'),
  dict(show='s11-p3',stage='s11-sim:gas/ions',note='Now there are two ions: NH₄⁺, the ammonium ion, and Cl⁻, the chloride ion. The badges show the charges.'),
  dict(show='s11-p4',stage='s11-sim:gas/solid',note='The ions pack into the white solid, ammonium chloride: the white cloud of slide 3.'),
  dict(hide=['s11-sim','s11-row'],show=['s11-cq','s11-check'],note='Hands up for A, B or C. Listen for "it needs water" (misconception 3).'),
  dict(show='s11-ans',hide='s11-q',cls={'s11-b':'right','s11-check':'done'},note='The question steps back for the answer line. ' + ans_note('B','by Brønsted-Lowry, HCl is the proton donor and NH₃ the proton acceptor. No water is needed.',[('A','H₃O⁺ where they meet','H₃O⁺ forms in water, and no water takes part. The H⁺ passes straight from HCl to NH₃.'),('C','NH₃ gives OH⁻','NH₃ has no OH⁻ to give. It takes an H⁺ from HCl instead.')],('A solid forms, and that marks an acid-base change.','Many reactions form solids, such as precipitation. What makes this one acid-base is the H⁺ transfer.'))),
  dict(hide='s11-cq',show=['s11-cv1','s11-c1'],note='An acid-base reaction moves an H⁺ from the acid to the base. The driving question\'s first part answered.')]))
# ---------- 12 ammonia in water (wide; nh3w over b11; two cards, the side-by-side card and the check alone; the card)
S.append(slide('s12','t-concept wide','Ammonia in water','Brønsted-Lowry','Reading §9.1.3',f'''    {sim('s12-sim','pass','A ball-and-stick model in water: one ammonia molecule beside one water molecule; the water passes a hydrogen to the ammonia, giving an ammonium ion and a hydroxide ion, which drift apart; then the hydrogen passes back and the starting molecules stand again.')}
{band('s12-row','b11',caps('s12',[('Ammonia in water: one NH₃ beside one water molecule.','the model'),('Which particle gives the H⁺ this time?','predict'),
  ('Follow the H⁺: the water gives its H⁺ to NH₃.','the pass'),('NH₄⁺ forms, and the water is left as OH⁻.','ions'),('⇌ means the reaction also runs backward.','the double arrow'),
  ('At any moment, only a small fraction of NH₃ holds an extra H⁺.','back')]),'s12-sim')}
{cover('s12-cv1',card('s12-c1','So',['So ammonia is a base: it takes a proton.','The OH⁻ comes from the water.'],'ammonia is a base'),'ammonia is a base')}
{cover('s12-cv3',card('s12-c3','Two definitions side by side',['Arrhenius: an acid forms H⁺ in water; a base forms OH⁻. Water only.','Brønsted-Lowry: an acid gives H⁺; a base takes H⁺. With or without water.'],'two definitions'),'two definitions')}
{cover('s12-cq',check('s12','u91-r11','Which statement about the two definitions is true?',['Every Arrhenius acid is also a Brønsted-Lowry acid.','Every Brønsted-Lowry base is also an Arrhenius base.','Brønsted-Lowry acids react only in water.'],True,
  'A. An Arrhenius acid gives H⁺ to water: a proton donor.','A',
  ['Right. An Arrhenius acid gives H⁺ to water, so it is a proton donor.','Not in the gas reaction. There NH₃ takes H⁺ from HCl with no water.','HCl gives H⁺ to NH₃ in the gas phase. Brønsted-Lowry does not need water.']),'check','pcover pchk')}
{cover('s12-cv4',bigcard('s12-c4','In the gas reaction, NH₃ is a Brønsted-Lowry base, not an Arrhenius base.','NH₃ in the gas'),'NH₃ in the gas')}''',
 'The page\'s §9.1.3, ammonia in water: NH₃(aq) + H₂O(l) ⇌ NH₄⁺(aq) + OH⁻(aq). Water gives the H⁺; NH₃ takes it; the OH⁻ comes from the water: slide 10\'s puzzle answered. The double arrow: the reaction also runs backward, and at any moment only a small fraction of NH₃ holds an extra H⁺ (the page\'s words; Lesson 9.4 makes it exact). '
 'The side-by-side card is the page\'s "Two definitions side by side", cut. The OH⁻ an Arrhenius base supplies takes H⁺ itself, so it is a Brønsted-Lowry base too. Listen for "a base must have OH" (' + mis(2) + ')',
 [dict(show=['s12-sim','s12-row','s12-p0'],stage='s12-sim:nh3w/start',focus='s12-sim',note='Ammonia in water: one NH₃ beside one water molecule, in water.'),
  dict(show='s12-p1',note='Prediction: which particle gives the H⁺ this time? Hands up: NH₃, or water.'),
  dict(show='s12-p2',stage='s12-sim:nh3w/pass',note='The water gives its H⁺ to NH₃. NH₃ takes it with its lone pair: NH₄⁺, the ammonium ion.'),
  dict(show='s12-p3',stage='s12-sim:nh3w/ions',note='NH₄⁺ forms, and the water is left as OH⁻, the hydroxide ion. The OH⁻ comes from the water: slide 10\'s puzzle answered.'),
  dict(hide=['s12-sim','s12-row'],show=['s12-cv1','s12-c1'],note='So ammonia is a base: it takes a proton. The OH⁻ comes from the water. Misconception 2 answered.'),
  dict(hide='s12-cv1',show=['s12-sim','s12-row','s12-p4'],note='The double arrow, ⇌, means the reaction also runs backward. The picture stays: the next press shows it. (The plan\'s card stands in the band, so the picture is up when the H⁺ passes back.)'),
  dict(show='s12-p5',stage='s12-sim:nh3w/back',note='The H⁺ passes back, and the starting molecules stand again. At any moment, only a small fraction of NH₃ holds an extra H⁺ (the page\'s words).'),
  dict(hide=['s12-sim','s12-row'],show=['s12-cv3','s12-c3'],note='The page\'s two definitions side by side. Arrhenius: an acid forms H⁺ in water, a base forms OH⁻; water only. Brønsted-Lowry: an acid gives H⁺, a base takes H⁺; with or without water.'),
  dict(hide='s12-cv3',show=['s12-cq','s12-check'],note='Hands up for A, B or C.'),
  dict(show='s12-ans',hide='s12-q',cls={'s12-a':'right','s12-check':'done'},note='The question steps back for the answer line. ' + ans_note('A','an Arrhenius acid forms H₃O⁺ by giving H⁺ to water, so it is a proton donor.',[('B','every Brønsted-Lowry base is Arrhenius','not in the gas reaction: there NH₃ takes H⁺ from HCl with no water, so Arrhenius does not apply.'),('C','only in water','HCl gives H⁺ to NH₃ in the gas phase. Brønsted-Lowry does not need water.')],('Arrhenius bases accept protons, but Brønsted-Lowry bases give OH⁻.','That mixes the two up. Arrhenius bases form OH⁻ in water; Brønsted-Lowry bases accept protons.'))),
  dict(hide='s12-cq',show=['s12-cv4','s12-c4'],note='In the gas reaction, NH₃ is a Brønsted-Lowry base, not an Arrhenius base: there is no water. Period 1\'s last concept slide.')]))
# ---------- 13 one picture: follow the H⁺ (t-summary: gas/sum over the review table; its rows' cells one row per press; the write step and
# the thread line take the picture's place)
RV = [('HCl + H₂O','HCl','H₂O','HCl: acid'),('NH₃ + H₂O','H₂O','NH₃','NH₃: base, not explained'),('HCl(g) + NH₃(g)','HCl','NH₃','does not apply')]
rvr = '\n'.join(f'          <tr><td>{a}</td>' + ''.join(f'<td class="slot"><span data-b="s13-a{k+1}" data-label="row {k+1}">{x}</span></td>' for x in (b, c, d)) + '</tr>' for k, (a, b, c, d) in enumerate(RV))
S.append(slide('s13','t-summary s13','One picture: follow the H⁺','Summary','Reading §9.1.1 to §9.1.3',f'''    <div class="s13top">
      <div class="s13pic" id="s13-pc">{sim('s13-sim','pass','The summary picture: hydrogen chloride and ammonia side by side, tagged acid, gives H plus, and base, takes H plus, with a dashed arrow from the hydrogen of hydrogen chloride to the ammonia.')}{mcaps('s13-sim','s13-cap')}</div>
      <div class="card s13wc" id="s13-w" data-label="write 90 s"><p class="tag">Write</p><ol class="frames"><li>An acid-base reaction moves an {GAP} from the acid to the base.</li></ol>{bank(["H⁺","OH⁻","water","donor","acceptor"])}<div class="timer"></div></div>
      <div class="card" id="s13-th" data-label="the thread"><p>Follow the H⁺.</p><p class="th2">Who gives it? Who takes it?</p></div>
    </div>
    <table class="tbl rvw" id="s13-tbl" data-label="the review table"><thead><tr><th>Reaction</th><th>Acid (gives H⁺)</th><th>Base (takes H⁺)</th><th>Arrhenius?</th></tr></thead><tbody>
{rvr}
    </tbody></table>''',
 'One picture closes period 1: the white cloud\'s reaction with its roles, and the page\'s review table (Reaction | Acid (gives H⁺) | Base (takes H⁺) | Arrhenius?), one row per press, word for word. The table\'s fourth row (H₂O + H₂O: acid H₂O, base H₂O, Arrhenius "neither") waits for slide 18. '
 'The thread, "Follow the H⁺.", is said here and stands in the band of every picture where the H⁺ moves. Period 1 ends: collect three notebooks; period 2 follows the H⁺ into conjugate pairs.',
 [dict(show='s13-tbl',stage='s13-sim:gas/sum',focus='s13-sim',note='One picture: HCl gives its H⁺; NH₃ takes it. The review table\'s three reactions, their cells to fill.'),
  dict(show='s13-a1',note='Row 1: HCl + H₂O. Acid HCl, base H₂O; by Arrhenius, HCl is an acid (slide 8).'),
  dict(show='s13-a2',note='Row 2: NH₃ + H₂O. Acid H₂O, base NH₃; by Arrhenius, NH₃ is a base, but the definition does not explain it (slides 10 and 12).'),
  dict(show='s13-a3',note='Row 3: HCl(g) + NH₃(g). Acid HCl, base NH₃; Arrhenius does not apply: no water (slide 11).'),
  dict(hide='s13-pc',show='s13-w',timer=90,note='Ninety seconds of writing with the frame and the word bank; the table stays up. Answer: H⁺.'),
  dict(hide='s13-w',show='s13-th',note='The thread line, said together: follow the H⁺. End of period 1; collect three notebooks.')]))
# ---------- 14 warm-up (period 2 starts; the questions first, then the timer with the frames and the bank, then one answer per press)
S.append(slide('s14','t-turn two','Warm-up','Warm-up','Reading §9.1.1 to §9.1.3',f'''    <div class="qrow" id="s14-q" data-label="answer in your notebook, 90 s">
      <div class="card"><p>Answer in your notebook.</p><ol class="frames"><li>Blue litmus turns {GAP} in an acid.</li><li>An Arrhenius base forms {GAP} ions in water.</li><li>In HCl(g) + NH₃(g), {GAP} gives the H⁺.</li></ol>{bank(["red","blue","OH⁻","H₃O⁺","HCl","NH₃"])}</div>
      <div class="timer"></div>
    </div>
    <table class="tbl fill wu" id="s14-tbl">
      <thead><tr><th>Question</th><th>Answer</th></tr></thead>
      <tbody>
        <tr><td>What color does blue litmus turn in an acid?</td><td class="slot"><span data-b="s14-a1" data-label="answer 1">Red: acidic solutions turn blue litmus red.</span></td></tr>
        <tr><td>Which ions does an Arrhenius base form in water?</td><td class="slot"><span data-b="s14-a2" data-label="answer 2">OH⁻, hydroxide ions.</span></td></tr>
        <tr><td>In the white cloud, which molecule gives the H⁺?</td><td class="slot"><span data-b="s14-a3" data-label="answer 3">HCl gives it, and NH₃ takes it.</span></td></tr>
      </tbody>
    </table>''',
 'Period 2 starts here. The three questions retrieve period 1: litmus (slide 6), the Arrhenius base (slides 8 and 9), and the white cloud\'s proton donor (slide 11). The frames and the bank are the support for the written answers.',
 [dict(note='Students read the three questions while you take attendance.'),
  dict(show='s14-q',timer=90,note='Ninety seconds. Students answer in the notebook with the three frames; the word bank stays up.'),
  dict(show='s14-a1',note='Red: acidic solutions turn blue litmus red (slide 6).'),
  dict(show='s14-a2',note='OH⁻, hydroxide ions (slide 8). Listen for "H₃O⁺".'),
  dict(show='s14-a3',note='HCl gives it, and NH₃ takes it (slide 11). Today: follow the H⁺ further.')]))
# ---------- 15 follow the H⁺ (wide; the rule card first; hf/start beside the rule card in the side column, then the Watch card there one
# step per press; hf/roles over b11; the check alone)
WE4 = ['HF → F⁻: one H fewer, charge 0 to 1−.','H₂O → H₃O⁺: one H more, charge 0 to 1+.','HF is the acid; H₂O is the base.','Check: 0 + 0 = (+1) + (−1).']
RULE15 = ['Compare each reactant with the product it becomes.','One H fewer, charge one lower: the acid gave the H⁺.','One H more, charge one higher: the base took the H⁺.']
S.append(slide('s15','t-concept wide','Follow the H⁺','Brønsted-Lowry','Reading §9.1.3',f'''    {sim('s15-sim','pass','A ball-and-stick model in water: one hydrogen fluoride molecule beside one water molecule; then the same with tags, hydrogen fluoride the acid, one H fewer, charge 0 to 1 minus, and water the base, one H more, charge 0 to 1 plus, and a dashed arrow between them.')}
{band('s15-row','b11',caps('s15',[('HF gives the H⁺, and H₂O takes it.','the roles')]),'s15-sim')}
    <div class="sidecol col acc" id="s15-side" data-label="beside the picture">
      <div class="card rule" id="s15-sr" data-label="rule"><p class="tag">Rule</p>{''.join(f'<p>{t}</p>' for t in RULE15)}</div>
      {watch('s15-wt','Watch',WE4)}
      <p class="caprow" id="s15-sp0" data-label="the model">A model: HF beside one water molecule.</p>
      <p class="caprow" id="s15-sp1" data-label="predict">Which reactant gives the H⁺: HF or H₂O?</p>
      {mcaps('s15-sim','s15-side')}
    </div>
{cover('s15-cv0',rulecard('s15-c0',RULE15),'rule')}
{cover('s15-cq',check('s15','u91-r5','NH₄⁺ + OH⁻ ⇌ NH₃ + H₂O. Which particle is the Brønsted-Lowry acid?',['NH₃: it can take an H⁺ from water','OH⁻: it becomes H₂O, one H more','NH₄⁺: it becomes NH₃, one H fewer'],True,
  'C. NH₄⁺ loses an H⁺ and becomes NH₃: the proton donor.','C',
  ['NH₃ is a product here. The acid is the reactant that loses an H⁺.','Gaining an H makes OH⁻ the proton acceptor: the base, not the acid.','Right. NH₄⁺ loses an H⁺ and becomes NH₃, so it is the proton donor.']),'check','pcover pchk')}''',
 'The page\'s rule (§9.1.3), cut into whole sentences: compare each reactant with the product it becomes; one H fewer and a charge one lower gave the H⁺ (the acid); one H more and a charge one higher took it (the base). The Watch is the page\'s we4, one step per press, beside the picture. '
 'The acid is always a reactant. The check (u91-r5) is slide 12\'s reaction run backward. The band does not repeat the canvas equation.',
 [dict(show=['s15-cv0','s15-c0'],note='The rule, the page\'s words: compare each reactant with the product it becomes. One H fewer, charge one lower: it gave the H⁺, so it is the acid. One H more, charge one higher: it took the H⁺, so it is the base. Thread: follow the H⁺.'),
  dict(hide='s15-cv0',show=['s15-sim','s15-side','s15-sr','s15-sp0'],stage='s15-sim:hf/start',focus='s15-sim',note='A model: HF beside one water molecule, in water. The rule stays beside it.'),
  dict(hide='s15-sp0',show='s15-sp1',note='Prediction: which reactant gives the H⁺, HF or H₂O? Use the rule. Hands up for each.'),
  dict(hide=['s15-sr','s15-sp1'],show=['s15-wt','s15-wt-1'],note='Watch, one step per press. HF → F⁻: one H fewer, charge 0 to 1−.'),
  dict(show='s15-wt-2',note='H₂O → H₃O⁺: one H more, charge 0 to 1+.'),
  dict(show='s15-wt-3',note='So HF is the acid; H₂O is the base. The prediction\'s answer.'),
  dict(show='s15-wt-4',note='Check: the charges balance, 0 + 0 = (+1) + (−1).'),
  dict(hide='s15-side',show=['s15-row','s15-p0'],stage='s15-sim:hf/roles',focus='s15-sim',note='The answer picture: HF the acid, one H fewer, charge 0 → 1−; H₂O the base, one H more, charge 0 → 1+. The dashed arrow shows where the H⁺ will go.'),
  dict(hide=['s15-sim','s15-row'],show=['s15-cq','s15-check'],note='Hands up for A, B or C. Students compare each reactant with its product.'),
  dict(show='s15-ans',hide='s15-q',cls={'s15-c':'right','s15-check':'done'},note='The question steps back for the answer line. ' + ans_note('C','NH₄⁺ loses an H⁺ and becomes NH₃, so it is the proton donor.',[('A','NH₃','NH₃ is a product here. The acid is the reactant that loses an H⁺.'),('B','OH⁻','gaining an H makes OH⁻ the proton acceptor: the base, not the acid.')],('H₂O: water can act as an acid','Water can act as an acid, but here it is a product. The acid is a reactant.')))]))
# ---------- 16 conjugate pairs (wide; hf over b11; the rule card covers it; the pairs; pass it back; the card; the check alone)
S.append(slide('s16','t-concept wide','Conjugate pairs','Conjugates','Reading §9.1.4',f'''    {sim('s16-sim','pass','A ball-and-stick model in water: hydrogen fluoride the acid and water the base; the hydrogen moves to the water, giving a fluoride ion and a hydronium ion; brackets mark the two pairs, HF and fluoride, water and hydronium; then the hydrogen passes back.')}
{band('s16-row','b11',caps('s16',[('HF gives, and H₂O takes. Now watch what is left.','the roles'),('Follow the H⁺: the H⁺ moves from HF to H₂O.','the pass'),
  ('After the pass, which particle could take the H⁺ back?','predict'),('Two pairs: HF and F⁻; H₂O and H₃O⁺.','the pairs'),('Pass it back. Which particle gives the H⁺ now?','predict'),
  ('Follow the H⁺: passed back, H₃O⁺ gives and F⁻ takes.','passed back')]),'s16-sim')}
{cover('s16-cv0',rulecard('s16-c0',['What is left of an acid is its conjugate base: F⁻.','A base that took an H⁺ is its conjugate acid: H₃O⁺.','A conjugate pair differs by exactly one H⁺.']),'rule')}
{cover('s16-cv1',card('s16-c1','Pass it back',['The conjugates act as acid and base.','Like the playground pass: the one who gave can take it back.'],'pass it back'),'pass it back')}
{cover('s16-cq',check('s16','u91-r7','Which of these is a conjugate acid-base pair?',['H₃O⁺ and OH⁻','H₂O and OH⁻','NH₄⁺ and NH₂⁻'],False,
  'B. They differ by exactly one H⁺: H₂O minus H⁺ is OH⁻.','B',
  ['They differ by two H⁺. A conjugate pair differs by exactly one.','Right. They differ by exactly one H⁺: H₂O minus H⁺ is OH⁻.','They differ by two H⁺. NH₄⁺ pairs with NH₃, and NH₃ with NH₂⁻.']),'check','pcover pchk')}''',
 'The page\'s §9.1.4: what is left of an acid is its conjugate base (base conjugada); a base that took an H⁺ is its conjugate acid (ácido conjugado); a conjugate pair differs by exactly one H⁺. The pass back is the page\'s "Pass it back": H₃O⁺ gives, F⁻ takes. '
 'The playground\'s limit, said here (plan call 2): the players stay the same, but particles change when the H⁺ moves. The band\'s last line keeps the plan\'s words in one row: its second sentence, "The conjugates act as acid and base.", opens the card that follows. Listen for "H₃O⁺ and OH⁻ are a pair" (' + mis(6) + ')',
 [dict(show=['s16-sim','s16-row','s16-p0'],stage='s16-sim:hf/roles',focus='s16-sim',note='HF gives, and H₂O takes. Now watch what is left.'),
  dict(show='s16-p1',stage='s16-sim:hf/pass',note='The H⁺ moves from HF to H₂O. Left behind: F⁻, the fluoride ion. Formed: H₃O⁺, the hydronium ion.'),
  dict(show='s16-p2',note='Prediction: after the pass, which particle could take the H⁺ back? Collect two answers.'),
  dict(hide=['s16-sim','s16-row'],show=['s16-cv0','s16-c0'],note='The rule, the page\'s words: what is left of an acid is its conjugate base, F⁻. A base that took an H⁺ is its conjugate acid, H₃O⁺. A conjugate pair differs by exactly one H⁺.'),
  dict(hide='s16-cv0',show=['s16-sim','s16-row','s16-p3'],stage='s16-sim:hf/pairs',note='Two pairs: HF and F⁻; H₂O and H₃O⁺. The brackets join each pair: one above the equation, one below. Red marks the acids, blue the bases.'),
  dict(show='s16-p4',note='Prediction: pass it back. Which particle gives the H⁺ now? Hands up: F⁻ or H₃O⁺.'),
  dict(show='s16-p5',stage='s16-sim:hf/back',note='Passed back: H₃O⁺ gives, and F⁻ takes. The tags read acid on H₃O⁺ and base on F⁻ for the reverse step.'),
  dict(hide=['s16-sim','s16-row'],show=['s16-cv1','s16-c1'],note='The conjugates act as acid and base. Like the playground pass: the one who gave can take it back. The limit: the players stay the same; particles change when the H⁺ moves.'),
  dict(hide='s16-cv1',show=['s16-cq','s16-check'],note='Hands up for A, B or C. A click on A shows its feedback: they differ by two H⁺. Listen for misconception 6.'),
  dict(show='s16-ans',hide='s16-q',cls={'s16-b':'right','s16-check':'done'},note='The question steps back for the answer line. ' + ans_note('B','they differ by exactly one H⁺: H₂O minus H⁺ is OH⁻.',[('A','H₃O⁺ and OH⁻','they differ by two H⁺. A conjugate pair differs by exactly one.'),('C','NH₄⁺ and NH₂⁻','they differ by two H⁺. NH₄⁺ pairs with NH₃, and NH₃ with NH₂⁻.')],('HNO₃ and NO₂⁻','They differ by an H and an O. A conjugate pair differs by one H⁺ only.')))]))
# ---------- 17 writing conjugates (wide, no picture: the rule card first; the page's table, its conjugates one row per press; the Watch
# covers the area one step per press; the card; the check alone)
T17 = [('HF','F⁻','H₂O','H₃O⁺'),('H₂O','OH⁻','NH₃','NH₄⁺'),('HCl','Cl⁻','NH₃','NH₄⁺'),('HCO₃⁻','CO₃²⁻','OH⁻','H₂O')]
t17 = '\n'.join(f'          <tr><td>{a}</td><td class="slot"><span data-b="s17-a{k+1}" data-label="row {k+1}">{b}</span></td><td>{c}</td><td class="slot"><span data-b="s17-a{k+1}">{d}</span></td></tr>' for k, (a, b, c, d) in enumerate(T17))
WE7 = ['Write the conjugate base of carbonic acid, H₂CO₃.','H₂CO₃, charge 0, minus H⁺','HCO₃⁻, the hydrogen carbonate ion','HCO₃⁻ can give an H⁺ or take one back.']
S.append(slide('s17','t-concept wide','Writing conjugates','Conjugates','Reading §9.1.4',f'''    <div class="tcol" id="s17-col">
      <table class="tbl cj" id="s17-tbl" data-label="the page's table">
        <thead><tr><th>Acid</th><th>Conjugate base</th><th>Base</th><th>Conjugate acid</th></tr></thead>
        <tbody>
{t17}
        </tbody>
      </table>
    </div>
{cover('s17-cv0',rulecard('s17-c0',['Conjugate base: remove one H, and lower the charge by one.','Conjugate acid: add one H, and raise the charge by one.']),'rule')}
{cover('s17-cv1',watch('s17-wt','Watch',WE7),'watch')}
{cover('s17-cv2',card('s17-c2','Careful',['The conjugate base is not the base of the reaction.','It is the acid\'s leftover, a product.'],'not the base'),'not the base')}
{cover('s17-cq',check('s17','u91-r6','What is the conjugate base of nitric acid, HNO₃?',['NO₃⁻','H₂NO₃⁺','NO₂⁻'],False,
  'A. Remove one H⁺: one H fewer, and a charge one lower.','A',
  ['Right. Remove one H⁺: one H fewer and a charge one lower.','That adds an H⁺, which gives a conjugate acid. The conjugate base has one H fewer.','NO₂⁻ is nitrite: it has one O fewer, not one H fewer. Only the H⁺ leaves.']),'check','pcover pchk')}''',
 'The page\'s §9.1.4 rule and table (Acid | Conjugate base | Base | Conjugate acid), the conjugates one row per press. The Watch is the page\'s we7: carbonic acid, H₂CO₃, gives up H⁺ to become HCO₃⁻, the hydrogen carbonate ion, which is amphiprotic (slide 18). '
 'Said: HNO₂ → NO₂⁻ and HSO₄⁻ → SO₄²⁻ (the page\'s examples). Listen for "the conjugate base is the base" (' + mis(5) + ')',
 [dict(show=['s17-cv0','s17-c0'],note='The rule, the page\'s words: conjugate base, remove one H and lower the charge by one; conjugate acid, add one H and raise the charge by one.'),
  dict(hide='s17-cv0',show=['s17-col','s17-tbl','s17-a1'],note='The page\'s table, the conjugates one row per press. HF\'s conjugate base is F⁻; H₂O\'s conjugate acid is H₃O⁺ (slide 16).'),
  dict(show='s17-a2',note='Row 2: H₂O gives OH⁻; NH₃ takes an H⁺ and gives NH₄⁺ (slide 12).'),
  dict(show='s17-a3',note='Row 3: HCl gives Cl⁻; NH₃ gives NH₄⁺ (slide 11).'),
  dict(show='s17-a4',note='Row 4: HCO₃⁻ gives CO₃²⁻; OH⁻ takes an H⁺ and gives H₂O (slide 19\'s I do).'),
  dict(hide='s17-col',show=['s17-cv1','s17-wt','s17-wt-1'],note='Watch, one step per press: write the conjugate base of carbonic acid, H₂CO₃.'),
  dict(show='s17-wt-2',note='H₂CO₃, charge 0, minus H⁺: one H fewer, the charge one lower.'),
  dict(show='s17-wt-3',note='HCO₃⁻, the hydrogen carbonate ion.'),
  dict(show='s17-wt-4',note='HCO₃⁻ can give an H⁺ or take one back: it is amphiprotic (slide 18).'),
  dict(hide='s17-cv1',show=['s17-cv2','s17-c2'],note='Careful: the conjugate base is not the base of the reaction. It is the acid\'s leftover, a product. Misconception 5.'),
  dict(hide='s17-cv2',show=['s17-cq','s17-check'],note='Hands up for A, B or C.'),
  dict(show='s17-ans',hide='s17-q',cls={'s17-a':'right','s17-check':'done'},note='The question steps back for the answer line. ' + ans_note('A','remove one H⁺: one H fewer and a charge one lower. HNO₃ and NO₃⁻ are a conjugate pair.',[('B','H₂NO₃⁺','that adds an H⁺, which gives a conjugate acid. The conjugate base has one H fewer.'),('C','NO₂⁻','NO₂⁻ is nitrite: it has one O fewer, not one H fewer. Only the H⁺ leaves.')],('OH⁻','A conjugate base is what is left of the acid after it gives up H⁺, here NO₃⁻.')))]))
# ---------- 18 water plays both parts (wide; two recaps drawn at once; the card; the prediction covers; ww over b11; the card; the check)
S.append(slide('s18','t-concept wide','Water plays both parts','Conjugates','Reading §9.1.4',f'''    {sim('s18-sim','pass','Ball-and-stick models in water: water takes the hydrogen from hydrogen fluoride; water gives a hydrogen to ammonia; then one water molecule passes a hydrogen to another, giving a hydroxide ion and a hydronium ion.')}
{band('s18-row','b11',caps('s18',[('With HF, water takes the H⁺: it acts as a base.','water as a base'),('With NH₃, water gives the H⁺: it acts as an acid.','water as an acid'),
  ('One water molecule beside another.','two water molecules'),('Follow the H⁺: one water molecule gives an H⁺ to the other.','the pass'),('H₂O + H₂O ⇌ H₃O⁺ + OH⁻: equal amounts form.','ions')]),'s18-sim')}
{cover('s18-cv1',bigcard('s18-c1','A substance that can give or take a proton is amphiprotic.','amphiprotic'),'amphiprotic')}
{cover('s18-cv2',bigcard('s18-c2','Can one water molecule pass an H⁺ to another?','predict',tag='Predict'),'predict')}
{cover('s18-cv3',card('s18-c3','Pure water',['At 25 °C, only about two water molecules in every billion are ionized.','Equal amounts of H₃O⁺ and OH⁻: pure water is neutral.'],'pure water'),'pure water')}
{cover('s18-cq',check('s18','u91-r9','Which of these can act both as a Brønsted-Lowry acid and as a base?',['CO₃²⁻','Na⁺','H₂PO₄⁻'],False,
  'C. It can give an H⁺ (HPO₄²⁻) or take one (H₃PO₄).','C',
  ['Carbonate has no H to give. It can only take an H⁺, so it acts only as a base.','Na⁺ neither gives nor takes H⁺. It is neither an acid nor a base.','Right. It can give an H⁺ (becoming HPO₄²⁻) or take one (becoming H₃PO₄).']),'check','pcover pchk')}''',
 'The page\'s §9.1.4: water takes the H⁺ from HF (a base) and gives an H⁺ to NH₃ (an acid): it is amphiprotic (anfiprótico), as HCO₃⁻ is (slide 17). Water with water: H₂O + H₂O ⇌ H₃O⁺ + OH⁻, equal amounts; at 25 °C only about two water molecules in a billion are ionized at any moment (the page). Lesson 9.3 makes the neutral point exact. '
 'The review table\'s fourth row, said: H₂O + H₂O, acid H₂O, base H₂O, Arrhenius "neither". The two recaps draw their end states at once (plan revision 2, item 9).',
 [dict(show=['s18-sim','s18-row','s18-p0'],stage='s18-sim:hf/pass',focus='s18-sim',note='A recap of slide 16, drawn at once: with HF, water takes the H⁺; it acts as a base.'),
  dict(show='s18-p1',stage='s18-sim:nh3w/pass',note='A recap of slide 12, drawn at once: with NH₃, water gives the H⁺; it acts as an acid.'),
  dict(hide=['s18-sim','s18-row'],show=['s18-cv1','s18-c1'],note='A substance that can give or take a proton is amphiprotic. Water is; so is HCO₃⁻.'),
  dict(hide='s18-cv1',show=['s18-cv2','s18-c2'],note='Prediction: can one water molecule pass an H⁺ to another? Hands up yes or no.'),
  dict(hide='s18-cv2',show=['s18-sim','s18-row','s18-p2'],stage='s18-sim:ww/start',note='One water molecule beside another.'),
  dict(show='s18-p3',stage='s18-sim:ww/pass',note='One water molecule gives an H⁺ to the other: the prediction\'s answer, yes.'),
  dict(show='s18-p4',stage='s18-sim:ww/ions',note='H₂O + H₂O ⇌ H₃O⁺ + OH⁻: equal amounts form. The chip: about 2 in every billion are ionized at 25 °C.'),
  dict(hide=['s18-sim','s18-row'],show=['s18-cv3','s18-c3'],note='At 25 °C, only about two water molecules in every billion are ionized. Equal amounts of H₃O⁺ and OH⁻: pure water is neutral.'),
  dict(hide='s18-cv3',show=['s18-cq','s18-check'],note='Hands up for A, B or C.'),
  dict(show='s18-ans',hide='s18-q',cls={'s18-c':'right','s18-check':'done'},note='The question steps back for the answer line. ' + ans_note('C','it can give an H⁺ (becoming HPO₄²⁻) or take one (becoming H₃PO₄): it is amphiprotic.',[('A','CO₃²⁻','carbonate has no H to give. It can only take an H⁺, so it acts only as a base.'),('B','Na⁺','Na⁺ neither gives nor takes H⁺. It is neither an acid nor a base.')],('H₃O⁺','H₃O⁺ gives an H⁺ to become water, but it does not take another. It acts only as an acid.')))]))
# ---------- 19 I do, we do, you do (t-example: the picture left with its caption under it, an accumulating column right; 7.1's slide 19)
STEPS = ['Compare each reactant with its product.','One H fewer: the acid. One H more: the base.','Pair each reactant with the product it becomes.']
YD = [('1. HPO₄²⁻ gives up an H⁺. Its conjugate base is PO₄ with what charge?','1. −3: PO₄³⁻, the phosphate ion.'),
      ('2. Which is the conjugate acid of HSO₄⁻: SO₄²⁻, H₃O⁺ or H₂SO₄?','2. H₂SO₄, sulfuric acid.'),
      ('3. Outside water, ammonia gives an H⁺ to a very strong base. Write its conjugate base.','3. NH₂⁻: one H fewer, charge one lower.')]
ydr = '\n'.join(f'        <tr><td><span class="yq">{q}</span><span class="slot ya" data-b="s19-a{k+1}" data-label="answer {k+1}">{a}</span></td></tr>' for k, (q, a) in enumerate(YD))
S.append(slide('s19','t-example w58','Acids and bases: I do, we do, you do','Practice','Reading §9.1.3, §9.1.4',f'''    <div class="leftcol"><div class="stack">
      {sim('s19-sim','pass','A ball-and-stick model: the hydrogen carbonate ion beside a hydroxide ion; the hydrogen passes to the hydroxide, giving a carbonate ion and a water molecule, with brackets for the pairs; then methylamine beside a water molecule, the water passing a hydrogen to the methylamine.')}
    </div>{mcaps('s19-sim','s19-cap')}</div>
    <div class="col acc" id="s19-col">
      <div class="card stepscard" id="s19-steps" data-label="steps"><p class="tag">Steps</p><ol class="steps">
''' + '\n'.join(f'        <li><span class="k">{k+1}.</span><span>{b}</span></li>' for k, b in enumerate(STEPS)) + f'''</ol></div>
      <div class="card ido" id="s19-i" data-label="I do"><p class="tag">I do</p><ol class="isteps">
        <li id="s19-i1" data-label="I do: question">Which reactant is the acid?</li>
        <li id="s19-i2">HCO₃⁻ → CO₃²⁻: one H fewer, charge one lower.</li>
        <li id="s19-i3">OH⁻ → H₂O: one H more, charge one higher.</li>
        <li id="s19-i4" data-label="I do: answer">Acid HCO₃⁻, base OH⁻. Pairs: HCO₃⁻ and CO₃²⁻; OH⁻ and H₂O.</li></ol></div>
      <div class="card ido" id="s19-w" data-label="we do"><p class="tag">We do</p><ol class="isteps">
        <li id="s19-w1" data-label="we do: question">Which reactant is the base?</li>
        <li id="s19-w2">CH₃NH₂ → CH₃NH₃⁺: one H more. It took the H⁺.</li>
        <li id="s19-w3" data-label="we do: answer">Base: CH₃NH₂, methylamine. Water gave the H⁺, as with ammonia.</li></ol></div>
      <div class="ydw" id="s19-yd" data-label="you do">
        <div class="qrow" id="s19-yq"><div class="card" data-zoom="none"><p>Work alone. Then compare.</p></div><div class="timer"></div></div>
        <table class="tbl compact yd ydstack" id="s19-ydt" data-label="you do"><tbody>
{ydr}
        </tbody></table>
      </div>
    </div>''',
 'The steps card is the deck\'s own, in the page\'s rule\'s order. I do: the page\'s we5 (HCO₃⁻ + OH⁻ → CO₃²⁻ + H₂O; HCO₃⁻ loses H⁺ and becomes CO₃²⁻, so it is the acid; OH⁻ takes the H⁺ and becomes H₂O, the base). We do: the page\'s we6 (CH₃NH₂, methylamine, takes H⁺ and becomes CH₃NH₃⁺: the base; water gives the H⁺, just as with ammonia). '
 'You do: 1 is the page\'s we8 (its wrong answer −1 reverses the direction: removing H⁺ lowers the charge); 2 is the page\'s we9 (SO₄²⁻ is HSO₄⁻\'s conjugate base, so HSO₄⁻ is amphiprotic too); 3 is u91-r8 (the page keeps "Outside water"; NH₄⁺ is the conjugate acid, NH₂⁺ gets the charge wrong, N³⁻ removes three). '
 'The pictures are the I do\'s and we do\'s answer pictures, with their conjugate tags and pair brackets. While circulating, ask each student which reactant ends with one H fewer.',
 [dict(show='s19-steps',stage='s19-sim:hco3/start',focus='s19-steps',note='The steps of every task today: compare each reactant with its product; one H fewer is the acid, one H more the base; pair each reactant with the product it becomes.'),
  dict(hide='s19-steps',show=['s19-i','s19-i1'],stage='s19-sim:hco3/start',focus='s19-sim',note='I do: HCO₃⁻ + OH⁻ → CO₃²⁻ + H₂O. Which reactant is the acid? Think aloud with the steps.'),
  dict(show='s19-i2',stage='s19-sim:hco3/start',note='Step 1: HCO₃⁻ → CO₃²⁻: one H fewer, charge one lower. HCO₃⁻ gave the H⁺.'),
  dict(show='s19-i3',note='OH⁻ → H₂O: one H more, charge one higher. OH⁻ took the H⁺.'),
  dict(show='s19-i4',note='So the acid is HCO₃⁻ and the base OH⁻. Pairs: HCO₃⁻ and CO₃²⁻; OH⁻ and H₂O. The hint: products are not reactants; choose from the left side.'),
  dict(stage='s19-sim:hco3/pass',label='the pass',note='The pass: the H⁺ moves from HCO₃⁻ to OH⁻. The tags name the products, carbonate ion and water molecule, with their conjugate tags; the brackets join the pairs.'),
  dict(hide=['s19-i1','s19-i2','s19-i3'],show=['s19-w','s19-w1'],stage='s19-sim:mea/start',note='We do: CH₃NH₂ + H₂O ⇌ CH₃NH₃⁺ + OH⁻. Which reactant is the base? Students say each step before the press. The I-do card shrinks to its result.'),
  dict(show='s19-w2',note='CH₃NH₂ → CH₃NH₃⁺: one H more. It took the H⁺.'),
  dict(show='s19-w3',stage='s19-sim:mea/pass',note='Base: CH₃NH₂, methylamine. Water gave the H⁺, as with ammonia (slide 12). The picture shows the pass with its pairs.'),
  dict(hide=['s19-steps','s19-i','s19-w'],show=['s19-yd','s19-yq','s19-ydt'],cls={'s19':'yd'},timer=240,label='you do, 4 min',note='You do: three items in the notebook, four minutes of silent work. Circulate. Hint for 1: removing an H⁺ lowers the charge by one.'),
  dict(show='s19-a1',note='1. −3: PO₄³⁻, the phosphate ion. The wrong answer −1 reverses the direction (the page\'s we8).'),
  dict(show='s19-a2',note='2. H₂SO₄, sulfuric acid. SO₄²⁻ is HSO₄⁻\'s conjugate base, so HSO₄⁻ is amphiprotic too (the page\'s we9).'),
  dict(show='s19-a3',note='3. NH₂⁻: one H fewer, charge one lower (u91-r8). NH₄⁺ is the conjugate acid; NH₂⁺ gets the charge wrong; N³⁻ removes three.')]))
# ---------- 20 checkpoint routine
steps = [('Think · 30 s','alone, no talking'),('Talk · 60 s','tell your partner, then listen'),('Write · 90 s','use the sentence frames'),('Self-check','Did you follow the H⁺: who gave it, who took it?'),('Compare','read the sample and fix one line')]
sr = '\n'.join(f'        <li id="s20-s{k+1}"><b class="lbl">{a}</b><span>{b}</span></li>' for k, (a, b) in enumerate(steps))
S.append(slide('s20','t-routine','Checkpoint routine','Checkpoint','Objectives 9.1.1 to 9.1.4',f'''    <div class="card prompt"><p>Each checkpoint uses five steps.</p></div>
    {rail('s20')}
    <ol class="steprows">
{sr}
    </ol>''',
 'Routine for slides 21 to 23: think 30 s, talk 60 s, write 90 s, self-check, compare, as 7.1. The self-check adds the thread: "Did you follow the H⁺: who gave it, who took it?"',
 [dict(note='Explain that the routine repeats for each question.')] +
 [dict(cls=dict([(f's20-r{j+1}','done') for j in range(k)] + [(f's20-s{j+1}','') for j in range(k)] + [(f's20-r{k+1}','now'),(f's20-s{k+1}','now')]),label=['think','talk','write','self-check','compare'][k],note=n) for k, n in enumerate(['Think: silent, no pencils.','Talk: partner A first, then partner B.','Write: the sentence frames and word bank stay on screen.','Self-check: tick each criterion you met. Did you follow the H⁺: who gave it, who took it?','Compare: read the sample answer and fix one line.'])]))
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
          dict(hide=f'{p}-think',show=f'{p}-talk',cls={f'{p}-r1':'done',f'{p}-r2':'now'},timer=60,note='Partner A speaks first, then B. Listen for: ' + listen),
          dict(hide=f'{p}-talk',show=f'{p}-write',cls={f'{p}-r2':'done',f'{p}-r3':'now'},timer=90,note='Students write in notebooks with the frames; the word bank stays up.'),
          dict(show=f'{p}-check',cls={f'{p}-r3':'done',f'{p}-r4':'now'},note='Students tick each criterion they met and fix one line. Did they follow the H⁺?'),
          dict(show=f'{p}-sample',hide=f'{p}-pr',cls={f'{p}-r4':'done',f'{p}-r5':'now'},note='The question steps back for the sample (the 35-word budget). ' + notes[1])]
    return slide(sid,'t-routine',title,'Checkpoint',ref,body,'Routine: think 30 s, talk 60 s, write 90 s, self-check, compare. The question stays on screen until the sample.',fr)
S.append(checkpoint('s21','Checkpoint 1','Objective 9.1.2',
  'A student says HCl and NaOH are both acids, because both formulas have H. Explain the error.',
  'Read the question. What decides it: the formula, or the ions in water?',
  [f'In water, HCl forms {GAP} ions, so it is an acid.',f'NaOH forms {GAP} ions, so it is a {GAP}.',f'The ions formed in {GAP} decide it.'],
  ['H₃O⁺','OH⁻','base','water','acid','formula'],
  ['the ions in water decide it?','HCl forms H₃O⁺: an acid?','NaOH forms OH⁻: a base?'],
  'In water, HCl forms H₃O⁺ ions, so it is an acid. NaOH forms OH⁻ ions, so it is a base. The ions formed in water decide it.',
  ['Read the prompt aloud. Ask: what does each form in water (slides 8 and 9)?','Compare with the sample. The criteria: what decides is the ion formed in water; HCl forms H₃O⁺; NaOH forms OH⁻, so it is a base (the page\'s §9.1.2).'],
  '"anything with H is an acid".'))
S.append(checkpoint('s22','Checkpoint 2','Objective 9.1.3',
  'A student says ammonia cannot be a base, because NH₃ has no OH. Explain the error.',
  'Read the question. Where does the OH⁻ in ammonia water come from?',
  [f'NH₃ {GAP} an H⁺ from a water molecule.',f'That water molecule is left as {GAP}.',f'So NH₃ is a Brønsted-Lowry {GAP}: a proton acceptor.'],
  ['takes','gives','OH⁻','H₃O⁺','base','acid'],
  ['NH₃ takes an H⁺ from water?','the water is left as OH⁻?','NH₃ is a proton acceptor, a base?'],
  'NH₃ takes an H⁺ from a water molecule. That water molecule is left as OH⁻. So NH₃ is a Brønsted-Lowry base: a proton acceptor.',
  ['Read the prompt aloud. Ask: which particle gave the H⁺ on slide 12?','Compare with the sample. The page\'s §9.1.3: ammonia takes an H⁺ from water, and that leaves OH⁻ ions behind.'],
  '"a base must have OH" (' + mis(2) + ')'))
S.append(checkpoint('s23','Checkpoint 3','Objective 9.1.4',
  'HSO₄⁻ + H₂O ⇌ SO₄²⁻ + H₃O⁺. A student says SO₄²⁻ is the base, because it is the conjugate base. Explain the error.',
  'Read the question. Which reactant takes the H⁺ going forward?',
  [f'The base is the reactant that {GAP} the H⁺: H₂O.',f'SO₄²⁻ is a {GAP}: the acid\'s leftover.',f'It can take the H⁺ back only in the {GAP} step.'],
  ['takes','gives','product','reactant','reverse','forward'],
  ['water is the base?','SO₄²⁻ is a product?','a base only in reverse?'],
  'The base is the reactant that takes the H⁺: H₂O. SO₄²⁻ is a product: the acid\'s leftover. It can take the H⁺ back only in the reverse step.',
  ['Read the prompt aloud. Ask: compare each reactant with the product it becomes.','Compare with the sample. The page\'s u91-r12, written: the conjugate base is the acid\'s leftover; the base of the forward reaction is the reactant that takes the H⁺, water. Its wrong options: "Nothing: the conjugate base is always the base"; "SO₄²⁻ is the acid, because it holds the most oxygen atoms"; "HSO₄⁻ is the base, because it carries a negative charge".'],
  '"the conjugate base is the base" (' + mis(5) + ')'))
# ---------- 24 predictions and exit ticket
def pa(p, n, letter, right, reason, lab):
    # the slide-4 stems are said, not shown: each answer card keeps the hands-up line inside the 35-word budget
    return f'''      <div class="card check done" id="{p}" data-label="{lab}" data-mode="none"><p class="tag">Question {n}</p><ol class="opts" data-lay="row"><li class="opt right"><b>{letter}</b><span>{right}</span></li></ol><p class="reason">{reason}</p></div>'''
BANK24 = ['proton','H⁺','hydronium ion','hydroxide ion','donor','acceptor','Arrhenius','Brønsted-Lowry','conjugate acid','conjugate base','amphiprotic']
ST24 = [f'By the Arrhenius definitions, an acid {GAP} and a base {GAP}.',f'The white cloud of ammonium chloride is an acid-base reaction because {GAP}.',
        f'Ammonia is a base even though it has no OH⁻, because {GAP}.',f'Water can act as an acid or a base, because {GAP}.']
SM24 = ['By the Arrhenius definitions, an acid forms H⁺ and a base forms OH⁻.','The white cloud is an acid-base reaction because HCl passes an H⁺ to NH₃.',
        'Ammonia is a base even though it has no OH⁻, because it takes H⁺.','Water can act as an acid or base, because it gives or takes H⁺.']
S.append(slide('s24','t-routine t-exit','Predictions and exit ticket','Exit ticket','Objectives 9.1.1 to 9.1.4',f'''    <div class="stack">
      <div class="phaseA" id="s24-A" data-label="answers">
        <div class="stack">
{pa('s24-p1',1,'B',QO1[1],'It travels as H₃O⁺, the hydronium ion.','answer 1')}
{pa('s24-p2',2,'C',QO2[2],'Ammonia takes an H⁺ from water, and OH⁻ is left.','answer 2')}
{pa('s24-p3',3,'A',QO3[0],'Water takes H⁺ from HF and gives H⁺ to NH₃.','answer 3')}
        </div>
        <p class="handsup">Hands up if you predicted this.</p>
      </div>
      <div class="phaseB" id="s24-B" data-label="exit ticket">
        {dqcard('s24-dq','prompt')}
        <div class="rt-main">
          <div class="acc">
            <div class="card phase" id="s24-fr" data-label="write"><p class="tag">Write</p><ol class="frames">''' + ''.join(f'<li>{x}</li>' for x in ST24) + f'''</ol>
            {bank(BANK24)}</div>
''' + '\n'.join(f'            <div class="card reg" id="s24-s{k+1}" data-label="sample {k+1}"><p class="tag">Sample, part {k+1}</p><p>{t}</p></div>' for k, t in enumerate(SM24)) + '''
          </div>
          <div class="timer"></div>
        </div>
      </div>
    </div>''',
 'Predictions from slide 4 come back first, one per press, each replacing the last; students check their letters. Each reason is the page\'s agree feedback, cut: ag2 "In water, an H⁺ ion does not stay bare: it bonds to a water molecule as the hydronium ion, H₃O⁺."; ag3 "Ammonia, NH₃, has no OH, yet it is a base: it takes an H⁺ from water, and that leaves OH⁻ ions."; ag5 "Water takes H⁺ from HF and gives H⁺ to NH₃: it is amphiprotic." The stems are said, not shown. '
 'Then the CER exit ticket on the driving question, which stays on screen throughout: the page\'s four starters and word bank, three minutes. The sample comes in four parts, each replacing the last, so no frame passes 35 words with the question on screen. Collect the exit tickets.',
 [dict(show=['s24-A','s24-p1'],note='Question 1 again: in water, what happens to an H⁺ ion? Answer B: it bonds to a water molecule; it travels as H₃O⁺, the hydronium ion (slide 8). Hands up if you predicted it; compare with the counts from slide 4.'),
  dict(hide='s24-p1',show='s24-p2',note='Question 2 again: must a base have OH in its formula? Answer C: no, some bases have none. Ammonia takes an H⁺ from water, and OH⁻ is left (slide 12).'),
  dict(hide='s24-p2',show='s24-p3',note='Question 3 again: can water act as an acid in one reaction and a base in another? Answer A: yes, it can give or take an H⁺. Water takes H⁺ from HF and gives H⁺ to NH₃ (slide 18).'),
  dict(hide='s24-A',show=['s24-B','s24-fr'],note='Exit ticket on the driving question: four starters and the word bank. Read the starters aloud.'),
  dict(timer=180,label='write 3 min',note='Three minutes of writing. Circulate: did each student follow the H⁺?'),
  dict(show='s24-s1',note='Sample, part 1: by the Arrhenius definitions, an acid forms H⁺ and a base forms OH⁻.'),
  dict(hide='s24-s1',show='s24-s2',note='Part 2: the white cloud is an acid-base reaction because HCl passes an H⁺ to NH₃.'),
  dict(hide='s24-s2',show='s24-s3',note='Part 3: ammonia is a base even though it has no OH⁻, because it takes H⁺.'),
  dict(hide='s24-s3',show='s24-s4',note='Part 4: water can act as an acid or base, because it gives or takes H⁺. Collect the tickets.')]))
# ---------- 25 rate your learning
RATE = [('9.1.1','tell acidic and basic solutions apart, safely.'),('9.1.2','classify with the Arrhenius definitions.'),
        ('9.1.3','find who gives H⁺ and who takes it.'),('9.1.4','name conjugate pairs; explain water\'s two parts.')]
T = [(a, b, c) for (a, b), c in zip(RATE, ['slides 6, 7','slides 8 to 10','slides 11, 12, 15','slides 16 to 18'])]
rt = '\n'.join(f'        <li id="s25-t{k+1}"><span><b class="mono lbl">{a}</b> {b}</span><span class="rev small">Review: {c}</span></li>' for k, (a, b, c) in enumerate(T))
S.append(slide('s25','t-routine','Rate your learning','Reflect','All objectives',f'''    <div class="scale lbl"><span>1 finger: not yet</span><span>2 fingers: almost</span><span>3 fingers: I can teach it</span></div>
    <p class="tag">I can</p>
    <ol class="rate">
{rt}
    </ol>''',
 'Fingers 1 to 3 for each target. Students below 3 revisit the review slides named on the right, then the missions.',
 [dict(note='Explain the scale: 1 not yet, 2 almost, 3 I can teach it.')] +
 [dict(cls=dict([(f's25-t{j+1}','') for j in range(k)] + [(f's25-t{k+1}','now')]),label=f'target {k+1}',note=f'Fingers for target 9.1.{k+1}. Note who shows 1 and point to the review slides.') for k in range(4)]))
# ---------- 26 next
MI = [('Who gives the proton','5 cases','<path d="M30 70a50 40 0 0 1 100 0" fill="none" class="k-e" stroke-width="6" stroke-dasharray="12 9" stroke-linecap="round"/><path d="M118 58l14 14-20 4Z" class="f-e"/><circle cx="30" cy="80" r="16" fill="#f2f4f3" class="k-ink" stroke-width="3"/><circle cx="130" cy="88" r="20" fill="#3d6fd6" class="k-ink" stroke-width="3"/>','a dashed arrow carries a hydrogen from one particle to another'),
      ('Which definition fits','4 cases','<rect x="12" y="20" width="62" height="80" rx="10" class="f-card2 k-ink" stroke-width="3"/><rect x="86" y="20" width="62" height="80" rx="10" class="f-card2 k-ink" stroke-width="3"/><path d="M26 46h34M26 62h34M26 78h22" class="k-cat" stroke-width="6" stroke-linecap="round"/><path d="M100 46h34M100 62h34M100 78h22" class="k-an" stroke-width="6" stroke-linecap="round"/>','two cards side by side, one for each definition'),
      ('Name the conjugate','4 cases','<path d="M24 34V20h112v14" fill="none" class="k-ink" stroke-width="5"/><path d="M24 20v14" class="k-cat" stroke-width="7"/><path d="M136 20v14" class="k-an" stroke-width="7"/><circle cx="40" cy="74" r="22" fill="#e5484d" class="k-ink" stroke-width="3"/><circle cx="120" cy="74" r="22" fill="#e5484d" class="k-ink" stroke-width="3"/><circle cx="62" cy="62" r="11" fill="#f2f4f3" class="k-ink" stroke-width="3"/>','a bracket joining a particle with one H more and the same particle with one H fewer')]
S.append(slide('s26','t-summary tnext','Next','Next','Missions 9.1',f'''    <div class="mrow m3">
''' + '\n'.join(f'      <div class="mission card"><svg viewBox="0 0 160 120" role="img" aria-label="Icon: {d}">{svg}</svg><b>{t}</b><span>{c}</span></div>' for t, c, svg, d in MI) + '''
    </div>
    <div class="card"><p class="big">Next: Lesson 9.2 names the acids and bases you have met.</p></div>''',
 'Missions for Lesson 9.1 (the page\'s three sets): Who gives the proton (5 cases), Which definition fits (4 cases), Name the conjugate (4 cases), in the next class or at home. '
 'The page\'s Next line: "Missions for Lesson 9.1: Who gives the proton, Which definition fits, and Name the conjugate. Lesson 9.2 then names the acids and bases you have met." (cut to one line).',
 [dict(note='Point to the three missions. Next: Lesson 9.2 names the acids and bases you have met.')]))

html = '<main id="stage">\n<div id="prog"><i></i></div>\n' + '\n'.join(S) + '''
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
assert '…' not in html and '...' not in html
assert len(S) == 26, len(S)
open(OUT, 'w', encoding='utf-8').write(html)
# budget.json: each slide's minutes, the sum of its frames' t
BUD = {k: round(sum(v), 3) for k, v in TIMES.items()}
open(os.path.join(os.path.dirname(__file__), 'budget.json'), 'w', encoding='utf-8').write(json.dumps(BUD) + '\n')
P1, P2 = sum(BUD[f's{i:02d}'] for i in range(1, 14)), sum(BUD[f's{i:02d}'] for i in range(14, 27))
assert abs(P1 - 46.25) < 1e-9 and abs(P2 - 46.25) < 1e-9, (P1, P2)
print('slides:', len(S), 'periods', P1, P2)
