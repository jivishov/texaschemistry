# Generates slides.html: the 26 slides of Lesson 8.4, How fast a solid dissolves (workshop/plan/8-4.md revision 2, section 5). Run by
# build.py 8 4. Helpers copied and adapted from parts/lessons/8-3/gen_slides.py (which copied 8.1's; lessons never import each other).
# Each animation is placed only in the rooms the scratch bench gives its stage (gen_scratch.py ROOMS): the hook with its band; the launch
# with its band; a wide concept slide's picture over its band b<C><M> (C caption-row lines, M model-caption lines: the surface, the
# pieces and the fair test over b11, the cube over b10, the trace over b12); slide 13's summary column; slide 19's column. A card, a rule
# card, a table or a check that stands alone covers the picture area (pcover; a check pchk), one at a time.
import json, os, re, html as H
OUT = os.path.join(os.path.dirname(__file__), 'slides.html')
def js(v): return json.dumps(v, ensure_ascii=False)
# minutes per frame (RULES 9): 0.25 a reveal, 1 a rule card, 1 a check (question and answer, 0.5 each), a prediction 0.25 or more, a timed
# frame at least its timer; each slide sums to the plan's minutes (section 5) but slide 19, whose fifteen honest frames take 7.5
# (plan: "the budget's honest per-frame minutes decide"); budget.json holds the sums (period 1 44.25, period 2 46.75)
TIMES = {
 's01':[0.5], 's02':[0.25,0.4,0.3,0.4,0.25,0.4], 's03':[0.25,1.25,0.25,0.5,0.5,0.5], 's04':[0.6,0.7,0.7], 's05':[0.4,0.4,0.45,0.45,0.45,0.4,0.45],
 's06':[1.0,0.5,0.5,0.5,0.5,0.25,1.0], 's07':[0.25,0.75,0.5,1.0,0.5,0.5,0.5], 's08':[0.5,0.75,0.5,1.0,0.5,0.5,0.5],
 's09':[0.25,0.25,0.5,0.5,1.0,0.25,0.25,0.5,0.5], 's10':[1.0,0.75,0.35,0.3,0.35,0.5,0.5],
 's11':[1.0,0.25,0.5,0.25,0.5,1.0,0.25,0.5,0.5], 's12':[0.25,0.5,0.4,0.4,0.4,0.3,0.25,0.75,0.25,0.25,0.25,0.5,0.5],
 's13':[0.35,0.35,0.35,0.35,0.35,1.75],
 's14':[0.25,1.5,0.25,0.25,0.25], 's15':[0.25,0.25,0.5,0.25,1.0,0.25,0.25,0.25,0.25,0.5,0.5],
 's16':[0.25,0.5,0.25,1.0,0.25,0.25,0.5,0.5,0.25,0.25,0.5,0.5,0.5],
 's17':[1.0,0.25,0.25,0.25,0.25,0.5,0.25,0.25,1.0,0.5,0.5], 's18':[0.25,0.5,0.5,1.0,0.5,0.5,0.5,0.25],
 's19':[0.25,0.25,0.25,0.25,0.25,0.25,0.25,0.25,0.25,0.25,0.25,4.0,0.25,0.25,0.25], 's20':[0.5,0.1,0.1,0.1,0.1,0.1],
 's21':[0.2,0.5,1,1.5,0.025,0.025], 's22':[0.2,0.5,1,1.5,0.025,0.025], 's23':[0.2,0.5,1,1.5,0.025,0.025],
 's24':[0.4,0.4,0.4,0.25,0.25,3.0,0.3,0.25,0.25], 's25':[0.25,0.25,0.25,0.25,0.25], 's26':[0.5]}
PLAN_MIN = {1:0.5,2:2,3:3.25,4:2,5:3,6:4.25,7:4,8:4.25,9:4,10:3.75,11:4.75,12:5,13:3.5,14:2.5,15:4.25,16:5.5,17:5,18:4,19:7,20:1,21:3.25,22:3.25,23:3.25,24:5.5,25:1.25,26:0.5}
NOTES_ALL = {}
def frames(sid, fr):
    assert len(TIMES[sid]) == len(fr), (sid, len(TIMES[sid]), len(fr))
    for f, t in zip(fr, TIMES[sid]): f['t'] = t
    # the runtime's cue names the next frame by its first shown block's data-label: containers (hosts, bands, covers, the side column)
    # go after the block the frame is about
    for f in fr:
        if isinstance(f.get('show'), list):
            f['show'] = sorted(f['show'], key=lambda i: bool(re.search(r'-(sim\d?|row[a-z]?|side|cv\d?|cq\d?|tl|col)$', i)))
    NOTES_ALL.setdefault(sid, []).extend(f.get('note', '') for f in fr)
    # one caption row at a time: a new row hides the one before it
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
# the number after it; then the powers as <sup>
SUPD, SUBD = '⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻', '₀₁₂₃₄₅₆₇₈₉'
UNITS = r'cm²|mm²|cm|mm|mg/L|g/mL|mL|g|°C|min|s'
# TAILS: the last two words of a block that the pretty wrap still leaves as a one-word last line (handoff-8-2 lesson 16), joined
TAILS = ['grains? Why?', 'dissolve faster?']
def nb_text(t):
    t = re.sub(rf'([\d{SUPD}]\.?) ({UNITS})(?![\w/²³])', r'\1&nbsp;\2', t)
    t = re.sub(r'(\S) ([÷×−+=]) ([\d(])', r'\1&nbsp;\2&nbsp;\3', t)
    for k in TAILS:
        t = t.replace(k, k.replace(' ', '&nbsp;'))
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
# slide 19's scaling lines: two no-wrap steps, the line breaking only between them (review 01, fix 3)
def steps2(a, b):
    return f'<span class="nw">{a}</span> <span class="nw">{b}</span>'
# a blank keeps its unit on its line ("____ g", "____ cm²"; review 01, fix 3): the blank, the unit and its punctuation one no-wrap span
def unitkeep(h):
    return re.sub(r'<span class="gap"></span> ((?:cm|mm)<sup>2</sup>|mg/L|°C|g)(?![\w/])([.,;:?!]?)', r'<span class="nw"><span class="gap"></span> \1\2</span>', h)
# on slide 19 a value and "per 100 g" stay whole ("225 g per 100 g", "____ g per 100 g"; review 01, fix 3)
def perkeep(h):
    return re.sub(r'(\(?)((?:\d[\d.,]*&nbsp;g)|(?:<span class="gap"></span> g)) per 100&nbsp;g(\)?)', r'<span class="nw">\1\2 per 100&nbsp;g\3</span>', h)
def slide(sid, cls, title, sec, ref, body, notes, fr):
    per = '1' if int(sid[1:]) <= 13 else '2'
    body = gapkeep(nb_html(body))
    if sid == 's19': body = perkeep(body)
    body = unitkeep(body)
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
def linecard(i, tag, lines, lab, cls=''):
    # a card over the picture area whose lines show one per frame: lines [(id, label, text)]
    ps = ''.join(f'<p id="{k}" data-label={js(l)}>{t}</p>' for k, l, t in lines)
    return f'      <div class="card lines{(" " + cls) if cls else ""}" id="{i}" data-label="{lab}"><p class="tag">{tag}</p>{ps}</div>'
def rail(p, names=('Think','Talk','Write','Self-check','Compare')):
    return '<ol class="rail">' + ''.join(f'<li id="{p}-r{k+1}">{t}</li>' for k, t in enumerate(names)) + '</ol>'
def sim(sid, name, label, extra=''):
    return f'<div class="sim{extra}" id="{sid}" data-sim="{name}" aria-label="{label}"></div>'
def ans_note(right, reason, wrong):
    # the answer frame's note: the right option and its reason, then each wrong option with its feedback
    return f'{right} is right: {reason} ' + ' '.join(f'{l} ({o}): {f}' for l, o, f in wrong)
# the model captions (B6): labels in the band (34 px, --muted, .lbl: outside the prose budget), filled by the animation itself from its
# own numbers (sims-84 captions(): p.simcap[data-cap][data-k]); a zoom unit of its own
def mcaps(host, ks, i):
    return ''.join(f'<p class="simcap lbl" id="{i}-m{k}" data-cap="{host}" data-k="{k}" data-label="model caption" data-zoom="caption"></p>' for k in ks)
def band(bid, cls, caps=(), host=None, ks=(0,)):
    # a band under a wide slide's picture, as the bench built it (gen_scratch.py band()): the frame's caption rows (44 px), then the
    # model caption lines (34 px); two model caption lines (the trace's) zoom as one unit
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
def rulecard(i, lines, tag='Rule', cls='', ids=None):
    # ids: per line None (shown with the card) or (id, label) of a line revealed on a later frame
    ps = ''.join(f'<p class="big"{(" id=" + js(ids[k][0]) + " data-label=" + js(ids[k][1])) if ids and ids[k] else ""}>{t}</p>' for k, t in enumerate(lines))
    return f'<div class="card rule reg{(" " + cls) if cls else ""}" id="{i}" data-label="rule"><p class="tag">{tag}</p>' + ps + '</div>'
GAP = '<span class="gap"></span>'
def chips(xs): return '<p class="chips">' + ''.join(f'<span class="chip"><span>{c}</span></span>' for c in xs) + '</p>'
# a bank's words are fragments, each its own unit for the readability audit (span.term, unstyled outside a word card)
def bank(xs): return '<p class="bank"><b>Word bank:</b> ' + ' '.join(f'<span class="term">{b}</span>' for b in xs) + '</p>'
# the blueprint's misconceptions and their corrections (lesson sheet, blueprint l84), for the notes
MIS = {1: ('"Sugar that sits at the bottom of iced tea means the tea is full."', 'Water near 0 °C holds about 179 g of sugar per 100 g; the model tea has 5 g. The sugar is slow to dissolve, not past its limit.'),
       2: ('"Stirring lets more solid dissolve."', 'Stirring brings fresh solvent to the surface, so the solid dissolves sooner; the amount that can dissolve is set by the temperature.'),
       3: ('"Crushing a solid changes how much of it can dissolve."', 'Cutting a 1 cm cube into 1 mm cubes multiplies the area by ten, 6 cm² to 60 cm², and the powder dissolves sooner; the solubility is the same.'),
       4: ('"Heating always makes things dissolve faster and more."', 'Warmth tends to speed dissolving and raises the solubility of most solids, but gases dissolve less in warm water, and some solids barely change or dissolve less (Lesson 8.3).'),
       5: ('"A test is fair if it is done carefully."', 'A fair test changes one factor at a time and keeps the others the same: the same mass of sugar, the same volume of water, the same grain size, the same stirring.')}
def mis(n): return f'Misconception {n} (the blueprint): {MIS[n][0]} Its correction: {MIS[n][1]}'
SAFE = 'Safety: in the lab nothing is ever tasted; the tea is a kitchen example, and a classroom test uses sugar or salt in water, in labeled lab glassware. Hot water burns: heat-resistant gloves or tongs.'
# the word and mission icons (lesson sprite, new): the fills --solvent, --solute and --cut with an --ink edge, as the legend
BEAK = lambda x, y, w, h, cls: f'<path d="M{x} {y+h*0.28:.0f}h{w}v{h*0.62:.0f}q0 {h*0.1:.0f} -8 {h*0.1:.0f}h-{w-16}q-8 0 -8 -{h*0.1:.0f}Z" class="{cls}"/><path d="M{x} {y}v{h*0.9:.0f}q0 {h*0.1:.0f} 8 {h*0.1:.0f}h{w-16}q8 0 8 -{h*0.1:.0f}v-{h*0.9:.0f}" fill="none" class="k-ink" stroke-width="4"/>'
DOT = lambda pts: ''.join(f'<circle cx="{x}" cy="{y}" r="5" class="f-solu k-ink" stroke-width="2"/>' for x, y in pts)
SQ = lambda pts, s=14: ''.join(f'<rect x="{x}" y="{y}" width="{s}" height="{s}" class="f-solu k-ink" stroke-width="2"/>' for x, y in pts)
def ISO(cx, cy, s, top='f-solu', left='f-solu', right='f-solu'):
    # a cube in the deck's three-quarter view: the top, left and right faces
    a, b = s * 0.866, s * 0.5
    T = f'M{cx} {cy-s}l{a:.1f} {b:.1f}l-{a:.1f} {b:.1f}l-{a:.1f} -{b:.1f}Z'
    Lf = f'M{cx-a:.1f} {cy-b:.1f}l{a:.1f} {b:.1f}v{s}l-{a:.1f} -{b:.1f}Z'
    R = f'M{cx} {cy}l{a:.1f} -{b:.1f}v{s}l-{a:.1f} {b:.1f}Z'
    return ''.join(f'<path d="{d}" class="{c} k-ink" stroke-width="3" stroke-linejoin="round"/>' for d, c in [(T, top), (Lf, left), (R, right)])
WATCH = lambda cx, cy, r: f'<rect x="{cx-6}" y="{cy-r-12}" width="12" height="10" rx="2" class="f-ink"/><circle cx="{cx}" cy="{cy}" r="{r}" class="f-card2 k-ink" stroke-width="4"/><path d="M{cx} {cy}v-{r*0.65:.0f}M{cx} {cy}l{r*0.45:.0f} {r*0.3:.0f}" class="k-ink" stroke-width="4" stroke-linecap="round"/>'
HEAP = SQ([(52,86),(66,86),(80,86),(94,86),(59,72),(73,72),(87,72)])
SPRITE = '''<svg class="sprite" aria-hidden="true" style="position:absolute;width:0;height:0;overflow:hidden"><defs>
<symbol id="ic-next" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M48 30v40l32-20Z" class="f-acc"/></symbol>
<symbol id="ic-back" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M72 30v40L40 50Z" class="f-acc"/></symbol>
<symbol id="ic-blank" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><rect x="34" y="30" width="52" height="34" rx="4" class="f-ink"/><path d="M52 74h16" class="k-ink" stroke-width="5" stroke-linecap="round"/></symbol>
<symbol id="ic-start" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M30 34v-8h10M90 34v-8H80M30 66v8h10M90 66v8H80" fill="none" class="k-acc" stroke-width="5" stroke-linecap="round"/><path d="M52 38v24l20-12Z" class="f-acc"/></symbol>
<symbol id="ic-rate" viewBox="0 0 160 120">''' + BEAK(14, 14, 92, 96, 'f-solv') + DOT([(36,56),(60,50),(84,58),(46,72)]) + SQ([(50,88),(64,88),(57,74)]) + WATCH(134, 52, 20) + '''</symbol>
<symbol id="ic-sol" viewBox="0 0 160 120">''' + BEAK(36, 10, 88, 100, 'f-solv') + DOT([(56,50),(84,46),(108,54),(66,64),(98,64)]) + HEAP + '''</symbol>
<symbol id="ic-area" viewBox="0 0 160 120">''' + ISO(80, 62, 48) + '''</symbol>
<symbol id="ic-fair" viewBox="0 0 160 120">''' + BEAK(8, 26, 64, 84, 'f-solv') + BEAK(88, 26, 64, 84, 'f-solv') + SQ([(30,90),(42,90),(36,78)], 12) + SQ([(110,90),(122,90),(116,78)], 12) + '''<path d="M136 12l-12 84" class="k-ink" stroke-width="5" stroke-linecap="round"/></symbol>
<symbol id="ic-ind" viewBox="0 0 160 120">''' + BEAK(30, 22, 88, 90, 'f-solv') + SQ([(60,92),(74,92),(67,78)]) + '''<path d="M100 8l-14 92" class="k-ink" stroke-width="5" stroke-linecap="round"/><path d="M132 30a22 22 0 1 1 -10 -14" fill="none" class="k-acc" stroke-width="5" stroke-linecap="round"/><path d="M118 8l6 10-11 2" fill="none" class="k-acc" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="ic-dep" viewBox="0 0 160 120">''' + WATCH(80, 64, 42) + '''</symbol>
<symbol id="ic-ctl" viewBox="0 0 160 120">''' + BEAK(8, 26, 60, 84, 'f-solv') + BEAK(92, 26, 60, 84, 'f-solv') + SQ([(28,90),(40,90),(34,78)], 12) + SQ([(112,90),(124,90),(118,78)], 12) + '''<path d="M72 60h16M72 72h16" class="k-ink" stroke-width="5" stroke-linecap="round"/></symbol>
<symbol id="ic-m1" viewBox="0 0 160 120">''' + BEAK(36, 10, 88, 100, 'f-solv') + DOT([(52,48),(70,44),(90,48),(108,44),(60,62),(80,60),(100,62)]) + HEAP + '''</symbol>
<symbol id="ic-m2" viewBox="0 0 160 120">''' + ISO(52, 62, 34) + ISO(108, 40, 17, 'f-cut') + ISO(108, 84, 17, 'f-cut') + ISO(134, 62, 17, 'f-cut') + '''</symbol>
<symbol id="ic-m3" viewBox="0 0 160 120">''' + BEAK(6, 30, 56, 80, 'f-solv') + BEAK(70, 30, 56, 80, 'f-solv') + SQ([(24,92),(36,92)], 12) + SQ([(88,92),(100,92)], 12) + WATCH(140, 34, 16) + '''</symbol>
</defs></svg>'''

S = []
DQC = ['Does cold tea hold less sugar?', 'Or does the sugar only dissolve more slowly?']
DQ3 = ['Sugar sits on the bottom of a pitcher of iced tea.'] + DQC
DQPAGE = '"When sugar sits on the bottom of a pitcher of iced tea, does the cold tea hold less sugar, or does the sugar only dissolve more slowly?"'
# ---------- 1 cover (the question card shows the driving question as two questions; it answers nothing; plan call 11)
S.append(slide('s01','t-cover','How fast a solid dissolves','Lesson 8.4','Reading §8.4',f'''    <div class="card dq reg"><p class="tag">Driving question</p><p>{DQC[0]}<br>{DQC[1]}</p></div>
    <div class="r800">
      <div class="key">{use('ic-next','Next button')}<b>Next</b><span>next step</span></div>
      <div class="key">{use('ic-back','Back button')}<b>Back</b><span>one step back</span></div>
      <div class="key">{use('ic-blank','Blank button')}<b>Blank</b><span>zoom part by part<br>twice fast: blank</span></div>
      <div class="key">{use('ic-start','Start button')}<b>Start</b><span>full screen</span></div>
    </div>''',
 '<b>Driving question.</b> The page\'s full question: ' + DQPAGE + ' The cover shows it as two questions; slide 3 shows it whole, in three sentences; slides 15 and 16 answer it; the exit ticket (slide 24) argues it. '
 '<b>Order.</b> Unit 8: 8.1 water as a solvent; 8.2 which solutions conduct; 8.3 how much dissolves; 8.4 how fast it dissolves; 8.5 which solids form; 8.6 concentration. '
 '<b>Periods.</b> Period 1 (slides 1 to 13): where dissolving happens, and the three changes that speed it up (warmer water, stirring, smaller pieces); the surface area of a cut cube (8.4.1 and 8.4.2). Period 2 (slides 14 to 26): how fast against how much on model traces, a fair test, checking a recipe, the checkpoints and the exit ticket (8.4.3 and 8.4.4). '
 '<b>What comes first.</b> Lesson 8.3 (solubility in grams per 100 g of water; saturated), Unit 7 (particles move faster when warm) and Unit 1 (a fair test and its variables, Lesson 1.1; repeated trials and precision, Lesson 1.6). '
 '<b>Models.</b> Every particle picture is a sketch, and its caption says so. Every trace is a simulation from a stated model (the page\'s rate model), not measured data; its time is in model units, and the page gives no measured times. '
 '<b>Safety for the whole deck.</b> ' + SAFE + ' '
 '<b>Honors.</b> The page\'s Honors box ("Why a powder dissolves faster but no further") is in slide 16\'s notes only: never on screen, never assessed. '
 '<b>Boundaries.</b> No rate of reaction (the rate of dissolving is a physical process), no energy of dissolving, no Henry\'s law, no molarity (8.6), no solubility rules (8.5), no measured dissolving time. '
 '<b>Sources.</b> CK-12 Introductory Chemistry 16.2 and 16.3; NBS Circular C440, Table 134 (Herzfeld), for the sucrose table; OpenStax Chemistry 2e 11.3; Unit 1, Lessons 1.1 and 1.6. '
 '<b>Clicker.</b> Logitech R800: Next = PageDown, Back = PageUp (while zoomed: exit the zoom), Start/stop = F5 then Escape, Blank = period. Blank zooms one part of the slide per press, animation first; '
 'the press after the last part exits; two fast presses on an unzoomed slide blank the screen. Mouse: click an option to mark it right or wrong; click the slide number or the section label for the slide list. '
 'Laptop: N notes, O overview, T theme, Ctrl+P run-sheet.',
 [dict(note='Two periods. Read the two questions on the card aloud; students copy them. Show the four clicker buttons once, so a zoom or a blank screen is on purpose.')]))
# ---------- 2 hook: two wet towels (the deck's own everyday model; no chemistry; plan call 4)
HL = [('Two towels, just as wet, hang on a line.', None), ('One hangs folded. One hangs open. Which dries first?', 'predict'),
      ('Later, the open towel is dry. The folded one is still damp.', 'later'), ('Did the open towel lose more water, or lose it sooner?', 'predict'),
      ('By evening, both are dry.', 'evening'), ('What changed: how much water left, or how fast?', 'prompt')]
S.append(slide('s02','t-hook','Two wet towels','Hook','Reading §8.4 (an everyday model)',f'''    {sim('s02-sim','towel','A clothesline between two posts with two towels of the same size, both dark with water and dripping: one folded over the line, one hung open. Then the open towel is pale and dry and the folded one still damp. Then both are dry.')}
    <div class="card band fband" id="s02-band"><div class="stack">
''' + '\n'.join(f'      <p class="line" id="s02-l{k}"{(" data-label=" + js(l)) if l else ""}>{t}</p>' for k, (t, l) in enumerate(HL)) + f'''
    </div>
    {mcaps('s02-sim', [0], 's02-band')}</div>''',
 'No chemistry yet: the deck\'s own everyday model (plan call 4). Both towels hold the same water and both lose all of it; the open one loses it sooner, because more of its surface meets the air. '
 'Drying is not dissolving, but both happen only at a surface. Take answers and do not sum up: the summing card ("Like the towels: more surface changed how fast, not how much.") waits for slide 9. '
 'For a question: a windy day dries a towel faster too, because moving air carries the damp air away (slide 8 recalls it).',
 [dict(show='s02-l0',stage='s02-sim:wet',focus='s02-sim',note='Two towels of the same size, just as wet, hang on a line. Both drip. Ask: who has hung up a wet towel?'),
  dict(hide='s02-l0',show='s02-l1',note='Prediction: one hangs folded, one hangs open. Which dries first? Hands up for folded, then open. Count; do not judge.'),
  dict(hide='s02-l1',show='s02-l2',stage='s02-sim:later',note='Later: the open towel is dry, the folded one still damp, darkest at its lower edge.'),
  dict(hide='s02-l2',show='s02-l3',note='Prediction: did the open towel lose more water, or lose it sooner? Collect two answers; do not correct.'),
  dict(hide='s02-l3',show='s02-l4',stage='s02-sim:dry',note='By evening, both towels are dry. Both lost all of their water.'),
  dict(hide='s02-l4',show='s02-l5',note='Ask: what changed, how much water left or how fast? Take answers and do not sum up; slide 9 sums it up.')]))
# ---------- 3 launch: sugar in hot tea and iced tea
LL = [('Sugar goes into a mug of hot tea and a pitcher of iced tea.', None), ('Hot tea: the sugar is gone. Iced tea: grains swirl on the bottom.', 'later')]
S.append(slide('s03','t-launch','Sugar in hot tea and iced tea','Launch','Reading §8.4 opener',f'''    {sim('s03-sim','tea','An illustration: a mug of hot tea with steam over its rim and a pitcher of iced tea with ice floating at the top; sugar grains fall into both. Then the mug holds no sugar, and grains still swirl on the bottom of the pitcher.')}
    <div class="card band fband" id="s03-band"><div class="stack">
''' + '\n'.join(f'      <p class="line" id="s03-l{k}"{(" data-label=" + js(l)) if l else ""}>{t}</p>' for k, (t, l) in enumerate(LL)) + f'''
    </div>
    {mcaps('s03-sim', [0], 's03-band')}</div>
    <div class="qrow" id="s03-pr" data-label="predict, write 60 s"><div class="card"><p class="big">A little later, which tea still shows grains? Why?</p><ol class="frames"><li>I think grains stay in the {GAP} tea <span class="nw">because {GAP}.</span></li></ol></div><div class="timer"></div></div>
    <div class="card reg" id="s03-tp" data-label="CK-12"><p class="tag">CK-12</p><p>Tea "usually has to be stirred for a while" to dissolve all the sugar.</p></div>
    <div class="card reg" id="s03-tq" data-label="two questions"><p class="tag">Two questions</p><p>Two questions hide here. How much can the tea hold? How fast does sugar dissolve?</p></div>
    <div class="card dq reg" id="s03-dq" data-label="driving question"><p>{DQ3[0]}<br>{DQ3[1]}<br>{DQ3[2]}</p></div>''',
 'The page\'s opener: "Sugar stirred into a cup of hot tea is soon gone. In a pitcher of iced tea, grains can still swirl on the bottom a while later. CK-12 notes that tea "usually has to be stirred for a while to get all the sugar dissolved". Two different questions hide here. How much sugar can the tea hold? And how fast does sugar dissolve? This chapter keeps them apart." '
 'Do not resolve it; slides 15 and 16 answer it. Listen for "the iced tea is full" (' + mis(1) + ') '
 'The mug and the pitcher are not a fair comparison: different amounts of tea, so a student may say so (slide 17 comes back to fair tests). '
 + SAFE + ' The driving question as the page writes it: ' + DQPAGE + ' The slide splits it into three sentences.',
 [dict(show='s03-l0',stage='s03-sim:pour',focus='s03-sim',note='Sugar goes into a mug of hot tea and a pitcher of iced tea. Point to the steam and to the ice.'),
  dict(hide=['s03-sim','s03-band'],show='s03-pr',timer=60,note='Prediction with the starter: a little later, which tea still shows grains? Why? Sixty seconds of writing. Collect two answers; do not correct.'),
  dict(hide=['s03-pr','s03-l0'],show=['s03-sim','s03-band','s03-l1'],stage='s03-sim:later',focus='s03-sim',note='Hot tea: the sugar is gone. Iced tea: grains swirl on the bottom. Ask: why would the iced tea keep its grains?'),
  dict(hide=['s03-sim','s03-band'],show='s03-tp',note='CK-12: tea usually has to be stirred for a while to get all the sugar dissolved. Ask: stirred for a while, or would the iced tea never take it all?'),
  dict(hide='s03-tp',show='s03-tq',note='Two questions hide here: how much can the tea hold, and how fast does sugar dissolve? This lesson keeps them apart.'),
  dict(hide='s03-tq',show='s03-dq',note='Read the driving question. Students copy it at the top of the notebook page. Do not answer it yet: slides 15 and 16 do, and the exit ticket (slide 24) argues it.')]))
# ---------- 4 predict now (the anticipation guide ag1, ag2 and ag5 as A, B or C)
def pq(p, n, q, opts, lab, col=True):
    o = ''.join(f'<li class="opt"><b>{l}</b><span>{t}</span></li>' for l, t in zip('ABC', opts))
    return f'      <div class="card check" id="{p}" data-label="{lab}" data-mode="pick"><p class="tag">Question {n}</p><p class="q">{q}</p><ol class="opts{" col1" if col else ""}" data-lay="{"col" if col else "row"}">{o}</ol></div>'
Q1 = 'Sugar sits on the bottom of iced tea. Can the tea hold more sugar?'
Q2 = 'Does stirring let more sugar dissolve in the end?'
Q3 = 'A careful test stirs hot water and leaves cold water unstirred. Is it fair?'
QO1 = ['No, it is full.', 'Yes, far more.', 'Only a little more.']
QO2 = ['No. The same amount, but sooner.', 'Yes. More sugar dissolves.', 'No. Less sugar dissolves.']
QO3 = ['Yes. It was done carefully.', 'Yes, if it is repeated.', 'No. Two variables changed.']
S.append(slide('s04','t-routine pn','Predict now','Predict','Reading §8.4 Before you read',f'''    <div class="scale lbl"><span>A = 1 finger</span><span>B = 2 fingers</span><span>C = 3 fingers</span></div>
    <div class="pnq">
      <div class="stack top">
{pq('s04-q1',1,Q1,QO1,'question 1',False)}
{pq('s04-q2',2,Q2,QO2,'question 2')}
{pq('s04-q3',3,Q3,QO3,'question 3')}
      </div>
    </div>''',
 'No answers on this slide. Students keep their letters; slide 24 returns all three answers. The questions are the page\'s anticipation guide statements ag1, ag2 and ag5 (ag5 applied to a case) as A, B or C; the options are the deck\'s own (the guide has statements only). '
 'Question 1 is answered on slide 15; question 2 on slides 15 (the tea) and 16 (the jar); question 3 on slide 17. ag3 ("Crushing a solid lets more of it dissolve in the same water.") is slide 9; ag4 ("Cutting a cube into smaller cubes increases its total surface area.") is slide 11.',
 [dict(show='s04-q1',note='Hands up: one finger A, two B, three C. Count and write the counts on the board. Do not react. A mouse click on an option only highlights it; there is no grading on this slide. Listen for "it is full" (misconception 1).'),
  dict(hide='s04-q1',show='s04-q2',note='Count hands. Listen for "yes, more sugar dissolves" (misconception 2).'),
  dict(hide='s04-q2',show='s04-q3',note='Count hands. Listen for "yes, it was done carefully" (misconception 5). Keep the three counts for slide 24.')]))
# ---------- 5 targets and words
W = [('ic-rate','rate of dissolving','velocidad de disolución','how fast a solid dissolves, such as grams per minute'),
     ('ic-sol','solubility','solubilidad','the most solute that dissolves at one temperature'),
     ('ic-area','surface area','área superficial','the total area of a solid\'s outside'),
     ('ic-fair','fair test','prueba justa','a test that changes only one variable'),
     ('ic-ind','independent variable','variable independiente','the variable you change on purpose'),
     ('ic-dep','dependent variable','variable dependiente','the result you measure'),
     ('ic-ctl','controlled variable','variable controlada','a variable kept the same in every trial')]
WIC = {'ic-rate':'a beaker of water with sugar dissolving and a stopwatch','ic-sol':'a beaker with sugar spread through it and a heap of solid at the bottom','ic-area':'a cube in a three-quarter view',
       'ic-fair':'two beakers alike, one with a stirring rod','ic-ind':'a beaker with a stirring rod and a turning arrow','ic-dep':'a stopwatch','ic-ctl':'two beakers alike with an equals sign between them'}
wcs = [f'        <div class="wcard" id="s05-w{k+1}">{use(i,"Icon: "+WIC[i],vb="0 0 160 120")}<p class="t">{t}</p><p class="es">{es}</p><p class="m">{m}</p></div>' for k,(i,t,es,m) in enumerate(W)]
IC1 = [('8.4.1','explain with particles why warm water, stirring and smaller pieces speed dissolving.'),('8.4.2','find the surface area of a cube cut into smaller cubes.')]
IC2 = [('8.4.3','tell how fast apart from how much, using model traces.'),('8.4.4','plan a fair test of one factor.')]
ican = lambda i, tag, lab, L: f'''      <div class="card" id="{i}" data-label="{lab}"><p class="tag">{tag}</p><ul class="ican">
''' + '\n'.join(f'        <li><b>{a}</b><span>{b}</span></li>' for a, b in L) + '</ul></div>'
WG = [(0, 2), (2, 4), (4, 6), (6, 7)]
LEG = ('<span class="lg">Amounts</span><span><i class="i-m">g</i>mass (g)</span><span><i class="i-t">°C</i>temperature (°C)</span><span><i class="i-a"><span>cm²</span></i><span>surface area (cm²)</span></span>'
       '<span class="lbr"></span><span class="lg">Parts</span><span class="lsw f8-solv">solvent</span><span class="lsw f8-solu">solute</span><span class="lsw f8-cut">new faces</span>'
       '<span class="lbr"></span><span class="lg">Traces</span><span><svg class="sw" viewBox="0 0 92 46" aria-hidden="true"><path d="M4 38C30 14 60 8 88 8" fill="none" class="k-t20" stroke-width="6" stroke-linecap="round"/><path d="M4 40C34 30 60 24 88 22" fill="none" class="k-t80" stroke-width="6" stroke-linecap="round"/></svg>each glass or jar: its own color</span>'
       '<span><svg class="sw" viewBox="0 0 92 46" aria-hidden="true"><path d="M4 23h84" class="k-ink" stroke-width="6" stroke-linecap="round"/></svg>solid: stirred</span>'
       '<span><svg class="sw" viewBox="0 0 92 46" aria-hidden="true"><path d="M4 23h84" class="k-ink" stroke-width="6" stroke-dasharray="20 14"/></svg>dashed: not stirred</span>')
S.append(slide('s05','t-words','Targets and words','Targets','Reading §8.4 Vocabulary',f'''    <div class="stack">
{ican('s05-ican','I can: period 1','targets, period 1',IC1)}
{ican('s05-ican2','I can: period 2','targets, period 2',IC2)}
''' + '\n'.join(f'''      <div class="words w{b-a}" id="s05-w{'abcd'[q]}" data-label="{'words ' + str(a+1) + ' and ' + str(b) if b - a > 1 else 'word ' + str(b)}">
{chr(10).join(wcs[a:b])}
      </div>''' for q, (a, b) in enumerate(WG)) + f'''
    </div>
    <div class="legend" id="s05-leg" data-label="color code">{LEG}</div>''',
 'The color code: Unit 8\'s, as Lesson 8.1 set it, with three amounts. A mass in grams is brown (--warm), a temperature in °C is orange (--temp), a surface area in cm² or mm² is olive (--area, new in 8.4). A chip that holds both a mass and a temperature colors each part. '
 'The two browns are never the only sign: a mass always carries "g", a temperature "°C", an area "cm²" or "mm²". The water is a pale blue fill and the sugar a pale sand fill, always with the word; the faces a cut makes are pink, named "new faces". '
 'On the traces each glass or jar has its own color and its name written in it; a solid line is stirred, a dashed line not stirred, on every trace. '
 'The seven words are the glossary\'s, each meaning cut to 14 words or fewer, with the Spanish cognates. Others said where they come up: kinetic energy (energía cinética), agitation (agitación), precision (precisión).',
 [dict(show='s05-ican',note='Read the two targets of period 1. Students copy 8.4.1 and 8.4.2. They rate themselves on slide 25.'),
  dict(hide='s05-ican',show='s05-ican2',note='Read the targets of period 2: 8.4.3 and 8.4.4.'),
  dict(hide='s05-ican2',show='s05-wa',note='Choral reading: English term, then the Spanish cognate. Rate of dissolving: how fast a solid dissolves, such as grams per minute. Solubility: the most solute that dissolves at one temperature.'),
  dict(hide='s05-wa',show='s05-wb',note='Surface area: the total area of a solid\'s outside. Fair test: a test that changes only one variable.'),
  dict(hide='s05-wb',show='s05-wc',note='Independent variable: the variable you change on purpose. Dependent variable: the result you measure.'),
  dict(hide='s05-wc',show='s05-wd',note='Controlled variable: a variable kept the same in every trial. The three variables come from Unit 1.'),
  dict(show='s05-leg',note='Color code: grams brown, degrees Celsius orange, square centimeters olive, each with its unit. Water and sugar are pale fills with their words; new faces from cutting are pink. Each trace has its own color and name: solid stirred, dashed not stirred.')]))
SURF = 'A sketch of a sugar crystal, a block of squares, on the floor of a beaker of water, with water molecules (one red oxygen, two white hydrogens) around it'
# ---------- 6 where dissolving happens (wide; the rule card first; the crystal over b11; the check, the prediction, alone; the card; the rule)
S.append(slide('s06','t-concept wide','Where dissolving happens','Surface','Reading §8.4.1',f'''{cover('s06-cv',rulecard('s06-rule',['Dissolving depends on collisions.','Water strikes the particles of the solid.']),'rule')}
    {sim('s06-sim','surface',SURF + '. Then water molecules strike the crystal\'s top and sides, and particles at its surface break away into the water.')}
{band('s06-row','b11',caps('s06',[('A sugar crystal sits in water. Water molecules move all around it.','crystal'),('Water molecules strike the surface. Particles there break away.','hit')]),'s06-sim')}
{cover('s06-cq',check('s06','Where can water pull particles off a sugar crystal?',
  ['Through its whole volume at once','At its surface, where water molecules strike it','Inside it, where water seeps in'],True,
  'B. Dissolving is a surface process. Water strikes the crystal\'s outside.','B',
  ['Water cannot reach the inside until the layers over it are gone.','Right. Dissolving is a surface process. Water strikes the crystal\'s outside.','Water does not get between a crystal\'s particles. It works from the surface inward.']),'check','pcover pchk')}
{cover('s06-cv2',card('s06-c1','Inside','Particles inside wait until the layers over them are gone.','inside'),'card')}
{cover('s06-cv3',rulecard('s06-rule2',['The rate of dissolving is the mass that dissolves each second or minute.']),'rule')}''',
 'The reading\'s §8.4.1, "Dissolving happens at the surface" (a neutral title here, so that the check stays a prediction; plan call 5): "A solid dissolves only where water touches it. Dissolving depends on collisions between water molecules and the particles of the solid." '
 'CK-12: dissolving "depends upon the collisions that occur between the solvent molecules and the particles in the solid crystal"; "anything that can be done to increase the frequency of those collisions and/or to give those collisions more energy will increase the rate of dissolution". '
 'The Texas standard names three changes: a higher temperature, stirring, and a larger surface area (slides 7 to 10). The reading\'s callout: "How fast? The rate of dissolving. How much? The solubility, from Lesson 8.3." '
 'The check is u84-r1, asked before the picture answers it; the bank\'s fourth option, said: "only at its corners, where two or three edges meet": every part of the surface the water touches can dissolve.',
 [dict(show=['s06-cv','s06-rule'],note='Students copy the rule card: dissolving depends on collisions. Water strikes the particles of the solid: its molecules hit them.'),
  dict(hide='s06-cv',show=['s06-sim','s06-row','s06-p0'],stage='s06-sim:crystal',focus='s06-sim',note='A sugar crystal, a block of particles, sits in water. Water molecules move all around it. The picture is a sketch: real particles are far smaller and far more numerous.'),
  dict(hide=['s06-sim','s06-row'],show=['s06-cq','s06-check'],note='The check is the prediction. Hands up for A, B or C. The check stands alone.'),
  dict(show='s06-ans',hide='s06-q',cls={'s06-b':'right','s06-check':'done'},note='The question steps back for the answer line. ' + ans_note('B','dissolving is a surface process: water molecules strike the particles on the crystal\'s outside.',[('A','its whole volume','water cannot reach the particles inside until the layers over them are gone.'),('C','inside it','water does not get between a crystal\'s particles; it works from the surface inward.')])),
  dict(hide='s06-cq',show=['s06-sim','s06-row','s06-p1'],stage='s06-sim:hit',focus='s06-sim',note='Watch: water molecules strike the surface, and particles there break away into the water. Only the outside layer is open to the water.'),
  dict(hide=['s06-sim','s06-row'],show=['s06-cv2','s06-c1'],note='Particles inside wait until the layers over them are gone.'),
  dict(hide='s06-cv2',show=['s06-cv3','s06-rule2'],note='Students copy the rule card: the rate of dissolving is the mass that dissolves each second or minute. It says how fast; the solubility (Lesson 8.3) says how much.')]))
# ---------- 7 warmer water (wide; the crystal over b11; the rule card; the check alone; the card)
S.append(slide('s07','t-concept wide','Warmer water','Temperature','Reading §8.4.1',f'''    {sim('s07-sim','surface',SURF + ', at room temperature. Then the water is warmer: its molecules move faster, with longer motion lines, and more particles break away.')}
{band('s07-row','b11',caps('s07',[('Water at room temperature strikes the crystal.','room temperature'),('Warm the water. How will its molecules hit the crystal?','predict'),('Warmer: they hit more often and harder. More particles break away.','warmer')]),'s07-sim')}
{cover('s07-cv',rulecard('s07-rule',['Heating gives water molecules more kinetic energy.','They hit more often, with more force.']),'rule')}
{cover('s07-cq',check('s07','Why does sugar dissolve faster in hot tea?',
  ['Its water molecules hit the sugar more often and harder.','Hot water has more room for the sugar.','The sugar melts first in hot tea.'],True,
  'A. More kinetic energy means more frequent, harder collisions.','A',
  ['Right. More kinetic energy means more frequent, harder collisions.','Hot water can hold more sugar. That is how much, not how fast.','Sugar does not melt in hot tea. Its molecules break away into the water.']),'check','pcover pchk')}
{cover('s07-cv2',card('s07-c1','How much','Temperature also changes how much can dissolve (Lesson 8.3). Period 2 comes back to it.','how much'),'card')}''',
 'The reading\'s §8.4.1, "Temperature and stirring": "Heating the water gives its molecules more kinetic energy. They hit the solid more often and with more force. Both make the solid dissolve faster, CK-12 explains. So sugar tends to dissolve faster in hot tea than in iced tea." '
 'CK-12: the solvent molecules collide "with greater frequency", and "the collisions occur with more force. Both factors increase the rate at which the solute dissolves." '
 + SAFE + ' ' + mis(4) + ' It begins here: slide 16 finishes it. The check is u84-r2; the bank\'s fourth option, said: "its heat breaks the sugar molecules apart": sugar molecules stay whole when they dissolve.',
 [dict(show=['s07-sim','s07-row','s07-p0'],stage='s07-sim:warm/still',focus='s07-sim',note='Water at room temperature strikes the crystal. Point to the motion lines behind each molecule.'),
  dict(show='s07-p1',note='Prediction: warm the water. How will its molecules hit the crystal? Collect two answers; do not judge.'),
  dict(show='s07-p2',stage='s07-sim:warm',note='Warmer water: the molecules move faster, so they hit more often and harder. More particles break away each second.'),
  dict(hide=['s07-sim','s07-row'],show=['s07-cv','s07-rule'],note='Students copy the rule card: heating gives water molecules more kinetic energy. They hit more often, with more force.'),
  dict(hide='s07-cv',show=['s07-cq','s07-check'],note='Hands up for A, B or C. The check stands alone. Listen for "the sugar melts".'),
  dict(show='s07-ans',hide='s07-q',cls={'s07-a':'right','s07-check':'done'},note='The question steps back for the answer line. ' + ans_note('A','more kinetic energy means more frequent and more forceful collisions, and both raise the rate.',[('B','more room','hot water can hold more sugar, but that is how much, not how fast; the tea holds only 5 g anyway.'),('C','it melts','sugar does not melt in hot tea; its molecules break away into the water.')])),
  dict(hide='s07-cq',show=['s07-cv2','s07-c1'],note='Temperature also changes how much can dissolve, the solubility of Lesson 8.3. Period 2 comes back to it on slide 16.')]))
# ---------- 8 stirring (wide; the crystal over b11; the rule card; the card; the check alone)
S.append(slide('s08','t-concept wide','Stirring','Stirring','Reading §8.4.1',f'''    {sim('s08-sim','surface',SURF + ': not stirred, sugar discs crowd the water at its surface. Then the water is stirred: curved arrows carry the crowded water away and fresh water reaches the crystal.')}
{band('s08-row','b11',caps('s08',[('Not stirred: dissolved sugar crowds the water at the surface.','not stirred'),('Stir the water. What happens near the surface?','predict'),('Stirred: fresh water is carried to the surface.','stirred')]),'s08-sim')}
{cover('s08-cv',rulecard('s08-rule',['Stirring (agitation) carries the crowded water away.','Fresh water keeps reaching the solid.']),'rule')}
{cover('s08-cv2',card('s08-c1','Not stirred','An unstirred lump still dissolves. It just takes much longer.','not stirred'),'card')}
{cover('s08-cq',check('s08','Why does an unstirred lump dissolve slowly, even in plenty of water?',
  ['Without a spoon, it cannot start.','Unstirred water is colder.','The water touching it fills with sugar.'],True,
  'C. Its surface water fills with sugar. Stirring brings fresh water.','C',
  ['It starts at once. The water\'s own motion slowly brings fresh water.','Stirring does not change the temperature here. It changes which water touches the lump.','Right. Its surface water fills with sugar. Stirring brings fresh water.']),'check','pcover pchk')}''',
 'The reading\'s §8.4.1, "Temperature and stirring": "Without stirring, the water right at the surface of the sugar fills up with dissolved sugar. That makes it harder for more sugar to dissolve. Stirring, or agitation, carries that water away. It keeps bringing fresh water to the sugar. An unstirred lump still dissolves in the end." '
 'CK-12: "the water right at the surface of the solute becomes saturated with dissolved sugar molecules, meaning that it is more difficult for additional solute to dissolve"; stirring "allows fresh solvent molecules to continually be in contact with the solute". '
 'The towels on a windy day (slide 2): moving air carries the damp air away. The random motion of the water brings fresh water slowly. The check is u84-r4; the bank\'s fourth option, dropped because its feedback would answer Predict now question 2 (slides 15 and 16): "unstirred water can hold less sugar in total".',
 [dict(show=['s08-sim','s08-row','s08-p0'],stage='s08-sim:still',focus='s08-sim',note='Not stirred: dissolved sugar, the pale discs, crowds the water at the crystal\'s surface.'),
  dict(show='s08-p1',note='Prediction: stir the water. What happens near the surface? Collect two answers; do not judge.'),
  dict(show='s08-p2',stage='s08-sim:stir',note='Stirred: the arrows carry the crowded water away, and fresh water is carried to the surface. More particles can break away.'),
  dict(hide=['s08-sim','s08-row'],show=['s08-cv','s08-rule'],note='Students copy the rule card: stirring, or agitation, carries the crowded water away. Fresh water keeps reaching the solid.'),
  dict(hide='s08-cv',show=['s08-cv2','s08-c1'],note='An unstirred lump still dissolves: the water\'s own random motion slowly brings fresh water. It just takes much longer. Like a towel on a still day (slide 2).'),
  dict(hide='s08-cv2',show=['s08-cq','s08-check'],note='Hands up for A, B or C. The check stands alone.'),
  dict(show='s08-ans',hide='s08-q',cls={'s08-c':'right','s08-check':'done'},note='The question steps back for the answer line. ' + ans_note('C','the water right at its surface fills with dissolved sugar, which slows further dissolving; stirring brings fresh water.',[('A','it cannot start','it starts at once; the random motion of the water slowly brings fresh water.'),('B','colder','stirring does not change the temperature here; it changes which water touches the lump.')]))]))
# ---------- 9 a cube and grains (wide; the cube and the heap over b11; the rule card and the cards after drop; the check alone)
S.append(slide('s09','t-concept wide','A cube and grains','Surface area','Reading §8.4.1',f'''    {sim('s09-sim','pieces','A drawing: a sugar cube and a heap of granulated sugar of the same mass. Then each goes into a beaker of the same water, neither stirred. Then the grains are gone and the cube is still there.')}
{band('s09-row','b11',caps('s09',[('A sugar cube and the same mass of granulated sugar.','the same mass'),('Each goes into the same water. Neither is stirred.','into water'),('Neither is stirred. Which is gone first?','predict'),('The grains are gone. The cube is still there.','grains gone')]),'s09-sim')}
{cover('s09-cv',rulecard('s09-rule',['Dissolving happens at the surface.','More surface open to water: faster.']),'rule')}
{cover('s09-cv2',card('s09-c1','Like the towels','Like the towels: more surface changed how fast, not how much.','like the towels'),'card')}
{cover('s09-cv3',card('s09-c2','Grinding','Grinding keeps the mass the same. It does not change how much can dissolve.','grinding'),'card')}
{cover('s09-cq',check('s09','Two sugar tablets have the same mass. Why does the crushed one dissolve faster?',
  ['More of its surface is open to water.','Crushing splits its molecules.','Crushing warms the sugar.'],True,
  'A. Dissolving happens at the surface, and crushing adds surface.','A',
  ['Right. Dissolving happens at the surface, and crushing adds surface.','Crushing makes smaller pieces. The molecules stay whole.','Any warming from crushing is tiny. The extra surface is what matters.']),'check','pcover pchk')}''',
 'The reading\'s §8.4.1, "Surface area" (a neutral title here; plan call 5): "Dissolving happens at the surface. So the more of a solid\'s outside the water can touch, the faster it dissolves. The surface area of a solid is the total area of its outside. The same mass of solid dissolves faster when it is ground into small pieces." '
 'CK-12: dissolving is "a surface phenomenon"; "A given quantity of solute dissolves faster when it is ground into small particles"; granulated sugar "exposes far more surface area to the solvent and dissolves more quickly than a sugar cube". '
 'Each piece has new faces the water can reach; more particles sit at a surface at any moment, so more break away each second. ' + mis(3) + ' The anticipation guide\'s ag3 is answered here: in the tea model, a lump and the same lump cut into 1,000 grains both end at 5 g. '
 'u84-r3 is said here (the cube and the granulated sugar: more of the sugar\'s surface is open to the water). The check is u84-s2; the bank\'s fourth option, said: "crushing raises its solubility a great deal": crushing changes how fast, not how much can dissolve.',
 [dict(show=['s09-sim','s09-row','s09-p0'],stage='s09-sim:same',focus='s09-sim',note='A sugar cube and the same mass of granulated sugar. Ask: which has more outside?'),
  dict(show='s09-p1',stage='s09-sim:drop/still',note='Each goes into the same water, at the same temperature. Neither is stirred.'),
  dict(show='s09-p2',note='Prediction: which is gone first? Hands up for the cube, then the grains.'),
  dict(show='s09-p3',stage='s09-sim:drop',note='The grains are gone. The cube is still there, smaller, with dissolved sugar around it.'),
  dict(hide=['s09-sim','s09-row'],show=['s09-cv','s09-rule'],note='Students copy the rule card: dissolving happens at the surface. More surface open to water: faster.'),
  dict(hide='s09-cv',show=['s09-cv2','s09-c1'],note='Back to the towels on slide 2: the open towel had more surface in the air. More surface changed how fast, not how much.'),
  dict(hide='s09-cv2',show=['s09-cv3','s09-c2'],note='Grinding keeps the mass the same. It does not change how much can dissolve, only how fast.'),
  dict(hide='s09-cv3',show=['s09-cq','s09-check'],note='Hands up for A, B or C. The check stands alone.'),
  dict(show='s09-ans',hide='s09-q',cls={'s09-a':'right','s09-check':'done'},note='The question steps back for the answer line. ' + ans_note('A','dissolving happens at the surface, and crushing adds surface.',[('B','it splits its molecules','crushing breaks the solid into smaller pieces; the molecules stay whole.'),('C','it warms the sugar','any warming from crushing is tiny; the extra surface is what matters.')]))]))
# ---------- 10 three ways to speed it up (wide; the rule card first; the three panels over b11; the card, line by line; the check alone)
S.append(slide('s10','t-concept wide','Three ways to speed it up','Surface','Reading §8.4.1',f'''{cover('s10-cv',rulecard('s10-rule',['Three changes speed up dissolving.','Each one works at the surface.']),'rule')}
    {sim('s10-sim','surface','Three sketches side by side of a sugar crystal at the floor of a beaker: not stirred, with dissolved sugar crowding the water at its surface; stirred, with arrows carrying fresh water to it; warmer, with molecules moving faster.')}
{band('s10-row','b11',caps('s10',[('Not stirred, stirred and warmer, side by side.','side by side')]),'s10-sim')}
{cover('s10-cv2',linecard('s10-c1','Three changes',[('s10-l1','warmer water','Warmer water: more frequent, harder collisions.'),('s10-l2','stirring','Stirring: fresh water at the surface.'),('s10-l3','more surface','More surface area: more of the solid open to collisions.')],'three changes'),'card')}
{cover('s10-cq',check('s10','Which change would NOT make a sugar cube dissolve faster?',
  ['stirring the water','crushing the cube','cooling the water'],False,
  'C. Cooler water molecules hit less often and less hard.','C',
  ['Stirring brings fresh water to the surface.','Crushing opens more surface to the water.','Right. Cooler water molecules hit less often and less hard.']),'check','pcover pchk')}''',
 'The reading\'s callout "Faster dissolving": a higher temperature, stirring and more surface area each tend to make dissolving faster. Its figure caption: "A sketch, not to scale: real particles are far smaller and far more numerous, and most water molecules are not drawn. It shows CK-12\'s explanations of stirring and temperature." '
 'The reading\'s review table says "tends to be faster" for all three. The check is u84-s1; the bank\'s fourth option, said: "warming the water" (it speeds dissolving).',
 [dict(show=['s10-cv','s10-rule'],note='The rule first: it sums up slides 6 to 9. Students copy it: three changes speed up dissolving. Each one works at the surface.'),
  dict(hide='s10-cv',show=['s10-sim','s10-row','s10-p0'],stage='s10-sim:three',focus='s10-sim',note='Three sketches side by side: not stirred, stirred and warmer. Point to the crowded water, the arrows and the long motion lines.'),
  dict(hide=['s10-sim','s10-row'],show=['s10-cv2','s10-c1','s10-l1'],note='Warmer water: more frequent, harder collisions (slide 7).'),
  dict(show='s10-l2',note='Stirring: fresh water at the surface (slide 8).'),
  dict(show='s10-l3',note='More surface area: more of the solid open to collisions (slide 9).'),
  dict(hide='s10-cv2',show=['s10-cq','s10-check'],note='Hands up for A, B or C. The check stands alone. Stress the word NOT.'),
  dict(show='s10-ans',hide='s10-q',cls={'s10-c':'right','s10-check':'done'},note='The question steps back for the answer line. ' + ans_note('C','cooler water molecules collide less often and less hard, so the cube dissolves more slowly.',[('A','stirring','stirring brings fresh water to the surface, which speeds dissolving.'),('B','crushing','crushing exposes more surface, which speeds dissolving.')]))]))
# ---------- 11 cutting a cube (wide; the rule card first; the cube over b10; the rule card; the card; the check alone)
S.append(slide('s11','t-concept wide','Cutting a cube','Surface area','Reading §8.4.2',f'''{cover('s11-cv',rulecard('s11-rule',['A cube with edge E has six square faces.','Its area is 6E².']),'rule')}
    {sim('s11-sim','cube','A 1 centimeter sugar cube in a three-quarter view: six faces of 1 square centimeter, 6 square centimeters in all. Then it is cut in half along each edge, and its 8 pieces move apart, each 0.5 centimeters, showing the new faces in pink: 12 square centimeters in all.')}
{band('s11-row','b10',caps('s11',[('A 1 cm cube: six faces of 1 cm² each, so 6 cm².','1 cm cube'),('Cut it in half along each edge. How many cubes? How much area?','predict'),
  ('Cut in half along each edge.','cut in half'),('8 cubes, each 0.5 cm. New faces appear: 12 cm² in all.','pieces apart')]))}
{cover('s11-cv2',rulecard('s11-rule2',['n pieces along each edge make n³ cubes.','Their total area is n times as large.']),'rule')}
{cover('s11-cv3',card('s11-c1','The same mass','The volume and the mass stay the same.','the same mass'),'card')}
{cover('s11-cq',check('s11','A 2 cm cube is cut into 1 cm cubes. What is their total surface area?',
  ['24 cm²','48 cm²','192 cm²'],False,
  'B. 8 cubes of 6 cm² each: 48 cm², twice the 24 cm².','B',
  ['That is the area before cutting. The cuts add new faces.','Right. 8 cubes of 6 cm² each: 48 cm², twice the 24 cm².','That is 24 cm² × 8. Each small cube has only 6 cm².']),'check','pcover pchk')}''',
 'The reading\'s §8.4.2, "Cutting a cube": "A cube with edge E has six square faces. So its area is 6E². Cut it into smaller cubes, with n pieces along each edge. That makes n × n × n = n³ cubes. Each has edge E ÷ n. Each small cube has an area of 6(E ÷ n)². All of them together have 6E² × n. That is n times the area of the whole cube. The volume and the mass stay the same." '
 'u84-r5 is this slide\'s cut: a 1 cm cube into 0.5 cm cubes, 8 × 1.5 cm² = 12 cm². The anticipation guide\'s ag4 (agree) is answered here. u84-r6 is not said here: checkpoint 2 (slide 22) asks it. '
 'The drawing moves the pieces apart a little more upward than sideways, so that no piece hides another in this view. The check is u84-s3; the bank\'s fourth option, said: "6 cm²", the area of one small cube.',
 [dict(show=['s11-cv','s11-rule'],note='The rule first. Students copy it: a cube with edge E has six square faces. Its area is 6E², six times E times E.'),
  dict(hide='s11-cv',show=['s11-sim','s11-row','s11-p0'],stage='s11-sim:whole',focus='s11-sim',note='A 1 cm cube: six faces of 1 cm² each, so 6 cm². Count the faces you cannot see: three.'),
  dict(show='s11-p1',note='Prediction: cut it in half along each edge. How many cubes? How much area? Students write two numbers.'),
  dict(show='s11-p2',stage='s11-sim:cut2/still',note='Cut in half along each edge: the lines show where.'),
  dict(show='s11-p3',stage='s11-sim:cut2',note='8 cubes, each 0.5 cm, each with 1.5 cm². The new faces are pink. 8 × 1.5 cm² = 12 cm² in all, twice the area.'),
  dict(hide=['s11-sim','s11-row'],show=['s11-cv2','s11-rule2'],note='Students copy the rule card: n pieces along each edge make n³ cubes. Their total area is n times as large. Here n = 2: 8 cubes, twice the area.'),
  dict(hide='s11-cv2',show=['s11-cv3','s11-c1'],note='The volume and the mass stay the same: no sugar is added or lost by cutting.'),
  dict(hide='s11-cv3',show=['s11-cq','s11-check'],note='Hands up for A, B or C. The check stands alone.'),
  dict(show='s11-ans',hide='s11-q',cls={'s11-b':'right','s11-check':'done'},note='The question steps back for the answer line. ' + ans_note('B','8 cubes of 6 cm² each make 48 cm², twice the 24 cm² of the whole cube.',[('A','24 cm²','that is the area before cutting; the cuts add new faces.'),('C','192 cm²','that multiplies the whole cube\'s 24 cm² by 8; each small cube has only 6 cm².')]))]))
# ---------- 12 from cubes to a powder (wide; the cube over b10; the I do and we do cards and the cards over it; the check alone)
def docard(i, tag, lines, lab):
    ps = ''.join(f'<p id="{k}" data-label={js(l)}>{eqline(t)}</p>' for k, l, t in lines)
    return f'      <div class="card lines ido" id="{i}" data-label="{lab}"><p class="tag">{tag}</p>{ps}</div>'
S.append(slide('s12','t-concept wide','From cubes to a powder','Surface area','Reading §8.4.2',f'''    {sim('s12-sim','cube','A 1 centimeter cube with a grid of 10 by 10 on each face, to be cut into 1 millimeter cubes. Then one 1 millimeter cube, enlarged in an inset: 0.06 square centimeters; 1,000 of them, 60 square centimeters. Then a 2 centimeter cube to be cut into 0.5 centimeter cubes.')}
{band('s12-row','b10',caps('s12',[('Now cut the 1 cm cube into 1 mm cubes.','1 mm cubes'),('Cut finer, into 1 mm cubes. More area than 12 cm², or less?','predict'),
  ('One 1 mm cube, enlarged. 1,000 of them: 60 cm².','1,000 cubes'),('A 2 cm cube is cut into 0.5 cm cubes. What is their total area?','we do')]))}
{cover('s12-cv',docard('s12-i','I do',[('s12-i1','I do: the count','10 pieces along each edge: 10³ = 1,000 cubes.'),('s12-i2','I do: one cube','One small cube: 6 × (0.1 cm)² = 0.06 cm².'),('s12-i3','I do: in all','1,000 × 0.06 cm² = 60 cm², ten times the area.')],'I do'),'I do')}
{cover('s12-cv2',card('s12-c1','Units','Keep the units straight: ' + eqline('1 cm² = 10 mm × 10 mm = 100 mm²') + '.','units'),'card')}
{cover('s12-cv3',docard('s12-w','We do',[('s12-w1','we do: the count','4 pieces along each edge: 64 cubes of 1.5 cm² each.'),('s12-w2','we do: in all','64 × 1.5 cm² = 96 cm², four times 24 cm².')],'we do'),'we do')}
{cover('s12-cv4',card('s12-c2','A model','Real grains are not perfect cubes. The pattern holds: finer pieces, more area.','a model'),'card')}
{cover('s12-cq',check('s12','A 1 cm cube is cut into 0.25 cm cubes. How many times the area?',
  ['4 times','16 times','64 times'],False,
  'A. 4 pieces along each edge: 64 cubes and 4 times the area, 24 cm².','A',
  ['Right. 4 pieces along each edge: 64 cubes and 4 times the area, 24 cm².','16 is the count on one face. The area grows by the number along each edge.','64 is the number of cubes. Each is smaller, so the area grows only 4 times.']),'check','pcover pchk')}''',
 'The reading\'s §8.4.2, "From cubes to a powder": "Real grains are not perfect cubes. So this arithmetic is a model of a powder, not a measurement of one. It still shows the pattern. The finer the pieces, the greater the area. A box-shaped solid works the same way. Cut into cubes of edge e, a volume V makes V ÷ e³ cubes. Their total area is 6V ÷ e." '
 'I do: the page\'s we1, a 1 cm cube into 1 mm (0.1 cm) cubes; its check: 6E² × n = 6 cm² × 10 = 60 cm², or 6,000 mm². We do: the page\'s we2, a 2 cm cube into 0.5 cm cubes; its check: 6 × (2 cm)² = 24 cm², × 4 = 96 cm². '
 'The reading: "Keep the units straight. An area is a length times a length. So 1 cm² = 10 mm × 10 mm = 100 mm², not 10 mm². Use one length unit all through a problem. Convert the area only at the end." The model is of a powder, not a measurement. '
 'The check is u84-s4 (its stem rewritten as a question, plan section 7); the bank\'s fourth option, said: "0.25": cutting adds faces, so the area grows, it does not shrink.',
 [dict(show=['s12-sim','s12-row','s12-p0'],stage='s12-sim:mm/still',focus='s12-sim',note='Now cut the 1 cm cube into 1 mm cubes. The grid shows 10 pieces along each edge.'),
  dict(show='s12-p1',note='Prediction: cut finer, into 1 mm cubes. More area than 12 cm², or less? Hands up for more, then less.'),
  dict(hide=['s12-sim','s12-row'],show=['s12-cv','s12-i','s12-i1'],note='I do. Think aloud: 10 pieces along each edge, so 10 × 10 × 10 = 1,000 cubes.'),
  dict(show='s12-i2',note='One small cube has an edge of 0.1 cm: 6 × (0.1 cm)² = 0.06 cm². Keep one length unit, the centimeter.'),
  dict(show='s12-i3',note='1,000 × 0.06 cm² = 60 cm², ten times the 6 cm². Check: 6E² × n = 6 cm² × 10 = 60 cm².'),
  dict(hide='s12-cv',show=['s12-sim','s12-row','s12-p2'],stage='s12-sim:mm',focus='s12-sim',note='One 1 mm cube, enlarged in the inset: 0.06 cm². 1,000 of them: 60 cm².'),
  dict(hide=['s12-sim','s12-row'],show=['s12-cv2','s12-c1'],note='Keep the units straight: 1 cm² is 10 mm × 10 mm = 100 mm², not 10 mm². So 60 cm² is 6,000 mm².'),
  dict(hide='s12-cv2',show=['s12-sim','s12-row','s12-p3'],stage='s12-sim:wedo',focus='s12-sim',note='We do: a 2 cm cube is cut into 0.5 cm cubes. What is their total area? Students say each step before the press: how many pieces along each edge?'),
  dict(hide=['s12-sim','s12-row'],show=['s12-cv3','s12-w','s12-w1'],note='4 pieces along each edge: 4 × 4 × 4 = 64 cubes, each 6 × (0.5 cm)² = 1.5 cm².'),
  dict(show='s12-w2',note='64 × 1.5 cm² = 96 cm², four times the 24 cm² of the whole cube. Check: 6 × (2 cm)² = 24 cm², × 4 = 96 cm².'),
  dict(hide='s12-cv3',show=['s12-cv4','s12-c2'],note='Real grains are not perfect cubes, so this is a model of a powder. The pattern holds: finer pieces, more area.'),
  dict(hide='s12-cv4',show=['s12-cq','s12-check'],note='Hands up for A, B or C. The check stands alone.'),
  dict(show='s12-ans',hide='s12-q',cls={'s12-a':'right','s12-check':'done'},note='The question steps back for the answer line. ' + ans_note('A','4 pieces along each edge make 64 cubes and 4 times the area, 24 cm².',[('B','16 times','16 is 4 × 4, the count on one face; the area grows by the number along each edge.'),('C','64 times','64 is the number of cubes; each is smaller, so the area grows only 4 times.')]))]))
# ---------- 13 one picture: what speeds dissolving (t-summary tfill: the cubes left, the chain of five rows right, then the write card)
RV = ['A solid dissolves only at its surface.','Warmer water: molecules hit more often and harder.','Stirring brings fresh water to the surface.','Smaller pieces: more surface open to the water.','n pieces along each edge: n times the area.']
rvr = '\n'.join(f'          <tr><td><span class="rv" id="s13-r{k+1}" data-label="step {k+1}"><span class="rn">{k+1}</span><span class="rx">{a}</span></span></td></tr>' for k, a in enumerate(RV))
S.append(slide('s13','t-summary tfill','One picture: what speeds dissolving','Summary','Reading §8.4.1, §8.4.2',f'''    <div class="pcol" id="s13-pc">{sim('s13-sim','cube','Two cubes of the same mass side by side: a 1 centimeter cube, 6 square centimeters, and the same cube cut into 1 millimeter cubes, 60 square centimeters. Then the same two cubes with no areas.')}</div>
    <div class="s13r">
      <table class="tbl rvt" id="s13-tbl" data-label="the chain">
        <tbody>
{rvr}
        </tbody>
      </table>
      <div class="card s13wc" id="s13-w" data-label="write 90 s"><p class="tag">Write</p><ol class="frames"><li>Dissolving happens only at the {GAP}.</li><li>Stirring brings {GAP} water to the surface.</li><li>10 pieces along each edge make the area {GAP} times as large.</li></ol>{bank(["surface","center","fresh","crowded","10","100","1,000"])}<div class="timer"></div></div>
    </div>''',
 'One picture closes period 1: a solid dissolves at its surface, and three changes speed it up there. The reading\'s summary for 8.4.1: "Dissolving happens at the surface, through collisions of water molecules with the solid. Warmer water collides more often and harder; stirring brings fresh water to the surface; more surface area opens more of the solid to collisions. Each tends to make dissolving faster." '
 'For 8.4.2: "A cube cut into n pieces along each edge makes n³ cubes with n times the area." The write step\'s answers: surface; fresh; 10 ("center", "crowded", "100" and "1,000" are the traps: 1,000 is the number of cubes, not the area). Period 1 ends here: collect three notebooks.',
 [dict(show=['s13-tbl','s13-r1'],stage='s13-sim:sum',focus='s13-sim',note='Step 1: a solid dissolves only at its surface, where water molecules strike it (slide 6).'),
  dict(show='s13-r2',note='Step 2: warmer water: its molecules hit more often and harder (slide 7).'),
  dict(show='s13-r3',note='Step 3: stirring brings fresh water to the surface (slide 8).'),
  dict(show='s13-r4',note='Step 4: smaller pieces: more surface open to the water (slide 9).'),
  dict(show='s13-r5',note='Step 5: n pieces along each edge give n times the area: the 1 cm cube cut into 1 mm cubes goes from 6 cm² to 60 cm², with the same mass (slides 11 and 12).'),
  dict(hide='s13-tbl',show='s13-w',timer=90,stage='s13-sim:sum/blank',note='Ninety seconds of writing with the frames and the bank; the chain steps back, and the picture loses its areas. Answers: surface; fresh; 10. End of period 1; collect three notebooks.')]))
# ---------- 14 warm-up (period 2 starts)
S.append(slide('s14','t-turn two','Warm-up','Warm-up','Reading §8.4.1, §8.4.2',f'''    <div class="qrow" id="s14-q" data-label="answer in your notebook, 90 s">
      <div class="card"><p>Answer in your notebook.</p><ol class="frames"><li>At its {GAP}, where {GAP} strike it.</li><li>It brings {GAP} water to the solid's {GAP}.</li><li>{GAP} cubes × {GAP} cm² = {GAP} cm²</li></ol>{bank(["surface","center","water molecules","fresh","27","6","162"])}</div>
      <div class="timer"></div>
    </div>
    <table class="tbl fill wu" id="s14-tbl">
      <thead><tr><th>Question</th><th>Answer</th></tr></thead>
      <tbody>
        <tr><td>Where does a solid dissolve?</td><td class="slot"><span data-b="s14-a1" data-label="answer 1">At its surface, where water molecules strike it.</span></td></tr>
        <tr><td>Why does stirring speed up dissolving?</td><td class="slot"><span data-b="s14-a2" data-label="answer 2">It brings fresh water to the solid's surface.</span></td></tr>
        <tr><td>A 3 cm cube is cut into 1 cm cubes. What is their total area?</td><td class="slot"><span data-b="s14-a3" data-label="answer 3">{eqline('27 cubes × 6 cm² = 162 cm²')}</span></td></tr>
      </tbody>
    </table>''',
 'Period 2 starts here. The three questions retrieve period 1: the surface (slide 6), stirring (slide 8) and the page\'s we3, a 3 cm cube cut into 1 cm cubes: 27 cubes × 6 cm² = 162 cm², three times its 54 cm² (tolerance ±0.8 cm²). The frames and the bank support the written answers.',
 [dict(note='Students read the three questions while you take attendance.'),
  dict(show='s14-q',timer=90,note='Ninety seconds. Students answer in the notebook with the three frames; the word bank stays up.'),
  dict(show='s14-a1',note='At its surface, where water molecules strike it. Listen for "all through it".'),
  dict(show='s14-a2',note='It brings fresh water to the solid\'s surface, away from the crowded water.'),
  dict(show='s14-a3',note='3 pieces along each edge: 27 cubes of 6 cm² each, 162 cm², three times the 54 cm² of the whole cube.')]))
# ---------- 15 three glasses of tea (wide; the chart over b12; the rule card; the card, line by line; the check alone)
S.append(slide('s15','t-concept wide','Three glasses of tea','Rate and solubility','Reading §8.4.3',f'''    {sim('s15-sim','trace','Three glasses of tea, iced at 0 degrees Celsius, room at 20 and hot at 80, each with 5 grams of sugar in 100 grams of water. Then a chart: sugar dissolved, 0 to 6 grams per 100 grams of water, against time from 0 to 70 model units, with a dotted line at 5 grams added. Each trace rises and levels off at 5 grams, the hot one first. Then the three glasses stirred, beside the room glass not stirred, dashed: each stirred trace finishes sooner, at the same 5 grams.')}
{band('s15-row','b12',caps('s15',[('Iced, room and hot tea each get 5 g of sugar per 100 g of water.','three glasses'),('The chart will show the sugar dissolved against time.','the chart'),
  ('Which glass finishes first? Where does each trace stop?','predict'),('All three stop at 5 g. The hot glass gets there first.','the race'),('Now stir each glass. Where will each trace stop? When?','predict'),
  ('Stirred, each glass finishes sooner. Each still stops at 5 g.','stirred')]),'s15-sim',(0,1))}
{cover('s15-cv',rulecard('s15-rule',['The rate says how fast.','The solubility says how much.']),'rule')}
{cover('s15-cv2',linecard('s15-c1','Far below',[('s15-l1','far below','5 g per 100 g is far below the solubility. Even at 0 °C, it is 179.2 g.'),('s15-l2','the sugar ran out','Each trace stops because the sugar ran out.')],'far below'),'card')}
{cover('s15-cq',check('s15','Both 20 °C glasses end at 5 g. The stirred one gets there first. What does stirring change?',
  ['how much sugar dissolves','how fast the sugar dissolves','both how fast and how much'],True,
  'B. Same end, different time: stirring changes the rate only.','B',
  ['Both glasses end at the same 5 g. What differs is the time.','Right. Same end, different time: stirring changes the rate only.','The amount is the same in both glasses. Only the time differs.']),'check','pcover pchk')}''',
 'The reading\'s §8.4.3, "Sooner, not more: rate and solubility": "The rate of dissolving says how fast a solid dissolves. The solubility says how much can dissolve, in balance with undissolved solid. CK-12 says stirring and breaking up a solid do not change the amount that dissolves. They only change the rate. Temperature is different. It changes both the rate and the amount that can dissolve." '
 '"In the three glasses of tea, every trace stops at the same 5 g, whatever the temperature. That is not because temperature leaves the amount alone. 5 g per 100 g of water is far below sugar\'s solubility at every temperature shown. Even at 0 °C it is 179.2 g." '
 'The model in words: the rate grows with the area, is four times as fast when stirred, doubles every 30 °C and falls to zero near saturation; chosen to show the pattern, not measured; no real times. Its finishing times, one lump not stirred: hot about 10, room about 41, iced about 65 model units; stirred about 2.5, 10 and 16. '
 'On the stirred stage only the 20 °C unstirred trace stays, dashed, beside the three stirred ones. we6: in the model the same 5 g cut into 1,000 grains finishes at 4.1 units against 41: 10 times faster, as the area. we7: at 0 °C about 174 g more could dissolve (179.2 g − 5 g). '
 + mis(1) + ' Predict now question 1 is answered here, and question 2 for the tea. The check is u84-r10; the bank\'s fourth option, said: "stirring matters for sugar cubes but not for grains": stirring brings fresh water to any solid\'s surface, grains included.',
 [dict(show=['s15-sim','s15-row','s15-p0'],stage='s15-sim:tea3',focus='s15-sim',note='Three glasses of tea: iced at 0 °C, room at 20 °C, hot at 80 °C. Each gets 5 g of sugar per 100 g of water, one lump, not stirred.'),
  dict(show='s15-p1',stage='s15-sim:axes',note='The chart: sugar dissolved, in grams per 100 g of water, up the side; time across, in model units. The dotted line marks the 5 g added. Each glass has its own color and its name.'),
  dict(show='s15-p2',note='Prediction: which glass finishes first? Where does each trace stop? Students sketch three lines in the notebook.'),
  dict(show='s15-p3',stage='s15-sim:race',note='All three stop at 5 g. The hot glass gets there first, then the room glass, then the iced one. The model\'s times are not real times.'),
  dict(hide=['s15-sim','s15-row'],show=['s15-cv','s15-rule'],note='Students copy the rule card: the rate says how fast. The solubility says how much.'),
  dict(hide='s15-cv',show=['s15-cv2','s15-c1','s15-l1'],note='5 g per 100 g of water is far below the solubility: even at 0 °C it is 179.2 g. The iced tea is not full.'),
  dict(show='s15-l2',note='Each trace stops because the sugar ran out, not because the water is full.'),
  dict(hide='s15-cv2',show=['s15-sim','s15-row','s15-p4'],stage='s15-sim:race',focus='s15-sim',note='Prediction: now stir each glass. Where will each trace stop? When? Collect two answers.'),
  dict(show='s15-p5',stage='s15-sim:stir',note='Stirred, each glass finishes sooner; each still stops at 5 g. The dashed trace is the room glass, not stirred, left for comparison: solid stirred, dashed not stirred.'),
  dict(hide=['s15-sim','s15-row'],show=['s15-cq','s15-check'],note='Hands up for A, B or C. The check stands alone.'),
  dict(show='s15-ans',hide='s15-q',cls={'s15-b':'right','s15-check':'done'},note='The question steps back for the answer line. ' + ans_note('B','same end, different time: stirring changes the rate only.',[('A','how much','both glasses end at the same 5 g; what differs is the time.'),('C','both','the amount is the same in both glasses; only the time differs.')]))]))
# ---------- 16 a jar with 250 g of sugar (wide; the chart over b12; the rule card; two checks, each alone; the card)
S.append(slide('s16','t-concept wide','A jar with 250 g of sugar','Rate and solubility','Reading §8.4.3',f'''    {sim('s16-sim','trace','A jar with 250 grams of sugar in 100 grams of water at 20 degrees Celsius, and a chart from 0 to 300 grams per 100 grams of water against time from 0 to 800 model units, with a dotted line at 250 grams added and a dash-dot line at the solubility, 203.9 grams. The trace levels off at 203.9 grams, and 46.1 grams stays solid. Then the same jar stirred, solid, levels off sooner at the same 203.9 grams. Then two unstirred jars, dashed, at 20 and 40 degrees: the 40 degree jar levels off higher, at 238.1 grams.')}
{band('s16-row','b12',caps('s16',[('250 g of sugar goes into 100 g of water at 20 °C.','the jar'),('Where will its trace stop?','predict'),('It levels off at 203.9 g. 46.1 g stays solid: saturated.','levels off'),
  ('Now stir it. Will it level off higher?','predict'),('Stirred, it levels off sooner, at the same 203.9 g.','stirred'),
  ('Now warm the jar to 40 °C. Will it level off higher, lower or the same?','predict'),('At 40 °C it levels off higher: 238.1 g, 34.2 g more.','40 °C')]),'s16-sim',(0,1))}
{cover('s16-cv',rulecard('s16-rule',['A trace stops for one of two reasons.','The solid ran out, or the solution is saturated.']),'rule')}
{cover('s16-cq',check('s16','Two jars at 20 °C each hold 300 g of sugar in 100 g of water. One is stirred. Where do they level off?',
  ['both near 204 g','both at 300 g','300 g stirred, 204 g not'],False,
  'A. Both near 204 g, the stirred one sooner. About 96 g stays solid in each.','A',
  ['Right. Both near 204 g, the stirred one sooner. About 96 g stays solid in each.','The water holds only 203.9 g at 20 °C. The rest stays solid.','Stirring cannot raise the solubility. Both level off near 204 g.']),'check','pcover pchk')}
{cover('s16-cv2',card('s16-c1','Time or amount','Stirring and grinding change only the time. Temperature changes the time and the solubility.','time or amount'),'card')}
{cover('s16-cq2',check('s16b','A student says heat always makes things dissolve faster and more. Which fact proves it wrong?',
  ['Sugar dissolves more when warm.','Grains dissolve faster than a lump.','Oxygen dissolves less when warm.'],True,
  'C. Oxygen falls from 14.62 mg/L at 0 °C to 7.56 mg/L at 30 °C (Lesson 8.3).','C',
  ['That supports the claim for sugar. Look for a substance that dissolves less.','That is about surface area, not heating.','Right. Oxygen falls from 14.62 mg/L at 0 °C to 7.56 mg/L at 30 °C (Lesson 8.3).']),'check','pcover pchk')}''',
 'The reading\'s §8.4.3, "Sooner, not more" (a neutral title here, not "too much sugar"; plan call 5): "A trace can stop for two reasons. The solid runs out, or the solution is saturated." CK-12: "neither stirring nor breaking up a solute affect the overall amount of solute that dissolves"; "these actions only affect the rate of dissolution"; temperature "not only affects the rate of dissolution, but also affects the amount of solute that dissolves". '
 'we4: the jar at 20 °C stops because it is saturated, with 250 g − 203.9 g = 46.1 g solid. we5: at 40 °C it levels off at 238.1 g, 34.2 g more than at 20 °C; 11.9 g stays solid. The warm comparison is two unstirred jars, so only the temperature differs. '
 'In the model the warm jar is not the first to level off, since it dissolves more: say nothing about which finishes first, and if a student asks: "It has 34.2 g more to dissolve. It rises faster at first." Model times, said only: one lump, 20 °C, about 533 units not stirred and 133 stirred; 40 °C not stirred about 654. '
 '<b>Honors, notes only, never assessed: "Why a powder dissolves faster but no further".</b> Leaving and returning both happen only at the surface; a powder has more surface, so both go faster. The amount dissolved stops rising when leaving and returning balance, and that is set by the solubility, not by the surface. CK-12: grinding and stirring "only affect the rate of dissolution". Next to the solid the water is near the balance, so little more dissolves there until stirring brings fresh water; the chapter\'s model slows each trace as the solution nears saturation. '
 + mis(2) + ' ' + mis(4) + ' Predict now question 2 is answered here for the jar. u84-r12 is said here: stirring and grinding both make sugar dissolve faster and leave the amount that can dissolve the same. '
 'The first check is u84-s5; its bank\'s fourth option, said: "both at about 204 g, and at the same time as well": stirring brings fresh water, so the stirred jar gets there sooner. The second check is u84-s6; its fourth option, said: "stirring makes sugar dissolve sooner, not more": that is about stirring, not heating.',
 [dict(show=['s16-sim','s16-row','s16-p0'],stage='s16-sim:jar/still',focus='s16-sim',note='A jar: 250 g of sugar goes into 100 g of water at 20 °C, not stirred. The dotted line marks the 250 g added; the dash-dot line the solubility at 20 °C, 203.9 g.'),
  dict(show='s16-p1',note='Prediction: where will its trace stop? Students point: at the dotted line or at the dash-dot line?'),
  dict(show='s16-p2',stage='s16-sim:jar',note='It levels off at 203.9 g, the solubility. 250 g − 203.9 g = 46.1 g stays solid: the solution is saturated.'),
  dict(hide=['s16-sim','s16-row'],show=['s16-cv','s16-rule'],note='Students copy the rule card: a trace stops for one of two reasons. The solid ran out (the tea on slide 15), or the solution is saturated (this jar).'),
  dict(hide='s16-cv',show=['s16-sim','s16-row','s16-p3'],stage='s16-sim:jar',focus='s16-sim',note='Prediction: now stir it. Will it level off higher? Hands up for higher, then the same. Listen for "stirring dissolves more" (misconception 2).'),
  dict(show='s16-p4',stage='s16-sim:jar/stir',note='Stirred, solid line: it levels off sooner, at the same 203.9 g. The dashed trace is the jar not stirred.'),
  dict(hide=['s16-sim','s16-row'],show=['s16-cq','s16-check'],note='Hands up for A, B or C. The check stands alone.'),
  dict(show='s16-ans',hide='s16-q',cls={'s16-a':'right','s16-check':'done'},note='The question steps back for the answer line. ' + ans_note('A','both level off near 204 g, the stirred jar sooner; about 96 g stays solid in each (300 g − 203.9 g = 96.1 g).',[('B','both at 300 g','the water holds only 203.9 g at 20 °C; the rest stays solid.'),('C','300 g stirred','stirring cannot raise the solubility; both level off near 204 g.')])),
  dict(hide='s16-cq',show=['s16-sim','s16-row','s16-p5'],stage='s16-sim:jar/stir',focus='s16-sim',note='Prediction, on the stirred jar\'s picture: now warm the jar to 40 °C. Will it level off higher, lower or the same? Hands up for each.'),
  dict(show='s16-p6',stage='s16-sim:jar/warm',note='Two jars not stirred, dashed, so only the temperature differs. At 40 °C it levels off higher: 238.1 g, 34.2 g more. Say nothing about which finishes first.'),
  dict(hide=['s16-sim','s16-row'],show=['s16-cv2','s16-c1'],note='Stirring and grinding change only the time. Temperature changes the time and the solubility.'),
  dict(hide='s16-cv2',show=['s16-cq2','s16b-check'],note='Hands up for A, B or C. The check stands alone. Hint: think of Lesson 8.3.'),
  dict(show='s16b-ans',hide='s16b-q',cls={'s16b-c':'right','s16b-check':'done'},note='The question steps back for the answer line. ' + ans_note('C','oxygen falls from 14.62 mg/L at 0 °C to 7.56 mg/L at 30 °C (Lesson 8.3): warmer water holds less of a gas.',[('A','sugar more','that supports the claim for sugar; look for a substance that dissolves less when warm.'),('B','grains faster','that is about surface area, not about heating.')]))]))
# ---------- 17 testing stirring (wide; the rule card first; the beakers over b11; the variables table; the rule card; the check alone)
VT = [('independent variable','stirring'),('dependent variable','the time until all the sugar dissolves'),('controlled variables','the mass of sugar, the grain size, <br>the volume of water, the temperature')]
vtr = '\n'.join(f'          <tr><th>{a}</th><td>{b}</td></tr>' for a, b in VT)
S.append(slide('s17','t-concept wide','Testing stirring','Fair test','Reading §8.4.4',f'''{cover('s17-cv',rulecard('s17-rule',['A fair test changes only one variable.','Everything else stays the same.']),'rule')}
    {sim('s17-sim','fair','Two beakers, A and B, each with 5 grams of sugar on its floor and the same volume of water, chips under each: A hot water and stirred, B cold water and not stirred. Then both differences ringed. Then the plan fixed: both at 20 degrees Celsius, and only B stirred. Then next day, neither beaker has any solid left.')}
{band('s17-row','b11',caps('s17',[('A plan to test stirring: A is hot and stirred, B is cold.','the plan'),('Is this a fair test of stirring?','predict'),('Two variables changed: stirring and temperature.','two variables'),
  ('Fair: the same sugar, water and temperature. Only B is stirred.','fair'),('Check both beakers the next day. Will that show which was faster?','predict'),('Next day, neither beaker has any solid left.','next day')]),'s17-sim')}
{cover('s17-cv2','<table class="tbl var" id="s17-tbl" data-label="the variables"><tbody>' + vtr + '</tbody></table>','the variables')}
{cover('s17-cv3',rulecard('s17-rule2',['Measure the rate, not the amount.','Time each beaker until all dissolves.']),'rule')}
{cover('s17-cq',check('s17','Two beakers are alike, but only one is stirred. Next day, neither has solid left. What is wrong?',
  ['It changes two variables.','It measures how much, not how fast.','Both need hot water.'],True,
  'B. Both dissolve all their sugar in the end. Time each beaker instead.','B',
  ['Only stirring differs. The flaw is in what is measured.','Right. Both dissolve all their sugar in the end. Time each beaker instead.','Hot water would only make both faster. The flaw is in what is measured.']),'check','pcover pchk')}''',
 'The reading\'s §8.4.4, "A fair test" (a neutral title here, over an unfair plan; plan call 5): "To find out whether one factor speeds up dissolving, change only that factor. In a fair test, the factor you change is the independent variable. The result you measure is the dependent variable. Everything else is a controlled variable. It is kept the same in every trial (Unit 1). To test stirring, both beakers get the same mass of the same sugar. They get the same volume of water at the same temperature. Only one is stirred." '
 '"Measure the rate, not the amount. The time until all the solid has dissolved measures how fast." So does the mass dissolved after a fixed time, if the time is short enough that neither beaker has finished. '
 'u84-r8 and u84-r9 are said here (the fair plan: two beakers alike, only one stirred, each timed until dissolved; the dependent variable of a temperature test is the time until the sugar has dissolved). ' + mis(5) + ' The anticipation guide\'s ag5 and Predict now question 3 are answered here. '
 + SAFE + ' The check is u84-s8; the bank\'s fourth option, said: "a third beaker with no sugar": it adds nothing here.',
 [dict(show=['s17-cv','s17-rule'],note='The rule first, from Unit 1. Students copy it: a fair test changes only one variable. Everything else stays the same.'),
  dict(hide='s17-cv',show=['s17-sim','s17-row','s17-p0'],stage='s17-sim:flaw/still',focus='s17-sim',note='A plan to test stirring: A is hot water and stirred; B is cold water, not stirred. Read the chips under each beaker.'),
  dict(show='s17-p1',note='Prediction: is this a fair test of stirring? Hands up for yes, then no. Listen for "yes, if it is done carefully" (misconception 5).'),
  dict(show='s17-p2',stage='s17-sim:flaw',note='Two variables changed, stirring and temperature: the rings mark both. A faster time could come from either one.'),
  dict(show='s17-p3',stage='s17-sim:plan',note='Fair: the same sugar, the same volume of water, the same temperature. Only B is stirred; only that chip differs.'),
  dict(hide=['s17-sim','s17-row'],show=['s17-cv2','s17-tbl'],note='The variables. Independent: the stirring, changed on purpose. Dependent: the time until all the sugar dissolves, the result measured. Controlled: the mass of sugar, the grain size, the volume of water, the temperature.'),
  dict(hide='s17-cv2',show=['s17-sim','s17-row','s17-p4'],stage='s17-sim:plan',focus='s17-sim',note='Prediction: check both beakers the next day. Will that show which was faster? Collect two answers.'),
  dict(show='s17-p5',stage='s17-sim:end',note='Next day, neither beaker has any solid left. Both dissolved all their sugar, so the plan cannot tell which was faster.'),
  dict(hide=['s17-sim','s17-row'],show=['s17-cv3','s17-rule2'],note='Students copy the rule card: measure the rate, not the amount. Time each beaker until all dissolves.'),
  dict(hide='s17-cv3',show=['s17-cq','s17-check'],note='Hands up for A, B or C. The check stands alone.'),
  dict(show='s17-ans',hide='s17-q',cls={'s17-b':'right','s17-check':'done'},note='The question steps back for the answer line. ' + ans_note('B','it measures how much dissolves, not how fast: both dissolve all their sugar in the end. Time each beaker, or weigh what is left after a short fixed time, before either has finished.',[('A','two variables','only stirring differs; the flaw is in what is measured.'),('C','hot water','hot water would only make both faster; the flaw is in what is measured.')]))]))
# ---------- 18 timing the beakers (wide; the beakers and the time line over b11; the rule card; the card; the check alone; the card)
S.append(slide('s18','t-concept wide','Timing the beakers','Fair test','Reading §8.4.4',f'''    {sim('s18-sim','fair','Two beakers, A and B, with fresh sugar and a stopwatch beside each, both at 20 degrees Celsius, only B stirred. Then a time line under them with three trials for each beaker: the times spread a little, and the three times of B are all earlier than those of A.')}
{band('s18-row','b11',caps('s18',[('A new trial: each beaker is timed until all its sugar dissolves.','a new trial'),('Time it again. Will you get exactly the same time?','predict'),('Three trials each. The times spread a little.','three trials')]),'s18-sim')}
{cover('s18-cv',rulecard('s18-rule',['No two trials come out the same.','Repeats show the spread (precision).']),'rule')}
{cover('s18-cv2',card('s18-c1','The spread','A difference counts only if it is larger than the spread.','the spread'),'card')}
{cover('s18-cq',check('s18','Why time each beaker more than once?',
  ['Repeats show the spread, so a real difference stands out.','Repeats make the times shorter.','Repeats let you keep the fastest time.'],True,
  'A. A difference counts only if it is larger than the spread.','A',
  ['Right. A difference counts only if it is larger than the spread.','The aim is not shorter times. Repeats show how much times vary.','Dropping results hides the spread. Use them all, for example as a mean.']),'check','pcover pchk')}
{cover('s18-cv3',card('s18-c2','Gases','Gases are different. Warm water usually holds less of them (Lesson 8.3).','gases'),'card')}''',
 'The reading\'s §8.4.4, "Repeat each trial" (a neutral title here; plan call 5): no two trials come out exactly the same, so each is repeated, and the spread of the repeats is the precision (Unit 1, Lesson 1.6). A difference between two beakers counts only if it is larger than the spread between repeats of the same beaker. '
 'The picture is a sketch of the idea, not measured times: the page gives no measured times. Each trial starts with fresh sugar. The reading\'s last paragraph: a rule learned from sugar should not be carried over to gases; warm water usually holds less gas (Lesson 8.3). '
 'The check is u84-s7; the bank\'s fourth option, said: "repeats are needed only when two variables change": changing two variables is a flaw that repeats cannot fix, and every test needs repeats.',
 [dict(show=['s18-sim','s18-row','s18-p0'],stage='s18-sim:time',focus='s18-sim',note='A new trial with fresh sugar: each beaker is timed until all its sugar dissolves. Only B is stirred.'),
  dict(show='s18-p1',note='Prediction: time it again. Will you get exactly the same time? Hands up for yes, then no.'),
  dict(show='s18-p2',stage='s18-sim:repeat',note='Three trials each, on one time line. The times spread a little. B\'s three marks all sit before A\'s.'),
  dict(hide=['s18-sim','s18-row'],show=['s18-cv','s18-rule'],note='Students copy the rule card: no two trials come out the same. Repeats show the spread, the precision.'),
  dict(hide='s18-cv',show=['s18-cv2','s18-c1'],note='A difference counts only if it is larger than the spread. Here the two groups of marks do not overlap.'),
  dict(hide='s18-cv2',show=['s18-cq','s18-check'],note='Hands up for A, B or C. The check stands alone.'),
  dict(show='s18-ans',hide='s18-q',cls={'s18-a':'right','s18-check':'done'},note='The question steps back for the answer line. ' + ans_note('A','repeats show the spread, so a real difference can be told from chance: a difference counts only if it is larger than the spread.',[('B','shorter times','the aim is not shorter times; repeats show how much the times vary.'),('C','the fastest time','dropping results hides the spread; use them all, for example as a mean.')])),
  dict(hide='s18-cq',show=['s18-cv3','s18-c2'],note='Gases are different: warm water usually holds less of them (Lesson 8.3). A rule learned from sugar does not carry over to gases.')]))
# ---------- 19 checking a recipe: I do, we do, you do (t-example: the chart left, an accumulating column right; on the you do the
# picture steps back and the table takes the whole width)
STEPS3 = ['Scale the sugar to 100 g of water.','Compare it with the solubility at that temperature.','Above it, the extra stays solid: added minus what the water holds.']
YD = [('1. 220 g of sugar in 100 g of water at 20 °C (203.9 g per 100 g). How much stays solid?',
       f'{GAP} g − {GAP} g = {GAP} g stays solid.', eqline('220 g − 203.9 g = 16.1 g') + ' stays solid.'),
      ('2. 200 g of sugar in 80 g of water at 50 °C (260.4 g per 100 g). Can it all dissolve?',
       f'{GAP} g × 100 g ÷ {GAP} g = {GAP} g per 100 g. {GAP} {GAP} g: {GAP}.', eqline('200 g × 100 g ÷ 80 g = 250 g per 100 g') + '. Below 260.4 g: yes, given time.'),
      ('3. 300 g of sugar in 120 g of water at 30 °C (219.5 g per 100 g). How much stays solid?',
       f'{GAP} g of water holds {GAP} g × {GAP} ÷ 100 = {GAP} g.<br>{GAP} g − {GAP} g <span class="nw">= {GAP} g.</span>', '120 g of water holds ' + eqline('219.5 g × 120 ÷ 100 = 263.4 g') + '.<br>' + eqline('300 g − 263.4 g = 36.6 g') + '.')]
ydr = '\n'.join(f'        <tr><td><span class="yq">{q}</span><span class="yfa"><span class="yf" id="s19-f{k+1}">{f}</span><span class="slot ya" data-b="s19-a{k+1}" data-label="answer {k+1}">{a}</span></span></td></tr>' for k, (q, f, a) in enumerate(YD))
S.append(slide('s19','t-example w58','Checking a recipe: I do, we do, you do','Practice','Reading §8.4.3',f'''    <div class="leftcol"><div class="stack">
      {sim('s19-sim','trace','A chart from 0 to 250 grams per 100 grams of water against time from 0 to 400 model units. A stirred jar of 300 grams of sugar in 150 grams of water at 20 degrees Celsius, 200 grams per 100 grams, levels off at 200 grams, below the solubility of 203.9 grams. Then a stirred jar of 90 grams of sugar in 40 grams of water at 30 degrees, 225 grams per 100 grams, levels off at the solubility, 219.5 grams.')}
    </div><div class="capgrp" data-zoom="caption" data-label="model captions">{mcaps('s19-sim', [0, 1], 's19').replace(' data-zoom="caption"', '')}</div></div>
    <div class="col acc" id="s19-col">
      <div class="card stepscard" id="s19-steps" data-label="steps"><p class="tag">Steps</p><ol class="steps">
''' + '\n'.join(f'        <li><span class="k">{k+1}.</span><span>{b}</span></li>' for k, b in enumerate(STEPS3)) + f'''</ol></div>
      <div class="card ido" id="s19-i" data-label="I do"><p class="tag">I do</p><ol class="isteps">
        <li id="s19-i1" data-label="I do: question">300 g of sugar goes into 150 g of water at 20 °C. Can it all dissolve?</li>
        <li id="s19-i2" data-label="I do: scale">{steps2('300 g × 100 g ÷ 150 g', '= 200 g per 100 g')}</li>
        <li id="s19-i3" data-label="I do: compare">Below 203.9 g: yes, all of it, though slowly.</li></ol></div>
      <div class="card ido" id="s19-w" data-label="we do"><p class="tag">We do</p><ol class="isteps">
        <li id="s19-w1" data-label="we do: question">90 g of sugar goes into 40 g of water at 30 °C. How much stays solid?</li>
        <li id="s19-w2" data-label="we do: scale">{steps2('90 g × 100 g ÷ 40 g', '= 225 g per 100 g. Above 219.5 g.')}</li>
        <li id="s19-w3" data-label="we do: what it holds">40 g of water holds {eqline('219.5 g × 40 ÷ 100 = 87.8 g')}.</li>
        <li id="s19-w4" data-label="we do: solid">{eqline('90 g − 87.8 g = 2.2 g')} stays solid.</li></ol></div>
      <div class="ydw" id="s19-yd" data-label="you do">
        <div class="qrow" id="s19-yq"><div class="card" data-zoom="none"><p>Show each step with its units.</p></div><div class="timer"></div></div>
        <table class="tbl compact yd ydstack" id="s19-ydt" data-label="you do table"><tbody>
{ydr}
        </tbody></table>
      </div>
    </div>''',
 'The reading\'s §8.4.3, "Checking a recipe against the solubility": "To find out whether a mixture can dissolve completely, compare it with the solubility. Do not compare it with how fast it dissolves. First scale the solute to 100 g of water, as in Lesson 8.3. Then compare with the table at the mixture\'s temperature. If it is below the solubility, all of it can dissolve, given time. If it is above, the extra stays solid, however long it is stirred." The steps card is the deck\'s own, from it. '
 'I do: the page\'s we8, 300 g in 150 g of water at 20 °C: 200 g per 100 g, below 203.9 g (±0.5 g). We do: the page\'s we9, 90 g in 40 g of water at 30 °C: 225 g per 100 g, above 219.5 g; 40 g of water holds 87.8 g, so 2.2 g stays solid (±0.1 g). '
 'Both example jars are stirred (model time to level off about 280 and 246 units; not stirred about 1,119 and 985, past slide 16\'s axis). '
 'You do: three rows computed from the sucrose table, none a mission case: 220 g at 20 °C, 16.1 g solid; 200 g in 80 g at 50 °C, 250 g per 100 g, below 260.4 g, all dissolves; 300 g in 120 g at 30 °C, 263.4 g held, 36.6 g solid. '
 'For fast finishers: we7 (5 g at 0 °C: about 174 g more could dissolve), u84-r7 (130 g in 50 g of water at 40 °C is 260 g per 100 g, above 238.1 g: warming the water would dissolve the rest), u84-r11 (200 g at 0 °C levels off near 179 g, about 21 g solid: saturated).',
 [dict(show='s19-steps',stage='s19-sim:ex/ido/still',focus='s19-steps',note='The three steps: scale the sugar to 100 g of water; compare it with the solubility at that temperature; above it, the extra stays solid.'),
  dict(show=['s19-i','s19-i1'],stage='s19-sim:ex/ido/still',focus='s19-sim',note='I do. Think aloud: a syrup recipe, 300 g of sugar in 150 g of water at 20 °C. The chart is ready; the trace waits for the numbers.'),
  dict(show='s19-i2',stage='s19-sim:ex/ido/still',note='Step 1, scale: 300 g × 100 g ÷ 150 g = 200 g per 100 g of water.'),
  dict(stage='s19-sim:ex/ido',note='The stirred jar\'s trace: it levels off at 200 g, all of its sugar, under the dash-dot line of the solubility, 203.9 g.'),
  dict(show='s19-i3',note='Step 2, compare: below 203.9 g, so yes, all of it can dissolve, though slowly. Accept 199.5 g to 200.5 g.'),
  dict(show=['s19-w','s19-w1'],stage='s19-sim:ex/wedo/still',note='We do: 90 g of sugar in 40 g of water at 30 °C. How much stays solid? Students say each step before the press.'),
  dict(show='s19-w2',note='Scale: 90 g × 100 g ÷ 40 g = 225 g per 100 g. Above 219.5 g, the solubility at 30 °C: some stays solid.'),
  dict(stage='s19-sim:ex/wedo',note='The stirred jar\'s trace levels off at the solubility, 219.5 g, under the 225 g added.'),
  dict(show='s19-w3',note='What the water holds: 40 g of water holds 219.5 g × 40 ÷ 100 = 87.8 g.'),
  dict(show='s19-w4',note='Added minus held: 90 g − 87.8 g = 2.2 g stays solid, however long it is stirred. Accept 2.1 g to 2.3 g.'),
  dict(hide=['s19-sim','s19-steps','s19-i','s19-w'],show=['s19-yd','s19-yq','s19-ydt','s19-f1','s19-f2','s19-f3'],cls={'s19':'yd'},focus='s19-ydt',note='You do: three tasks in the notebook, one per row. Each row has a frame. Read the three rows aloud.'),
  dict(timer=240,label='timer 4 min',note='Four minutes of silent work. Circulate and read the units. Hints: which rows need scaling? Compare with the solubility, not with how fast.'),
  dict(show='s19-a1',hide='s19-f1',note='220 g − 203.9 g = 16.1 g stays solid.'),
  dict(show='s19-a2',hide='s19-f2',note='200 g × 100 g ÷ 80 g = 250 g per 100 g. Below 260.4 g: yes, all of it, given time.'),
  dict(show='s19-a3',hide='s19-f3',note='120 g of water holds 219.5 g × 120 ÷ 100 = 263.4 g. 300 g − 263.4 g = 36.6 g stays solid.')]))
# ---------- 20 checkpoint routine
steps = [('Think · 30 s','alone, no talking'),('Talk · 60 s','tell your partner, then listen'),('Write · 90 s','use the sentence frames'),('Self-check','tick each criterion; name the particles and a number'),('Compare','read the sample and fix one line')]
sr = '\n'.join(f'        <li id="s20-s{k+1}"><b class="lbl">{a}</b><span>{b}</span></li>' for k,(a,b) in enumerate(steps))
S.append(slide('s20','t-routine','Checkpoint routine','Checkpoint','Objectives 8.4.1 to 8.4.4',f'''    <div class="card prompt"><p>Each checkpoint uses five steps.</p></div>
    {rail('s20')}
    <ol class="steprows">
{sr}
    </ol>''',
 'Routine for slides 21 to 23: think 30 s, talk 60 s, write 90 s, self-check, compare, as Lesson 8.1. The self-check adds the thread: "Did you name the particles, and give a number?"',
 [dict(note='Explain that the routine repeats for each question.')]+
 [dict(cls=dict([(f's20-r{j+1}','done') for j in range(k)]+[(f's20-s{j+1}','') for j in range(k)]+[(f's20-r{k+1}','now'),(f's20-s{k+1}','now')]),label=['think','talk','write','self-check','compare'][k],note=n) for k,n in enumerate(['Think: silent, no pencils.','Talk: partner A first, then partner B.','Write: the sentence frames and word bank stay on screen.','Self-check: tick each criterion you met. Did you name the particles, and give a number?','Compare: read the sample answer and fix one line.'])]))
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
          dict(show=f'{p}-check',cls={f'{p}-r3':'done',f'{p}-r4':'now'},note='Students tick each criterion they met and fix one line. Did they name the particles, and give a number?'),
          dict(show=f'{p}-sample',hide=f'{p}-pr',cls={f'{p}-r4':'done',f'{p}-r5':'now'},note='The question steps back for the sample (the 35-word budget). ' + notes[1])]
    return slide(sid,'t-routine',title,'Checkpoint',ref,body,'Routine: think 30 s, talk 60 s, write 90 s, self-check, compare. The question stays on screen until the sample.',fr)
S.append(checkpoint('s21','Checkpoint 1','Objective 8.4.1',
  'Explain with particles why sugar dissolves faster in hot tea than in iced tea.',
  'Read the question. What do hot water molecules do at the sugar?',
  [f'Hot water molecules have more {GAP}.',f'They hit the sugar more {GAP} and {GAP}.',f'So more particles {GAP} each second.'],
  ['kinetic energy','often','harder','break away','stay put'],
  ['more kinetic energy?','hitting more often and harder?','more particles breaking away each second?'],
  'Hot water molecules have more kinetic energy. They hit the sugar more often and harder. So more particles break away each second.',
  ['Read the prompt aloud. Ask: what did the motion lines show on slide 7?','Compare with the sample. The bank\'s u84-r2: "Its water molecules move faster, hitting the sugar more often and harder" (slide 7).'],
  '"the sugar melts" (u84-r2\'s option), and "hot water has more room" (how much, not how fast)'))
S.append(checkpoint('s22','Checkpoint 2','Objective 8.4.2',
  'A cube is cut into smaller cubes, 5 along each edge. What happens to its mass and its area?',
  'Read the question. How many small cubes does the cut make?',
  [f'There are {GAP} small cubes.',f'The mass stays {GAP}.',f'The total area becomes {GAP} times as large.'],
  ['5','25','125','the same','smaller'],
  ['125 small cubes?','the same mass?','5 times the area?'],
  'There are 125 small cubes. The mass stays the same. The total area becomes 5 times as large.',
  ['Read the prompt aloud. Ask: what did the rule card on slide 11 say about n pieces along each edge?','Compare with the sample. This is the bank\'s u84-r6: "The mass stays the same; the area becomes 5 times as large" (5 × 5 × 5 = 125 cubes; slides 11 and 12).'],
  '"125 times the area" and "the mass falls" (u84-r6\'s options)'))
S.append(checkpoint('s23','Checkpoint 3','Objective 8.4.4',
  'Plan a fair test: does stirring speed up dissolving?',
  'Read the question. What will you change, and what will you measure?',
  [f'I change only {GAP}.',f'I measure {GAP}.',f'I keep {GAP} the same.',f'I repeat each trial {GAP} times.'],
  ['the stirring','the time until all the sugar dissolves','the sugar left the next day','the sugar','the water','the temperature','three'],
  ['only the stirring changed?','the time measured?','the rest kept the same?','repeated trials?'],
  'I change only the stirring. I measure the time until all the sugar dissolves. I keep the sugar, the water and the temperature the same. I repeat each trial three times.',
  ['Read the prompt aloud. Ask: what went wrong with the plans on slide 17?','Compare with the sample. The bank\'s u84-r8 (two beakers alike in water, sugar and temperature, only one stirred, each timed until dissolved) and u84-r9 (the time is the dependent variable). Three trials is the student\'s plan, not a rule; "the sugar left the next day" is the trap of slide 17.'],
  '"I measure the sugar left the next day" (slide 17) and a second change, such as hot water for one beaker'))
# ---------- 24 predictions and exit ticket
def pa(p, n, q, letter, right, reason, lab, extra=''):
    qp = f'<p class="q">{q}</p>' if q else ''
    return f'''      <div class="card check done" id="{p}" data-label="{lab}" data-mode="none"><p class="tag">Question {n}</p>{qp}<ol class="opts" data-lay="row"><li class="opt right"><b>{letter}</b><span>{right}</span></li></ol>{extra}<p class="reason">{reason}</p></div>'''
SELF = ['not full','two numbers','collisions','a way to speed it up']
BANK24 = ['dissolves more slowly','is full','179.2','5','kinetic energy','less often and less hard','fresh water']
S.append(slide('s24','t-routine t-exit','Predictions and exit ticket','Exit ticket','Objectives 8.4.1 to 8.4.4',f'''    <div class="stack">
      <div class="phaseA" id="s24-A" data-label="answers">
        <div class="stack">
{pa('s24-p1',1,Q1,'B',QO1[1],'Water at 0 °C holds 179.2 g per 100 g. The model tea has 5 g.','answer 1')}
{pa('s24-p2',2,Q2,'A',QO2[0],'Stirred or not, the jar leveled off at 203.9 g.','answer 2')}
{pa('s24-p3',3,Q3,'C',QO3[2],'A careful test that changes two variables is still unfair.','answer 3')}
        </div>
        <p class="handsup">Hands up if you predicted this.</p>
      </div>
      <div class="phaseB" id="s24-B" data-label="exit ticket">
        <div class="card prompt reg dq"><p>{DQ3[0]} {DQ3[1]} {DQ3[2]}</p></div>
        <ol class="rail"><li id="s24-r1">Claim</li><li id="s24-r2">Evidence</li><li id="s24-r3">Reasoning</li><li id="s24-r4">Self-check</li><li id="s24-r5">Sample</li></ol>
        <div class="rt-main">
          <div class="acc">
            <div class="card phase" id="s24-fr" data-label="claim"><p class="tag">Write</p><ol class="frames">
              <li id="s24-f1">The iced tea is not full. The sugar only {GAP}.</li>
              <li id="s24-f2" data-label="evidence">Water at 0 °C holds {GAP} g of sugar per 100 g. The model tea has <span class="nw">only {GAP} g.</span></li>
              <li id="s24-f3" data-label="reasoning">Cold water molecules have less {GAP}. They hit the sugar {GAP}.</li>
              <li id="s24-f4">Stirring would bring {GAP} to the sugar.</li>
            </ol>
            <p class="bank" id="s24-bank"><b>Word bank:</b> ''' + ' '.join(f'<span class="term">{b}</span>' for b in BANK24) + f'''</p></div>
            <div class="card" id="s24-check" data-label="self-check"><p class="tag">Self-check: did you write</p><p class="chips">{''.join(f'<span class="chip"><span class="line">{c}</span></span>' for c in SELF)}</p></div>
            <div class="card reg" id="s24-sample" data-label="sample, first part"><p class="tag">Sample, first part</p><p>The iced tea is not full. The sugar only dissolves more slowly. Water at 0 °C holds 179.2 g of sugar per 100 g. The model tea has only 5 g.</p></div>
            <div class="card reg" id="s24-sample2" data-label="sample, second part"><p class="tag">Sample, second part</p><p>Cold water molecules have less kinetic energy. They hit the sugar less often and less hard. Stirring would bring fresh water to the sugar.</p></div>
          </div>
          <div class="timer"></div>
        </div>
      </div>
    </div>''',
 'Predictions from slide 4 come back first; students check their letters. The reasons are the anticipation guide\'s own feedback, cut: ag1 "Water at 0 °C holds 179.2 g of sugar per 100 g; the model tea has 5 g"; ag2 "a stirred and an unstirred jar level off at the same solubility"; ag5 "a careful plan that stirs a beaker of hot water and leaves a beaker of cold water unstirred still changes two variables". '
 'Then the exit ticket on the driving question, which stays on screen throughout: claim, evidence, reasoning, from the reading\'s Summarize starters ("The sugar on the bottom of the iced tea is", "The tea is not saturated, because", "Cold water dissolves sugar more slowly, because its molecules", "To speed it up without heating, I would"), cut to the deck\'s frames. Collect the exit tickets.',
 [dict(show=['s24-A','s24-p1'],note='Question 1 again: sugar sits on the bottom of iced tea; can the tea hold more? Answer 1: B, yes, far more: water at 0 °C holds 179.2 g per 100 g, and the model tea has 5 g (slide 15). Hands up if you predicted it. Compare with the counts from slide 4.'),
  dict(hide='s24-p1',show='s24-p2',note='Question 2 again: does stirring let more sugar dissolve in the end? Answer 2: A, no, the same amount, but sooner: stirred or not, the jar leveled off at 203.9 g (slide 16).'),
  dict(hide='s24-p2',show='s24-p3',note='Question 3 again: a careful test that stirs hot water and leaves cold water unstirred. Answer 3: C, not fair: two variables changed (slide 17).'),
  dict(hide='s24-A',show=['s24-B','s24-fr','s24-f1'],cls={'s24-r1':'now'},note='Exit ticket on the driving question. Claim first: the iced tea is not full; the sugar only dissolves more slowly.'),
  dict(show='s24-f2',cls={'s24-r1':'done','s24-r2':'now'},note='Evidence: two numbers, the solubility at 0 °C and the sugar in the model tea (slide 15).'),
  dict(show=['s24-f3','s24-f4'],cls={'s24-r2':'done','s24-r3':'now'},timer=180,label='write 3 min',note='Reasoning: cold water molecules have less kinetic energy, so they hit the sugar less often and less hard (slide 7); stirring would bring fresh water (slide 8). Three minutes of writing.'),
  dict(show='s24-check',cls={'s24-r3':'done','s24-r4':'now'},note='Self-check with the four chips: not full; two numbers; collisions; a way to speed it up.'),
  dict(show='s24-sample',cls={'s24-r4':'done','s24-r5':'now'},note='Compare the claim and the evidence with the sample.'),
  dict(hide=['s24-fr','s24-check','s24-sample'],show='s24-sample2',note='Compare the reasoning with the sample; the second card replaces the first. Collect the tickets.')]))
# ---------- 25 rate your learning
T = [('8.4.1','explain with particles why warm water, stirring and smaller pieces speed dissolving.','slides 6 to 10'),('8.4.2','find the surface area of a cut cube.','slides 11, 12'),
     ('8.4.3','tell how fast apart from how much.','slides 15, 16'),('8.4.4','plan a fair test of one factor.','slides 17, 18')]
rt = '\n'.join(f'        <li id="s25-t{k+1}"><span><b class="mono lbl">{a}</b> {b}</span><span class="rev small">Review: {c}</span></li>' for k,(a,b,c) in enumerate(T))
S.append(slide('s25','t-routine','Rate your learning','Reflect','All objectives',f'''    <div class="scale lbl"><span>1 finger: not yet</span><span>2 fingers: almost</span><span>3 fingers: I can teach it</span></div>
    <p class="tag">I can</p>
    <ol class="rate">
{rt}
    </ol>''',
 'Fingers 1 to 3 for each target. Students below 3 revisit the review slides named on the right, then the missions.',
 [dict(note='Explain the scale: 1 not yet, 2 almost, 3 I can teach it.')]+
 [dict(cls=dict([(f's25-t{j+1}','') for j in range(k)]+[(f's25-t{k+1}','now')]),label=f'target {k+1}',note=f'Fingers for target 8.4.{k+1}. Note who shows 1 and point to the review slides.') for k in range(4)]))
# ---------- 26 next
S.append(slide('s26','t-summary tnext','Next','Next','Missions 8.4',f'''    <div class="mrow m3">
      <div class="mission card">{use('ic-m1','Icon: a jar of water with sugar left on its floor','',vb='0 0 160 120')}<b>How much it can hold</b><span>6 cases</span></div>
      <div class="mission card">{use('ic-m2','Icon: a cube and its smaller pieces','',vb='0 0 160 120')}<b>Cut it finer</b><span>4 cases</span></div>
      <div class="mission card">{use('ic-m3','Icon: two beakers and a stopwatch','',vb='0 0 160 120')}<b>Is it fair?</b><span>4 cases</span></div>
    </div>
    <div class="card"><p class="big">Next: Lesson 8.5 turns to solids that form when two solutions are mixed.</p></div>''',
 'Missions for Lesson 8.4: How much it can hold (6 cases), Cut it finer (4 cases), Is it fair? (4 cases). The page\'s Next: "Missions for Lesson 8.4: How much it can hold, Cut it finer, and Is it fair? Lesson 8.5 then turns to solids that form when two solutions are mixed."',
 [dict(note='Point to the three missions. Next: Lesson 8.5 turns to solids that form when two solutions are mixed.')]))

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
assert '\u2026' not in html and '...' not in html and '\u2014' not in html
open(OUT, 'w', encoding='utf-8').write(html)
# budget.json: each slide's minutes, the sum of its frames' t (B11)
BUD = {k: round(sum(v), 3) for k, v in TIMES.items()}
open(os.path.join(os.path.dirname(__file__), 'budget.json'), 'w', encoding='utf-8').write(json.dumps(BUD) + '\n')
P1, P2 = sum(BUD[f's{i:02d}'] for i in range(1, 14)), sum(BUD[f's{i:02d}'] for i in range(14, 27))
OFF = {k: (BUD[f's{k:02d}'], m) for k, m in PLAN_MIN.items() if abs(BUD[f's{k:02d}'] - m) > 1e-9}
assert abs(P1 - 44.25) < 1e-9 and abs(P2 - 46.75) < 1e-9 and P1 <= 47 and P2 <= 47, (P1, P2)
assert list(OFF) == [19], OFF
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
print('slides:', len(S), 'frames:', sum(len(v) for v in TIMES.values()), 'mentions:', len(MEN), 'periods:', P1, P2, 'off plan:', OFF)
