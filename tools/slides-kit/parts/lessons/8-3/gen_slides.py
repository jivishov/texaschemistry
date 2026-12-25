# Generates slides.html: the 26 slides of Lesson 8.3, Saturation and solubility curves (workshop/plan/8-3.md revision 2, section 5). Run
# by build.py 8 3. Helpers copied and adapted from parts/lessons/8-1/gen_slides.py (8.1's pattern; lessons never import each other).
# Each animation is placed only in the rooms the scratch bench gives its stage (gen_scratch.py ROOMS): the hook with its band; the launch
# with its band; a wide concept slide's picture over its band b<C><M> (C caption-row lines, M model-caption lines); beside the check's
# side column (slides 8, 10 and 11, whose check keeps its graph; the band hidden); slide 13's summary column; slide 19's column. A card,
# a rule card or a check that stands alone covers the picture area (pcover; a check pchk), one at a time.
import json, os, re, html as H
OUT = os.path.join(os.path.dirname(__file__), 'slides.html')
def js(v): return json.dumps(v, ensure_ascii=False)
# minutes per frame (RULES 9): 0.25 a reveal, 1 a rule card, 1 a check (question and answer), a prediction 0.5, a timed frame at least its timer;
# each slide sums to the plan's minutes (section 5); budget.json holds the sums (period 1 46.0, period 2 46.5)
TIMES = {
 's01':[0.5], 's02':[0.4,0.4,0.4,0.3,0.5], 's03':[0.3,0.4,1.25,0.5,0.8], 's04':[0.6,0.7,0.7], 's05':[0.4,0.4,0.45,0.45,0.45,0.4,0.45],
 's06':[0.25,0.25,0.3,0.3,1.0,0.25,0.3,0.3,0.3,1.0,0.5,0.5], 's07':[1.0,0.25,0.5,0.3,0.3,0.3,0.5,0.5,0.6,0.5],
 's08':[1.0,0.3,0.4,0.35,0.4,0.35,0.8,0.9], 's09':[0.5,0.6,1.0,0.4,0.8,0.95], 's10':[1.0,0.6,0.35,0.5,0.4,0.75,0.9],
 's11':[1.0,1.0,0.4,0.75,0.85], 's12':[0.4,1.0,0.4,1.0,0.4,0.6,0.7], 's13':[0.35,0.35,0.35,0.35,0.35,1.75],
 's14':[0.25,1.5,0.25,0.25,0.25], 's15':[0.3,0.4,0.55,1.0,0.35,0.75,0.9], 's16':[1.0,0.25,0.4,0.3,0.4,0.3,0.35,0.6,0.65,0.5,0.5],
 's17':[0.5,0.35,1.0,0.4,0.25,0.35,0.25,0.6,0.7,0.35], 's18':[0.35,0.35,0.35,0.35,0.35,0.75,0.65,0.7,0.45,0.45],
 's19':[0.3,0.4,0.4,0.4,0.4,0.35,4.0,0.25,0.25,0.25], 's20':[0.5,0.1,0.1,0.1,0.1,0.1],
 's21':[0.2,0.5,1,1.5,0.025,0.025], 's22':[0.2,0.5,1,1.5,0.025,0.025], 's23':[0.2,0.5,1,1.5,0.025,0.025],
 's24':[0.4,0.4,0.4,0.25,0.25,3.0,0.3,0.25,0.25], 's25':[0.25,0.25,0.25,0.25,0.25], 's26':[0.5]}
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
# a quantity never breaks across lines on screen: a number and its unit joined with a non-breaking space (6.x), an operator kept with
# the number after it; then the charges as <sup> and the formulas' numbers as <sub> (the readings print Na⁺, Ca²⁺, CO₂, CaCl₂)
SUPD, SUBD = '⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻', '₀₁₂₃₄₅₆₇₈₉'
UNITS = r'mg/L|g/mL|mL|g|pm|ft|miles|°C|min|s'
def nb_text(t):
    t = re.sub(rf'([\d{SUPD}]\.?) ({UNITS})(?![\w/²³])', r'\1&nbsp;\2', t)
    t = re.sub(r'(\S) ([÷×−+=]) ([\d(])', r'\1&nbsp;\2&nbsp;\3', t)
    return t
def sup_text(t):
    t = re.sub(f'[{SUPD}]+', lambda m: '<sup>' + m.group(0).translate(str.maketrans(SUPD, '0123456789+−')) + '</sup>', t)
    t = re.sub(f'[{SUBD}]+', lambda m: '<sub>' + m.group(0).translate(str.maketrans(SUBD, '0123456789')) + '</sub>', t)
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
            out.append(part if skip else sup_text(nb_text(part)))
    return ''.join(out)
# a write-frame blank keeps its punctuation (6.1)
def gapkeep(h):
    return re.sub(r'<span class="gap"></span>([.,;:?!)])', r'<span class="gapk"><span class="gap"></span>\1</span>', h)
# a working on screen breaks only right after its "=" (the teacher's equation rule; B2): each piece up to and with its "=" a no-wrap span
def eqline(s):
    parts = s.split(' = ')
    return ' '.join(f'<span class="nw">{p}{" =" if k < len(parts) - 1 else ""}</span>' for k, p in enumerate(parts))
def slide(sid, cls, title, sec, ref, body, notes, fr):
    per = '1' if int(sid[1:]) <= 13 else '2'
    body = gapkeep(nb_html(body))
    NOTES_ALL.setdefault(sid, []).append(notes)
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
    for l, t, f in zip('ABCD', opts, fb or [None] * 4):
        g = f' data-ok="{1 if l == right else 0}" data-fb="{H.escape(f, quote=True)}"' if f is not None else ''
        out += f'<li class="opt" id="{p}-{l.lower()}"{g}><b>{l}</b><span>{t}</span></li>'
    return out
def check(p, q, opts, col, ans, right, fb):
    # the plan marks every option list "one row" (col False) or "stacked" (col True); fb: one feedback line per option (the right one is
    # its reason, "Right." first)
    L = 'col' if col else 'row'
    return f'''      <div class="card check" id="{p}-check" data-label="check">
        <p class="tag">Check</p>
        <p class="q" id="{p}-q">{q}</p>
        <ol class="opts{' col1' if col else ''}" id="{p}-opts" data-lay="{L}">{optli(p, opts, right, fb)}</ol>
        <div class="af"><p class="ans" id="{p}-ans" data-label="answer">{ans}</p><p class="fb" aria-live="polite"></p></div>
      </div>'''
def use(i, label, cls='', vb='0 0 120 100'):
    return f'<svg class="{cls}" viewBox="{vb}" role="img" aria-label="{label}"><use href="#{i}"/></svg>'
def card(i, tag, text, lab, cls='', extra=''):
    return f'      <div class="card{(" " + cls) if cls else ""}" id="{i}" data-label="{lab}"><p class="tag">{tag}</p><p>{text}</p>{extra}</div>'
def rail(p, names=('Think','Talk','Write','Self-check','Compare')):
    return '<ol class="rail">' + ''.join(f'<li id="{p}-r{k+1}">{t}</li>' for k, t in enumerate(names)) + '</ol>'
def sim(sid, name, label, extra=''):
    return f'<div class="sim{extra}" id="{sid}" data-sim="{name}" aria-label="{label}"></div>'
def ans_note(right, reason, wrong):
    # the answer frame's note: the right option and its reason, then each wrong option with its feedback
    return f'{right} is right: {reason} ' + ' '.join(f'{l} ({o}): {f}' for l, o, f in wrong)
# the model captions (B6): labels in the band (34 px, --muted, .lbl: outside the prose budget), filled by the animation itself from its
# own numbers (sims-71 captions(): p.simcap[data-cap][data-k]); a zoom unit of its own
def mcaps(host, ks, i):
    return ''.join(f'<p class="simcap lbl" id="{i}-m{k}" data-cap="{host}" data-k="{k}" data-label="model caption" data-zoom="caption"></p>' for k in ks)
def band(bid, cls, caps=(), host=None, ks=(0,), group=False):
    # a band under a wide slide's picture, as the bench built it (gen_scratch.py band()): the frame's caption rows (44 px), then the
    # model caption lines (34 px); two caption lines (slide 8's simulation and sketch lines) zoom as one unit
    cs = ''.join(f'\n      <p class="caprow{(" " + c) if c else ""}" id="{i}" data-label={js(lab)}>{t}</p>' for i, t, lab, c in caps)
    st = f'<div class="stack">{cs}\n    </div>' if caps else ''
    ms = mcaps(host, ks, bid) if host else ''
    if host and len(ks) > 1:
        ms = f'<div class="capgrp" data-zoom="caption" data-label="model captions">{ms.replace(chr(32) + "data-zoom=" + chr(34) + "caption" + chr(34), "")}</div>'
    if group:
        # the band's lines zoom as one unit: its short caption row and the model caption together (slide 16's room band)
        ms = ms.replace(' data-zoom="caption"', '')
        return f'''    <div class="ptrow rows {cls}" id="{bid}" data-label="caption"><div class="capgrp" id="{bid}-g" data-zoom="caption" data-label="caption">{st}{ms}</div></div>'''
    return f'''    <div class="ptrow rows {cls}" id="{bid}" data-label="caption">{st}{ms}</div>'''
def caps(p, rows, start=0):
    # rows: (text, label) or (text, label, class)
    return [(f'{p}-p{k+start}', r[0], r[1], r[2] if len(r) > 2 else '') for k, r in enumerate(rows)]
def cover(i, inner, lab, cls='pcover'):
    return f'    <div class="{cls}" id="{i}" data-label="{lab}">{inner}</div>'
def bigcard(i, text, lab, cls='prompt', tag=None, extra=''):
    t = f'<p class="tag">{tag}</p>' if tag else ''
    return f'<div class="card {cls}" id="{i}" data-label="{lab}">{t}<p class="big">{text}</p>{extra}</div>'
def rulecard(i, lines, tag='Rule', cls='', ids=None):
    # ids: per line None (shown with the card) or (id, label) of a line revealed on a later frame
    ps = ''.join(f'<p class="big"{(" id=" + js(ids[k][0]) + " data-label=" + js(ids[k][1])) if ids and ids[k] else ""}>{t}</p>' for k, t in enumerate(lines))
    return f'<div class="card rule reg{(" " + cls) if cls else ""}" id="{i}" data-label="rule"><p class="tag">{tag}</p>' + ps + '</div>'
GAP = '<span class="gap"></span>'
def chips(xs): return '<p class="chips">' + ''.join(f'<span class="chip"><span>{c}</span></span>' for c in xs) + '</p>'
# a bank's words are fragments, each its own unit for the readability audit (span.term, unstyled outside a word card)
def bank(xs): return '<p class="bank"><b>Word bank:</b> ' + ' '.join(f'<span class="term">{b}</span>' for b in xs) + '</p>'
# the blueprint's misconceptions and their corrections (lesson sheet, blueprint l83), for the notes
MIS = {1: ('"In a saturated solution, dissolving has stopped."', 'Particles keep leaving and joining at equal rates; an added crystal neither shrinks nor grows overall.'),
       2: ('"All solids dissolve more as water warms."', 'Sodium chloride barely changes, sodium sulfate peaks near 32.4 °C and falls, cerium(III) sulfate falls.'),
       3: ('"A supersaturated solution is the same as a saturated one with solid at the bottom."', 'It holds more than the solubility and has no solid; a seed crystal or a click of the disc sets off crystallization.'),
       4: ('"Gases dissolve more in warm water, like solids."', 'Oxygen falls from 14.6 mg/L at 0 °C to 7.6 mg/L at 30 °C.'),
       5: ('"Bubbles in warming water are steam."', 'The small bubbles are dissolved air coming out; only a full boil\'s large bubbles are water vapor.')}
def mis(n): return f'Misconception {n} (the blueprint): {MIS[n][0]} Its correction: {MIS[n][1]}'
SAFE = 'Potassium nitrate is an oxidizer: goggles, heat its solutions only on a hot plate, keep the solid away from fuels and flames.'
SAFEW = 'The hand warmer stays sealed: never opened, cut or tasted. Only the teacher resets it in boiling water, with tongs, and no students stand at the pot.'
# the word and mission icons (lesson sprite, new); colors as the legend: the fills --solvent and --solute with an --ink edge, the curve tints,
# oxygen atoms in their element's color
def at(x, y, r, k): return f'<circle cx="{x}" cy="{y}" r="{r}" class="f-{k} k-ink" stroke-width="3"/>'
BEAK = lambda x, y, w, h, cls: f'<path d="M{x} {y+h*0.28:.0f}h{w}v{h*0.62:.0f}q0 {h*0.1:.0f} -8 {h*0.1:.0f}h-{w-16}q-8 0 -8 -{h*0.1:.0f}Z" class="{cls}"/><path d="M{x} {y}v{h*0.9:.0f}q0 {h*0.1:.0f} 8 {h*0.1:.0f}h{w-16}q8 0 8 -{h*0.1:.0f}v-{h*0.9:.0f}" fill="none" class="k-ink" stroke-width="4"/>'
DOT = lambda pts: ''.join(f'<circle cx="{x}" cy="{y}" r="5" class="f-solu k-ink" stroke-width="2"/>' for x, y in pts)
SQ = lambda pts, s=14: ''.join(f'<rect x="{x}" y="{y}" width="{s}" height="{s}" class="f-solu k-ink" stroke-width="2"/>' for x, y in pts)
HEAP = SQ([(52,86),(66,86),(80,86),(94,86),(59,72),(73,72),(87,72)])
AX = '<path d="M30 12v90h118" fill="none" class="k-ink" stroke-width="5" stroke-linecap="round"/>'
O2M = lambda x, y: at(x-10, y, 10, 'o') + at(x+10, y, 10, 'o')
SPRITE = '''<svg class="sprite" aria-hidden="true" style="position:absolute;width:0;height:0;overflow:hidden"><defs>
<symbol id="ic-next" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M48 30v40l32-20Z" class="f-acc"/></symbol>
<symbol id="ic-back" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M72 30v40L40 50Z" class="f-acc"/></symbol>
<symbol id="ic-blank" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><rect x="34" y="30" width="52" height="34" rx="4" class="f-ink"/><path d="M52 74h16" class="k-ink" stroke-width="5" stroke-linecap="round"/></symbol>
<symbol id="ic-start" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M30 34v-8h10M90 34v-8H80M30 66v8h10M90 66v8H80" fill="none" class="k-acc" stroke-width="5" stroke-linecap="round"/><path d="M52 38v24l20-12Z" class="f-acc"/></symbol>
<symbol id="ic-sol" viewBox="0 0 160 120">''' + BEAK(36, 10, 88, 100, 'f-solv') + DOT([(56,50),(84,46),(108,54),(66,64),(98,64)]) + HEAP + '''</symbol>
<symbol id="ic-sat" viewBox="0 0 160 120">''' + BEAK(36, 10, 88, 100, 'f-solv') + DOT([(52,48),(70,44),(90,48),(108,44),(60,62),(80,60),(100,62)]) + HEAP + '''<path d="M126 52v-24M120 34l6-8 6 8M146 28v24M140 46l6 8 6-8" fill="none" class="k-ink" stroke-width="4" stroke-linecap="round"/></symbol>
<symbol id="ic-unsat" viewBox="0 0 160 120">''' + BEAK(36, 10, 88, 100, 'f-solv') + DOT([(60,56),(96,66),(76,86)]) + '''</symbol>
<symbol id="ic-super" viewBox="0 0 160 120">''' + BEAK(36, 10, 88, 100, 'f-solv') + DOT([(50,46),(66,44),(82,46),(98,44),(112,48),(56,60),(72,62),(88,58),(104,62),(50,76),(66,78),(82,74),(98,78),(112,76),(60,92),(76,92),(92,92),(106,92)]) + '''</symbol>
<symbol id="ic-cryst" viewBox="0 0 160 120">''' + SQ([(34,80),(58,80),(82,80),(106,80),(46,56),(70,56),(94,56),(58,32),(82,32)], 22) + '''</symbol>
<symbol id="ic-curve" viewBox="0 0 160 120">''' + AX + '''<path d="M34 92C70 88 104 70 144 16" fill="none" class="k-kno3" stroke-width="7" stroke-linecap="round"/></symbol>
<symbol id="ic-do" viewBox="0 0 160 120">''' + BEAK(36, 10, 88, 100, 'f-solv') + O2M(64, 54) + O2M(96, 76) + O2M(66, 92) + '''</symbol>
<symbol id="ic-m1" viewBox="0 0 160 120">''' + AX + '''<path d="M34 90C70 86 104 68 144 16" fill="none" class="k-kno3" stroke-width="7" stroke-linecap="round"/><path d="M34 70C80 68 110 66 144 62" fill="none" class="k-nacl" stroke-width="7" stroke-linecap="round"/></symbol>
<symbol id="ic-m2" viewBox="0 0 160 120">''' + BEAK(36, 10, 88, 100, 'f-solv') + SQ([(70,78)], 22) + '''</symbol>
<symbol id="ic-m3" viewBox="0 0 160 120"><path d="M6 42h148v8C120 112 40 112 6 50Z" class="f-solv k-ink" stroke-width="4"/>''' + O2M(60, 70) + O2M(102, 62) + '''</symbol>
</defs></svg>'''

S = []
DQ1 = 'Warm water holds more sugar than cold water.'
DQ2 = 'Why does it hold less oxygen?'
DQ3 = 'Why are pond fish in the most danger around dawn?'
DQ = f'{DQ1} {DQ2} {DQ3}'
DQPAGE = '"Warm water holds more sugar and slightly more salt than cold water. Why does it hold less oxygen, and why are pond fish in the most danger around dawn?"'
# ---------- 1 cover (the question card shows only the last sentence: the rest first appears on slide 3, after its prediction; plan call 12)
S.append(slide('s01','t-cover','Saturation and solubility curves','Lesson 8.3','Reading §8.3',f'''    <div class="card dq reg"><p class="tag">Driving question</p><p>{DQ3}</p></div>
    <div class="r800">
      <div class="key">{use('ic-next','Next button')}<b>Next</b><span>next step</span></div>
      <div class="key">{use('ic-back','Back button')}<b>Back</b><span>one step back</span></div>
      <div class="key">{use('ic-blank','Blank button')}<b>Blank</b><span>zoom part by part<br>twice fast: blank</span></div>
      <div class="key">{use('ic-start','Start button')}<b>Start</b><span>full screen</span></div>
    </div>''',
 '<b>Driving question.</b> The page\'s full question: ' + DQPAGE + ' The cover shows only its last part: the first part says that warm water holds less oxygen, which slide 3\'s prediction and Predict now question 3 ask. Slide 3 shows the whole question, split into three sentences; slides 17 and 18 answer it; the exit ticket (slide 24) argues it. '
 '<b>Order.</b> Unit 8: 8.1 water as a solvent; 8.2 which solutions conduct; 8.3 how much dissolves; 8.4 how fast it dissolves; 8.5 which solids form; 8.6 concentration. '
 '<b>Periods.</b> Period 1 (slides 1 to 13): a solution with a limit, the three kinds and the crystal test, reading a curve and placing a solution on it (8.3.1 and 8.3.2). Period 2 (slides 14 to 26): crystals on cooling, the hand warmer, oxygen in cold and warm water, fish at dawn, practice, the checkpoints and the exit ticket (8.3.2 to 8.3.4). '
 '<b>What comes first.</b> Lesson 8.1 (solute, solvent, grams per 100 g of water) and Unit 7 (particles move faster when warm). '
 '<b>Models.</b> Every particle picture is a model or a sketch, and its caption says what it leaves out. Every curve is drawn from the reading\'s data tables, straight lines between the table points. '
 '<b>Safety for the whole deck.</b> ' + SAFE + ' Potassium dichromate, lead(II) nitrate and potassium chlorate are data only: the deck neither draws nor names them on a slide. ' + SAFEW + ' '
 '<b>Honors.</b> The page\'s Honors box ("The sodium sulfate peak") is in slide 9\'s notes only: never on screen, never assessed. '
 '<b>Boundaries.</b> No rate of dissolving (8.4), no solubility rules (8.5), no molarity (8.6), no pressure law for gases beyond "at sea-level pressure", no energy numbers on slides. '
 '<b>Sources.</b> OpenStax Chemistry 2e 11.3; CK-12 16.3 to 16.5; CRC 91st ed.; USGS Bulletin 717; Seidell 1919; NBS C440; UW; Alp and Balköse 2024; USGS TM 9-A6.2; TCEQ 30 TAC §307.7; Texas A&M AgriLife; UF/IFAS; TPWD. '
 '<b>Clicker.</b> Logitech R800: Next = PageDown, Back = PageUp (while zoomed: exit the zoom), Start/stop = F5 then Escape, Blank = period. Blank zooms one part of the slide per press, animation first; '
 'the press after the last part exits; two fast presses on an unzoomed slide blank the screen. Mouse: click an option to mark it right or wrong; click the slide number or the section label for the slide list. '
 'Laptop: N notes, O overview, T theme, Ctrl+P run-sheet.',
 [dict(note='Two periods. Read the question on the card aloud; students copy it. Show the four clicker buttons once, so a zoom or a blank screen is on purpose.')]))
# ---------- 2 hook: a full bus (the deck's own everyday model; no chemistry; plan call 4)
HL = [('Every seat on this bus is full. Two people wait at the stop.', None), ('Two riders get off, and two get on. How many riders now?', 'predict'),
      ('Still 8 riders. But two of them are new.', 'two swap'), ('At the next stop, the same thing happens.', 'again'), ('What changed? What stayed the same?', 'prompt')]
S.append(slide('s02','t-hook','A full bus','Hook','Reading §8.3 (an everyday model)',f'''    {sim('s02-sim','bus','A bus seen from the side, every one of its eight windows with a rider; a bus stop with two people waiting. Then two riders step off and the two waiting step on, in a second color. Then at the next stop two more riders change.')}
    <div class="card band fband" id="s02-band"><div class="stack">
''' + '\n'.join(f'      <p class="line" id="s02-l{k}"{(" data-label=" + js(l)) if l else ""}>{t}</p>' for k, (t, l) in enumerate(HL)) + f'''
    </div>
    {mcaps('s02-sim', [0], 's02-band')}</div>''',
 'No chemistry yet: the deck\'s own everyday model (plan call 4). The riders keep changing; the number on the bus stays 8. Slide 6 returns to it: at saturation, particles leave and join at equal rates. '
 'Take answers and do not sum up. The summing card ("The riders keep changing. The number stays the same.") waits for slide 6, after the close view, so that Predict now question 1 stays open. '
 'The model\'s limit, for a question: particles do not wait for a free seat, and they never stop moving.',
 [dict(show='s02-l0',stage='s02-sim:full',focus='s02-sim',note='A full bus: eight seats, eight riders. Two people wait at the stop. Ask: who has ridden a full bus?'),
  dict(hide='s02-l0',show='s02-l1',note='Prediction: two riders get off and two get on. How many riders now? Collect two answers; do not judge.'),
  dict(hide='s02-l1',show='s02-l2',stage='s02-sim:swap',note='Two riders step off, the two waiting step on. Still 8 riders, but two of them are new: the new ones have the second color.'),
  dict(hide='s02-l2',show='s02-l3',stage='s02-sim:again',note='At the next stop, the same thing happens: two more riders change places with two waiting people.'),
  dict(hide='s02-l3',show='s02-l4',note='Ask: what changed? What stayed the same? Take answers and do not sum up; slide 6 sums it up.')]))
# ---------- 3 launch: fish at the surface
LL = [('A Central Texas stock pond on a still August morning.', None), ('Fish crowd the surface. They gulp at the air.', 'gulp')]
S.append(slide('s03','t-launch','Fish at the surface','Launch','Reading §8.3 opener',f'''    {sim('s03-sim','pond','An illustration of a stock pond in cross-section on a still August morning: the sun low on the left, fish below the surface. Then the fish rise and crowd the surface, mouths at the air.')}
    <div class="card band fband" id="s03-band"><div class="stack">
''' + '\n'.join(f'      <p class="line" id="s03-l{k}"{(" data-label=" + js(l)) if l else ""}>{t}</p>' for k, (t, l) in enumerate(LL)) + f'''
    </div>
    {mcaps('s03-sim', [0], 's03-band')}</div>
    <div class="qrow" id="s03-pr" data-label="predict, write 60 s"><div class="card"><p class="big">The pond is full. What could the fish be missing?</p><ol class="frames"><li>I think the fish are missing {GAP} because {GAP}.</li></ol></div><div class="timer"></div></div>
    <div class="card reg" id="s03-tp" data-label="Texas Parks and Wildlife"><p class="tag">Texas Parks and Wildlife</p><p>The most common cause of fish kills in Texas is low dissolved oxygen.</p></div>
    <div class="card dq reg" id="s03-dq" data-label="driving question"><p>{DQ1}<br>{DQ2}<br>{DQ3}</p></div>''',
 'The page\'s opener: "On a still August morning, fish crowd the surface of a Central Texas stock pond. They gulp at the air. The pond is full, and nothing else looks wrong. Texas Parks and Wildlife writes that "the most common cause of fish kills in Texas is low dissolved oxygen". Before a kill, fish are often seen gulping at the surface early in the morning. Yet the same warm water would dissolve more sugar than cold water, and slightly more salt." '
 'TPWD\'s exact words are on the card. Do not resolve the question; slides 17 and 18 answer it. Listen for "the water is dirty" and "warm water holds more of everything" (' + mis(4) + ') '
 'The driving question as the page writes it: ' + DQPAGE + ' The slide splits it into three sentences.',
 [dict(show='s03-l0',stage='s03-sim:calm',focus='s03-sim',note='A Central Texas stock pond on a still August morning. The sun is low; the fish swim below the surface.'),
  dict(hide='s03-l0',show='s03-l1',stage='s03-sim:gulp',note='The fish rise and crowd the surface. They gulp at the air. Ask: is this normal?'),
  dict(hide=['s03-sim','s03-band'],show='s03-pr',timer=60,note='Prediction with the starter: the pond is full. What could the fish be missing? Sixty seconds of writing. Collect two answers; do not correct.'),
  dict(hide='s03-pr',show='s03-tp',note='Texas Parks and Wildlife: the most common cause of fish kills in Texas is low dissolved oxygen. Before a kill, fish are often seen gulping at the surface early in the morning.'),
  dict(hide='s03-tp',show='s03-dq',note='Read the driving question. Students copy it at the top of the notebook page. Do not answer it yet: slides 17 and 18 do, and the exit ticket (slide 24) argues it.')]))
# ---------- 4 predict now (the anticipation guide ag1, ag2 and ag5 as A, B or C)
def pq(p, n, q, opts, lab, col=True):
    o = ''.join(f'<li class="opt"><b>{l}</b><span>{t}</span></li>' for l, t in zip('ABC', opts))
    return f'      <div class="card check" id="{p}" data-label="{lab}" data-mode="pick"><p class="tag">Question {n}</p><p class="q">{q}</p><ol class="opts{" col1" if col else ""}" data-lay="{"col" if col else "row"}">{o}</ol></div>'
Q1 = 'Salt sits at the bottom of a saturated salt solution. What happens at the solid?'
Q2 = 'Does every solid dissolve better in hot water?'
Q3 = 'Fresh water holds 14.62 mg/L of oxygen at 0 °C. About how much at 30 °C?'
QO1 = ['Nothing. Dissolving has stopped.', 'Particles leave and join it at equal rates.', 'It slowly dissolves away.']
QO2 = ['Yes, every solid does.', 'No solid does.', 'Most do, but not all.']
QO3 = ['About half', 'About the same', 'About twice']
S.append(slide('s04','t-routine pn','Predict now','Predict','Reading §8.3 Before you read',f'''    <div class="scale lbl"><span>A = 1 finger</span><span>B = 2 fingers</span><span>C = 3 fingers</span></div>
    <div class="pnq">
      <div class="stack top">
{pq('s04-q1',1,Q1,QO1,'question 1')}
{pq('s04-q2',2,Q2,QO2,'question 2')}
{pq('s04-q3',3,Q3,QO3,'question 3',False)}
      </div>
    </div>''',
 'No answers on this slide. Students keep their letters; slide 24 returns all three answers. The questions are the page\'s anticipation guide statements ag1, ag2 and ag5 as A, B or C; the options are the deck\'s own (the guide has statements only). '
 'ag3 ("A supersaturated solution is a saturated solution with extra solid at the bottom.") is slide 12; ag4 ("Cooling a hot saturated solution of potassium nitrate can make crystals form.") is slide 15.',
 [dict(show='s04-q1',note='Hands up: one finger A, two B, three C. Count and write the counts on the board. Do not react. A mouse click on an option only highlights it; there is no grading on this slide. Listen for "dissolving has stopped" (misconception 1).'),
  dict(hide='s04-q1',show='s04-q2',note='Count hands. Listen for "yes, every solid does" (misconception 2).'),
  dict(hide='s04-q2',show='s04-q3',note='Count hands. Listen for "about twice" (misconception 4). Keep the three counts for slide 24.')]))
# ---------- 5 targets and words
W = [('ic-sol','solubility','solubilidad','the most solute that dissolves at one temperature'),
     ('ic-sat','saturated solution','solución saturada','holds as much solute as it can'),
     ('ic-unsat','unsaturated solution','solución insaturada','holds less than it can; more can dissolve'),
     ('ic-super','supersaturated solution','solución sobresaturada','holds more than its solubility, with no solid'),
     ('ic-cryst','crystallization','cristalización','solid crystals forming from a solution'),
     ('ic-curve','solubility curve','curva de solubilidad','a graph of solubility against temperature'),
     ('ic-do','dissolved oxygen','oxígeno disuelto','oxygen gas dissolved in water, in milligrams per liter (mg/L)')]
WIC = {'ic-sol':'a beaker with solute spread through it and a heap of solid at the bottom','ic-sat':'a beaker with solute and a heap of solid, and two arrows, one up and one down','ic-unsat':'a beaker with a few dissolved particles',
       'ic-super':'a beaker crowded with dissolved particles and no solid','ic-cryst':'crystals stacked as squares','ic-curve':'two axes and a rising curve','ic-do':'a beaker of water with three oxygen molecules'}
wcs = [f'        <div class="wcard" id="s05-w{k+1}">{use(i,"Icon: "+WIC[i],vb="0 0 160 120")}<p class="t">{t}</p><p class="es">{es}</p><p class="m">{m}</p></div>' for k,(i,t,es,m) in enumerate(W)]
IC1 = [('8.3.1','describe a saturated solution as a balance.'),('8.3.1','tell the three kinds apart with one crystal.'),('8.3.2','read a solubility curve, and place a solution on it.')]
IC2 = [('8.3.2','find the mass that crystallizes on cooling.'),('8.3.3','explain how a hand warmer works.'),('8.3.4','explain why warm, still ponds stress fish.')]
ican = lambda i, tag, lab, L: f'''      <div class="card" id="{i}" data-label="{lab}"><p class="tag">{tag}</p><ul class="ican">
''' + '\n'.join(f'        <li><b>{a}</b><span>{b}</span></li>' for a, b in L) + '</ul></div>'
WG = [(0, 2), (2, 4), (4, 6), (6, 7)]
LEG = ('<span class="lg">Amounts</span><span><i class="i-m">g</i>mass (g)</span><span><i class="i-t">°C</i>temperature (°C)</span><span><i class="i-e">mg/L</i>concentration: dissolved oxygen (mg/L)</span>'
       '<span class="lg">Parts</span><span class="lsw f8-solv">solvent</span><span class="lsw f8-solu">solute</span>'
       '<span class="lg">Curves</span><span><svg class="sw" viewBox="0 0 92 46" aria-hidden="true"><path d="M4 36C30 34 60 24 88 6" fill="none" class="k-kno3" stroke-width="6" stroke-linecap="round"/><path d="M4 26h84" class="k-nacl" stroke-width="6" stroke-linecap="round"/></svg>each salt has its own color and its name</span>')
S.append(slide('s05','t-words','Targets and words','Targets','Reading §8.3 Vocabulary',f'''    <div class="stack">
{ican('s05-ican','I can: period 1','targets, period 1',IC1)}
{ican('s05-ican2','I can: period 2','targets, period 2',IC2)}
''' + '\n'.join(f'''      <div class="words w{b-a}" id="s05-w{'abcd'[q]}" data-label="{'words ' + str(a+1) + ' and ' + str(b) if b - a > 1 else 'word ' + str(b)}">
{chr(10).join(wcs[a:b])}
      </div>''' for q, (a, b) in enumerate(WG)) + f'''
    </div>
    <div class="legend" id="s05-leg" data-label="color code">{LEG}</div>''',
 'The color code: Unit 8\'s, as Lesson 8.1 set it, with three amounts. A mass in grams is brown (--warm), a temperature in °C is orange (--temp), a dissolved-oxygen concentration in mg/L is violet (--e). A chip that holds both a mass and a temperature colors each part. '
 'The two browns are never the only sign: a mass always carries "g", a temperature "°C". The solvent is a pale blue fill and the solute a pale sand fill, always with the word. Each salt\'s curve has its own color, and its formula is always written at the curve. '
 'The seven words are the glossary\'s, each meaning cut to 14 words or fewer, with the Spanish cognates. Others said where they come up: seed crystal (cristal semilla), photosynthesis (fotosíntesis), respiration (respiración), hydrate (hidrato).',
 [dict(show='s05-ican',note='Read the three targets of period 1. Students copy 8.3.1 and 8.3.2. They rate themselves on slide 25.'),
  dict(hide='s05-ican',show='s05-ican2',note='Read the targets of period 2: 8.3.2 again, 8.3.3 and 8.3.4.'),
  dict(hide='s05-ican2',show='s05-wa',note='Choral reading: English term, then the Spanish cognate. Solubility: the most solute that dissolves at one temperature. Saturated solution: holds as much solute as it can.'),
  dict(hide='s05-wa',show='s05-wb',note='Unsaturated solution: holds less than it can; more can dissolve. Supersaturated solution: holds more than its solubility, with no solid.'),
  dict(hide='s05-wb',show='s05-wc',note='Crystallization: solid crystals forming from a solution. Solubility curve: a graph of solubility against temperature.'),
  dict(hide='s05-wc',show='s05-wd',note='Dissolved oxygen: oxygen gas dissolved in water, in milligrams per liter. Read "mg/L" as "milligrams per liter".'),
  dict(show='s05-leg',note='Color code: grams brown, degrees Celsius orange, milligrams per liter violet, each with its unit. Solvent and solute are pale fills with their words. Each salt has its own color and its name.')]))
# ---------- 6 spoonful after spoonful (wide; the beaker over b11; the rule cards and the card cover it; the check alone)
S.append(slide('s06','t-concept wide','Spoonful after spoonful','Saturation','Reading §8.3.1',f'''    {sim('s06-sim','sat','A model: a beaker of water on a table, a spoon over it and a bowl of sugar beside it. Four dissolved particles spread through the water; then twelve; then a heap of solid stays at the bottom. Then a circle zooms on the solid\'s surface: two particles leave the solid and two others join it, with counters for each.')}
{band('s06-row','b11',caps('s06',[('Stir one spoonful of sugar into water. It dissolves.','one spoonful'),('More spoonfuls dissolve too.','more'),('Keep adding. Will every spoonful dissolve?','predict'),
  ('Some sugar stays at the bottom, however long you stir.','the limit'),('Look closely at the solid\'s surface.','close up'),('At the limit, has dissolving stopped?','predict'),('Two particles leave the solid. Two others join it.','watch the surface')]),'s06-sim')}
{cover('s06-cv',rulecard('s06-rule',['Solubility is the most solute that dissolves in water at one temperature.','At 20 °C, 100 g of water holds 35.9 g of salt, or 203.9 g of sugar.']),'rule')}
{cover('s06-cv2',card('s06-c1','Like the bus','Like the bus: the particles keep changing. The number stays the same.','like the bus'),'card')}
{cover('s06-cv3',rulecard('s06-rule2',['At saturation, particles leave and join the solid at the same rate.','Joining it is crystallization.']),'rule')}
{cover('s06-cq',check('s06','A crystal sits, sealed, in its own solution at one temperature. After a week, its mass is unchanged. Why?',
  ['Unsaturated: it will dissolve.','Saturated: particles leave and join at equal rates.','Supersaturated: it will grow.'],True,
  'B. The steady mass shows a balance. Dissolving did not stop.','B',
  ['In an unsaturated solution the crystal shrinks. Its mass held steady.','Right. The steady mass shows a balance. Dissolving did not stop.','In a supersaturated solution a crystal grows quickly. This one did not change.']),'check','pcover pchk')}''',
 'The reading\'s §8.3.1, "A solution with a limit" (a neutral title here, so that the prediction stays open; plan call 5): "Stir sugar into water a spoonful at a time. At first each spoonful dissolves. Keep adding, and you reach a limit. No matter how long you stir, some sugar stays undissolved. The greatest mass of solute that dissolves in a given mass of solvent, at a given temperature, is its solubility. This is with the solution in balance with undissolved solute." '
 '"At the limit, dissolving does not stop. Particles keep leaving the solid and entering the solution. Dissolved particles keep returning to the solid. That is crystallization. In a saturated solution the two happen at the same rate. So the amount dissolved stays the same." The callout: "The amounts stay the same, but neither process stops." '
 'The picture is a model: real solutions hold far more particles. Predict now question 1 is answered here. ' + mis(1) + ' The check is u83-s2; the bank\'s fourth option, said: "too large to dissolve any further": size changes how fast a solid dissolves, not how much (Lesson 8.4).',
 [dict(show=['s06-sim','s06-row','s06-p0'],stage='s06-sim:one',focus='s06-sim',note='Stir one spoonful of sugar into water. It dissolves: four particles stand for it, spread through the water.'),
  dict(show='s06-p1',stage='s06-sim:more',note='More spoonfuls dissolve too: twelve particles now, still spread evenly.'),
  dict(show='s06-p2',note='Prediction: keep adding. Will every spoonful dissolve? Hands up for yes, then no. Count; do not judge.'),
  dict(show='s06-p3',stage='s06-sim:limit',note='Some sugar stays at the bottom, however long you stir. The prediction\'s answer: no. The water has reached a limit.'),
  dict(hide=['s06-sim','s06-row'],show=['s06-cv','s06-rule'],note='Students copy the rule card: solubility is the most solute that dissolves in water at one temperature. At 20 °C, 100 g of water holds 35.9 g of salt, or 203.9 g of sugar.'),
  dict(hide='s06-cv',show=['s06-sim','s06-row','s06-p4'],stage='s06-sim:close/still',focus='s06-sim',note='Look closely at the solid\'s surface: the circle zooms in. Both counters read 0.'),
  dict(show='s06-p5',note='Prediction: at the limit, has dissolving stopped? Hands up for yes, then no. Listen for "nothing happens" (misconception 1).'),
  dict(show='s06-p6',stage='s06-sim:close',note='Two particles leave the solid. Two others join it, at the same time. The counters read 2 and 2; dissolved: still 12. The prediction\'s answer: no, it has not stopped.'),
  dict(hide=['s06-sim','s06-row'],show=['s06-cv2','s06-c1'],note='Back to the bus on slide 2: the riders keep changing, and the number stays the same. The particles do the same.'),
  dict(hide='s06-cv2',show=['s06-cv3','s06-rule2'],note='Students copy the rule card: at saturation, particles leave and join the solid at the same rate. Joining it is crystallization.'),
  dict(hide='s06-cv3',show=['s06-cq','s06-check'],note='Hands up for A, B or C. The check stands alone. Say it: the jar is sealed, and the temperature is steady.'),
  dict(show='s06-ans',hide='s06-q',cls={'s06-b':'right','s06-check':'done'},note='The question steps back for the answer line. ' + ans_note('B','the solution is saturated: the steady mass shows a balance, not that dissolving stopped.',[('A','unsaturated','in an unsaturated solution the crystal shrinks; its mass held steady for a week.'),('C','supersaturated','a crystal in a supersaturated solution grows quickly; this one did not change.')]))]))
# ---------- 7 one crystal tells them apart (wide; the rule card first; the beakers over b10; the check alone; the table; the card)
SDT = [('to solution A','dissolves','unsaturated'),('to solution B','no more dissolves overall','saturated'),('to solution C','grows; the extra crystallizes','supersaturated')]
sdr = '\n'.join(f'          <tr><td>{a}</td><td>{b}</td><td>{c}</td></tr>' for a, b, c in SDT)
S.append(slide('s07','t-concept wide','One crystal tells them apart','Saturation','Reading §8.3.1',f'''{cover('s07-cv',rulecard('s07-rule',['Holds less than it can: unsaturated.','Holds as much as it can: saturated.','Holds more than its solubility: supersaturated.']),'rule')}
    {sim('s07-sim','seed','Three clear beakers, A, B and C, of one salt at one temperature, each with one small crystal on its bottom. In A the crystal shrinks away. In B it stays, with two small arrows, leave and join. In C it grows and more crystals spread over the bottom.')}
{band('s07-row','b10',caps('s07',[('Drop one small crystal, a seed crystal, into each solution.','the seed crystals'),('What will each crystal do?','predict')]))}
{cover('s07-cq',check('s07','One crystal went into each. A: it dissolved. B: no more dissolved overall. C: it grew, and crystals spread. What are A, B and C?',
  ['saturated, unsaturated, supersaturated','unsaturated, supersaturated, saturated','unsaturated, saturated, supersaturated'],True,
  'C. Dissolving shows room for more. Growing shows more than the solubility.','C',
  ['A crystal that dissolves shows there was room for more. A was unsaturated.','Crystals spreading through C show it held more than its solubility.','Right. Dissolving shows room for more. Growing shows more than the solubility.']),'check','pcover pchk')}
    <div class="pcover" id="s07-cv3" data-label="the table"><table class="tbl fill sd" id="s07-tbl">
        <thead><tr><th>Add one crystal</th><th>What it does</th><th>The solution was</th></tr></thead>
        <tbody>
{sdr}
        </tbody></table></div>
{cover('s07-cv4',card('s07-c1','Not in balance','A supersaturated solution is not in balance. Once crystals start, the extra crystallizes.','not in balance'),'card')}''',
 'The reading\'s §8.3.1, "Unsaturated, saturated, supersaturated": "An unsaturated solution holds less solute than it could dissolve at its temperature. A saturated solution holds as much as it can. A supersaturated solution holds more than its solubility. It is not in balance. The extra solute stays dissolved only until crystals start." '
 '"One added crystal tells the three apart. In an unsaturated solution, it dissolves. In a saturated solution, no more dissolves overall. Particles leave and join the crystal at equal rates. In a supersaturated solution, the crystal grows." '
 '"No more dissolves overall": particles still leave and join, at equal rates (slide 6). CK-12 16.3 and 16.5; OpenStax calls supersaturated solutions "nonequilibrium states". The beakers carry no names on purpose: the check asks for them. '
 'The check is u83-r2; the dropped option, said: "supersaturated, saturated, unsaturated" (both ends reversed).',
 [dict(show=['s07-cv','s07-rule'],note='The rule first, a definition. Students copy the three kinds: holds less than it can, unsaturated; as much as it can, saturated; more than its solubility, supersaturated.'),
  dict(hide='s07-cv',show=['s07-sim','s07-row','s07-p0'],stage='s07-sim:drop',focus='s07-sim',note='Three clear solutions of one salt at one temperature. Drop one small crystal, a seed crystal, into each. Say the term once: seed crystal.'),
  dict(show='s07-p1',note='Prediction: what will each crystal do? Students write one word for each beaker. Collect two answers; do not judge.'),
  dict(stage='s07-sim:A',note='Beaker A: the crystal shrinks away. It dissolves. Ask: was there room for more solute?'),
  dict(stage='s07-sim:B',note='Beaker B: the crystal stays. Particles leave and join it at equal rates, so no more dissolves overall.'),
  dict(stage='s07-sim:C',note='Beaker C: the crystal grows, and more crystals spread over the bottom. The extra solute crystallizes.'),
  dict(hide=['s07-sim','s07-row'],show=['s07-cq','s07-check'],note='Hands up for A, B or C. The check stands alone.'),
  dict(show='s07-ans',hide='s07-q',cls={'s07-c':'right','s07-check':'done'},note='The question steps back for the answer line. ' + ans_note('C','unsaturated, saturated, supersaturated. Dissolving shows room for more; growing shows more than the solubility.',[('A','saturated, unsaturated, supersaturated','a crystal that dissolves shows there was room for more: A was unsaturated.'),('B','unsaturated, supersaturated, saturated','crystals spreading through C show it held more than its solubility.')])),
  dict(hide='s07-cq',show='s07-cv3',note='The reading\'s table, one row a solution: what the added crystal does, and what the solution was. Students copy it.'),
  dict(hide='s07-cv3',show=['s07-cv4','s07-c1'],note='A supersaturated solution is not in balance. Once crystals start, the extra crystallizes until what stays dissolved falls to the solubility.')]))
# ---------- 8 solubility curves (wide; the rule card first; the graph over b10; the card; the check beside the flat/q stage)
S.append(slide('s08','t-concept wide','Solubility curves','Curves','Reading §8.3.2',f'''{cover('s08-cv',rulecard('s08-rule',['A solubility curve shows the solubility at each temperature.','It is in grams per 100 g of water.']),'rule')}
    {sim('s08-sim','curves','A graph: temperature from 0 to 100 degrees Celsius across, solubility in grams per 100 grams of water up the side, from 0 to 250. Then the potassium nitrate curve draws from left to right, 13.6 grams at 0 degrees to 242.5 grams at 100 degrees. Then the nearly flat sodium chloride curve, 35.6 to 39.0 grams. Then dashed guides up from 20 and 60 degrees with a dot on each curve.')}
{band('s08-row','b10',caps('s08',[('Temperature runs across. Solubility runs up the side.','the axes'),('Warm the water. Will more potassium nitrate dissolve, or less?','predict'),
  ('Potassium nitrate (KNO₃) rises from 13.6 g to 242.5 g.','KNO₃'),('Sodium chloride (NaCl) barely changes: 35.6 g to 39.0 g.','NaCl')]))}
{cover('s08-cv2',card('s08-c1','Most salts','Most salts here dissolve more as water warms. Some far more, some barely.','most salts'),'card')}
    <div class="sidecol col acc" id="s08-side">
{check('s08','Which dissolves more in 100 g of water at 20 °C: KNO₃ or NaCl? Which at 60 °C?',['NaCl at 20 °C; KNO₃ at 60 °C','KNO₃ at both temperatures','NaCl at both temperatures'],True,
  'A. The curves cross. 20 °C: NaCl 35.9 g, KNO₃ 31.9 g. 60 °C: KNO₃ 109.2 g.','A',
  ['Right. The curves cross. 20 °C: NaCl 35.9 g, KNO₃ 31.9 g. 60 °C: KNO₃ 109.2 g.','At 20 °C, NaCl\'s 35.9 g is more than KNO₃\'s 31.9 g.','At 60 °C, KNO₃ dissolves 109.2 g, far more than NaCl\'s 37.0 g.'])}
    </div>''',
 'The reading\'s §8.3.2, "Solubility curves": "A solubility curve plots a substance\'s solubility against temperature. The curves here give grams of solute per 100 g of water. Most of the salts shown dissolve more as the water warms. Some dissolve far more. Potassium nitrate rises from 13.6 g at 0 °C to 242.5 g at 100 °C. Sodium chloride barely changes, from 35.6 to 39.0 g. How much temperature matters is hard to predict" (CK-12: hard to predict). '
 'The data are the CRC\'s, converted from mass percent; each curve is drawn as straight lines between the table points. The two curves cross near 23 °C (22.96 °C by straight lines). The check is u83-s4; its graph stays on screen, with dashed guides at 20 °C and 60 °C, since 4 g is only 9 px on this axis. '
 'The dropped option, said: "KNO₃ at 20 °C; NaCl at 60 °C" reverses both. ' + SAFE,
 [dict(show=['s08-cv','s08-rule'],note='The rule first, a definition. Students copy it: a solubility curve shows a solute\'s solubility at each temperature, in grams per 100 g of water.'),
  dict(hide='s08-cv',show=['s08-sim','s08-row','s08-p0'],stage='s08-sim:rise/still',focus='s08-sim',note='The axes: temperature runs across, from 0 °C to 100 °C. Solubility runs up the side, 0 g to 250 g per 100 g of water.'),
  dict(show='s08-p1',note='Prediction: warm the water. Will more potassium nitrate dissolve, or less? Hands up for more, then less.'),
  dict(show='s08-p2',stage='s08-sim:rise',note='The potassium nitrate curve draws from left to right: 13.6 g at 0 °C to 242.5 g at 100 °C. Far more dissolves when warm.'),
  dict(show='s08-p3',stage='s08-sim:flat',note='Sodium chloride is nearly flat: 35.6 g at 0 °C, 39.0 g at 100 °C. Point to where the two curves cross, near 23 °C.'),
  dict(hide=['s08-sim','s08-row'],show=['s08-cv2','s08-c1'],note='Most salts here dissolve more as water warms: some far more, some barely. How much is hard to predict: read each curve.'),
  dict(hide='s08-cv2',show=['s08-sim','s08-side','s08-check'],stage='s08-sim:flat/q',focus='s08-sim',note='Hands up for A, B or C. The graph stays beside the check, with guides up from 20 °C and 60 °C and a dot on each curve.'),
  dict(show='s08-ans',hide='s08-q',cls={'s08-a':'right','s08-check':'done'},note='The question steps back for the answer line. ' + ans_note('A','NaCl at 20 °C; KNO₃ at 60 °C. The curves cross: at 20 °C NaCl reads 35.9 g and KNO₃ 31.9 g; at 60 °C KNO₃ reads 109.2 g, NaCl only 37.0 g.',[('B','KNO₃ at both','at 20 °C, NaCl\'s 35.9 g is more than KNO₃\'s 31.9 g.'),('C','NaCl at both','at 60 °C, KNO₃ dissolves 109.2 g, far more than NaCl\'s 37.0 g.')]))]))
# ---------- 9 two more curves (wide; the graph over b21; the rule card; the card; the check alone)
S.append(slide('s09','t-concept wide','Two more curves','Curves','Reading §8.3.2',f'''    {sim('s09-sim','curves','A graph from 0 to 60 grams per 100 grams of water: sodium sulfate rises steeply to about 50 grams at 32.4 degrees Celsius, then falls slowly to 42.7 grams at 100 degrees; cerium(III) sulfate falls from 21.0 grams at 0 degrees to 3.6 grams at 65 degrees, where its data stop.')}
{band('s09-row','b21',caps('s09',[('Does every solid dissolve more in warmer water?','predict'),('Sodium sulfate rises to about 50 g at 32.4 °C, then falls.','sodium sulfate'),('Cerium(III) sulfate falls from 21.0 g to 3.6 g.','cerium(III) sulfate')]),'s09-sim')}
{cover('s09-cv',rulecard('s09-rule',['Not every solid dissolves more when warm.','Check each solid\'s curve.']),'rule')}
{cover('s09-cv2',card('s09-c1','Sugar','Sugar dissolves far more: 179.2 g at 0 °C, 487.2 g at 100 °C. Its curve needs its own scale.','sugar'),'card')}
{cover('s09-cq',check('s09','Which salt dissolves less as the water warms, over its whole data range?',['Sodium chloride','Sodium sulfate','Cerium(III) sulfate'],True,
  'C. It falls from 21.0 g at 0 °C to 3.6 g at 65 °C.','C',
  ['Sodium chloride rises slightly, from 35.6 g to 39.0 g.','Sodium sulfate rises steeply to 32.4 °C, then falls. It does not fall over the whole range.','Right. It falls from 21.0 g at 0 °C to 3.6 g at 65 °C.']),'check','pcover pchk')}''',
 'The reading\'s §8.3.2, "Not every solid dissolves more when warm" (a neutral title here: the reading\'s answers Predict now question 2; plan call 5): "Sodium sulfate rises steeply to about 50 g at 32.4 °C. Then it falls slowly, to 42.7 g at 100 °C. Cerium(III) sulfate falls from 21.0 g at 0 °C to 3.6 g at 65 °C. Its data were measured in 1904, for one of its hydrates, from 0 to 65 °C. A hydrate is a solid with water in its crystals." '
 '"A sharp jump or a peak marks a change in the solid." Sodium acetate climbs from 82.1 g at 50 °C to 139.8 g at 60 °C; the line between is not a reading. '
 '<b>Honors, notes only, never assessed: "The sodium sulfate peak".</b> Below 32.4 °C the solid in balance is the decahydrate, Na₂SO₄·10H₂O, Glauber\'s salt: 5.0 g at 0 °C to 40.0 g at 30 °C. Above 32.4 °C the solid is anhydrous Na₂SO₄: 49.4 g at 35 °C to 42.7 g at 100 °C. The two curves meet at the peak, about 50 g (USGS, 32.38 °C "if the salts involved are pure"). The curve is really two curves, one for each solid. '
 'Predict now question 2 is answered here. ' + mis(2) + ' The check is u83-s3; the dropped option, said: potassium dichromate (data only, never drawn) rises steeply, from 4.5 g to 95.7 g.',
 [dict(show=['s09-sim','s09-row','s09-p0'],stage='s09-sim:odd/still',focus='s09-sim',note='New axes: 0 g to 60 g. Prediction: does every solid dissolve more in warmer water? Hands up for yes, then no.'),
  dict(show=['s09-p1','s09-p2'],stage='s09-sim:odd',note='Sodium sulfate rises to about 50 g at 32.4 °C, then falls slowly to 42.7 g. Cerium(III) sulfate falls from 21.0 g at 0 °C to 3.6 g at 65 °C, where its 1904 data stop. The prediction\'s answer: no.'),
  dict(hide=['s09-sim','s09-row'],show=['s09-cv','s09-rule'],note='Students copy the rule card: not every solid dissolves more when warm. Check each solid\'s curve.'),
  dict(hide='s09-cv',show=['s09-cv2','s09-c1'],note='Sugar dissolves far more: 179.2 g at 0 °C, 487.2 g at 100 °C. Its curve would need its own scale, so it is not on these axes.'),
  dict(hide='s09-cv2',show=['s09-cq','s09-check'],note='Hands up for A, B or C. The check stands alone.'),
  dict(show='s09-ans',hide='s09-q',cls={'s09-c':'right','s09-check':'done'},note='The question steps back for the answer line. ' + ans_note('C','cerium(III) sulfate falls from 21.0 g at 0 °C to 3.6 g at 65 °C (data of 1904).',[('A','sodium chloride','it rises slightly, from 35.6 g to 39.0 g.'),('B','sodium sulfate','it rises steeply up to 32.4 °C, then falls; it does not fall over the whole range.')]))]))
# ---------- 10 reading a curve (wide; the rule card first; the graph over b10; the card; the we do; the check beside read/q)
S.append(slide('s10','t-concept wide','Reading a curve','Curves','Reading §8.3.2',f'''{cover('s10-cv',rulecard('s10-rule',['Find the temperature. Go up to the curve. Then go across.','For a temperature, go across from the mass. Then go down.']),'rule')}
    {sim('s10-sim','curves','A graph from 0 to 80 grams per 100 grams of water with three curves: potassium chloride highlighted, sodium chloride and ammonium chloride. A dashed guide goes up from 40 degrees Celsius to the potassium chloride curve and across to the axis: 40.0 grams. Then a guide goes across from 40 grams to the ammonium chloride curve and down: about 26 degrees.')}
{band('s10-row','b10',caps('s10',[('KCl at 40 °C: up to the curve, across: 40.0 g.','I do'),('At what temperature does 100 g of water hold just 40 g of NH₄Cl?','we do'),
  ('Across from 40 g to the NH₄Cl curve, then down: about 26 °C.','across and down')]))}
{cover('s10-cv2',card('s10-c1','Accepted','A reading within ±2 g per 100 g of water is accepted.','accepted'),'card')}
    <div class="sidecol col acc" id="s10-side">
{check('s10','From the curves, about how much KCl dissolves in 100 g of water at 80 °C?',['about 38 g','about 51 g','about 65 g'],True,
  'B. The KCl curve reads 51.2 g at 80 °C.','B',
  ['That is sodium chloride at 80 °C. Follow the KCl curve.','Right. The KCl curve reads 51.2 g at 80 °C.','That is ammonium chloride at 80 °C. Follow the KCl curve.'])}
    </div>''',
 'The reading\'s §8.3.2, "Reading a curve": "To read a solubility, find the temperature on the horizontal axis. Go up to the curve. Then go across to the vertical axis. To find the temperature for a mass, go the other way. Go across from the mass to the curve, then down. A reading within ±2 g per 100 g of water is accepted." '
 'I do is the page\'s we1: KCl at 40 °C, 40.0 g per 100 g of water; its check, between 34.0 g at 20 °C and 45.8 g at 60 °C. That 40 °C gives 40.0 g is chance: a reading is not its temperature. '
 'We do is the page\'s we3: about 26 °C (37.5 g at 20 °C, 41.6 g at 30 °C), accepted within ±4 °C. "Where a curve is steep, 2 g is less than 1 °C. So when the answer is a temperature, this chapter gives its tolerance in °C." '
 'The check is u83-r4; its graph stays on screen. The plan sets its options in one row; in the side column they stand one under another. The dropped option, said: about 46 g is KCl at 60 °C.',
 [dict(show=['s10-cv','s10-rule'],note='The rule first, a method. Students copy both ways: up from the temperature, then across; across from the mass, then down.'),
  dict(hide='s10-cv',show=['s10-sim','s10-row','s10-p0'],stage='s10-sim:read',focus='s10-sim',note='I do: KCl at 40 °C. Think aloud: find 40 °C, go up to the KCl curve, then across: 40.0 g. Check: between 34.0 g at 20 °C and 45.8 g at 60 °C.'),
  dict(hide=['s10-sim','s10-row'],show=['s10-cv2','s10-c1'],note='A reading within ±2 g per 100 g of water is accepted. Readings by eye differ a little; the tolerance allows for it.'),
  dict(hide='s10-cv2',show=['s10-sim','s10-row','s10-p1'],stage='s10-sim:read',focus='s10-sim',note='We do: at what temperature does 100 g of water hold just 40 g of NH₄Cl? Students say each step before the press: find 40 g, go across to the NH₄Cl curve, then down.'),
  dict(show='s10-p2',stage='s10-sim:readT',note='Across from 40 g to the NH₄Cl curve, then down: about 26 °C. Accept 22 °C to 30 °C (±4 °C).'),
  dict(hide='s10-row',show=['s10-side','s10-check'],stage='s10-sim:read/q',note='Hands up for A, B or C. The graph stays beside the check, with the three curves and no guide.'),
  dict(show='s10-ans',hide='s10-q',cls={'s10-b':'right','s10-check':'done'},note='The question steps back for the answer line. ' + ans_note('B','the KCl curve reads 51.2 g at 80 °C, about 51 g.',[('A','about 38 g','that is sodium chloride at 80 °C; follow the KCl curve.'),('C','about 65 g','that is ammonium chloride at 80 °C; follow the KCl curve.')]))]))
# ---------- 11 a point on the graph (wide; the rule card first; the graph over b20; the card; the check beside the below stage)
S.append(slide('s11','t-concept wide','A point on the graph','Curves','Reading §8.3.2',f'''{cover('s11-cv',rulecard('s11-rule',['Plot the solute added per 100 g of water.','Below the curve, the solution is unsaturated.']),'rule')}
    {sim('s11-sim','curves','A graph from 0 to 250 grams per 100 grams of water with the potassium nitrate and sodium nitrate curves. A point at 40 degrees Celsius and 50 grams sits below the potassium nitrate curve, which reads 62.9 grams there; a bracket between them: 12.9 grams more could dissolve.')}
{band('s11-row','b20',caps('s11',[('50 g of KNO₃ in 100 g of water at 40 °C.','I do'),('The curve reads 62.9 g. About 12.9 g more could dissolve.','below the curve')]))}
{cover('s11-cv2',card('s11-c1','Near the curve','Within ±2 g of the curve, treat it as saturated. Test with a crystal.','near the curve'),'card')}
    <div class="sidecol col acc" id="s11-side">
{check('s11','A clear solution holds 110 g of NaNO₃ in 100 g of water at 60 °C. Read the curve. What is the solution?',['Below the curve: unsaturated','On the curve: saturated','Above the curve: supersaturated'],True,
  'A. The curve reads 123.7 g at 60 °C. About 14 g more could dissolve.','A',
  ['Right. The curve reads 123.7 g at 60 °C. About 14 g more could dissolve.','110 g is about 14 g below the curve. That is outside ±2 g.','The curve reads 123.7 g, more than 110 g. The point is below.'])}
    </div>''',
 'The reading\'s §8.3.2, "A point on the graph": "Plot the solute added per 100 g of water against the temperature. Below the curve, all of it dissolves. The solution is unsaturated. Within ±2 g of the curve, a graph cannot tell saturated from nearly saturated. Treat the point as at the curve, and use a crystal to decide." '
 'I do is the page\'s we4: 50 g of KNO₃ in 100 g of water at 40 °C; the curve reads 62.9 g, so the point is below it: unsaturated, and about 12.9 g more could dissolve. The water is already 100 g, so no scaling. '
 'The check is u83-r5; the sodium nitrate curve is the one to read, and the graph stays on screen. The dropped option, said: "above the curve, with solid at the bottom".',
 [dict(show=['s11-cv','s11-rule'],note='The rule first, a method. Students copy it: plot the solute added per 100 g of water. Below the curve, the solution is unsaturated.'),
  dict(hide='s11-cv',show=['s11-sim','s11-row','s11-p0','s11-p1'],stage='s11-sim:below',focus='s11-sim',note='I do: 50 g of KNO₃ in 100 g of water at 40 °C. Plot the point: it sits below the curve, which reads 62.9 g. Unsaturated: about 12.9 g more could dissolve.'),
  dict(hide=['s11-sim','s11-row'],show=['s11-cv2','s11-c1'],note='Within ±2 g of the curve, a graph cannot tell saturated from nearly saturated. Treat it as saturated, and test with a crystal (slide 7).'),
  dict(hide='s11-cv2',show=['s11-sim','s11-side','s11-check'],stage='s11-sim:below',focus='s11-sim',note='Hands up for A, B or C. The graph stays beside the check: read the sodium nitrate curve at 60 °C.'),
  dict(show='s11-ans',hide='s11-q',cls={'s11-a':'right','s11-check':'done'},note='The question steps back for the answer line. ' + ans_note('A','below the curve: unsaturated. The curve reads 123.7 g at 60 °C, so about 14 g more could dissolve.',[('B','on the curve','110 g is about 14 g below the curve\'s 123.7 g, well outside the ±2 g.'),('C','above the curve','the curve reads 123.7 g, more than 110 g, so the point is below it.')]))]))
# ---------- 12 scaling to 100 g of water (wide; the graph over b20; the rule cards; the check alone)
S.append(slide('s12','t-concept wide','Scaling to 100 g of water','Curves','Reading §8.3.1, §8.3.2',f'''    {sim('s12-sim','curves','A graph from 0 to 80 grams per 100 grams of water with the potassium chloride curve alone, and a beaker of water beside it with a spoon of crystals. Then a point at 50 degrees Celsius and 60 grams, above the curve, which reads 42.9 grams there. Then two beaker insets beside the graph: solid at the bottom, the liquid saturated; no solid at all, supersaturated.')}
{band('s12-row','b20',caps('s12',[('30 g of KCl goes into 50 g of water at 50 °C. Where is its point?','predict'),('30 g in 50 g of water is 60 g per 100 g. The curve reads 42.9 g.','scaled'),('Above a curve, two cases are possible.','two cases')]))}
{cover('s12-cv',rulecard('s12-rule',['Curves are per 100 g of water.','Scale first: for 50 g of water, double the grams.']),'rule')}
{cover('s12-cv2',rulecard('s12-rule2',['Above a curve, look for solid.','Solid at the bottom: the liquid is saturated.','No solid: supersaturated.']),'rule')}
{cover('s12-cq',check('s12','Which describes a supersaturated solution?',['It holds all the water can dissolve.','It is saturated, with solid at the bottom.','It holds more than its solubility, with no solid.'],True,
  'C. Not in balance: the extra stays dissolved until crystals start.','C',
  ['That is a saturated solution.','Solid at the bottom, with a saturated solution above it, is not supersaturated.','Right. It is not in balance. The extra stays dissolved only until crystals start.']),'check','pcover pchk')}''',
 'The reading\'s §8.3.2, "A point on the graph", its above-the-curve paragraph (a neutral title here; plan call 5): "Above the curve, more was added than the water can hold at that temperature. There are two possibilities. The extra lies undissolved as solid, and the liquid above it is saturated. Or no solid is left, and the solution is supersaturated. Only the sample can tell which. Look for solid." '
 'And §8.3.1: "So 50 g of water holds half as much as 100 g at the same temperature." And: "To compare a solution with them, scale it to 100 g of water first. Solid lying undissolved at the bottom is not part of the solution." '
 'The page\'s we5: 30 g × 100 g ÷ 50 g = 60 g per 100 g, above the curve\'s 42.9 g. Expect about 8.6 g of solid at the bottom of this 50 g of water (17.1 g per 100 g, halved), with a saturated liquid above it; such a KCl solution with no solid would be unusual, so the two insets stand beside the graph as general cases. '
 'Halving instead of doubling is we5\'s known error. ' + mis(3) + ' The anticipation guide\'s ag3 is answered here. The check is u83-s1; the dropped option, said: "It holds less solute than it could dissolve at this temperature" is an unsaturated solution.',
 [dict(show=['s12-sim','s12-row','s12-p0'],stage='s12-sim:above/still',focus='s12-sim',note='Prediction: 30 g of KCl goes into 50 g of water at 50 °C. Where is its point? Students point: above, on or below the curve.'),
  dict(hide=['s12-sim','s12-row'],show=['s12-cv','s12-rule'],note='Students copy the rule card: curves are per 100 g of water. Scale first: for 50 g of water, double the grams. Listen for "halve it".'),
  dict(hide='s12-cv',show=['s12-sim','s12-row','s12-p1'],stage='s12-sim:above',focus='s12-sim',note='30 g in 50 g of water is 60 g per 100 g of water. At 50 °C the curve reads 42.9 g, so the point is above the curve.'),
  dict(hide=['s12-sim','s12-row'],show=['s12-cv2','s12-rule2'],note='Students copy the rule card: above a curve, look for solid. Solid at the bottom: the liquid is saturated. No solid: supersaturated.'),
  dict(hide='s12-cv2',show=['s12-sim','s12-row','s12-p2'],stage='s12-sim:above/two',focus='s12-sim',note='Above a curve, two cases are possible: solid at the bottom with a saturated liquid above it, or no solid at all, supersaturated. For this KCl, expect about 8.6 g of solid.'),
  dict(hide=['s12-sim','s12-row'],show=['s12-cq','s12-check'],note='Hands up for A, B or C. The check stands alone.'),
  dict(show='s12-ans',hide='s12-q',cls={'s12-c':'right','s12-check':'done'},note='The question steps back for the answer line. ' + ans_note('C','it holds more solute than its solubility, with no solid present. It is not in balance: the extra stays dissolved only until crystals start.',[('A','exactly as much as the water can dissolve','that is a saturated solution.'),('B','saturated with extra solid at the bottom','solid at the bottom with a saturated solution above it is not supersaturated.')]))]))
# ---------- 13 one picture: where a solution sits (t-summary tfill: the graph left, the chain of five rows right, then the write card)
RV = ['Solubility is the most that dissolves at one temperature.','At the limit, particles leave and join at equal rates.','A crystal dissolves, stays or grows.','Read a curve: up from the temperature, then across.','Below: unsaturated. Above: look for solid.']
rvr = '\n'.join(f'          <tr><td><span class="rv" id="s13-r{k+1}" data-label="step {k+1}"><span class="rn">{k+1}</span><span class="rx">{a}</span></span></td></tr>' for k, a in enumerate(RV))
S.append(slide('s13','t-summary tfill','One picture: where a solution sits','Summary','Reading §8.3.1, §8.3.2',f'''    <div class="s13l"><div class="pcol" id="s13-pc">{sim('s13-sim','curves','A graph from 0 to 250 grams per 100 grams of water with the potassium nitrate curve and three points at 40 degrees Celsius: below the curve, unsaturated; on it, saturated; above it with no solid, supersaturated. Then the same three points with no words.')}</div>
    </div>
    <div class="s13r">
      <table class="tbl rvt" id="s13-tbl" data-label="the chain">
        <tbody>
{rvr}
        </tbody>
      </table>
      <div class="card s13wc" id="s13-w" data-label="write 90 s"><p class="tag">Write</p><ol class="frames"><li>In a saturated solution, particles {GAP} and {GAP} the solid at equal rates.</li><li>A point below the curve is {GAP}.</li><li>Above the curve with no solid, the solution is {GAP}.</li></ol>{bank(["leave","join","stop","unsaturated","saturated","supersaturated"])}<div class="timer"></div></div>
    </div>''',
 'One picture closes period 1: where a solution sits against its curve, and what an added crystal would do. The page\'s review table: unsaturated, below the curve, a crystal dissolves; saturated, at the curve (±2 g), no more dissolves overall; supersaturated, above with no solid, a crystal grows and the extra crystallizes; saturated with extra solid, the solute added above the curve but the liquid at the curve. '
 'The thread: every solution has a limit, and temperature moves it. The write step\'s answers: leave, join; unsaturated; supersaturated ("stop" is the misconception\'s word). Period 1 ends here: collect three notebooks.',
 [dict(show=['s13-tbl','s13-r1'],stage='s13-sim:sum',focus='s13-sim',note='Step 1: solubility is the most that dissolves at one temperature (slide 6).'),
  dict(show='s13-r2',note='Step 2: at the limit, particles leave and join at equal rates. Nothing stops (slide 6, and the bus on slide 2).'),
  dict(show='s13-r3',note='Step 3: an added crystal dissolves, stays or grows: unsaturated, saturated, supersaturated (slide 7).'),
  dict(show='s13-r4',note='Step 4: read a curve: up from the temperature, then across (slide 10).'),
  dict(show='s13-r5',note='Step 5: below the curve, unsaturated; above it, look for solid (slides 11 and 12). Point to each of the three points in the picture.'),
  dict(hide='s13-tbl',show='s13-w',timer=90,stage='s13-sim:sum/blank',note='Ninety seconds of writing with the frames and the bank; the chain steps back, and the picture loses its words. Answers: leave, join; unsaturated; supersaturated. End of period 1; collect three notebooks.')]))
# ---------- 14 warm-up (period 2 starts)
S.append(slide('s14','t-turn two','Warm-up','Warm-up','Reading §8.3.1, §8.3.2',f'''    <div class="qrow" id="s14-q" data-label="answer in your notebook, 90 s">
      <div class="card"><p>Answer in your notebook.</p><ol class="frames"><li>No. Particles {GAP} and {GAP} at {GAP} rates.</li><li>It is {GAP}, because {GAP}.</li><li>It {GAP}, because the solution is {GAP}.</li></ol>{bank(["leave","join","equal","supersaturated","unsaturated","dissolves","grows"])}</div>
      <div class="timer"></div>
    </div>
    <table class="tbl fill wu" id="s14-tbl">
      <thead><tr><th>Question</th><th>Answer</th></tr></thead>
      <tbody>
        <tr><td>In a saturated solution, has dissolving stopped?</td><td class="slot"><span data-b="s14-a1" data-label="answer 1">No. Particles leave and join at equal rates.</span></td></tr>
        <tr><td>A crystal dropped into a clear solution grows. What kind of solution is it?</td><td class="slot"><span data-b="s14-a2" data-label="answer 2">Supersaturated. It held more than its solubility.</span></td></tr>
        <tr><td>A point sits below its curve. What does an added crystal do?</td><td class="slot"><span data-b="s14-a3" data-label="answer 3">It dissolves. The solution is unsaturated.</span></td></tr>
      </tbody>
    </table>''',
 'Period 2 starts here. The three questions retrieve period 1: the bank\'s u83-r1 (slide 6), the crystal test (slide 7) and a point below its curve (slide 11). The frames and the bank support the written answers.',
 [dict(note='Students read the three questions while you take attendance.'),
  dict(show='s14-q',timer=90,note='Ninety seconds. Students answer in the notebook with the three frames; the word bank stays up.'),
  dict(show='s14-a1',note='No: particles leave and join the solid at equal rates, so the amount dissolved stays the same. Listen for "it stopped" (misconception 1).'),
  dict(show='s14-a2',note='Supersaturated: it held more than its solubility, and the crystal gave the extra a place to start.'),
  dict(show='s14-a3',note='It dissolves: below the curve, the solution is unsaturated, and there is room for more.')]))
# ---------- 15 cooling a saturated solution (wide; the graph and the beaker over b20; the rule card; the card; the check alone)
S.append(slide('s15','t-concept wide','Cooling a saturated solution','Cooling','Reading §8.3.2',f'''    {sim('s15-sim','curves','A graph from 0 to 250 grams per 100 grams of water with the potassium nitrate curve and a point on it at 60 degrees Celsius, 109.2 grams, and a clear beaker of 100 grams of water beside it. Then the point runs down the curve to 20 degrees, 31.9 grams, crystals form on the beaker\'s bottom, and an arrow shows the drop: 109.2 grams minus 31.9 grams is 77.3 grams that crystallizes.')}
{band('s15-row','b20',caps('s15',[('100 g of water, saturated with KNO₃ at 60 °C: 109.2 g dissolved.','at 60 °C'),('Cool it to 20 °C. What will you see?','predict'),('At 20 °C it holds only 31.9 g. 77.3 g crystallizes.','at 20 °C')]))}
{cover('s15-cv',rulecard('s15-rule',['Crystals on cooling: the solubility before minus after.','For 50 g of water, take half.']),'rule')}
{cover('s15-cv2',card('s15-c1','Which salts','It works for salts whose crystals hold no water: KNO₃, KCl and NH₄Cl.','which salts'),'card')}
{cover('s15-cq',check('s15','50 g of water is saturated with KNO₃ at 50 °C (84.2 g per 100 g). It cools to 20 °C (31.9 g per 100 g). About how much crystallizes?',['about 52 g','about 26 g','about 42 g'],False,
  'B. ' + eqline('84.2 g − 31.9 g = 52.3 g') + ' per 100 g. Half for 50 g: 26.2 g.','B',
  ['That is for 100 g of water. Scale it to 50 g.','Right. 84.2 g − 31.9 g = 52.3 g per 100 g. Half for 50 g: 26.2 g.','That is half the solubility at 50 °C. Subtract first.']),'check','pcover pchk')}''',
 'The reading\'s §8.3.2, "Crystals on cooling" (a neutral title here; plan call 5): "When a saturated solution of a salt such as potassium nitrate cools, its solubility falls. The solute the water can no longer hold can crystallize. For 100 g of water, the mass that crystallizes is the difference between the two solubilities. For another mass of water, scale it. 50 g of water gives half. This assumes crystals do form. A solution cooled with no crystals can stay supersaturated (§8.3.3)." '
 'The page\'s we7: 109.2 g − 31.9 g = 77.3 g crystallizes; its check, 31.9 g stays dissolved, and the solution is still saturated at 20 °C. "The simple difference works for salts whose crystals hold no water. Potassium nitrate, potassium chloride and ammonium chloride are examples." Hydrates (sodium sulfate below 32.4 °C, sodium acetate below about 58 °C, copper(II) sulfate) take water with them, so the difference is wrong for them. '
 'The anticipation guide\'s ag4 is answered here. ' + SAFE + ' The check is u83-s5; the dropped option, said: about 16 g is what stays dissolved in 50 g of water at 20 °C.',
 [dict(show=['s15-sim','s15-row','s15-p0'],stage='s15-sim:cool/still',focus='s15-sim',note='100 g of water, saturated with KNO₃ at 60 °C: the point on the curve, 109.2 g dissolved. The beaker is clear.'),
  dict(show='s15-p1',note='Prediction: cool it to 20 °C. What will you see? Students write one sentence. Collect two answers.'),
  dict(show='s15-p2',stage='s15-sim:cool',note='The point runs down the curve to 20 °C: the water holds only 31.9 g. The rest, 109.2 g − 31.9 g = 77.3 g, crystallizes on the bottom. 31.9 g stays dissolved: still saturated.'),
  dict(hide=['s15-sim','s15-row'],show=['s15-cv','s15-rule'],note='Students copy the rule card: crystals on cooling are the solubility before minus after. For 50 g of water, take half.'),
  dict(hide='s15-cv',show=['s15-cv2','s15-c1'],note='It works for salts whose crystals hold no water: KNO₃, KCl and NH₄Cl. Hydrates take water with them, so the simple difference is wrong for them.'),
  dict(hide='s15-cv2',show=['s15-cq','s15-check'],note='Hands up for A, B or C. The check stands alone.'),
  dict(show='s15-ans',hide='s15-q',cls={'s15-b':'right','s15-check':'done'},note='The question steps back for the answer line. ' + ans_note('B','84.2 g − 31.9 g = 52.3 g per 100 g of water; for 50 g of water, half: 26.2 g.',[('A','about 52 g','that is for 100 g of water; scale it to the 50 g in the problem.'),('C','about 42 g','that is half the solubility at 50 °C; subtract the solubility at 20 °C first.')]))]))
# ---------- 16 a hand warmer (wide; the rule card first; the pouch over b21; the cards; the check alone)
S.append(slide('s16','t-concept wide','A hand warmer','Supersaturation','Reading §8.3.3',f'''{cover('s16-cv',rulecard('s16-rule',['Saturate a solution while hot.','Then cool it without crystals.','It can stay supersaturated.']),'rule')}
    {sim('s16-sim','warmer','A sealed pouch of clear sodium acetate solution with a small metal disc inside, at room temperature. Then the disc bends and crystals start on it; then crystals fill the pouch: 51.8 degrees Celsius after 1 minute, 54.8 degrees at most after 8 minutes, 53.3 degrees after 60 minutes. Then the pouch in a pot of boiling water, held by tongs: crystals begin to dissolve above 58 degrees, all dissolved at 79 degrees.')}
{band('s16-row','b21',caps('s16',[('A sealed pouch of sodium acetate solution, with a metal disc.','the pouch'),('Flex the disc. What will happen?','predict'),('Crystals start on the disc.','flex'),
  ('They spread through the pouch.','spread'),('In one tested pouch: 51.8 °C after 1 minute.','51.8 °C'),('At most 54.8 °C, after 8 minutes.','at most'),('Still 53.3 °C after 60 minutes.','after an hour'),
  ('To reset it, the teacher heats it in boiling water.','reset')]),'s16-sim')}
{cover('s16-cv2',card('s16-c1','Heat','Crystallizing releases heat.','heat'),'card')}
{cover('s16-cq',check('s16','A hot, saturated sodium acetate solution cools to room temperature. Why can it stay clear?',['Crystals need a place to start, such as a seed crystal.','Cooling raises its solubility.','The water has evaporated.'],True,
  'A. Without a seed crystal or a jolt, the extra can stay dissolved.','A',
  ['Right. Without a seed crystal or a jolt, the extra can stay dissolved.','Its solubility falls as it cools. That is why it ends up supersaturated.','Nothing needs to evaporate. The solution holds more than its solubility.']),'check','pcover pchk')}
{cover('s16-cv3',card('s16-c2','Reset','Above 58 °C the crystals begin to dissolve. All are dissolved at 79 °C.','reset'),'card')}''',
 'The reading\'s §8.3.3, "The hand warmer: a supersaturated solution": "A supersaturated solution can be made in two steps. Saturate a solution while it is hot. Then cool it without letting crystals form. Some solutes, such as sodium acetate, do not crystallize easily. So the cooled solution stays clear, though it holds more than its solubility. A seed crystal, or agitating the solution, starts the crystals." '
 'The UW: above 58 °C sodium acetate trihydrate "loses its water of hydration and begins to dissolve in that water"; cooled, the solution is "supersaturated with respect to sodium acetate trihydrate". Dissolving the trihydrate takes in heat, so crystallizing gives the same heat back, 19.7 kJ for each mole (notes only, no energy number on a slide). '
 'One tested pouch (Alp and Balköse, 2024): 51.8 °C a minute after the flex, 54.8 °C at most after 8 minutes, still 53.3 °C after 60 minutes. It stays below 58 °C, so its crystals do not dissolve while it warms your hands. A pouch\'s exact mix varies; that is one reason it is reset in boiling water, well above 79 °C. '
 + SAFEW + ' The reading items u83-r7 and u83-r8 are said here; checkpoint 2 (slide 22) asks them. The check is u83-s6; the dropped option, said: "the solute has turned into a gas": it is still dissolved as ions, and no gas forms.',
 [dict(show=['s16-cv','s16-rule'],note='The rule first, a method. Students copy the two steps: saturate a solution while hot, then cool it without crystals. It can stay supersaturated.'),
  dict(hide='s16-cv',show=['s16-sim','s16-row','s16-p0'],stage='s16-sim:clear',focus='s16-sim',note='A sealed pouch of sodium acetate solution, with a metal disc. It is clear at room temperature: supersaturated.'),
  dict(show=['s16-p1','s16-p0'],note='Prediction: flex the disc. What will happen? Collect two answers; do not judge.'),
  dict(show=['s16-p2','s16-p0'],stage='s16-sim:flex',note='The disc bends, and crystals start on it. The disc gives the crystals a place to start.'),
  dict(show=['s16-p3','s16-p4'],stage='s16-sim:spread',note='The crystals spread through the pouch. In one tested pouch: 51.8 °C a minute after the flex. Ask: where does the heat come from?'),
  dict(hide=['s16-sim','s16-row'],show=['s16-cv2','s16-c1'],note='Crystallizing releases heat. Dissolving these crystals took heat in; crystallizing gives it back.'),
  dict(hide='s16-cv2',show=['s16-sim','s16-row','s16-p5','s16-p6'],stage='s16-sim:max',focus='s16-sim',note='At most 54.8 °C, after 8 minutes. Still 53.3 °C after 60 minutes. It stays below 58 °C.'),
  dict(hide=['s16-sim','s16-row'],show=['s16-cq','s16-check'],note='Hands up for A, B or C. The check stands alone.'),
  dict(show='s16-ans',hide='s16-q',cls={'s16-a':'right','s16-check':'done'},note='The question steps back for the answer line. ' + ans_note('A','crystals need a place to start, such as a seed crystal; without a seed crystal or a jolt, the extra solute can stay dissolved for a long time.',[('B','cooling raises its solubility','its solubility falls as it cools, which is why the solution ends up supersaturated.'),('C','the water has evaporated','nothing needs to evaporate; the solution holds more than its solubility.')])),
  dict(hide='s16-cq',show=['s16-sim','s16-row','s16-p7'],stage='s16-sim:reset',focus='s16-sim',note='To reset it, the teacher heats it in boiling water, with tongs. No students at the pot. The pouch stays sealed.'),
  dict(hide=['s16-sim','s16-row'],show=['s16-cv3','s16-c2'],note='Above 58 °C the crystals begin to dissolve in their own water. All are dissolved at 79 °C. Boiling water is well above both.')]))
# ---------- 17 oxygen in cold and warm water (wide; the graph, the model and the glass over b21; the rule card; the check alone; the card)
S.append(slide('s17','t-concept wide','Oxygen in cold and warm water','Gases','Reading §8.3.4',f'''    {sim('s17-sim','gas','A graph: temperature from 0 to 40 degrees Celsius across, dissolved oxygen from 0 to 16 milligrams per liter up the side, and the point at 0 degrees, 14.62 milligrams per liter. Then eight points from 0 to 35 degrees and the falling line through them: 7.56 milligrams per liter at 30 degrees. Then a model: cold water holding more oxygen molecules, one leaving its surface, and warm water whose faster molecules leave, three at a time. Then a glass of chilled water on a table; then small bubbles on the inside of the glass at room temperature.')}
{band('s17-row','b21',caps('s17',[('Water at 0 °C holds 14.62 mg/L of oxygen. About how much at 30 °C?','predict'),('At 0 °C: 14.62 mg/L. At 30 °C: 7.56 mg/L, about half.','the curve'),
  ('Warm gas molecules move faster. More escape the water\'s pull.','escape'),('A glass of chilled water warms on a table.','the glass'),('What will form inside the glass?','predict'),('Small bubbles form on the inside.','inside the glass')]),'s17-sim')}
{cover('s17-cv',rulecard('s17-rule',['Most gases dissolve less as water warms.']),'rule')}
{cover('s17-cq',check('s17','Chilled water warms to room temperature. Bubbles form inside the glass. What are they?',['Water vapor: the water is boiling','Oxygen made as water molecules split apart','Dissolved air coming out as its solubility falls'],True,
  'C. Gases are less soluble in warm water. Some dissolved air leaves.','C',
  ['Room temperature is far below boiling. These bubbles are air.','Water does not split apart at room temperature. The gas was already dissolved.','Right. Gases are less soluble in warm water. Some dissolved air leaves.']),'check','pcover pchk')}
{cover('s17-cv2',card('s17-c1','A full boil','At a full boil, the large bubbles are different. They are water vapor.','a full boil'),'card')}''',
 'The reading\'s §8.3.4, "Gases dissolve less when warm" (a neutral title here: the reading\'s answers Predict now question 3; plan call 5): "Gases behave the other way from most solids. Their solubility typically falls as the water warms. Fresh water in contact with air at sea-level pressure holds 14.62 mg/L of oxygen at 0 °C. It holds 9.09 mg/L at 20 °C, 7.56 mg/L at 30 °C and 6.95 mg/L at 35 °C. A pond a few hundred meters above sea level holds a few percent less." The data are the USGS\'s, from Benson and Krause, at sea-level pressure. '
 '"When water with a gas in it is warmed, all the particles move faster. The gas molecules get more energy. So they escape the pull of the water molecules more easily." Carbon dioxide does the same: 3.31 g per kg of water at 0 °C, 1.74 at 20 °C, 1.07 at 40 °C, under 1 atm of the gas. '
 'The escape picture is a model: real molecules are far smaller and more numerous. Predict now question 3 is answered here. ' + mis(4) + ' ' + mis(5) + ' The check is u83-s7; the dropped option, said: "carbon dioxide given off by the warm glass": the glass gives off no gas.',
 [dict(show=['s17-sim','s17-row','s17-p0'],stage='s17-sim:curve/still',focus='s17-sim',note='Prediction: water at 0 °C holds 14.62 mg/L of oxygen. About how much at 30 °C? Hands up for more, about the same, less.'),
  dict(show='s17-p1',stage='s17-sim:curve',note='The eight points and the falling line: 14.62 mg/L at 0 °C, 7.56 mg/L at 30 °C, about half. Fresh water, in contact with air at sea-level pressure.'),
  dict(hide=['s17-sim','s17-row'],show=['s17-cv','s17-rule'],note='Students copy the rule card: most gases dissolve less as water warms. The other way from most solids.'),
  dict(hide='s17-cv',show=['s17-sim','s17-row','s17-p2'],stage='s17-sim:escape',focus='s17-sim',note='A model: warm gas molecules move faster, so more of them escape the pull of the water molecules. Cold water loses some too, only fewer.'),
  dict(show='s17-p3',stage='s17-sim:glass/cold',note='A glass of chilled water warms on a table.'),
  dict(show='s17-p4',note='Prediction: what will form inside the glass? Students write one word. Collect two answers.'),
  dict(show='s17-p5',stage='s17-sim:glass/warm',note='Small bubbles form on the inside of the glass as it warms to room temperature. Do not name them yet: the check asks.'),
  dict(hide=['s17-sim','s17-row'],show=['s17-cq','s17-check'],note='Hands up for A, B or C. The check stands alone. Listen for "steam" (misconception 5).'),
  dict(show='s17-ans',hide='s17-q',cls={'s17-c':'right','s17-check':'done'},note='The question steps back for the answer line. ' + ans_note('C','dissolved air coming out as its solubility falls: gases are less soluble in warm water.',[('A','water vapor','room temperature is far below boiling; these bubbles are air, not steam.'),('B','oxygen from split water','water does not split apart at room temperature; the gas was already dissolved.')])),
  dict(hide='s17-cq',show=['s17-cv2','s17-c1'],note='At a full boil, the large bubbles are different: they are water vapor. The small bubbles of a warming glass are air.')]))
# ---------- 18 a pond's day and night (wide; the pond over b21; the criteria card; the check alone; the cards)
S.append(slide('s18','t-concept wide','A pond\'s day and night','Gases','Reading §8.3.4',f'''    {sim('s18-sim','pond','A sketch of a pond by day: the sun high, algae and plants with small bubbles of oxygen, and an oxygen bar beside the pond, high, marked more at its top and less at its foot, with no numbers. Then night: a moon, no bubbles, fish, algae and plants still using oxygen, and the bar falls. Then dawn: the sun low, the bar at its lowest, fish at the surface.')}
{band('s18-row','b21',caps('s18',[('By day, algae and plants make oxygen (photosynthesis).','by day'),('Night comes. What will the oxygen bar do?','predict'),('At night, none is made. Fish, algae and plants still use it (respiration).','at night','c40'),
  ('When is the oxygen lowest?','predict'),('The oxygen is usually lowest right at daylight.','the lowest time')]),'s18-sim')}
{cover('s18-cv',card('s18-c1','A Texas guide for fish, high use','A 24-hour average (mean) of 5.0 mg/L. A minimum of 3.0 mg/L.</p><p>Texas A&amp;M AgriLife: below 3 mg/L, most warmwater fish are stressed.','the Texas guide'),'card')}
{cover('s18-cq',check('s18','Texas pond fish kills peak after still, cloudy summer days. Why?',['Warm water holds less oxygen; nothing else changes.','Warm water holds less oxygen, fish need more, and clouds cut photosynthesis.','Clouds block the air.'],True,
  'B. AgriLife names all three. No single cause explains it alone.','B',
  ['Fish need more oxygen when warm. Cloudy days cut the oxygen made by day.','Right. AgriLife names all three. No single cause explains it alone.','Clouds do not block air. They dim the light, which slows photosynthesis.']),'check','pcover pchk')}
{cover('s18-cv2',card('s18-c2','In summer','In summer the causes add up. Warm water holds less. Fish need more. Cloudy days make less.','in summer'),'card')}
{cover('s18-cv3',card('s18-c3','One cause','Solubility is one cause, not the whole story.','one cause'),'card')}''',
 'The reading\'s §8.3.4, "Fish at dawn" and "Oxygen against a criterion" (a neutral title here; plan call 5): "Oxygen in a pond rises and falls every day. In sunlight, algae and plants make oxygen by photosynthesis." TPWD: "photosynthesis stops at night and may slow down on cloudy days". "But plants and animals in the water keep using oxygen. So the oxygen falls all night." AgriLife: it "is usually lowest right at daylight". The pond picture is a sketch of the daily pattern, not measured data; the page\'s two-day trace is a model\'s, and the deck does not redraw it. '
 'TCEQ (30 TAC §307.7; ponds are surface water, §307.3): fresh water of high aquatic life use, a 24-hour mean of 5.0 mg/L and a minimum of 3.0 mg/L. Which use fits a stock pond is not given, so the criteria are a benchmark here. TCEQ applies a mean as a "minimum average over a 24-hour period", so a single reading cannot meet or miss it (u83-r11, checkpoint 3). Exceptional use: 6.0 mg/L. AgriLife: below 3 ppm stresses most warmwater fish; below 2 ppm kills some species; in fresh water 1 ppm is about 1 mg/L. '
 '"Several causes add up in summer. Warm water holds less oxygen. Fish need more of it, because their bodies work faster as the water warms. At night, algae and plants use oxygen without making any. When algae or plants die and decay, that uses oxygen too. A couple of hot, still, cloudy days in a row cut the oxygen made by day. On still days, with no wind or waves, little oxygen moves from the air into the water" (UF/IFAS). A sunny afternoon can push a pond above saturation: a supersaturated solution of oxygen. '
 'The reading item u83-r10 is said here. The check is u83-s8; the dropped option, said: "fish use less oxygen in summer": they need more when the water is warm, not less.',
 [dict(show=['s18-sim','s18-row','s18-p0'],stage='s18-sim:day',focus='s18-sim',note='By day, algae and plants make oxygen: photosynthesis. Say the term once. The oxygen bar is high; it has no numbers.'),
  dict(show='s18-p1',note='Prediction: night comes. What will the oxygen bar do? Students point up, level or down.'),
  dict(show='s18-p2',stage='s18-sim:night',note='At night, no oxygen is made. Fish, algae and plants still use it: respiration. Say the term once. The bar falls.'),
  dict(show='s18-p3',note='Prediction: when is the oxygen lowest? Collect two answers.'),
  dict(show='s18-p4',stage='s18-sim:dawn',note='The oxygen is usually lowest right at daylight: it has fallen all night. The fish come to the surface. Back to slide 3.'),
  dict(hide=['s18-sim','s18-row'],show=['s18-cv','s18-c1'],note='A Texas guide for fish in high-use fresh water: a 24-hour average (mean) of 5.0 mg/L and a minimum of 3.0 mg/L. AgriLife: below 3 mg/L, most warmwater fish are stressed.'),
  dict(hide='s18-cv',show=['s18-cq','s18-check'],note='Hands up for A, B or C. The check stands alone.'),
  dict(show='s18-ans',hide='s18-q',cls={'s18-b':'right','s18-check':'done'},note='The question steps back for the answer line. ' + ans_note('B','warm water holds less oxygen, fish need more, and cloud cuts photosynthesis. AgriLife names all three, and on still days little oxygen enters from the air.',[('A','nothing else changes','solubility is one cause; fish need more oxygen when warm, and cloudy days cut the oxygen made by day.'),('C','clouds block the air','clouds do not block air; they dim the light, which slows photosynthesis.')])),
  dict(hide='s18-cq',show=['s18-cv2','s18-c2'],note='In summer the causes add up: warm water holds less, fish need more, and cloudy days make less. Decay uses oxygen too.'),
  dict(hide='s18-cv2',show=['s18-cv3','s18-c3'],note='Solubility is one cause, not the whole story. The driving question is now answered: students will argue it on slide 24.')]))
# ---------- 19 I do, we do, you do (t-example: the graph left, an accumulating column right; on the you do the picture steps back and the
# table takes the whole width)
STEPS3 = ['Read both solubilities from the curve.','Subtract: before minus after.','Scale to the water: 50 g of water, take half.']
YD = [('1. 100 g of water, saturated with NaNO₃ at 70 °C (135.3 g), cools to 20 °C (87.3 g). What mass crystallizes?',
       f'{GAP} g − {GAP} g = {GAP} g', eqline('135.3 g − 87.3 g = 48.0 g')),
      ('2. 50 g of water is saturated with NH₄Cl at 60 °C (55.0 g per 100 g). It cools to 20 °C (37.5 g per 100 g). What mass crystallizes?',
       f'{GAP} g − {GAP} g = {GAP} g per 100 g. Half: {GAP} g', eqline('55.0 g − 37.5 g = 17.5 g') + ' per 100 g. Half: 8.75 g, about 8.8 g'),
      ('3. 100 g of water, saturated with KCl at 60 °C (45.8 g), cools to 0 °C (27.8 g). What mass crystallizes?',
       f'{GAP} g − {GAP} g = {GAP} g', eqline('45.8 g − 27.8 g = 18.0 g'))]
ydr = '\n'.join(f'        <tr><td><span class="yq">{q}</span><span class="yfa"><span class="yf" id="s19-f{k+1}">{f}</span><span class="slot ya" data-b="s19-a{k+1}" data-label="answer {k+1}">{a}</span></span></td></tr>' for k, (q, f, a) in enumerate(YD))
S.append(slide('s19','t-example w58','Crystals on cooling: I do, we do, you do','Practice','Reading §8.3.2',f'''    <div class="leftcol"><div class="stack">
      {sim('s19-sim','curves','A graph from 0 to 80 grams per 100 grams of water with the ammonium chloride curve and readings at 80 degrees Celsius, 65.0 grams, and at 20 degrees, 37.5 grams. Then the potassium chloride curve with readings at 90 degrees, 53.8 grams, and at 10 degrees, 30.9 grams.')}
    </div></div>
    <div class="col acc" id="s19-col">
      <div class="card stepscard" id="s19-steps" data-label="steps"><p class="tag">Steps</p><ol class="steps">
''' + '\n'.join(f'        <li><span class="k">{k+1}.</span><span>{b}</span></li>' for k, b in enumerate(STEPS3)) + f'''</ol></div>
      <div class="card ido" id="s19-i" data-label="I do"><p class="tag">I do</p><ol class="isteps">
        <li id="s19-i1" data-label="I do: question">100 g of water, saturated with NH₄Cl at 80 °C, cools to 20 °C. What mass crystallizes?</li>
        <li id="s19-i2" data-label="I do: answer">{eqline('65.0 g − 37.5 g = 27.5 g')}</li></ol></div>
      <div class="card ido" id="s19-w" data-label="we do"><p class="tag">We do</p><ol class="isteps">
        <li id="s19-w1" data-label="we do: question">50 g of water, saturated with KCl at 90 °C, cools to 10 °C. What mass crystallizes?</li>
        <li id="s19-w2" data-label="we do: answer">{eqline('53.8 g − 30.9 g = 22.9 g')}. Half: about 11.5 g</li></ol></div>
      <div class="ydw" id="s19-yd" data-label="you do">
        <div class="qrow" id="s19-yq"><div class="card" data-zoom="none"><p>Show each step with its units.</p></div><div class="timer"></div></div>
        <table class="tbl compact yd ydstack" id="s19-ydt" data-label="you do table"><tbody>
{ydr}
        </tbody></table>
      </div>
    </div>''',
 'The steps card is the deck\'s own, from the reading\'s §8.3.2 "Crystals on cooling": read both solubilities, subtract, scale to the water. '
 'I do: the page\'s we8, NH₄Cl from 80 °C (65.0 g) to 20 °C (37.5 g): 27.5 g crystallizes, ±2 g. We do: the page\'s we9, KCl from 90 °C (53.8 g) to 10 °C (30.9 g): 22.9 g per 100 g, so (53.8 − 30.9) ÷ 2 = 11.45 g in 50 g of water, about 11.5 g, ±1 g. '
 'You do: row 1 is the bank\'s u83-r6 (48.0 g). Rows 2 and 3 are computed from the reading\'s tables, so that every row uses only the steps card: NH₄Cl in 50 g of water, 60 °C to 20 °C, 8.75 g, about 8.8 g; KCl from 60 °C to 0 °C, 18.0 g. Tolerances: ±2 g. '
 'For fast finishers: we6 (20 g of NH₄Cl in 50 g of water at 60 °C is 40 g per 100 g, below 55.0 g; 7.5 g more could dissolve in this 50 g), we10 (6.95 mg/L at 35 °C and sea-level pressure against the 6.0 mg/L exceptional-use mean: 0.95 mg/L above), we11 and we12 (25.0% and 23.5%).',
 [dict(show='s19-steps',stage='s19-sim:ex/ido',focus='s19-steps',note='The three steps: read both solubilities from the curve; subtract, before minus after; scale to the water.'),
  dict(show=['s19-i','s19-i1'],stage='s19-sim:ex/ido',focus='s19-sim',note='I do. Think aloud: 100 g of water, so no scaling. Read the NH₄Cl curve at 80 °C and at 20 °C.'),
  dict(show='s19-i2',stage='s19-sim:ex/ido',note='65.0 g − 37.5 g = 27.5 g crystallizes. Check: 37.5 g stays dissolved, still saturated at 20 °C.'),
  dict(show=['s19-w','s19-w1'],stage='s19-sim:ex/wedo',note='We do: KCl. Students say each step before the press: read 90 °C and 10 °C, subtract, then take half for 50 g of water.'),
  dict(show='s19-w2',note='53.8 g − 30.9 g = 22.9 g per 100 g of water. Half for 50 g: 11.45 g, about 11.5 g. Accept 10.5 g to 12.5 g.'),
  dict(hide=['s19-sim','s19-steps','s19-i','s19-w'],show=['s19-yd','s19-yq','s19-ydt','s19-f1','s19-f2','s19-f3'],cls={'s19':'yd'},focus='s19-ydt',note='You do: three tasks in the notebook, one per row. Each row has a frame. Read the three rows aloud.'),
  dict(timer=240,label='timer 4 min',note='Four minutes of silent work. Circulate and read the units. Hints: which row has 50 g of water? Subtract before you halve.'),
  dict(show='s19-a1',hide='s19-f1',note='135.3 g − 87.3 g = 48.0 g crystallizes (u83-r6).'),
  dict(show='s19-a2',hide='s19-f2',note='55.0 g − 37.5 g = 17.5 g per 100 g of water. Half: 8.75 g, about 8.8 g.'),
  dict(show='s19-a3',hide='s19-f3',note='45.8 g − 27.8 g = 18.0 g crystallizes.')]))
# ---------- 20 checkpoint routine
steps = [('Think · 30 s','alone, no talking'),('Talk · 60 s','tell your partner, then listen'),('Write · 90 s','use the sentence frames'),('Self-check','tick each criterion; name the process and a number'),('Compare','read the sample and fix one line')]
sr = '\n'.join(f'        <li id="s20-s{k+1}"><b class="lbl">{a}</b><span>{b}</span></li>' for k,(a,b) in enumerate(steps))
S.append(slide('s20','t-routine','Checkpoint routine','Checkpoint','Objectives 8.3.1 to 8.3.4',f'''    <div class="card prompt"><p>Each checkpoint uses five steps.</p></div>
    {rail('s20')}
    <ol class="steprows">
{sr}
    </ol>''',
 'Routine for slides 21 to 23: think 30 s, talk 60 s, write 90 s, self-check, compare, as Lesson 8.1. The self-check adds the thread: "Did you name the process, and give a number?"',
 [dict(note='Explain that the routine repeats for each question.')]+
 [dict(cls=dict([(f's20-r{j+1}','done') for j in range(k)]+[(f's20-s{j+1}','') for j in range(k)]+[(f's20-r{k+1}','now'),(f's20-s{k+1}','now')]),label=['think','talk','write','self-check','compare'][k],note=n) for k,n in enumerate(['Think: silent, no pencils.','Talk: partner A first, then partner B.','Write: the sentence frames and word bank stay on screen.','Self-check: tick each criterion you met. Did you name the process, and give a number?','Compare: read the sample answer and fix one line.'])]))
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
          dict(hide=f'{p}-think',show=f'{p}-talk',cls={f'{p}-r1':'done',f'{p}-r2':'now'},timer=60,note='Partner A speaks first, then B. Listen for: '+listen),
          dict(hide=f'{p}-talk',show=f'{p}-write',cls={f'{p}-r2':'done',f'{p}-r3':'now'},timer=90,note='Students write in notebooks with the frames; the word bank stays up.'),
          dict(show=f'{p}-check',cls={f'{p}-r3':'done',f'{p}-r4':'now'},note='Students tick each criterion they met and fix one line. Did they name the process, and give a number?'),
          dict(show=f'{p}-sample',hide=f'{p}-pr',cls={f'{p}-r4':'done',f'{p}-r5':'now'},note='The question steps back for the sample (the 35-word budget). ' + notes[1])]
    return slide(sid,'t-routine',title,'Checkpoint',ref,body,'Routine: think 30 s, talk 60 s, write 90 s, self-check, compare. The question stays on screen until the sample.',fr)
S.append(checkpoint('s21','Checkpoint 1','Objective 8.3.1',
  'A student says nothing happens in a saturated solution. What is happening?',
  'Read the question. What do the particles at the solid do?',
  [f'Particles keep {GAP} the solid.',f'Other particles {GAP} it at the same rate.',f'So the amount dissolved {GAP}.'],
  ['leaving','joining','stays the same','grows','stops'],
  ['particles leaving the solid?','others joining it at the same rate?','the amount dissolved staying the same?'],
  'Particles keep leaving the solid. Other particles join it at the same rate. So the amount dissolved stays the same.',
  ['Read the prompt aloud. Ask: what did the counters show on slide 6?','Compare with the sample. The reading\'s callout: "At saturation: particles leave the solid and join it at equal rates. The amounts stay the same, but neither process stops." (slide 6).'],
  '"nothing happens" or "dissolving has stopped" (' + mis(1) + ')'))
S.append(checkpoint('s22','Checkpoint 2','Objective 8.3.3',
  'How does a hand warmer heat your hands? Why is it reset in boiling water?',
  'Read the question. What starts the crystals, and what do they release?',
  [f'The solution is {GAP}. It holds more than its solubility.',f'Flexing the disc starts {GAP}. Crystallizing releases {GAP}.',f'Boiling water is well above {GAP} °C, so all crystals {GAP}.'],
  ['supersaturated','saturated','crystals','heat','58','79','dissolve'],
  ['supersaturated?','crystals that release heat?','above 79 °C, all crystals dissolve?'],
  'The solution is supersaturated. It holds more than its solubility. Flexing the disc starts crystals. Crystallizing releases heat. Boiling water is well above 79 °C, so all crystals dissolve.',
  ['Read the prompt aloud. Ask: what did the pouch do on slide 16 after the flex?','Compare with the sample. The bank\'s u83-r7 ("It starts crystals that spread; crystallizing releases heat.") and u83-r8 ("Its crystals may not all dissolve below about 79 °C.") (slide 16).'],
  '"the pouch melts" and "air gets in" (u83-r7\'s options), and a saturated solution with solid at the bottom (' + mis(3) + ')'))
S.append(checkpoint('s23','Checkpoint 3','Objective 8.3.4',
  'A pond reads 4.2 mg/L of oxygen at dawn. A student says it fails the Texas standard. Is that right?',
  'Read the question. What kind of number is 5.0 mg/L?',
  [f'No. 5.0 mg/L is a {GAP} mean. One reading cannot {GAP} it.',f'4.2 mg/L is above the {GAP} of 3.0 mg/L.',f'Dawn is when the oxygen is usually {GAP}.'],
  ['24-hour','test','minimum','lowest','highest'],
  ['a 24-hour mean?','above the 3.0 mg/L minimum?','dawn, the usual lowest?'],
  'No, the student is not right. 5.0 mg/L is a 24-hour mean. One reading cannot test it. 4.2 mg/L is above the minimum of 3.0 mg/L. Dawn is when the oxygen is usually lowest.',
  ['Read the prompt aloud. Ask: what two numbers did the Texas guide on slide 18 give?','Compare with the sample. The bank\'s u83-r11: "One dawn reading is not a 24-hour mean, and 4.2 mg/L is above the 3.0 minimum." The criteria are a benchmark here; water near 30 °C holds about 7.5 mg/L at saturation (slide 18).'],
  '"below 5.0, so it fails" (one reading against a 24-hour mean)'))
# ---------- 24 predictions and exit ticket
def pa(p, n, q, letter, right, reason, lab, extra=''):
    qp = f'<p class="q">{q}</p>' if q else ''
    return f'''      <div class="card check done" id="{p}" data-label="{lab}" data-mode="none"><p class="tag">Question {n}</p>{qp}<ol class="opts" data-lay="row"><li class="opt right"><b>{letter}</b><span>{right}</span></li></ol>{extra}<p class="reason">{reason}</p></div>'''
SELF = ['less oxygen when warm','two oxygen values','molecules escape','none made at night']
BANK24 = ['less oxygen','14.62','7.56','escape more easily','photosynthesis','respiration','it is used and none is made']
S.append(slide('s24','t-routine t-exit','Predictions and exit ticket','Exit ticket','Objectives 8.3.1 to 8.3.4',f'''    <div class="stack">
      <div class="phaseA" id="s24-A" data-label="answers">
        <div class="stack">
{pa('s24-p1',1,Q1,'B',QO1[1],'Neither process stops.','answer 1')}
{pa('s24-p2',2,Q2,'C',QO2[2],'Cerium(III) sulfate dissolves less when warm.','answer 2')}
{pa('s24-p3',3,Q3,'A',QO3[0],'7.56 mg/L at 30 °C: about half.','answer 3')}
        </div>
        <p class="handsup">Hands up if you predicted this.</p>
      </div>
      <div class="phaseB" id="s24-B" data-label="exit ticket">
        <div class="card prompt reg dq"><p>{DQ}</p></div>
        <ol class="rail"><li id="s24-r1">Claim</li><li id="s24-r2">Evidence</li><li id="s24-r3">Reasoning</li><li id="s24-r4">Self-check</li><li id="s24-r5">Sample</li></ol>
        <div class="rt-main">
          <div class="acc">
            <div class="card phase" id="s24-fr" data-label="claim"><p class="tag">Write</p><ol class="frames">
              <li id="s24-f1">Warm water holds more sugar, but {GAP}.</li>
              <li id="s24-f2" data-label="evidence">Fresh water holds {GAP} mg/L of oxygen at 0 °C, but only {GAP} mg/L at 30 °C.</li>
              <li id="s24-f3" data-label="reasoning">Warm gas molecules move faster and {GAP}.</li>
              <li id="s24-f4">Pond oxygen is usually lowest at dawn. All night, {GAP}.</li>
            </ol>
            <p class="bank" id="s24-bank"><b>Word bank:</b> ''' + ' '.join(f'<span class="term">{b}</span>' for b in BANK24) + f'''</p></div>
            <div class="card" id="s24-check" data-label="self-check"><p class="tag">Self-check: did you write</p><p class="chips">{''.join(f'<span class="chip"><span class="line">{c}</span></span>' for c in SELF)}</p></div>
            <div class="card reg" id="s24-sample" data-label="sample, first part"><p class="tag">Sample, first part</p><p>Warm water holds more sugar, but less oxygen. Fresh water holds 14.62 mg/L of oxygen at 0 °C, but only 7.56 mg/L at 30 °C.</p></div>
            <div class="card reg" id="s24-sample2" data-label="sample, second part"><p class="tag">Sample, second part</p><p>Warm gas molecules move faster and escape more easily. Pond oxygen is usually lowest at dawn. All night, it is used and none is made.</p></div>
          </div>
          <div class="timer"></div>
        </div>
      </div>
    </div>''',
 'Predictions from slide 4 come back first; students check their letters. The reasons are the anticipation guide\'s own feedback, cut: ag1 "particles keep leaving and joining at equal rates"; ag2 "cerium(III) sulfate 21.0 g at 0 °C to 3.6 g at 65 °C"; ag5 "14.62 mg/L at 0 °C, 7.56 mg/L at 30 °C". '
 'Then the exit ticket on the driving question, which stays on screen throughout: claim, evidence, reasoning, from the reading\'s Summarize starters, cut to the deck\'s frames. The bank\'s u83-r10 and u83-r12 are answered here. Collect the exit tickets.',
 [dict(show=['s24-A','s24-p1'],note='Question 1 again: salt sits at the bottom of a saturated solution; what happens at the solid? Answer 1: B, particles leave and join it at equal rates (slide 6). Hands up if you predicted it. Compare with the counts from slide 4.'),
  dict(hide='s24-p1',show='s24-p2',note='Question 2 again: does every solid dissolve better in hot water? Answer 2: C, most do, but not all: cerium(III) sulfate dissolves less when warm (slide 9).'),
  dict(hide='s24-p2',show='s24-p3',note='Question 3 again: 14.62 mg/L at 0 °C; about how much at 30 °C? Answer 3: A, about half: 7.56 mg/L (slide 17).'),
  dict(hide='s24-A',show=['s24-B','s24-fr','s24-f1'],cls={'s24-r1':'now'},note='Exit ticket on the driving question. Claim first: warm water holds more sugar, but what about oxygen?'),
  dict(show='s24-f2',cls={'s24-r1':'done','s24-r2':'now'},note='Evidence: the two oxygen values from the curve on slide 17.'),
  dict(show=['s24-f3','s24-f4'],cls={'s24-r2':'done','s24-r3':'now'},timer=180,label='write 3 min',note='Reasoning: warm gas molecules escape more easily (slide 17), and at night none is made (slide 18). Three minutes of writing.'),
  dict(show='s24-check',cls={'s24-r3':'done','s24-r4':'now'},note='Self-check with the four chips: less oxygen when warm; two oxygen values; molecules escape; none made at night.'),
  dict(show='s24-sample',cls={'s24-r4':'done','s24-r5':'now'},note='Compare the claim and the evidence with the sample.'),
  dict(hide=['s24-fr','s24-check','s24-sample'],show='s24-sample2',note='Compare the reasoning with the sample; the second card replaces the first. Collect the tickets.')]))
# ---------- 25 rate your learning
T = [('8.3.1','describe a saturated solution, and tell the three kinds apart.','slides 6, 7, 12'),('8.3.2','read solubility curves, and find what crystallizes on cooling.','slides 8 to 12, 15'),
     ('8.3.3','explain how a hand warmer works.','slide 16'),('8.3.4','explain why warm, still ponds stress fish.','slides 17, 18')]
rt = '\n'.join(f'        <li id="s25-t{k+1}"><span><b class="mono lbl">{a}</b> {b}</span><span class="rev small">Review: {c}</span></li>' for k,(a,b,c) in enumerate(T))
S.append(slide('s25','t-routine','Rate your learning','Reflect','All objectives',f'''    <div class="scale lbl"><span>1 finger: not yet</span><span>2 fingers: almost</span><span>3 fingers: I can teach it</span></div>
    <p class="tag">I can</p>
    <ol class="rate">
{rt}
    </ol>''',
 'Fingers 1 to 3 for each target. Students below 3 revisit the review slides named on the right, then the missions.',
 [dict(note='Explain the scale: 1 not yet, 2 almost, 3 I can teach it.')]+
 [dict(cls=dict([(f's25-t{j+1}','') for j in range(k)]+[(f's25-t{k+1}','now')]),label=f'target {k+1}',note=f'Fingers for target 8.3.{k+1}. Note who shows 1 and point to the review slides.') for k in range(4)]))
# ---------- 26 next
S.append(slide('s26','t-summary tnext','Next','Next','Missions 8.3',f'''    <div class="mrow m3">
      <div class="mission card">{use('ic-m1','Icon: two solubility curves on a graph','',vb='0 0 160 120')}<b>Reading the curves</b><span>6 readings</span></div>
      <div class="mission card">{use('ic-m2','Icon: a beaker with one crystal','',vb='0 0 160 120')}<b>Saturated or not</b><span>4 cases</span></div>
      <div class="mission card">{use('ic-m3','Icon: a pond with oxygen molecules','',vb='0 0 160 120')}<b>Ponds and hand warmers</b><span>4 cases</span></div>
    </div>
    <div class="card"><p class="big">Next: Lesson 8.4 asks how fast a solid dissolves. That is a different question from how much.</p></div>''',
 'Missions for Lesson 8.3: Reading the curves (6 readings), Saturated or not (4 cases), Ponds and hand warmers (4 cases). The page\'s Next: "Missions for Lesson 8.3: Reading the curves, Saturated or not, and Ponds and hand warmers. Lesson 8.4 then asks how fast a solid dissolves, which is a different question from how much."',
 [dict(note='Point to the three missions. Next: Lesson 8.4 asks how fast a solid dissolves, a different question from how much.')]))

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
assert '…' not in html and '...' not in html
open(OUT, 'w', encoding='utf-8').write(html)
# budget.json: each slide's minutes, the sum of its frames' t (B11)
BUD = {k: round(sum(v), 3) for k, v in TIMES.items()}
open(os.path.join(os.path.dirname(__file__), 'budget.json'), 'w', encoding='utf-8').write(json.dumps(BUD) + '\n')
P1, P2 = sum(BUD[f's{i:02d}'] for i in range(1, 14)), sum(BUD[f's{i:02d}'] for i in range(14, 27))
assert abs(P1 - 46.0) < 1e-9 and abs(P2 - 46.5) < 1e-9, (P1, P2)
# the slide mentions per note and text (xcheck's regex), written for the registry's "mentions"
TITLES = {int(m.group(1)): H.unescape(m.group(2)) for m in re.finditer(r'<section class="slide [^"]*" id="s(\d\d)"[^>]*data-title="([^"]*)"', html)}
MEN = {}
for sec in re.finditer(r'<section class="slide [^"]*" id="(s\d\d)".*?</section>', html, re.S):
    sid, body = sec.group(1), sec.group(0)
    if 'data-title="Rate your learning"' in body: continue
    notes = re.findall(r'<aside class="notes">(.*?)</aside>', body, re.S) + re.findall(r'note:("(?:[^"\\]|\\.)*")', body)
    for t in notes:
        t = re.sub(r'<[^>]+>', '', json.loads(t) if t.startswith('"') else t)
        for m in re.finditer(r'\b[Ss]lides?\s+(\d+(?:\s*(?:to|and|,)\s*\d+)*)', t):
            parts = re.split(r'\s*(?:,|and)\s*', m.group(1))
            for p in parts:
                if 'to' in p:
                    a, b = [int(x) for x in p.split('to')]; ks = range(a, b + 1)
                else: ks = [int(p)]
                for k in ks: MEN[f'{sid}:{k}'] = TITLES[k]
# MENTIONS=<path>: the mentions for the registry, written outside the parts folder
if os.environ.get('MENTIONS'): open(os.environ['MENTIONS'], 'w', encoding='utf-8').write(json.dumps(MEN, ensure_ascii=False) + '\n')
print('slides:', len(S), 'frames:', sum(len(v) for v in TIMES.values()), 'mentions:', len(MEN), 'periods:', P1, P2)
