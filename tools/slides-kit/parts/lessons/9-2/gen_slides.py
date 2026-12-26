# Generates slides.html: the 26 slides of Lesson 9.2, Naming acids and bases (workshop/plan/9-2.md revision 2, section 5; brief 01
# section C). Run by build.py 9 2. Helpers copied and adapted from parts/lessons/9-1/gen_slides.py (9.1's pattern, itself 7.1's; lessons
# never import each other).
# Each animation is placed only in the rooms the scratch bench proved for its stage (gen_scratch.py rooms()): the hook with its band;
# the launch with its band; a wide concept slide's picture over its band (b10 for the word tiles, one caption row; b11 for the drawings,
# the 3D ions and the charge tiles, one caption row and one model-caption row); slide 13's picture over the review table; slide 19's
# left column. A card, a rule card, a table, a Watch or a check covers the picture area (pcover; a check pchk), one at a time, as 9.1.
import json, os, re, html as H
OUT = os.path.join(os.path.dirname(__file__), 'slides.html')
def js(v): return json.dumps(v, ensure_ascii=False)
# minutes per frame (RULES 9's floors: 0.25 per reveal or Watch line, 1 per check and per rule card, 0.5 per prediction, answer frame or
# short card; timers at least their minutes); each slide sums to plan section 5's minutes; budget.json holds the sums (45.25 + 46.5)
TIMES = {
 's01':[0.5], 's02':[0.25,0.5,0.25,0.25,0.25,0.25,0.25,0.25], 's03':[0.25,0.5,0.25,0.5,0.5,1.5], 's04':[0.5,0.75,0.75], 's05':[0.5,0.5,0.5,0.5,0.5],
 's06':[1.0,0.25,0.5,0.25,0.25,0.5,0.5,1.0,0.5,0.25], 's07':[0.5,0.5,0.5,0.25,0.5,1.0,0.75], 's08':[1.0,0.25,0.5,0.5,1.0,0.5],
 's09':[1.0,0.25,0.5,0.5,0.5,0.5,1.0,0.5], 's10':[1.0,0.5,1.0,0.25,0.5,0.5,0.5,0.5,0.25], 's11':[1.0,0.75,0.25,0.25,0.25,0.25,0.25,0.25,1.0,0.5],
 's12':[1.0,0.25,0.5,0.25,0.25,1.0,0.5,0.5], 's13':[0.25,0.25,0.25,0.25,1.5,0.5],
 's14':[0.25,1.5,0.25,0.25,0.25], 's15':[0.5,1.0,0.5,0.5,1.0,1.0], 's16':[1.0,0.25,0.5,0.5,0.5,0.75,1.0,0.5],
 's17':[1.0,0.25,0.5,0.25,0.25,0.25,0.25,0.75,1.0,0.5], 's18':[0.5,0.5,0.5,1.0,0.5,1.0,0.5],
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
# a formula with its state symbol, and an ending written with its hyphen, never break across lines (nowrap spans); then the formulas'
# Unicode subscripts and charges as <sub> and <sup> (6.1's formulas, 6.3's sup-gap rule)
def nb_text(t):
    t = re.sub(r'(\S) ([×=]) ([\d(])', r'\1&nbsp;\2&nbsp;\3', t)
    t = re.sub(r'([)z]) \+ (\d*\()', r'\1&nbsp;+&nbsp;\2', t)   # a charge sum, 3(+1) + (−3) = 0 or z + 3(−1) = 0, never breaks
    t = re.sub(r'([A-Z][A-Za-z₀-₉⁰-⁹⁺⁻]*\((?:aq|g|l|s)\)[,.]?)', r'<span class="nw">\1</span>', t)
    t = re.sub(r'(?<![\w\-])(-(?:ide|ate|ite|ic|ous|ur|or|ing)-?|hydro-)(?![\w])([,.:;]?)', r'<span class="nw">\1\2</span>', t)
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
    # data-item: the bank id the blueprint's Checks table lists for this slide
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
# the model captions: labels in the band (34 px, --muted, .lbl), filled by the animation itself (sims-92 captions()); a zoom unit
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
MIS = {1: ('"HCl is always called hydrochloric acid."', '"HCl(g) is hydrogen chloride. Only its solution in water, HCl(aq), is hydrochloric acid (§9.2.1)."'),
       2: ('"The prefix hydro- means that the acid contains oxygen."', '"Hydro- marks a binary acid: hydrogen and one other element, with no oxygen at all (§9.2.1)."'),
       3: ('"Sulfuric acid and sulfurous acid are the same acid."', '"Sulfuric acid, H₂SO₄, comes from sulfate. Sulfurous acid, H₂SO₃, comes from sulfite, which has one O fewer (§9.2.2)."'),
       4: ('"Every H atom in the formula of an acid is given up as H⁺."', '"Acetic acid, CH₃COOH, has four H atoms but only one acidic H, for the 1− charge of acetate (§9.2.3; u92-r6)."'),
       5: ('"Ammonia, NH₃, should be named as a hydroxide."', '"Ammonia is a molecular base with no OH in its formula. Its solution is written NH₃(aq) (§9.2.4)."'),
       6: ('"Every metal hydroxide needs a Roman numeral."', '"Potassium forms only K⁺, so KOH is potassium hydroxide. Cobalt forms more than one ion, so Co(OH)₃ is cobalt(III) hydroxide (§9.2.4; u92-r7, u92-r9)."')}
def mis(n): return f'Misconception {n} (the lesson sheet): {MIS[n][0]} Its correction: {MIS[n][1]}'
SAFE = 'Safety (the unit\'s line): goggles and gloves; the teacher prepares every acid solution and alone handles the bottles; bases harm eyes and skin too; nothing is tasted. This lesson handles no solution: the bottles, the cylinder and the beaker are drawings.'
PCAP = 'A model of single particles. Atom colors show the element, not acid or base.'

S = []
DQ = ['Nitric acid and nitrous acid differ by one oxygen atom.', 'How do the names of acids and bases follow from their formulas?']
DQREAD = '"Nitric acid and nitrous acid differ by one oxygen atom. How do the names of acids and bases follow from their formulas?"'
dqcard = lambda i, cls='': f'<div class="card dq reg{(" " + cls) if cls else ""}" id="{i}" data-label="driving question"><p class="tag">Driving question</p>' + ''.join(f'<p>{t}</p>' for t in DQ) + '</div>'
# ---------- 1 cover
S.append(slide('s01','t-cover','Naming acids and bases','Lesson 9.2','Reading §9.2',f'''    {dqcard('s01-dq')}
    <div class="r800">
      <div class="key"><svg viewBox="0 0 120 100" role="img" aria-label="Next button"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M48 30v40l32-20Z" class="f-acc"/></svg><b>Next</b><span>next step</span></div>
      <div class="key"><svg viewBox="0 0 120 100" role="img" aria-label="Back button"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M72 30v40L40 50Z" class="f-acc"/></svg><b>Back</b><span>one step back</span></div>
      <div class="key"><svg viewBox="0 0 120 100" role="img" aria-label="Blank button"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><rect x="34" y="30" width="52" height="34" rx="4" class="f-ink"/><path d="M52 74h16" class="k-ink" stroke-width="5" stroke-linecap="round"/></svg><b>Blank</b><span>zoom part by part<br>twice fast: blank</span></div>
      <div class="key"><svg viewBox="0 0 120 100" role="img" aria-label="Start button"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M30 34v-8h10M90 34v-8H80M30 66v8h10M90 66v8H80" fill="none" class="k-acc" stroke-width="5" stroke-linecap="round"/><path d="M52 38v24l20-12Z" class="f-acc"/></svg><b>Start</b><span>full screen</span></div>
    </div>''',
 '<b>Driving question.</b> The page\'s, in full: ' + DQREAD + ' The page\'s opening: on a stockroom shelf, two bottles, HNO₃ nitric acid and HNO₂ nitrous acid; the formulas differ by one oxygen atom, the names by one ending; that is not a coincidence, because an acid\'s name follows from the anion it forms in water and a base\'s name from its ions, so a chemist who knows the rules reads a formula from a name and a name from a formula. Slide 3 shows the shelf; the exit ticket (slide 24) argues the question. '
 '<b>Periods.</b> Two periods: period 1 is slides 1 to 13 (the hook and the launch, binary acids, gas or solution, -ate to -ic, -ite to -ous, sulfur and phosphorus, binary or oxyacid, name to formula, the one-picture summary); period 2 is slides 14 to 26 (the warm-up, acetic acid, naming bases, Roman numerals, ammonia, I do, we do, you do, the checkpoints, the predictions revisited and the exit ticket). '
 '<b>Unit 9\'s order.</b> 9.1 defines acids and bases; 9.2 names them; 9.3 measures how acidic a solution is; 9.4 sorts acids by how far they ionize; 9.5 neutralization and titration. '
 '<b>Safety for the whole deck.</b> Goggles and gloves. The teacher prepares every acid solution. Bases harm eyes and skin too. Nothing is tasted. This lesson handles no solution: every bottle, cylinder and beaker on screen is a drawing. '
 '<b>Models.</b> The word tiles show how a name is built: kept pieces dark-edged, a removed ending dashed and gray, a piece the rule adds green-edged, the word acid red and the word hydroxide blue. The charge tiles are Unit 4\'s: each + stud one positive charge, each − socket one negative charge. The particle pictures are models of single particles; atom colors show the element, never acid or base. '
 '<b>Honors.</b> The page\'s Honors box (the chlorine family) is for slide 9\'s notes only: never on screen, never assessed. '
 '<b>Sources.</b> The page\'s list: OpenStax Chemistry 2e 2.7 (the naming of acids and bases); IUPAC 2005 recommendations, IR-8.1 (the common names of the oxyacids accepted); NIST CCCBDB for the drawn geometries of acetic acid, water, hydronium and ammonia; Cordero 2008 for the covalent radii. '
 '<b>Clicker.</b> Logitech R800: Next = PageDown, Back = PageUp (while zoomed: exit the zoom), Start/stop = F5 then Escape, Blank = period. Blank zooms one part of the slide per press, animation first; the press after the last part exits; two fast presses on an unzoomed slide blank the screen. Mouse: click an option to mark it right or wrong; click the slide number or the section label for the slide list. Laptop: N notes, O overview, T theme, Ctrl+P run-sheet.',
 [dict(note='Two periods. Read the driving question aloud; students copy it. Show the four clicker buttons once, so a zoom or a blank screen is on purpose.')]))
# ---------- 2 hook: a spelling rule you know (no chemistry; plan call 2)
HL = [('Add -ing to make.', None), ('Watch the e. What happens to it?', 'predict'), ('Drop the e, add -ing: making.', 'making'),
      ('Use the same rule on ride.', 'ride'), ('Same rule: riding.', 'riding'), ('Work back from smiling. What was the word?', 'predict'),
      ('smile: the e comes back.', 'smile'), ('A rule changes the ending, and you can work back.<br>Chemists name acids with rules like this.', 'a rule')]
S.append(slide('s02','t-hook','A spelling rule you know','Hook','Reading §9.2 (a spelling rule)',f'''    {sim('s02-sim','swap','Word tiles: the tiles mak and e; the e tile turns dashed and lifts away, an ing tile slides in and the word reads making; the same for ride and riding; then smil and ing, the ing tile leaves, an e tile returns and the word reads smile.')}
    <div class="stack card band">
''' + '\n'.join(f'      <p class="line{" lcard" if k == len(HL) - 1 else ""}" id="s02-l{k}"{(" data-label=" + js(l)) if l else ""}>{t}</p>' for k, (t, l) in enumerate(HL)) + '''
    </div>''',
 'No chemistry yet: a spelling rule students already know (plan call 2). "make → making: drop the e, add -ing" is the move "nitrate → nitric acid: drop -ate, add -ic acid" (slides 6 and 8); "smiling → smile" works back, as slide 12 works back from a name to its anion. '
 'The rule\'s limit, said once: spelling rules have exceptions, and so do acid names (sulfur keeps its -ur-, slide 10; acetic acid\'s formula, slide 15). The page: "a chemist who knows the rules can read a formula from a name and a name from a formula."',
 [dict(show='s02-l0',stage='s02-sim:make/word',focus='s02-sim',note='Add -ing to make. Two tiles: mak and e. No chemistry yet.'),
  dict(hide='s02-l0',show='s02-l1',note='Prediction: watch the e. What happens to it? Collect two answers; do not judge.'),
  dict(hide='s02-l1',show='s02-l2',stage='s02-sim:make/swap',note='Drop the e, add -ing: making. The dashed tile is the ending the rule removes; the green-edged tile is the piece the rule adds.'),
  dict(hide='s02-l2',show='s02-l3',stage='s02-sim:ride/word',note='Use the same rule on ride. Students say the new word before the press.'),
  dict(hide='s02-l3',show='s02-l4',stage='s02-sim:ride/swap',note='Same rule: riding. The e goes, -ing comes.'),
  dict(hide='s02-l4',show='s02-l5',stage='s02-sim:back/word',note='Prediction: work back from smiling. What was the word? Collect two answers.'),
  dict(hide='s02-l5',show='s02-l6',stage='s02-sim:back/swap',note='smile: the e comes back. Working back undoes the rule.'),
  dict(hide='s02-l6',show='s02-l7',note='A rule changes the ending, and you can work back. Chemists name acids with rules like this. The limit: spelling has exceptions, and so do acid names.')]))
# ---------- 3 launch: two bottles on a shelf (the page's opening scene)
LL = [('Two bottles stand side by side on a stockroom shelf.', None, False), ('One is nitric acid, one is nitrous acid.<br>Guess: which label is which?', 'predict', True),
      ('HNO₃ is nitric acid. HNO₂ is nitrous acid.', 'the names', False), ('One O fewer, and a different ending: -ic and -ous.', 'one O fewer', False),
      ('That is not by chance.<br>A chemist who knows the rules reads one from the other.', 'not by chance', True)]
S.append(slide('s03','t-launch','Two bottles on a shelf','Launch','Reading §9.2 (the opening)',f'''    {sim('s03-sim','shelf','A drawing of a stockroom shelf: two brown glass bottles on the lower board, labeled HNO3 and HNO2; then the names nitric acid and nitrous acid join the labels; then a bracket between the formulas reads one O fewer, and the endings ic and ous are outlined.')}
    <div class="card band fband" id="s03-band"><div class="stack">
''' + '\n'.join(f'      <p class="line{" lcard" if c else ""}" id="s03-l{k}"{(" data-label=" + js(l)) if l else ""}>{t}</p>' for k, (t, l, c) in enumerate(LL)) + f'''
    </div>
    {mcaps('s03-sim', 's03-band')}</div>
    {dqcard('s03-dq')}
    <div class="qrow" id="s03-st" data-label="write 60 s"><div><ol class="frames"><li>I think the ending tells {GAP}.</li></ol>{bank(["oxygen","ending","anion","formula","rule"])}</div><div class="timer"></div></div>''',
 'The page\'s opening scene: two bottles on a stockroom shelf, HNO₃ nitric acid and HNO₂ nitrous acid; the formulas differ by one oxygen atom, the names by one ending, and that is not a coincidence. ' + SAFE + ' Concentrated nitric acid is corrosive; the bottles are the teacher\'s only. '
 'Collect ideas for the question; slides 8 and 9 answer them (nitrate gives nitric acid; nitrite, with one O fewer, gives nitrous acid). Do not resolve it here.',
 [dict(show='s03-l0',stage='s03-sim:bottles',focus='s03-sim',note='Two bottles stand side by side on a stockroom shelf. The caption says it: a drawing; only the teacher handles acid bottles.'),
  dict(hide='s03-l0',show='s03-l1',note='Prediction: one is nitric acid, one is nitrous acid. Guess: which label is which? Hands up for each bottle; do not judge.'),
  dict(hide='s03-l1',show='s03-l2',stage='s03-sim:names',note='HNO₃ is nitric acid. HNO₂ is nitrous acid. The prediction\'s answer; the acid word is red, as in 9.1.'),
  dict(hide='s03-l2',show='s03-l3',stage='s03-sim:diff',note='One O fewer, and a different ending: -ic and -ous. The outlined endings are the pieces a rule chose.'),
  dict(hide='s03-l3',show='s03-l4',note='That is not by chance. A chemist who knows the rules reads one from the other. Ask: what could the rule be?'),
  dict(hide=['s03-sim','s03-band'],show=['s03-dq','s03-st'],timer=60,note='The driving question, with the starter and the bank: sixty seconds of writing. Collect two ideas; do not correct. Slides 8 and 9 answer it; the exit ticket argues it.')]))
# ---------- 4 predict now (the page's agree statements ag1, ag3, ag5 as A, B or C)
def pq(p, n, q, opts, lab):
    o = ''.join(f'<li class="opt"><b>{l}</b><span>{t}</span></li>' for l, t in zip('ABC', opts))
    return f'      <div class="card check" id="{p}" data-label="{lab}" data-mode="pick"><p class="tag">Question {n}</p><p class="q">{q}</p><ol class="opts col1" data-lay="col">{o}</ol></div>'
Q1, Q2, Q3 = 'Is HCl always called hydrochloric acid?', 'Are sulfuric acid and sulfurous acid the same acid?', 'Should ammonia, NH₃, be named as a hydroxide?'
QO1 = ['Yes: the formula decides the name.', 'Yes: HCl is an acid in every state.', 'No: the gas is hydrogen chloride.']
QO2 = ['No: sulfurous acid has one O fewer.', 'Yes: both names come from sulfur.', 'Yes: -ic and -ous mean the same.']
QO3 = ['Yes: every base is a hydroxide.', 'No: it has no OH, so it stays ammonia.', 'Yes: its name is ammonium hydroxide.']
S.append(slide('s04','t-routine pn','Predict now','Predict','Reading §9.2 Agree or disagree',f'''    <div class="scale lbl"><span>A = 1 finger</span><span>B = 2 fingers</span><span>C = 3 fingers</span></div>
    <div class="pnq">
      <div class="stack top">
{pq('s04-q1',1,Q1,QO1,'question 1')}
{pq('s04-q2',2,Q2,QO2,'question 2')}
{pq('s04-q3',3,Q3,QO3,'question 3')}
      </div>
    </div>''',
 'No answers on this slide (C, A, B); students keep their letters; slide 24 returns all three. The questions are the page\'s agree-or-disagree statements ag1, ag3 and ag5 as A, B or C (the options the deck\'s own); ag2 (hydro- and oxygen) is slide 6\'s card; ag4 (one acidic H for each negative charge) is slide 12\'s card.',
 [dict(show='s04-q1',note='Hands up: one finger A, two B, three C. Count and write the counts on the board. Do not react; a click only highlights. Listen for "the formula decides the name" (' + mis(1) + ')'),
  dict(hide='s04-q1',show='s04-q2',note='Count hands. Listen for "both come from sulfur, so they are the same" (' + mis(3) + ')'),
  dict(hide='s04-q2',show='s04-q3',note='Count hands. Keep the three counts for slide 24. Listen for "every base is a hydroxide" (' + mis(5) + ')')]))
# ---------- 5 targets and words (the page's five glossary terms; the Unit 9 legend with 9.2's two entries)
W = [('Stock system','nomenclatura de Stock','A Roman numeral in parentheses gives a metal ion\'s charge.'),
     ('binary acid','ácido binario','An acid of hydrogen and one other element, such as HCl.'),
     ('oxyacid','oxiácido','An acid of hydrogen, oxygen and a third element, such as HNO₃.'),
     ('polyatomic ion','ion poliatómico','A group of bonded atoms with one overall charge, such as SO₄²⁻.'),
     ('state symbol','símbolo de estado','(s) solid, (l) liquid, (g) gas, (aq) dissolved in water.')]
wcs = [f'        <div class="wcard" id="s05-w{k+1}"><p class="t">{t}</p><p class="es">{es}</p><p class="m">{m}</p></div>' for k, (t, es, m) in enumerate(W)]
ICAN = [('9.2.1','name binary acids, and tell hydrogen chloride gas from hydrochloric acid.'),('9.2.2','name oxyacids from their anions: -ate to -ic, -ite to -ous.'),
        ('9.2.3','write an acid\'s formula: one H⁺ for each negative charge.'),('9.2.4','name bases and write their formulas: hydroxides and ammonia.')]
# the legend (plan section 3): 9.1's four entries word for word (an --cat pill, an --an pill, an H sphere in its --e ring, the H, O, N and
# Cl spheres), then 9.2's two: a --metal tile with a − socket, an --accent-edged word tile "-ic"
SWE = '<svg class="sw" viewBox="0 0 60 46" aria-hidden="true"><circle cx="30" cy="23" r="12" fill="#f2f4f3" class="k-ink" stroke-width="2"/><circle cx="30" cy="23" r="18" fill="none" class="k-e" stroke-width="5"/></svg>'
SWA = '<svg class="sw" viewBox="0 0 158 46" aria-hidden="true"><circle cx="22" cy="23" r="14" fill="#f2f4f3" class="k-ink" stroke-width="2"/><circle cx="60" cy="23" r="14" fill="#e5484d" class="k-ink" stroke-width="2"/><circle cx="98" cy="23" r="14" fill="#3d6fd6" class="k-ink" stroke-width="2"/><circle cx="136" cy="23" r="14" fill="#2fb35a" class="k-ink" stroke-width="2"/></svg>'
SWM = '<svg class="sw" viewBox="0 0 90 46" aria-hidden="true"><path d="M8 6h74a4 4 0 0 1 4 4v30H56V30H34v10H4V10a4 4 0 0 1 4-4Z" class="f-metalt k-metal" stroke-width="3"/><path d="M38 22h14" class="k-metal" stroke-width="4" stroke-linecap="round"/></svg>'
LEG = (f'<span><i class="i-cat">&nbsp;</i><span class="lt">acid (gives H⁺)</span></span><span><i class="i-an">&nbsp;</i><span class="lt">base (takes H⁺)</span></span>'
       f'<span>{SWE}<span class="lt">H⁺ on the move</span></span><span>{SWA}<span class="lt">atom (color = which element)</span></span>'
       f'<span>{SWM}<span class="lt">neither acid nor base</span></span><span><span class="wtile" aria-hidden="true">-ic</span><span class="lt">piece a rule adds</span></span>')
S.append(slide('s05','t-words','Targets and words','Targets','Reading §9.2 Vocabulary',f'''    <div class="stack">
      <div class="card" id="s05-ican" data-label="targets, period 1"><p class="tag">I can: period 1</p><ul class="ican">
''' + '\n'.join(f'        <li><b>{a}</b><span>{b}</span></li>' for a, b in ICAN[:2]) + f'''</ul></div>
      <div class="card" id="s05-ican2" data-label="targets, period 2"><p class="tag">I can: period 2</p><ul class="ican">
''' + '\n'.join(f'        <li><b>{a}</b><span>{b}</span></li>' for a, b in ICAN[2:]) + f'''</ul></div>
      <div class="words" id="s05-wa" data-label="words 1 to 3">
{chr(10).join(wcs[:3])}
      </div>
      <div class="words" id="s05-wb" data-label="words 4 and 5">
{chr(10).join(wcs[3:])}
      </div>
    </div>
    <div class="legend" id="s05-leg" data-label="color code">{LEG}</div>''',
 'The Unit 9 color code (plan section 3; docs/handoff-9-1.md set it, docs/handoff-9-2.md records 9.2\'s additions), the legend\'s six entries: 9.1\'s four word for word, acid (gives H⁺) red, base (takes H⁺) blue, H⁺ on the move violet (lilac in the dark theme), atom (color = which element); then 9.2\'s two, neither acid nor base gray (the metal ions and the acids\' anions on the charge tiles) and piece a rule adds green-edged (hydro-, -ic, -ous, -ur-, -or-, a Roman numeral). '
 'The page\'s five glossary terms, each meaning cut to 14 words or fewer, with the Spanish (cognates: nomenclatura de Stock, ácido binario, oxiácido, ion poliatómico, símbolo de estado). Unit 4 met the Stock system and polyatomic ions; the state symbols come from Units 6 and 8.',
 [dict(show='s05-ican',note='Read the period 1 targets, 9.2.1 and 9.2.2. Students copy them.'),
  dict(hide='s05-ican',show='s05-ican2',note='The period 2 targets, 9.2.3 and 9.2.4. Students copy them. They rate themselves on all four on slide 25.'),
  dict(hide='s05-ican2',show='s05-wa',note='Choral reading: English term, then the Spanish. Stock system: a Roman numeral in parentheses gives a metal ion\'s charge (Unit 4). Binary acid: hydrogen and one other element. Oxyacid: hydrogen, oxygen and a third element.'),
  dict(hide='s05-wa',show='s05-wb',note='Polyatomic ion: bonded atoms with one overall charge, such as sulfate (Unit 4). State symbol: (s) solid, (l) liquid, (g) gas, (aq) dissolved in water.'),
  dict(show='s05-leg',note='The color code: acid red, base blue, the H⁺ violet; gray for what is neither acid nor base; green edges for a piece a rule adds. Atom colors show the element, never acid or base.')]))
# ---------- 6 binary acids (wide; the rule card first; chloride over b10; the page's table covers; the card; the check alone; the HI row)
TB = [('HCl','chloride, Cl⁻','hydrochloric acid',None,None),('HF','fluoride, F⁻','hydrofluoric acid','s06-a1',None),('H₂S','sulfide, S²⁻','hydrosulfuric acid','s06-a1',None),('HI','iodide, I⁻','hydroiodic acid',None,'s06-a2')]
tb6 = '\n'.join(f'          <tr' + (f' data-b="{r}" data-label="{a}"' if r else '') + f'><td>{a}</td><td>{n}</td>' + (f'<td class="slot"><span data-b="{d}" data-label="{a}">{b}</span></td>' if d else f'<td>{b}</td>') + '</tr>' for a, n, b, d, r in TB)
S.append(slide('s06','t-concept wide','Binary acids','Binary acids','Reading §9.2.1',f'''    {sim('s06-sim','swap','Word tiles: chlor and ide under the line chloride, Cl minus; the ide tile turns dashed and lifts; then hydro slides in before chlor, ic after it, and acid in red: hydrochloric acid, HCl(aq).')}
{band('s06-row','b10',caps('s06',[('In water, HCl forms chloride ions: chlor + ide.','chloride'),('Use the rule. What is HCl(aq) called?','predict'),('Drop -ide. The root chlor stays.','drop -ide'),
  ('hydro + chlor + ic + acid: hydrochloric acid.','hydrochloric acid')]))}
{cover('s06-cv0',rulecard('s06-c0',['An acid\'s name comes from the anion it forms in water.','A binary acid has hydrogen and one other element.','Name it: hydro- + root + -ic + acid.']),'rule')}
{cover('s06-cv1',f'<div class="tcol tcover" id="s06-tb" data-label="the page\'s table"><table class="tbl ar" id="s06-tbl"><thead><tr><th>Formula</th><th>Anion in water</th><th>Name in water (aq)</th></tr></thead><tbody>{chr(10)}{tb6}{chr(10)}        </tbody></table><div class="card tnote" data-b="s06-a1" data-label="sulfur"><p>Sulfur keeps its whole name.</p></div></div>','the page\'s table')}
{cover('s06-cv2',bigcard('s06-c2','Hydro- means a binary acid. It never means oxygen.','hydro-'),'hydro-')}
{cover('s06-cq',check('s06','u92-r1','What is the name of HI(aq)?',['hydrogen iodide','hydroiodic acid','iodic acid'],False,
  'B. HI is a binary acid: hydro- + iod + -ic + acid.','B',
  ['That names the pure compound. In water, (aq), it takes the acid name: hydroiodic acid.','Right. HI is a binary acid: hydro- + iod + -ic + acid.','With no hydro-, -ic acid comes from an -ate ion. Iodic acid is HIO₃.']),'check','pcover pchk')}''',
 'The page\'s §9.2.1: an acid\'s name comes from the anion it forms in water; a binary acid (hydrogen and one other element) is named hydro- + root + -ic + acid. The table is the page\'s (Formula | In water (aq)), its gas column said on slide 7; HBr waits for slide 11\'s Watch. '
 'IUPAC (the page\'s box): the 2005 recommendations accept the common names of the oxyacids; a name such as hydrochloric acid describes a solution, so IUPAC names the compound itself hydrogen chloride (slide 7). The state symbol (aq) in the check\'s stem is the question\'s point, so it stays. Listen for "hydro- means oxygen" (' + mis(2) + ')',
 [dict(show=['s06-cv0','s06-c0'],note='The rule, the page\'s words: an acid\'s name comes from the anion it forms in water. A binary acid has hydrogen and one other element. Name it: hydro- + root + -ic + acid.'),
  dict(hide='s06-cv0',show=['s06-sim','s06-row','s06-p0'],stage='s06-sim:chloride/word',focus='s06-sim',note='In water, HCl forms chloride ions: chlor + ide. The line above the tiles names the ion, chloride, Cl⁻.'),
  dict(show='s06-p1',note='Prediction: use the rule. What is HCl(aq) called? Collect two answers; do not judge.'),
  dict(show='s06-p2',stage='s06-sim:chloride/cut',note='Drop -ide; the root chlor stays. The dashed tile is the ending the rule removes.'),
  dict(show='s06-p3',stage='s06-sim:chloride/swap',note='hydro + chlor + ic + acid: hydrochloric acid, HCl(aq). The green edges mark the pieces the rule adds; acid is red. The prediction\'s answer.'),
  dict(hide=['s06-sim','s06-row'],show=['s06-cv1','s06-tb','s06-a1'],note='The page\'s table with each formula\'s anion (the rule works from it), one press: HF forms fluoride, so hydrofluoric acid; H₂S forms sulfide, so hydrosulfuric acid. Sulfur keeps its whole name.'),
  dict(hide='s06-cv1',show=['s06-cv2','s06-c2'],note='Hydro- means a binary acid. It never means oxygen. The page\'s agree statement ag2, said as a card.'),
  dict(hide='s06-cv2',show=['s06-cq','s06-check'],note='Hands up for A, B or C. The check stands alone. Listen for "hydrogen iodide" (the pure compound\'s name).'),
  dict(show='s06-ans',hide='s06-q',cls={'s06-b':'right','s06-check':'done'},note='The question steps back for the answer line. ' + ans_note('B','HI is a binary acid: hydro- + iod + -ic + acid.',[('A','hydrogen iodide','that names the pure compound. In water, (aq), it takes the acid name: hydroiodic acid.'),('C','iodic acid','with no hydro-, -ic acid comes from an -ate ion: iodic acid is HIO₃, from iodate.')],('hydroiodous acid','Binary acids always end in -ic. The -ous ending belongs to oxyacids from -ite ions.'))),
  dict(hide='s06-cq',show=['s06-cv1','s06-tb','s06-a2'],note='The HI row joins the table: hydroiodic acid. HBr comes on slide 11.')]))
# ---------- 7 gas or solution? (wide; hcl over b11; the card; the check alone)
S.append(slide('s07','t-concept wide','Gas or solution?','Binary acids','Reading §9.2.1',f'''    {sim('s07-sim','jar','A drawing: a gas cylinder tagged HCl(g) with a close-up circle of two HCl molecules; then a beaker of solution tagged HCl(aq) with a close-up of one hydronium ion and one chloride ion; then the names hydrogen chloride under the cylinder and hydrochloric acid under the beaker.')}
{band('s07-row','b11',caps('s07',[('A cylinder of pure HCl. At room temperature it is a gas.','the cylinder'),('HCl dissolved in water: what particles will the beaker hold?','predict'),
  ('In water, HCl forms H₃O⁺ and Cl⁻ ions.','the solution'),('HCl(g) is hydrogen chloride. HCl(aq) is hydrochloric acid.','two names')]),'s07-sim')}
{cover('s07-cv1',card('s07-c1','So',['The acid name belongs to the solution in water.','The state symbol tells you which name to use.'],'the state symbol'),'the state symbol')}
{cover('s07-cq',check('s07','u92-r10','A cylinder of pure gas is labeled HCl(g). What is its name?',['hydrogen chloride','hydrochloric acid','chloric acid'],False,
  'A. The gas is hydrogen chloride. Its solution is hydrochloric acid.','A',
  ['Right. The gas is hydrogen chloride. Hydrochloric acid is its solution in water, HCl(aq).','Hydrochloric acid names the solution in water. The state symbol (g) calls for hydrogen chloride.','Chloric acid is HClO₃, an oxyacid. HCl contains no oxygen.']),'check','pcover pchk')}''',
 'The page\'s §9.2.1 and its table\'s gas column: HCl(g) is hydrogen chloride; only its solution, HCl(aq), is hydrochloric acid (HF, HBr, HI and H₂S the same: hydrogen fluoride, bromide, iodide, sulfide). ' + SAFE + ' '
 'The close-ups are models of single particles (said, not printed: ' + PCAP + ') The gas holds whole HCl molecules; the solution holds H₃O⁺ and Cl⁻ in equal numbers (Lesson 9.1). IUPAC names the compound itself, hydrogen chloride; books still say hydrochloric acid for the solution, as this lesson does. Listen for "it is always hydrochloric acid" (' + mis(1) + ')',
 [dict(show=['s07-sim','s07-row','s07-p0'],stage='s07-sim:hcl/gas',focus='s07-sim',note='A cylinder of pure HCl. At room temperature it is a gas. The close-up: whole HCl molecules, apart. The caption says it: a drawing; the teacher prepares every acid solution.'),
  dict(show='s07-p1',note='Prediction: HCl dissolved in water: what particles will the beaker hold? Collect two answers (Lesson 9.1 helps).'),
  dict(show='s07-p2',stage='s07-sim:hcl/water',note='In water, HCl forms H₃O⁺ and Cl⁻ ions, as many of each. The badges show the charges. The prediction\'s answer.'),
  dict(show='s07-p3',stage='s07-sim:hcl/names',note='HCl(g) is hydrogen chloride. HCl(aq) is hydrochloric acid. No line joins the two containers: two separate samples, not a transfer.'),
  dict(hide=['s07-sim','s07-row'],show=['s07-cv1','s07-c1'],note='The acid name belongs to the solution in water. The state symbol tells you which name to use.'),
  dict(hide='s07-cv1',show=['s07-cq','s07-check'],note='Hands up for A, B or C. Listen for "hydrochloric acid" (misconception 1).'),
  dict(show='s07-ans',hide='s07-q',cls={'s07-a':'right','s07-check':'done'},note='The question steps back for the answer line. ' + ans_note('A','the gas is hydrogen chloride; hydrochloric acid is its solution in water, HCl(aq).',[('B','hydrochloric acid','hydrochloric acid names the solution in water. The state symbol (g) calls for hydrogen chloride.'),('C','chloric acid','chloric acid is HClO₃, an oxyacid. HCl contains no oxygen.')],('hydrogen chlorine','The second element takes the -ide ending: chloride.')))]))
# ---------- 8 oxyacids: -ate becomes -ic (wide; the rule card first; nitrate over b10; the check alone)
S.append(slide('s08','t-concept wide','Oxyacids: -ate becomes -ic','Oxyacids','Reading §9.2.2',f'''    {sim('s08-sim','swap','Word tiles: nitr and ate under the line nitrate, NO3 minus; the ate tile turns dashed and lifts; then ic slides in after nitr, and acid in red: nitric acid, HNO3.')}
{band('s08-row','b10',caps('s08',[('In water, HNO₃ forms nitrate ions: nitr + ate.','nitrate'),('Drop -ate. Which ending goes on?','predict'),('nitr + ic + acid: nitric acid.','nitric acid')]))}
{cover('s08-cv0',rulecard('s08-c0',['An oxyacid has hydrogen, oxygen and a third element.','It has no hydro- prefix.','Keep the anion\'s root. Change -ate to -ic, then add acid.']),'rule')}
{cover('s08-cq',check('s08','u92-r2','What is the name of H₂CO₃, the acid of the carbonate ion?',['hydrocarbonic acid','carbonous acid','carbonic acid'],False,
  'C. Carbonate is an -ate ion, so the acid ends in -ic.','C',
  ['Oxyacids take no hydro- prefix. Hydro- marks a binary acid.','-ous comes from an -ite ion. Carbonate is an -ate ion, so the acid is carbonic.','Right. Carbonate is an -ate ion, so the acid ends in -ic: carbonic acid.']),'check','pcover pchk')}''',
 'The page\'s §9.2.2: an oxyacid (hydrogen, oxygen and a third element) takes no hydro- prefix; it keeps its anion\'s root, and -ate becomes -ic. The launch\'s first bottle explained: nitrate, NO₃⁻, gives nitric acid, HNO₃ (slide 3). Nitrate met in Unit 4\'s polyatomic ions.',
 [dict(show=['s08-cv0','s08-c0'],note='The rule, the page\'s words: an oxyacid has hydrogen, oxygen and a third element. It has no hydro- prefix. Keep the anion\'s root; change -ate to -ic, then add acid.'),
  dict(hide='s08-cv0',show=['s08-sim','s08-row','s08-p0'],stage='s08-sim:nitrate/word',focus='s08-sim',note='In water, HNO₃ forms nitrate ions: nitr + ate. The line above names the ion, nitrate, NO₃⁻.'),
  dict(show='s08-p1',stage='s08-sim:nitrate/cut',note='Prediction: drop -ate. Which ending goes on? Hands up for -ic, -ous, -ide.'),
  dict(show='s08-p2',stage='s08-sim:nitrate/swap',note='nitr + ic + acid: nitric acid, HNO₃. The launch\'s first bottle (slide 3). No hydro-: it is an oxyacid.'),
  dict(hide=['s08-sim','s08-row'],show=['s08-cq','s08-check'],note='Hands up for A, B or C. Listen for "hydrocarbonic" (hydro- on an oxyacid).'),
  dict(show='s08-ans',hide='s08-q',cls={'s08-c':'right','s08-check':'done'},note='The question steps back for the answer line. ' + ans_note('C','carbonate is an -ate ion, so the acid ends in -ic: carbonic acid.',[('A','hydrocarbonic acid','oxyacids take no hydro- prefix. Hydro- marks a binary acid.'),('B','carbonous acid','-ous comes from an -ite ion. Carbonate is an -ate ion, so the acid is carbonic.')],('carbon acid','The name needs the ending that matches the anion: -ate gives -ic, so carbonic acid.')))]))
# ---------- 9 -ite becomes -ous: one O fewer (wide; the rule card first; the 3D ions over b11; the card; the check alone)
S.append(slide('s09','t-concept wide','-ite becomes -ous: one O fewer','Oxyacids','Reading §9.2.2',f'''    {sim('s09-sim','oxy','Ball-and-stick models: a nitrate ion, a nitrogen with three oxygens in a flat triangle, named nitrate, NO3 minus, gives nitric acid, HNO3; then a bent nitrite ion with two oxygens, nitrite gives nitrous acid; then a sulfate ion with four oxygens and a sulfite ion with three, one O fewer.')}
{band('s09-row','b11',caps('s09',[('Nitrate, NO₃⁻, gives nitric acid, HNO₃.','nitrate'),('Nitrite, NO₂⁻, has one O fewer. Name its acid.','predict'),
  ('Nitrite, NO₂⁻, gives nitrous acid, HNO₂.','nitrite'),('Sulfite, SO₃²⁻, has one O fewer than sulfate, SO₄²⁻.','sulfate and sulfite')]),'s09-sim')}
{cover('s09-cv0',rulecard('s09-c0',['Here, each -ite ion has one O fewer than its -ate ion.','-ite becomes -ous, then add acid.']),'rule')}
{cover('s09-cv1',bigcard('s09-c1','Nitrite and sulfite are new in this lesson.','new ions'),'new ions')}
{cover('s09-cq',check('s09','u92-r3','An acid\'s name ends in -ous acid. What does that tell you about its anion?',['Its name ends in -ate.','Its name ends in -ite.','It has no oxygen in it.'],True,
  'B. -ite ions give -ous acids, as nitrite gives nitrous acid.','B',
  ['-ate ions give -ic acids, as nitrate gives nitric acid.','Right. -ite ions give -ous acids, as nitrite gives nitrous acid.','An -ous acid comes from an -ite ion, which does contain oxygen.']),'check','pcover pchk')}''',
 'The page\'s §9.2.2: in this lesson each -ite ion has one O fewer than its -ate partner; -ite becomes -ous. The launch\'s second bottle: nitrite, NO₂⁻, gives nitrous acid, HNO₂ (slide 3). Nitrite and sulfite are new in this lesson (the page marks them new); slide 10\'s check asks sulfate\'s acid, so the sulfur pair shows the ion names only. '
 'Honors, notes only and never assessed (the page\'s box, the chlorine family): perchlorate ClO₄⁻ gives perchloric acid HClO₄; chlorate ClO₃⁻ chloric acid HClO₃; chlorite ClO₂⁻ chlorous acid HClO₂; hypochlorite ClO⁻ hypochlorous acid HClO. Chlorate has three O atoms while sulfate has four: the -ate ending does not fix the number of O atoms. Learn each -ate ion, then count from it. '
 'The models: atom colors show the element (' + PCAP + ') Listen for "sulfuric and sulfurous are the same" (' + mis(3) + ')',
 [dict(show=['s09-cv0','s09-c0'],note='The rule, the page\'s words: here, each -ite ion has one O fewer than its -ate ion. -ite becomes -ous, then add acid.'),
  dict(hide='s09-cv0',show=['s09-sim','s09-row','s09-p0'],stage='s09-sim:ions/no3',focus='s09-sim',note='Nitrate, NO₃⁻, gives nitric acid, HNO₃ (slide 8). Three O atoms around the N, flat. The dashed box waits for a second ion.'),
  dict(show='s09-p1',note='Prediction: nitrite, NO₂⁻, has one O fewer. Name its acid. Collect two answers.'),
  dict(show='s09-p2',stage='s09-sim:ions/no2',note='Nitrite, NO₂⁻, gives nitrous acid, HNO₂: one O fewer, and -ous. The launch\'s second bottle. The prediction\'s answer.'),
  dict(show='s09-p3',stage='s09-sim:ions/so',note='Sulfite, SO₃²⁻, has one O fewer than sulfate, SO₄²⁻. Both carry 2−. Their acids are slide 10\'s question.'),
  dict(hide=['s09-sim','s09-row'],show=['s09-cv1','s09-c1'],note='Nitrite and sulfite are new in this lesson; nitrate and sulfate came in Unit 4.'),
  dict(hide='s09-cv1',show=['s09-cq','s09-check'],note='Hands up for A, B or C. Listen for "-ate" (the endings swapped).'),
  dict(show='s09-ans',hide='s09-q',cls={'s09-b':'right','s09-check':'done'},note='The question steps back for the answer line. ' + ans_note('B','-ite ions give -ous acids, as nitrite gives nitrous acid.',[('A','-ate','-ate ions give -ic acids, as nitrate gives nitric acid.'),('C','no oxygen','an -ous acid comes from an -ite ion, which does contain oxygen.')],('The anion\'s name ends in -ide.','-ide ions give binary acids, named hydro- + root + -ic acid (the page writes it with a gap for the root).')))]))
# ---------- 10 sulfur and phosphorus (wide; the check first, asked as the prediction; the rule card; roots over b10; the page's table
# covers, two rows per press, acetate alone)
TX = [('nitrate, NO₃⁻: an -ate ion','nitric acid','HNO₃','s10-a1'),('nitrite, NO₂⁻: an -ite ion (new)','nitrous acid','HNO₂','s10-a1'),
      ('sulfate, SO₄²⁻: an -ate ion','sulfuric acid','H₂SO₄','s10-a2'),('sulfite, SO₃²⁻: an -ite ion (new)','sulfurous acid','H₂SO₃','s10-a2'),
      ('carbonate, CO₃²⁻: an -ate ion','carbonic acid','H₂CO₃','s10-a3'),('phosphate, PO₄³⁻: an -ate ion','phosphoric acid','H₃PO₄','s10-a3'),
      ('acetate, C₂H₃O₂⁻: an -ate ion','acetic acid','CH₃COOH','s10-a4')]
tx10 = '\n'.join(f'          <tr><td>{a}</td><td class="slot"><span data-b="{d}" data-label="{a.split(",")[0]}">{b}</span></td><td class="slot"><span data-b="{d}">{c}</span></td></tr>' for a, b, c, d in TX)
S.append(slide('s10','t-concept wide','Sulfur and phosphorus','Oxyacids','Reading §9.2.2',f'''    {sim('s10-sim','swap','Word tiles in three rows: sulf and ate, sulf and ite, phosph and ate, with sulfate, sulfite and phosphate at the right; then all three swap: sulf, ur, ic, acid; sulf, ur, ous, acid; phosph, or, ic, acid, with sulfuric, sulfurous and phosphoric acid and their formulas.')}
{band('s10-row','b10',caps('s10',[('Sulfate, sulfite and phosphate.','three anions'),('Sulfuric, sulfurous and phosphoric acid.','three acids')]))}
{cover('s10-cq',check('s10','u92-r4','Which anion is matched with its acid correctly?',['sulfate, SO₄²⁻: sulfuric acid','nitrite, NO₂⁻: nitric acid','phosphate, PO₄³⁻: phosphorous acid'],True,
  'A. -ate becomes -ic, and sulfur keeps its -ur-.','A',
  ['Right. -ate becomes -ic, and sulfur keeps its -ur-: sulfuric acid.','Nitrite is an -ite ion, so its acid is nitrous acid. Nitric acid comes from nitrate.','Phosphate is an -ate ion, so its acid ends in -ic: phosphoric acid.']),'check','pcover pchk')}
{cover('s10-cv0',rulecard('s10-c0',['Two roots grow longer.','Sulfur keeps its -ur-. Phosphorus becomes phosphor-.']),'rule')}
{cover('s10-cv1',f'<div class="tcol tcover" id="s10-tb" data-label="the page\'s table"><table class="tbl ar ox" id="s10-tbl"><thead><tr><th>Anion</th><th>Acid</th><th>Formula</th></tr></thead><tbody>{chr(10)}{tx10}{chr(10)}        </tbody></table></div>','the page\'s table')}''',
 'The page\'s §9.2.2: two roots grow longer, sulfur keeps its -ur- (sulfuric, sulfurous; not "sulfic" or "sulfous") and phosphorus becomes phosphor- (phosphoric). The check is asked as the prediction, before the rule; its answer comes before the root picture. The page\'s oxyacid table (Anion | Acid | Formula), two rows per press, then acetate alone. '
 'Acetate was met in Unit 6 (baking soda and vinegar); slide 15 returns to it. The page says: "This course writes sodium acetate as NaC₂H₃O₂, as Unit 8 does" (said, not shown).',
 [dict(show=['s10-cq','s10-check'],note='The check, asked as the prediction: which anion is matched with its acid correctly? Hands up for A, B or C. Use the rules of slides 8 and 9.'),
  dict(show='s10-ans',hide='s10-q',cls={'s10-a':'right','s10-check':'done'},note='The question steps back for the answer line. ' + ans_note('A','-ate becomes -ic, and sulfur keeps its -ur-: sulfuric acid.',[('B','nitrite: nitric acid','nitrite is an -ite ion, so its acid is nitrous acid. Nitric acid comes from nitrate.'),('C','phosphate: phosphorous acid','phosphate is an -ate ion, so its acid ends in -ic: phosphoric acid.')],('carbonate, CO₃²⁻: hydrocarbonic acid','Oxyacids take no hydro- prefix: carbonate gives carbonic acid.'))),
  dict(hide='s10-cq',show=['s10-cv0','s10-c0'],note='The rule: two roots grow longer. Sulfur keeps its -ur-. Phosphorus becomes phosphor-.'),
  dict(hide='s10-cv0',show=['s10-sim','s10-row','s10-p0'],stage='s10-sim:roots/words',focus='s10-sim',note='Sulfate, sulfite and phosphate: their roots sulf and phosph, their endings -ate and -ite.'),
  dict(show='s10-p1',stage='s10-sim:roots/swap',note='Sulfuric, sulfurous and phosphoric acid: -ur- and -or- grow in (green edges); -ate becomes -ic, -ite -ous. The muted line: not "sulfic" or "sulfous".'),
  dict(hide=['s10-sim','s10-row'],show=['s10-cv1','s10-tb','s10-a1'],note='The page\'s table, each anion with its ending; the acids and formulas two rows per press: nitrate, nitric acid, HNO₃; nitrite, nitrous acid, HNO₂ (slides 8 and 9).'),
  dict(show='s10-a2',note='Sulfate, sulfuric acid, H₂SO₄; sulfite, sulfurous acid, H₂SO₃.'),
  dict(show='s10-a3',note='Carbonate, carbonic acid, H₂CO₃ (slide 8\'s check); phosphate, phosphoric acid, H₃PO₄.'),
  dict(show='s10-a4',note='Acetate, C₂H₃O₂⁻, gives acetic acid, written CH₃COOH. Slide 15 shows why it is written that way.')]))
# ---------- 11 first ask: binary or oxyacid? (wide, no picture: the rule card first; the sort columns; the Watch covers, one step per
# press; the check alone)
S.append(slide('s11','t-concept wide','First ask: binary or oxyacid?','Naming acids','Reading §9.2.2',f'''    <div class="tcol" id="s11-col">
      <div class="card prompt" id="s11-pr" data-label="predict"><p class="tag">Predict</p><p class="big">Sort them: HBr, H₂SO₃, HF, HNO₃.</p></div>
      <table class="tbl sort" id="s11-tbl" data-label="sort"><thead><tr><th>Kind of acid</th><th>Acids</th></tr></thead><tbody>
          <tr><td>binary acid: H and one other element</td><td class="slot"><span data-b="s11-a1" data-label="binary">HBr and HF</span></td></tr>
          <tr><td>oxyacid: H, O and a third element</td><td class="slot"><span data-b="s11-a2" data-label="oxyacid">H₂SO₃ and HNO₃</span></td></tr>
        </tbody></table>
    </div>
{cover('s11-cv0',rulecard('s11-c0',['Every acid name starts with one question: binary or oxyacid?','H and one other element: use hydro- and -ic.','Oxygen too: find the anion, and change its ending.']),'rule')}
{cover('s11-cv1',watch('s11-wt','Watch',['Name HBr(aq): hydrogen bromide dissolved in water.','H and one other element: a binary acid.','Bromine gives the root brom-.','hydro + brom + ic + acid: hydrobromic acid.']),'watch')}
{cover('s11-cq',check('s11','u92-r12','Arsenate is AsO₄³⁻ and arsenite is AsO₃³⁻. Name H₃AsO₄, then H₃AsO₃.',['arsenous acid; arsenic acid','hydroarsenic acid; arsenous acid','arsenic acid; arsenous acid'],True,
  'C. The -ate ion gives the -ic acid; the -ite ion, the -ous acid.','C',
  ['The endings are swapped. H₃AsO₄ comes from arsenate, an -ate ion, so it is the -ic acid.','Oxyacids take no hydro- prefix. H₃AsO₄ is arsenic acid.','Right. The -ate ion gives the -ic acid. The -ite ion, one O fewer, gives the -ous acid.']),'check','pcover pchk')}''',
 'The page\'s "Naming acids" (§9.2.2): every acid name starts with one question, binary or oxyacid? Hydrogen and one other element take hydro- and -ic; with oxygen too, find the anion and change its ending. The thread of the lesson, said here and on slide 13. '
 'The Watch is the page\'s we1; its check line: the anion is bromide, an -ide ion, and as a gas, HBr(g) would be hydrogen bromide (slide 7). The check reads a name never met before: arsenate and arsenite follow the same rules.',
 [dict(show=['s11-cv0','s11-c0'],note='The rule, the page\'s words: every acid name starts with one question, binary or oxyacid? H and one other element: use hydro- and -ic. Oxygen too: find the anion, and change its ending.'),
  dict(hide='s11-cv0',show=['s11-col','s11-pr','s11-tbl'],note='Prediction: sort them, HBr, H₂SO₃, HF, HNO₃. Students sort in the notebook; collect two sorts.'),
  dict(show='s11-a1',note='Binary acids: HBr and HF, hydrogen and one other element. The rows say the rule in words.'),
  dict(show='s11-a2',note='Oxyacids: H₂SO₃ and HNO₃, oxygen too.'),
  dict(hide='s11-col',show=['s11-cv1','s11-wt','s11-wt-1'],note='Watch, one step per press (the page\'s we1): name HBr(aq), hydrogen bromide dissolved in water (slide 7).'),
  dict(show='s11-wt-2',note='H and one other element: a binary acid.'),
  dict(show='s11-wt-3',note='Bromine gives the root brom-.'),
  dict(show='s11-wt-4',note='hydro + brom + ic + acid: hydrobromic acid. Check: the anion is bromide, an -ide ion; as a gas, HBr(g) would be hydrogen bromide.'),
  dict(hide='s11-cv1',show=['s11-cq','s11-check'],note='Hands up for A, B or C. Listen for "-ic and -ous are swapped".'),
  dict(show='s11-ans',hide='s11-q',cls={'s11-c':'right','s11-check':'done'},note='The question steps back for the answer line. ' + ans_note('C','the -ate ion gives the -ic acid, and the -ite ion, with one O fewer, the -ous acid.',[('A','arsenous; arsenic','the endings are swapped. H₃AsO₄ comes from arsenate, an -ate ion, so it is the -ic acid.'),('B','hydroarsenic; arsenous','oxyacids take no hydro- prefix. H₃AsO₄ is arsenic acid.')],('arsenic acid; hydroarsenous acid','Oxyacids take no hydro- prefix. H₃AsO₃ is arsenous acid.')))]))
# ---------- 12 from name to formula (wide; the rule card first; so4 over b11; the check alone; the card)
S.append(slide('s12','t-concept wide','From name to formula','Formulas','Reading §9.2.3',f'''    {sim('s12-sim','tiles','Charge tiles: a sulfate tile with two minus sockets and two H plus tiles with one plus stud each, waiting below it; the H plus tiles rise and fill the sockets; then the formula H2SO4, the sum 2(+1) + (−2) = 0 and the tag acid.')}
{band('s12-row','b11',caps('s12',[('Sulfuric acid comes from sulfate, SO₄²⁻: two sockets.','sulfate'),('How many H⁺ tiles fill the sockets?','predict'),
  ('Two H⁺ fill the two sockets. The rows match.','the rows match'),('H₂SO₄: 2(+1) + (−2) = 0.','the formula')]),'s12-sim')}
{cover('s12-cv0',rulecard('s12-c0',['Work back to the anion: -ide, -ate or -ite.','Add one H⁺ for each negative charge on the anion.','Write the H first. Keep the anion whole.']),'rule')}
{cover('s12-cq',check('s12','u92-r5','The chromate ion is CrO₄²⁻. What is the formula of chromic acid?',['HCrO₄','H₂CrO₄','H₂CrO₃'],False,
  'B. A 2− anion needs two H⁺: 2(+1) + (−2) = 0.','B',
  ['One H⁺ leaves a charge of 1−. A 2− anion needs two H⁺.','Right. A 2− anion needs two H⁺: 2(+1) + (−2) = 0.','The anion stays whole: chromic acid keeps all four O atoms of chromate.']),'check','pcover pchk')}
{cover('s12-cv1',bigcard('s12-c1','An acid has one acidic H for each negative charge on its anion.','one H per charge'),'one H per charge')}''',
 'The page\'s §9.2.3: work back from the name to the anion (-ic and no hydro-: an -ate ion), then add one H⁺ for each negative charge, the H first and the anion whole, with no parentheses. The tiles are Unit 4\'s (Lesson 4.2): each + stud one positive charge, each − socket one negative charge; "the rows match" when every socket is filled. '
 'The card is the page\'s agree statement ag4, said as a rule (acetic acid\'s exception comes on slide 15). Listen for "the anion loses an O in the acid" (the page\'s H₂CrO₃).',
 [dict(show=['s12-cv0','s12-c0'],note='The rule, the page\'s words: work back to the anion, -ide, -ate or -ite. Add one H⁺ for each negative charge on the anion. Write the H first; keep the anion whole.'),
  dict(hide='s12-cv0',show=['s12-sim','s12-row','s12-p0'],stage='s12-sim:so4/ions',focus='s12-sim',note='Sulfuric acid comes from sulfate, SO₄²⁻: two sockets. The H⁺ tiles wait below, studs up. The caption: a charge model, each + stud one positive charge.'),
  dict(show='s12-p1',note='Prediction: how many H⁺ tiles fill the sockets? Hands up: one, two, four.'),
  dict(show='s12-p2',stage='s12-sim:so4/snap',note='Two H⁺ fill the two sockets. The rows match. The prediction\'s answer.'),
  dict(show='s12-p3',stage='s12-sim:so4/formula',note='H₂SO₄: 2(+1) + (−2) = 0. The H first, the sulfate whole. The tag: acid.'),
  dict(hide=['s12-sim','s12-row'],show=['s12-cq','s12-check'],note='Hands up for A, B or C. Listen for "HCrO₄" (one H for every acid).'),
  dict(show='s12-ans',hide='s12-q',cls={'s12-b':'right','s12-check':'done'},note='The question steps back for the answer line. ' + ans_note('B','a 2− anion needs two H⁺: 2(+1) + (−2) = 0.',[('A','HCrO₄','one H⁺ leaves a charge of 1−. A 2− anion needs two H⁺.'),('C','H₂CrO₃','the anion stays whole: chromic acid keeps all four O atoms of chromate.')],('H(CrO₄)₂','The H atoms balance the anion\'s charge: two H⁺ for one CrO₄²⁻, with no parentheses.'))),
  dict(hide='s12-cq',show=['s12-cv1','s12-c1'],note='An acid has one acidic H for each negative charge on its anion: phosphate, PO₄³⁻, gives H₃PO₄ (slide 19). Acetic acid is the exception to watch (slide 15).')]))
# ---------- 13 one picture: a name follows its anion (t-summary: shelf diff over the review table; its rows one per press; the write
# step and the thread line take the picture's place)
RV = [('-ide','hydro- + root + -ic acid','chloride → hydrochloric acid, HCl(aq)'),('-ate','root + -ic acid','sulfate → sulfuric acid, H₂SO₄'),('-ite','root + -ous acid','sulfite → sulfurous acid, H₂SO₃')]
rvr = '\n'.join(f'          <tr><td>{a}</td>' + ''.join(f'<td class="slot"><span data-b="s13-a{k+1}" data-label="row {k+1}">{x}</span></td>' for x in (b, c)) + '</tr>' for k, (a, b, c) in enumerate(RV))
S.append(slide('s13','t-summary s13','One picture: a name follows its anion','Summary','Reading §9.2.1 to §9.2.3',f'''    <div class="s13top">
      <div class="s13pic" id="s13-pc">{sim('s13-sim','shelf','The summary picture: the two bottles on the shelf, HNO3 nitric acid and HNO2 nitrous acid, a bracket reading one O fewer, and the endings ic and ous outlined.')}{mcaps('s13-sim','s13-cap')}</div>
      <div class="card s13wc" id="s13-w" data-label="write 90 s"><p class="tag">Write</p><ol class="frames"><li>-ate becomes {GAP}, and -ite becomes {GAP}.</li></ol>{bank(["-ic","-ous","hydro-","-ide"])}<div class="timer"></div></div>
      <div class="card" id="s13-th" data-label="the thread"><p>First ask: binary or oxyacid?</p></div>
    </div>
    <table class="tbl rvw" id="s13-tbl" data-label="the review table"><thead><tr><th>Anion ending</th><th>Acid name</th><th>Example</th></tr></thead><tbody>
{rvr}
    </tbody></table>''',
 'One picture closes period 1: the launch\'s shelf with its difference, and the page\'s Review table (Anion ending | Acid name | Example), one row per press, word for word except that the page\'s gap for the root is written "+ root +" (no ellipsis on screen). '
 'The thread, "First ask: binary or oxyacid?", is said here and opened slide 11. Period 1 ends: the next period finishes formulas (acetic acid) and names the bases.',
 [dict(show='s13-tbl',stage='s13-sim:diff',focus='s13-sim',note='One picture: one O fewer, and a different ending. The review table\'s three endings, their cells to fill.'),
  dict(show='s13-a1',note='Row 1: -ide gives hydro- + root + -ic acid: chloride, hydrochloric acid, HCl(aq) (slides 6 and 7).'),
  dict(show='s13-a2',note='Row 2: -ate gives root + -ic acid: sulfate, sulfuric acid, H₂SO₄ (slides 8 and 10).'),
  dict(show='s13-a3',note='Row 3: -ite gives root + -ous acid: sulfite, sulfurous acid, H₂SO₃ (slides 9 and 10).'),
  dict(hide='s13-pc',show='s13-w',timer=90,note='Ninety seconds of writing with the frame and the word bank; the table stays up. Answer: -ate becomes -ic, and -ite becomes -ous.'),
  dict(hide='s13-w',show='s13-th',note='The thread line, said together: first ask, binary or oxyacid? End of period 1; collect three notebooks.')]))
# ---------- 14 warm-up (period 2 starts; the questions first, then the timer with the frames and the bank, then one answer per press)
S.append(slide('s14','t-turn two','Warm-up','Warm-up','Reading §9.2.1 to §9.2.3',f'''    <div class="qrow" id="s14-q" data-label="answer in your notebook, 90 s">
      <div class="card"><p>Answer in your notebook.</p><ol class="frames"><li>HBr(aq) is {GAP} acid.</li><li>Sulfite gives {GAP} acid.</li><li>Sulfate is SO₄²⁻, so sulfuric acid is {GAP}.</li></ol>{bank(["hydrobromic","bromic","sulfuric"]).replace("</p>","<i class=\"brk\"></i>"+" ".join(f"<span class=\"term\">{b}</span>" for b in ["sulfurous","H₂SO₄","HSO₄"])+"</p>")}</div>
      <div class="timer"></div>
    </div>
    <table class="tbl fill wu" id="s14-tbl">
      <thead><tr><th>Question</th><th>Answer</th></tr></thead>
      <tbody>
        <tr><td>What is HBr(aq) called?</td><td class="slot"><span data-b="s14-a1" data-label="answer 1">Hydrobromic: a binary acid takes hydro- and -ic.</span></td></tr>
        <tr><td>Which acid comes from sulfite?</td><td class="slot"><span data-b="s14-a2" data-label="answer 2">Sulfurous: -ite becomes -ous; sulfur keeps -ur-.</span></td></tr>
        <tr><td>What is the formula of sulfuric acid?</td><td class="slot"><span data-b="s14-a3" data-label="answer 3">H₂SO₄: two H⁺ for the 2− charge.</span></td></tr>
      </tbody>
    </table>''',
 'Period 2 starts here. The three questions retrieve period 1: a binary acid (slides 6 and 11), an -ite ion\'s acid (slides 9 and 10), and the formula from the name (slide 12). The frames and the bank are the support for the written answers.',
 [dict(note='Students read the three questions while you take attendance.'),
  dict(show='s14-q',timer=90,note='Ninety seconds. Students answer in the notebook with the three frames; the word bank stays up.'),
  dict(show='s14-a1',note='Hydrobromic: a binary acid takes hydro- and -ic (slide 11\'s Watch). Listen for "bromic".'),
  dict(show='s14-a2',note='Sulfurous: -ite becomes -ous, and sulfur keeps -ur- (slide 10).'),
  dict(show='s14-a3',note='H₂SO₄: two H⁺ for the 2− charge (slide 12). Listen for "HSO₄". Today: acetic acid, then the bases.')]))
# ---------- 15 acetic acid: four H, one H⁺ (wide; acetic over b11; the check alone, asked as the prediction; the ring and the pass;
# the card)
S.append(slide('s15','t-concept wide','Acetic acid: four H, one H⁺','Formulas','Reading §9.2.3',f'''    {sim('s15-sim','oxy','Ball-and-stick models in water: an acetic acid molecule, CH3COOH, beside one water molecule; the hydrogen on the oxygen is ringed and tagged acidic H, the three hydrogens on carbon tagged stay on carbon; then that hydrogen moves to the water\'s oxygen, giving a hydronium ion and an acetate ion.')}
{band('s15-row','b11',caps('s15',[('Acetic acid, CH₃COOH, is the acid in vinegar.','acetic acid'),('The H on the O is the acidic H.','the acidic H'),
  ('It passes to water. The rest is acetate, C₂H₃O₂⁻.','the pass')]),'s15-sim')}
{cover('s15-cq',check('s15','u92-r6','Acetic acid is CH₃COOH. How many of its H atoms leave as H⁺ in water?',['One: the H written at the end','Three: the H atoms of CH₃','Four: every H in the formula'],True,
  'A. Acetate is C₂H₃O₂⁻, a 1− ion: one acidic H.','A',
  ['Right. Acetate is C₂H₃O₂⁻, a 1− ion, so the acid has one acidic H.','The three H atoms of CH₃ stay bonded to carbon. Only the H at the end is given up.','Acetate is C₂H₃O₂⁻: it keeps three H atoms. Only one H leaves as H⁺.']),'check','pcover pchk')}
{cover('s15-cv1',card('s15-c1','Careful',['The three H atoms of CH₃ stay bonded to carbon.','HC₂H₃O₂ is the same acid. This course writes CH₃COOH.'],'stay on carbon'),'stay on carbon')}''',
 'The page\'s §9.2.3 exception: acetic acid, CH₃COOH, has four H atoms but only one acidic H, the H on the O, for acetate\'s 1− charge; the H is written at the end. The check (u92-r6) is asked as the prediction; the ring and the pass are its answer picture. '
 'The H⁺ never travels alone: it bonds to a water molecule as H₃O⁺ (Lesson 9.1). The models: ' + PCAP + ' Listen for "every H leaves" (' + mis(4) + ')',
 [dict(show=['s15-sim','s15-row','s15-p0'],stage='s15-sim:acetic/start',focus='s15-sim',note='Acetic acid, CH₃COOH, is the acid in vinegar: one molecule beside one water molecule, in water (the pale panel). Count its H atoms: four.'),
  dict(hide=['s15-sim','s15-row'],show=['s15-cq','s15-check'],note='The check, asked as the prediction: how many of its H atoms leave as H⁺ in water? Hands up for A, B or C.'),
  dict(show='s15-ans',hide='s15-q',cls={'s15-a':'right','s15-check':'done'},note='The question steps back for the answer line. ' + ans_note('A','acetate is C₂H₃O₂⁻, a 1− ion, so the acid has one acidic H. It is written last.',[('B','three, the H atoms of CH₃','the three H atoms of CH₃ stay bonded to carbon. Only the H at the end is given up.'),('C','four, every H','acetate is C₂H₃O₂⁻: it keeps three H atoms. Only one H leaves as H⁺.')],('Two: one at each end of it','Acetate carries a 1− charge, so acetic acid gives up one H⁺, not two.'))),
  dict(hide='s15-cq',show=['s15-sim','s15-row','s15-p1'],stage='s15-sim:acetic/ring',focus='s15-sim',note='The H on the O is the acidic H: the violet ring marks the H⁺ it can give. The three H on carbon stay on carbon.'),
  dict(show='s15-p2',stage='s15-sim:acetic/pass',note='It passes to water: the water becomes H₃O⁺, the hydronium ion; the rest is acetate, C₂H₃O₂⁻. The H⁺ never flies off alone.'),
  dict(hide=['s15-sim','s15-row'],show=['s15-cv1','s15-c1'],note='The three H atoms of CH₃ stay bonded to carbon. HC₂H₃O₂ is the same acid; this course writes CH₃COOH.')]))
# ---------- 16 naming bases (wide; the rule card first; ca over b11; the check alone)
S.append(slide('s16','t-concept wide','Naming bases','Bases','Reading §9.2.4',f'''    {sim('s16-sim','tiles','Charge tiles: a calcium ion tile with two plus studs and two hydroxide tiles with one minus socket each; they join; then the formula Ca(OH)2, calcium hydroxide and the tag base; then parentheses drawn round the hydroxide row with the 2 outside, and a card: Ca(OH)2 has 2 O and 2 H, CaOH2 would have 1 O and 2 H.')}
{band('s16-row','b11',caps('s16',[('Calcium forms Ca²⁺: two + studs.','calcium'),('How many OH⁻ tiles does Ca²⁺ need?','predict'),('Two OH⁻ tiles. The rows match.','the rows match'),
  ('Ca(OH)₂ is calcium hydroxide.','the name'),('Without parentheses, CaOH₂ would mean one O and two H.','parentheses')]),'s16-sim')}
{cover('s16-cv0',rulecard('s16-c0',['Most bases here are metal hydroxides: ionic compounds.','Name them as in Unit 4: the metal, then hydroxide.']),'rule')}
{cover('s16-cq',check('s16','u92-r8','Barium forms Ba²⁺. What is the formula of barium hydroxide?',['BaOH₂','Ba(OH)₃','Ba(OH)₂'],False,
  'C. Ba²⁺ needs two OH⁻, in parentheses with the 2 outside.','C',
  ['Without parentheses, the 2 would apply to H only. Hydroxide is a polyatomic ion.','Three OH⁻ give 3−. Ba²⁺ needs only two OH⁻.','Right. Ba²⁺ needs two OH⁻, and the hydroxide goes in parentheses with the 2 outside.']),'check','pcover pchk')}''',
 'The page\'s §9.2.4: most bases in this course are metal hydroxides, ionic compounds named as in Unit 4, the metal then hydroxide: NaOH sodium hydroxide, Ca(OH)₂ calcium hydroxide, Al(OH)₃ aluminum hydroxide (the page\'s). One OH⁻ for each positive charge; more than one OH goes in parentheses with the subscript outside, as the page says: "CaOH₂, which would mean one O and two H". Never change the subscripts inside a polyatomic ion (Unit 4). '
 'Listen for "CaOH₂ is the same as Ca(OH)₂" (the lesson sheet\'s list).',
 [dict(show=['s16-cv0','s16-c0'],note='The rule, the page\'s words: most bases here are metal hydroxides, ionic compounds. Name them as in Unit 4: the metal, then hydroxide.'),
  dict(hide='s16-cv0',show=['s16-sim','s16-row','s16-p0'],stage='s16-sim:ca/ions',focus='s16-sim',note='Calcium forms Ca²⁺: two + studs. The OH⁻ tiles are blue, a base\'s ions; the metal ion gray, neither acid nor base.'),
  dict(show='s16-p1',note='Prediction: how many OH⁻ tiles does Ca²⁺ need? Hands up: one, two, three.'),
  dict(show='s16-p2',stage='s16-sim:ca/snap',note='Two OH⁻ tiles. The rows match. The prediction\'s answer.'),
  dict(show='s16-p3',stage='s16-sim:ca/formula',note='Ca(OH)₂ is calcium hydroxide: the metal, then hydroxide. The tag: base.'),
  dict(show='s16-p4',stage='s16-sim:ca/paren',note='Without parentheses, CaOH₂ would mean one O and two H. The parentheses hold the whole OH group; the 2 counts the groups.'),
  dict(hide=['s16-sim','s16-row'],show=['s16-cq','s16-check'],note='Hands up for A, B or C. Listen for "BaOH₂" (the parentheses left out).'),
  dict(show='s16-ans',hide='s16-q',cls={'s16-c':'right','s16-check':'done'},note='The question steps back for the answer line. ' + ans_note('C','Ba²⁺ needs two OH⁻, and the hydroxide goes in parentheses with the 2 outside.',[('A','BaOH₂','without parentheses, the 2 would apply to H only. Hydroxide is a polyatomic ion: Ba(OH)₂.'),('B','Ba(OH)₃','three OH⁻ give 3−. Ba²⁺ needs only two OH⁻.')],('Ba₂(OH)','The subscript belongs on the hydroxide: one Ba²⁺, two OH⁻.')))]))
# ---------- 17 Roman numerals (wide; the rule card first; fe over b11; the Watch covers one step per press; the answer picture; the card;
# the check alone)
S.append(slide('s17','t-concept wide','Roman numerals: iron(II) and iron(III)','Bases','Reading §9.2.4',f'''    {sim('s17-sim','tiles','Charge tiles: an iron ion tile with two plus studs and two hydroxide tiles, the formula Fe(OH)2 and the name tiles iron, (II), hydroxide; then a wider metal tile with three hydroxide tiles and a question mark for its charge, Fe(OH)3; then three studs, Fe3+, z + 3(−1) = 0 and iron (III) hydroxide.')}
{band('s17-row','b11',caps('s17',[('Fe²⁺ and two OH⁻: Fe(OH)₂, iron(II) hydroxide.','iron(II)'),('Fe(OH)₃ has three OH⁻. What is iron\'s charge?','predict'),
  ('So iron is Fe³⁺: iron(III) hydroxide.','iron(III)')]),'s17-sim')}
{cover('s17-cv0',rulecard('s17-c0',['A metal that forms more than one ion takes a Roman numeral.','The numeral gives the ion\'s charge (the Stock system).']),'rule')}
{cover('s17-cv1',watch('s17-wt','Watch',['Three OH⁻ carry 3−.','So iron is Fe³⁺: z + 3(−1) = 0.','Name: iron(III) hydroxide.']),'watch')}
{cover('s17-cv2',card('s17-c2','Careful',['The numeral is the ion\'s charge, not the number of OH⁻.','Sodium forms only Na⁺, so NaOH needs no numeral.'],'the numeral'),'the numeral')}
{cover('s17-cq',check('s17','u92-r9','Cobalt forms more than one ion. What is the name of Co(OH)₃?',['cobalt(II) hydroxide','cobalt(III) hydroxide','cobalt hydroxide'],True,
  'B. Three OH⁻ carry 3−, so cobalt is Co³⁺.','B',
  ['Three OH⁻ carry 3−, so the cobalt ion is Co³⁺, not Co²⁺.','Right. Three OH⁻ carry 3−, so cobalt is Co³⁺: cobalt(III) hydroxide.','Cobalt forms more than one ion. The name needs a Roman numeral for its charge.']),'check','pcover pchk')}''',
 'The page\'s §9.2.4: a metal that forms more than one ion takes a Roman numeral in parentheses, the ion\'s charge (the Stock system, Unit 4). The Watch is the page\'s we7; its check line: the numeral gives the ion\'s charge, not the number of OH⁻ ions; here the two happen to match. Sodium forms only Na⁺, so NaOH needs no numeral (the page\'s example; the you-do\'s KOH stays a real question, slide 19). '
 'Listen for "the Roman numeral counts the OH⁻ ions" (we7\'s check line) and "every metal hydroxide needs a numeral" (' + mis(6) + ')',
 [dict(show=['s17-cv0','s17-c0'],note='The rule, the page\'s words: a metal that forms more than one ion takes a Roman numeral. The numeral gives the ion\'s charge: the Stock system.'),
  dict(hide='s17-cv0',show=['s17-sim','s17-row','s17-p0'],stage='s17-sim:fe/fe2',focus='s17-sim',note='Fe²⁺ and two OH⁻: Fe(OH)₂, iron(II) hydroxide. The numeral tile is green-edged: a piece the rule adds.'),
  dict(show='s17-p1',stage='s17-sim:fe/ask',note='Prediction: Fe(OH)₃ has three OH⁻. What is iron\'s charge? The metal tile shows a question mark. Hands up: 2+, 3+.'),
  dict(hide=['s17-sim','s17-row'],show=['s17-cv1','s17-wt','s17-wt-1'],note='Watch, one step per press (the page\'s we7): three OH⁻ carry 3−.'),
  dict(show='s17-wt-2',note='So iron is Fe³⁺: z + 3(−1) = 0, so z = +3.'),
  dict(show='s17-wt-3',note='Name: iron(III) hydroxide.'),
  dict(hide='s17-cv1',show=['s17-sim','s17-row','s17-p2'],stage='s17-sim:fe/fe3',focus='s17-sim',note='The answer picture: three studs, Fe³⁺, z + 3(−1) = 0, iron(III) hydroxide.'),
  dict(hide=['s17-sim','s17-row'],show=['s17-cv2','s17-c2'],note='The numeral is the ion\'s charge, not the number of OH⁻. Sodium forms only Na⁺, so NaOH needs no numeral.'),
  dict(hide='s17-cv2',show=['s17-cq','s17-check'],note='Hands up for A, B or C. Listen for "cobalt hydroxide" (no numeral).'),
  dict(show='s17-ans',hide='s17-q',cls={'s17-b':'right','s17-check':'done'},note='The question steps back for the answer line. ' + ans_note('B','three OH⁻ carry 3−, so cobalt is Co³⁺: cobalt(III) hydroxide.',[('A','cobalt(II)','three OH⁻ carry 3−, so the cobalt ion is Co³⁺, not Co²⁺.'),('C','cobalt hydroxide','cobalt forms more than one ion, so the name needs a Roman numeral for its charge.')],('cobalt(I) hydroxide','Three OH⁻ carry 3−, so the cobalt ion is Co³⁺.')))]))
# ---------- 18 ammonia keeps its name (wide; nh3 over b11; the rule card; the check alone; the answer picture)
S.append(slide('s18','t-concept wide','Ammonia keeps its name','Bases','Reading §9.2.4',f'''    {sim('s18-sim','jar','A drawing: an old brown bottle with a paper label reading ammonium hydroxide in quotation marks; a close-up circle shows three ammonia molecules, each a nitrogen with three hydrogens, no oxygen; then the old label is crossed out and a new label reads NH3(aq), aqueous ammonia, with the tag base.')}
{band('s18-row','b11',caps('s18',[('An old bottle of ammonia solution, with an old label.','the old label'),('NH₃ has no OH in its formula. Is "ammonium hydroxide" a good name?','predict'),
  ('Most of the dissolved ammonia stays as NH₃ molecules.','inside'),('Its solution is aqueous ammonia, NH₃(aq).','the new label')]),'s18-sim')}
{cover('s18-cq',check('s18','u92-r11','How does this course write and name ammonia dissolved in water?',['NH₃(aq), aqueous ammonia','NH₄OH, ammonium hydroxide','NH₄⁺(aq), ammonium ion'],True,
  'A. Ammonia is a molecular compound and keeps its common name.','A',
  ['Right. Ammonia is a molecular compound and keeps its common name.','Some older labels use that name. But the solution is NH₃(aq), not a hydroxide.','Most of the dissolved ammonia stays as NH₃ molecules. The solution is aqueous ammonia.']),'check','pcover pchk')}
{cover('s18-cv0',rulecard('s18-c0',['Ammonia is a molecular compound. It keeps its own name.','Its solution is aqueous ammonia, NH₃(aq).']),'rule')}''',
 'The page\'s §9.2.4: ammonia, NH₃, is a base with no OH in its formula (Lesson 9.1: it takes H⁺ from water, leaving OH⁻); it is a molecular compound and keeps its common name; its solution is aqueous ammonia, NH₃(aq). Some old labels say "ammonium hydroxide"; this course does not name it as a hydroxide. Most of the dissolved ammonia stays as NH₃ molecules: only a small fraction reacts (said, never a percent; Lesson 9.4). ' + SAFE + ' '
 'The close-up draws no ion: the page gives no ratio, and a drawn ratio would imply one. The models: ' + PCAP + ' Listen for "every base is a hydroxide" (' + mis(5) + ')',
 [dict(show=['s18-sim','s18-row','s18-p0'],stage='s18-sim:nh3/bottle',focus='s18-sim',note='An old bottle of ammonia solution, with an old label: "ammonium hydroxide", in quotation marks. The caption: a drawing; bases harm eyes and skin too.'),
  dict(show='s18-p1',note='Prediction: NH₃ has no OH in its formula. Is "ammonium hydroxide" a good name? Hands up yes or no.'),
  dict(show='s18-p2',stage='s18-sim:nh3/inside',note='Most of the dissolved ammonia stays as NH₃ molecules: N and three H, no O anywhere. Only a small fraction reacts with water (Lesson 9.1).'),
  dict(hide=['s18-sim','s18-row'],show=['s18-cq','s18-check'],note='Hands up for A, B or C. The class answers from the close-up and its caption: most of the dissolved ammonia stays as NH₃ molecules. Listen for "ammonium hydroxide" (misconception 5).'),
  dict(show='s18-ans',hide='s18-q',cls={'s18-a':'right','s18-check':'done'},note='The question steps back for the answer line. ' + ans_note('A','ammonia is a molecular compound and keeps its common name.',[('B','NH₄OH, ammonium hydroxide','some older labels use that name, but the solution is NH₃(aq), and this course does not name it as a hydroxide.'),('C','NH₄⁺(aq), ammonium ion','most of the dissolved ammonia stays as NH₃ molecules. The solution is aqueous ammonia.')],('HNH₂(aq), hydronitric acid','Ammonia is a base, not an acid: it takes H⁺. It keeps its name, ammonia.'))),
  dict(hide='s18-cq',show=['s18-cv0','s18-c0'],note='The rule closes the argument the check opened, in the page\'s words: ammonia is a molecular compound; it keeps its own name. Its solution is aqueous ammonia, NH₃(aq).'),
  dict(hide='s18-cv0',show=['s18-sim','s18-row','s18-p3'],stage='s18-sim:nh3/label',focus='s18-sim',note='The answer picture: the old label crossed out; the new label NH₃(aq), aqueous ammonia; the tag base.')]))
# ---------- 19 I do, we do, you do (t-example: the picture left with its caption under it, an accumulating column right; 9.1's slide 19)
STEPS = ['Find the ion: its name or its charge.','Balance the charges: H⁺ or OH⁻.','Write the name or the formula.']
YD = [('1. Name HNO₂(aq).','1. Nitrous acid: NO₂⁻ is nitrite, an -ite ion.'),
      ('2. Name KOH.','2. Potassium hydroxide: potassium forms only K⁺.'),
      ('3. Magnesium forms Mg²⁺. Write the formula of magnesium hydroxide.','3. Mg(OH)₂: (+2) + 2(−1) = 0.')]
ydr = '\n'.join(f'        <tr><td><span class="yq">{q}</span><span class="slot ya" data-b="s19-a{k+1}" data-label="answer {k+1}">{a}</span></td></tr>' for k, (q, a) in enumerate(YD))
S.append(slide('s19','t-example w58','Acids and bases: I do, we do, you do','Practice','Reading §9.2.3, §9.2.4',f'''    <div class="leftcol"><div class="stack">
      {sim('s19-sim','tiles','Charge tiles: a phosphate tile with three minus sockets and three H plus tiles below it; they rise and fill the sockets; then H3PO4 and 3(+1) + (−3) = 0; then two hydroxide tiles on a metal tile with a question mark, Cu(OH)2, and then Cu2+ and copper (II) hydroxide.')}
    </div>{mcaps('s19-sim','s19-cap')}</div>
    <div class="col acc" id="s19-col">
      <div class="card stepscard" id="s19-steps" data-label="steps"><p class="tag">Steps</p><ol class="steps">
''' + '\n'.join(f'        <li><span class="k">{k+1}.</span><span>{b}</span></li>' for k, b in enumerate(STEPS)) + f'''</ol></div>
      <div class="card ido" id="s19-i" data-label="I do"><p class="tag">I do</p><ol class="isteps">
        <li id="s19-i1" data-label="I do: question">Write the formula of phosphoric acid.</li>
        <li id="s19-i2">Phosphoric: -ic and no hydro-, so an -ate ion.</li>
        <li id="s19-i3">Phosphate is PO₄³⁻: a charge of 3−.</li>
        <li id="s19-i4" data-label="I do: answer">Three H⁺: 3(+1) + (−3) = 0, so H₃PO₄.</li></ol></div>
      <div class="card ido" id="s19-w" data-label="we do"><p class="tag">We do</p><ol class="isteps">
        <li id="s19-w1" data-label="we do: question">Name Cu(OH)₂. Copper forms more than one ion.</li>
        <li id="s19-w2">Two OH⁻ carry a charge of 2−.</li>
        <li id="s19-w3" data-label="we do: answer">So copper is Cu²⁺: copper(II) hydroxide.</li></ol></div>
      <div class="ydw" id="s19-yd" data-label="you do">
        <div class="qrow" id="s19-yq"><div class="card" data-zoom="none"><p>Work alone. Then compare.</p></div><div class="timer"></div></div>
        <table class="tbl compact yd ydstack" id="s19-ydt" data-label="you do"><tbody>
{ydr}
        </tbody></table>
      </div>
    </div>''',
 'The steps card is the deck\'s own, in the page\'s order: find the ion, balance the charges, write the name or the formula. I do: the page\'s we4 (phosphoric: -ic and no hydro-, so phosphate, PO₄³⁻; three H⁺, 3(+1) + (−3) = 0; H₃PO₄; in water it can give up to three H⁺ ions, one at a time, said only). We do: the page\'s we9 (two OH⁻ carry 2−, so copper is Cu²⁺: copper(II) hydroxide; IUPAC also accepts copper dihydroxide, which this course does not use). '
 'You do: 1 is the page\'s we3 (nitrous acid; "hydronitrous" is wrong: no hydro- for an oxyacid); 2 is u92-r7 (potassium hydroxide; its wrong options potassium(I) hydroxide, no numeral for a metal with one ion, and potassium oxide, which holds O²⁻ only); 3 is the page\'s we8 (Mg(OH)₂; it is the base in some antacids, which Lesson 9.5 returns to). While circulating, ask each student which ion they found first.',
 [dict(show='s19-steps',stage='s19-sim:po4/ions',focus='s19-steps',note='The steps of every task today: find the ion, by its name or its charge; balance the charges with H⁺ or OH⁻; write the name or the formula.'),
  dict(hide='s19-steps',show=['s19-i','s19-i1'],stage='s19-sim:po4/ions',focus='s19-sim',note='I do (the page\'s we4): write the formula of phosphoric acid. Think aloud with the steps.'),
  dict(show='s19-i2',stage='s19-sim:po4/ions',note='Step 1: phosphoric, -ic and no hydro-, so an -ate ion: phosphate.'),
  dict(show='s19-i3',note='Phosphate is PO₄³⁻: a charge of 3−. Three sockets.'),
  dict(show='s19-i4',stage='s19-sim:po4/snap',label='the snap',note='Three H⁺: 3(+1) + (−3) = 0, so H₃PO₄. The H⁺ tiles fill the three sockets.'),
  dict(stage='s19-sim:po4/formula',label='the formula',note='H₃PO₄, with its sum and the tag acid. In water it can give up to three H⁺ ions, one at a time (said only).'),
  dict(hide=['s19-i1','s19-i2','s19-i3'],show=['s19-w','s19-w1'],stage='s19-sim:cu/ask',note='We do (the page\'s we9): name Cu(OH)₂. Students say each step before the press. The I-do card shrinks to its result.'),
  dict(show='s19-w2',note='Two OH⁻ carry a charge of 2−.'),
  dict(show='s19-w3',stage='s19-sim:cu/name',note='So copper is Cu²⁺: copper(II) hydroxide. Copper forms more than one ion, so the name needs the numeral.'),
  dict(hide=['s19-steps','s19-i','s19-w'],show=['s19-yd','s19-yq','s19-ydt'],cls={'s19':'yd'},timer=240,label='you do, 4 min',note='You do: three items in the notebook, four minutes of silent work. Circulate. Hint for 1: find the anion first.'),
  dict(show='s19-a1',note='1. Nitrous acid: NO₂⁻ is nitrite, an -ite ion. "Hydronitrous" is wrong: an oxyacid takes no hydro- (the page\'s we3).'),
  dict(show='s19-a2',note='2. Potassium hydroxide: potassium forms only K⁺, so no numeral (u92-r7). Potassium oxide would hold O²⁻ only.'),
  dict(show='s19-a3',note='3. Mg(OH)₂: (+2) + 2(−1) = 0 (the page\'s we8). It is the base in some antacids; Lesson 9.5 returns to it.')]))
# ---------- 20 checkpoint routine
steps = [('Think · 30 s','alone, no talking'),('Talk · 60 s','tell your partner, then listen'),('Write · 90 s','use the sentence frames'),('Self-check','Did you find the anion first?'),('Compare','read the sample and fix one line')]
sr = '\n'.join(f'        <li id="s20-s{k+1}"><b class="lbl">{a}</b><span>{b}</span></li>' for k, (a, b) in enumerate(steps))
S.append(slide('s20','t-routine','Checkpoint routine','Checkpoint','Objectives 9.2.1 to 9.2.4',f'''    <div class="card prompt"><p>Each checkpoint uses five steps.</p></div>
    {rail('s20')}
    <ol class="steprows">
{sr}
    </ol>''',
 'Routine for slides 21 to 23: think 30 s, talk 60 s, write 90 s, self-check, compare, as 9.1. The self-check adds the lesson\'s first step: "Did you find the anion first?"',
 [dict(note='Explain that the routine repeats for each question.')] +
 [dict(cls=dict([(f's20-r{j+1}','done') for j in range(k)] + [(f's20-s{j+1}','') for j in range(k)] + [(f's20-r{k+1}','now'),(f's20-s{k+1}','now')]),label=['think','talk','write','self-check','compare'][k],note=n) for k, n in enumerate(['Think: silent, no pencils.','Talk: partner A first, then partner B.','Write: the sentence frames and word bank stay on screen.','Self-check: tick each criterion you met. Did you find the anion first?','Compare: read the sample answer and fix one line.'])]))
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
          dict(show=f'{p}-check',cls={f'{p}-r3':'done',f'{p}-r4':'now'},note='Students tick each criterion they met and fix one line. Did they find the anion first?'),
          dict(show=f'{p}-sample',hide=f'{p}-pr',cls={f'{p}-r4':'done',f'{p}-r5':'now'},note='The question steps back for the sample (the 35-word budget). ' + notes[1])]
    return slide(sid,'t-routine',title,'Checkpoint',ref,body,'Routine: think 30 s, talk 60 s, write 90 s, self-check, compare. The question stays on screen until the sample.',fr)
S.append(checkpoint('s21','Checkpoint 1','Objective 9.2.2',
  'A student says nitrous acid comes from nitrate. Explain the error.',
  'Read the question. What does the ending -ous tell you?',
  [f'Nitrous acid ends in {GAP}.',f'An -ous acid comes from an {GAP} ion.',f'So it comes from {GAP}, with one O fewer.'],
  ['-ous','-ic','-ite','-ate','nitrite','nitrate'],
  ['the ending names the ion?','-ous goes with -ite?','nitrite has one O fewer than nitrate?'],
  'Nitrous acid ends in -ous. An -ous acid comes from an -ite ion. So it comes from nitrite, with one O fewer.',
  ['Read the prompt aloud. Ask: which ion gives an -ous acid (slide 9)?','Compare with the sample. The criteria: the ending names the ion; -ous goes with -ite; nitrite, NO₂⁻, has one O fewer than nitrate, NO₃⁻ (the page\'s §9.2.2).'],
  '"-ic and -ous are swapped".'))
S.append(checkpoint('s22','Checkpoint 2','Objective 9.2.3',
  'A student writes carbonic acid as HCO₃. Explain the error.',
  'Read the question. What is the charge of carbonate?',
  [f'Carbonic acid comes from carbonate, {GAP}.',f'A 2− charge needs {GAP} H⁺.',f'So the formula is {GAP}.'],
  ['CO₃²⁻','CO₃⁻','one','two','H₂CO₃','HCO₃'],
  ['carbonate is CO₃²⁻?','two H⁺ for a 2− charge?','the formula H₂CO₃?'],
  'Carbonic acid comes from carbonate, CO₃²⁻. A 2− charge needs two H⁺. So the formula is H₂CO₃.',
  ['Read the prompt aloud. Ask: how many H⁺ does each negative charge need (slide 12)?','Compare with the sample, the page\'s we5: x(+1) + (−2) = 0, so x = 2 and carbonic acid is H₂CO₃.'],
  'one H for every acid.'))
S.append(checkpoint('s23','Checkpoint 3','Objective 9.2.4',
  'A student writes aluminum hydroxide as AlOH₃. Explain what is wrong.',
  'Read the question. How many OH⁻ does Al³⁺ need?',
  [f'Al³⁺ needs {GAP} OH⁻ ions.',f'Hydroxide goes in {GAP}, with the 3 outside.',f'AlOH₃ would mean one O and three {GAP}.'],
  ['three','two','parentheses','brackets','H','O'],
  ['three OH⁻ for Al³⁺?','parentheses with the 3 outside?','AlOH₃ means one O and three H?'],
  'Al³⁺ needs three OH⁻ ions. Hydroxide goes in parentheses, with the 3 outside. AlOH₃ would mean one O and three H.',
  ['Read the prompt aloud. Ask: what did the parentheses show on slide 16?','Compare with the sample. The page\'s §9.2.4: Al(OH)₃ is aluminum hydroxide; without parentheses the subscript counts H only, as in "CaOH₂, which would mean one O and two H".'],
  'parentheses left out (the page\'s CaOH₂).'))
# ---------- 24 predictions and exit ticket
def pa(p, n, letter, right, reason, lab):
    # the slide-4 stems are said, not shown: each answer card keeps the hands-up line inside the 35-word budget
    return f'''      <div class="card check done" id="{p}" data-label="{lab}" data-mode="none"><p class="tag">Question {n}</p><ol class="opts" data-lay="row"><li class="opt right"><b>{letter}</b><span>{right}</span></li></ol><p class="reason">{reason}</p></div>'''
BANK24 = ['binary acid','oxyacid','anion','root','hydro-','-ate','-ite','-ic','-ous','charge','hydroxide','Roman numeral']
ST24 = [f'Nitric acid and nitrous acid have different names because {GAP}.',f'To name an acid, I first decide whether {GAP}.',
        f'To write an acid\'s formula from its name, I {GAP}.',f'A metal hydroxide is named {GAP}.']
SM24 = ['Nitric acid and nitrous acid have different names because their ions differ. Nitrate has one O more.','To name an acid, I first decide whether it is binary or an oxyacid.',
        'To write an acid\'s formula from its name, I balance the anion\'s charge.','A metal hydroxide is named metal, then hydroxide. Add a numeral if needed.']
S.append(slide('s24','t-routine t-exit','Predictions and exit ticket','Exit ticket','Objectives 9.2.1 to 9.2.4',f'''    <div class="stack">
      <div class="phaseA" id="s24-A" data-label="answers">
        <div class="stack">
{pa('s24-p1',1,'C',QO1[2],'Only its solution, HCl(aq), is hydrochloric acid.','answer 1')}
{pa('s24-p2',2,'A',QO2[0],'Sulfuric comes from sulfate; sulfurous from sulfite.','answer 2')}
{pa('s24-p3',3,'B',QO3[1],'Its solution is written NH₃(aq).','answer 3')}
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
 'Predictions from slide 4 come back first, one per press, each replacing the last; students check their letters. Each reason is the page\'s agree feedback, cut: ag1 "HCl(g) is hydrogen chloride. Only its solution in water, HCl(aq), is hydrochloric acid."; ag3 "Sulfuric acid, H₂SO₄, comes from sulfate. Sulfurous acid, H₂SO₃, comes from sulfite, which has one O fewer."; ag5 "Ammonia is a molecular base with no OH in its formula. It keeps the name ammonia, and its solution is written NH₃(aq)." The stems are said, not shown. '
 'Then the CER exit ticket on the driving question, which stays on screen throughout: the page\'s four starters (their trailing gap a blank) and its word bank, three minutes. The sample comes in four parts, each replacing the last, so no frame passes 35 words with the question on screen. Collect the exit tickets.',
 [dict(show=['s24-A','s24-p1'],note='Question 1 again: is HCl always called hydrochloric acid? Answer C: no, the gas is hydrogen chloride; only its solution, HCl(aq), is hydrochloric acid (slide 7). Hands up if you predicted it; compare with the counts from slide 4.'),
  dict(hide='s24-p1',show='s24-p2',note='Question 2 again: are sulfuric acid and sulfurous acid the same acid? Answer A: no, sulfurous acid has one O fewer. Sulfuric comes from sulfate; sulfurous from sulfite (slides 9 and 10).'),
  dict(hide='s24-p2',show='s24-p3',note='Question 3 again: should ammonia be named as a hydroxide? Answer B: no, it has no OH, so it stays ammonia; its solution is written NH₃(aq) (slide 18).'),
  dict(hide='s24-A',show=['s24-B','s24-fr'],note='Exit ticket on the driving question: four starters and the word bank. Read the starters aloud.'),
  dict(timer=180,label='write 3 min',note='Three minutes of writing. Circulate: did each student start from the anion?'),
  dict(show='s24-s1',note='Sample, part 1: nitric acid and nitrous acid have different names because their ions differ: nitrate has one O more than nitrite.'),
  dict(hide='s24-s1',show='s24-s2',note='Part 2: to name an acid, I first decide whether it is binary or an oxyacid.'),
  dict(hide='s24-s2',show='s24-s3',note='Part 3: to write an acid\'s formula from its name, I balance the anion\'s charge with H⁺.'),
  dict(hide='s24-s3',show='s24-s4',note='Part 4: a metal hydroxide is named metal, then hydroxide; add a Roman numeral if the metal forms more than one ion. Collect the tickets.')]))
# ---------- 25 rate your learning
RATE = [('9.2.1','name binary acids; tell the gas from the solution.'),('9.2.2','name oxyacids: -ate to -ic, -ite to -ous.'),
        ('9.2.3','write an acid\'s formula from its name.'),('9.2.4','name bases and write their formulas.')]
T = [(a, b, c) for (a, b), c in zip(RATE, ['slides 6, 7','slides 8 to 11','slides 12, 15','slides 16 to 18'])]
rt = '\n'.join(f'        <li id="s25-t{k+1}"><span><b class="mono lbl">{a}</b> {b}</span><span class="rev small">Review: {c}</span></li>' for k, (a, b, c) in enumerate(T))
S.append(slide('s25','t-routine','Rate your learning','Reflect','All objectives',f'''    <div class="scale lbl"><span>1 finger: not yet</span><span>2 fingers: almost</span><span>3 fingers: I can teach it</span></div>
    <p class="tag">I can</p>
    <ol class="rate">
{rt}
    </ol>''',
 'Fingers 1 to 3 for each target. Students below 3 revisit the review slides named on the right, then the missions.',
 [dict(note='Explain the scale: 1 not yet, 2 almost, 3 I can teach it.')] +
 [dict(cls=dict([(f's25-t{j+1}','') for j in range(k)] + [(f's25-t{k+1}','now')]),label=f'target {k+1}',note=f'Fingers for target 9.2.{k+1}. Note who shows 1 and point to the review slides.') for k in range(4)]))
# ---------- 26 next
MI = [('Name it','6 cases','<rect x="8" y="38" width="46" height="44" rx="8" class="f-card2 k-ink" stroke-width="3"/><rect x="58" y="38" width="40" height="44" rx="8" class="f-accs k-acc" stroke-width="5"/><rect x="102" y="38" width="50" height="44" rx="8" class="f-card2 k-ink" stroke-width="3"/><path d="M114 60h26" class="k-cat" stroke-width="7" stroke-linecap="round"/>','three word tiles in a row, the middle one green-edged, the last one marked red'),
      ('Write the formula','6 cases','<path d="M24 22h112v44H104V56H56v10H24Z" class="f-metalt k-metal" stroke-width="4" stroke-dasharray="12 6"/><path d="M60 96V74h40v22" fill="none" class="k-e" stroke-width="0"/><rect x="40" y="74" width="80" height="34" rx="6" class="f-et k-e" stroke-width="4"/><rect x="62" y="58" width="36" height="18" rx="4" class="f-e"/>','an anion tile with a socket and a cation tile whose stud fits it'),
      ('Name the base','4 cases','<path d="M20 18h120v40H96V48H64v10H20Z" class="f-ant k-an" stroke-width="4" stroke-dasharray="12 6"/><rect x="20" y="70" width="120" height="34" rx="6" class="f-metalt k-metal" stroke-width="4"/><rect x="66" y="52" width="28" height="20" rx="4" class="f-metal"/>','a hydroxide tile over a metal ion tile')]
S.append(slide('s26','t-summary tnext','Next','Next','Missions 9.2',f'''    <div class="mrow m3">
''' + '\n'.join(f'      <div class="mission card"><svg viewBox="0 0 160 120" role="img" aria-label="Icon: {d}">{svg}</svg><b>{t}</b><span>{c}</span></div>' for t, c, svg, d in MI) + '''
    </div>
    <div class="card"><p class="big">Next: Lesson 9.3 measures how acidic a solution is.</p><p class="mline">Try the three missions in class or at home.</p></div>''',
 'Missions for Lesson 9.2 (the page\'s three sets): Name it (6 cases), Write the formula (6 cases), Name the base (4 cases), in the next class or at home. Two of the Write the formula cases use the chlorine family\'s prefixes (Honors, slide 9\'s notes; the teacher\'s open item). '
 'The page\'s Next line: "Missions for Lesson 9.2: Name it, Write the formula, and Name the base. Lesson 9.3 then measures how acidic a solution is, with pH." (cut before "with pH": that word belongs to Lesson 9.3).',
 [dict(note='Point to the three missions. Next: Lesson 9.3 measures how acidic a solution is.')]))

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
PLAN = [0.5,2.25,3.5,2,2.5,5,4,3.75,4.75,5,4.75,4.25,3, 2.5,4.5,5,5,4.5,7.25,1,3.25,3.25,3.25,5.5,1,0.5]
assert all(abs(BUD[f's{i+1:02d}'] - PLAN[i]) < 1e-9 for i in range(26)), [(i + 1, BUD[f's{i+1:02d}'], PLAN[i]) for i in range(26) if abs(BUD[f's{i+1:02d}'] - PLAN[i]) > 1e-9]
assert abs(P1 - 45.25) < 1e-9 and abs(P2 - 46.5) < 1e-9, (P1, P2)
print('slides:', len(S), 'periods', P1, P2)
