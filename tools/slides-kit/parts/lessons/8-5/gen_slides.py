# Generates slides.html: the 26 slides of Lesson 8.5, Solubility rules and precipitates (workshop/plan/8-5.md revision 2, section 5).
# Run by build.py 8 5. Helpers copied and adapted from parts/lessons/8-3/gen_slides.py (8.3's pattern; lessons never import each other).
# Each animation is placed only in the rooms the scratch bench gives its stage (gen_scratch.py ROOMS): the hook with its band; the launch
# with its band; a wide concept slide's picture over its band b<C><M> (C caption-row lines, M model-caption lines); slide 13's summary
# column; slide 19's column. A card, a rule card or a check that stands alone covers the picture area (pcover; a check pchk), one at a
# time. Table 4.1 (slides 7 to 9) is HTML: a column of the table, its caption band and, on the check frames, the check under it.
import json, os, re, html as H
OUT = os.path.join(os.path.dirname(__file__), 'slides.html')
def js(v): return json.dumps(v, ensure_ascii=False)
# minutes per frame (RULES 9): 0.25 a reveal, 1 a rule card, 1 a check (question and answer), a prediction 0.5, a timed frame at least its
# timer; a frame where students work (a we do, a table read, a card to copy) a little more; budget.json holds the sums (period 1 46.5,
# period 2 46.75, the plan's section 5)
TIMES = {
 's01':[0.5], 's02':[0.4,0.4,0.5,0.3,0.4], 's03':[0.3,0.3,1.25,0.6,0.8], 's04':[0.6,0.7,0.7], 's05':[0.3,0.3,0.4,0.4,0.45,0.45,0.7],
 's06':[0.3,0.5,0.3,1.0,0.75,0.45,0.45,0.5,0.5], 's07':[1.0,0.5,0.5,1.0,0.25,0.25,0.5,0.5],
 's08':[1.0,0.35,0.5,0.3,0.4,0.6,0.35,0.5,0.5], 's09':[0.5,0.5,0.55,0.55,0.55,0.55,0.5,0.8],
 's10':[1.0,0.3,0.5,0.25,0.3,1.0,0.4,0.25,0.5,0.5], 's11':[0.4,0.6,0.4,1.0,0.75,0.5,0.6], 's12':[1.0,0.6,1.0,0.4,0.5,0.25,0.5,0.5],
 's13':[0.3,0.3,0.3,0.3,0.3,2.0],
 's14':[0.25,1.5,0.25,0.25,0.25], 's15':[0.25,1.0,0.25,0.5,0.25,0.25,1.0,0.25,0.25,0.5,0.5], 's16':[0.35,0.25,1.0,0.25,0.35,0.75,0.3,0.5,0.5],
 's17':[0.4,0.25,0.25,0.5,1.0,0.6,0.5,0.25,0.5,0.5], 's18':[1.0,0.6,0.3,0.5,0.25,0.3,0.4,0.3,0.3,0.3,0.5,0.5],
 's19':[0.25,0.4,0.4,0.45,0.5,0.25,4.0,0.25,0.25,0.25], 's20':[0.5,0.1,0.1,0.1,0.1,0.1],
 's21':[0.2,0.5,1,1.5,0.025,0.025], 's22':[0.2,0.5,1,1.5,0.025,0.025], 's23':[0.2,0.5,1,1.5,0.025,0.025],
 's24':[0.4,0.4,0.4,0.25,0.25,3.0,0.3,0.25,0.25], 's25':[0.25,0.25,0.25,0.25,0.25], 's26':[0.5]}
NOTES_ALL = {}
def frames(sid, fr):
    assert len(TIMES[sid]) == len(fr), (sid, len(TIMES[sid]), len(fr))
    for f, t in zip(fr, TIMES[sid]): f['t'] = t
    # the runtime's cue names the next frame by its first shown block's data-label: containers (hosts, bands, covers, the table column)
    # go after the block the frame is about
    for f in fr:
        if isinstance(f.get('show'), list):
            f['show'] = sorted(f['show'], key=lambda i: bool(re.search(r'-(sim\d?|row\d?|cv\d?|cq|col|pc)$', i)))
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
# the number after it; then the charges as <sup> and the formulas' numbers as <sub> (the reading prints Ag⁺, SO₄²⁻, Ca₃(PO₄)₂)
SUPD, SUBD = '⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻', '₀₁₂₃₄₅₆₇₈₉'
UNITS = r'mg/L|g/mol|mmol|mol|g|pm|in|°C|min|s'
def nb_text(t):
    t = re.sub(rf'([\d{SUPD}]\.?) ({UNITS})(?![\w/²³])', r'\1&nbsp;\2', t)
    t = re.sub(r'(\S) ([÷×−+=]) ([\d(])', r'\1&nbsp;\2&nbsp;\3', t)
    t = t.replace('Table 4.1', 'Table&nbsp;4.1')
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
# an equation breaks only after its arrow or a "+" between species (handoff-8-2 layout lesson 14, per species here): each species a no-wrap
# span; a species may carry an id, so a frame can strike it (a spectator) by cls
def EQ(s, ids=None):
    ids = ids or {}
    sides = s.split(' → ')
    out = []
    for k, side in enumerate(sides):
        sp = side.split(' + ')
        pieces = []
        for j, x in enumerate(sp):
            i = ids.get((k, j))
            last = j == len(sp) - 1
            tail = (' →' if k < len(sides) - 1 else '') if last else ' +'
            pieces.append(f'<span class="sp"{(" id=" + js(i)) if i else ""}>{x}</span><span class="nw">{tail}</span>' if tail else f'<span class="sp"{(" id=" + js(i)) if i else ""}>{x}</span>')
        out.append(' '.join(pieces))
    return ' '.join(out)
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
# the cue chip after slide 9 (plan section 5, preamble; judgment call 15): students keep the reading's Table 4.1 in front of them
CUE = '<span class="tcue lbl">Use Table 4.1</span>'
def optli(p, opts, right, fb):
    out = ''
    for l, t, f in zip('ABCD', opts, fb or [None] * 4):
        g = f' data-ok="{1 if l == right else 0}" data-fb="{H.escape(f, quote=True)}"' if f is not None else ''
        out += f'<li class="opt" id="{p}-{l.lower()}"{g}><b>{l}</b><span>{t}</span></li>'
    return out
def check(p, q, opts, col, ans, right, fb, cue=False):
    # the plan marks every option list "one row" (col False) or "stacked" (col True); fb: one feedback line per option (the right one is
    # its reason, "Right." first)
    L = 'col' if col else 'row'
    return f'''      <div class="card check" id="{p}-check" data-label="check">
        <p class="tag">Check{(" " + CUE) if cue else ""}</p>
        <p class="q" id="{p}-q">{q}</p>
        <ol class="opts{' col1' if col else ''}" id="{p}-opts" data-lay="{L}">{optli(p, opts, right, fb)}</ol>
        <div class="af"><p class="ans" id="{p}-ans" data-label="answer">{ans}</p><p class="fb" aria-live="polite"></p></div>
      </div>'''
def use(i, label, cls='', vb='0 0 160 120'):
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
# the model captions (B6): labels in the band (34 px, --muted, .lbl: outside the prose budget), filled by the animation itself
# (p.simcap[data-cap][data-k]); two or three lines zoom as one unit
def mcaps(host, ks, i):
    return ''.join(f'<p class="simcap lbl" id="{i}-m{k}" data-cap="{host}" data-k="{k}" data-label="model caption" data-zoom="caption"></p>' for k in ks)
def band(bid, cls, caps=(), host=None, ks=(0,)):
    # a band under a wide slide's picture, as the bench built it (gen_scratch.py band()): the frame's caption rows (44 px), then the
    # model caption lines (34 px)
    cs = ''.join(f'\n      <p class="caprow{(" " + c) if c else ""}" id="{i}" data-label={js(lab)}>{t}</p>' for i, t, lab, c in caps)
    st = f'<div class="stack">{cs}\n    </div>' if caps else ''
    ms = mcaps(host, ks, bid) if host else ''
    if host and len(ks) > 1:
        ms = f'<div class="capgrp" data-zoom="caption" data-label="model captions">{ms.replace(chr(32) + "data-zoom=" + chr(34) + "caption" + chr(34), "")}</div>'
    return f'''    <div class="ptrow rows {cls}" id="{bid}" data-label="caption">{st}{ms}</div>'''
def caps(p, rows, start=0):
    # rows: (text, label) or (text, label, class)
    return [(f'{p}-p{k+start}', r[0], r[1], r[2] if len(r) > 2 else '') for k, r in enumerate(rows)]
def cover(i, inner, lab, cls='pcover'):
    return f'    <div class="{cls}" id="{i}" data-label="{lab}">{inner}</div>'
def bigcard(i, lines, lab, tag=None, cls=''):
    t = f'<p class="tag">{tag}</p>' if tag else ''
    return f'<div class="card{(" " + cls) if cls else ""}" id="{i}" data-label="{lab}">{t}' + ''.join(f'<p class="big">{x}</p>' for x in lines) + '</div>'
def rulecard(i, lines, tag='Rule', cls=''):
    return f'<div class="card rule reg{(" " + cls) if cls else ""}" id="{i}" data-label="rule"><p class="tag">{tag}</p>' + ''.join(f'<p class="big">{t}</p>' for t in lines) + '</div>'
def eqcard(i, tag, eqs, lab, after=(), ids=None):
    # an equation card: each equation a line of species spans (EQ), then plain lines
    e = ''.join(f'<p class="eq">{x}</p>' for x in eqs)
    a = ''.join(f'<p class="big">{x}</p>' for x in after)
    return f'<div class="card eqc" id="{i}" data-label="{lab}"><p class="tag">{tag}</p>{e}{a}</div>'
GAP = '<span class="gap"></span>'
def chips(xs): return '<p class="chips">' + ''.join(f'<span class="chip"><span>{c}</span></span>' for c in xs) + '</p>'
# a bank's words are fragments, each its own unit for the readability audit (span.term, unstyled outside a word card)
def bank(xs): return '<p class="bank"><b>Word bank:</b> ' + ' '.join(f'<span class="term">{b}</span>' for b in xs) + '</p>'
# the blueprint's misconceptions (lesson sheet, blueprint l85), the deck's pairs (plan judgment call 5), for the notes
MIS = {1: ('"Every ionic compound dissolves in water, because ions are attracted to water."', 'Calcium carbonate, silver chloride and barium sulfate are ionic and barely dissolve: in these crystals the pull between the ions tends to win over the pull of the water.'),
       2: ('"Mixing any two salt solutions makes a solid."', 'Calcium chloride and sodium nitrate solutions mix with no change: every possible product is soluble, so all four ions stay dissolved.'),
       3: ('"Insoluble means none dissolves at all."', 'Insoluble means very little dissolves: about 0.002 g of silver chloride per liter at 25 °C. The rules sort compounds into soluble and insoluble at a cutoff.'),
       4: ('"The spectator ions take part in the reaction because they are in the equation."', 'K⁺ and NO₃⁻ are in the water before and after mixing, unchanged; only Ag⁺ and Cl⁻ come together as the solid.'),
       5: ('"Soap scum is dirt washed off the body."', 'Soap scum is a precipitate: the calcium and magnesium ions of hard water join the soap\'s fatty-acid ions, such as stearate, as a solid.')}
def mis(n): return f'Misconception {n} (the blueprint): {MIS[n][0]} Its correction: {MIS[n][1]}'
SAFE = 'Concentrated silver nitrate irritates and discolors the skin, can cause sores, and badly irritates the eyes (PubChem). Barium and lead compounds appear in this course only in simulations and data. Nothing in the laboratory is tasted.'
KEEP = 'Students keep the reading\'s Table 4.1 in front of them, open or printed: the slides no longer show it (the cue "Use Table 4.1").'
# the word and mission icons (lesson sprite, new); colors as the legend: water --solvent, a solid --ppt with an --ink edge, ions as rings
# (--cat with "+", --an with "−")
BEAK = lambda x, y, w, h, cls: f'<path d="M{x} {y+h*0.28:.0f}h{w}v{h*0.62:.0f}q0 {h*0.1:.0f} -8 {h*0.1:.0f}h-{w-16}q-8 0 -8 -{h*0.1:.0f}Z" class="{cls}"/><path d="M{x} {y}v{h*0.9:.0f}q0 {h*0.1:.0f} 8 {h*0.1:.0f}h{w-16}q8 0 8 -{h*0.1:.0f}v-{h*0.9:.0f}" fill="none" class="k-ink" stroke-width="4"/>'
def ion(x, y, r, pos):
    s = f'<path d="M{x-r*0.45:.0f} {y}h{r*0.9:.0f}' + (f'M{x} {y-r*0.45:.0f}v{r*0.9:.0f}' if pos else '') + '" class="k-ink" stroke-width="3" stroke-linecap="round"/>'
    return f'<circle cx="{x}" cy="{y}" r="{r}" class="f-card2 {"k-cat" if pos else "k-an"}" stroke-width="4"/>' + s
SQ = lambda pts, s=14: ''.join(f'<rect x="{x}" y="{y}" width="{s}" height="{s}" class="f-ppt k-ink" stroke-width="2"/>' for x, y in pts)
HEAP = SQ([(56,88),(70,88),(84,88),(98,88),(63,74),(77,74),(91,74)])
TBL = lambda hl: ('<rect x="14" y="14" width="132" height="92" rx="10" class="f-card2 k-ink" stroke-width="3"/>' + ''.join(f'<path d="M14 {14+k*23}h132" class="k-ink" stroke-width="2"/>' for k in (1,2,3)) +
                  '<path d="M56 14v92" class="k-ink" stroke-width="2"/>' + (f'<rect x="10" y="{14+hl*23-4}" width="140" height="31" rx="8" fill="none" class="k-acc" stroke-width="5"/>' if hl is not None else ''))
SPRITE = '''<svg class="sprite" aria-hidden="true" style="position:absolute;width:0;height:0;overflow:hidden"><defs>
<symbol id="ic-next" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M48 30v40l32-20Z" class="f-acc"/></symbol>
<symbol id="ic-back" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M72 30v40L40 50Z" class="f-acc"/></symbol>
<symbol id="ic-blank" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><rect x="34" y="30" width="52" height="34" rx="4" class="f-ink"/><path d="M52 74h16" class="k-ink" stroke-width="5" stroke-linecap="round"/></symbol>
<symbol id="ic-start" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M30 34v-8h10M90 34v-8H80M30 66v8h10M90 66v8H80" fill="none" class="k-acc" stroke-width="5" stroke-linecap="round"/><path d="M52 38v24l20-12Z" class="f-acc"/></symbol>
<symbol id="ic-sol" viewBox="0 0 160 120">''' + BEAK(36, 10, 88, 100, 'f-solv') + ion(60, 56, 11, True) + ion(96, 52, 11, False) + ion(72, 86, 11, False) + ion(104, 84, 11, True) + '''</symbol>
<symbol id="ic-insol" viewBox="0 0 160 120">''' + BEAK(36, 10, 88, 100, 'f-solv') + HEAP + '''</symbol>
<symbol id="ic-rules" viewBox="0 0 160 120">''' + TBL(2) + '''</symbol>
<symbol id="ic-ppt" viewBox="0 0 160 120">''' + BEAK(36, 10, 88, 100, 'f-solv') + SQ([(60,88),(74,88),(88,88),(67,74),(81,74)]) + SQ([(66,46),(90,58)], 10) + '''<path d="M70 20v14M64 28l6 8 6-8M94 20v14M88 28l6 8 6-8" fill="none" class="k-ink" stroke-width="4" stroke-linecap="round"/></symbol>
<symbol id="ic-dr" viewBox="0 0 160 120">''' + ion(22, 30, 13, True) + ion(48, 30, 13, False) + ion(110, 30, 13, True) + ion(136, 30, 13, False) + '''<path d="M48 48L110 82M110 48L48 82" fill="none" class="k-ink" stroke-width="4" stroke-linecap="round"/>''' + ion(22, 96, 13, True) + ion(136, 96, 13, False) + ion(110, 96, 13, True) + ion(48, 96, 13, False) + '''</symbol>
<symbol id="ic-spec" viewBox="0 0 160 120">''' + BEAK(36, 10, 88, 100, 'f-solv') + SQ([(66,88),(80,88),(94,88),(73,74),(87,74)]) + ion(58, 48, 12, True) + ion(104, 44, 12, False) + '''</symbol>
<symbol id="ic-net" viewBox="0 0 160 120">''' + ion(22, 60, 15, True) + '<path d="M40 60h12M46 54v12" class="k-ink" stroke-width="4" stroke-linecap="round"/>' + ion(70, 60, 15, False) + '<path d="M92 60h22M106 52l9 8-9 8" fill="none" class="k-ink" stroke-width="4" stroke-linecap="round"/>' + SQ([(122,50),(136,50),(122,64),(136,64)]) + '''</symbol>
<symbol id="ic-hard" viewBox="0 0 160 120"><path d="M20 16h52v14H52v12" fill="none" class="k-ink" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>''' + BEAK(36, 40, 88, 72, 'f-solv') + ion(62, 80, 11, True) + ion(98, 76, 11, True) + ion(80, 98, 10, True) + '''</symbol>
<symbol id="ic-m1" viewBox="0 0 160 120">''' + TBL(1) + '''</symbol>
<symbol id="ic-m2" viewBox="0 0 160 120">''' + BEAK(36, 10, 88, 100, 'f-solv') + SQ([(60,88),(74,88),(88,88),(67,74),(81,74)]) + '''<path d="M64 6v22M58 22l6 8 6-8M96 6v22M90 22l6 8 6-8" fill="none" class="k-ink" stroke-width="4" stroke-linecap="round"/></symbol>
<symbol id="ic-m3" viewBox="0 0 160 120"><path d="M10 34h140v10C140 104 20 104 10 44Z" class="f-card2 k-ink" stroke-width="4"/><path d="M24 54h112" class="k-ink" stroke-width="2"/><rect x="22" y="50" width="116" height="8" rx="4" class="f-ppt k-ink" stroke-width="2"/></symbol>
</defs></svg>'''

S = []
DQ1 = 'Soap scum and scale form from ions dissolved in hard water.'
DQ2 = 'Which ions, and could you have predicted the solids before they formed?'
DQ = f'{DQ1} {DQ2}'
COVERQ = 'Mix two clear solutions. Will a solid form? Could you predict it?'
# ---------- 1 cover (a neutral question: the page's driving question would answer slide 3's prediction; plan call 13)
S.append(slide('s01','t-cover','Solubility rules and precipitates','Lesson 8.5','Reading §8.5',f'''    <div class="card dq reg"><p class="tag">Question</p><p>{COVERQ}</p></div>
    <div class="r800">
      <div class="key">{use('ic-next','Next button',vb='0 0 120 100')}<b>Next</b><span>next step</span></div>
      <div class="key">{use('ic-back','Back button',vb='0 0 120 100')}<b>Back</b><span>one step back</span></div>
      <div class="key">{use('ic-blank','Blank button',vb='0 0 120 100')}<b>Blank</b><span>zoom part by part<br>twice fast: blank</span></div>
      <div class="key">{use('ic-start','Start button',vb='0 0 120 100')}<b>Start</b><span>full screen</span></div>
    </div>''',
 '<b>Driving question.</b> The page\'s question: "' + DQ + '" It first appears on slide 3, after the prediction, since its first sentence answers it; the cover asks a neutral question. Slides 6 to 18 answer it; the exit ticket (slide 24) argues it. '
 '<b>Order.</b> Unit 8: 8.1 water as a solvent; 8.2 which solutions conduct; 8.3 how much dissolves; 8.4 how fast; 8.5 which solids form; 8.6 concentration. '
 '<b>Periods.</b> Period 1 (slides 1 to 13): Table 4.1, its exceptions, and whether mixing two solutions makes a solid (8.5.1, 8.5.2). Period 2 (slides 14 to 26): net ionic equations and spectators, the mass of a precipitate, hard water, practice, the checkpoints and the exit ticket (8.5.3, 8.5.4). '
 '<b>What comes first.</b> Unit 4 (ions, charges, formulas balanced by charge, polyatomic ions), Unit 6 (double replacement, 6.2; precipitation, 6.3; mass from a balanced equation) and Lesson 8.2 (a soluble ionic compound is a strong electrolyte). '
 '<b>Models.</b> Every particle picture is a model or a sketch, and its caption says what it leaves out. The well plate follows Table 4.1, not measurements. '
 '<b>Safety for the whole deck.</b> ' + SAFE + ' '
 '<b>Honors.</b> The page\'s Honors box ("The solubility product, K_sp") is in slide 17\'s notes only: never on screen, never assessed. '
 '<b>Boundaries.</b> No K_sp on a slide, no molarity (8.6), no rates (8.4), no solubility curves (8.3); scale is never drawn as a double replacement. '
 '<b>Sources.</b> OpenStax Chemistry 2e 4.2 (Table 4.1, Example 4.3), 1.2, 2.7, 11.5, Appendix J; OpenStax Organic Chemistry 27.2; Hem 1985, USGS WSP 2254; USGS Water Science School; USGS WRIR 02-4045; San Antonio Water System 2012 report; PubChem; Shannon radii. '
 '<b>Clicker.</b> Logitech R800: Next = PageDown, Back = PageUp (while zoomed: exit the zoom), Start/stop = F5 then Escape, Blank = period. Blank zooms one part of the slide per press, animation first; '
 'the press after the last part exits; two fast presses on an unzoomed slide blank the screen. Mouse: click an option to mark it right or wrong; click the slide number or the section label for the slide list. '
 'Laptop: N notes, O overview, T theme, Ctrl+P run-sheet.',
 [dict(note='Two periods. Read the question on the card aloud; students copy it. Show the four clicker buttons once, so a zoom or a blank screen is on purpose.')]))
# ---------- 2 hook: who may ride? (the deck's own everyday model; no chemistry; plan call 4)
HL = [('A sign at a water slide gives a rule, then an exception.', None), ('Three riders wait. They are 52 in, 44 in and 50 in tall.', 'the riders'),
      ('Who may ride? Who must wait?', 'predict'), ('Two may ride. The 44 in rider must wait.', 'the call'), ('Which part of the sign decided for that rider?', 'prompt')]
S.append(slide('s02','t-hook','Who may ride?','Hook','Reading §8.5 (an everyday model)',f'''    {sim('s02-sim','ride','The stairs of a water slide with a sign at their foot: Everyone may ride. Except: riders under 48 inches. Beside it a height post with a mark at 48 inches. Then three riders stand beside the post, 52, 44 and 50 inches tall. Then chips under them: may ride, must wait, may ride.')}
    <div class="card band fband" id="s02-band"><div class="stack">
''' + '\n'.join(f'      <p class="line" id="s02-l{k}"{(" data-label=" + js(l)) if l else ""}>{t}</p>' for k, (t, l) in enumerate(HL)) + '''
    </div></div>''',
 'No chemistry yet: the deck\'s own everyday model (plan call 4). A rule with one exception, that three riders meet. Take answers and do not sum up: the card "Like the water slide\'s sign" waits for slide 8. '
 'The model\'s limit, for a question: people write a sign; Table 4.1 comes from what chemists observed for many compounds.',
 [dict(show='s02-l0',stage='s02-sim:sign',focus='s02-sim',note='A sign at a water slide: "Everyone may ride." Then its exception: "Except: riders under 48 in." Point to the mark on the height post.'),
  dict(hide='s02-l0',show='s02-l1',stage='s02-sim:kids',note='Three riders wait: 52 in, 44 in and 50 in tall. Each stands beside the post.'),
  dict(hide='s02-l1',show='s02-l2',note='Prediction: who may ride? Who must wait? Collect two answers; do not judge.'),
  dict(hide='s02-l2',show='s02-l3',stage='s02-sim:call',note='The calls: two may ride. The 44 in rider must wait: the head is below the 48 in mark.'),
  dict(hide='s02-l3',show='s02-l4',note='Ask: which part of the sign decided for that rider? Take answers and do not sum up; slide 8 returns to the sign.')]))
# ---------- 3 launch: rings and crusts
LL = [('A ring of scum around a bathtub.', None), ('A crust of scale on a water heater\'s element.', 'the heater')]
S.append(slide('s03','t-launch','Rings and crusts','Launch','Reading §8.5 opener',f'''    {sim('s03-sim','home','An illustration of an empty bathtub from the side, a thin ring of soap scum on its inner wall. Then beside it a home water heater cut open: a tall tank of water, the cold and hot water pipes through its top, an electric heating element through its side wall, with a crust of scale on the element.')}
    <div class="card band fband" id="s03-band"><div class="stack">
''' + '\n'.join(f'      <p class="line" id="s03-l{k}"{(" data-label=" + js(l)) if l else ""}>{t}</p>' for k, (t, l) in enumerate(LL)) + f'''
    </div>
    {mcaps('s03-sim', [0], 's03-band')}</div>
    <div class="qrow" id="s03-pr" data-label="predict, write 60 s"><div class="card"><p class="big">Both are solids. Where could they have come from?</p><ol class="frames"><li>I think the solids came from {GAP} because {GAP}.</li></ol></div><div class="timer"></div></div>
    <div class="card reg" id="s03-tp" data-label="San Antonio Water System"><p class="tag">San Antonio Water System, 2012 report</p><p>Total hardness: 198 to 316 mg/L as calcium carbonate.</p><p>The USGS calls anything above 180 mg/L very hard.</p></div>
    <div class="card dq reg" id="s03-dq" data-label="driving question"><p>{DQ1}<br>{DQ2}</p></div>''',
 'The page\'s opener: "Much of San Antonio\'s water comes from the Edwards Aquifer, which is limestone. The San Antonio Water System tested its main system\'s water in 2011. It found a total hardness of 198 to 316 mg/L, counted as calcium carbonate. The U.S. Geological Survey calls anything above 180 mg/L very hard. In hard water, soap leaves a ring of scum around the tub. A water heater builds up a crust of scale. Both are solids. They formed from ions dissolved in the water." '
 'The report\'s tables are for tests made in 2011, main system; calcium 60.8 to 103 ppm. "As calcium carbonate" is explained on slide 18. Do not resolve the question; slides 18 and 24 answer it. Listen for "dirt" (' + mis(5) + ')',
 [dict(show='s03-l0',stage='s03-sim:tub',focus='s03-sim',note='An empty bathtub from the side, with a ring of scum on its inner wall. Ask: who has seen a ring like this?'),
  dict(hide='s03-l0',show='s03-l1',stage='s03-sim:heater',note='A home water heater, cut open: a tank of water, its two pipes through the top, an electric element through the side wall. A crust of scale sits on the element.'),
  dict(hide=['s03-sim','s03-band'],show='s03-pr',timer=60,note='Prediction with the starter: both are solids. Where could they have come from? Sixty seconds of writing. Collect two answers; do not correct. Listen for "dirt" (misconception 5).'),
  dict(hide='s03-pr',show='s03-tp',note='The San Antonio Water System\'s 2012 report, for tests in 2011: total hardness 198 to 316 mg/L as calcium carbonate. The USGS calls anything above 180 mg/L very hard.'),
  dict(hide='s03-tp',show='s03-dq',note='Read the driving question. Students copy it at the top of the notebook page. Do not answer it yet: slides 18 and 24 do.')]))
# ---------- 4 predict now (the anticipation guide ag1, ag3 and ag5 as A, B or C)
def pq(p, n, q, opts, lab, col=True):
    o = ''.join(f'<li class="opt"><b>{l}</b><span>{t}</span></li>' for l, t in zip('ABC', opts))
    return f'      <div class="card check" id="{p}" data-label="{lab}" data-mode="pick"><p class="tag">Question {n}</p><p class="q">{q}</p><ol class="opts{" col1" if col else ""}" data-lay="{"col" if col else "row"}">{o}</ol></div>'
Q1 = 'Do all ionic compounds dissolve in water?'
Q2 = 'Two clear salt solutions are mixed. Must a solid form?'
Q3 = 'What is soap scum?'
QO1 = ['Yes. Water pulls every ion apart.', 'No. Many barely dissolve.', 'Only if the water is hot.']
QO2 = ['Yes, always', 'No, never', 'Not always']
QO3 = ['A solid made from the soap itself', 'Dirt washed off the body', 'Limestone from the water']
S.append(slide('s04','t-routine pn','Predict now','Predict','Reading §8.5 Before you read',f'''    <div class="scale lbl"><span>A = 1 finger</span><span>B = 2 fingers</span><span>C = 3 fingers</span></div>
    <div class="pnq">
      <div class="stack top">
{pq('s04-q1',1,Q1,QO1,'question 1')}
{pq('s04-q2',2,Q2,QO2,'question 2',False)}
{pq('s04-q3',3,Q3,QO3,'question 3')}
      </div>
    </div>''',
 'No answers on this slide. Students keep their letters; slide 24 returns all three answers. The questions are the page\'s anticipation guide statements ag1, ag3 and ag5 as A, B or C; the options are the deck\'s own (the guide has statements only). '
 'ag2 ("Insoluble means that none of the compound dissolves at all.") is slide 6\'s check; ag4 ("Spectator ions take part in the reaction, since they are in the equation.") is slide 15.',
 [dict(show='s04-q1',note='Hands up: one finger A, two B, three C. Count and write the counts on the board. Do not react. A mouse click on an option only highlights it; there is no grading on this slide. Listen for "water pulls every ion apart" (misconception 1).'),
  dict(hide='s04-q1',show='s04-q2',note='Count hands. Listen for "yes, always" (misconception 2).'),
  dict(hide='s04-q2',show='s04-q3',note='Count hands. Listen for "dirt washed off the body" (misconception 5). Keep the three counts for slide 24.')]))
# ---------- 5 targets and words (eight word cards of the glossary's ten; plan call 10)
W = [('ic-sol','soluble','soluble','dissolves to a large extent'),
     ('ic-insol','insoluble','insoluble','so little dissolves that it is treated as none'),
     ('ic-rules','solubility rules','reglas de solubilidad','a table that sorts ionic compounds by their ions'),
     ('ic-ppt','precipitate','precipitado','a solid that forms when two solutions mix'),
     ('ic-dr','double-replacement reaction','reacción de doble sustitución','the cations trade partners: AB + CD → AD + CB'),
     ('ic-spec','spectator ion','ion espectador','in the solution, unchanged; it takes no part'),
     ('ic-net','net ionic equation','ecuación iónica neta','shows only what changes'),
     ('ic-hard','hard water','agua dura','holds a lot of dissolved Ca²⁺ and Mg²⁺')]
WIC = {'ic-sol':'a beaker of water with positive and negative ions spread through it','ic-insol':'a beaker of water with a heap of solid at the bottom','ic-rules':'a table with one row outlined',
       'ic-ppt':'a beaker of water with solid pieces falling to its bottom','ic-dr':'two pairs of ions, a positive and a negative each, trading partners',
       'ic-spec':'a beaker with a solid at the bottom and two ions dissolved above it','ic-net':'a positive ion plus a negative ion, an arrow, then a small solid',
       'ic-hard':'a tap over a beaker of water with three positive ions'}
wcs = [f'        <div class="wcard" id="s05-w{k+1}">{use(i,"Icon: "+WIC[i])}<p class="t">{t}</p><p class="es">{es}</p><p class="m">{m}</p></div>' for k,(i,t,es,m) in enumerate(W)]
IC1 = [('8.5.1','sort ionic compounds with the solubility rules.'),('8.5.2','predict whether mixing two solutions makes a solid.')]
IC2 = [('8.5.3','write a net ionic equation and name the spectators.'),('8.5.4','find the mass of a precipitate.'),('8.5.4','explain soap scum and scale in hard water.')]
ican = lambda i, tag, lab, L: f'''      <div class="card" id="{i}" data-label="{lab}"><p class="tag">{tag}</p><ul class="ican">
''' + '\n'.join(f'        <li><b>{a}</b><span>{b}</span></li>' for a, b in L) + '</ul></div>'
WG = [(0, 2), (2, 4), (4, 6), (6, 8)]
LEG = ('<span class="lg">Ions</span><span><i class="i-cat">+</i><span>positive ion: Ag⁺</span></span><span><i class="i-an">−</i><span>negative ion: Cl⁻</span></span><span class="lt">Atom colors show the element, not the charge.</span>'
       '<b class="br"></b><span class="lg">Amounts</span><span><i class="i-m">g</i>mass (g)</span><span><i class="i-mol">mol</i>moles (mol)</span><span><i class="i-e">mg/L</i>concentration (mg/L)</span><span><i class="i-t">°C</i>temperature (°C)</span>'
       '<b class="br"></b><span class="lg">Fills</span><span><b class="lsq f8-solv"></b>water</span><span><b class="lsq f8-ppt"></b>a solid that forms (s)</span>')
S.append(slide('s05','t-words','Targets and words','Targets','Reading §8.5 Vocabulary',f'''    <div class="stack">
{ican('s05-ican','I can: period 1','targets, period 1',IC1)}
{ican('s05-ican2','I can: period 2','targets, period 2',IC2)}
''' + '\n'.join(f'''      <div class="words w2" id="s05-w{'abcd'[q]}" data-label="words {a+1} and {b}">
{chr(10).join(wcs[a:b])}
      </div>''' for q, (a, b) in enumerate(WG)) + f'''
    </div>
    <div class="legend" id="s05-leg" data-label="color code">{LEG}</div>''',
 'The color code: Unit 8\'s, as Lesson 8.1 set it. A positive ion has a red-orange ring with "+", a negative ion a blue ring with "−"; atoms are filled by element, so the caption says "Atom colors show the element, not the charge." wherever ions are drawn. '
 'A mass in grams is brown (--warm), moles are in the accent color with "mol", a concentration in mg/L is violet (--e), a temperature in °C orange (--temp); each always carries its unit. Water is a pale blue fill. Every solid that forms is one neutral gray with a dark edge and the word "solid" or (s) near it; only lead(II) iodide is drawn yellow, as the reading states. '
 'The eight words are the glossary\'s, each meaning cut to 14 words or fewer, with the Spanish cognates. Two more are said where they come up: precipitation reaction (reacción de precipitación) on slide 10, complete ionic equation (ecuación iónica completa) on slide 15.',
 [dict(show='s05-ican',note='Read the two targets of period 1. Students copy 8.5.1 and 8.5.2. They rate themselves on slide 25.'),
  dict(hide='s05-ican',show='s05-ican2',note='Read the targets of period 2: 8.5.3 and the two parts of 8.5.4.'),
  dict(hide='s05-ican2',show='s05-wa',note='Choral reading: English term, then the Spanish cognate. Soluble: dissolves to a large extent. Insoluble: so little dissolves that it is treated as none.'),
  dict(hide='s05-wa',show='s05-wb',note='Solubility rules: a table that sorts ionic compounds by their ions. Precipitate: a solid that forms when two solutions mix.'),
  dict(hide='s05-wb',show='s05-wc',note='Double-replacement reaction: the cations trade partners, AB + CD → AD + CB (Unit 6). Spectator ion: in the solution, unchanged; it takes no part.'),
  dict(hide='s05-wc',show='s05-wd',note='Net ionic equation: shows only what changes. Hard water: holds a lot of dissolved Ca²⁺ and Mg²⁺.'),
  dict(show='s05-leg',note='Color code: ions by their rings and signs; grams brown, moles in the accent color, mg/L violet, degrees Celsius orange, each with its unit. Water pale blue; a solid that forms gray with a dark edge.')]))
# ---------- 6 three solids in water (wide; the tubes over b11; the rule card and the cards cover it; the check alone)
S.append(slide('s06','t-concept wide','Three solids in water','Solubility','Reading §8.5.1',f'''    {sim('s06-sim','tubes','A drawing of three test tubes upright in a rack, each two-thirds full of water at 25 degrees Celsius: sodium chloride, calcium sulfate and silver chloride, each with the same small scoop of solid on its bottom. Then the sodium chloride tube turns clear; the other two keep their solid. Then chips with the amounts that dissolve: about 36 grams in 100 grams of water; about 0.2 grams in 100 grams of water, or about 2.1 grams in a liter; about 0.002 grams in a liter; a bracket joins the two per-liter values: about 1,000 times more.')}
{band('s06-row','b11',caps('s06',[('Three tubes of water. Each gets the same small scoop of a solid.','three tubes'),('Shake each tube. Which solids will dissolve?','predict'),
  ('Sodium chloride dissolves. The other two stay at the bottom.','shake'),('Each amount dissolves at 25 °C.','the amounts')]),'s06-sim')}
{cover('s06-cv',rulecard('s06-rule',['Soluble: it dissolves to a large extent.','Insoluble: so little dissolves that it is treated as none.']),'rule')}
{cover('s06-cv2',card('s06-c1','A cutoff','Insoluble is a cutoff, not zero. A little still dissolves.','a cutoff'),'card')}
{cover('s06-cv3',card('s06-c2','Why','In silver chloride, the pull between the ions tends to win over the water\'s.','why'),'card')}
{cover('s06-cq',check('s06','Silver chloride is insoluble in water. What does that mean?',
  ['None of it dissolves at all.','It dissolves only in hot water.','Very little: about 0.002 g in a liter.'],True,
  'C. Insoluble is a cutoff. So little dissolves that it is treated as none.','C',
  ['A little does dissolve, about 0.002 g per liter. Insoluble is not zero.','Insoluble tells how little dissolves, not a temperature it needs.','Right. Insoluble is a cutoff. So little dissolves that it is treated as none.']),'check','pcover pchk')}''',
 'The reading\'s §8.5.1, "Which solids stay out of solution" (a neutral title here: the reading\'s answers Predict now question 1; plan call 6): "Table salt dissolves in water. The water pulls its Na⁺ and Cl⁻ ions apart (Lesson 8.1). Many ionic compounds do not dissolve. Limestone is mostly calcium carbonate, an ionic compound. A whole aquifer of it sits in water. In crystals like calcium carbonate and silver chloride, the pull between the ions tends to win over the pull of the water. Very little dissolves." '
 '"Insoluble is a cutoff, not zero. About 0.002 g of silver chloride dissolves in a liter of water at 25 °C. The rules also call calcium sulfate insoluble. About 2.1 g of it dissolves per liter at 25 °C, counted as CaSO₄ (from Hem, 1985). That is about a thousand times more than silver chloride. It is still only about 0.2 g per 100 g of water. 100 g of water holds about 36 g of sodium chloride (Lesson 8.3)." PubChem gives 1.93 mg of silver chloride per liter. '
 'Silver chloride is a white solid that darkens in light (PubChem); early photography was based on its breakdown in light (OpenStax, 1.2). The tubes are a drawing, not a student lab. ' + mis(1) + ' ' + mis(3) + ' Predict now question 1 is answered here. '
 'The check is u85-r1; the bank\'s fourth option, said: "It dissolves fully, but much more slowly than table salt" is a rate (Lesson 8.4): insoluble means very little dissolves, however long you wait.',
 [dict(show=['s06-sim','s06-row','s06-p0'],stage='s06-sim:shake/still',focus='s06-sim',note='Three tubes of water at 25 °C: sodium chloride, calcium sulfate and silver chloride. Each gets the same small scoop of solid.'),
  dict(show='s06-p1',note='Prediction: shake each tube. Which solids will dissolve? Students write the names. Collect two answers; do not judge. Listen for "all of them" (misconception 1).'),
  dict(show='s06-p2',stage='s06-sim:shake',note='Sodium chloride dissolves: its tube turns clear. The other two stay at the bottom.'),
  dict(hide=['s06-sim','s06-row'],show=['s06-cv','s06-rule'],note='Students copy the rule card: soluble, it dissolves to a large extent. Insoluble, so little dissolves that it is treated as none.'),
  dict(hide='s06-cv',show=['s06-sim','s06-row','s06-p3'],stage='s06-sim:amounts',focus='s06-sim',note='Each amount dissolves at 25 °C: about 36 g of sodium chloride in 100 g of water; calcium sulfate about 0.2 g in 100 g, or about 2.1 g in a liter; silver chloride about 0.002 g in a liter. 2.1 g is about 1,000 times 0.002 g.'),
  dict(hide=['s06-sim','s06-row'],show=['s06-cv2','s06-c1'],note='Insoluble is a cutoff, not zero. A little still dissolves. Listen for "none dissolves" (misconception 3).'),
  dict(hide='s06-cv2',show=['s06-cv3','s06-c2'],note='Why: in crystals like silver chloride, the pull between the ions tends to win over the pull of the water. Very little dissolves.'),
  dict(hide='s06-cv3',show=['s06-cq','s06-check'],note='Hands up for A, B or C. The check stands alone.'),
  dict(show='s06-ans',hide='s06-q',cls={'s06-c':'right','s06-check':'done'},note='The question steps back for the answer line. ' + ans_note('C','very little: about 0.002 g in a liter. Insoluble is a cutoff: so little dissolves that it is treated as none.',[('A','none of it dissolves','a little does dissolve, about 0.002 g per liter; insoluble is not zero.'),('B','only in hot water','insoluble tells how little dissolves, not a temperature it needs.')]))]))
# ---------- Table 4.1 (slides 7 to 9): the lesson sheet's rows word for word (sims.js ROWIONS, ROWEX; the table has no title)
T41 = [('Soluble','NH₄⁺; group 1 cations: Li⁺, Na⁺, K⁺, Rb⁺, Cs⁺','none'),
       ('Soluble','Cl⁻, Br⁻, I⁻','compounds with Ag⁺, Hg₂²⁺, and Pb²⁺'),
       ('Soluble','F⁻','compounds with group 2 metal cations, Pb²⁺, and Fe³⁺'),
       ('Soluble','C₂H₃O₂⁻, HCO₃⁻, NO₃⁻, ClO₃⁻','none'),
       ('Soluble','SO₄²⁻','compounds with Ag⁺, Ba²⁺, Ca²⁺, Hg₂²⁺, Pb²⁺ and Sr²⁺'),
       ('Insoluble','CO₃²⁻, CrO₄²⁻, PO₄³⁻, S²⁻','compounds with group 1 cations and NH₄⁺'),
       ('Insoluble','OH⁻','compounds with group 1 cations and Ba²⁺')]
def t41(p, rows=range(1, 8)):
    # each row a zoom unit (the runtime zooms a .tbl row by row); row k is tr#p-tk, its exceptions cell td#p-xk
    tr = '\n'.join(f'          <tr id="{p}-t{k}"><td>{T41[k-1][0]}</td><td>{T41[k-1][1]}</td><td id="{p}-x{k}">{T41[k-1][2]}</td></tr>' for k in rows)
    return f'''      <table class="tbl t41" id="{p}-tbl" data-label="Table 4.1">
        <thead><tr><th></th><th>Contain these ions</th><th>Exceptions</th></tr></thead>
        <tbody>
{tr}
        </tbody></table>'''
def t41band(p, rows):
    cs = ''.join(f'\n        <p class="caprow{(" " + c) if c else ""}" id="{i}" data-label={js(lab)}>{t}</p>' for i, t, lab, c in rows)
    return f'      <div class="t41band" id="{p}-row" data-label="caption"><div class="stack">{cs}\n      </div></div>'
OFF = lambda p, ks, v='off': {f'{p}-t{k}': v for k in ks}
# ---------- 7 Table 4.1 (the table in the picture's place; the rule cards cover it; the check under the kept rows)
S.append(slide('s07','t-concept wide','Table 4.1','Solubility rules','Reading §8.5.1',f'''{cover('s07-cv',rulecard('s07-rule',['The solubility rules sort ionic compounds by their ions.','This course uses OpenStax Table 4.1.']),'rule')}
{cover('s07-cv2',rulecard('s07-rule2',['Look at the cation first.','Compounds of NH₄⁺ and group 1 always dissolve.']),'rule')}
    <div class="t41col" id="s07-col" data-label="Table 4.1">
{t41('s07')}
{t41band('s07',caps('s07',[('Five rows dissolve. Two rows do not. Most rows list exceptions.','the rows'),('The table lists phosphates as insoluble. Does K₃PO₄ dissolve?','predict'),
  ('NH₄⁺ and group 1: Li⁺, Na⁺, K⁺, Rb⁺, Cs⁺. No exceptions.','row 1'),('K₃PO₄: K⁺ is in group 1, so it dissolves. The row lists group 1 as an exception too.','I do','c40')]))}
{check('s07','Which carbonate is soluble in water?',['CaCO₃','Na₂CO₃','ZnCO₃'],False,
  'B. Carbonates do not dissolve, except with group 1 and NH₄⁺. Na⁺ is in group 1.','B',
  ['Ca²⁺ is not a carbonate exception. CaCO₃ is insoluble.','Right. Carbonates do not dissolve, except with group 1 and NH₄⁺. Na⁺ is in group 1.','Zn²⁺ is not a carbonate exception. ZnCO₃ is insoluble.'])}
    </div>''',
 'The reading\'s §8.5.1, "The solubility rules": "You cannot see a compound\'s solubility in its formula. But chemists have found patterns. OpenStax gathers them in its Table 4.1. These are the solubility rules this course uses. They come from what has been observed for many ionic compounds. Each row names some ions and the exceptions to its rule." OpenStax: "For purposes of predicting the identities of solids formed by precipitation reactions, one may simply refer to patterns of solubility that have been observed for many ionic compounds." '
 'The table has no title, so it is named by its number. Hg₂²⁺ is mercury(I). A polyatomic ion stays whole: in Ca(NO₃)₂ the nitrate row decides. The table has no row for perchlorate or for stearate (slide 18): "Where the table has no row, it cannot decide. Another source is needed." '
 'The reading\'s own example, sodium carbonate, is the check, so the I do uses u85-r3\'s potassium phosphate. u85-r2, said: of K₂CO₃, NH₄Cl, Ca(NO₃)₂ and FeS, only FeS, iron(II) sulfide, is insoluble. The check is u85-s2; the dropped option, said: Ag₂CO₃ (Ag⁺ is not a carbonate exception: insoluble).',
 [dict(show=['s07-cv','s07-rule'],note='The rule first, a definition. Students copy it: the solubility rules sort ionic compounds by their ions. This course uses OpenStax Table 4.1.'),
  dict(hide='s07-cv',show=['s07-col','s07-tbl','s07-row','s07-p0'],note='Table 4.1, row for row. Five rows dissolve; the two at the bottom do not. Most rows list exceptions; rows 1 and 4 list none. Students find their printed copy.'),
  dict(show='s07-p1',note='Prediction: the table lists phosphates as insoluble. Does K₃PO₄ dissolve? Hands up for yes, then no.'),
  dict(hide='s07-col',show=['s07-cv2','s07-rule2'],note='Students copy the rule card: look at the cation first. Compounds of NH₄⁺ and group 1 always dissolve, whatever the anion.'),
  dict(hide='s07-cv2',show=['s07-col','s07-p2'],cls={'s07-t1':'hl'},note='Row 1, outlined: NH₄⁺ and the group 1 cations Li⁺, Na⁺, K⁺, Rb⁺, Cs⁺. No exceptions.'),
  dict(show='s07-p3',cls={'s07-t6':'hl'},note='I do: K₃PO₄. K⁺ is in group 1, so it dissolves. The phosphate row, outlined too, lists group 1 as an exception: the rows agree.'),
  dict(hide=['s07-row'],show='s07-check',cls=dict(OFF('s07',[2,3,4,5,7]),**{'s07-t1':'','s07-t6':''}),note='Hands up for A, B or C. The table keeps its header, row 1 and the carbonate row.'),
  dict(show='s07-ans',hide='s07-q',cls={'s07-b':'right','s07-check':'done'},note='The question steps back for the answer line. ' + ans_note('B','Na₂CO₃. Carbonates do not dissolve, except with group 1 and NH₄⁺; Na⁺ is in group 1.',[('A','CaCO₃','Ca²⁺ is not a carbonate exception, so CaCO₃ is insoluble.'),('C','ZnCO₃','Zn²⁺ is not a carbonate exception, so ZnCO₃ is insoluble.')]))]))
# ---------- 8 read the exceptions (the table; the rule card first; the card covers it; the check under the kept rows)
S.append(slide('s08','t-concept wide','Read the exceptions','Solubility rules','Reading §8.5.1',f'''{cover('s08-cv',rulecard('s08-rule',['Otherwise, find the anion\'s row. Then check its exceptions.','An exception flips the answer.']),'rule')}
{cover('s08-cv2',card('s08-c1','Like the water slide\'s sign','Like the water slide\'s sign: read the rule, then its exceptions.','like the sign'),'card')}
    <div class="t41col" id="s08-col" data-label="Table 4.1">
{t41('s08')}
{t41band('s08',caps('s08',[('PbSO₄: Pb²⁺ is not in group 1. The sulfate row decides.','I do'),('Sulfates tend to dissolve. Does PbSO₄?','predict'),('Pb²⁺ is an exception. PbSO₄ is insoluble.','the exception'),
  ('Mg(OH)₂: which row decides? Is Mg²⁺ an exception?','we do'),('Hydroxides do not dissolve. Mg²⁺ is not an exception: insoluble.','the hydroxide row')]))}
{check('s08','Which iodide is insoluble in water?',['AgI','KI','NH₄I'],False,
  'A. Iodides dissolve, except with Ag⁺, Hg₂²⁺ and Pb²⁺.','A',
  ['Right. Iodides dissolve, except with Ag⁺, Hg₂²⁺ and Pb²⁺.','K⁺ is a group 1 cation, so KI dissolves.','Compounds of NH₄⁺ dissolve.'])}
    </div>''',
 'The reading\'s §8.5.1, "The solubility rules": "To use the table, first look at the cation. Table 4.1 lists compounds of NH₄⁺ and of the group 1 cations (Li⁺, Na⁺, K⁺, Rb⁺, Cs⁺) as soluble. It lists no exceptions. So sodium carbonate dissolves, though most carbonates do not. Otherwise, find the anion\'s row. Then check whether the cation is one of that row\'s exceptions. An exception flips the row\'s answer. Sulfates tend to dissolve. But barium sulfate is an exception, so it is insoluble." '
 'The page\'s we1 check: "Always read the exceptions before answering. "Sulfates dissolve" alone would give the wrong answer." For fast finishers, we3: (NH₄)₃PO₄ is soluble: compounds of NH₄⁺ dissolve, and the phosphate row agrees. Lead compounds appear in this course only in data and items. '
 'The check is u85-s1; the dropped option, said: NaI (Na⁺ is a group 1 cation, so NaI dissolves).',
 [dict(show=['s08-cv','s08-rule'],note='The rule first, a method. Students copy it: otherwise, find the anion\'s row. Then check its exceptions. An exception flips the answer.'),
  dict(hide='s08-cv',show=['s08-col','s08-tbl','s08-row','s08-p0'],cls={'s08-t5':'hl'},note='I do, the page\'s we1: PbSO₄. Pb²⁺ is not NH₄⁺ or group 1, so the anion\'s row decides: the sulfate row, outlined.'),
  dict(show='s08-p1',note='Prediction: sulfates tend to dissolve. Does PbSO₄? Hands up for yes, then no.'),
  dict(show='s08-p2',cls={'s08-x5':'hlc'},note='Read the exceptions cell, now filled: Ag⁺, Ba²⁺, Ca²⁺, Hg₂²⁺, Pb²⁺ and Sr²⁺. Pb²⁺ is an exception, so PbSO₄ is insoluble.'),
  dict(hide='s08-col',show=['s08-cv2','s08-c1'],note='Back to the water slide on slide 2: read the rule, then its exceptions. The 44 in rider met the exception.'),
  dict(hide='s08-cv2',show=['s08-col','s08-p3'],cls={'s08-t5':'','s08-x5':''},note='We do, the page\'s we2: Mg(OH)₂. Students say which row decides, and whether Mg²⁺ is an exception, before the press.'),
  dict(show='s08-p4',cls={'s08-t7':'hl'},note='The hydroxide row, outlined: hydroxides do not dissolve, except with group 1 and Ba²⁺. Mg²⁺ is not an exception: insoluble.'),
  dict(hide=['s08-row'],show='s08-check',cls=dict(OFF('s08',[3,4,5,6]),**{'s08-t7':'off'}),note='Hands up for A, B or C. The table keeps its header, row 1 and the halide row.'),
  dict(show='s08-ans',hide='s08-q',cls={'s08-a':'right','s08-check':'done'},note='The question steps back for the answer line. ' + ans_note('A','AgI. Iodides dissolve, except with Ag⁺, Hg₂²⁺ and Pb²⁺.',[('B','KI','K⁺ is a group 1 cation, so KI dissolves.'),('C','NH₄I','compounds of NH₄⁺ dissolve.')]))]))
# ---------- 9 calcium compounds (the table's kept rows beside the formula card; the check under the rows its options need)
CAF = [('Ca(NO₃)₂','soluble',4,'Ca(NO₃)₂: soluble. Nitrates have no exceptions.'),('CaSO₄','insoluble',5,'CaSO₄: insoluble. Ca²⁺ is a sulfate exception.'),
       ('CaCO₃','insoluble',6,'CaCO₃: insoluble. Ca²⁺ is not a carbonate exception.'),('Ca₃(PO₄)₂','insoluble',6,'Ca₃(PO₄)₂: insoluble. The same row decides.')]
caf = '\n'.join(f'          <li id="s09-f{k+1}"><span class="fchip">{f}</span><span class="fv" id="s09-v{k+1}">{v}</span></li>' for k, (f, v, r, t) in enumerate(CAF))
S.append(slide('s09','t-concept wide','Calcium compounds','Solubility rules','Reading §8.5.1',f'''    <div class="t41col" id="s09-col" data-label="Table 4.1">
      <div class="t41row">
        <div class="t41w">
{t41('s09',[1,2,4,5,6])}
        </div>
        <div class="card fcard" id="s09-fc" data-label="four formulas"><p class="tag">Four calcium compounds</p><ol class="flist">
{caf}
        </ol></div>
      </div>
{t41band('s09',caps('s09',[('Hard water holds Ca²⁺. Which calcium compounds dissolve?','calcium'),('Which of the four dissolve?','predict')] + [(t, f) for f, v, r, t in CAF]))}
{check('s09','A student says every calcium compound is insoluble, since limestone is calcium carbonate. Which compound shows this is wrong?',
  ['CaCO₃','CaSO₄','CaCl₂'],False,
  'C. Chlorides dissolve, except with Ag⁺, Hg₂²⁺ and Pb²⁺. CaCl₂ is soluble.','C',
  ['Calcium carbonate is insoluble. That agrees with the student.','Ca²⁺ is a sulfate exception: insoluble. That agrees with the student.','Right. Chlorides dissolve, except with Ag⁺, Hg₂²⁺ and Pb²⁺. CaCl₂ is soluble.'])}
    </div>''',
 'The reading\'s §8.5.1, "The solubility rules", applied to calcium. The page\'s we6: "Calcium is in hard water, but not every calcium compound is insoluble." Calcium sulfate is called insoluble, yet about 2.1 g dissolves in a liter (slide 6). '
 'Calcium chloride is kept off the formula card, so the check asks for a row not yet read on this slide. For fast finishers, u85-r4: of MgSO₄, SrSO₄, Ag₂SO₄ and PbSO₄, only MgSO₄ is soluble (Mg²⁺ is not a sulfate exception). '
 'The check is u85-r12; the dropped option, said: Ca₃(PO₄)₂, which is on the formula card and agrees with the student. The options show the formulas only, so they stand in one row under the table, as on slides 7 and 8; say each name: calcium carbonate, calcium sulfate, calcium chloride.',
 [dict(show=['s09-col','s09-tbl','s09-fc','s09-row','s09-p0'],note='Hard water holds Ca²⁺ (slide 3). The table\'s header, row 1, and the chloride, nitrate, sulfate and carbonate rows, beside four calcium compounds.'),
  dict(show='s09-p1',note='Prediction: which of the four dissolve? Students write each formula with soluble or insoluble.'),
  dict(show=['s09-p2','s09-v1'],cls={'s09-t4':'hl','s09-f1':'done'},note='Students name the row before the press. Ca(NO₃)₂: the nitrate row decides, and it has no exceptions: soluble.'),
  dict(show=['s09-p3','s09-v2'],cls={'s09-t4':'','s09-t5':'hl','s09-f2':'done'},note='CaSO₄: the sulfate row lists Ca²⁺ as an exception: insoluble. About 2.1 g still dissolves in a liter (slide 6).'),
  dict(show=['s09-p4','s09-v3'],cls={'s09-t5':'','s09-t6':'hl','s09-f3':'done'},note='CaCO₃: carbonates do not dissolve, and Ca²⁺ is not one of their exceptions: insoluble. Limestone is mostly calcium carbonate.'),
  dict(show=['s09-p5','s09-v4'],cls={'s09-f4':'done'},note='Ca₃(PO₄)₂: the same row, carbonates, chromates, phosphates and sulfides, decides: insoluble.'),
  dict(hide=['s09-fc','s09-row'],show='s09-check',cls=dict(OFF('s09',[4]),**{'s09-t6':''}),note='Hands up for A, B or C. The formula card steps back; the table keeps its header, row 1 and the chloride, sulfate and carbonate rows.'),
  dict(show='s09-ans',hide='s09-q',cls={'s09-c':'right','s09-check':'done'},note='The question steps back for the answer line. ' + ans_note('C','CaCl₂, calcium chloride. Chlorides dissolve, except with Ag⁺, Hg₂²⁺ and Pb²⁺, so CaCl₂ is soluble.',[('A','CaCO₃, calcium carbonate','it is insoluble, which agrees with the student.'),('B','CaSO₄, calcium sulfate','Ca²⁺ is a sulfate exception: insoluble, which agrees with the student.')]) + ' Then say the summing line: calcium ions stay dissolved with chloride or nitrate. With carbonate, they form a solid. Back to slide 3.')]))
# ---------- 10 mixing two solutions (wide; the rule card first; the beakers over b12; the rule card; the cards; the check alone)
S.append(slide('s10','t-concept wide','Mixing two solutions','Precipitates','Reading §8.5.2',f'''{cover('s10-cv',rulecard('s10-rule',['Mix two ionic solutions, and four kinds of ions meet.','The cations can trade partners.']),'rule')}
    {sim('s10-sim','mix','A model: two beakers of water side by side, silver nitrate solution with three silver ions and three nitrate ions, and potassium chloride solution with three potassium ions and three chloride ions. Then both in one larger beaker, the twelve ions spread among each other: four kinds of ions. Then the three silver ions and three chloride ions move together into a small block on the beaker floor: silver chloride, a white solid. The potassium and nitrate ions stay where they were.')}
{band('s10-row','b12',caps('s10',[('Silver nitrate: Ag⁺ and NO₃⁻. Potassium chloride: K⁺ and Cl⁻.','two solutions'),('Pour them together. What will you see? ' + CUE,'predict'),
  ('Four kinds of ions meet in one beaker.','poured'),('Ag⁺ and Cl⁻ join. A white solid forms: silver chloride.','the solid')]),'s10-sim',(0,1))}
{cover('s10-cv2',rulecard('s10-rule2',['A solid that forms when two solutions mix is a precipitate.']),'rule')}
{cover('s10-cv3',bigcard('s10-c1',['The new pairs: AgCl and KNO₃. Check each in Table 4.1.','AgCl: a chloride exception, insoluble. KNO₃: soluble.'],'the new pairs','The new pairs'),'card')}
{cover('s10-cv4',eqcard('s10-e1','The equation',[EQ('AgNO₃(aq) + KCl(aq) → AgCl(s) + KNO₃(aq)')],'the equation',['(s) marks the solid. (aq) means dissolved in water.']),'card')}
{cover('s10-cq',check('s10','Silver nitrate and potassium iodide solutions are mixed. What are the products?',
  ['AgI(s) and KNO₃(aq)','AgI(aq) and KNO₃(s)','AgK(s) and INO₃(aq)'],True,
  'A. AgI is an exception to the iodide rule. KNO₃ dissolves.','A',
  ['Right. AgI is an exception to the iodide rule. KNO₃ dissolves.','Nitrates and group 1 compounds dissolve. AgI is the insoluble one.','A cation pairs with an anion, never with another cation.'],cue=True),'check','pcover pchk')}''',
 'The reading\'s §8.5.2, "Predicting a precipitate" (a neutral title here; plan call 6): "A soluble ionic compound in water is a strong electrolyte. Its ions move about separately (Lesson 8.2). Mix two such solutions, and four kinds of ions are in one beaker. In a double-replacement reaction, the cations trade partners (Unit 6): AB + CD → AD + CB. Whether anything happens depends on the new pairs." '
 'OpenStax: "One merely needs to identify all the ions present in the solution and then consider if possible cation/anion pairing could result in an insoluble compound." Say the term once: a precipitation reaction (reacción de precipitación). The model leaves the water out; nitrate is drawn whole, one N with three O, about the size of a chloride disc (a drawing choice: the reading gives no radius for nitrate). '
 + KEEP + ' Safety: ' + SAFE + ' This is a drawing, not a student lab. The check is u85-s3; the dropped option, said: "No products: no reaction" (AgI is insoluble, so it precipitates).',
 [dict(show=['s10-cv','s10-rule'],note='From here on, students keep the reading\'s Table 4.1 in front of them, open or printed. The rule first: mix two ionic solutions, and four kinds of ions meet. The cations can trade partners (double replacement, Unit 6).'),
  dict(hide='s10-cv',show=['s10-sim','s10-row','s10-p0'],stage='s10-sim:two',focus='s10-sim',note='Two beakers: silver nitrate solution, Ag⁺ and NO₃⁻; potassium chloride solution, K⁺ and Cl⁻. Each beaker is neutral. The water is left out of the model.'),
  dict(show='s10-p1',note='Prediction: pour them together. What will you see? Students use Table 4.1. Collect two answers; do not judge.'),
  dict(show='s10-p2',stage='s10-sim:poured',note='Poured together: four kinds of ions meet in one beaker, spread among each other.'),
  dict(show='s10-p3',stage='s10-sim:solid',note='Ag⁺ and Cl⁻ join. A white solid forms on the floor: silver chloride. The K⁺ and NO₃⁻ stay where they were.'),
  dict(hide=['s10-sim','s10-row'],show=['s10-cv2','s10-rule2'],note='Students copy the rule card: a solid that forms when two solutions mix is a precipitate. Say the term once: a precipitation reaction (reacción de precipitación).'),
  dict(hide='s10-cv2',show=['s10-cv3','s10-c1'],note='The new pairs: AgCl and KNO₃. Check each in Table 4.1. AgCl is a chloride exception, insoluble; KNO₃ is soluble.'),
  dict(hide='s10-cv3',show=['s10-cv4','s10-e1'],note='The equation, as in Unit 6: (s) marks the solid, (aq) means dissolved in water.'),
  dict(hide='s10-cv4',show=['s10-cq','s10-check'],note='Hands up for A, B or C. The check stands alone; students use Table 4.1.'),
  dict(show='s10-ans',hide='s10-q',cls={'s10-a':'right','s10-check':'done'},note='The question steps back for the answer line. ' + ans_note('A','AgI(s) and KNO₃(aq). AgI is an exception to the iodide rule; KNO₃ dissolves.',[('B','AgI(aq) and KNO₃(s)','nitrates and group 1 compounds dissolve; AgI is the insoluble one.'),('C','AgK(s) and INO₃(aq)','the cations trade anions: a cation pairs with an anion, never with another cation.')]))]))
# ---------- 11 two more clear solutions (wide; the beakers over b12; the rule card; the card; the check alone)
S.append(slide('s11','t-concept wide','Two more clear solutions','Precipitates','Reading §8.5.2',f'''    {sim('s11-sim','mix','A model: two beakers of water, calcium chloride solution with one calcium ion and two chloride ions, and sodium nitrate solution with two sodium ions and two nitrate ions. Then both in one beaker, the seven ions spread, and no solid: all four kinds still dissolved.')}
{band('s11-row','b12',caps('s11',[('Calcium chloride solution and sodium nitrate solution.','two solutions'),('Mix them. Will a solid form this time? ' + CUE,'predict'),
  ('All four kinds of ions stay dissolved. No solid forms.','mixed')]),'s11-sim',(0,1))}
{cover('s11-cv',rulecard('s11-rule',['If both new pairs dissolve, nothing forms.','There is no reaction.']),'rule')}
{cover('s11-cv2',bigcard('s11-c1',['Ca(NO₃)₂: nitrates dissolve.','NaCl: Na⁺ is in group 1.'],'the new pairs','The new pairs'),'card')}
{cover('s11-cq',check('s11','Which pair of solutions gives no precipitate when mixed?',
  ['NaBr and AgNO₃','K₂CO₃ and MgCl₂','LiCl and Mg(NO₃)₂'],True,
  'C. LiNO₃ and MgCl₂ both dissolve. All four ions stay dissolved.','C',
  ['AgBr is an exception to the bromide rule. It precipitates.','MgCO₃ is insoluble. Mg²⁺ is not a carbonate exception.','Right. LiNO₃ and MgCl₂ both dissolve. All four ions stay dissolved.'],cue=True),'check','pcover pchk')}''',
 'The reading\'s §8.5.2, "Predicting a precipitate": "To predict, write the two new pairs. Balance each formula by charge. Check each pair with Table 4.1. If one is insoluble, it comes out as a precipitate. If both new pairs are soluble, nothing forms. All four ions stay dissolved. There is no reaction." "So mixing two salt solutions does not always make a solid." '
 'The mixture is the page\'s we6 and the anticipation guide\'s ag3: calcium chloride and sodium nitrate. ' + mis(2) + ' Predict now question 2 is answered here. u85-r6 (ammonium chloride and potassium bromide: no reaction) is checkpoint 1 (slide 21). ' + KEEP + ' '
 'The check is u85-s4; the dropped option, said: Li₂SO₄ and Sr(NO₃)₂ (SrSO₄ is an exception to the sulfate rule, so it precipitates).',
 [dict(show=['s11-sim','s11-row','s11-p0'],stage='s11-sim:none/two',focus='s11-sim',note='Two more clear solutions: calcium chloride, one Ca²⁺ and two Cl⁻; sodium nitrate, two Na⁺ and two NO₃⁻.'),
  dict(show='s11-p1',note='Prediction: mix them. Will a solid form this time? Students write both new pairs first, then check each in Table 4.1. Listen for "mixing always makes a solid" (misconception 2).'),
  dict(show='s11-p2',stage='s11-sim:none',note='Mixed: all four kinds of ions stay dissolved, spread through the beaker. No solid forms.'),
  dict(hide=['s11-sim','s11-row'],show=['s11-cv','s11-rule'],note='Students copy the rule card: if both new pairs dissolve, nothing forms. There is no reaction.'),
  dict(hide='s11-cv',show=['s11-cv2','s11-c1'],note='The new pairs: Ca(NO₃)₂, the nitrate row, no exceptions; NaCl, Na⁺ is in group 1. Both dissolve.'),
  dict(hide='s11-cv2',show=['s11-cq','s11-check'],note='Hands up for A, B or C. The check stands alone; students write the new pairs for each option.'),
  dict(show='s11-ans',hide='s11-q',cls={'s11-c':'right','s11-check':'done'},note='The question steps back for the answer line. ' + ans_note('C','LiCl and Mg(NO₃)₂: the new pairs LiNO₃ and MgCl₂ both dissolve, so all four ions stay dissolved.',[('A','NaBr and AgNO₃','AgBr is an exception to the bromide rule, so it precipitates.'),('B','K₂CO₃ and MgCl₂','MgCO₃ is insoluble: Mg²⁺ is not a carbonate exception.')]))]))
# ---------- 12 sixteen wells (wide; the rule card first; the plate over b11; the card; the check alone)
S.append(slide('s12','t-concept wide','Sixteen wells','Precipitates','Reading §8.5.2',f'''{cover('s12-cv',rulecard('s12-rule',['To predict: write both new pairs. Balance each by charge.','Check each in Table 4.1.']),'rule')}
    {sim('s12-sim','plate','A simulation of a white well plate seen from above, four rows by four columns of round wells of clear liquid. The rows are silver nitrate, barium nitrate, zinc nitrate and lead(II) nitrate; the columns are sodium iodide, sodium carbonate, sodium phosphate and sodium fluoride. Then twelve wells turn cloudy with a gray solid, the lead(II) iodide well yellow, and four stay clear. Then a ring marks each clear well: both new pairs dissolve.')}
{band('s12-row','b11',caps('s12',[('Four nitrate solutions down. Four sodium salt solutions across.','the plate'),('Which wells will stay clear? ' + CUE,'predict'),
  ('12 wells form a solid. 4 stay clear.','mixed'),('In each clear well, both new pairs dissolve.','the clear wells')]),'s12-sim')}
{cover('s12-cv2',card('s12-c1','Colors','Lead(II) iodide is a bright yellow solid.','colors'),'card')}
{cover('s12-cq',check('s12','Zinc nitrate and potassium sulfide solutions are mixed. Which product precipitates?',
  ['KNO₃','ZnS','both ZnS and KNO₃'],False,
  'B. Sulfides do not dissolve, except with group 1 and NH₄⁺. KNO₃ dissolves.','B',
  ['Nitrates dissolve, and so do compounds of K⁺.','Right. Sulfides do not dissolve, except with group 1 and NH₄⁺. KNO₃ dissolves.','Only one new pair is insoluble. KNO₃ stays dissolved.'],cue=True),'check','pcover pchk')}''',
 'The reading\'s "Try it: a well plate". The four clear wells: AgF (Ag⁺ is not a fluoride exception), BaI₂, ZnI₂ and ZnF₂, each with NaNO₃: both new pairs soluble. Formulas are balanced by charge: Ag₃PO₄, Ba₃(PO₄)₂, Zn₃(PO₄)₂, Pb₃(PO₄)₂. '
 'The plate follows OpenStax\'s table for "reasonably concentrated solutions" (Example 4.3): a dilute mixture may stay clear where the table predicts a solid. Its solids are drawn in one gray because the reading states only lead(II) iodide\'s color. Barium and lead compounds appear in this course only in simulations and data. ' + KEEP + ' '
 'The check is u85-r5; the dropped option, said: "neither of the two" (ZnS is insoluble: Zn²⁺ is not an exception for sulfides).',
 [dict(show=['s12-cv','s12-rule'],note='The rule first, a method. Students copy it: write both new pairs, balance each by charge, check each in Table 4.1.'),
  dict(hide='s12-cv',show=['s12-sim','s12-row','s12-p0'],stage='s12-sim:empty',focus='s12-sim',note='A well plate from above. Four nitrate solutions down the side: AgNO₃, Ba(NO₃)₂, Zn(NO₃)₂, Pb(NO₃)₂. Four sodium salt solutions across: NaI, Na₂CO₃, Na₃PO₄, NaF. Every well is clear before mixing.'),
  dict(show='s12-p1',note='Prediction: which wells will stay clear? Students use Table 4.1 and mark each well on a 4 by 4 grid in the notebook. Two minutes of quiet work, then hands up for the clear wells.'),
  dict(show='s12-p2',stage='s12-sim:mixed',note='12 wells form a solid; 4 stay clear. Lead(II) iodide\'s well is yellow; the other solids are drawn one gray.'),
  dict(show='s12-p3',stage='s12-sim:clear',note='A ring marks each clear well: AgF, BaI₂, ZnI₂ and ZnF₂, each with NaNO₃. In each clear well, both new pairs dissolve.'),
  dict(hide=['s12-sim','s12-row'],show=['s12-cv2','s12-c1'],note='The reading names two colors only: silver chloride is a white solid, and lead(II) iodide is a bright yellow solid.'),
  dict(hide='s12-cv2',show=['s12-cq','s12-check'],note='Hands up for A, B or C. The check stands alone; students use Table 4.1.'),
  dict(show='s12-ans',hide='s12-q',cls={'s12-b':'right','s12-check':'done'},note='The question steps back for the answer line. ' + ans_note('B','ZnS. Sulfides do not dissolve, except with group 1 and NH₄⁺; KNO₃ dissolves.',[('A','KNO₃','nitrates dissolve, and so do compounds of K⁺.'),('C','both ZnS and KNO₃','only one of the new pairs is insoluble; KNO₃ stays dissolved.')]))]))
# ---------- 13 one picture: will a solid form? (t-summary tfill: the picture left, the chain of five rows right; the write card alone)
RV = ['Look at the cation first. NH₄⁺ and group 1 always dissolve.','Otherwise the anion\'s row decides, unless the cation is an exception.','Mix two solutions: the cations trade partners.',
      'Check both new pairs in Table 4.1.','An insoluble pair precipitates. If both dissolve, there is no reaction.']
rvr = '\n'.join(f'          <tr><td><span class="rv" id="s13-r{k+1}" data-label="step {k+1}"><span class="rn">{k+1}</span><span class="rx">{a}</span></span></td></tr>' for k, a in enumerate(RV))
S.append(slide('s13','t-summary tfill','One picture: will a solid form?','Summary','Reading §8.5.1, §8.5.2',f'''    <div class="pcol" id="s13-pc">{sim('s13-sim','mix','A model: one beaker of water after silver nitrate and potassium chloride were mixed: a small block of silver chloride on the floor, the potassium and nitrate ions still spread through the water.')}{mcaps('s13-sim', [0, 1], 's13-pc')}</div>
    <div class="s13r" id="s13-rc">
      <table class="tbl rvt" id="s13-tbl" data-label="the chain">
        <tbody>
{rvr}
        </tbody>
      </table>
    </div>
    <div class="card s13wc" id="s13-w" data-label="write 90 s"><p class="tag">Write</p><ol class="frames"><li>Silver nitrate and potassium chloride are mixed. The new pairs are {GAP} and {GAP}.</li><li>{GAP} is insoluble, so it comes out as a {GAP}.</li><li>If both new pairs dissolve, there is {GAP}.</li></ol>{bank(["AgCl","KNO₃","precipitate","no reaction","soluble"])}<div class="timer"></div></div>''',
 'One picture closes period 1. The page\'s review table: trade partners, AgCl and KNO₃; check each in Table 4.1, AgCl an exception for chlorides, insoluble, KNO₃ soluble. '
 'The thread: check the new pairs; an insoluble pair comes out as a solid. The write step\'s answers: AgCl, KNO₃; AgCl, precipitate; no reaction ("soluble" is the distractor). The chain and the picture step back for the write, so AgCl(s) is not on screen. Period 1 ends here: collect three notebooks.',
 [dict(show=['s13-pc','s13-rc','s13-tbl','s13-r1'],stage='s13-sim:solid',focus='s13-sim',note='Step 1: look at the cation first. NH₄⁺ and group 1 always dissolve (slide 7).'),
  dict(show='s13-r2',note='Step 2: otherwise the anion\'s row decides, unless the cation is an exception (slide 8, and the water slide\'s sign on slide 2).'),
  dict(show='s13-r3',note='Step 3: mix two solutions, and the cations trade partners (slide 10).'),
  dict(show='s13-r4',note='Step 4: check both new pairs in Table 4.1 (slides 10 to 12).'),
  dict(show='s13-r5',note='Step 5: an insoluble pair precipitates. If both dissolve, there is no reaction (slide 11). Point to the solid in the picture.'),
  dict(hide=['s13-pc','s13-rc'],show='s13-w',timer=90,cls={'s13':'wr'},note='Ninety seconds of writing with the frames and the bank; the chain and the picture step back. Answers: AgCl and KNO₃; AgCl, precipitate; no reaction. End of period 1; collect three notebooks.')]))
# ---------- 14 warm-up (period 2 starts)
S.append(slide('s14','t-turn two','Warm-up','Warm-up','Reading §8.5.1, §8.5.2',f'''    <div class="qrow" id="s14-q" data-label="answer in your notebook, 90 s">
      <div class="card"><p>Answer in your notebook. {CUE}</p><ol class="frames"><li>First the {GAP}, because {GAP} always dissolve.</li><li>{GAP}. Carbonates do not dissolve, except with {GAP}.</li><li>{GAP} forms. {GAP} stays dissolved.</li></ol>{bank(["cation","NH₄⁺ and group 1","No","MgCO₃","NaCl"])}</div>
      <div class="timer"></div>
    </div>
    <table class="tbl fill wu" id="s14-tbl">
      <thead><tr><th>Question</th><th>Answer</th></tr></thead>
      <tbody>
        <tr><td>Which do you check first: the cation or the anion\'s row?</td><td class="slot"><span data-b="s14-a1" data-label="answer 1">The cation. NH₄⁺ and group 1 always dissolve.</span></td></tr>
        <tr><td>Is CaCO₃ soluble in water?</td><td class="slot"><span data-b="s14-a2" data-label="answer 2">No. Carbonates do not dissolve, and Ca²⁺ is not an exception.</span></td></tr>
        <tr><td>Magnesium chloride and sodium carbonate solutions are mixed. Which solid forms?</td><td class="slot"><span data-b="s14-a3" data-label="answer 3">MgCO₃. NaCl stays dissolved.</span></td></tr>
      </tbody>
    </table>''',
 'Period 2 starts here. The three questions retrieve period 1: the cation first (slide 7), a carbonate (slide 9) and the page\'s we5, magnesium chloride with sodium carbonate: MgCl₂(aq) + Na₂CO₃(aq) → MgCO₃(s) + 2NaCl(aq). The frames and the bank support the written answers. ' + KEEP,
 [dict(note='Students read the three questions while you take attendance. They keep Table 4.1 in front of them.'),
  dict(show='s14-q',timer=90,note='Ninety seconds. Students answer in the notebook with the three frames; the word bank stays up.'),
  dict(show='s14-a1',note='The cation first: compounds of NH₄⁺ and group 1 always dissolve, whatever the anion.'),
  dict(show='s14-a2',note='No: carbonates do not dissolve, and Ca²⁺ is not one of their exceptions. Limestone is mostly calcium carbonate.'),
  dict(show='s14-a3',note='MgCO₃ forms, since Mg²⁺ is not a carbonate exception. NaCl stays dissolved: Na⁺ is in group 1. Listen for "NaCl precipitates".')]))
# ---------- 15 who takes part? (wide; the beaker over b12; the rule cards; the equation cards; the card; the check alone)
CI1 = EQ('Ag⁺(aq) + NO₃⁻(aq) + K⁺(aq) + Cl⁻(aq) →', {(0, 1): 's15-n1', (0, 2): 's15-k1'})
CI2 = EQ('AgCl(s) + K⁺(aq) + NO₃⁻(aq)', {(0, 1): 's15-k2', (0, 2): 's15-n2'})
STRIKE = {'s15-n1':'strike','s15-k1':'strike','s15-k2':'strike','s15-n2':'strike'}
S.append(slide('s15','t-concept wide','Who takes part?','Net ionic equations','Reading §8.5.3',f'''    {sim('s15-sim','mix','A model: one beaker of water after silver nitrate and potassium chloride were mixed: a small block of silver chloride on the floor, the potassium and nitrate ions spread through the water. Then chips with leaders: K plus and NO3 minus, still dissolved, unchanged; Ag plus and Cl minus, joined the solid.')}
{band('s15-row','b12',caps('s15',[('Silver nitrate and potassium chloride, mixed: a white solid.','mixed'),('K⁺ and NO₃⁻ are dissolved before and after, unchanged.','the spectators')]),'s15-sim',(0,1))}
{cover('s15-cv',rulecard('s15-rule',['A complete ionic equation writes each dissolved compound as its ions.','The solid stays whole.']),'rule')}
{cover('s15-cv2',f'<div class="card eqc" id="s15-e1" data-label="complete ionic equation"><p class="tag">Complete ionic equation</p><p class="eq ci">{CI1}</p><p class="eq ci">{CI2}</p><p class="big" id="s15-pq" data-label="predict">Which ions are the same on both sides?</p></div>','card')}
{cover('s15-cv3',rulecard('s15-rule2',['Ions unchanged on both sides are spectator ions.','Leave them out: the net ionic equation.']),'rule')}
{cover('s15-cv4',eqcard('s15-e2','Net ionic equation',[EQ('Ag⁺(aq) + Cl⁻(aq) → AgCl(s)')],'net ionic equation'),'card')}
{cover('s15-cv5',card('s15-c1','Like fans at a game','Like fans at a game: there before and after. They do not play.','like fans'),'card')}
{cover('s15-cq',check('s15','Lead(II) nitrate and potassium chromate are mixed. Lead(II) chromate precipitates. Which ions are the spectators?',
  ['Pb²⁺ and CrO₄²⁻','K⁺ and NO₃⁻','Pb²⁺ and NO₃⁻'],False,
  'B. They stay dissolved, unchanged. Pb²⁺ and CrO₄²⁻ form PbCrO₄(s).','B',
  ['These join as the precipitate, lead(II) chromate.','Right. They stay dissolved, unchanged. Pb²⁺ and CrO₄²⁻ form PbCrO₄(s).','Pb²⁺ leaves the solution in the precipitate.']),'check','pcover pchk')}''',
 'The reading\'s §8.5.3, "Net ionic equations and spectator ions" (a neutral title here; plan call 6): "An equation like AgNO₃(aq) + KCl(aq) → AgCl(s) + KNO₃(aq) hides what the particles do. The complete ionic equation writes every dissolved strong electrolyte as its separate ions. It leaves the solid whole." Say the term once: complete ionic equation (ecuación iónica completa). '
 '"K⁺ and NO₃⁻ appear on both sides, unchanged. They are dissolved before mixing and still dissolved after. They are spectator ions. Leave them out, and you get the net ionic equation. It shows only what changes." "Spectator ions are not used up. They do not join the solid. Their charges still balance the solution." '
 '"Any soluble silver compound mixed with any soluble chloride gives this same net ionic equation, as long as the other new pair dissolves." Chromate is in Table 4.1\'s carbonate row. ' + mis(4) + ' The anticipation guide\'s ag4 is answered here. u85-r7, said: calcium nitrate and potassium phosphate give calcium phosphate; the spectators are K⁺ and NO₃⁻. '
 'The check is u85-s6; the dropped option, said: K⁺ and CrO₄²⁻ (CrO₄²⁻ leaves the solution in the precipitate).',
 [dict(show=['s15-sim','s15-row','s15-p0'],stage='s15-sim:solid',focus='s15-sim',note='Back to slide 10\'s beaker: silver nitrate and potassium chloride, mixed. A white solid, silver chloride, sits on the floor.'),
  dict(hide=['s15-sim','s15-row'],show=['s15-cv','s15-rule'],note='Students copy the rule card: a complete ionic equation writes each dissolved compound as its ions. The solid stays whole. Say the term once: complete ionic equation (ecuación iónica completa).'),
  dict(hide='s15-cv',show=['s15-cv2','s15-e1'],note='The complete ionic equation: Ag⁺, NO₃⁻, K⁺ and Cl⁻ on the left, all dissolved; AgCl(s) whole on the right, with K⁺ and NO₃⁻.'),
  dict(show='s15-pq',note='Prediction: which ions are the same on both sides? Students circle them in their notebook. Listen for "they all react" (misconception 4).'),
  dict(hide='s15-cv2',show=['s15-sim','s15-row','s15-p1'],stage='s15-sim:spect',focus='s15-sim',note='The chips: K⁺ and NO₃⁻ are dissolved before and after, unchanged. Ag⁺ and Cl⁻ joined the solid.'),
  dict(hide=['s15-sim','s15-row','s15-pq'],show=['s15-cv2','s15-e1'],cls=STRIKE,note='Back to the equation: K⁺ and NO₃⁻ are struck through on both sides. They are dissolved before and after, unchanged.'),
  dict(hide='s15-cv2',show=['s15-cv3','s15-rule2'],note='Students copy the rule card: ions unchanged on both sides are spectator ions. Leave them out: the net ionic equation.'),
  dict(hide='s15-cv3',show=['s15-cv4','s15-e2'],note='The net ionic equation: Ag⁺(aq) + Cl⁻(aq) → AgCl(s). It shows only what changes.'),
  dict(hide='s15-cv4',show=['s15-cv5','s15-c1'],note='Like fans at a game: there before and after. They do not play. The model\'s limit: fans choose to come; spectator ions are simply the ions that stay dissolved.'),
  dict(hide='s15-cv5',show=['s15-cq','s15-check'],note='Hands up for A, B or C. The check stands alone. Lead compounds appear only in data and items.'),
  dict(show='s15-ans',hide='s15-q',cls={'s15-b':'right','s15-check':'done'},note='The question steps back for the answer line. ' + ans_note('B','K⁺ and NO₃⁻: they stay dissolved, unchanged; Pb²⁺ and CrO₄²⁻ form PbCrO₄(s).',[('A','Pb²⁺ and CrO₄²⁻','these join as the precipitate, lead(II) chromate.'),('C','Pb²⁺ and NO₃⁻','Pb²⁺ leaves the solution in the precipitate.')]))]))
# ---------- 16 how many of each ion? (wide; the 3D block over b12; the card; the rule card; the I do and we do cards; the check alone)
S.append(slide('s16','t-concept wide','How many of each ion?','Net ionic equations','Reading §8.5.3',f'''    {sim('s16-sim','lattice','A 3D model of solid silver chloride: a block of two by two by two ions, four silver ions and four chloride ions at alternate corners, each silver ion beside three chloride ions. Sizes in the ratio of their radii, 115 and 181 picometers; the block opened up so all eight show.')}
{band('s16-row','b12',caps('s16',[('A model of solid silver chloride: Ag⁺ and Cl⁻ in a block.','the solid')]),'s16-sim',(0,1))}
{cover('s16-cv',card('s16-c1','One for each','In the solid there is one Ag⁺ for each Cl⁻. The charges cancel.','one for each'),'card')}
{cover('s16-cv2',rulecard('s16-rule',['A net ionic equation balances in atoms and in charge.','Use the lowest whole numbers.']),'rule')}
{cover('s16-cv3',f'<div class="card eqc" id="s16-i" data-label="I do"><p class="tag">I do</p><p class="big">Strontium nitrate and sodium sulfate: SrSO₄ precipitates.</p><p class="eq" id="s16-i2" data-label="I do: equation">{EQ("Sr²⁺(aq) + SO₄²⁻(aq) → SrSO₄(s)")}</p><p class="big" id="s16-i3" data-label="I do: charge">Charge: +2 and −2 make 0.</p></div>','I do')}
{cover('s16-cv4',f'<div class="card eqc" id="s16-w" data-label="we do"><p class="tag">We do</p><p class="big">Magnesium chloride and potassium phosphate: Mg²⁺ and PO₄³⁻ join as a solid. How many of each ion?</p><p class="eq" id="s16-w2" data-label="we do: equation">{EQ("3Mg²⁺(aq) + 2PO₄³⁻(aq) → Mg₃(PO₄)₂(s)")}</p><p class="big" id="s16-w3" data-label="we do: charge">{eqline("3 × (+2) + 2 × (−3) = 0")}</p></div>','we do')}
{cover('s16-cq',check('s16','In 2Ag⁺(aq) + CrO₄²⁻(aq) → Ag₂CrO₄(s), why are there two Ag⁺?',
  ['Silver ions always travel in pairs.','One Ag⁺ is a spectator that stays dissolved.','Two +1 charges balance one −2 charge.'],True,
  'C. The equation balances in atoms and in charge.','C',
  ['Each Ag⁺ moves on its own. The 2 comes from balancing charge.','Both Ag⁺ join the solid, Ag₂CrO₄.','Right. The equation balances in atoms and in charge.']),'check','pcover pchk')}''',
 'The reading\'s §8.5.3: "A net ionic equation must balance in atoms and in charge. Use the lowest whole-number coefficients." The 3D model\'s spacing is a drawing choice; its sizes keep the ratio of the radii, Ag⁺ 115 pm and Cl⁻ 181 pm (Shannon). '
 'I do is the page\'s we7: complete ionic Sr²⁺ + 2NO₃⁻ + 2Na⁺ + SO₄²⁻ → SrSO₄(s) + 2Na⁺ + 2NO₃⁻; the spectators are Na⁺ and NO₃⁻. "Charge: +2 and −2 make 0 on the left, and the solid is neutral." We do is the page\'s we8: the spectators are K⁺ and Cl⁻; "Charge: 3 × (+2) + 2 × (−3) = 0." '
 'u85-r8, said: zinc chloride and sodium carbonate give Zn²⁺(aq) + CO₃²⁻(aq) → ZnCO₃(s). The check is u85-s5; the dropped option, said: "Chromate ions break into two parts in water" (a polyatomic ion such as chromate stays whole).',
 [dict(show=['s16-sim','s16-row','s16-p0'],stage='s16-sim:agcl',focus='s16-sim',note='A 3D model of solid silver chloride: four Ag⁺ and four Cl⁻ at alternate corners of a block. Each Ag⁺ sits beside three Cl⁻. The sizes keep the ratio 115 : 181 pm; the block is opened up so all eight show.'),
  dict(hide=['s16-sim','s16-row'],show=['s16-cv','s16-c1'],note='In the solid there is one Ag⁺ for each Cl⁻: four and four. The charges cancel, +1 and −1.'),
  dict(hide='s16-cv',show=['s16-cv2','s16-rule'],note='Students copy the rule card: a net ionic equation balances in atoms and in charge. Use the lowest whole numbers.'),
  dict(hide='s16-cv2',show=['s16-cv3','s16-i'],note='I do, the page\'s we7: strontium nitrate and sodium sulfate. SrSO₄ precipitates: Sr²⁺ is a sulfate exception. Think aloud: which ions join the solid?'),
  dict(show=['s16-i2','s16-i3'],note='Sr²⁺(aq) + SO₄²⁻(aq) → SrSO₄(s). Charge: +2 and −2 make 0, and the solid is neutral. The spectators, Na⁺ and NO₃⁻, are left out.'),
  dict(hide='s16-cv3',show=['s16-cv4','s16-w'],note='We do, the page\'s we8: Mg²⁺ and PO₄³⁻ join as a solid. How many of each ion? Students find the charges first: +2 and −3. They write the equation before the press.'),
  dict(show=['s16-w2','s16-w3'],note='3Mg²⁺(aq) + 2PO₄³⁻(aq) → Mg₃(PO₄)₂(s). Charge: 3 × (+2) + 2 × (−3) = 0. The spectators are K⁺ and Cl⁻.'),
  dict(hide='s16-cv4',show=['s16-cq','s16-check'],note='Hands up for A, B or C. The check stands alone.'),
  dict(show='s16-ans',hide='s16-q',cls={'s16-c':'right','s16-check':'done'},note='The question steps back for the answer line. ' + ans_note('C','two +1 charges balance one −2 charge in the solid; the equation balances in atoms and in charge.',[('A','silver ions travel in pairs','each Ag⁺ moves on its own; the 2 comes from balancing charge.'),('B','one Ag⁺ is a spectator','both Ag⁺ join the solid, Ag₂CrO₄.')]))]))
# ---------- 17 how much solid? (wide; the funnel and the balance over b10; the equation card; the rule card; the road; the cards; the check)
HONORS = ('<b>Honors, notes only, never assessed: "The solubility product, K_sp".</b> "In a saturated solution of silver chloride, dissolving and precipitating go on at the same rate (Lesson 8.3): AgCl(s) ⇌ Ag⁺(aq) + Cl⁻(aq). OpenStax calls the equilibrium constant the solubility product, K_sp = [Ag⁺][Cl⁻], and lists 1.6 × 10⁻¹⁰ at 25 °C. '
          'If s mol of AgCl dissolves in a liter, [Ag⁺] = [Cl⁻] = s, so s² = 1.6 × 10⁻¹⁰ and s = 1.3 × 10⁻⁵ M, or 0.0018 g per liter (× 143.32 g/mol). Lead(II) iodide gives two I⁻ for each Pb²⁺, so K_sp = s(2s)² = 4s³ = 1.4 × 10⁻⁸, s = 1.5 × 10⁻³ M, about 0.70 g per liter: insoluble in Table 4.1, yet hundreds of times more soluble by mass than silver chloride. '
          'Calcium sulfate is left out here: for it this simple calculation gives only about half of the measured solubility." ')
S.append(slide('s17','t-concept wide','How much solid?','Precipitate mass','Reading §8.5.4',f'''    {sim('s17-sim','mass','A drawing of a funnel holding a folded filter-paper cone, its stem inside the neck of a flask below; a solid on the paper and clear liquid in the flask: the solid stays on the paper. Then the paper, opened flat with its dry solid, on a balance pan; the display reads question mark grams. Then a road of four boxes, grams, moles, moles of solid, grams of solid, with arrows: divide by the molar mass, times the mole ratio, times the molar mass; chips 2.00 grams of KBr, 0.01681 moles, 0.01681 moles of AgBr, 3.16 grams of AgBr.')}
{band('s17-row','b10',caps('s17',[('Pour the mixture through filter paper. The solid stays on the paper.','filter'),('The solid is dried, then weighed.','dry'),
  ('2.00 g KBr ÷ 119.00 g/mol = 0.01681 mol. One AgBr for each KBr.','the road','c40')]))}
{cover('s17-cv',f'<div class="card eqc" id="s17-e1" data-label="the equation"><p class="tag">The equation</p><p class="eq">{EQ("KBr(aq) + AgNO₃(aq) → AgBr(s) + KNO₃(aq)")}</p><p class="big" id="s17-pq" data-label="predict">2.00 g of KBr reacts with excess AgNO₃. More than 2.00 g of solid, or less?</p></div>','card')}
{cover('s17-cv2',rulecard('s17-rule',['Grams to moles. Use the mole ratio.','Then moles to grams.']),'rule')}
{cover('s17-cv3',bigcard('s17-c1',[eqline('0.01681 mol × 187.77 g/mol = 3.16 g') + ' of AgBr.','More grams of solid than of KBr: Ag is heavier&nbsp;than&nbsp;K.'],'moles to grams','Moles to grams'),'card')}
{cover('s17-cv4',card('s17-c2','The most','That is the most that can form. A tiny amount stays dissolved.','the most'),'card')}
{cover('s17-cq',check('s17','A reaction forms 0.0100 mol of silver chloride (143.32 g/mol). What mass is that?',
  ['1.43 g','143 g','0.0100 g'],False,
  'A. ' + eqline('0.0100 mol × 143.32 g/mol = 1.43 g') + '.','A',
  ['Right. 0.0100 mol × 143.32 g/mol = 1.43 g.','That is the mass of a whole mole. Multiply by 0.0100 mol.','That gives the moles as grams. Multiply by the molar mass.']),'check','pcover pchk')}''',
 'The reading\'s §8.5.4, "The mass of a precipitate" (a neutral title here; plan call 6): "A balanced equation also tells how much precipitate can form, as in Unit 6. Change the grams of the reactant to moles with its molar mass. Use the mole ratio from the coefficients to get moles of the precipitate. Change those to grams with the precipitate\'s molar mass. The other reactant is taken to be in excess. So the one given sets the amount." '
 '"The answer is the most that can form, with the solid collected and dried. A tiny amount stays dissolved. For silver chloride it is about 0.002 g per liter. So a real yield is a little lower. Molar masses come from the course\'s atomic weights." The paper is weighed first, and its mass is subtracted. '
 'I do is the page\'s we10: 2.00 g ÷ 119.00 g/mol = 0.01681 mol of KBr, 1 : 1, so 0.01681 mol of AgBr × 187.77 g/mol = 3.16 g. Its check: "More grams of solid than of KBr is fine: Ag is heavier than K." ' + HONORS +
 'u85-r10, said: 0.0200 mol of NaI with excess lead(II) nitrate gives 0.0100 mol of PbI₂ (2NaI to 1 PbI₂). The check is u85-s7; the dropped option, said: 14.3 g multiplies by 0.100, not 0.0100.',
 [dict(show=['s17-sim','s17-row','s17-p0'],stage='s17-sim:filter',focus='s17-sim',note='Pour the mixture through filter paper in a funnel. The solid stays on the paper; the clear liquid runs into the flask.'),
  dict(show='s17-p1',stage='s17-sim:dry',note='The solid is dried, then weighed on the paper. The paper was weighed first; its mass is subtracted. The display reads ? g.'),
  dict(hide=['s17-sim','s17-row'],show=['s17-cv','s17-e1'],note='The equation: KBr(aq) + AgNO₃(aq) → AgBr(s) + KNO₃(aq). One AgBr for each KBr.'),
  dict(show='s17-pq',note='Prediction: 2.00 g of KBr reacts with excess AgNO₃. More than 2.00 g of solid, or less? Hands up for more, then less.'),
  dict(hide='s17-cv',show=['s17-cv2','s17-rule'],note='Students copy the rule card: grams to moles, use the mole ratio, then moles to grams. The other reactant is in excess, so the one given sets the amount.'),
  dict(hide='s17-cv2',show=['s17-sim','s17-row','s17-p2'],stage='s17-sim:road/we10',focus='s17-sim',note='I do, the page\'s we10, along the road: 2.00 g of KBr ÷ 119.00 g/mol = 0.01681 mol. One AgBr for each KBr, so 0.01681 mol of AgBr.'),
  dict(hide=['s17-sim','s17-row'],show=['s17-cv3','s17-c1'],note='0.01681 mol × 187.77 g/mol = 3.16 g of AgBr. More grams of solid than of KBr is fine: Ag is heavier than K. The prediction\'s answer: more.'),
  dict(hide='s17-cv3',show=['s17-cv4','s17-c2'],note='That is the most that can form. A tiny amount stays dissolved, so a real yield is a little lower.'),
  dict(hide='s17-cv4',show=['s17-cq','s17-check'],note='Hands up for A, B or C. The check stands alone.'),
  dict(show='s17-ans',hide='s17-q',cls={'s17-a':'right','s17-check':'done'},note='The question steps back for the answer line. ' + ans_note('A','0.0100 mol × 143.32 g/mol = 1.43 g.',[('B','143 g','that is the mass of a whole mole; multiply by 0.0100 mol.'),('C','0.0100 g','that gives the moles as grams; multiply by the molar mass.')]))]))
# ---------- 18 hard water (wide; the rule card first; the classes card; the soap over b13, the heater over b21; the cards; the check alone)
HC = [('0 to 60','soft'),('61 to 120','moderately hard'),('121 to 180','hard'),('more than 180','very hard')]
hcr = '\n'.join(f'          <tr><td>{a} mg/L</td><td>{b}</td></tr>' for a, b in HC)
S.append(slide('s18','t-concept wide','Hard water','Hard water','Reading §8.5.4',f'''{cover('s18-cv',rulecard('s18-rule',['Hard water holds a lot of dissolved Ca²⁺ and Mg²⁺.','They come from rocks such as limestone.']),'rule')}
    <div class="pcover" id="s18-cv2" data-label="hardness classes"><div class="card hcard" id="s18-hc" data-label="hardness classes"><p class="tag">USGS classes</p><p>Hardness, in mg/L as CaCO₃. Each Ca²⁺ or Mg²⁺ counts as one CaCO₃.</p>
      <table class="tbl hcl" id="s18-tbl"><tbody>
{hcr}
      </tbody></table></div></div>
    {sim('s18-sim','hard','A sketch of soap in water: eight soap ions, each a charged head and a long zigzag tail, each with a sodium ion nearby; in soft water one calcium ion joins two soap ions. Then the same soap in hard water with four calcium ions spread. Then each calcium ion moves between two soap heads, and the four groups gather where they are on gray patches: a solid, calcium stearate, soap scum. Then a home water heater warming hard water, a thin crust on its element; then the crust thickens on the element only: calcium carbonate comes out.')}
{band('s18-row','b13',caps('s18',[('Soap in soft water: soap ions and Na⁺ move about.','soft water'),('Hard water holds more Ca²⁺. What will the soap ions do?','predict'),
  ('The same soap in hard water.','hard water'),('Each Ca²⁺ joins two soap ions. A solid forms: soap scum.','the soap ions')]),'s18-sim',(0,1,2))}
{band('s18-row2','b21',caps('s18',[('A water heater warms hard water. Hard water also carries hydrogen carbonate ions, HCO₃⁻.','the heater'),('Hydrogen carbonate breaks down. Calcium carbonate comes out as scale.','heated','c40')],4),'s18-sim',(0,))}
{cover('s18-cv3',card('s18-c1','Soap scum','Soap scum is a solid made from the soap itself, such as calcium stearate. It is not dirt.','soap scum'),'card')}
{cover('s18-cv4',card('s18-c2','Scale','Scale is a precipitate too. It does not come from mixing two solutions.','scale'),'card')}
{cover('s18-cq',check('s18','A town\'s water has a hardness of 170 mg/L as CaCO₃. How does the USGS scale class it?',
  ['moderately hard','hard','very hard'],False,
  'B. 121 to 180 mg/L is hard.','B',
  ['Moderately hard is 61 to 120 mg/L.','Right. 121 to 180 mg/L is hard.','Very hard is more than 180 mg/L.']),'check','pcover pchk')}''',
 'The reading\'s §8.5.4, "Hard water, soap scum and scale" (a neutral title here: the reading\'s answers Predict now question 3; plan call 6): "Hard water holds a lot of dissolved calcium and magnesium ions. They come from rocks, for example limestone. Hardness is given in mg/L as calcium carbonate. Each Ca²⁺ or Mg²⁺ ion is counted as one CaCO₃ (Hem, 1985). Divide by CaCO₃\'s molar mass, 100.09 g/mol, to get millimoles of the two ions per liter. 100 mg/L as CaCO₃ is about 1.00 mmol of Ca²⁺ and Mg²⁺ together in each liter." The classes are Durfor and Becker\'s (1964, in Hem, 1985). '
 'u85-r11, said: 1.50 mmol × 100.09 mg/mmol = 150 mg/L, hard. San Antonio\'s 198 to 316 mg/L is very hard (slide 3). OpenStax: soaps "form insoluble calcium and magnesium compounds in hard water", "the familiar ring of scum around bathtubs and a gray tinge on white clothes". The soap is sodium stearate, C₁₇H₃₅CO₂Na; its stearate ion has 18 carbon atoms in a chain. Table 4.1 has no row for stearate: this comes from OpenStax\'s account of soaps. Where scum collects in a real tub is not shown. '
 'The USGS: when hard water is heated, as in a home water heater, solid calcium carbonate can form. "Hard water also carries hydrogen carbonate ions. When the water is heated, the hydrogen carbonate breaks down. Calcium carbonate comes out. That is a precipitate. But it does not come from mixing two solutions, so it is not a double-replacement reaction." ' + mis(5) + ' Predict now question 3 is answered here. '
 'The check is u85-s8; the dropped option, said: soft (0 to 60 mg/L).',
 [dict(show=['s18-cv','s18-rule'],note='The rule first, a definition. Students copy it: hard water holds a lot of dissolved Ca²⁺ and Mg²⁺. They come from rocks such as limestone.'),
  dict(hide='s18-cv',show=['s18-cv2','s18-hc'],note='Hardness is given in mg/L as CaCO₃: each Ca²⁺ or Mg²⁺ counts as one CaCO₃. The USGS classes: 0 to 60 soft, 61 to 120 moderately hard, 121 to 180 hard, more than 180 very hard.'),
  dict(hide='s18-cv2',show=['s18-sim','s18-row','s18-p0'],stage='s18-sim:soft',focus='s18-sim',note='A sketch of soap in soft water: soap ions, a charged head and a long tail, and their Na⁺ move about. One Ca²⁺ joins two soap ions; most soap stays dissolved.'),
  dict(show='s18-p1',note='Prediction: hard water holds more Ca²⁺. What will the soap ions do? Collect two answers. Listen for "the dirt comes off" (misconception 5).'),
  dict(show='s18-p2',stage='s18-sim:hard/still',note='The same soap in hard water: four Ca²⁺ spread among the soap ions.'),
  dict(show='s18-p3',stage='s18-sim:hard',note='Each Ca²⁺ joins two soap ions. The groups gather where they are: a solid forms, calcium stearate, soap scum. Magnesium ions do the same. The Na⁺ ions stay dissolved: spectators, as on slide 15.'),
  dict(hide=['s18-sim','s18-row'],show=['s18-cv3','s18-c1'],note='Soap scum is a solid made from the soap itself, such as calcium stearate. It is not dirt washed off the body. Table 4.1 has no row for stearate: this comes from OpenStax\'s account of soaps.'),
  dict(hide='s18-cv3',show=['s18-sim','s18-row2','s18-p4'],stage='s18-sim:heat/still',focus='s18-sim',note='Back to slide 3\'s water heater: it warms hard water. Hard water also carries hydrogen carbonate ions, HCO₃⁻. A thin crust sits on the element.'),
  dict(show='s18-p5',stage='s18-sim:heat',note='When the water is heated, hydrogen carbonate breaks down, and calcium carbonate comes out as scale: the crust on the element thickens.'),
  dict(hide=['s18-sim','s18-row2'],show=['s18-cv4','s18-c2'],note='Scale is a precipitate too. It does not come from mixing two solutions, so it is not a double-replacement reaction.'),
  dict(hide='s18-cv4',show=['s18-cq','s18-check'],note='Hands up for A, B or C. The check stands alone.'),
  dict(show='s18-ans',hide='s18-q',cls={'s18-b':'right','s18-check':'done'},note='The question steps back for the answer line. ' + ans_note('B','hard: 121 to 180 mg/L is hard.',[('A','moderately hard','moderately hard is 61 to 120 mg/L.'),('C','very hard','very hard is more than 180 mg/L.')]))]))
# ---------- 19 I do, we do, you do (t-example: the road left, the column right; on the you do the picture steps back and the table takes
# the whole width with the steps card)
STEPS3 = ['Grams to moles: divide by the molar mass.','Use the mole ratio from the equation.','Moles to grams: multiply by the solid\'s molar mass.']
YD = [('1. 1.19 g KBr, excess AgNO₃. Mass of AgBr?', EQ('KBr + AgNO₃ → AgBr(s) + KNO₃') + ' · KBr 119.00, AgBr 187.77 g/mol',
       f'{GAP} g ÷ {GAP} g/mol = {GAP} mol. × {GAP} g/mol = {GAP} g', eqline('1.19 g ÷ 119.00 g/mol = 0.01000 mol') + '. ' + eqline('× 187.77 g/mol = 1.88 g')),
      ('2. 1.20 g AgNO₃, excess Na₂CO₃. Mass of Ag₂CO₃?', EQ('2AgNO₃ + Na₂CO₃ → Ag₂CO₃(s) + 2NaNO₃') + ' · AgNO₃ 169.87, Ag₂CO₃ 275.75 g/mol',
       f'{GAP} g ÷ {GAP} g/mol = {GAP} mol. ÷ 2 = {GAP} mol. × {GAP} g/mol = {GAP} g', eqline('1.20 g ÷ 169.87 g/mol = 0.007064 mol') + '. ' + eqline('÷ 2 = 0.003532 mol') + '. ' + eqline('× 275.75 g/mol = 0.974 g')),
      ('3. 2.20 g Na₃PO₄, excess CaCl₂. Mass of Ca₃(PO₄)₂?', EQ('2Na₃PO₄ + 3CaCl₂ → Ca₃(PO₄)₂(s) + 6NaCl') + ' · Na₃PO₄ 163.94, Ca₃(PO₄)₂ 310.17 g/mol',
       f'{GAP} g ÷ {GAP} g/mol = {GAP} mol. ÷ 2 = {GAP} mol. × {GAP} g/mol = {GAP} g', eqline('2.20 g ÷ 163.94 g/mol = 0.01342 mol') + '. ' + eqline('÷ 2 = 0.006710 mol') + '. ' + eqline('× 310.17 g/mol = 2.08 g'))]
ydr = '\n'.join(f'        <tr><td><span class="yq">{q}</span><span class="yd8 cell">{d}</span><span class="yfa"><span class="yf cell" id="s19-f{k+1}">{f}</span><span class="slot ya cell" data-b="s19-a{k+1}" data-label="answer {k+1}">{a}</span></span></td></tr>' for k, (q, d, f, a) in enumerate(YD))
S.append(slide('s19','t-example w58','The mass of a precipitate: I do, we do, you do','Practice','Reading §8.5.4',f'''    <div class="leftcol"><div class="stack">
      {sim('s19-sim','mass','A road of four boxes down the picture, grams, moles, moles of solid, grams of solid, with arrows: divide by the molar mass, times the mole ratio, times the molar mass. Chips for the I do: 1.70 grams of AgNO3, 0.01001 moles, 0.005005 moles of Ag2CO3, 1.38 grams. Then for the we do: 1.64 grams of Na3PO4, 0.01000 moles, 0.005000 moles of Ca3(PO4)2, 1.55 grams.')}
    </div></div>
    <div class="col acc" id="s19-col">
      <div class="card stepscard" id="s19-steps" data-label="steps"><p class="tag">Steps</p><ol class="steps">
''' + '\n'.join(f'        <li><span class="k">{k+1}.</span><span>{b}</span></li>' for k, b in enumerate(STEPS3)) + f'''</ol></div>
      <div class="card ido" id="s19-i" data-label="I do"><p class="tag">I do</p><ol class="isteps">
        <li id="s19-i1" data-label="I do: question">1.70 g of AgNO₃ reacts with excess Na₂CO₃. {EQ('2AgNO₃ + Na₂CO₃ → Ag₂CO₃(s) + 2NaNO₃')}. What mass of Ag₂CO₃ can form?</li>
        <li class="dl">AgNO₃ 169.87 g/mol, Ag₂CO₃ 275.75 g/mol</li>
        <li id="s19-i2" data-label="I do: answer">{eqline('1.70 g ÷ 169.87 g/mol = 0.01001 mol')}<br>{eqline('÷ 2 = 0.005005 mol')}<br>{eqline('× 275.75 g/mol = 1.38 g')}</li></ol></div>
      <div class="card ido" id="s19-w" data-label="we do"><p class="tag">We do</p><ol class="isteps">
        <li id="s19-w1" data-label="we do: question">1.64 g of Na₃PO₄ reacts with excess CaCl₂. {EQ('2Na₃PO₄ + 3CaCl₂ → Ca₃(PO₄)₂(s) + 6NaCl')}.</li>
        <li class="dl">Na₃PO₄ 163.94 g/mol, Ca₃(PO₄)₂ 310.17 g/mol</li>
        <li id="s19-w2" data-label="we do: answer">{eqline('1.64 g ÷ 163.94 g/mol = 0.01000 mol')}<br>{eqline('÷ 2 = 0.005000 mol')}<br>{eqline('× 310.17 g/mol = 1.55 g')}</li></ol></div>
      <div class="ydw" id="s19-yd" data-label="you do">
        <div class="qrow" id="s19-yq"><div class="card stepscard" id="s19-steps2" data-label="steps"><p class="tag">Steps</p><ol class="steps">
''' + '\n'.join(f'          <li><span class="k">{k+1}.</span><span>{b}</span></li>' for k, b in enumerate(STEPS3)) + f'''</ol></div><div class="timer"></div></div>
        <table class="tbl compact yd ydstack" id="s19-ydt" data-label="you do table"><tbody>
{ydr}
        </tbody></table>
      </div>
    </div>''',
 'The steps card is the reading\'s §8.5.4 "The mass of a precipitate": grams to moles, the mole ratio, moles to grams. '
 'I do: the page\'s we12, 1.70 g of AgNO₃ with excess Na₂CO₃: 1.70 ÷ 169.87 = 0.01001 mol; two AgNO₃ give one Ag₂CO₃, so ÷ 2 = 0.005005 mol; × 275.75 g/mol = 1.38 g (tolerance 0.007 g). We do: the page\'s we11, 1.64 g of Na₃PO₄ with excess CaCl₂: 0.01000 mol; ÷ 2 = 0.005000 mol; × 310.17 g/mol = 1.55 g (tolerance 0.008 g). '
 'You do: computed from the reading\'s molar masses; each intermediate is rounded to 4 significant figures, the page\'s way, and each row gives the same answer unrounded. The rows use only the steps card and each row\'s own data line. For fast finishers: u85-r10 (moles only: 0.0200 mol of NaI gives 0.0100 mol of PbI₂) and we10\'s check (slide 17).',
 [dict(show='s19-steps',stage='s19-sim:road/ido',focus='s19-steps',note='The three steps: grams to moles, divide by the molar mass; use the mole ratio from the equation; moles to grams, multiply by the solid\'s molar mass.'),
  dict(hide='s19-steps',show=['s19-i','s19-i1'],stage='s19-sim:road/ido',focus='s19-sim',note='I do, the page\'s we12. Think aloud: 1.70 g of AgNO₃, excess Na₂CO₃. The equation: two AgNO₃ give one Ag₂CO₃. Read both molar masses.'),
  dict(show='s19-i2',stage='s19-sim:road/ido',note='1.70 g ÷ 169.87 g/mol = 0.01001 mol. ÷ 2 = 0.005005 mol of Ag₂CO₃. × 275.75 g/mol = 1.38 g. Follow the road on the left: each chip is one step.'),
  dict(hide='s19-i',show=['s19-w','s19-w1'],note='We do, the page\'s we11: 1.64 g of Na₃PO₄ with excess CaCl₂. Students say each step before the press: the moles, the mole ratio (two Na₃PO₄ give one Ca₃(PO₄)₂), then the grams.'),
  dict(show='s19-w2',stage='s19-sim:road/wedo',note='1.64 g ÷ 163.94 g/mol = 0.01000 mol. ÷ 2 = 0.005000 mol. × 310.17 g/mol = 1.55 g. Accept 1.54 g to 1.56 g. The road now shows the we do.'),
  dict(hide=['s19-sim','s19-w'],show=['s19-yd','s19-yq','s19-steps2','s19-ydt','s19-f1','s19-f2','s19-f3'],cls={'s19':'yd'},focus='s19-ydt',note='You do: three tasks in the notebook, one per row. Each row has its own equation, molar masses and frame. Read the three rows aloud.'),
  dict(timer=240,label='timer 4 min',note='Four minutes of silent work. Circulate and read the units. Hints: which rows need ÷ 2? Look at the coefficients.'),
  dict(show='s19-a1',hide='s19-f1',note='1.19 g ÷ 119.00 g/mol = 0.01000 mol of KBr, 1 : 1, so 0.01000 mol of AgBr. × 187.77 g/mol = 1.88 g.'),
  dict(show='s19-a2',hide='s19-f2',note='1.20 g ÷ 169.87 g/mol = 0.007064 mol. ÷ 2 = 0.003532 mol. × 275.75 g/mol = 0.974 g.'),
  dict(show='s19-a3',hide='s19-f3',note='2.20 g ÷ 163.94 g/mol = 0.01342 mol. ÷ 2 = 0.006710 mol. × 310.17 g/mol = 2.08 g.')]))
# ---------- 20 checkpoint routine
steps = [('Think · 30 s','alone, no talking'),('Talk · 60 s','tell your partner, then listen'),('Write · 90 s','use the sentence frames'),('Self-check','tick each criterion; name the rule and each ion\'s charge'),('Compare','read the sample and fix one line')]
sr = '\n'.join(f'        <li id="s20-s{k+1}"><b class="lbl">{a}</b><span>{b}</span></li>' for k,(a,b) in enumerate(steps))
S.append(slide('s20','t-routine','Checkpoint routine','Checkpoint','Objectives 8.5.1 to 8.5.4',f'''    <div class="card prompt"><p>Each checkpoint uses five steps.</p></div>
    {rail('s20')}
    <ol class="steprows">
{sr}
    </ol>''',
 'Routine for slides 21 to 23: think 30 s, talk 60 s, write 90 s, self-check, compare, as Lesson 8.1. The self-check adds the thread: "Did you name the rule, and write each ion with its charge?"',
 [dict(note='Explain that the routine repeats for each question.')]+
 [dict(cls=dict([(f's20-r{j+1}','done') for j in range(k)]+[(f's20-s{j+1}','') for j in range(k)]+[(f's20-r{k+1}','now'),(f's20-s{k+1}','now')]),label=['think','talk','write','self-check','compare'][k],note=n) for k,n in enumerate(['Think: silent, no pencils.','Talk: partner A first, then partner B.','Write: the sentence frames and word bank stay on screen.','Self-check: tick each criterion you met. Did you name the rule, and write each ion with its charge?','Compare: read the sample answer and fix one line.'])]))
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
          dict(show=f'{p}-check',cls={f'{p}-r3':'done',f'{p}-r4':'now'},note='Students tick each criterion they met and fix one line. Did they name the rule, and write each ion with its charge?'),
          dict(show=f'{p}-sample',hide=f'{p}-pr',cls={f'{p}-r4':'done',f'{p}-r5':'now'},note='The question steps back for the sample (the 35-word budget). ' + notes[1])]
    return slide(sid,'t-routine',title,'Checkpoint',ref,body,'Routine: think 30 s, talk 60 s, write 90 s, self-check, compare. The question stays on screen until the sample.',fr)
S.append(checkpoint('s21','Checkpoint 1','Objectives 8.5.1, 8.5.2',
  f'Ammonium chloride and potassium bromide solutions are mixed. Does a solid form? {CUE}',
  'Read the question. Write both new pairs first.',
  [f'The new pairs are {GAP} and {GAP}.',f'Compounds of {GAP} and of {GAP} always dissolve.',f'So {GAP} forms. All four ions stay {GAP}.'],
  ['NH₄Br','KCl','NH₄⁺','group 1','no solid','dissolved','a precipitate'],
  ['both new pairs?','the rule for NH₄⁺ and group 1?','no solid, all four ions dissolved?'],
  'The new pairs are NH₄Br and KCl. Compounds of NH₄⁺ and of group 1 always dissolve. So no solid forms. All four ions stay dissolved.',
  ['Read the prompt aloud. Students keep Table 4.1 in front of them. Ask: which row decides first (slide 7)?','Compare with the sample. The bank\'s u85-r6: "No reaction: all four ions stay dissolved. The new pairs, NH₄Br and KCl, are both soluble." (slides 7 and 11).'],
  '"a solid always forms when two solutions mix" (' + mis(2) + ')'))
S.append(checkpoint('s22','Checkpoint 2','Objective 8.5.3',
  'Iron(III) chloride and sodium phosphate are mixed. FePO₄ forms. Write the net ionic equation. Name the spectators.',
  'Read the question. Which two ions join the solid?',
  [f'Net ionic: {GAP}(aq) + {GAP}(aq) → FePO₄(s).',f'The spectators are {GAP} and {GAP}.',f'They are dissolved {GAP} and {GAP} mixing.'],
  ['Fe³⁺','PO₄³⁻','Na⁺','Cl⁻','before','after'],
  ['the two ions that join, with their charges?','the two spectators?','dissolved before and after mixing?'],
  'Net ionic: Fe³⁺(aq) + PO₄³⁻(aq) → FePO₄(s). The spectators are Na⁺ and Cl⁻. They are dissolved before and after mixing.',
  ['Read the prompt aloud. Ask: which ions stayed dissolved on slide 15?','Compare with the sample: the page\'s we9. Charge: +3 and −3 make 0 (slides 15 and 16).'],
  '"the spectators take part because they are in the equation" (' + mis(4) + ')'))
S.append(checkpoint('s23','Checkpoint 3','Objective 8.5.4',
  'Why does soap leave more scum in hard water than in soft water?',
  'Read the question. Which ions does hard water hold more of?',
  [f'Hard water holds more {GAP} and {GAP} ions.',f'They join the soap\'s {GAP} ions.',f'The solid is soap scum, such as {GAP}.'],
  ['Ca²⁺','Mg²⁺','stearate','calcium stearate','Na⁺','dirt'],
  ['Ca²⁺ and Mg²⁺?','the soap\'s stearate ions?','a solid such as calcium stearate?'],
  'Hard water holds more Ca²⁺ and Mg²⁺ ions. They join the soap\'s stearate ions. The solid is soap scum, such as calcium stearate. It is not dirt.',
  ['Read the prompt aloud. Ask: what did the Ca²⁺ do on slide 18?','Compare with the sample. The bank\'s u85-r9: "Hard water has more Ca²⁺ and Mg²⁺ to join stearate ions as a solid." (slide 18).'],
  '"dirt" and "the soap freezes out" (' + mis(5) + ')'))
# ---------- 24 predictions and exit ticket
def pa(p, n, q, letter, right, reason, lab, extra=''):
    qp = f'<p class="q">{q}</p>' if q else ''
    return f'''      <div class="card check done" id="{p}" data-label="{lab}" data-mode="none"><p class="tag">Question {n}</p>{qp}<ol class="opts" data-lay="row"><li class="opt right"><b>{letter}</b><span>{right}</span></li></ol>{extra}<p class="reason">{reason}</p></div>'''
SELF = ['the two ions','two numbers','a row of Table 4.1','what the table cannot decide']
BANK24 = ['Ca²⁺','Mg²⁺','198','316','group 1 and NH₄⁺','is insoluble','stearate']
S.append(slide('s24','t-routine t-exit','Predictions and exit ticket','Exit ticket','Objectives 8.5.1 to 8.5.4',f'''    <div class="stack">
      <div class="phaseA" id="s24-A" data-label="answers">
        <div class="stack">
{pa('s24-p1',1,Q1,'B',QO1[1],'Silver chloride and calcium carbonate barely dissolve.','answer 1')}
{pa('s24-p2',2,Q2,'C',QO2[2],'Calcium chloride and sodium nitrate mix with no solid.','answer 2')}
{pa('s24-p3',3,Q3,'A',QO3[0],'Ca²⁺ and Mg²⁺ join the soap\'s own ions.','answer 3')}
        </div>
        <p class="handsup">Hands up if you predicted this.</p>
      </div>
      <div class="phaseB" id="s24-B" data-label="exit ticket">
        <div class="card prompt reg dq"><p>{DQ}</p></div>
        <ol class="rail"><li id="s24-r1">Claim</li><li id="s24-r2">Evidence</li><li id="s24-r3">Reasoning</li><li id="s24-r4">Self-check</li><li id="s24-r5">Sample</li></ol>
        <div class="rt-main">
          <div class="acc">
            <div class="card phase" id="s24-fr" data-label="claim"><p class="tag">Write</p><ol class="frames">
              <li id="s24-f1">Both solids come from the {GAP} and {GAP} ions of hard water.</li>
              <li id="s24-f2" data-label="evidence">San Antonio\'s water is {GAP} to {GAP} mg/L as CaCO₃: very hard. Carbonates do not dissolve, except with {GAP}.</li>
              <li id="s24-f3" data-label="reasoning">So Table 4.1 predicts that CaCO₃ {GAP}.</li>
              <li id="s24-f4">Table 4.1 has no row for {GAP}, so soap scum needs another source.</li>
            </ol>
            <p class="bank" id="s24-bank"><b>Word bank:</b> ''' + ' '.join(f'<span class="term">{b}</span>' for b in BANK24) + f'''</p></div>
            <div class="card" id="s24-check" data-label="self-check"><p class="tag">Self-check: did you write</p><p class="chips">{''.join(f'<span class="chip"><span class="line">{c}</span></span>' for c in SELF)}</p></div>
            <div class="card reg" id="s24-sample" data-label="sample, first part"><p class="tag">Sample, first part</p><p>Both solids come from the Ca²⁺ and Mg²⁺ ions of hard water. San Antonio\'s water is 198 to 316 mg/L as CaCO₃: very hard.</p></div>
            <div class="card reg" id="s24-sample2" data-label="sample, second part"><p class="tag">Sample, second part</p><p>Carbonates do not dissolve, except with group 1 and NH₄⁺. So Table 4.1 predicts that CaCO₃ is insoluble. Table 4.1 has no row for stearate, so soap scum needs another source.</p></div>
          </div>
          <div class="timer"></div>
        </div>
      </div>
    </div>''',
 'Predictions from slide 4 come back first; students check their letters. The reasons are the anticipation guide\'s own feedback, cut: ag1 "silver chloride and calcium carbonate: the pull between the ions tends to win"; ag3 "calcium chloride and sodium nitrate solutions mix with no change"; ag5 "the calcium and magnesium ions of hard water join the soap\'s stearate ions". '
 'Then the exit ticket on the driving question, which stays on screen throughout: claim, evidence, reasoning, from the reading\'s Summarize starters, cut to the deck\'s frames. Collect the exit tickets.',
 [dict(show=['s24-A','s24-p1'],note='Question 1 again: do all ionic compounds dissolve in water? Answer 1: B, no, many barely dissolve: silver chloride and calcium carbonate (slide 6). Hands up if you predicted it. Compare with the counts from slide 4.'),
  dict(hide='s24-p1',show='s24-p2',note='Question 2 again: two clear salt solutions are mixed; must a solid form? Answer 2: C, not always: calcium chloride and sodium nitrate mix with no solid (slide 11).'),
  dict(hide='s24-p2',show='s24-p3',note='Question 3 again: what is soap scum? Answer 3: A, a solid made from the soap itself: Ca²⁺ and Mg²⁺ join the soap\'s stearate ions (slide 18).'),
  dict(hide='s24-A',show=['s24-B','s24-fr','s24-f1'],cls={'s24-r1':'now'},note='Exit ticket on the driving question. Claim first: which ions of hard water make both solids?'),
  dict(show='s24-f2',cls={'s24-r1':'done','s24-r2':'now'},note='Evidence: San Antonio\'s two numbers (slide 3), and the carbonate row of Table 4.1 (slide 9).'),
  dict(show=['s24-f3','s24-f4'],cls={'s24-r2':'done','s24-r3':'now'},timer=180,label='write 3 min',note='Reasoning: what Table 4.1 predicts for CaCO₃, and what it cannot decide (slide 18). Three minutes of writing.'),
  dict(show='s24-check',cls={'s24-r3':'done','s24-r4':'now'},note='Self-check with the four chips: the two ions; two numbers; a row of Table 4.1; what the table cannot decide.'),
  dict(show='s24-sample',cls={'s24-r4':'done','s24-r5':'now'},note='Compare the claim and the evidence with the sample.'),
  dict(hide=['s24-fr','s24-check','s24-sample'],show='s24-sample2',note='Compare the reasoning with the sample; the second card replaces the first. Collect the tickets.')]))
# ---------- 25 rate your learning
T = [('8.5.1','sort ionic compounds with the solubility rules.','slides 6 to 9'),('8.5.2','predict whether mixing two solutions makes a solid.','slides 10 to 12'),
     ('8.5.3','write a net ionic equation and name the spectators.','slides 15, 16'),('8.5.4','find the mass of a precipitate; explain soap scum and scale.','slides 17 to 19')]
rt = '\n'.join(f'        <li id="s25-t{k+1}"><span><b class="mono lbl">{a}</b> {b}</span><span class="rev small">Review: {c}</span></li>' for k,(a,b,c) in enumerate(T))
S.append(slide('s25','t-routine','Rate your learning','Reflect','All objectives',f'''    <div class="scale lbl"><span>1 finger: not yet</span><span>2 fingers: almost</span><span>3 fingers: I can teach it</span></div>
    <p class="tag">I can</p>
    <ol class="rate">
{rt}
    </ol>''',
 'Fingers 1 to 3 for each target. Students below 3 revisit the review slides named on the right, then the missions.',
 [dict(note='Explain the scale: 1 not yet, 2 almost, 3 I can teach it.')]+
 [dict(cls=dict([(f's25-t{j+1}','') for j in range(k)]+[(f's25-t{k+1}','now')]),label=f'target {k+1}',note=f'Fingers for target 8.5.{k+1}. Note who shows 1 and point to the review slides.') for k in range(4)]))
# ---------- 26 next
S.append(slide('s26','t-summary tnext','Next','Next','Missions 8.5',f'''    <div class="mrow m3">
      <div class="mission card">{use('ic-m1','Icon: a table with one row outlined','')}<b>Which rule decides</b><span>6 compounds</span></div>
      <div class="mission card">{use('ic-m2','Icon: two solutions poured into a beaker, a solid at its bottom','')}<b>Will it precipitate</b><span>4 cases</span></div>
      <div class="mission card">{use('ic-m3','Icon: a bathtub with a ring of scum','')}<b>Hard water</b><span>4 cases</span></div>
    </div>
    <div class="card"><p class="big">Next: Lesson 8.6 measures how much solute a solution holds.</p></div>''',
 'Missions for Lesson 8.5: Which rule decides (6 compounds), Will it precipitate (4 cases), Hard water (4 cases). The page\'s Next: "Missions for Lesson 8.5: Which rule decides, Will it precipitate, and Hard water. Lesson 8.6 then measures how much solute a solution holds: molarity and dilution."',
 [dict(note='Point to the three missions. Next: Lesson 8.6 measures how much solute a solution holds: molarity and dilution.')]))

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
assert abs(P1 - 46.5) < 1e-9 and abs(P2 - 46.75) < 1e-9, (P1, P2)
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
