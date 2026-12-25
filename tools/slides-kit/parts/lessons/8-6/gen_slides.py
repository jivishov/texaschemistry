# Generates slides.html: the 26 slides of Lesson 8.6, Molarity and dilution (workshop/plan/8-6.md revision 2, section 5). Run by
# build.py 8 6. Helpers copied from parts/lessons/8-3/gen_slides.py (8.1's pattern, as 8.3 fixed it; lessons never import each other),
# with 8.2's nb_text (the operator kept with a letter after it, the one-letter word kept with the next), TAILS and EQ().
# Each animation is placed only in the rooms the scratch bench gives its stage (gen_scratch.py ROOMS): the hook with its band; the launch
# with its band; a wide concept slide's picture over its band b<C><M> (C caption-row lines, M model-caption lines); beside the side
# check (slide 11, whose first check keeps the near stage; the band hidden); slide 13's summary column; slide 19's column. A card, a rule
# card or a check that stands alone covers the picture area (pcover; a check pchk), one at a time.
import json, os, re, html as H
OUT = os.path.join(os.path.dirname(__file__), 'slides.html')
def js(v): return json.dumps(v, ensure_ascii=False)
# minutes per frame (RULES 9; the brief's honest rates): 0.25 a reveal (a caption row, a card, a prediction), 1 a rule card, 1 a check
# (question and answer), a timed frame at least its timer; each slide sums to the plan's minutes (section 5); budget.json holds the sums
# (period 1 44.25, period 2 46.5)
TIMES = {
 's01':[0.5], 's02':[0.25,0.5,0.25,0.25,0.5,0.25,0.25], 's03':[0.4,0.6,0.5,1.25,0.5], 's04':[0.6,0.7,0.7], 's05':[0.4,0.4,0.45,0.45,0.45,0.45,0.4],
 's06':[0.25,0.25,1.0,1.0,0.25,0.25,0.25,0.25,0.5,0.5], 's07':[0.25,0.25,0.5,0.5,0.25,0.75,0.5,0.5,0.5],
 's08':[0.25,0.5,1.0,0.25,0.25,0.5,0.25,0.6,0.4], 's09':[1.0,0.5,0.5,0.25,0.25,0.6,0.4], 's10':[0.25,0.25,0.75,0.25,1.0,0.25,0.25,0.6,0.4],
 's11':[0.5,1.0,0.25,0.25,0.25,0.5,0.5,0.5,0.5,0.5,0.5,0.5], 's12':[0.25,0.5,0.5,0.5,0.25,0.75,0.6,0.4,0.25], 's13':[0.35,0.35,0.35,0.35,0.35,1.75],
 's14':[0.25,1.5,0.25,0.25,0.25], 's15':[1.0,0.25,0.5,1.0,0.5,0.25,0.25,0.5,0.5], 's16':[0.5,0.25,1.0,0.25,0.5,0.25,0.75,0.5],
 's17':[0.25,0.5,0.5,1.0,0.25,0.5,0.5,0.25,0.25,0.6,0.4], 's18':[0.25,0.25,0.25,0.25,0.5,1.0,0.25,0.5,0.5,0.25,1.0,0.25],
 's19':[0.3,0.4,0.4,0.4,0.4,0.35,4.0,0.25,0.25,0.25], 's20':[0.5,0.1,0.1,0.1,0.1,0.1],
 's21':[0.2,0.5,1,1.5,0.025,0.025], 's22':[0.2,0.5,1,1.5,0.025,0.025], 's23':[0.2,0.5,1,1.5,0.025,0.025],
 's24':[0.4,0.4,0.4,0.25,0.25,3.0,0.3,0.2,0.15,0.15], 's25':[0.25,0.25,0.25,0.25,0.25], 's26':[0.5]}
NOTES_ALL = {}
def frames(sid, fr):
    assert len(TIMES[sid]) == len(fr), (sid, len(TIMES[sid]), len(fr))
    for f, t in zip(fr, TIMES[sid]): f['t'] = t
    # the runtime's cue names the next frame by its first shown block's data-label: containers (hosts, bands, covers, the side column)
    # go after the block the frame is about
    for f in fr:
        if isinstance(f.get('show'), list):
            f['show'] = sorted(f['show'], key=lambda i: bool(re.search(r'-(sim\d?|row[a-z]?|side|cv\d?|cq|tl|col|band)$', i)))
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
# the number or letter after it, a one-letter word kept with the word after it (handoff 8.1, layout lesson 7; 8.2's nb_text); then the
# charges as <sup> and the formulas' numbers as <sub> (the reading prints Na⁺, SO₄²⁻, M₁V₁, MgSO₄·7H₂O)
SUPD, SUBD = '⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻', '₀₁₂₃₄₅₆₇₈₉'
UNITS = r'mg/L|g/mol|mol/L|g/mL|mL|mol|M|L|g|kg|°C|min|s|times|wells|particles|ions?'
def nb_text(t):
    t = re.sub(rf'([\d{SUPD}]\.?) ({UNITS})(?![\w/²³])', r'\1&nbsp;\2', t)
    t = re.sub(r'(\S) ([÷×−+=→]) ([\d(\[A-Z])', r'\1&nbsp;\2&nbsp;\3', t)
    t = re.sub(r'(?<![\w&;.])([aAI]) (?=[\w(])', r'\1&nbsp;', t)
    t = re.sub(r'\babout (\d)', r'about&nbsp;\1', t)
    for k in TAILS: t = t.replace(k, k.replace(' ', '&nbsp;'))
    return t
# where the pretty wrap still leaves one word alone on a block's last line, its last words are joined (8.2's TAILS)
TAILS = ['predicted this.', 'of solution.', 'the mark.', 'to mix.']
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
# an equation breaks only right after its arrow (8.2's EQ): each side a no-wrap span
def EQ(s):
    parts = s.split(' → ')
    return ' '.join(f'<span class="nw">{p}{" →" if k < len(parts) - 1 else ""}</span>' for k, p in enumerate(parts))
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
# the model captions (B6): labels in the band (34 px, --muted, .lbl: outside the prose budget), filled by the animation itself
# (p.simcap[data-cap][data-k]); a zoom unit of its own
def mcaps(host, ks, i):
    return ''.join(f'<p class="simcap lbl" id="{i}-m{k}" data-cap="{host}" data-k="{k}" data-label="model caption" data-zoom="caption"></p>' for k in ks)
def band(bid, cls, caps=(), host=None, ks=(0,)):
    # a band under a wide slide's picture, as the bench built it (gen_scratch.py band()): the frame's caption rows (44 px), then the
    # model caption lines (34 px); the band's model lines zoom as one unit
    cs = ''.join(f'\n      <p class="caprow{(" " + c) if c else ""}" id="{i}" data-label={js(lab)}>{t}</p>' for i, t, lab, c in caps)
    st = f'<div class="stack">{cs}\n    </div>' if caps else ''
    ms = mcaps(host, ks, bid) if host and ks else ''
    if host and len(ks) > 1:
        ms = f'<div class="capgrp" data-zoom="caption" data-label="model captions">{ms.replace(chr(32) + "data-zoom=" + chr(34) + "caption" + chr(34), "")}</div>'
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
# a we-do card over the picture area: the prompt, then its working on the next frame
def wedo(i, q, a, lab='we do'):
    return f'<div class="card wedo" id="{i}" data-label="{lab}"><p class="tag">We do</p><p class="big">{q}</p><p class="big wa" id="{i}-a" data-label="we do: answer">{a}</p></div>'
GAP = '<span class="gap"></span>'
def chips(xs): return '<p class="chips">' + ''.join(f'<span class="chip"><span>{c}</span></span>' for c in xs) + '</p>'
# a bank's words are fragments, each its own unit for the readability audit (span.term, unstyled outside a word card)
def bank(xs): return '<p class="bank"><b>Word bank:</b> ' + ' '.join(f'<span class="term">{b}</span>' for b in xs) + '</p>'
# the blueprint's misconceptions and their corrections (lesson sheet, blueprint l86), for the notes
MIS = {1: ('"A 1.00 M solution is 1 mol of solute added to 1.00 L of water."', '58.44 g of NaCl in 1.000 kg of water makes about 1.02 L of solution, so its molarity is below 1.00 M; fill the flask to the mark after the solid dissolves.'),
       2: ('"Molarity can be found from grams and milliliters directly."', 'Convert grams to moles with the molar mass and milliliters to liters first.'),
       3: ('"In 0.10 M CaCl₂, the chloride concentration is 0.10 M."', 'Each formula unit gives two Cl⁻, so [Cl⁻] = 0.20 M (a mission\'s case: said here in words only, never worked).'),
       4: ('"In M₁V₁ = M₂V₂, V₂ is the water added."', 'V₂ is the final volume; 10.0 mL to 100.0 mL adds about 90 mL of water and divides the molarity by ten.'),
       5: ('"Diluting a solution removes some of the solute."', 'The moles stay the same; only the volume grows (the same particles spread through more water).')}
def mis(n): return f'Misconception {n} (the blueprint): {MIS[n][0]} Its correction: {MIS[n][1]}'
SAFE = 'Nothing in the laboratory is tasted. Potassium nitrate is an oxidizer: goggles. A concentrated acid is diluted only on paper and in the dilution-bench simulation, always acid into water.'
# the word and mission icons (lesson sprite, new); the fills of the code with an --ink edge: water --solvent, solute --solute, the
# concentration tint --conc mixed toward --solvent (f-c1 pale, f-c3 deep), the pipette's filler --muted; atoms of water as 8.3's
def at(x, y, r, k): return f'<circle cx="{x}" cy="{y}" r="{r}" class="f-{k} k-ink" stroke-width="3"/>'
BEAK = lambda x, y, w, h, cls: f'<path d="M{x} {y+h*0.28:.0f}h{w}v{h*0.62:.0f}q0 {h*0.1:.0f} -8 {h*0.1:.0f}h-{w-16}q-8 0 -8 -{h*0.1:.0f}Z" class="{cls}"/><path d="M{x} {y}v{h*0.9:.0f}q0 {h*0.1:.0f} 8 {h*0.1:.0f}h{w-16}q8 0 8 -{h*0.1:.0f}v-{h*0.9:.0f}" fill="none" class="k-ink" stroke-width="4"/>'
DOT = lambda pts: ''.join(f'<circle cx="{x}" cy="{y}" r="5" class="f-solu k-ink" stroke-width="2"/>' for x, y in pts)
SQ = lambda pts, s=14: ''.join(f'<rect x="{x}" y="{y}" width="{s}" height="{s}" class="f-solu k-ink" stroke-width="2"/>' for x, y in pts)
H2O = lambda x, y: at(x, y, 6, 'o') + at(x - 8, y - 6, 4, 'h') + at(x + 8, y - 6, 4, 'h')
# a volumetric flask, bulb and neck one outline: the neck (inner width nw) from top down to the bulb, the bulb a circle (centre cy,
# radius r) cut flat at 0.8 r below its centre; filled (fill class) up to the level lv, the mark a line across the neck at mk
def VF(cx, top, nw, cy, r, fill=None, lv=None, mk=None):
    import math
    yj = cy - math.sqrt(r * r - (nw / 2) ** 2); yb = cy + 0.8 * r; w = 0.6 * r
    arc = f'V{yj:.1f}A{r} {r} 0 0 0 {cx-w:.1f} {yb:.1f}H{cx+w:.1f}A{r} {r} 0 0 0 {cx+nw/2:.1f} {yj:.1f}'
    s = f'<path d="M{cx-nw/2:.1f} {lv:.1f}{arc}V{lv:.1f}Z" class="{fill}"/>' if fill else ''
    s += f'<path d="M{cx-nw/2:.1f} {top}{arc}V{top}" fill="none" class="k-ink" stroke-width="4" stroke-linejoin="round"/>'
    if mk is not None: s += f'<path d="M{cx-nw/2-7:.1f} {mk}h{nw+14}" class="k-ink" stroke-width="3"/>'
    return s
# a pipette with its rubber filler on top (plan call 17): the filler, a tube, the pipette's bulb, a tube and a tapered tip at y1
def PIP(x, y0, y1):
    assert y1 >= y0 + 50
    return (f'<circle cx="{x}" cy="{y0+7}" r="7" class="f-rub"/><path d="M{x-2.5} {y0+13}V{y0+21}M{x+2.5} {y0+13}V{y0+21}" class="k-ink" stroke-width="2.5"/>'
            f'<ellipse cx="{x}" cy="{y0+30}" rx="6" ry="9" class="f-card2 k-ink" stroke-width="2.5"/>'
            f'<path d="M{x-2.5} {y0+39}V{y1-8}L{x} {y1}L{x+2.5} {y1-8}V{y0+39}" class="f-card2 k-ink" stroke-width="2.5" stroke-linejoin="round"/>')
SPRITE = '''<svg class="sprite" aria-hidden="true" style="position:absolute;width:0;height:0;overflow:hidden"><defs>
<symbol id="ic-next" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M48 30v40l32-20Z" class="f-acc"/></symbol>
<symbol id="ic-back" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M72 30v40L40 50Z" class="f-acc"/></symbol>
<symbol id="ic-blank" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><rect x="34" y="30" width="52" height="34" rx="4" class="f-ink"/><path d="M52 74h16" class="k-ink" stroke-width="5" stroke-linecap="round"/></symbol>
<symbol id="ic-start" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M30 34v-8h10M90 34v-8H80M30 66v8h10M90 66v8H80" fill="none" class="k-acc" stroke-width="5" stroke-linecap="round"/><path d="M52 38v24l20-12Z" class="f-acc"/></symbol>
<symbol id="ic-conc" viewBox="0 0 160 120">''' + BEAK(12, 18, 60, 96, 'f-c3') + BEAK(88, 18, 60, 96, 'f-c1') + '''</symbol>
<symbol id="ic-mol" viewBox="0 0 160 120">''' + VF(80, 6, 18, 80, 34, 'f-c2', 28, 28) + DOT([(66, 76), (84, 70), (96, 86), (74, 94), (60, 92)]) + '''</symbol>
<symbol id="ic-hyd" viewBox="0 0 160 120">''' + SQ([(46, 82), (70, 82), (94, 82), (58, 58), (82, 58)], 22) + H2O(36, 52) + H2O(124, 70) + H2O(118, 38) + '''</symbol>
<symbol id="ic-vf" viewBox="0 0 160 120">''' + VF(80, 6, 18, 80, 34, 'f-solv', 28, 28) + '''</symbol>
<symbol id="ic-men" viewBox="0 0 160 120"><path d="M56 62Q80 86 104 62V114H56Z" class="f-solv"/><path d="M56 6V114M104 6V114" class="k-ink" stroke-width="5"/><path d="M44 74H116" class="k-ink" stroke-width="3"/></symbol>
<symbol id="ic-stock" viewBox="0 0 160 120"><rect x="62" y="4" width="36" height="14" rx="3" class="f-rub"/><path d="M42 56h76v46q0 10 -10 10h-56q-10 0 -10 -10Z" class="f-c3"/><path d="M68 18v12q-26 4 -26 22v50q0 10 10 10h56q10 0 10 -10v-50q0 -18 -26 -22v-12" fill="none" class="k-ink" stroke-width="4" stroke-linejoin="round"/></symbol>
<symbol id="ic-dil" viewBox="0 0 160 120">''' + BEAK(6, 54, 44, 60, 'f-c3') + BEAK(92, 14, 62, 100, 'f-c1') + '''<path d="M58 74h22" class="k-ink" stroke-width="5" stroke-linecap="round"/><path d="M76 66l10 8-10 8Z" class="f-ink"/></symbol>
<symbol id="ic-std" viewBox="0 0 160 120">''' + VF(66, 6, 18, 80, 34, 'f-c1', 28, 28) + '''<path d="M112 56l12 12 22-26" fill="none" class="k-acc" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="ic-m1" viewBox="0 0 160 120">''' + VF(56, 6, 18, 80, 34, 'f-c2', 28, 28) + '''<path d="M100 104h52l-6 10h-40Z" class="f-card2 k-ink" stroke-width="3" stroke-linejoin="round"/>''' + SQ([(112, 92), (124, 92), (136, 92), (118, 80), (130, 80)], 12) + '''</symbol>
<symbol id="ic-m2" viewBox="0 0 160 120">''' + VF(80, 6, 18, 80, 34, 'f-c3', 28, 28) + DOT([(68, 80), (90, 74), (94, 92), (72, 96)]) + '''</symbol>
<symbol id="ic-m3" viewBox="0 0 160 120">''' + VF(96, 44, 18, 94, 24, 'f-c1', 62, 62) + PIP(96, 0, 54) + '''</symbol>
</defs></svg>'''

S = []
DQ1 = 'How do you make a solution whose concentration you know exactly?'
DQ2 = 'How do you dilute it to the level you need?'
DQPAGE = '"How do you make a solution whose concentration you know exactly, and how do you dilute it down to the level you need?"'
# ---------- 1 cover (the driving question in the cover's split: its two questions)
S.append(slide('s01','t-cover','Molarity and dilution','Lesson 8.6','Reading §8.6',f'''    <div class="card dq reg"><p class="tag">Driving question</p><p>{DQ1}<br>{DQ2}</p></div>
    <div class="r800">
      <div class="key">{use('ic-next','Next button')}<b>Next</b><span>next step</span></div>
      <div class="key">{use('ic-back','Back button')}<b>Back</b><span>one step back</span></div>
      <div class="key">{use('ic-blank','Blank button')}<b>Blank</b><span>zoom part by part<br>twice fast: blank</span></div>
      <div class="key">{use('ic-start','Start button')}<b>Start</b><span>full screen</span></div>
    </div>''',
 '<b>Driving question.</b> The page\'s full question, one sentence of 22 words: ' + DQPAGE + ' The slides split it into two questions. Slide 3 asks it after its prediction; the exit ticket (slide 24) argues it. '
 '<b>Order.</b> Unit 8: 8.1 water as a solvent; 8.2 which solutions conduct; 8.3 how much dissolves; 8.4 how fast it dissolves; 8.5 which solids form; 8.6 how much is dissolved, as a number. This is the last lesson of Unit 8. '
 '<b>Periods.</b> Period 1 (slides 1 to 13): molarity from moles and from grams, the mass to weigh, a hydrate, the volumetric flask and the kilogram of water (8.6.1 and 8.6.2). Period 2 (slides 14 to 26): the molarity of each ion, dilution, the serial dilution to a fluoride standard, acid into water, practice, the checkpoints and the exit ticket (8.6.3 and 8.6.4). '
 '<b>What comes first.</b> Unit 7 (the mole, molar mass), Unit 5 (hydrates), Lesson 1.4 (the meniscus), Lesson 8.1 (volumes do not simply add), Lesson 8.2 (ions in water). '
 '<b>Models.</b> Every particle picture is a sketch, and every tinted solution is colorless in life: the captions say so. '
 '<b>Safety for the whole deck.</b> ' + SAFE + ' Fluoride standards and sodium fluoride are lab reagents, never tasted. '
 '<b>Honors.</b> The page\'s Honors box ("Parts per million and mg/L") is in slide 18\'s notes only: never on screen, never assessed. '
 '<b>Sources.</b> OpenStax Chemistry 2e 3.3, 3.4; USGS OFR 03-345; TWDB 2011; BEG for TCEQ 2020; 40 CFR 141.62; EPA SW-846 Method 9214; USGS Bulletin 1421-C; University of Illinois Division of Research Safety. '
 '<b>Clicker.</b> Logitech R800: Next = PageDown, Back = PageUp (while zoomed: exit the zoom), Start/stop = F5 then Escape, Blank = period. Blank zooms one part of the slide per press, animation first; '
 'the press after the last part exits; two fast presses on an unzoomed slide blank the screen. Mouse: click an option to mark it right or wrong; click the slide number or the section label for the slide list. '
 'Laptop: N notes, O overview, T theme, Ctrl+P run-sheet.',
 [dict(note='Two periods. Read the two questions on the card aloud; students copy them. Show the four clicker buttons once, so a zoom or a blank screen is on purpose.')]))
# ---------- 2 hook: one capful each (the deck's own everyday model; no chemistry; plan call 4)
HL = [('One capful of plant food for a small bucket. One for a big bucket.', None), ('Which bucket will be darker? Why?', 'predict'),
      ('The small bucket is dark. The big bucket is pale.', 'two buckets'), ('Pour the small bucket into an empty big bucket.', 'pour'),
      ('Add water to the same level. How dark will it be?', 'predict'), ('The same pale color as the first big bucket.', 'topped up'),
      ('What decides how dark the mix is?', 'prompt')]
S.append(slide('s02','t-hook','One capful each','Hook','Reading §8.6 (an everyday model)',f'''    {sim('s02-sim','pail','A small bucket and a big bucket of water on the floor, a cap of dyed plant food over each. One capful pours into each: the small bucket turns dark, the big bucket pale. Then the small bucket is poured into an empty big bucket, and water is added to the same level as the first big bucket: the two big buckets are the same pale color.')}
    <div class="card band fband" id="s02-band"><div class="stack">
''' + '\n'.join(f'      <p class="line" id="s02-l{k}"{(" data-label=" + js(l)) if l else ""}>{t}</p>' for k, (t, l) in enumerate(HL)) + f'''
    </div>
    {mcaps('s02-sim', [0], 's02-band')}</div>''',
 'No chemistry yet: the deck\'s own everyday model (plan call 4), and no word "molarity" or "dilution". Collect answers: listen for "how much plant food in how much water". Do not sum up: slide 6 does. '
 'The model\'s limits: a capful is not a count of particles, the dye is only there to show the mix, and a real KCl solution is colorless. Plant food is not for drinking, and nothing in the laboratory is tasted.',
 [dict(show='s02-l0',stage='s02-sim:two/still',focus='s02-sim',note='One capful of plant food for a small bucket, one for a big bucket. The caps are the same size.'),
  dict(hide='s02-l0',show='s02-l1',note='Prediction: which bucket will be darker? Why? Hands up for the small bucket, then the big bucket. Collect two reasons; do not judge.'),
  dict(hide='s02-l1',show='s02-l2',stage='s02-sim:two',note='One capful into each. The small bucket is dark; the big bucket is pale. The same capful is spread through more water.'),
  dict(hide='s02-l2',show='s02-l3',stage='s02-sim:top/still',note='Now pour the small bucket into an empty big bucket. Nothing is added or lost: the same capful, the same water.'),
  dict(hide='s02-l3',show='s02-l4',note='Prediction: add water to the same level as the first big bucket. How dark will it be? Collect two answers; do not judge.'),
  dict(hide='s02-l4',show='s02-l5',stage='s02-sim:top',note='The same pale color as the first big bucket: one capful in the same amount of water.'),
  dict(hide='s02-l5',show='s02-l6',note='Ask: what decides how dark the mix is? Take answers ("how much plant food in how much water") and do not sum up; slide 6 does.')]))
# ---------- 3 launch: fluoride in High Plains wells
LL = [('In 2001, 48 wells in Texas and New Mexico were sampled. 16 had 4 mg/L of fluoride or more.', None), ('A lab compares each sample with standards of known concentration.', 'the lab')]
S.append(slide('s03','t-launch','Fluoride in High Plains wells','Launch','Reading §8.6 opener',f'''    {sim('s03-sim','wells','Forty-eight well icons in rows, sixteen of them marked: the wells sampled in 2001 with 4 milligrams per liter of fluoride or more. Then a lab bench: three volumetric flasks of standards, 1.00, 2.00 and 4.00 milligrams per liter, filled to the mark, deeper tint for more concentrated.')}
    <div class="card band fband" id="s03-band"><div class="stack">
''' + '\n'.join(f'      <p class="line" id="s03-l{k}"{(" data-label=" + js(l)) if l else ""}>{t}</p>' for k, (t, l) in enumerate(LL)) + f'''
    </div>
    {mcaps('s03-sim', [0], 's03-band')}</div>
    <div class="card reg" id="s03-tp" data-label="U.S. Geological Survey"><p class="tag">U.S. Geological Survey, 2001</p><p>Most were private household wells.</p><p>4 mg/L is the federal drinking-water standard for public water systems.</p></div>
    <div class="qrow" id="s03-pr" data-label="predict, write 60 s"><div class="card"><p class="big">A standard must be exact, such as 1.00 mg/L. How could a lab make one?</p><ol class="frames"><li>I think the lab could {GAP} because {GAP}.</li></ol>{bank(["weigh","dissolve","measure","water","flask"])}</div><div class="timer"></div></div>
    <div class="card dq reg" id="s03-dq" data-label="driving question"><p>{DQ1}<br>{DQ2}</p></div>''',
 'The page\'s opener: "On the Texas High Plains, wells draw water from the southern High Plains aquifer. Most of it is the Ogallala. In 2001 the U.S. Geological Survey sampled 48 wells in the southern High Plains of Texas and eastern New Mexico. Most were private household wells. 16 of them had 4 mg/L of fluoride or more. 4 mg/L is the federal drinking-water standard for public water systems." '
 'The icons show the count, not the places. The fluoride occurs naturally in the groundwater (Texas Water Development Board, 2011). The standard applies to public water systems (BEG for TCEQ, 2020; 40 CFR 141.62). The page names no policy, and the deck does not discuss adding fluoride to city water. mg/L, milligrams per liter, is the unit of a water report. '
 'Listen for "add a little" (no number) and "1 mg in 1 L of water" (' + mis(1) + ') '
 'The driving question as the page writes it: ' + DQPAGE + ' The slide splits it into two questions.',
 [dict(show='s03-l0',stage='s03-sim:sample',focus='s03-sim',note='In 2001, the U.S. Geological Survey sampled 48 wells in the southern High Plains of Texas and eastern New Mexico. 16 had 4 mg/L of fluoride or more. Each icon is one well, not its place.'),
  dict(hide=['s03-sim','s03-band'],show='s03-tp',note='Most were private household wells. 4 mg/L is the federal drinking-water standard for public water systems. The fluoride occurs naturally (TWDB, 2011).'),
  dict(hide='s03-tp',show=['s03-sim','s03-band','s03-l1'],stage='s03-sim:lab',focus='s03-sim',note='A lab compares each sample with standards: solutions whose concentration is known exactly, such as 1.00, 2.00 and 4.00 mg/L. The tint is only a code; fluoride solutions are colorless.'),
  dict(hide=['s03-sim','s03-band'],show='s03-pr',timer=60,note='Prediction with the starter and the bank: a standard must be exact, such as 1.00 mg/L. How could a lab make one? Sixty seconds of writing. Collect two answers; do not correct.'),
  dict(hide='s03-pr',show='s03-dq',note='Read the driving question. Students copy it at the top of the notebook page. Do not answer it yet: slides 11, 12 and 17 to 19 do, and the exit ticket (slide 24) argues it.')]))
# ---------- 4 predict now (the anticipation guide ag1, ag2 and ag4 as A, B or C)
def pq(p, n, q, opts, lab, col=True):
    o = ''.join(f'<li class="opt"><b>{l}</b><span>{t}</span></li>' for l, t in zip('ABC', opts))
    return f'      <div class="card check" id="{p}" data-label="{lab}" data-mode="pick"><p class="tag">Question {n}</p><p class="q">{q}</p><ol class="opts{" col1" if col else ""}" data-lay="{"col" if col else "row"}">{o}</ol></div>'
Q1 = '1.00 mol of salt dissolves in 1.00 L of water. Does that make a 1.00 M solution?'
Q2 = 'A solution is 0.25 M Na₂SO₄. What is the molarity of its sodium ions?'
Q3 = 'Dilution math uses M₁V₁ = M₂V₂. Which volume is V₂?'
QO1 = ['Yes, exactly 1.00 M', 'No, a little less than 1.00 M', 'No, a little more than 1.00 M']
QO2 = ['0.50 M', '0.25 M', '0.75 M']
QO3 = ['The volume of water added', 'The volume of stock taken', 'The final volume of the solution']
S.append(slide('s04','t-routine pn','Predict now','Predict','Reading §8.6 Before you read',f'''    <div class="scale lbl"><span>A = 1 finger</span><span>B = 2 fingers</span><span>C = 3 fingers</span></div>
    <div class="pnq">
      <div class="stack top">
{pq('s04-q1',1,Q1,QO1,'question 1')}
{pq('s04-q2',2,Q2,QO2,'question 2',False)}
{pq('s04-q3',3,Q3,QO3,'question 3')}
      </div>
    </div>''',
 'No answers on this slide. Students keep their letters; slide 24 returns all three answers. The questions are the page\'s anticipation guide statements ag1, ag2 and ag4 as A, B or C; the options are the deck\'s own (the guide has statements only). '
 'ag3 ("Adding water to a solution leaves the moles of solute the same.") is slide 17; ag5 (the order of mixing an acid) is slide 18. '
 'Read question 3 aloud as "M one V one equals M two V two": the symbols are taught on slide 17, and an anticipation guide asks before the reading.',
 [dict(show='s04-q1',note='Hands up: one finger A, two B, three C. Count and write the counts on the board. Do not react. A mouse click on an option only highlights it; there is no grading on this slide. Listen for "yes, exactly" (misconception 1).'),
  dict(hide='s04-q1',show='s04-q2',note='Count hands. Listen for "0.25 M, the same as the compound".'),
  dict(hide='s04-q2',show='s04-q3',note='Read it aloud: "M one V one equals M two V two". Count hands. Listen for "the water added" (misconception 4). Keep the three counts for slide 24.')]))
# ---------- 5 targets and words
W = [('ic-conc','concentration','concentración','how much solute is in an amount of solution'),
     ('ic-mol','molarity','molaridad','moles of solute per liter of solution, written M'),
     ('ic-hyd','hydrate','hidrato','a solid with water in its crystals, in a fixed ratio'),
     ('ic-vf','volumetric flask','matraz aforado','a flask with one mark that holds one exact volume'),
     ('ic-men','meniscus','menisco','the curved surface of a liquid in a narrow tube'),
     ('ic-stock','stock solution','solución madre','a concentrated solution, made ahead and diluted as needed'),
     ('ic-dil','dilution','dilución','adding solvent to make a solution less concentrated'),
     ('ic-std','standard solution','solución patrón','a solution whose concentration is known exactly')]
WIC = {'ic-conc':'two beakers of one solution, one deeply tinted and one pale','ic-mol':'a volumetric flask filled to its mark, with solute particles in it','ic-hyd':'crystals as squares with water molecules beside them',
       'ic-vf':'a volumetric flask filled to the mark on its neck','ic-men':'a narrow tube with the liquid\'s surface curving down to the mark','ic-stock':'a capped bottle of deeply tinted solution',
       'ic-dil':'a small beaker of deep tint, an arrow, and a larger beaker of pale tint','ic-std':'a volumetric flask filled to the mark, with a check mark'}
wcs = [f'        <div class="wcard" id="s05-w{k+1}">{use(i,"Icon: "+WIC[i],vb="0 0 160 120")}<p class="t">{t}</p><p class="es">{es}</p><p class="m">{m}</p></div>' for k,(i,t,es,m) in enumerate(W)]
IC1 = [('8.6.1','find a molarity from moles or from grams.'),('8.6.1','find the mass to weigh, for a hydrate too.'),('8.6.2','make a solution in a volumetric flask.')]
IC2 = [('8.6.3','find the molarity of each ion.'),('8.6.4','use M₁V₁ = M₂V₂ for a dilution.'),('8.6.4','plan a serial dilution, and add acid to water.')]
ican = lambda i, tag, lab, L: f'''      <div class="card" id="{i}" data-label="{lab}"><p class="tag">{tag}</p><ul class="ican">
''' + '\n'.join(f'        <li><b>{a}</b><span>{b}</span></li>' for a, b in L) + '</ul></div>'
WG = [(0, 2), (2, 4), (4, 6), (6, 8)]
LEG = ('<span class="lg">Amounts</span><span><i class="i-e">M</i>concentration (M, mg/L)</span><span><i class="i-mol">mol</i>moles (mol)</span><span><i class="i-m">g</i>mass (g)</span><span><i class="i-v">mL</i>volume (mL, L)</span>'
       '<span class="lg">Ions</span><span><i class="i-cat">+</i>positive ion</span><span><i class="i-an">−</i>negative ion</span>'
       '<span class="lg">Liquids</span><span class="lsw f8-solv">water</span><span><svg class="sw" viewBox="0 0 138 46" aria-hidden="true"><rect x="3" y="3" width="44" height="40" rx="6" class="f-c1 k-ink" stroke-width="3"/><rect x="47" y="3" width="44" height="40" class="f-c2 k-ink" stroke-width="3"/><rect x="91" y="3" width="44" height="40" rx="6" class="f-c3 k-ink" stroke-width="3"/></svg>a deeper tint: more concentrated (a code)</span>')
S.append(slide('s05','t-words','Targets and words','Targets','Reading §8.6 Vocabulary',f'''    <div class="stack">
{ican('s05-ican','I can: period 1','targets, period 1',IC1)}
{ican('s05-ican2','I can: period 2','targets, period 2',IC2)}
''' + '\n'.join(f'''      <div class="words w{b-a}" id="s05-w{'abcd'[q]}" data-label="{'words ' + str(a+1) + ' and ' + str(b)}">
{chr(10).join(wcs[a:b])}
      </div>''' for q, (a, b) in enumerate(WG)) + f'''
    </div>
    <div class="legend" id="s05-leg" data-label="color code">{LEG}</div>''',
 'The color code: Unit 8\'s, as Lesson 8.1 set it, with four amounts. A concentration in M or mg/L is violet (--e), moles in mol teal (--accent, 8.2\'s use), a mass in grams brown (--warm), a volume in mL or L ink. Each always carries its unit, so the color is never the only sign. '
 'Positive ions are red-orange and negative ions blue, with the charge in the label (8.2). Water is a pale blue fill. A solution\'s tint is a code for its concentration, deeper for more concentrated: every tinted solution in this deck is colorless in life, and its caption says so. '
 'The eight words are the glossary\'s, each meaning cut to 14 words or fewer, with the Spanish cognates. Mole and molar mass keep Unit 7\'s wording. Said, not carded: calibration (calibración); parts per million (partes por millón, Honors).',
 [dict(show='s05-ican',note='Read the three targets of period 1. Students copy 8.6.1 and 8.6.2. They rate themselves on slide 25.'),
  dict(hide='s05-ican',show='s05-ican2',note='Read the targets of period 2: 8.6.3 and 8.6.4. Read the equation aloud: "M one V one equals M two V two".'),
  dict(hide='s05-ican2',show='s05-wa',note='Choral reading: English term, then the Spanish cognate. Concentration: how much solute is in an amount of solution. Molarity: moles of solute per liter of solution, written M and read "molar".'),
  dict(hide='s05-wa',show='s05-wb',note='Hydrate: a solid with water in its crystals, in a fixed ratio (Unit 5). Volumetric flask: a flask with one mark that holds one exact volume.'),
  dict(hide='s05-wb',show='s05-wc',note='Meniscus: the curved surface of a liquid in a narrow tube (Lesson 1.4). Stock solution: a concentrated solution, made ahead and diluted as needed.'),
  dict(hide='s05-wc',show='s05-wd',note='Dilution: adding solvent to make a solution less concentrated. Standard solution: a solution whose concentration is known exactly. Say calibration once: an instrument is checked against standards.'),
  dict(show='s05-leg',note='Color code: concentration violet, moles teal, grams brown, volume ink, each with its unit. Ions red-orange and blue, with the charge. Water pale blue; a deeper tint is a code for more concentrated.')]))
# ---------- 6 how much is dissolved? (wide; the two flasks over b21; the cards and rule cards cover them; the check alone)
S.append(slide('s06','t-concept wide','How much is dissolved?','Concentration','Reading §8.6.1',f'''    {sim('s06-sim','bench','Two 250.0 milliliter volumetric flasks of one solution on a bench, one deeply tinted and one pale. Then a 1 liter flask holding 1.00 mol of solute, 1.00 M. Then a half-liter flask holding 0.500 mol in 0.5000 liter: still 1.00 M.')}
{band('s06-row','b21',caps('s06',[('Two solutions of one solute. Which is dilute? Which is concentrated?','two solutions'),('A 1.00 M solution: 1.00 mol of solute in each liter of solution.','one liter'),
  ('A smaller flask: 0.500 mol in 0.5000 L of solution.','a smaller flask'),('What is the smaller flask\'s molarity?','predict'),('Half the volume and half the moles: still 1.00 M.','half the volume')]),'s06-sim')}
{cover('s06-cv',card('s06-c1','No number','Dilute and concentrated compare solutions. They give no number.','no number'),'card')}
{cover('s06-cv2',rulecard('s06-rule',['Concentration is how much solute is in an amount of solution.']),'rule')}
{cover('s06-cv3',rulecard('s06-rule2',['Molarity is moles of solute per liter of solution.','M = mol ÷ L. Read 1.00 M as "1.00 molar".']),'rule')}
{cover('s06-cq',check('s06','What does the label 0.50 M glucose mean?',
  ['0.50 g in each liter of solution','0.50 mol in each liter of solution','0.50 mol added to each liter of water'],True,
  'B. M means moles per liter of solution.','B',
  ['M means moles per liter. Grams per liter is a different unit.','Right. M means moles per liter of solution.','Molarity counts liters of solution, not liters of water poured in.']),'check','pcover pchk')}''',
 'The reading\'s §8.6.1, "How much is dissolved: concentration" and "Molarity": ""Dilute" and "concentrated" compare solutions. But they give no number. The concentration of a solution says how much solute is in a given amount of solution. A water report gives milligrams per liter. A lab that runs reactions wants a count of particles. So it uses moles." '
 '"Molarity is moles of solute per liter of solution. OpenStax defines it as the number of moles of solute in exactly 1 liter of the solution. Its unit is mol/L. It is written M and read "molar"." '
 'A mole counts particles (Unit 7). Two flasks can hold the same mass of two solutes and very different numbers of particles, because their molar masses differ: compare concentrations only in the same units. The volume counted is the whole solution\'s, not the water poured in (slides 11 and 12). mg/L to mol/L is the Honors box (slide 18\'s notes). '
 'The page\'s molarity solver asks: the same mass in a flask twice as large? Half the molarity. ' + mis(1) + ' The check is u86-r1; the bank\'s fourth option, said: "0.50% glucose by its total mass", a different unit (mass percent is not taught here).',
 [dict(show=['s06-sim','s06-row','s06-p0'],stage='s06-sim:words',focus='s06-sim',note='Two solutions of one solute, in two equal flasks. Ask: which is dilute? Which is concentrated? The tint is a code: a deeper tint, more concentrated. Take answers.'),
  dict(hide=['s06-sim','s06-row'],show=['s06-cv','s06-c1'],note='Back to the buckets of slide 2: dilute and concentrated compare solutions, but they give no number. A lab needs a number.'),
  dict(hide='s06-cv',show=['s06-cv2','s06-rule'],note='Students copy the rule card: concentration is how much solute is in an amount of solution. A water report gives mg/L; a lab counts particles, so it uses moles.'),
  dict(hide='s06-cv2',show=['s06-cv3','s06-rule2'],note='Students copy the rule card: molarity is moles of solute per liter of solution. M = mol ÷ L. Read 1.00 M as "1.00 molar".'),
  dict(hide='s06-cv3',show=['s06-sim','s06-row','s06-p1'],stage='s06-sim:liter',focus='s06-sim',note='A 1.00 M solution: 1.00 mol of solute in each liter of solution. The liter is the whole solution\'s.'),
  dict(show='s06-p2',stage='s06-sim:half/still',note='A smaller flask: 0.500 mol of solute in 0.5000 L of solution.'),
  dict(show='s06-p3',note='Prediction: what is its molarity? Hands up for 0.500 M, then 1.00 M. Count; do not judge.'),
  dict(show='s06-p4',stage='s06-sim:half',note='Half the volume and half the moles: 0.500 mol ÷ 0.5000 L = 1.00 M, still. Molarity is per liter: a smaller flask of the same solution has the same molarity.'),
  dict(hide=['s06-sim','s06-row'],show=['s06-cq','s06-check'],note='Hands up for A, B or C. The check stands alone.'),
  dict(show='s06-ans',hide='s06-q',cls={'s06-b':'right','s06-check':'done'},note='The question steps back for the answer line. ' + ans_note('B','M means moles per liter of solution: each liter of the solution holds 0.50 mol of glucose.',[('A','0.50 g in each liter','M means moles per liter; grams per liter is a different unit.'),('C','0.50 mol added to each liter of water','molarity counts liters of solution, not liters of water poured in (misconception 1).')]))]))
# ---------- 7 molarity from moles (wide; the flask over b10; the cards cover it; the we do on a card; the check alone)
S.append(slide('s07','t-concept wide','Molarity from moles','Molarity','Reading §8.6.1',f'''    {sim('s07-sim','bench','A 500.0 milliliter volumetric flask on a bench, filled to the mark, beside a chip: 0.250 mol of KCl. Then the working: 500.0 milliliters is 0.5000 liter, and 0.250 mol divided by 0.5000 liter is 0.500 M.')}
{band('s07-row','b10',caps('s07',[('0.250 mol of KCl is made up to 500.0 mL of solution.','I do'),('What is the solution\'s molarity?','predict'),('500.0 mL = 0.5000 L. 0.250 mol ÷ 0.5000 L = 0.500 M.','the working')]))}
{cover('s07-cv',card('s07-c1','Made up to','Made up to 500.0 mL: water is added until there is 500.0 mL of solution.','made up to'),'card')}
{cover('s07-cv2',card('s07-c2','Check','Check: half a liter holds 0.250 mol. A whole liter would hold 0.500 mol.','check the answer'),'card')}
{cover('s07-cv3',wedo('s07-wd','0.0420 mol of sucrose is made up to 300.0 mL. What is its molarity?',eqline('0.0420 mol ÷ 0.3000 L = 0.140 M')),'we do')}
{cover('s07-cq',check('s07','0.400 mol of solute is made up to 2.00 L of solution. What is the molarity?',
  ['0.200 M','0.800 M','5.00 M'],False,
  'A. 0.400 mol ÷ 2.00 L = 0.200 M.','A',
  ['Right. 0.400 mol ÷ 2.00 L = 0.200 M.','That multiplies. Molarity divides moles by liters.','That divides liters by moles, the ratio upside down.']),'check','pcover pchk')}''',
 'The reading\'s §8.6.1, "Molarity": "molarity (M) = moles of solute ÷ liters of solution". "Two conversions come first. Change grams to moles with the molar mass. Change milliliters to liters: 250.0 mL is 0.2500 L." '
 'I do is the page\'s we1 (Watch): 0.250 mol of KCl made up to 500.0 mL; 500.0 mL = 0.5000 L; 0.250 mol ÷ 0.5000 L = 0.500 M KCl. Its check: "Half a liter holds the 0.250 mol, so a whole liter would hold twice as much: 0.500 mol." '
 '"Made up to" means water to the mark of a volumetric flask (slide 11). We do is the page\'s we2: 0.0420 mol of sucrose made up to 300.0 mL is 0.140 M. Its hint: "Moles on top, liters below." Its wrong numbers: 0.000140 (the mL kept) and 7.14 (the ratio upside down). we3 is the warm-up of slide 14. '
 'The check is u86-s1; the bank\'s fourth option, said: 0.400 M leaves out the volume.',
 [dict(show=['s07-sim','s07-row','s07-p0'],stage='s07-sim:m1/still',focus='s07-sim',note='I do: 0.250 mol of KCl is made up to 500.0 mL of solution. Point to the flask: filled to the mark.'),
  dict(hide=['s07-sim','s07-row'],show=['s07-cv','s07-c1'],note='Made up to 500.0 mL: water is added until there is 500.0 mL of solution, not 500.0 mL of water (slide 11 shows how).'),
  dict(hide='s07-cv',show=['s07-sim','s07-row','s07-p1'],note='Prediction: what is its molarity? Students write a number. Collect two; do not judge.'),
  dict(show='s07-p2',stage='s07-sim:m1',note='Think aloud: first mL to L, 500.0 mL = 0.5000 L. Then moles ÷ liters: 0.250 mol ÷ 0.5000 L = 0.500 M.'),
  dict(hide=['s07-sim','s07-row'],show=['s07-cv2','s07-c2'],note='Check the answer: half a liter holds the 0.250 mol, so a whole liter would hold twice as much, 0.500 mol.'),
  dict(hide='s07-cv2',show=['s07-cv3','s07-wd'],note='We do: 0.0420 mol of sucrose made up to 300.0 mL. Students say each step before the press: 300.0 mL is 0.3000 L; moles on top, liters below.'),
  dict(show='s07-wd-a',note='0.0420 mol ÷ 0.3000 L = 0.140 M. Wrong numbers to listen for: 0.000140 (the mL kept) and 7.14 (upside down).'),
  dict(hide='s07-cv3',show=['s07-cq','s07-check'],note='Hands up for A, B or C. The check stands alone.'),
  dict(show='s07-ans',hide='s07-q',cls={'s07-a':'right','s07-check':'done'},note='The question steps back for the answer line. ' + ans_note('A','0.400 mol ÷ 2.00 L = 0.200 M.',[('B','0.800 M','that multiplies; molarity divides moles by liters.'),('C','5.00 M','that divides liters by moles, the ratio upside down.')]))]))
# ---------- 8 molarity from grams (wide; the balance and flask over b11; the rule card after the prediction; the we do on a card)
S.append(slide('s08','t-concept wide','Molarity from grams','Molarity','Reading §8.6.1',f'''    {sim('s08-sim','bench','A balance reading 7.46 grams of KCl beside a 250.0 milliliter volumetric flask filled to the mark. Then two arrows: 7.46 grams divided by 74.55 grams per mole is 0.1001 mol; divided by 0.2500 liter is 0.400 M.')}
{band('s08-row','b11',caps('s08',[('7.46 g of KCl (74.55 g/mol) is made up to 250.0 mL.','I do'),('Can you just divide 7.46 by 250.0? Why or why not?','predict'),
  ('7.46 g ÷ 74.55 g/mol = 0.1001 mol. Then ÷ 0.2500 L = 0.400 M.','the working')]),'s08-sim')}
{cover('s08-cv',rulecard('s08-rule',['Change grams to moles first, with the molar mass. Change mL to L.']),'rule')}
{cover('s08-cv2',card('s08-c1','Convert both','Grams ÷ milliliters gives neither moles nor liters. Convert both first.','convert both'),'card')}
{cover('s08-cv3',wedo('s08-wd','9.01 g of glucose (180.16 g/mol) is made up to 250.0 mL. What is its molarity?',eqline('9.01 g ÷ 180.16 g/mol = 0.05001 mol') + ' ' + eqline('÷ 0.2500 L = 0.200 M')),'we do')}
{cover('s08-cq',check('s08','2.98 g of KCl (74.55 g/mol) is made up to 200.0 mL. What is its molarity?',
  ['14.9 M','0.0400 M','0.200 M'],False,
  'C. 2.98 ÷ 74.55 = 0.0400 mol. 0.0400 mol ÷ 0.2000 L = 0.200 M.','C',
  ['That divides grams by liters. Change the grams to moles first.','0.0400 is the moles. Divide by the liters of solution, 0.2000 L.','Right. 2.98 ÷ 74.55 = 0.0400 mol. 0.0400 mol ÷ 0.2000 L = 0.200 M.']),'check','pcover pchk')}''',
 'The reading\'s §8.6.1, "Molarity": "Two conversions come first. Change grams to moles with the molar mass. Change milliliters to liters." '
 'I do is the page\'s we4 (Watch): 7.46 g of KCl (74.55 g/mol) made up to 250.0 mL; 7.46 g ÷ 74.55 g/mol = 0.1001 mol; ÷ 0.2500 L = 0.400 M KCl. Its check: "Grams ÷ milliliters (7.46 ÷ 250.0) gives neither moles nor liters: convert both first." ' + mis(2) + ' '
 'We do is the page\'s we5: 9.01 g of glucose, C₆H₁₂O₆ (180.16 g/mol), made up to 250.0 mL is 0.200 M. Its hint: "How many liters is 250.0 mL?" Its wrong numbers: 36.0 (grams), 0.000200 (mL kept), 0.0500 (no volume). For fast finishers, we6: 3.55 g of Na₂SO₄ (142.04 g/mol) in 100.0 mL is 0.250 M. '
 'The check is u86-r2; the bank\'s fourth option, said: 0.000200 M divides by 200.0 as if it were liters.',
 [dict(show=['s08-sim','s08-row','s08-p0'],stage='s08-sim:m4/still',focus='s08-sim',note='I do: 7.46 g of KCl, molar mass 74.55 g/mol, is made up to 250.0 mL. The balance reads 7.46 g.'),
  dict(show='s08-p1',note='Prediction: can you just divide 7.46 by 250.0? Why or why not? Hands up for yes, then no; ask one student for a reason. Listen for misconception 2.'),
  dict(hide=['s08-sim','s08-row'],show=['s08-cv','s08-rule'],note='Students copy the rule card: change grams to moles first, with the molar mass. Change mL to L.'),
  dict(hide='s08-cv',show=['s08-sim','s08-row','s08-p2'],stage='s08-sim:m4',focus='s08-sim',note='7.46 g ÷ 74.55 g/mol = 0.1001 mol. 250.0 mL is 0.2500 L. Then 0.1001 mol ÷ 0.2500 L = 0.400 M.'),
  dict(hide=['s08-sim','s08-row'],show=['s08-cv2','s08-c1'],note='Grams ÷ milliliters, 7.46 ÷ 250.0, gives neither moles nor liters. Convert both first.'),
  dict(hide='s08-cv2',show=['s08-cv3','s08-wd'],note='We do: 9.01 g of glucose, 180.16 g/mol, made up to 250.0 mL. Students say each step: grams to moles, mL to L, then divide. Hint: how many liters is 250.0 mL?'),
  dict(show='s08-wd-a',note='9.01 g ÷ 180.16 g/mol = 0.05001 mol; ÷ 0.2500 L = 0.200 M. Wrong numbers: 36.0 (grams), 0.000200 (mL kept), 0.0500 (no volume).'),
  dict(hide='s08-cv3',show=['s08-cq','s08-check'],note='Hands up for A, B or C. The check stands alone.'),
  dict(show='s08-ans',hide='s08-q',cls={'s08-c':'right','s08-check':'done'},note='The question steps back for the answer line. ' + ans_note('C','2.98 ÷ 74.55 = 0.0400 mol; 0.0400 mol ÷ 0.2000 L = 0.200 M.',[('A','14.9 M','that divides grams by liters; change the grams to moles first.'),('B','0.0400 M','0.0400 is the moles; divide by the liters of solution, 0.2000 L.')]))]))
# ---------- 9 the mass to weigh (wide; the rule card first; the balance and flask over b11; the card; the check alone)
S.append(slide('s09','t-concept wide','The mass to weigh','Molarity','Reading §8.6.1',f'''{cover('s09-cv',rulecard('s09-rule',['Turn it around: mol = M × L.','Then grams = mol × molar mass.']),'rule')}
    {sim('s09-sim','bench','An empty 250.0 milliliter volumetric flask with a goal tag, 0.150 M KNO3, beside a balance reading 0.00 grams. Then the working: 0.150 mol per liter times 0.2500 liter is 0.0375 mol, times 101.10 grams per mole is 3.79 grams, and the balance reads 3.79 grams.')}
{band('s09-row','b11',caps('s09',[('The task: 250.0 mL of 0.150 M KNO₃ (101.10 g/mol).','the task'),('What mass of KNO₃ goes on the balance?','predict'),
  ('0.150 mol/L × 0.2500 L = 0.0375 mol. × 101.10 g/mol = 3.79 g.','the working')]),'s09-sim')}
{cover('s09-cv2',card('s09-c1','Check the units','Check the units: mol/L × L × g/mol leaves g.','check the units'),'card')}
{cover('s09-cq',check('s09','What mass of KCl (74.55 g/mol) makes 100.0 mL of 0.500 M solution?',
  ['3.73 g','37.3 g','0.0500 g'],False,
  'A. 0.500 mol/L × 0.1000 L = 0.0500 mol. × 74.55 g/mol = 3.73 g.','A',
  ['Right. 0.500 mol/L × 0.1000 L = 0.0500 mol. × 74.55 g/mol = 3.73 g.','That uses 1.000 L. 100.0 mL is 0.1000 L.','0.0500 is the moles. Multiply by the molar mass.']),'check','pcover pchk')}''',
 'The reading\'s §8.6.1, "Molarity": "The same equation, turned around, gives the moles in a volume: mol = M × L. Then the mass to weigh is mol × molar mass." '
 'I do is the page\'s we7 (Watch): the mass of KNO₃ (101.10 g/mol) for 250.0 mL of 0.150 M; 0.150 mol/L × 0.2500 L = 0.0375 mol; × 101.10 g/mol = 3.79 g. Its check: "The units cancel: mol/L × L × g/mol leaves g." The empty flask carries a goal tag, not a molarity, and the balance reads 0.00 g before weighing (plan call 18). '
 'Safety: potassium nitrate is an oxidizer; goggles. The check is u86-s2; the bank\'s fourth option, said: 3728 g multiplies by 100.0 as if it were liters.',
 [dict(show=['s09-cv','s09-rule'],note='The rule first, a method. Students copy it: turn it around, mol = M × L. Then grams = mol × molar mass.'),
  dict(hide='s09-cv',show=['s09-sim','s09-row','s09-p0'],stage='s09-sim:m7/still',focus='s09-sim',note='The task: 250.0 mL of 0.150 M KNO₃, molar mass 101.10 g/mol. The flask is empty: its tag gives the goal. The balance reads 0.00 g.'),
  dict(show='s09-p1',note='Prediction: what mass of KNO₃ goes on the balance? Students write a number with its unit. Collect two; do not judge.'),
  dict(show='s09-p2',stage='s09-sim:m7',note='0.150 mol/L × 0.2500 L = 0.0375 mol. Then 0.0375 mol × 101.10 g/mol = 3.79 g. The balance now reads 3.79 g.'),
  dict(hide=['s09-sim','s09-row'],show=['s09-cv2','s09-c1'],note='Check the units: mol/L × L × g/mol leaves g. Liters cancel, moles cancel. Potassium nitrate is an oxidizer: goggles.'),
  dict(hide='s09-cv2',show=['s09-cq','s09-check'],note='Hands up for A, B or C. The check stands alone.'),
  dict(show='s09-ans',hide='s09-q',cls={'s09-a':'right','s09-check':'done'},note='The question steps back for the answer line. ' + ans_note('A','0.500 mol/L × 0.1000 L = 0.0500 mol; × 74.55 g/mol = 3.73 g.',[('B','37.3 g','that uses 1.000 L; 100.0 mL is 0.1000 L.'),('C','0.0500 g','0.0500 is the moles; multiply by the molar mass.')]))]))
# ---------- 10 weighing a hydrate (wide; the card first; the crystals and flask over b21; the we do in the band; the rule card after it)
S.append(slide('s10','t-concept wide','Weighing a hydrate','Molarity','Reading §8.6.1',f'''{cover('s10-cv',card('s10-c1','Hydrates','A hydrate holds water in its crystals, in a fixed ratio (Unit 5).','hydrates'),'card')}
    {sim('s10-sim','bench','An empty 250.0 milliliter volumetric flask with a goal tag, 0.0500 M MgSO4, beside a balance reading 0.00 grams and crystals of MgSO4 with seven waters. Then the working: 0.01250 mol times 246.47 grams per mole is 3.08 grams of crystals, and the balance reads 3.08 grams.')}
{band('s10-row','b21',caps('s10',[('250.0 mL of 0.0500 M MgSO₄, from crystals of MgSO₄·7H₂O.','the task'),('0.01250 mol is needed. Which molar mass goes with the crystals: 246.47 or 120.36 g/mol?','we do'),
  ('0.01250 mol × 246.47 g/mol = 3.08 g of crystals.','the crystals')]),'s10-sim')}
{cover('s10-cv2',rulecard('s10-rule',['Weigh a hydrate with the hydrate\'s molar mass, water included.']),'rule')}
{cover('s10-cv3',card('s10-c2','Without the water','MgSO₄ alone would be 1.50 g. The solution would come out too dilute.','without the water'),'card')}
{cover('s10-cv4',card('s10-c3','Once dissolved','Once dissolved, the crystals\' water joins the solvent.','once dissolved'),'card')}
{cover('s10-cq',check('s10','0.0100 mol of FeSO₄·7H₂O has more mass than 0.0100 mol of FeSO₄. Why?',
  ['Its crystals pack more tightly.','It gives more Fe²⁺ ions.','Each formula unit carries seven water molecules.'],True,
  'C. The hydrate\'s molar mass includes 7 × 18.02 g/mol of water.','C',
  ['Packing changes a solid\'s volume, not the mass of a mole.','Each gives one Fe²⁺ per formula unit. The extra mass is water.','Right. The hydrate\'s molar mass includes 7 × 18.02 g/mol of water.']),'check','pcover pchk')}''',
 'The reading\'s §8.6.1, "Molarity": "Some solids are hydrates. Their crystals hold water in a fixed ratio (Unit 5). The crystals you weigh carry that water. So the mass needed uses the hydrate\'s molar mass. When the crystals dissolve, their water simply joins the solvent." '
 'We do is the page\'s we8: MgSO₄·7H₂O (246.47 g/mol) for 250.0 mL of 0.0500 M MgSO₄; 0.0500 mol/L × 0.2500 L = 0.01250 mol; "each mole of crystals gives one mole of MgSO₄"; × 246.47 g/mol = 3.08 g. "Without the water, MgSO₄ alone (120.36 g/mol) would be only 1.50 g, and the solution would come out too dilute." Its hint: "Which molar mass goes with the crystals on the balance?" '
 'For fast finishers, we9: FeSO₄·7H₂O (278.01 g/mol) for 50.0 mL of 0.100 M FeSO₄, 0.00500 mol × 278.01 g/mol = 1.39 g. Copper(II) sulfate from its blue crystals is a mission case (Molarity): not worked here. '
 'The check is u86-r3; the bank\'s fourth option, said: "The hydrate has absorbed some water from the air when weighed."',
 [dict(show=['s10-cv','s10-c1'],note='A hydrate holds water in its crystals, in a fixed ratio (Unit 5). The water is part of the formula: MgSO₄·7H₂O, seven waters for each MgSO₄.'),
  dict(hide='s10-cv',show=['s10-sim','s10-row','s10-p0'],stage='s10-sim:hyd/still',focus='s10-sim',note='The task: 250.0 mL of 0.0500 M MgSO₄, made from crystals of MgSO₄·7H₂O. The flask is empty; the balance reads 0.00 g.'),
  dict(show='s10-p1',note='We do: 0.0500 mol/L × 0.2500 L = 0.01250 mol is needed. Which molar mass goes with the crystals on the balance: 246.47 or 120.36 g/mol? Students say which, and why.'),
  dict(show='s10-p2',stage='s10-sim:hyd',note='The crystals carry their water: 0.01250 mol × 246.47 g/mol = 3.08 g of crystals. The balance reads 3.08 g. Each mole of crystals gives one mole of MgSO₄.'),
  dict(hide=['s10-sim','s10-row'],show=['s10-cv2','s10-rule'],note='Students copy the rule card: weigh a hydrate with the hydrate\'s molar mass, water included.'),
  dict(hide='s10-cv2',show=['s10-cv3','s10-c2'],note='MgSO₄ alone, 120.36 g/mol, would be 1.50 g of crystals: too little MgSO₄, so the solution would come out too dilute.'),
  dict(hide='s10-cv3',show=['s10-cv4','s10-c3'],note='Once dissolved, the crystals\' water joins the solvent. The flask is still filled to the mark.'),
  dict(hide='s10-cv4',show=['s10-cq','s10-check'],note='Hands up for A, B or C. The check stands alone.'),
  dict(show='s10-ans',hide='s10-q',cls={'s10-c':'right','s10-check':'done'},note='The question steps back for the answer line. ' + ans_note('C','each formula unit of the crystals carries seven water molecules: the hydrate\'s molar mass includes 7 × 18.02 g/mol of water.',[('A','its crystals pack more tightly','packing changes a solid\'s volume, not the mass of a mole.'),('B','it gives more Fe²⁺ ions','each gives one Fe²⁺ per formula unit; the extra mass is water.')]))]))
# ---------- 11 a volumetric flask, step by step (wide; the flask over b11; the rule card; the side check beside near; the recall check alone)
S.append(slide('s11','t-concept wide','A volumetric flask, step by step','Making a solution','Reading §8.6.2',f'''    {sim('s11-sim','flask','A 250.0 milliliter volumetric flask on a bench, its round bulb, long neck and one mark labelled. Then a balance with 7.46 grams of KCl; the solid in the flask with about half the water; the flask swirled until the solid has dissolved; water to just below the mark, with a close view of the curved surface, the meniscus; a dropper adding the last water to the mark; the flask stoppered and turned over to mix.')}
{band('s11-row','b11',caps('s11',[('A volumetric flask: a round bulb, a long neck and one mark.','the flask'),('Weigh the solid: 7.46 g of KCl.','weigh'),('Put it in the flask with about half the water.','about half'),
  ('Swirl until all of the solid has dissolved.','swirl'),('Add water to just below the mark. The curved surface is the meniscus.','near the mark'),('Add the last water drop by drop, to the mark.','to the mark'),
  ('Stopper it. Turn it over several times to mix.','mix')]),'s11-sim')}
{cover('s11-cv',rulecard('s11-rule',['Filled to the mark, the flask holds one exact volume, such as 250.0 mL.']),'rule')}
    <div class="sidecol col acc" id="s11-side">
{check('s11','A flask is filled to the mark. Where is the level read?',['At the top edge of the meniscus','At the bottom of the meniscus','Anywhere close to the mark'],True,
  'B. For water the surface curves down. Its lowest point sits on the mark.','B',
  ['Water\'s surface curves down in the middle. Read the bottom of the curve.','Right. For water the surface curves down. Its lowest point sits on the mark.','The volume is exact only with the meniscus bottom on the mark.'])}
      {mcaps('s11-sim', [0], 's11-side')}
    </div>
{cover('s11-cv4',check('s11k','Making a solution in a volumetric flask: which step comes last?',
  ['Swirl until the solid dissolves.','Add the last water drop by drop.','Stopper the flask and turn it over.'],True,
  'C. Mixing comes after the flask is filled to the mark.','C',
  ['Dissolving comes before the flask is filled to the mark.','Then the flask is stoppered and turned over to mix.','Right. Mixing comes after the flask is filled to the mark.']),'check','pcover pchk')}''',
 'The reading\'s §8.6.2, "Making a solution in a volumetric flask": "A volumetric flask has a round bulb, a long narrow neck and one line, the mark. Filled to the mark, it holds one exact volume, such as 250.0 mL. A beaker\'s lines are only a rough guide." '
 '"To make a solution of known molarity, weigh the solid. Put it in the flask with about half its volume of distilled water. Swirl until it has all dissolved. Then add water to just below the mark. Add the last water drop by drop, until the bottom of the meniscus sits on the mark. Stopper the flask and turn it over several times to mix." '
 'The water is distilled. The meniscus is Lesson 1.4\'s, read at eye level. Fill near room temperature: a liquid\'s volume changes a little as it warms or cools. Show a real volumetric flask if one is at hand. This flask makes we4\'s 0.400 M KCl (slide 8). Process 1(D): tools. '
 'The checks are u86-s3 (beside the near stage) and u86-s4 (a recall of the order, the picture hidden). The bank\'s fourth options, said: s3 "at the shoulder of the bulb" (the flask has one mark, on its neck); s4 "weigh the solid on a balance", which comes first.',
 [dict(show=['s11-sim','s11-row','s11-p0'],stage='s11-sim:parts',focus='s11-sim',note='A volumetric flask: a round bulb, a long narrow neck and one line, the mark. Point to each part. A beaker\'s lines are only a rough guide.'),
  dict(hide=['s11-sim','s11-row'],show=['s11-cv','s11-rule'],note='Students copy the rule card: filled to the mark, the flask holds one exact volume, such as 250.0 mL.'),
  dict(hide='s11-cv',show=['s11-sim','s11-row','s11-p1'],stage='s11-sim:weigh',focus='s11-sim',note='Step 1: weigh the solid. 7.46 g of KCl on the balance (slide 8\'s solution, 0.400 M).'),
  dict(show='s11-p2',stage='s11-sim:half',note='Step 2: put the solid in the flask with about half its volume of distilled water.'),
  dict(show='s11-p3',stage='s11-sim:swirl',note='Step 3: swirl until all of the solid has dissolved. No grains are left.'),
  dict(show='s11-p4',stage='s11-sim:near',note='Step 4: add water to just below the mark. The close view: the curved surface of the water is the meniscus (Lesson 1.4).'),
  dict(hide='s11-row',show=['s11-side','s11-check'],note='Hands up for A, B or C. The flask and its close view stay beside the check.'),
  dict(show='s11-ans',hide='s11-q',cls={'s11-b':'right','s11-check':'done'},note='The question steps back for the answer line. ' + ans_note('B','at the bottom of the meniscus: for water the surface curves down, and its lowest point sits on the mark, read at eye level.',[('A','the top edge','water\'s surface curves down in the middle; read the bottom of the curve.'),('C','anywhere close','the volume is exact only with the bottom of the meniscus on the mark.')])),
  dict(hide='s11-side',show=['s11-row','s11-p5'],stage='s11-sim:mark',note='Step 5: add the last water drop by drop, until the bottom of the meniscus sits on the mark.'),
  dict(show='s11-p6',stage='s11-sim:mix',note='Step 6: stopper the flask and turn it over several times to mix.'),
  dict(hide=['s11-sim','s11-row'],show=['s11-cv4','s11k-check'],note='A recall check: the picture steps back. Hands up for A, B or C.'),
  dict(show='s11k-ans',hide='s11k-q',cls={'s11k-c':'right','s11k-check':'done'},note='The question steps back for the answer line. ' + ans_note('C','stopper the flask and turn it over: mixing comes after the flask is filled to the mark.',[('A','swirl until the solid dissolves','dissolving comes before the flask is filled to the mark.'),('B','add the last water drop by drop','then the flask is stoppered and turned over to mix.')]))]))
# ---------- 12 one mole in a kilogram of water (wide; the beaker and flask over b21; the card; the table; the check alone; the card)
KGT = [('1.000 kg of water, stirred in', '1021 mL', '0.979 M'), ('water to the mark of a 1 L flask', '1.000 L', '1.00 M')]
kgr = '\n'.join(f'          <tr><td>{a}</td><td>{b}</td><td>{c}</td></tr>' for a, b, c in KGT)
S.append(slide('s12','t-concept wide','One mole in a kilogram of water','Making a solution','Reading §8.6.2',f'''    {sim('s12-sim','flask','A balance with 58.44 grams of sodium chloride, 1.000 mol, beside a beaker of 1.000 kilogram of water. Then the salt is stirred in: the solution has a mass of 1058.44 grams, divided by 1.03621 grams per milliliter at 25 degrees Celsius is 1021 milliliters, so 1.000 mol divided by 1.021 liters is 0.979 M. Then a 1 liter volumetric flask filled to the mark: 1.00 M.')}
{band('s12-row','b21',caps('s12',[('1.000 mol of sodium chloride, NaCl (58.44 g), and 1.000 kg of water.','the salt and the water'),('Stir it in. Is the solution 1.00 M?','predict'),
  ('The solution has a mass of 1058.44 g. At 25 °C that is 1021 mL.','stirred in'),('Dissolve the 58.44 g. Then fill a 1 L flask to the mark: 1.00 M.','the flask')]),'s12-sim')}
{cover('s12-cv',card('s12-c1','The volume','1.000 mol ÷ 1.021 L = 0.979 M, about 0.98 M. The mass adds up. The volume does not.','the volume'),'card')}
    <div class="pcover" id="s12-cv2" data-label="the table"><table class="tbl fill sd" id="s12-tbl">
        <thead><tr><th>1.000 mol NaCl with</th><th>Volume of solution</th><th>Molarity</th></tr></thead>
        <tbody>
{kgr}
        </tbody></table></div>
{cover('s12-cq',check('s12','Why fill to the mark only after the solid dissolves?',
  ['The solid dissolves faster that way.','The mark must measure the finished solution.','Water added later has no mass.'],True,
  'B. Dissolving can change the volume. Molarity counts liters of solution.','B',
  ['A nearly full flask is harder to swirl. The order is about the volume.','Right. Dissolving can change the volume. Molarity counts liters of solution.','Water has mass either way. The order is about the volume of the solution.']),'check','pcover pchk')}
{cover('s12-cv3',card('s12-c2','Standards','A standard solution is made this way. Its concentration is known exactly.','standards'),'card')}''',
 'The reading\'s §8.6.2, "Liters of solution, not liters of water" (a neutral title here: the reading\'s answers Predict now question 1; plan call 5): "Suppose 58.44 g of sodium chloride, 1.000 mol, is stirred into 1.000 kg of water. The solution has a mass of 1058.44 g. At 25 °C its density is 1.03621 g/cm³ (USGS Bulletin 1421-C, 1977). So its volume is 1058.44 g ÷ 1.03621 g/mL = 1021 mL, about 1.02 L." '
 '"So its molarity is 1.000 mol ÷ 1.021 L = 0.979 M. That is about 0.98 M, not 1.00 M. The mass adds up exactly. The volume does not simply add, here or in Lesson 8.1\'s alcohol and water. To make 1.00 M sodium chloride, dissolve the 58.44 g. Then fill a 1 L volumetric flask to the mark." The density is in g/cm³, which is g/mL; Table 1 of the bulletin. '
 'Predict now question 1 is answered here (B). The bank\'s u86-r5 (0.979 M) is said: 1.000 mol ÷ 1.021 L. ' + mis(1) + ' '
 '"A standard solution is one whose concentration is known accurately. Labs make standards this way, by mass and in a volumetric flask, or by diluting such a solution. They use them for calibration. An instrument is checked against them before it measures unknown samples, such as well water." '
 'The check is u86-r4; the bank\'s fourth option, said: "The solid would not dissolve at all in a flask full of water."',
 [dict(show=['s12-sim','s12-row','s12-p0'],stage='s12-sim:kg/still',focus='s12-sim',note='1.000 mol of sodium chloride, NaCl: 58.44 g on the balance. Beside it, 1.000 kg of water in a beaker, about 1 L.'),
  dict(show='s12-p1',note='Prediction: stir it in. Is the solution 1.00 M? Hands up for yes, then no. Compare with Predict now question 1. Listen for "1 mol in 1 L of water" (misconception 1).'),
  dict(show='s12-p2',stage='s12-sim:kg',note='The salt dissolves. The solution has a mass of 1058.44 g. At 25 °C its density is 1.03621 g/mL, so 1058.44 g ÷ 1.03621 g/mL = 1021 mL.'),
  dict(hide=['s12-sim','s12-row'],show=['s12-cv','s12-c1'],note='1.000 mol ÷ 1.021 L = 0.979 M, about 0.98 M, not 1.00 M. The mass adds up exactly. The volume does not simply add (Lesson 8.1\'s alcohol and water).'),
  dict(hide='s12-cv',show=['s12-sim','s12-row','s12-p3'],stage='s12-sim:flask1',focus='s12-sim',note='To make 1.00 M: dissolve the 58.44 g, then fill a 1 L volumetric flask to the mark. The flask measures the solution itself.'),
  dict(hide=['s12-sim','s12-row'],show='s12-cv2',note='The reading\'s table: the same 1.000 mol of NaCl, stirred into 1.000 kg of water, 1021 mL, 0.979 M; with water to the mark of a 1 L flask, 1.000 L, 1.00 M. Students copy it.'),
  dict(hide='s12-cv2',show=['s12-cq','s12-check'],note='Hands up for A, B or C. The check stands alone.'),
  dict(show='s12-ans',hide='s12-q',cls={'s12-b':'right','s12-check':'done'},note='The question steps back for the answer line. ' + ans_note('B','the mark must measure the volume of the finished solution: dissolving can change the volume, and molarity counts liters of solution.',[('A','it dissolves faster','a nearly full flask is harder to swirl; the order is about the volume.'),('C','water added later has no mass','water has mass either way; the order is about the volume of the solution.')])),
  dict(hide='s12-cq',show=['s12-cv3','s12-c2'],note='A standard solution is made this way, by mass in a volumetric flask, or by diluting one. Labs use standards for calibration: an instrument is checked against them before it measures well water (slide 3).')]))
# ---------- 13 one picture: making a solution (t-summary tfill: the flask left, the chain of five rows right, then the write card)
RV = ['Molarity is moles of solute per liter of solution.','Change grams to moles, and mL to L.','The mass to weigh is M × L × molar mass.','For a hydrate, use the hydrate\'s molar mass.','Dissolve first. Then fill the flask to the mark.']
rvr = '\n'.join(f'          <tr><td><span class="rv" id="s13-r{k+1}" data-label="step {k+1}"><span class="rn">{k+1}</span><span class="rx">{a}</span></span></td></tr>' for k, a in enumerate(RV))
S.append(slide('s13','t-summary tfill','One picture: making a solution','Summary','Reading §8.6.1, §8.6.2',f'''    <div class="pcol" id="s13-pc">{sim('s13-sim','flask','A 250.0 milliliter volumetric flask, filled to the mark, stoppered and turned over to mix.')}{mcaps('s13-sim', [0], 's13-pc')}</div>
    <div class="s13r">
      <table class="tbl rvt" id="s13-tbl" data-label="the chain">
        <tbody>
{rvr}
        </tbody>
      </table>
      <div class="card s13wc" id="s13-w" data-label="write 90 s"><p class="tag">Write</p><ol class="frames"><li>Molarity is moles of solute per {GAP} of solution.</li><li>To weigh a hydrate, use the {GAP} molar mass.</li><li>Fill the flask to the mark {GAP} the solid dissolves.</li></ol>{bank(["liter","kilogram","hydrate's","water's","after","before"])}<div class="timer"></div></div>
    </div>''',
 'One picture closes period 1: a solution of known molarity, made in a volumetric flask. The page\'s review lines: "8.6.1 Molarity is moles of solute per liter of solution. The mass to weigh is M × L × molar mass; for a hydrate, use the hydrate\'s molar mass." "8.6.2 Dissolve the solid in part of the water, then fill a volumetric flask to the mark. 1 mol of NaCl in 1.000 kg of water makes about 1.02 L, so about 0.98 M." '
 'The thread: molarity counts moles in the whole solution. The write step\'s answers: liter; hydrate\'s; after ("kilogram", "water\'s" and "before" are the misconceptions\' words). Period 1 ends here: collect three notebooks.',
 [dict(show=['s13-tbl','s13-r1'],stage='s13-sim:mix',focus='s13-sim',note='Step 1: molarity is moles of solute per liter of solution (slide 6).'),
  dict(show='s13-r2',note='Step 2: change grams to moles with the molar mass, and mL to L (slides 7 and 8).'),
  dict(show='s13-r3',note='Step 3: the mass to weigh is M × L × molar mass (slide 9).'),
  dict(show='s13-r4',note='Step 4: for a hydrate, use the hydrate\'s molar mass, water included (slide 10).'),
  dict(show='s13-r5',note='Step 5: dissolve first, then fill the flask to the mark (slides 11 and 12). Point to the flask: filled to the mark, stoppered, mixed.'),
  dict(hide='s13-tbl',show='s13-w',timer=90,note='Ninety seconds of writing with the frames and the bank; the chain steps back. Answers: liter; hydrate\'s; after. End of period 1; collect three notebooks.')]))
# ---------- 14 warm-up (period 2 starts)
S.append(slide('s14','t-turn two','Warm-up','Warm-up','Reading §8.6.1, §8.6.2',f'''    <div class="qrow" id="s14-q" data-label="answer in your notebook, 90 s">
      <div class="card"><p>Answer in your notebook.</p><ol class="frames"><li>2.00 mol of solute in each {GAP} of {GAP}.</li><li>{GAP} mol ÷ {GAP} L = {GAP} M</li><li>No. It makes about {GAP} L, so about {GAP} M.</li></ol>{bank(["liter","solution","water","0.0150","0.0750","0.200","1.02","0.98"])}</div>
      <div class="timer"></div>
    </div>
    <table class="tbl fill wu" id="s14-tbl">
      <thead><tr><th>Question</th><th>Answer</th></tr></thead>
      <tbody>
        <tr><td>What does 2.00 M mean?</td><td class="slot"><span data-b="s14-a1" data-label="answer 1">2.00 mol of solute in each liter of solution.</span></td></tr>
        <tr><td>0.0150 mol is made up to 75.0 mL. What is the molarity?</td><td class="slot"><span data-b="s14-a2" data-label="answer 2">{eqline('0.0150 mol ÷ 0.0750 L = 0.200 M')}</span></td></tr>
        <tr><td>1 mol of NaCl stirred into 1 kg of water: is it 1.00 M?</td><td class="slot"><span data-b="s14-a3" data-label="answer 3">No. It makes about 1.02 L, so about 0.98 M.</span></td></tr>
      </tbody>
    </table>''',
 'Period 2 starts here. The three questions retrieve period 1: the meaning of M (slide 6), the page\'s we3 (0.0150 mol of KNO₃ made up to 75.0 mL: 0.200 M) and the kilogram of water (slide 12). The frames and the bank support the written answers.',
 [dict(note='Students read the three questions while you take attendance.'),
  dict(show='s14-q',timer=90,note='Ninety seconds. Students answer in the notebook with the three frames; the word bank stays up.'),
  dict(show='s14-a1',note='2.00 mol of solute in each liter of solution: not each liter of water (misconception 1).'),
  dict(show='s14-a2',note='75.0 mL is 0.0750 L. 0.0150 mol ÷ 0.0750 L = 0.200 M (the page\'s we3).'),
  dict(show='s14-a3',note='No. 1 mol of NaCl in 1 kg of water makes about 1.02 L of solution, so about 0.98 M (slide 12).')]))
# ---------- 15 the molarity of each ion (wide; the rule card first; the columns over b11; the rule card after the prediction; the check alone)
S.append(slide('s15','t-concept wide','The molarity of each ion','Ions','Reading §8.6.3',f'''{cover('s15-cv',rulecard('s15-rule',['A soluble ionic compound comes apart into its ions in water (Lesson 8.2).']),'rule')}
    {sim('s15-sim','ions','A column chart of molarity from 0 to 0.80 M under the equation Na2SO4 gives 2 Na plus and SO4 2 minus. A violet column for Na2SO4 at 0.25 M; dashed empty columns for Na plus and SO4 2 minus. Then Na plus fills with two blocks of 0.25 M each, 0.50 M, and sulfate with one block, 0.25 M. Then the three ion blocks stand together in an all-ions column, 0.75 M.')}
{band('s15-row','b11',caps('s15',[('0.25 M Na₂SO₄. Each formula unit gives two Na⁺ and one SO₄²⁻.','the compound'),('What is the molarity of the sodium ions?','predict'),
  ('[Na⁺] = 2 × 0.25 M = 0.50 M. [SO₄²⁻] = 0.25 M.','each ion'),('0.50 M + 0.25 M = 0.75 M of ions in all.','all the ions')]),'s15-sim')}
{cover('s15-cv2',rulecard('s15-rule2',['Multiply the compound\'s molarity by each ion\'s subscript.','Square brackets mean "the molarity of".']),'rule')}
{cover('s15-cv3',card('s15-c1','Sulfate','Sulfate stays whole: one ion. Its charge, 2−, is not a count.','sulfate'),'card')}
{cover('s15-cq',check('s15','What is [K⁺] in 0.30 M K₂SO₄?',
  ['0.60 M','0.30 M','0.90 M'],False,
  'A. Two K⁺ for each K₂SO₄: 2 × 0.30 M = 0.60 M.','A',
  ['Right. Two K⁺ for each K₂SO₄: 2 × 0.30 M = 0.60 M.','Each K₂SO₄ gives two K⁺. Multiply by the subscript.','That is all the ions. The question asks about K⁺ only.']),'check','pcover pchk')}''',
 'The reading\'s §8.6.3, "The molarity of each ion": "A soluble ionic compound comes apart into its ions in water (Lesson 8.2). The molarity of the compound tells how many formula units dissolved in each liter. The formula tells how many of each ion every formula unit gives. ' + EQ('Na₂SO₄(s) → 2Na⁺(aq) + SO₄²⁻(aq)') + '." "So multiply the compound\'s molarity by each ion\'s subscript. A polyatomic ion such as sulfate stays whole. It counts as one ion. The ion\'s charge is not a count." '
 'I do is the page\'s we10 (Watch): [Na⁺] = 2 × 0.25 M = 0.50 M, [SO₄²⁻] = 0.25 M, 0.75 M of ions in all. Its check line, said and not drawn (8.2 drew charge sums): "0.50 × (+1) + 0.25 × (−2) = 0." Lesson 8.2 counted the moles of ions of one formula unit (0.200 mol of Na₂SO₄ gives 0.400 mol of Na⁺); here the same ratio gives molarities. '
 'Each ion\'s charge is in its name: Na⁺, SO₄²⁻. Predict now question 2 is answered here (A). ' + mis(3) + ' The check is u86-s5; the bank\'s fourth option, said: 0.15 M divides by the subscript.',
 [dict(show=['s15-cv','s15-rule'],note='The rule first. Students copy it: a soluble ionic compound comes apart into its ions in water (Lesson 8.2).'),
  dict(hide='s15-cv',show=['s15-sim','s15-row','s15-p0'],stage='s15-sim:na2so4/still',focus='s15-sim',note='0.25 M Na₂SO₄, the violet column. Read the equation: each formula unit gives two Na⁺ and one SO₄²⁻. The ion columns are empty.'),
  dict(show='s15-p1',note='Prediction: what is the molarity of the sodium ions? Hands up for 0.25 M, then 0.50 M. Compare with Predict now question 2.'),
  dict(hide=['s15-sim','s15-row'],show=['s15-cv2','s15-rule2'],note='Students copy the rule card: multiply the compound\'s molarity by each ion\'s subscript. Square brackets mean "the molarity of".'),
  dict(hide='s15-cv2',show=['s15-sim','s15-row','s15-p2'],stage='s15-sim:na2so4',focus='s15-sim',note='Two blocks of 0.25 M for Na⁺: [Na⁺] = 2 × 0.25 M = 0.50 M. One block for sulfate: [SO₄²⁻] = 0.25 M. Each block is the compound\'s molarity.'),
  dict(show='s15-p3',stage='s15-sim:all',note='All the ions together: 0.50 M + 0.25 M = 0.75 M of ions in all.'),
  dict(hide=['s15-sim','s15-row'],show=['s15-cv3','s15-c1'],note='Sulfate stays whole: one ion, not one S and four O. Its charge, 2−, is not a count.'),
  dict(hide='s15-cv3',show=['s15-cq','s15-check'],note='Hands up for A, B or C. The check stands alone.'),
  dict(show='s15-ans',hide='s15-q',cls={'s15-a':'right','s15-check':'done'},note='The question steps back for the answer line. ' + ans_note('A','two K⁺ for each K₂SO₄: 2 × 0.30 M = 0.60 M.',[('B','0.30 M','each K₂SO₄ gives two K⁺; multiply by the subscript.'),('C','0.90 M','that is all the ions; the question asks about K⁺ only.')]))]))
# ---------- 16 adding up the ions (wide; the we do in the band; the rule card; the prediction; the check alone)
S.append(slide('s16','t-concept wide','Adding up the ions','Ions','Reading §8.6.3',f'''    {sim('s16-sim','ions','A column chart of molarity from 0 to 0.80 M under the equation AlCl3 gives Al 3 plus and 3 Cl minus: a column for AlCl3 at 0.150 M; then the Cl minus column fills with three blocks, 0.450 M. Then a column chart for ammonium sulfate at 0.120 M: two ammonium blocks, one sulfate block, and an all-ions column of three blocks, 0.360 M.')}
{band('s16-row','b11',caps('s16',[('0.150 M AlCl₃ gives Al³⁺ and 3Cl⁻. What is [Cl⁻]?','we do'),('Three Cl⁻ for each AlCl₃: 3 × 0.150 M = 0.450 M.','three Cl⁻'),
  ('0.120 M (NH₄)₂SO₄. Ammonium, like sulfate, stays whole.','ammonium sulfate'),('What is the total molarity of its ions?','predict'),('Each formula unit gives three ions: 0.360 M in all.','all the ions')]),'s16-sim')}
{cover('s16-cv',rulecard('s16-rule',['Add every ion to get the total molarity of ions. Use it to compare particles.']),'rule')}
{cover('s16-cq',check('s16','Which solution has the same total molarity of ions as 0.30 M KNO₃?',
  ['0.30 M Na₂SO₄','0.10 M K₃PO₄','0.20 M Na₂SO₄'],True,
  'C. KNO₃: 2 × 0.30 = 0.60 M. Na₂SO₄: 3 × 0.20 = 0.60 M.','C',
  ['Three ions each: 0.90 M, more than 0.60 M.','Four ions each: 0.40 M, less than 0.60 M.','Right. KNO₃: 2 × 0.30 = 0.60 M. Na₂SO₄: 3 × 0.20 = 0.60 M.']),'check','pcover pchk')}''',
 'The reading\'s §8.6.3: "Add every ion to get the total molarity of ions. That matters when you compare how many particles two solutions hold." '
 'We do is the page\'s we11: ' + EQ('AlCl₃(s) → Al³⁺(aq) + 3Cl⁻(aq)') + '; [Cl⁻] = 3 × 0.150 M = 0.450 M. Its hint: "How many Cl⁻ does one AlCl₃ give?" The total stage is the page\'s we12, predicted first: ' + EQ('(NH₄)₂SO₄ → 2NH₄⁺ + SO₄²⁻') + ', three ions, 3 × 0.120 M = 0.360 M. '
 'Said, not shown: the bank\'s u86-r7, 0.050 M K₃PO₄ gives 0.20 M of ions (four ions; phosphate stays whole). u86-r6 is checkpoint 2 (slide 22). The check is u86-s6; the bank\'s fourth option, said: 0.60 M glucose dissolves as whole molecules and gives no ions (Lesson 8.2).',
 [dict(show=['s16-sim','s16-row','s16-p0'],stage='s16-sim:alcl3/still',focus='s16-sim',note='We do: 0.150 M AlCl₃ gives Al³⁺ and 3Cl⁻. What is [Cl⁻]? Hint: how many Cl⁻ does one AlCl₃ give? Students say it before the press.'),
  dict(show='s16-p1',stage='s16-sim:alcl3',note='Three Cl⁻ for each AlCl₃: three blocks, 3 × 0.150 M = 0.450 M.'),
  dict(hide=['s16-sim','s16-row'],show=['s16-cv','s16-rule'],note='Students copy the rule card: add every ion to get the total molarity of ions. Use it to compare how many particles two solutions hold.'),
  dict(hide='s16-cv',show=['s16-sim','s16-row','s16-p2'],stage='s16-sim:total/still',focus='s16-sim',note='0.120 M ammonium sulfate, (NH₄)₂SO₄. Ammonium, NH₄⁺, like sulfate, stays whole: one ion.'),
  dict(show='s16-p3',note='Prediction: what is the total molarity of its ions? Students write a number. Collect two; do not judge.'),
  dict(show='s16-p4',stage='s16-sim:total',note='Two NH₄⁺ and one SO₄²⁻: three ions for each formula unit, 3 × 0.120 M = 0.360 M in all (the page\'s we12).'),
  dict(hide=['s16-sim','s16-row'],show=['s16-cq','s16-check'],note='Hands up for A, B or C. The check stands alone. Hint: count the ions in each formula first.'),
  dict(show='s16-ans',hide='s16-q',cls={'s16-c':'right','s16-check':'done'},note='The question steps back for the answer line. ' + ans_note('C','KNO₃ gives two ions, 2 × 0.30 = 0.60 M; Na₂SO₄ gives three, 3 × 0.20 = 0.60 M.',[('A','0.30 M Na₂SO₄','three ions each: 0.90 M, more than 0.60 M.'),('B','0.10 M K₃PO₄','four ions each: 0.40 M, less than 0.60 M.')]))]))
# ---------- 17 adding water to a solution (wide; the sketch and the flask over b11; the rule card; the cards; the check alone)
S.append(slide('s17','t-concept wide','Adding water to a solution','Dilution','Reading §8.6.4',f'''    {sim('s17-sim','dil','A sketch: a square of 100 milliliters with 8 solute particles, and three dashed empty squares beside it. Then water fills the four squares: still 8 particles, 2 in each 100 milliliters. Then a pipette with its filler delivers 25.00 milliliters of 2.00 M KCl into an empty 500.0 milliliter volumetric flask, which is then filled to the mark: 0.100 M.')}
{band('s17-row','b11',caps('s17',[('8 particles of solute in 100 mL of solution.','the sketch'),('Add water up to 400 mL. What happens to the 8 particles?','predict'),('Still 8 particles, now in 400 mL. Each 100 mL holds 2.','the same particles'),
  ('A pipette delivers 25.00 mL of 2.00 M KCl into a 500.0 mL flask.','the pipette'),('Fill the flask to the mark. What is the new molarity?','predict'),('2.00 M × 25.00 mL ÷ 500.0 mL = 0.100 M.','filled to the mark')]),'s17-sim')}
{cover('s17-cv',rulecard('s17-rule',['Dilution adds solvent, but no solute. The moles stay the same.','Moles are M × L. So M₁V₁ before equals M₂V₂ after.']),'rule')}
{cover('s17-cv2',card('s17-c1','V₂','V₂ is the whole solution, 500.0 mL. It is not the water added.','V2'),'card')}
{cover('s17-cv3',card('s17-c2','20 times','The volume grew 20 times. So the molarity fell 20 times.','20 times'),'card')}
{cover('s17-cq',check('s17','What volume of 6.00 M stock makes 300.0 mL of 0.500 M solution?',
  ['25.0 mL','275 mL','3600 mL'],False,
  'A. 0.500 M × 300.0 mL ÷ 6.00 M = 25.0 mL, made up to 300.0 mL.','A',
  ['Right. 0.500 M × 300.0 mL ÷ 6.00 M = 25.0 mL, made up to 300.0 mL.','That is about the water to add. The question asks for the stock.','That turns the ratio upside down. V₁ must be smaller than V₂.']),'check','pcover pchk')}''',
 'The reading\'s §8.6.4, "Dilution: the moles stay the same" (a neutral title here; plan call 5): "Dilution is adding solvent to make a solution less concentrated. Labs keep a concentrated stock solution. They dilute a measured portion of it as needed. Adding water adds no solute and removes none. The moles of solute are the same before and after." "Moles are molarity times liters. So M₁V₁ before equals M₂V₂ after." '
 '"V₂ is the volume of the whole diluted solution. It is not the water added. A pipette delivers V₁ of the stock into a volumetric flask. Then the flask is filled to the mark. V₂ is the flask\'s volume. V₁ and V₂ only need the same unit. So milliliters can stay milliliters here." A pipette is always filled with a pipette filler, never by mouth. '
 'I do is the page\'s we13 (Watch): 2.00 M × 25.00 mL ÷ 500.0 mL = 0.100 M KCl; its check: "The volume grew 20 times, so the molarity fell 20 times: 2.00 ÷ 20 = 0.100." About 475 mL of water went in ("about": volumes do not simply add). The bank\'s u86-r8, said: four times the volume, the moles stay the same, the molarity falls to a quarter. '
 'The sketch is a model: 8 generic solute particles, and real solutions hold far more. The anticipation guide\'s ag3 (agree) and Predict now question 3 (C) are answered here. ' + mis(4) + ' ' + mis(5) + ' The check is u86-s7; the bank\'s fourth option, said: 0.0250 mL (0.0250 L is 25.0 mL).',
 [dict(show=['s17-sim','s17-row','s17-p0'],stage='s17-sim:same/still',focus='s17-sim',note='A sketch: 8 particles of solute in 100 mL of solution. The dashed squares are empty: 100 mL each.'),
  dict(show='s17-p1',note='Prediction: add water up to 400 mL. What happens to the 8 particles? Hands up: fewer, the same, more. Listen for "some are removed" (misconception 5).'),
  dict(show='s17-p2',stage='s17-sim:same',note='Still 8 particles, now in 400 mL: each 100 mL holds 2. The particles spread out; none leave and none are added.'),
  dict(hide=['s17-sim','s17-row'],show=['s17-cv','s17-rule'],note='Students copy the rule card: dilution adds solvent, but no solute. The moles stay the same. Moles are M × L, so M₁V₁ before equals M₂V₂ after. Read it aloud.'),
  dict(hide='s17-cv',show=['s17-sim','s17-row','s17-p3'],stage='s17-sim:pipette',focus='s17-sim',note='A pipette, filled with its filler and never by mouth, delivers 25.00 mL of 2.00 M KCl into an empty 500.0 mL volumetric flask.'),
  dict(show='s17-p4',note='Prediction: fill the flask to the mark. What is the new molarity? Students write a number. Collect two; do not judge.'),
  dict(show='s17-p5',stage='s17-sim:fill',note='M₂ = M₁V₁ ÷ V₂ = 2.00 M × 25.00 mL ÷ 500.0 mL = 0.100 M. mL can stay mL: both volumes use the same unit.'),
  dict(hide=['s17-sim','s17-row'],show=['s17-cv2','s17-c1'],note='V₂ is the whole solution, 500.0 mL. It is not the water added: about 475 mL went in. Predict now question 3: C (misconception 4).'),
  dict(hide='s17-cv2',show=['s17-cv3','s17-c2'],note='The check: the volume grew 20 times, 25.00 mL to 500.0 mL, so the molarity fell 20 times, 2.00 ÷ 20 = 0.100 M.'),
  dict(hide='s17-cv3',show=['s17-cq','s17-check'],note='Hands up for A, B or C. The check stands alone.'),
  dict(show='s17-ans',hide='s17-q',cls={'s17-a':'right','s17-check':'done'},note='The question steps back for the answer line. ' + ans_note('A','V₁ = M₂V₂ ÷ M₁ = 0.500 M × 300.0 mL ÷ 6.00 M = 25.0 mL of stock, made up to 300.0 mL.',[('B','275 mL','that is about the water to add; the question asks for the stock.'),('C','3600 mL','that turns the ratio upside down; V₁ must be smaller than V₂.')]))]))
# ---------- 18 down to a fluoride standard (wide; the chain of flasks over b12; the cards; the check alone; the acid prediction on a card)
HON = ('<b>Honors, notes only, never assessed: "Parts per million and mg/L".</b> ppm by mass = mass of solute ÷ mass of solution × 10⁶ (OpenStax). A liter of dilute water is about 1 kg, which is 10⁶ mg, so 1 mg/L is about 1 ppm: '
       'fluoride\'s 4.0 mg/L (40 CFR 141.62) is about 4 ppm. This holds only for dilute solutions (about 1 M NaCl, 1.036 g/mL, differs by a few percent). 4.00 mg/L of fluoride is 0.00400 g/L ÷ 18.998 g/mol = 2.11 × 10⁻⁴ M. ')
S.append(slide('s18','t-concept wide','Down to a fluoride standard','Dilution','Reading §8.6.4',f'''    {sim('s18-sim','serial','A volumetric flask of stock, 1,000 milligrams per liter of fluoride, deepest tint. Then a pipette with its filler carries 10.0 milliliters into a second 100 milliliter flask: 100 milligrams per liter. Then three arrows of 1.00, 2.00 and 4.00 milliliters to three more flasks: 1.00, 2.00 and 4.00 milligrams per liter. Then each flask is labelled with its factor. Then a pipette with its filler over a flask of water: a concentrated acid, added slowly into the water.')}
{band('s18-row','b12',caps('s18',[('A stock: 1,000 mg/L of fluoride, made from sodium fluoride.','the stock'),('10.0 mL of stock, made up to 100 mL: 100 mg/L. The factor is 10.','step 1'),
  ('Then 1.00, 2.00 or 4.00 mL of that, each made up to 100.0 mL.','step 2'),('How many times more dilute than the stock is the 1.00 mg/L standard?','predict'),('10 times, then 100 times: 1,000 times in all.','the factors'),
  ('Add the acid slowly to the water.','acid into water')]),'s18-sim',(0, 1))}
{cover('s18-cv',card('s18-c1','A tiny mass','A few mg/L would need a tiny mass of solid. That is hard to weigh.','a tiny mass'),'card')}
{cover('s18-cv2',rulecard('s18-rule',['In a serial dilution, every step divides again. The factors multiply.']),'rule')}
{cover('s18-cq',check('s18','A stock is diluted by a factor of 10, then 5. How many times more dilute than the stock is it?',
  ['15 times','50 times','5 times'],False,
  'B. The factors multiply: 10 × 5 = 50.','B',
  ['The factors multiply, they do not add.','Right. The factors multiply: 10 × 5 = 50.','That is the second step only. Each step divides again.']),'check','pcover pchk')}
{cover('s18-cv3',bigcard('s18-pa','Diluting a concentrated acid: acid into water, or water into acid? Does the order matter?','predict','prompt','Predict'),'predict')}
{cover('s18-cv4',rulecard('s18-rule2',['Always add acid to water. Never add water to acid.','Water poured into a concentrated acid may boil violently and splash.']),'rule')}''',
 'The reading\'s §8.6.4, "A serial dilution down to a standard": "A fluoride standard of a few milligrams per liter would need a tiny mass of solid. That is hard to weigh. So labs make a concentrated stock. Then they dilute it in steps. This is a serial dilution." The U.S. EPA\'s Method 9214 measures fluoride in water samples, drinking water and groundwater among them. Its step 5.8 makes the 1,000 mg/L stock from dried sodium fluoride (dried first: said, not on the slide); step 5.9 dilutes 10.0 mL of it to 100 mL, 100 mg/L. '
 'M₁V₁ = M₂V₂ works in mg/L as in mol/L, as long as both sides use the same unit. The course\'s standards, 1.00, 2.00 and 4.00 mg/L, reach up to 4 mg/L, the federal standard (slide 3). A sample is measured between standards; one above the highest is diluted by a known factor first, then the result is multiplied back. The mass of NaF for the stock is a mission (Make the standard): not given. '
 + HON +
 'The reading\'s "Acid into water": "The University of Illinois Division of Research Safety says to always add acid to water, never water to acid. Adding water to a concentrated acid may make the solution boil violently and splash." Its words: "Always dilute by adding acid to water and not water to acid." The acid is unnamed and has no numbers (acids are Unit 9). In this course a concentrated acid is diluted only on paper and in the dilution-bench simulation; nothing in the laboratory is tasted. '
 'The anticipation guide\'s ag5 is answered here. The check is u86-s8; the bank\'s fourth option, said: 2 times divides the factors.',
 [dict(show=['s18-sim','s18-row','s18-p0'],stage='s18-sim:stock',focus='s18-sim',note='A stock: 1,000 mg/L of fluoride, made from sodium fluoride (EPA Method 9214, step 5.8). The tint is a code: fluoride solutions are colorless.'),
  dict(hide=['s18-sim','s18-row'],show=['s18-cv','s18-c1'],note='Why not weigh the solid for each standard? A few mg/L would need a tiny mass of solid, hard to weigh. So labs dilute in steps.'),
  dict(hide='s18-cv',show=['s18-sim','s18-row','s18-p1'],stage='s18-sim:step1',focus='s18-sim',note='Step 1 (step 5.9): a pipette with its filler takes 10.0 mL of stock; made up to 100 mL, it is 100 mg/L. 1,000 mg/L × 10.0 ÷ 100 = 100 mg/L. Its dilution factor is 10.'),
  dict(show='s18-p2',stage='s18-sim:step2',note='Step 2: 1.00, 2.00 or 4.00 mL of the 100 mg/L solution, each made up to 100.0 mL: 1.00, 2.00 and 4.00 mg/L, the course\'s standards.'),
  dict(show='s18-p3',note='Prediction: how many times more dilute than the stock is the 1.00 mg/L standard? Students write a number. Collect two; listen for "110" (the factors added).'),
  dict(hide=['s18-sim','s18-row'],show=['s18-cv2','s18-rule'],note='Students copy the rule card: in a serial dilution, every step divides again. The factors multiply.'),
  dict(hide='s18-cv2',show=['s18-sim','s18-row','s18-p4'],stage='s18-sim:times',focus='s18-sim',note='10 times, then 100 times: 1,000 times in all for the 1.00 mg/L standard. The 2.00 and 4.00 mg/L standards: 10 × 50 = 500 and 10 × 25 = 250 times.'),
  dict(hide=['s18-sim','s18-row'],show=['s18-cq','s18-check'],note='Hands up for A, B or C. The check stands alone.'),
  dict(show='s18-ans',hide='s18-q',cls={'s18-b':'right','s18-check':'done'},note='The question steps back for the answer line. ' + ans_note('B','the factors multiply: 10 × 5 = 50 times.',[('A','15 times','the factors multiply, they do not add.'),('C','5 times','that is the second step only; each step divides again.')])),
  dict(hide='s18-cq',show=['s18-cv3','s18-pa'],note='Prediction (the anticipation guide\'s ag5): diluting a concentrated acid, acid into water or water into acid? Does the order matter? Hands up for each; do not judge.'),
  dict(hide='s18-cv3',show=['s18-cv4','s18-rule2'],note='Students copy the rule card: always add acid to water, never water to acid (University of Illinois Division of Research Safety). Water poured into a concentrated acid may boil violently and splash.'),
  dict(hide='s18-cv4',show=['s18-sim','s18-row','s18-p5'],stage='s18-sim:acid',focus='s18-sim',note='Add the acid slowly to the water already in the flask; then fill to the mark. M₁V₁ = M₂V₂ gives the volume of acid to measure. In this course, a concentrated acid is diluted only on paper.')]))
# ---------- 19 dilutions: I do, we do, you do (t-example: the picture left, an accumulating column right; on the you do the picture steps
# back and the table takes the whole width)
STEPS3 = ['Write M₁, V₁, M₂ and V₂. Mark the one you need.','Solve M₁V₁ = M₂V₂ for it.','Check: V₂ is larger than V₁, and M₂ smaller than M₁.']
YD = [('1. 50.0 mL of 0.600 M KCl is diluted to 200.0 mL. What is the new molarity?',
       f'{GAP} M × {GAP} mL ÷ {GAP} mL = {GAP} M', eqline('0.600 M × 50.0 mL ÷ 200.0 mL = 0.150 M')),
      ('2. 3.00 mL of 100 mg/L fluoride is made up to 100.0 mL. What concentration?',
       f'{GAP} mg/L × {GAP} mL ÷ {GAP} mL = {GAP} mg/L', eqline('100 mg/L × 3.00 mL ÷ 100.0 mL = 3.00 mg/L')),
      ('3. What volume of 0.500 M stock makes 250.0 mL of 0.0200 M solution?',
       f'{GAP} M × {GAP} mL ÷ {GAP} M = {GAP} mL', eqline('0.0200 M × 250.0 mL ÷ 0.500 M = 10.0 mL'))]
ydr = '\n'.join(f'        <tr><td><span class="yq">{q}</span><span class="yfa"><span class="yf" id="s19-f{k+1}">{f}</span><span class="slot ya" data-b="s19-a{k+1}" data-label="answer {k+1}">{a}</span></span></td></tr>' for k, (q, f, a) in enumerate(YD))
S.append(slide('s19','t-example w58','Dilutions: I do, we do, you do','Practice','Reading §8.6.4',f'''    <div class="leftcol"><div class="stack">
      {sim('s19-sim','serial','A bottle of stock, 1.50 M KNO3, beside an empty 250.0 milliliter volumetric flask with a goal tag, 0.300 M KNO3, and a pipette with its filler: question mark milliliters. Then a bottle of 1.00 M stock, an arrow of 10.00 milliliters to a 100.0 milliliter flask, and an arrow of 10.00 milliliters from it to a 250.0 milliliter flask, each with question mark M.')}
    </div></div>
    <div class="col acc" id="s19-col">
      <div class="card stepscard" id="s19-steps" data-label="steps"><p class="tag">Steps</p><ol class="steps">
''' + '\n'.join(f'        <li><span class="k">{k+1}.</span><span>{b}</span></li>' for k, b in enumerate(STEPS3)) + f'''</ol></div>
      <div class="card ido" id="s19-i" data-label="I do"><p class="tag">I do</p><ol class="isteps">
        <li id="s19-i1" data-label="I do: question">What volume of 1.50 M KNO₃ stock makes 250.0 mL of 0.300 M KNO₃?</li>
        <li id="s19-i2" data-label="I do: answer">{eqline('V₁ = 0.300 M × 250.0 mL ÷ 1.50 M = 50.0 mL')}</li></ol></div>
      <div class="card ido" id="s19-w" data-label="we do"><p class="tag">We do</p><ol class="isteps">
        <li id="s19-w1" data-label="we do: question">10.00 mL of 1.00 M stock is made up to 100.0 mL. Then 10.00 mL of that is made up to 250.0 mL. What is the final molarity?</li>
        <li id="s19-w2" data-label="we do: answer">Step 1: 0.100 M. Step 2: {eqline('0.100 M × 10.00 mL ÷ 250.0 mL = 0.00400 M')}</li></ol></div>
      <div class="ydw" id="s19-yd" data-label="you do">
        <div class="qrow" id="s19-yq"><div class="card" data-zoom="none"><p>Show each step with its units.</p></div><div class="timer"></div></div>
        <table class="tbl compact yd ydstack" id="s19-ydt" data-label="you do table"><tbody>
{ydr}
        </tbody></table>
      </div>
    </div>''',
 'The steps card is the deck\'s own, from the reading\'s §8.6.4: write the four quantities, solve M₁V₁ = M₂V₂ for the one you need, check that a dilution makes V₂ larger and M₂ smaller. '
 'I do: the page\'s we14, V₁ = 0.300 M × 250.0 mL ÷ 1.50 M = 50.0 mL of stock, made up to 250.0 mL. "Less stock than final volume, as a dilution must be." Its hint: "Should V₁ be smaller or larger than V₂?" '
 'We do: the page\'s we15, 10.00 mL of 1.00 M to 100.0 mL is 0.100 M; then 0.100 M × 10.00 mL ÷ 250.0 mL = 0.00400 M. '
 'You do: row 1 is the bank\'s u86-r9 (0.150 M; its wrong number 0.200 M divides by the water added, 150 mL). Row 2 is u86-r10 (3.00 mg/L; its wrong number 3.09 mg/L divides by 97.0 mL, the water added). Row 3 is computed: 0.0200 M × 250.0 mL ÷ 0.500 M = 10.0 mL. '
 'For fast finishers: the bank\'s u86-r12, which holds the most moles? 500.0 mL of 0.300 M, 0.150 mol (250.0 mL of 0.400 M holds 0.100 mol; 1.000 L of 0.120 M, 0.120 mol; 100.0 mL of 1.25 M, 0.125 mol).',
 [dict(show='s19-steps',stage='s19-sim:ex/ido',focus='s19-steps',note='The three steps: write M₁, V₁, M₂ and V₂ and mark the one you need; solve M₁V₁ = M₂V₂ for it; check that V₂ is larger than V₁ and M₂ smaller than M₁.'),
  dict(show=['s19-i','s19-i1'],stage='s19-sim:ex/ido',focus='s19-sim',note='I do. Think aloud: M₁ = 1.50 M, V₁ is the one we need, M₂ = 0.300 M, V₂ = 250.0 mL. The flask carries its goal tag.'),
  dict(show='s19-i2',stage='s19-sim:ex/ido',note='V₁ = M₂V₂ ÷ M₁ = 0.300 M × 250.0 mL ÷ 1.50 M = 50.0 mL of stock, made up to 250.0 mL. Check: less stock than the final volume.'),
  dict(show=['s19-w','s19-w1'],stage='s19-sim:ex/wedo',note='We do: two steps. Students say each step before the press: step 1, then step 2 from step 1\'s molarity.'),
  dict(show='s19-w2',note='Step 1: 1.00 M × 10.00 mL ÷ 100.0 mL = 0.100 M. Step 2: 0.100 M × 10.00 mL ÷ 250.0 mL = 0.00400 M. Check: each step makes M smaller.'),
  dict(hide=['s19-sim','s19-steps','s19-i','s19-w'],show=['s19-yd','s19-yq','s19-ydt','s19-f1','s19-f2','s19-f3'],cls={'s19':'yd'},focus='s19-ydt',note='You do: three tasks in the notebook, one per row. Each row has a frame. Read the three rows aloud.'),
  dict(timer=240,label='timer 4 min',note='Four minutes of silent work. Circulate and read the units. Hints: should V₁ be smaller or larger than V₂? V₂ is the final volume, not the water added.'),
  dict(show='s19-a1',hide='s19-f1',note='0.600 M × 50.0 mL ÷ 200.0 mL = 0.150 M (u86-r9). Listen for 0.200 M: it divides by 150 mL, the water added.'),
  dict(show='s19-a2',hide='s19-f2',note='100 mg/L × 3.00 mL ÷ 100.0 mL = 3.00 mg/L (u86-r10). Listen for 3.09 mg/L: it divides by 97.0 mL.'),
  dict(show='s19-a3',hide='s19-f3',note='0.0200 M × 250.0 mL ÷ 0.500 M = 10.0 mL of stock, made up to 250.0 mL.')]))
# ---------- 20 checkpoint routine
steps = [('Think · 30 s','alone, no talking'),('Talk · 60 s','tell your partner, then listen'),('Write · 90 s','use the sentence frames'),('Self-check','tick each criterion; give each number its unit'),('Compare','read the sample and fix one line')]
sr = '\n'.join(f'        <li id="s20-s{k+1}"><b class="lbl">{a}</b><span>{b}</span></li>' for k,(a,b) in enumerate(steps))
S.append(slide('s20','t-routine','Checkpoint routine','Checkpoint','Objectives 8.6.1 to 8.6.4',f'''    <div class="card prompt"><p>Each checkpoint uses five steps.</p></div>
    {rail('s20')}
    <ol class="steprows">
{sr}
    </ol>''',
 'Routine for slides 21 to 23: think 30 s, talk 60 s, write 90 s, self-check, compare, as Lesson 8.3. The self-check adds: "Did you give each number its unit?"',
 [dict(note='Explain that the routine repeats for each question.')]+
 [dict(cls=dict([(f's20-r{j+1}','done') for j in range(k)]+[(f's20-s{j+1}','') for j in range(k)]+[(f's20-r{k+1}','now'),(f's20-s{k+1}','now')]),label=['think','talk','write','self-check','compare'][k],note=n) for k,n in enumerate(['Think: silent, no pencils.','Talk: partner A first, then partner B.','Write: the sentence frames and word bank stay on screen.','Self-check: tick each criterion you met. Did you give each number its unit?','Compare: read the sample answer and fix one line.'])]))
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
          dict(show=f'{p}-check',cls={f'{p}-r3':'done',f'{p}-r4':'now'},note='Students tick each criterion they met and fix one line. Did they give each number its unit?'),
          dict(show=f'{p}-sample',hide=f'{p}-pr',cls={f'{p}-r4':'done',f'{p}-r5':'now'},note='The question steps back for the sample (the 35-word budget). ' + notes[1])]
    return slide(sid,'t-routine',title,'Checkpoint',ref,body,'Routine: think 30 s, talk 60 s, write 90 s, self-check, compare. The question stays on screen until the sample.',fr)
S.append(checkpoint('s21','Checkpoint 1','Objective 8.6.2',
  'You have 3.79 g of KNO₃ and a 250.0 mL volumetric flask. How do you make 0.150 M KNO₃?',
  'Read the question. In what order do the steps go?',
  [f'Dissolve the solid in about {GAP} of the water.',f'Add water to just below the {GAP}. Add the last of it drop by drop.',f'Then stopper the flask and {GAP}.',f'The mark measures the volume of the {GAP}.'],
  ['half','mark','top','turn it over to mix','solution','water'],
  ['dissolving in about half the water?','water to just below the mark, then drop by drop?','stoppering and mixing?','the mark measuring the solution?'],
  'Dissolve the solid in about half of the water. Add water to just below the mark. Add the last of it drop by drop. Then stopper the flask and turn it over to mix. The mark measures the volume of the solution.',
  ['Read the prompt aloud. Ask: what did the flask show on slide 11? (3.79 g is slide 9\'s mass.)','Compare with the sample. The reading: "The order matters. The solid dissolves first. The flask is filled to the mark afterward. So the mark measures the volume of the solution." (slides 11 and 12). Potassium nitrate is an oxidizer: goggles.'],
  '"add 250 mL of water" (' + mis(1) + ')'))
S.append(checkpoint('s22','Checkpoint 2','Objective 8.6.3',
  'A student says 0.20 M Al(NO₃)₃ has 2.4 M of nitrate. What went wrong?',
  'Read the question. What does nitrate, NO₃⁻, do in water?',
  [f'Nitrate, NO₃⁻, stays {GAP}.',f'Each Al(NO₃)₃ gives {GAP} Al³⁺ and {GAP} NO₃⁻.',f'So [NO₃⁻] = {GAP} × 0.20 M = {GAP} M.'],
  ['whole','apart','1','3','12','0.60','2.4'],
  ['nitrate staying whole?','one Al³⁺ and three NO₃⁻?','0.60 M of nitrate?'],
  'Nitrate, NO₃⁻, stays whole. Each Al(NO₃)₃ gives 1 Al³⁺ and 3 NO₃⁻. So [NO₃⁻] = 3 × 0.20 M = 0.60 M.',
  ['Read the prompt aloud. Ask: what did sulfate do on slide 15?','Compare with the sample. The bank\'s u86-r6: [NO₃⁻] = 3 × 0.20 M = 0.60 M; 2.4 M splits nitrate into atoms, 12 × 0.20 M (slides 15 and 16).'],
  'nitrate split into atoms (12 × 0.20 = 2.4 M), the compound\'s molarity kept (0.20 M), all ions counted (0.80 M)'))
S.append(checkpoint('s23','Checkpoint 3','Objective 8.6.4',
  'A written plan says to pour water into a concentrated acid. What should the plan say? Why?',
  'Read the question. Which goes into which?',
  [f'Always add {GAP} to {GAP}.',f'Water poured into a concentrated acid may {GAP}.',f'M₁V₁ = M₂V₂ gives the volume of {GAP} to measure.'],
  ['acid','water','boil violently and splash','cool down','salt'],
  ['acid into water?','the reason, boiling and splashing?','the volume of acid from M₁V₁ = M₂V₂?'],
  'Always add acid to water, never water to acid. Water poured into a concentrated acid may boil violently and splash. M₁V₁ = M₂V₂ gives the volume of acid to measure.',
  ['Read the prompt aloud. Ask: what did the rule card on slide 18 say?','Compare with the sample. The bank\'s u86-r11; the University of Illinois Division of Research Safety: "Always dilute by adding acid to water and not water to acid." In this course, on paper only; nothing is tasted (slide 18).'],
  '"the order does not matter" (the anticipation guide\'s ag5)'))
# ---------- 24 predictions and exit ticket
def pa(p, n, q, letter, right, reason, lab, extra=''):
    qp = f'<p class="q">{q}</p>' if q else ''
    return f'''      <div class="card check done" id="{p}" data-label="{lab}" data-mode="none"><p class="tag">Question {n}</p>{qp}<ol class="opts" data-lay="row"><li class="opt right"><b>{letter}</b><span>{right}</span></li></ol>{extra}<p class="reason">{reason}</p></div>'''
SELF = ['both questions answered','two numbers with units','liters of solution','the moles stay the same']
BANK24 = ['fill to the mark','0.400','100','solution','water','moles','volume']
S.append(slide('s24','t-routine t-exit','Predictions and exit ticket','Exit ticket','Objectives 8.6.1 to 8.6.4',f'''    <div class="stack">
      <div class="phaseA" id="s24-A" data-label="answers">
        <div class="stack">
{pa('s24-p1',1,Q1,'B',QO1[1],'1.000 mol of NaCl in 1.000 kg of water makes 1021 mL: 0.979 M.','answer 1')}
{pa('s24-p2',2,Q2,'A',QO2[0],'Two Na⁺ for each Na₂SO₄: [Na⁺] = 0.50 M.','answer 2')}
{pa('s24-p3',3,Q3,'C',QO3[2],'V₂ is the final volume of the whole solution.','answer 3')}
        </div>
        <p class="handsup">Hands up if you predicted this.</p>
      </div>
      <div class="phaseB" id="s24-B" data-label="exit ticket">
        <div class="card prompt reg dq"><p>{DQ1}<br>{DQ2}</p></div>
        <ol class="rail"><li id="s24-r1">Claim</li><li id="s24-r2">Evidence</li><li id="s24-r3">Reasoning</li><li id="s24-r4">Self-check</li><li id="s24-r5">Sample</li></ol>
        <div class="rt-main">
          <div class="acc">
            <div class="card phase" id="s24-fr" data-label="claim"><p class="tag">Write</p><ol class="frames">
              <li id="s24-f1">To make it, weigh the solute, dissolve it, then {GAP}.</li>
              <li id="s24-f2">To dilute it, pipette some stock into a flask, then {GAP}.</li>
              <li id="s24-f3" data-label="evidence">7.46 g of KCl made up to 250.0 mL is {GAP} M.</li>
              <li id="s24-f4">10.0 mL of 1,000 mg/L made up to 100 mL is {GAP} mg/L.</li>
              <li id="s24-f5" data-label="reasoning">Molarity counts liters of {GAP}.</li>
              <li id="s24-f6">A dilution keeps the {GAP}, so M₁V₁ = M₂V₂.</li>
            </ol>
            <p class="bank" id="s24-bank"><b>Word bank:</b> ''' + ' '.join(f'<span class="term">{b}</span>' for b in BANK24) + f'''</p></div>
            <div class="card" id="s24-check" data-label="self-check"><p class="tag">Self-check: did you write</p><p class="chips">{''.join(f'<span class="chip"><span class="line">{c}</span></span>' for c in SELF)}</p></div>
            <div class="card reg" id="s24-sample" data-label="sample, claim"><p class="tag">Sample: claim</p><p>To make it, weigh the solute, dissolve it, then fill to the mark. To dilute it, pipette some stock into a flask, then fill to the mark.</p></div>
            <div class="card reg" id="s24-sample2" data-label="sample, evidence"><p class="tag">Sample: evidence</p><p>7.46 g of KCl made up to 250.0 mL is 0.400 M. 10.0 mL of 1,000 mg/L made up to 100 mL is 100 mg/L.</p></div>
            <div class="card reg" id="s24-sample3" data-label="sample, reasoning"><p class="tag">Sample: reasoning</p><p>Molarity counts liters of solution. A dilution keeps the moles, so M₁V₁ = M₂V₂.</p></div>
          </div>
          <div class="timer"></div>
        </div>
      </div>
    </div>''',
 'Predictions from slide 4 come back first; students check their letters. The reasons are the anticipation guide\'s own feedback, cut: ag1 "1.000 mol of NaCl in 1.000 kg of water makes about 1.02 L of solution, so about 0.98 M"; ag2 "[Na⁺] = 0.50 M"; ag4 "V₂ is the final volume of the whole diluted solution". 1.000 kg of water is about 1 L. '
 'Then the exit ticket on the driving question, whose two questions stay on screen throughout: claim, evidence, reasoning, from the reading\'s Summarize starters, cut to the deck\'s frames. The evidence is slides 8 and 18; the reasoning, slides 12 and 17. Collect the exit tickets.',
 [dict(show=['s24-A','s24-p1'],note='Question 1 again: 1.00 mol of salt in 1.00 L of water, a 1.00 M solution? Answer 1: B, a little less: 1.000 mol of NaCl in 1.000 kg of water makes 1021 mL, 0.979 M (slide 12). 1.000 kg of water is about 1 L. Hands up if you predicted it.'),
  dict(hide='s24-p1',show='s24-p2',note='Question 2 again: 0.25 M Na₂SO₄, the molarity of its sodium ions? Answer 2: A, 0.50 M: two Na⁺ for each Na₂SO₄ (slide 15).'),
  dict(hide='s24-p2',show='s24-p3',note='Question 3 again: which volume is V₂? Answer 3: C, the final volume of the whole solution (slide 17).'),
  dict(hide='s24-A',show=['s24-B','s24-fr','s24-f1','s24-f2'],cls={'s24-r1':'now'},note='Exit ticket on the driving question. Claim first, one line for each question: how to make it, how to dilute it.'),
  dict(show=['s24-f3','s24-f4'],cls={'s24-r1':'done','s24-r2':'now'},note='Evidence: two numbers with units, the KCl flask of slide 8 and the fluoride step of slide 18.'),
  dict(show=['s24-f5','s24-f6'],cls={'s24-r2':'done','s24-r3':'now'},timer=180,label='write 3 min',note='Reasoning: molarity counts liters of solution (slide 12), and a dilution keeps the moles (slide 17). Three minutes of writing.'),
  dict(show='s24-check',cls={'s24-r3':'done','s24-r4':'now'},note='Self-check with the four chips: both questions answered; two numbers with units; liters of solution; the moles stay the same.'),
  dict(show='s24-sample',cls={'s24-r4':'done','s24-r5':'now'},note='Compare the claim with the sample.'),
  dict(hide=['s24-fr','s24-check','s24-sample'],show='s24-sample2',note='Compare the evidence with the sample; this card replaces the claim.'),
  dict(hide='s24-sample2',show='s24-sample3',note='Compare the reasoning with the sample. Collect the tickets.')]))
# ---------- 25 rate your learning
T = [('8.6.1','find a molarity, and the mass to weigh, a hydrate included.','slides 6 to 10'),('8.6.2','make a solution in a volumetric flask, and explain the kilogram of water.','slides 11, 12'),
     ('8.6.3','find the molarity of each ion.','slides 15, 16'),('8.6.4','use M₁V₁ = M₂V₂, plan a serial dilution, and add acid to water.','slides 17, 18')]
rt = '\n'.join(f'        <li id="s25-t{k+1}"><span><b class="mono lbl">{a}</b> {b}</span><span class="rev small">Review: {c}</span></li>' for k,(a,b,c) in enumerate(T))
S.append(slide('s25','t-routine','Rate your learning','Reflect','All objectives',f'''    <div class="scale lbl"><span>1 finger: not yet</span><span>2 fingers: almost</span><span>3 fingers: I can teach it</span></div>
    <p class="tag">I can</p>
    <ol class="rate">
{rt}
    </ol>''',
 'Fingers 1 to 3 for each target. Students below 3 revisit the review slides named on the right, then the missions.',
 [dict(note='Explain the scale: 1 not yet, 2 almost, 3 I can teach it.')]+
 [dict(cls=dict([(f's25-t{j+1}','') for j in range(k)]+[(f's25-t{k+1}','now')]),label=f'target {k+1}',note=f'Fingers for target 8.6.{k+1}. Note who shows 1 and point to the review slides.') for k in range(4)]))
# ---------- 26 next
S.append(slide('s26','t-summary tnext','Next','Next','Missions 8.6',f'''    <div class="mrow m3">
      <div class="mission card">{use('ic-m1','Icon: a volumetric flask filled to the mark, beside a weighing tray of grains','',vb='0 0 160 120')}<b>Make the standard</b><span>6 cases</span></div>
      <div class="mission card">{use('ic-m2','Icon: a volumetric flask of deep tint with solute particles','',vb='0 0 160 120')}<b>Molarity</b><span>4 cases</span></div>
      <div class="mission card">{use('ic-m3','Icon: a pipette with its filler over a volumetric flask of pale tint','',vb='0 0 160 120')}<b>Dilutions</b><span>4 cases</span></div>
    </div>
    <div class="card"><p class="big">This is the last lesson of Unit 8.</p><p class="big">Next: the case file, Scale at the desalination plant.</p><p class="big">Then Unit 9: Acids and Bases.</p></div>''',
 'Missions for Lesson 8.6: Make the standard (6 cases), Molarity (4 cases), Dilutions (4 cases). The page\'s Next: "Missions for Lesson 8.6: Make the standard, Molarity, and Dilutions. This is the last lesson of Unit 8." '
 'The unit\'s case file, "Scale at the desalination plant": its Files 1, 3 and 6 use molarity and dilution on the El Paso plant\'s brine (File 6 dilutes a brine sample, 10.00 mL to 250.0 mL). Then Unit 9, Acids and Bases (C.12).',
 [dict(note='Point to the three missions. This is the last lesson of Unit 8. Next: the case file, Scale at the desalination plant; then Unit 9, Acids and Bases.')]))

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
assert abs(P1 - 44.25) < 1e-9 and abs(P2 - 46.5) < 1e-9, (P1, P2)
PLAN = [0.5, 2.25, 3.25, 2, 3, 4.5, 4, 4, 3.5, 4, 5.75, 4, 3.5, 2.5, 4.75, 4, 5, 5.25, 7, 1, 3.25, 3.25, 3.25, 5.5, 1.25, 0.5]
assert all(abs(BUD[f's{i+1:02d}'] - m) < 1e-9 for i, m in enumerate(PLAN)), [(k, v) for k, v in BUD.items()]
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
