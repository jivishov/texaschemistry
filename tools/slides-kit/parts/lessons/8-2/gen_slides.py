# Generates slides.html: the 26 slides of Lesson 8.2, Electrolytes and nonelectrolytes (workshop/plan/8-2.md revision 2, section 5).
# Run by build.py 8 2. Helpers copied and adapted from parts/lessons/8-1/gen_slides.py (8.1's pattern; lessons never import each other).
# Each animation is placed only in the rooms the scratch bench gives its stage (gen_scratch.py ROOMS): the hook; the launch with its band;
# a wide concept slide's picture over its band b<C><M> (C caption-row lines, M model-caption lines); slide 13's summary column; slide
# 19's column. A card, a rule card or a check covers the picture area (pcover; a check pchk), one at a time.
import json, os, re, html as H
OUT = os.path.join(os.path.dirname(__file__), 'slides.html')
def js(v): return json.dumps(v, ensure_ascii=False)
# minutes per frame (RULES 9): 0.25 a reveal, 1 a check, 1 a rule card, the rest where the class talks; each slide sums to the plan's
# minutes; budget.json holds the sums (period 1 46.5, period 2 46.5)
TIMES = {
 's01':[0.5], 's02':[0.25,0.5,0.75,0.5,0.5], 's03':[0.25,0.75,0.5,0.5,1.5], 's04':[0.5,0.75,0.75], 's05':[0.4,0.4,0.45,0.45,0.45,0.45,0.4],
 's06':[0.5,0.5,1,0.5,1,0.5], 's07':[0.25,0.5,0.25,0.5,0.25,1,0.5,1,0.5], 's08':[0.5,0.5,0.25,0.25,1,1,0.5],
 's09':[0.25,0.25,0.5,0.5,1,0.25,0.5,0.5,1,0.25], 's10':[0.25,0.25,0.25,0.5,0.25,0.5,0.25,1,0.5,1,0.25],
 's11':[0.25,0.25,1,0.25,0.25,0.25,0.25,1,1,0.5], 's12':[0.25,0.25,1,0.5,0.25,1,0.5], 's13':[0.3,0.3,0.4,0.3,0.4,1.8],
 's14':[0.25,1.5,0.25,0.25,0.25], 's15':[0.25,0.5,0.25,1,0.5,1,0.5], 's16':[0.25,0.5,0.25,0.25,0.75,0.25,0.25,1,0.5,1,0.25],
 's17':[0.25,0.5,0.25,0.25,0.25,0.25,0.25,0.25,0.25,1,1,0.5], 's18':[0.5,0.25,0.5,0.25,0.5,0.25,1,1.5,0.5],
 's19':[0.25,0.25,0.25,0.25,0.25,0.25,4.0,0.25,0.25,0.25],
 's20':[0.5,0.1,0.1,0.1,0.1,0.1], 's21':[0.1,0.5,1,1.5,0.075,0.075], 's22':[0.1,0.5,1,1.5,0.075,0.075], 's23':[0.1,0.5,1,1.5,0.075,0.075],
 's24':[0.5,0.25,0.25,0.5,0.25,3,0.25,0.25,0.25], 's25':[0.3,0.3,0.3,0.3,0.3], 's26':[0.5]}
NOTES_ALL = {}
def frames(sid, fr):
    assert len(TIMES[sid]) == len(fr), (sid, len(TIMES[sid]), len(fr))
    for f, t in zip(fr, TIMES[sid]): f['t'] = t
    # the runtime's cue names the next frame by its first shown block's data-label: containers (hosts, bands, covers, the side column)
    # go after the block the frame is about
    for f in fr:
        if isinstance(f.get('show'), list):
            f['show'] = sorted(f['show'], key=lambda i: bool(re.search(r'-(sim\d?|row\d?[a-z]?|side|cv\d?|cq|tl|col)$', i)))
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
# a quantity never breaks across lines on screen: a number and its unit (or its count noun) joined with a non-breaking space (6.x), an
# operator kept with the number after it, a one-letter word kept with the word after it (handoff 8.1, layout lesson 7); then the charges
# as <sup> and the formulas' numbers as <sub> (the readings print Na⁺, Ca²⁺, SO₄²⁻, CaCl₂)
SUPD, SUBD = '⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻', '₀₁₂₃₄₅₆₇₈₉'
UNITS = r'µS/cm|mS/cm|S/cm|mol|M|°C|min|s|ions?|atoms|times|molecules|in'
def nb_text(t):
    t = re.sub(rf'([\d{SUPD}]\.?) ({UNITS})(?![\w/²³])', r'\1&nbsp;\2', t)
    t = re.sub(r'(\S) ([÷×−+=→]) ([\d(A-Z])', r'\1&nbsp;\2&nbsp;\3', t)
    t = re.sub(r'(?<![\w&;.])([aAI]) (?=[\w(])', r'\1&nbsp;', t)
    t = re.sub(r'\babout (\d)', r'about&nbsp;\1', t)
    for k in TAILS: t = t.replace(k, k.replace(' ', '&nbsp;'))
    return t
# fix round 01a (R1): where the pretty wrap still leaves one word alone on a block's last line (at 100% or in a zoomed part),
# its last words are joined
TAILS = ['weak one\'s.', 'weak electrolyte?', 'does it give?', 'NaCl give?', 'Three ions.', 'barely conduct.', 'predicted this.']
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
# an equation breaks only right after its arrow, as a working only after its "=": each side a no-wrap span (at full size it stands on
# one line; on a narrow zoom the products go to the next line instead of running past the card; checked by eye on the zoom sheets)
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
# the model captions (B6): labels in the band (34 px, --muted, .lbl: outside the prose budget), filled by the animation itself from its
# own numbers (sims-82 captions(): p.simcap[data-cap][data-k]); a zoom unit of its own
def mcaps(host, ks, i):
    return ''.join(f'<p class="simcap lbl" id="{i}-m{k}" data-cap="{host}" data-k="{k}" data-label="model caption" data-zoom="caption"></p>' for k in ks)
def band(bid, cls, caps=(), host=None, ks=(0,), group=False):
    # a band under a wide slide's picture, as the bench built it (gen_scratch.py band()): the frame's caption rows (44 px), then the
    # model caption lines (34 px); two model caption lines zoom as one unit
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
def bigcard(i, text, lab, cls='prompt', tag=None, extra=''):
    t = f'<p class="tag">{tag}</p>' if tag else ''
    return f'<div class="card {cls}" id="{i}" data-label="{lab}">{t}<p class="big">{text}</p>{extra}</div>'
def rulecard(i, lines, tag='Rule', cls='', ids=None):
    # ids: per line None (shown with the card) or (id, label) of a line revealed on a later frame
    ps = ''.join(f'<p class="big"{(" id=" + js(ids[k][0]) + " data-label=" + js(ids[k][1])) if ids and ids[k] else ""}>{t}</p>' for k, t in enumerate(lines))
    return f'<div class="card rule reg{(" " + cls) if cls else ""}" id="{i}" data-label="rule"><p class="tag">{tag}</p>' + ps + '</div>'
GAP = '<span class="gap"></span>'
def chips(xs): return '<p class="chips">' + ''.join(f'<span class="chip"><span>{c}</span></span>' for c in xs) + '</p>'
def bank(xs): return '<p class="bank"><b>Word bank:</b> ' + ' '.join(f'<span>{b}</span>' for b in xs) + '</p>'
# the blueprint's misconceptions and their corrections (lesson sheet, l82; the blueprint's words), for the notes
MIS = {1: ('"Water itself conducts electricity well."', 'Pure water is calculated to read about 0.055 µS/cm, and distilled water open to the air reads about 1. Tap water and river water conduct because of the ions dissolved in them.'),
       2: ('"Electrons flow through the solution, as in a wire."', 'In a solution the charge is carried by ions: cations drift toward the negative electrode and anions toward the positive one.'),
       3: ('"Every substance that dissolves forms ions."', 'Sugar and ethanol dissolve as whole molecules; their solutions read almost the same as the water they are made with.'),
       4: ('"A strong electrolyte is a concentrated solution."', '"Strong" means completely, or almost completely, ions in water; "concentrated" means much of it per liter. 5% acetic acid (about 0.83 M) conducts 1.2 mS/cm, while salt water ten times as dilute (about 0.086 M) conducts 8.2 mS/cm (20 °C).'),
       5: ('"CaCl₂ gives two particles in water, like NaCl."', 'CaCl₂ → Ca²⁺ + 2Cl⁻ gives three ions per formula unit, and its solutions conduct more than NaCl solutions of the same concentration.')}
def mis(n): return f'Misconception {n} (the blueprint): {MIS[n][0]} Its correction: {MIS[n][1]}'
SAFE = '"Students use a battery-powered, low-voltage conductivity meter. A light-bulb tester that plugs into a wall outlet is for a teacher demonstration only. Even dilute acids irritate the eyes and skin: wear goggles and gloves. The teacher prepares every acid solution, and only the teacher tests hydrochloric acid. Nothing in the lab is tasted."'
# the word and mission icons (lesson sprite, new); colors as the legend: atoms in their element's color with an --ink outline, an ion
# ringed in its charge's color (--cat, --an), a neutral molecule with no ring, the solvent's pale fill
def at(x, y, r, k, ring=None, sw=3):
    return f'<circle cx="{x}" cy="{y}" r="{r}" class="f-{k} k-{ring or "ink"}" stroke-width="{5 if ring else sw}"/>'
def plus(x, y, s=7): return f'<path d="M{x-s} {y}h{2*s}M{x} {y-s}v{2*s}" class="k-ink" stroke-width="4" stroke-linecap="round"/>'
def minus(x, y, s=7): return f'<path d="M{x-s} {y}h{2*s}" class="k-ink" stroke-width="4" stroke-linecap="round"/>'
def hexa(x, y, r):
    pts = ' '.join(f'{x + r * __import__("math").cos(a * 1.0472 + .5236):.1f},{y + r * __import__("math").sin(a * 1.0472 + .5236):.1f}' for a in range(6))
    return f'<polygon points="{pts}" class="f-solu k-ink" stroke-width="3"/>'
BEAK = lambda x, y, w, h, cls: f'<path d="M{x} {y+h*0.28:.0f}h{w}v{h*0.62:.0f}q0 {h*0.1:.0f} -8 {h*0.1:.0f}h-{w-16}q-8 0 -8 -{h*0.1:.0f}Z" class="{cls}"/><path d="M{x} {y}v{h*0.9:.0f}q0 {h*0.1:.0f} 8 {h*0.1:.0f}h{w-16}q8 0 8 -{h*0.1:.0f}v-{h*0.9:.0f}" fill="none" class="k-ink" stroke-width="4"/>'
METER = lambda x, y, w, h: f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="10" class="f-card2 k-ink" stroke-width="4"/><rect x="{x+12}" y="{y+10}" width="{w-24}" height="{h-20}" rx="4" class="f-card k-ink" stroke-width="3"/>'
SPRITE = '''<svg class="sprite" aria-hidden="true" style="position:absolute;width:0;height:0;overflow:hidden"><defs>
<symbol id="ic-next" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M48 30v40l32-20Z" class="f-acc"/></symbol>
<symbol id="ic-back" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M72 30v40L40 50Z" class="f-acc"/></symbol>
<symbol id="ic-blank" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><rect x="34" y="30" width="52" height="34" rx="4" class="f-ink"/><path d="M52 74h16" class="k-ink" stroke-width="5" stroke-linecap="round"/></symbol>
<symbol id="ic-start" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M30 34v-8h10M90 34v-8H80M30 66v8h10M90 66v8H80" fill="none" class="k-acc" stroke-width="5" stroke-linecap="round"/><path d="M52 38v24l20-12Z" class="f-acc"/></symbol>
<symbol id="ic-diss" viewBox="0 0 160 120">''' + at(42, 64, 17, 'na', 'cat') + plus(42, 64) + at(114, 64, 28, 'cl', 'an') + minus(114, 64) + '<path d="M62 24h-34m8-8-8 8 8 8M96 24h34m-8-8 8 8-8 8" fill="none" class="k-ink" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></symbol>' + '''
<symbol id="ic-cond" viewBox="0 0 160 120">''' + METER(30, 6, 100, 44) + '<path d="M80 50v46" class="k-ink" stroke-width="6"/>' + BEAK(46, 60, 68, 56, 'f-solv') + '''</symbol>
<symbol id="ic-elec" viewBox="0 0 160 120">''' + BEAK(36, 10, 88, 100, 'f-solv') + at(60, 60, 9, 'na', 'cat') + at(102, 56, 13, 'cl', 'an') + at(68, 90, 13, 'cl', 'an') + at(104, 90, 9, 'na', 'cat') + '''</symbol>
<symbol id="ic-ion" viewBox="0 0 160 120">''' + at(80, 60, 40, 'na', 'cat') + plus(80, 60, 14) + '''</symbol>
<symbol id="ic-ioniz" viewBox="0 0 160 120"><path d="M24 60h22" class="k-ink" stroke-width="6"/>''' + at(22, 60, 11, 'h') + at(48, 60, 17, 'cl') + '<path d="M72 60h20m-8-8 8 8-8 8" fill="none" class="k-ink" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' + at(110, 40, 11, 'h', 'cat') + at(134, 80, 17, 'cl', 'an') + '''</symbol>
<symbol id="ic-nonel" viewBox="0 0 160 120">''' + BEAK(36, 10, 88, 100, 'f-solv') + hexa(62, 64, 13) + hexa(100, 60, 13) + hexa(82, 92, 13) + '''</symbol>
<symbol id="ic-strong" viewBox="0 0 160 120">''' + BEAK(36, 10, 88, 100, 'f-solv') + at(56, 56, 8, 'na', 'cat') + at(80, 56, 11, 'cl', 'an') + at(106, 58, 8, 'na', 'cat') + at(58, 86, 11, 'cl', 'an') + at(84, 88, 8, 'na', 'cat') + at(108, 88, 11, 'cl', 'an') + '''</symbol>
<symbol id="ic-weak" viewBox="0 0 160 120">''' + BEAK(36, 10, 88, 100, 'f-solv') + ''.join(f'<ellipse cx="{x}" cy="{y}" rx="13" ry="9" class="f-card2 k-ink" stroke-width="3"/>' for x, y in [(60, 56), (100, 54), (62, 90), (100, 92)]) + at(80, 72, 7, 'h', 'cat') + '''</symbol>
<symbol id="ic-m1" viewBox="0 0 160 120">''' + METER(14, 10, 132, 60) + '<path d="M44 40h72" class="k-ink" stroke-width="8" stroke-linecap="round"/><path d="M80 70v40" class="k-ink" stroke-width="6"/><path d="M72 110h16" class="k-ink" stroke-width="6" stroke-linecap="round"/></symbol>' + '''
<symbol id="ic-m2" viewBox="0 0 160 120">''' + at(26, 34, 15, 'cl', 'an') + at(54, 34, 11, 'ca', 'cat') + at(82, 34, 15, 'cl', 'an') + '<path d="M54 58v14m-7-7 7 7 7-7" fill="none" class="k-ink" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' + at(22, 96, 15, 'cl', 'an') + at(70, 96, 11, 'ca', 'cat') + at(118, 96, 15, 'cl', 'an') + '''</symbol>
<symbol id="ic-m3" viewBox="0 0 160 120">''' + BEAK(4, 30, 46, 80, 'f-solv') + BEAK(57, 30, 46, 80, 'f-solv') + BEAK(110, 30, 46, 80, 'f-solv') + at(20, 80, 6, 'na', 'cat') + at(34, 92, 7, 'cl', 'an') + at(26, 100, 6, 'na', 'cat') + f'<ellipse cx="80" cy="82" rx="9" ry="6" class="f-card2 k-ink" stroke-width="3"/>' + at(76, 98, 5, 'h', 'cat') + hexa(133, 88, 9) + '''</symbol>
</defs></svg>'''

S = []
DQ = 'Three clear waters give readings that differ by more than 10,000 times. What in the water carries the current? Why do the readings differ so much?'
# ---------- 1 cover
S.append(slide('s01','t-cover','Electrolytes and nonelectrolytes','Lesson 8.2','Reading §8.2',f'''    <div class="card dq reg"><p class="tag">Driving question</p><p>{DQ}</p></div>
    <div class="r800">
      <div class="key">{use('ic-next','Next button')}<b>Next</b><span>next step</span></div>
      <div class="key">{use('ic-back','Back button')}<b>Back</b><span>one step back</span></div>
      <div class="key">{use('ic-blank','Blank button')}<b>Blank</b><span>zoom part by part<br>twice fast: blank</span></div>
      <div class="key">{use('ic-start','Start button')}<b>Start</b><span>full screen</span></div>
    </div>''',
 '<b>Driving question.</b> The page\'s two sentences, the second split in two (RULES 7). The blueprint\'s long form gives the scene: a conductivity probe dipped in distilled water reads about 1 µS/cm; in the San Antonio River at Goliad, where a U.S. Geological Survey station logs the water every 15 minutes, it typically reads about 1,160 µS/cm; in seawater about 53,000. The three waters are clear and look the same. Slide 3 shows the scene; slide 13 answers it in one picture; the exit ticket (slide 24) argues it. '
 '<b>Order.</b> 8.1 water around ions; 8.2 counts those ions and asks which solutions conduct; 8.3 how much dissolves; 8.4 how fast it dissolves; 8.5 which solids form; 8.6 concentration. '
 '<b>Periods.</b> Two periods. Period 1 (slides 1 to 13): the meter and its units, electrolytes and nonelectrolytes, natural waters, ions carry the current, solid salt and pure water, dissociation equations (objectives 8.2.1, 8.2.2 and the first half of 8.2.3). '
 'Period 2 (slides 14 to 26): moles of ions, strong and weak, comparing readings, strong or concentrated, I do, we do, you do, the checkpoints and the exit ticket. Period 1 ends at slide 13; period 2 starts at slide 14 with the warm-up. '
 '<b>What comes first.</b> This deck assumes Unit 4 (ions, the bulb tester, polyatomic ions), Unit 6 (state symbols, balancing), Units 6 and 7 (mole ratios) and Lesson 8.1 (water around ions). '
 '<b>Models.</b> Every particle picture is a model or a sketch, and its caption says what it leaves out. Atom colors show the element, not the charge: a ring and a sign show an ion\'s charge. The electrodes carry a "+" or "−" mark on a card, never a round badge, so they never look like ions. '
 '<b>Safety for the whole deck</b> (the reading\'s box, word for word): ' + SAFE + ' The deck shows drawings only. '
 '<b>Honors.</b> The page\'s Honors box ("Conductivity against concentration") is in slide 18\'s notes only: never on screen, never assessed. '
 '<b>Boundaries.</b> No acid or base strength, pH or acid names (Unit 9): acetic acid and hydrogen chloride appear only as substances that form many or few ions. Nothing on what happens at the electrodes. Mass percent appears only as the label of a CRC row, each with its molarity, "about 0.83 M". '
 '<b>Sources.</b> OpenStax Chemistry 2e 11.2 and 14.3; Hem, USGS WSP 2254; EPA Volunteer Stream Monitoring 5.9 and EPA Method 120.1; California Water Board; USGS station 08188500 and OFR 72-37; TEOS-10; CRC Handbook, both tables; Miller, Bradford and Peters, USGS WSP 2311; Wu, Koch and Pratt; Janz, NSRDS-NBS 15. '
 '<b>Clicker.</b> Logitech R800: Next = PageDown, Back = PageUp (while zoomed: exit the zoom), Start/stop = F5 then Escape, Blank = period. Blank zooms one part of the slide per press, animation first; '
 'the press after the last part exits; two fast presses on an unzoomed slide blank the screen. Mouse: click an option to mark it right or wrong; click the slide number or the section label for the slide list. '
 'Laptop: N notes, O overview, T theme, Ctrl+P run-sheet.',
 [dict(note='Two periods. Read the driving question aloud; students copy it. Show the four clicker buttons once, so a zoom or a blank screen is on purpose.')]))
# ---------- 2 hook: a warning tag by a sink (an everyday warning; no chemistry; plan call 4)
HL = [('A hair dryer is plugged in beside a sink.', None), ('Its tag says: keep away from water.<br>Water and electricity can be a dangerous mix.', 'the tag'),
      ('Is water itself a good conductor of electricity?', 'predict'), ('Tap water and pure water look the same.', 'two glasses')]
S.append(slide('s02','t-hook','Keep it away from water','Hook','Reading §8.2 (an everyday warning)',f'''    {sim('s02-sim','hook','A bathroom sink with water in it, a hair dryer on the counter beside it, its cord to a wall outlet, and a tag on the cord that says keep away from water; then the sink fades back and two glasses of clear water stand in front, tap water and pure water, each with a question mark.')}
    <div class="stack card band">
''' + '\n'.join(f'      <p class="line" id="s02-l{k}"{(" data-label=" + js(l)) if l else ""}>{t}</p>' for k, (t, l) in enumerate(HL)) + '''
      <div class="anl" id="s02-an" data-label="the question"><p class="tag">The question</p><p class="anlt">Is it the water that carries the current, or something in it?</p></div>
    </div>''',
 'No chemistry yet: an everyday warning at a kid\'s level (plan call 4), with no number. The tag is real advice: a plugged-in hair dryer that falls into water is dangerous, so never touch a plugged-in appliance near water. '
 'The hook plants the question the deck answers on slide 10: pure water is calculated to read only 0.055 µS/cm, while tap water reads about 50 to 800 µS/cm. Do not answer it here. '
 'Collect hands for "a good conductor"; most students will say yes. Listen for "water conducts" (' + mis(1) + ')',
 [dict(show='s02-l0',stage='s02-sim:sign',focus='s02-sim',note='A hair dryer plugged in beside a sink with water in it. Ask: who has seen a tag like this on a cord?'),
  dict(hide='s02-l0',show='s02-l1',note='The tag says keep away from water. Water and electricity can be a dangerous mix. Never touch a plugged-in appliance near water.'),
  dict(hide='s02-l1',show='s02-l2',note='Prediction: is water itself a good conductor of electricity? Hands up for yes, then no. Count; do not judge. Listen for "water conducts" (misconception 1).'),
  dict(hide='s02-l2',show='s02-l3',stage='s02-sim:glasses',note='Two glasses: tap water and pure water. They look the same. No reading yet: the question marks stay.'),
  dict(hide='s02-l3',show='s02-an',note='The question for the lesson: is it the water that carries the current, or something in it? Students write it. Slide 10 answers it.')]))
# ---------- 3 launch: three clear waters
LL = [('Distilled water, river water from Goliad, and seawater.<br>All three are clear.', None), ('A meter dips into each. Which will read highest? Which lowest?', 'predict'),
      ('All three readings are at 25 °C.<br>They differ by more than 10,000 times.', 'the readings')]
S.append(slide('s03','t-launch','Three clear waters','Launch','Reading §8.2 opener',f'''    {sim('s03-sim','meter','Three beakers of the same clear liquid, labeled distilled water, river at Goliad and seawater, each with a probe in it and a meter above it whose display shows a question mark; then the displays show 1.1, 1,160 and 53,100 microsiemens per centimeter.')}
    <div class="card band fband" id="s03-band"><div class="stack">
''' + '\n'.join(f'      <p class="line" id="s03-l{k}"{(" data-label=" + js(l)) if l else ""}>{t}</p>' for k, (t, l) in enumerate(LL)) + f'''
    </div></div>
    <div class="card dq reg" id="s03-dq" data-label="driving question"><p>{DQ}</p></div>
    <div class="qrow" id="s03-st" data-label="write 60 s"><div><ol class="frames"><li>I think the readings differ because {GAP}.</li></ol>{bank(["ions","salt","water","dissolved"])}</div><div class="timer"></div></div>''',
 'The page\'s opener: "Dip a conductivity probe in distilled water left open to the air. It reads about 1 µS/cm. In the San Antonio River at Goliad, the median reading is about 1,160 µS/cm. A U.S. Geological Survey station there checks the water every 15 minutes. This course worked out the median from its record. In seawater it reads about 53,100 µS/cm, a computed value. All three readings are at 25 °C. All three waters are clear." '
 'The station logs every 15 minutes; the median was computed for this course from its record (May 2018 to December 2026). Seawater is computed for salinity 35 with TEOS-10, not measured. 53,100 ÷ 1.1 is about 48,000: "more than 10,000 times". '
 'Do not resolve what carries the current. Listen for "the salt itself flows" and "electrons"; slides 9 and 10 answer them (' + mis(2) + ')',
 [dict(show='s03-l0',stage='s03-sim:three/still',focus='s03-sim',note='Distilled water, river water from the San Antonio River at Goliad, and seawater. All three are clear and look the same.'),
  dict(hide='s03-l0',show='s03-l1',note='Prediction: a meter dips into each. Which will read highest? Which lowest? Students point to a beaker for each. Collect two answers; do not judge.'),
  dict(hide='s03-l1',show='s03-l2',stage='s03-sim:three',note='The readings: distilled water 1.1 µS/cm, the river 1,160, seawater 53,100, all at 25 °C. 53,100 ÷ 1.1 is about 48,000: more than 10,000 times. Read "µS/cm" as "microsiemens per centimeter".'),
  dict(hide=['s03-sim','s03-band'],show='s03-dq',note='Read the driving question. Students copy it at the top of the notebook page.'),
  dict(show='s03-st',timer=60,note='Sixty seconds with the starter. Collect two answers; do not correct. Listen for "the salt flows" and "electrons". Slides 9 and 10 answer it; the exit ticket (slide 24) argues it.')]))
# ---------- 4 predict now (the page's anticipation guide ag1, ag4 and ag5, agree or disagree in one row; plan call 6)
def pq(p, n, q, opts, lab):
    o = ''.join(f'<li class="opt"><b>{l}</b><span>{t}</span></li>' for l, t in zip('ABC', opts))
    return f'      <div class="card check" id="{p}" data-label="{lab}" data-mode="pick"><p class="tag">Question {n}</p><p class="q">{q}</p><ol class="opts" data-lay="row">{o}</ol></div>'
Q1 = 'Pure water is a good conductor of electricity.'
Q2 = 'One formula unit of CaCl₂ gives three ions in water.'
Q3 = 'A strong electrolyte\'s solution always conducts better than a weak one\'s.'
QO = ['Agree', 'Disagree']
S.append(slide('s04','t-routine pn','Predict now','Predict','Reading §8.2 Before you read',f'''    <div class="scale lbl"><span>A = 1 finger: agree</span><span>B = 2 fingers: disagree</span></div>
    <div class="pnq">
      <div class="stack top">
{pq('s04-q1',1,Q1,QO,'question 1')}
{pq('s04-q2',2,Q2,QO,'question 2')}
{pq('s04-q3',3,Q3,QO,'question 3')}
      </div>
    </div>''',
 'No answers on this slide. Students keep their letters; slide 24 returns all three answers. The statements are the page\'s anticipation guide ag1, ag4 and ag5, in its agree-or-disagree form (plan call 6); ag5\'s 17 words are cut to 11. '
 'ag2 ("Every substance that dissolves in water forms ions.") is slide 7; ag3 ("In salt water, electrons flow through the water from one electrode to the other.") is slide 9.',
 [dict(show='s04-q1',note='Hands up: one finger agree, two disagree. Count and write the counts on the board. Do not react. A mouse click on an option only highlights it; there is no grading on this slide. Listen for "agree" (misconception 1).'),
  dict(hide='s04-q1',show='s04-q2',note='Count hands. Listen for "two ions, like NaCl" (misconception 5).'),
  dict(hide='s04-q2',show='s04-q3',note='Count hands. Listen for "agree" (misconception 4). Keep the three counts for slide 24.')]))
# ---------- 5 targets and words
W = [('ic-diss','dissociation','disociación','an ionic compound\'s ions separate as it dissolves'),
     ('ic-cond','electrical conductivity','conductividad eléctrica','how well a material carries an electric current'),
     ('ic-elec','electrolyte','electrolito','a substance that forms ions in water'),
     ('ic-ion','ion','ion','an atom or group of atoms with a charge'),
     ('ic-ioniz','ionization','ionización','forming ions from a molecule that had none'),
     ('ic-nonel','nonelectrolyte','no electrolito','a substance that dissolves as whole molecules, with no ions'),
     ('ic-strong','strong electrolyte','electrolito fuerte','completely, or almost completely, ions in water'),
     ('ic-weak','weak electrolyte','electrolito débil','only a small fraction of it forms ions in water')]
WIC = {'ic-diss':'a positive ion and a negative ion moving apart','ic-cond':'a meter with its probe in a beaker','ic-elec':'a beaker with positive and negative ions','ic-ion':'one ion with a plus sign',
       'ic-ioniz':'a molecule, an arrow, then two ions','ic-nonel':'a beaker with whole sugar molecules','ic-strong':'a beaker full of ions','ic-weak':'a beaker of whole molecules with one ion'}
wcs = [f'        <div class="wcard" id="s05-w{k+1}">{use(i,"Icon: "+WIC[i],vb="0 0 160 120")}<p class="t">{t}</p><p class="es">{es}</p><p class="m">{m}</p></div>' for k,(i,t,es,m) in enumerate(W)]
IC1 = [('8.2.1','classify a substance as an electrolyte or a nonelectrolyte.'),('8.2.2','explain why moving ions carry a current.'),('8.2.3','write a dissociation equation and count the ions.')]
IC2 = [('8.2.3','count the moles of ions a compound gives.'),('8.2.4','tell strong electrolytes from weak ones.'),('8.2.4','tell a strong electrolyte from a concentrated solution.')]
ican = lambda i, tag, lab, L: f'''      <div class="card" id="{i}" data-label="{lab}"><p class="tag">{tag}</p><ul class="ican">
''' + '\n'.join(f'        <li><b>{a}</b><span>{b}</span></li>' for a, b in L) + '</ul></div>'
LEG = ('<span><i class="i-cat">+</i>positive ion</span><span><i class="i-an">−</i>negative ion</span><span><i class="i-dp">δ+</i>partly positive</span><span><i class="i-dm">δ−</i>partly negative</span>'
       '<span class="lsw f8-solv">solvent</span><span class="lsw f8-solu">solute</span><span><i class="i-m">g</i>mass</span><span><i class="i-mol">mol</i>moles</span>'
       '<span><svg class="sw" viewBox="0 0 92 46" aria-hidden="true"><path d="M4 23h84" class="k-muted" stroke-width="5" stroke-dasharray="12 9"/></svg>attraction</span>')
S.append(slide('s05','t-words','Targets and words','Targets','Reading §8.2 Vocabulary',f'''    <div class="stack">
{ican('s05-ican','I can: period 1','targets, period 1',IC1)}
{ican('s05-ican2','I can: period 2','targets, period 2',IC2)}
''' + '\n'.join(f'''      <div class="words w2" id="s05-w{'abcd'[q]}" data-label="words {2*q+1} and {2*q+2}">
{chr(10).join(wcs[2*q:2*q+2])}
      </div>''' for q in range(4)) + f'''
    </div>
    <div class="legend" id="s05-leg" data-label="color code">{LEG}</div>''',
 'The Unit 8 color code, from Lesson 8.1, unchanged: a positive ion red-orange with "+", a negative ion blue with "−"; a partial charge always shows the letter δ; the solvent and the solute pale fills, always with the word; mass brown; attractions a dashed line. New in 8.2: moles of ions in the accent color with the unit mol (as Units 5 and 6). '
 'Atom colors show the element, not the charge: O red, H white, C gray, Na violet, Cl green, and two new ones, Ca gold and S yellow. Ca and S never stand in one picture. A polyatomic ion is drawn as its atoms inside one ring, with one label. '
 'The eight words are the glossary\'s, each meaning cut to 14 words or fewer, with the Spanish cognates. "Electrolytes" on a sports-drink label means the dissolved ions themselves, as in medicine (the glossary\'s side note). Others said where they come up: cation (catión), anion (anión), electrode (electrodo), concentrated (concentrado), dilute (diluido).',
 [dict(show='s05-ican',note='Read the three targets of period 1. Students copy 8.2.1 to 8.2.3. They rate themselves on slide 25.'),
  dict(hide='s05-ican',show='s05-ican2',note='Read the targets of period 2, 8.2.3 again and 8.2.4.'),
  dict(hide='s05-ican2',show='s05-wa',note='Choral reading: English term, then the Spanish cognate. Dissociation: an ionic compound\'s ions separate as it dissolves. Electrical conductivity: how well a material carries an electric current.'),
  dict(hide='s05-wa',show='s05-wb',note='Electrolyte: a substance that forms ions in water. Ion: an atom or group of atoms with a charge (Unit 4).'),
  dict(hide='s05-wb',show='s05-wc',note='Ionization: forming ions from a molecule that had none. Nonelectrolyte: a substance that dissolves as whole molecules, with no ions.'),
  dict(hide='s05-wc',show='s05-wd',note='Strong electrolyte: completely, or almost completely, ions in water. Weak electrolyte: only a small fraction of it forms ions in water. On a sports-drink label, "electrolytes" means the dissolved ions themselves.'),
  dict(show='s05-leg',note='Color code: an ion shows a full charge, + or −, with a ring. Moles of ions are a chip with the unit mol. Atom colors show the element, not the charge.')]))
# ---------- 6 from a bulb to a meter (wide; the tester and the meter over b10; the rule card; the worked example; the check alone)
S.append(slide('s06','t-concept wide','From a bulb to a meter','The meter','Reading §8.2.1',f'''    {sim('s06-sim','meter','Unit 4\'s tester: a battery, a lit bulb and two wires into a beaker of potassium chloride solution, with the words bright, dim or dark; then the tester gone, a meter with its probe in a beaker of 0.0100 molar potassium chloride, the check standard, reading 1,413 microsiemens per centimeter at 25 degrees Celsius.')}
{band('s06-row','b10',caps('s06',[('In Unit 4, a bulb tester sorted samples: bright, dim or dark.','the bulb tester'),('A conductivity meter puts a number on how well it conducts.','the meter')]))}
{cover('s06-cv',rulecard('s06-rule',['Readings are in µS/cm, or in mS/cm when high.<br>1 mS/cm = 1,000 µS/cm.','Warmer water conducts more. So meters report the reading at 25 °C.']),'rule')}
{cover('s06-cv2',card('s06-c1','Worked example','To change mS/cm to µS/cm, multiply by 1,000.</p><p>' + eqline('10.7 mS/cm = 10,700 µS/cm'),'mS/cm to µS/cm'),'card')}
{cover('s06-cq',check('s06','A 0.010 M calcium chloride solution reads 2.31 mS/cm at 25 °C. What is that reading in µS/cm?',['231 µS/cm','2,310 µS/cm','2.31 µS/cm'],False,'B. ' + eqline('2.31 × 1,000 = 2,310') + '. The smaller unit gives the larger number.','B',
  ['1 mS/cm is 1,000 µS/cm, so multiply by 1,000, not by 100.','Right. 2.31 × 1,000 = 2,310. The smaller unit gives the larger number.','That changes only the unit, not the number. Multiply by 1,000.']),'check','pcover pchk')}''',
 'The page\'s §8.2.1, "From a bulb to a meter": "In Unit 4, a model tester with a battery and a bulb sorted samples. Dissolved and molten potassium chloride lit the bulb. Solid potassium chloride and sugar water did not. A bulb gives only a rough answer: bright, dim or dark. A conductivity meter gives a number. Its probe has two electrodes a fixed distance apart. The meter shows how easily a small current passes through the liquid between them." '
 '"The reading is in microsiemens per centimeter, µS/cm. High readings are in millisiemens per centimeter. 1 mS/cm = 1,000 µS/cm. Warmer water conducts more. So meters report the value corrected to 25 °C." Read "µS/cm" as "microsiemens per centimeter" and "mS/cm" as "millisiemens". '
 'A meter is checked against a standard: 0.0100 M potassium chloride reads 1,413 µS/cm at 25 °C (EPA Method 120.1). <b>Safety:</b> students use the battery-powered, low-voltage meter; a bulb tester that plugs into a wall outlet is a teacher demonstration only. '
 'The worked example is the page\'s we1: 10.7 mS/cm × 1,000 = 10,700 µS/cm, about 10,000 times distilled water. The check is u82-r1; the bank\'s fourth option, said: "0.00231 µS/cm" divides by 1,000, and the same reading is a larger number in the smaller unit.',
 [dict(show=['s06-sim','s06-row','s06-p0'],stage='s06-sim:bulb',focus='s06-sim',note='Unit 4\'s tester: a battery, a bulb and two wires into potassium chloride solution. The bulb lit. A bulb gives only a rough answer: bright, dim or dark.'),
  dict(show='s06-p1',stage='s06-sim:probe',note='A conductivity meter gives a number. Its probe has two electrodes a fixed distance apart. Here it reads the check standard: 0.0100 M KCl, 1,413 µS/cm at 25 °C.'),
  dict(hide=['s06-sim','s06-row'],show=['s06-cv','s06-rule'],note='Students copy the rule card. µS/cm is "microsiemens per centimeter"; mS/cm is "millisiemens". Warmer water conducts more, so meters correct the reading to 25 °C.'),
  dict(hide='s06-cv',show=['s06-cv2','s06-c1'],note='The page\'s we1: 10.7 mS/cm × 1,000 = 10,700 µS/cm. The number grew when the unit got smaller, as it must. That is about 10,000 times distilled water.'),
  dict(hide='s06-cv2',show=['s06-cq','s06-check'],note='Hands up for A, B or C. The check stands alone.'),
  dict(show='s06-ans',hide='s06-q',cls={'s06-b':'right','s06-check':'done'},note='The question steps back for the answer line. ' + ans_note('B','2,310 µS/cm. 2.31 × 1,000 = 2,310: the smaller unit gives the larger number.',[('A','231 µS/cm','1 mS/cm is 1,000 µS/cm, so multiply by 1,000, not by 100.'),('C','2.31 µS/cm','that changes only the unit, not the number.')]))]))
# ---------- 7 electrolytes and nonelectrolytes (wide; the meter over b10; the rule card; the card; the check alone)
S.append(slide('s07','t-concept wide','Electrolytes and nonelectrolytes','Electrolytes','Reading §8.2.1',f'''    {sim('s07-sim','meter','A meter with its probe in a beaker of distilled water, open to the air, reading 1.1 microsiemens per centimeter; then the same beaker as sugar water, pure sucrose, reading about 1; then a beaker of 0.100 molar sodium chloride reading 10.7 millisiemens per centimeter.')}
{band('s07-row','b10',caps('s07',[('Distilled water, open to the air, reads about 1 µS/cm.','distilled water'),('Stir in pure sugar until it dissolves. Will the reading rise?','predict'),('The sugar dissolved. The reading barely changed.','sugar water'),
  ('Now 0.100 M salt water. Will it read near 1 µS/cm, or far higher?','predict'),('0.100 M sodium chloride reads 10.7 mS/cm, or 10,700 µS/cm.','salt water')]))}
{cover('s07-cv',rulecard('s07-rule',['An electrolyte forms ions in water. Its solution conducts far better than the water it was made with.','A nonelectrolyte dissolves as whole molecules. It forms no ions.']),'rule')}
{cover('s07-cv2',card('s07-c1','Dissolving','Sugar dissolves well, but forms no ions.</p><p>Dissolving is not the same as forming ions.','dissolving'),'card')}
{cover('s07-cq',check('s07','Which substance is a nonelectrolyte?',['Sodium sulfate','Hydrogen chloride','Ethanol'],False,'C. Ethanol dissolves as whole molecules and forms no ions.','C',
  ['Sodium sulfate is ionic. In water it forms Na⁺ and SO₄²⁻ ions.','Hydrogen chloride forms ions in water, so it is an electrolyte. Period 2 shows how.','Right. Ethanol dissolves as whole molecules and forms no ions.']),'check','pcover pchk')}''',
 'The page\'s §8.2.1, "Electrolytes and nonelectrolytes": "An electrolyte forms ions in water. So its solution conducts better than the water it was made with. At ordinary concentrations, it conducts far better. Sodium chloride is one. At 0.100 M it reads 10.7 mS/cm at 25 °C. A nonelectrolyte dissolves as whole molecules. It forms no ions. Sugar and ethanol are nonelectrolytes." '
 '"A nonelectrolyte\'s solution does not read zero. It reads about the same as the water it was made with. That water already holds a few ions. The EPA says sugar and alcohol "do not conduct electrical current very well" in water." Table sugar has traces of minerals, so lab-grade sucrose is used. '
 'This slide answers the anticipation guide\'s ag2 (disagree). ' + mis(3) + ' The check is u82-s1; the bank\'s fourth option, said: acetic acid is a weak electrolyte, not a nonelectrolyte (period 2). The bank\'s u82-r3 is the sugar case, said: the sugar dissolved as molecules and added almost no ions.',
 [dict(show=['s07-sim','s07-row','s07-p0'],stage='s07-sim:dist',focus='s07-sim',note='Distilled water open to the air reads about 1 µS/cm: 1.1 in the CRC\'s table. It already holds a few ions.'),
  dict(show='s07-p1',note='Prediction: stir in pure sugar until it dissolves. Will the reading rise? Hands up for yes, then no. Listen for "it dissolved, so it conducts" (misconception 3).'),
  dict(show='s07-p2',stage='s07-sim:sugar',note='The sugar dissolved; the reading barely changed: about 1 µS/cm. The prediction\'s answer.'),
  dict(show='s07-p3',note='Prediction: now 0.100 M salt water. Will it read near 1 µS/cm, or far higher? Students write a guess with a unit.'),
  dict(show='s07-p4',stage='s07-sim:salt',note='0.100 M sodium chloride reads 10.7 mS/cm, or 10,700 µS/cm: about 10,000 times distilled water. The prediction\'s answer.'),
  dict(hide=['s07-sim','s07-row'],show=['s07-cv','s07-rule'],note='Students copy the rule card. A nonelectrolyte\'s solution does not read zero: about the same as its water.'),
  dict(hide='s07-cv',show=['s07-cv2','s07-c1'],note='Sugar dissolves well, but forms no ions. Dissolving is not the same as forming ions. This answers ag2: disagree.'),
  dict(hide='s07-cv2',show=['s07-cq','s07-check'],note='Hands up for A, B or C. The check stands alone.'),
  dict(show='s07-ans',hide='s07-q',cls={'s07-c':'right','s07-check':'done'},note='The question steps back for the answer line. ' + ans_note('C','ethanol. It dissolves as whole molecules and forms no ions.',[('A','sodium sulfate','sodium sulfate is ionic; in water it forms Na⁺ and SO₄²⁻ ions.'),('B','hydrogen chloride','it forms ions in water, so it is an electrolyte; period 2 shows how (ionization).')]))]))
# ---------- 8 from pure water to seawater (wide; the log chart over b21; the rule card; the check alone)
S.append(slide('s08','t-concept wide','From pure water to seawater','Natural waters','Reading §8.2.1',f'''    {sim('s08-sim','scale','A chart of readings in microsiemens per centimeter at 25 degrees Celsius, on an axis from 0.01 to 100,000 with a gridline at each power of ten: pure water, calculated, 0.055; distilled water 1.1; then tap water as a bar from 50 to 800 and the river at Goliad 1,160 on a bar from 701 to 1,420; then 0.100 molar sodium chloride 10,700 and seawater, computed, 53,100.')}
{band('s08-row','b21',caps('s08',[('Pure water is calculated to read 0.055 µS/cm. Distilled water reads about 1.','pure and distilled'),('Tap water is clear too. Will it read near distilled water, or far above it?','predict'),
  ('Tap water reads about 50 to 800 µS/cm. The river at Goliad: about 1,160.','tap water and the river'),('0.100 M salt water reads 10,700 µS/cm. Seawater: about 53,100.','salt water and seawater')]),'s08-sim')}
{cover('s08-cv',rulecard('s08-rule',['Compare readings in one unit and at one temperature.','Clear water can hold many dissolved ions. The meter detects them. The eye cannot.']),'rule')}
{cover('s08-cq',check('s08','At 25 °C, river water at Goliad reads 1,160 µS/cm and seawater about 53,100. Both look clear. Why?',['Seawater holds far more dissolved ions per liter.','Seawater\'s water molecules conduct better.','The river holds only dissolved molecules.'],True,'A. More ions per liter carry more current. The eye cannot see dissolved ions.','A',
  ['Right. More ions per liter carry more current. The eye cannot see dissolved ions.','Water itself barely conducts. The dissolved ions carry the current.','The river reads about 1,000 times distilled water, so it holds plenty of ions.']),'check','pcover pchk')}''',
 'The page\'s §8.2.1: "Natural waters vary widely. Tap water reads about 50 to 800 µS/cm. It depends on where the water comes from. The fact sheet that gives this range states no temperature. U.S. rivers generally read 50 to 1,500 at 25 °C. At Goliad, 80% of readings from May 2018 to December 2026 were between 701 and 1,420 µS/cm. In 1962 to 1966 the mean was 777 µS/cm at 25 °C. The seawater value, 53.1 mS/cm, is computed with TEOS-10, a seawater standard. It is not measured." '
 'The chart is logarithmic: each gridline is ten times the one before, so pure water and seawater fit on one axis. Pure water\'s 0.055 µS/cm is calculated from water\'s own ions. The page\'s we2: 1,160 µS/cm ÷ 1,000 = 1.16 mS/cm; its we3: 53,100 ÷ 1,160 = 45.8, about 46 times. '
 'A reading mixes the number, the charge and the speed of the carriers (slide 17). The check is u82-s2; the bank\'s fourth option, said: "the river\'s salts form a smaller fraction of ions" is wrong, salts such as sodium chloride are strong electrolytes in any water.',
 [dict(show=['s08-sim','s08-row','s08-p0'],stage='s08-sim:low',focus='s08-sim',note='A chart of readings at 25 °C. Each gridline is ten times the one before. Pure water is calculated to read 0.055 µS/cm, from water\'s own few ions; distilled water open to the air reads about 1.1.'),
  dict(show='s08-p1',note='Prediction: tap water is clear too. Will it read near distilled water, or far above it? Hands up for near, then far above.'),
  dict(show='s08-p2',stage='s08-sim:natural',note='Tap water reads about 50 to 800 µS/cm, a range with no stated temperature. The river at Goliad: median 1,160, with 80% of readings from 701 to 1,420. The prediction\'s answer: far above.'),
  dict(show='s08-p3',stage='s08-sim:high',note='0.100 M salt water reads 10,700 µS/cm. Seawater is computed to read about 53,100: about 46 times the river (we3).'),
  dict(hide=['s08-sim','s08-row'],show=['s08-cv','s08-rule'],note='Students copy the rule card. The page\'s Reading the meter: before comparing, put both readings in one unit at one temperature. 1,160 µS/cm is 1.16 mS/cm (we2).'),
  dict(hide='s08-cv',show=['s08-cq','s08-check'],note='Hands up for A, B or C. The check stands alone. 1,160 µS/cm is the river\'s median reading at Goliad; seawater\'s 53,100 is computed, not measured.'),
  dict(show='s08-ans',hide='s08-q',cls={'s08-a':'right','s08-check':'done'},note='The question steps back for the answer line. ' + ans_note('A','seawater holds far more dissolved ions per liter. More ions per liter carry more current; the eye cannot see dissolved ions, the meter detects them.',[('B','water molecules','water itself barely conducts; the dissolved ions carry the current.'),('C','only molecules','the river reads about 1,000 times distilled water, so it holds plenty of ions.')]))]))
# ---------- 9 between the electrodes (wide; the cell over b22; the cards, the rule card; the check alone; plan call 5: a neutral title)
S.append(slide('s09','t-concept wide','Between the electrodes','Conduction','Reading §8.2.2',f'''    {sim('s09-sim','cell','A model: two metal plates in a beaker of salt water, a plus sign on the positive electrode and a minus sign on the negative electrode, wires up to a battery with a switch; four sodium ions and four chloride ions between the plates. Switched off, then switched on: each sodium ion moves toward the negative electrode and each chloride ion toward the positive electrode, and arrows in the wires show electrons moving from the battery to the negative electrode and from the positive electrode back to the battery. Then sugar water, switched on: five sugar molecules, and nothing moves.')}
{band('s09-row','b22',caps('s09',[('Salt water between two electrodes. The battery is switched off.','switched off'),('Switch on. Which way will each kind of ion move?','predict'),
  ('Na⁺ ions move slowly (drift) toward the negative electrode.<br>Cl⁻ ions drift toward the positive one.','switched on'),('Now sugar water, switched on. Will anything drift?','predict'),
  ('Sugar molecules have no charge. Nothing drifts, so almost no current.','sugar water')]),'s09-sim',(0,1))}
{cover('s09-cv',card('s09-c1','In a wire','In a metal wire, electrons carry the current.','in a wire'),'card')}
{cover('s09-cv2',rulecard('s09-rule',['In a solution, moving ions carry the charge.','Cations drift toward the negative electrode. Anions drift toward the positive one.','Electrons do not travel through the water.']),'rule')}
{cover('s09-cv3',card('s09-c2','Real meters','Most meters flip their voltage many times a second.</p><p>Then the ions only shuffle back and forth.','real meters'),'card')}
{cover('s09-cq',check('s09','Two electrodes joined to a battery dip into salt water. Toward which electrode do chloride ions, Cl⁻, drift?',['The negative electrode','The positive electrode','Neither: they stay put'],False,'B. Opposite charges attract: anions drift toward the positive electrode.','B',
  ['Cations, such as Na⁺, drift toward the negative electrode. Cl⁻ is an anion.','Right. Opposite charges attract: anions drift toward the positive electrode.','Dissolved ions can move. With a voltage applied, they drift.']),'check','pcover pchk')}''',
 'The page\'s §8.2.2, "Ions carry the current": "In a metal wire, electrons carry the current. In a solution, electrons do not travel through the water. Moving ions carry the charge. With a steady voltage across two electrodes, as from a battery, cations drift toward the negative electrode. Anions drift toward the positive one. Most meters reverse their voltage many times a second. Then the ions only shuffle back and forth. The model holds the voltage steady to show which way each ion is pulled. What happens at the electrodes is a later topic. For now: only charged particles that can move carry a current." '
 'The title is neutral (plan call 5), so it does not answer the prediction. Say "cation" (a positive ion) and "anion" (a negative ion) once. The positive electrode is the one joined to the battery\'s + terminal. In the wires, electrons move from the battery\'s − terminal to the negative electrode, and from the positive electrode back to the + terminal. The model draws eight ions and holds the voltage steady. '
 'This slide answers the anticipation guide\'s ag3 (disagree). ' + mis(2) + ' The bank\'s u82-r4 is said with the picture: Na⁺ and Cl⁻ ions, moving in opposite directions. The check is u82-s3; the bank\'s fourth option, said: "each electrode in turn" is wrong, a battery gives a steady voltage, so each kind of ion drifts one way.',
 [dict(show=['s09-sim','s09-row','s09-p0'],stage='s09-sim:off',focus='s09-sim',note='A model: salt water between two electrodes, metal plates joined by wires to a battery. The positive electrode is joined to the battery\'s + terminal. The switch is open.'),
  dict(hide=['s09-sim','s09-row'],show=['s09-cv','s09-c1'],note='In a metal wire, electrons carry the current (Unit 4). Ask: and in the water?'),
  dict(hide='s09-cv',show=['s09-sim','s09-row','s09-p1'],focus='s09-sim',note='Prediction: switch on. Which way will each kind of ion move? Students point: Na⁺ to which plate, Cl⁻ to which? Listen for "electrons flow through the water" (misconception 2).'),
  dict(show='s09-p2',stage='s09-sim:on',note='Switched on. Na⁺ ions move slowly (drift) toward the negative electrode; Cl⁻ ions drift toward the positive one. The arrows in the wires: electrons move in the wires only. The prediction\'s answer.'),
  dict(hide=['s09-sim','s09-row'],show=['s09-cv2','s09-rule'],note='Students copy the rule card. Cations, positive ions, drift toward the negative electrode; anions, negative ions, toward the positive one. Electrons do not travel through the water.'),
  dict(hide='s09-cv2',show=['s09-sim','s09-row','s09-p3'],focus='s09-sim',note='Prediction: now sugar water, switched on. Will anything drift? Hands up for yes, then no.'),
  dict(show='s09-p4',stage='s09-sim:sugar',note='Sugar molecules have no charge. Nothing drifts, so almost no current: the reading stays about that of the water. The prediction\'s answer.'),
  dict(hide=['s09-sim','s09-row'],show=['s09-cv3','s09-c2'],note='Most meters flip their voltage many times a second, so the ions only shuffle back and forth. The model holds the voltage steady to show which way each ion is pulled.'),
  dict(hide='s09-cv3',show=['s09-cq','s09-check'],note='Hands up for A, B or C. The check stands alone.'),
  dict(show='s09-ans',hide='s09-q',cls={'s09-b':'right','s09-check':'done'},note='The question steps back for the answer line. ' + ans_note('B','the positive electrode. Opposite charges attract: anions drift toward the positive electrode.',[('A','the negative electrode','cations, such as Na⁺, drift there; Cl⁻ is an anion.'),('C','neither','dissolved ions can move; with a voltage applied, they drift.')]))]))
# ---------- 10 solid salt and pure water (wide; the cell over b12; the cards, the rule card; the check alone)
S.append(slide('s10','t-concept wide','Solid salt and pure water','Conduction','Reading §8.2.2',f'''    {sim('s10-sim','cell','A model: a slab of solid salt, four by two ions, neighbors of opposite charge touching, between the two electrodes. Switched on, no ion moves. Then molten sodium chloride at 807 degrees Celsius in a dish: the same eight ions apart, each moving toward its electrode, 3.60 siemens per centimeter. Then a beaker of pure water with twelve water molecules, switched on, and nothing moves.')}
{band('s10-row','b12',caps('s10',[('Solid salt is made of ions. It stands between the electrodes.','solid salt'),('Switch on. Will its ions drift?','predict'),('Switched on. No ion moves: each one is held in place.','switched on'),
  ('Melt the salt. Will it conduct now?','predict'),('Molten salt at 807 °C: the ions are free, and they drift.','molten salt'),('Pure water, switched on. Almost no ions, so almost no current.','pure water')]),'s10-sim',(0,1))}
{cover('s10-cv',card('s10-c1','Molten salt','Molten sodium chloride conducts 3.60 S/cm.</p><p>That is about 340 times 0.100 M salt water at 25 °C.','molten salt'),'card')}
{cover('s10-cv2',rulecard('s10-rule',['Only charged particles that can move carry a current.']),'rule')}
{cover('s10-cv3',card('s10-c2','Pure water','Pure water barely conducts.</p><p>Tap water conducts because of the ions dissolved in it.','pure water'),'card')}
{cover('s10-cq',check('s10','Which of these samples carries almost no current?',['Molten potassium chloride','Potassium chloride dissolved in water','Dry potassium chloride crystals'],True,'C. The crystal is made of ions, but they are held in place.','C',
  ['Melting frees the ions to move, so molten potassium chloride conducts.','Dissolved K⁺ and Cl⁻ ions can move, so the solution conducts well.','Right. The crystal is made of ions, but they are held in place.']),'check','pcover pchk')}''',
 'The page\'s §8.2.2: "This explains Unit 4\'s results. Solid salt is made of ions. But the crystal holds each ion in place. So it does not conduct. Melt it, and the ions can move. Molten sodium chloride conducts 3.60 S/cm at 807 °C, just above its melting point. That is about 340 times 0.100 M salt water at 25 °C. Molten salt appears here only as a model." 3.60 S/cm = 3,600 mS/cm; 3,600 ÷ 10.7 = 336. '
 '"Pure water barely conducts. Only about two water molecules in a billion form ions at 25 °C. So pure water should read about 0.055 µS/cm. That value is calculated from water\'s own ions. Real distilled water left open to the air reads more, about 1 µS/cm. That is because carbon dioxide from the air dissolves in it and forms a few ions. Tap water and river water conduct far more. Their dissolved ions do it, not the water." '
 'The hook (slide 2) is answered here: collect its prediction again. It is something in the water, its dissolved ions. ' + mis(1) + ' The bank\'s u82-r5 is said with the molten stage: in the liquid the ions can move, in the solid they cannot. The check is u82-s8; the bank\'s fourth option, said: 0.100 M hydrochloric acid conducts well, 39.1 mS/cm at 25 °C (period 2).',
 [dict(show=['s10-sim','s10-row','s10-p0'],stage='s10-sim:solid/still',focus='s10-sim',note='No water now: a slab of solid salt between the electrodes. Solid salt is made of ions, neighbors of opposite charge touching. Switched off.'),
  dict(show='s10-p1',note='Prediction: switch on. Will its ions drift? Hands up for yes, then no.'),
  dict(show='s10-p2',stage='s10-sim:solid',note='Switched on. No ion moves: the crystal holds each one in place. So solid salt does not conduct (Unit 4\'s result). The prediction\'s answer.'),
  dict(show='s10-p3',note='Prediction: melt the salt. Will it conduct now? Students give a reason with the word "move".'),
  dict(show='s10-p4',stage='s10-sim:molten',note='Molten salt at 807 °C, just above its melting point: the ions are free, and they drift. Molten salt appears here only as a model, never in the lab.'),
  dict(hide=['s10-sim','s10-row'],show=['s10-cv','s10-c1'],note='3.60 S/cm is 3,600 mS/cm: about 340 times 0.100 M salt water at 25 °C (3,600 ÷ 10.7 = 336).'),
  dict(hide='s10-cv',show=['s10-sim','s10-row','s10-p5'],stage='s10-sim:pure',focus='s10-sim',note='Pure water, switched on. Only about two molecules in a billion form ions, so almost no current: it should read about 0.055 µS/cm. Distilled water reads about 1, because carbon dioxide from the air dissolves and forms a few ions.'),
  dict(hide=['s10-sim','s10-row'],show=['s10-cv2','s10-rule'],note='Students copy the rule card: only charged particles that can move carry a current.'),
  dict(hide='s10-cv2',show=['s10-cv3','s10-c2'],note='The hook\'s answer (slide 2): pure water barely conducts; tap water, 50 to 800 µS/cm, conducts because of the ions dissolved in it. Collect the hook\'s hands again.'),
  dict(hide='s10-cv3',show=['s10-cq','s10-check'],note='Hands up for A, B or C. The check stands alone.'),
  dict(show='s10-ans',hide='s10-q',cls={'s10-c':'right','s10-check':'done'},note='The question steps back for the answer line. ' + ans_note('C','dry potassium chloride crystals. The crystal is made of ions, but they are held in place, so they cannot carry a current.',[('A','molten','melting frees the ions to move, so molten potassium chloride conducts.'),('B','dissolved','dissolved K⁺ and Cl⁻ ions can move, so the solution conducts well.')]))]))
# ---------- 11 counting the ions (wide; the formula units over b12; the rule cards; the check alone)
S.append(slide('s11','t-concept wide','Counting the ions','Dissociation','Reading §8.2.3',f'''    {sim('s11-sim','dissoc','A flat sketch, water left out: one sodium ion and one chloride ion touching, one formula unit of sodium chloride; then they move apart, 2 ions. Then a calcium ion between two chloride ions, then apart, 3 ions. Then two sodium ions touching one sulfate group, 7 atoms; then the sodium ions move off and the sulfate group moves as one, 3 ions, not 7.')}
{band('s11-row','b12',caps('s11',[('One formula unit of sodium chloride, NaCl, from the crystal.','sodium chloride'),('In water its ions separate: ' + EQ('NaCl(s) → Na⁺(aq) + Cl⁻(aq)'),'apart'),
  ('One formula unit of calcium chloride, CaCl₂. How many ions will it give?','predict'),(EQ('CaCl₂(s) → Ca²⁺(aq) + 2Cl⁻(aq).') + ' The 2 means two Cl⁻ ions.','apart'),
  ('Sodium sulfate, Na₂SO₄, has seven atoms. How many ions will it give?','predict'),(EQ('Na₂SO₄(s) → 2Na⁺(aq) + SO₄²⁻(aq).') + ' Three ions, not seven.','apart')]),'s11-sim',(0,1))}
{cover('s11-cv',rulecard('s11-rule',['When an ionic compound dissolves, its ions separate. This is dissociation.','The equation shows hydrated ions, not NaCl units.']),'rule')}
{cover('s11-cv2',rulecard('s11-rule2',['The formula tells how many ions each unit gives.','A polyatomic ion stays whole.']),'rule')}
{cover('s11-cq',check('s11','How many ions does one formula unit of potassium carbonate, K₂CO₃, give?',['2','3','6'],False,'B. ' + EQ('K₂CO₃(s) → 2K⁺(aq) + CO₃²⁻(aq)') + ': two K⁺ and one carbonate ion.','B',
  ['The subscript 2 means two K⁺ ions, plus the carbonate ion: three.','Right. K₂CO₃(s) → 2K⁺(aq) + CO₃²⁻(aq): two K⁺ and one carbonate ion.','Carbonate is a polyatomic ion. It stays whole, so count it as one.']),'check','pcover pchk')}''',
 'The page\'s §8.2.3, "Dissociation: counting the ions": "When an ionic compound dissolves, its ions separate. They were already in the crystal. They spread through the water. This is dissociation. Write it with state symbols: NaCl(s) → Na⁺(aq) + Cl⁻(aq). The equation shows what is in the solution: hydrated ions, not NaCl units." '
 '"The formula tells how many ions each unit gives. In CaCl₂, the 2 means two chloride ions. CaCl₂(s) → Ca²⁺(aq) + 2Cl⁻(aq). That is three ions. A polyatomic ion stays whole. Na₂SO₄(s) → 2Na⁺(aq) + SO₄²⁻(aq). That is three ions, not seven. The sulfate ion does not split into S and O." '
 'The ions were already in the crystal (Unit 4); (aq) ions are hydrated, as Lesson 8.1 drew them. The sketch leaves the water out; Ca²⁺ is drawn at Na⁺\'s size, since the reading gives no radius for it (not to scale). The page\'s we4 is the CaCl₂ step. This slide answers the anticipation guide\'s ag4 (agree). ' + mis(5) + ' '
 'The check is u82-s4; the bank\'s fourth option, said: "5" adds the subscripts 2 and 3; count the ions, two K⁺ and one whole CO₃²⁻.',
 [dict(show=['s11-sim','s11-row','s11-p0'],stage='s11-sim:nacl/unit',focus='s11-sim',note='One formula unit of sodium chloride from the crystal: one Na⁺ and one Cl⁻, touching. A flat sketch; the water is left out.'),
  dict(show='s11-p1',stage='s11-sim:nacl/apart',note='In water its ions separate: NaCl(s) → Na⁺(aq) + Cl⁻(aq). Two ions. The ions were already in the crystal.'),
  dict(hide=['s11-sim','s11-row'],show=['s11-cv','s11-rule'],note='Students copy the rule card. Dissociation: the ions separate as it dissolves. (aq) means hydrated, as Lesson 8.1 drew them.'),
  dict(hide='s11-cv',show=['s11-sim','s11-row','s11-p2'],stage='s11-sim:cacl2/unit',focus='s11-sim',note='One formula unit of calcium chloride, CaCl₂. Prediction: how many ions will it give? Students write a number. Listen for "two, like NaCl" (misconception 5).'),
  dict(show='s11-p3',stage='s11-sim:cacl2/apart',note='CaCl₂(s) → Ca²⁺(aq) + 2Cl⁻(aq): three ions. The 2 means two Cl⁻ ions (the page\'s we4). The prediction\'s answer.'),
  dict(show='s11-p4',stage='s11-sim:na2so4/unit',note='Sodium sulfate, Na₂SO₄, has seven atoms: two Na, one S, four O. Prediction: how many ions will it give? Listen for "seven".'),
  dict(show='s11-p5',stage='s11-sim:na2so4/apart',note='Na₂SO₄(s) → 2Na⁺(aq) + SO₄²⁻(aq). Three ions, not seven: the sulfate group moves as one. The sulfate ion does not split into S and O.'),
  dict(hide=['s11-sim','s11-row'],show=['s11-cv2','s11-rule2'],note='Students copy the rule card. Polyatomic ions from Unit 4: sulfate, carbonate, nitrate, phosphate each stay whole.'),
  dict(hide='s11-cv2',show=['s11-cq','s11-check'],note='Hands up for A, B or C. The check stands alone.'),
  dict(show='s11-ans',hide='s11-q',cls={'s11-b':'right','s11-check':'done'},note='The question steps back for the answer line. ' + ans_note('B','3. K₂CO₃(s) → 2K⁺(aq) + CO₃²⁻(aq): two potassium ions and one carbonate ion.',[('A','2','the subscript 2 means two K⁺ ions, plus the carbonate ion: three.'),('C','6','carbonate is a polyatomic ion; it stays whole, so count it as one.')]))]))
# ---------- 12 check it two ways (wide; the CaCl2 ions over b12; the rule card; the finish-it card; the check alone)
S.append(slide('s12','t-concept wide','Check it two ways','Dissociation','Reading §8.2.3',f'''    {sim('s12-sim','dissoc','The flat sketch of a calcium ion and two chloride ions, apart, 3 ions; then two chips: atoms, 1 calcium and 2 chlorine on each side; charges, plus 2 plus 2 times minus 1 equals 0.')}
{band('s12-row','b12',caps('s12',[('Check this equation: ' + EQ('CaCl₂(s) → Ca²⁺(aq) + 2Cl⁻(aq)'),'the equation'),('Atoms: 1 Ca and 2 Cl on each side. Charges: (+2) + 2(−1) = 0.','two checks')]),'s12-sim',(0,1))}
{cover('s12-cv',rulecard('s12-rule',['Check every dissociation equation two ways.','The atoms on each side must match. The charges on the right must add to zero.']),'rule')}
{cover('s12-cv2',f'<div class="card" id="s12-c1" data-label="finish it"><p class="tag">Finish it</p><p>Aluminum sulfate: ' + EQ('Al₂(SO₄)₃(s) → 2Al³⁺(aq) + 3SO₄²⁻(aq)') + '</p><p>How many ions? Do the charges add to zero?</p><p class="ans2" id="s12-c1a" data-label="its answer">5 ions. Charges: 2(+3) + 3(−2) = 0.</p></div>','card')}
{cover('s12-cq',check('s12','Which equation correctly shows sodium sulfate, Na₂SO₄, dissolving in water?',[EQ('Na₂SO₄(s) → 2Na⁺(aq) + SO₄²⁻(aq)'),EQ('Na₂SO₄(s) → 2Na⁺(aq) + SO₄⁻(aq)'),EQ('Na₂SO₄(s) → 2Na⁺(aq) + S²⁻(aq) + 2O₂(g)')],True,'A. Two Na⁺ and one whole ' + EQ('SO₄²⁻') + ': the charges add to zero.','A',
  ['Right. Two Na⁺ ions and one whole sulfate ion: three ions. The charges add to zero.','The charges must add to zero. Sulfate is SO₄²⁻, which balances two Na⁺ ions.','Sulfate is a polyatomic ion. It stays whole in water as SO₄²⁻.']),'check','pcover pchk')}''',
 'The page\'s §8.2.3: "Check each equation two ways. The atoms on each side must match, as in Unit 6. The charges on the right must add to zero, like the neutral solid. In CaCl₂: one 2+ charge and two 1− charges." Balancing as in Unit 6; the neutral solid\'s charges also add to zero. '
 'The finish-it card is the page\'s we6: Al₂(SO₄)₃(s) → 2Al³⁺(aq) + 3SO₄²⁻(aq): 5 ions; 2(+3) + 3(−2) = 0. You-do row 3 on slide 19 builds on it with moles. '
 'The check is u82-r6. Each wrong option fails one of the two checks or the polyatomic rule: B fails the charge check, C splits sulfate. The bank\'s fourth option, said: "Na₂²⁺" is wrong, sodium forms separate Na⁺ ions; the subscript 2 means two of them, not one ion of two atoms.',
 [dict(show=['s12-sim','s12-row','s12-p0'],stage='s12-sim:cacl2/apart',focus='s12-sim',note='Check this equation: CaCl₂(s) → Ca²⁺(aq) + 2Cl⁻(aq). Ask: what must match on both sides?'),
  dict(show='s12-p1',stage='s12-sim:cacl2/check',note='Atoms: 1 Ca and 2 Cl on each side. Charges: (+2) + 2(−1) = 0, like the neutral solid.'),
  dict(hide=['s12-sim','s12-row'],show=['s12-cv','s12-rule'],note='Students copy the rule card: two checks for every dissociation equation, atoms and charges (Unit 6).'),
  dict(hide='s12-cv',show=['s12-cv2','s12-c1'],note='Finish it (the page\'s we6): aluminum sulfate. Students count the ions and check the charges in the notebook.'),
  dict(show='s12-c1a',note='5 ions: two Al³⁺ and three SO₄²⁻. Charges: 2(+3) + 3(−2) = 0. Sulfate stays whole.'),
  dict(hide='s12-cv2',show=['s12-cq','s12-check'],note='Hands up for A, B or C. The check stands alone.'),
  dict(show='s12-ans',hide='s12-q',cls={'s12-a':'right','s12-check':'done'},note='The question steps back for the answer line. ' + ans_note('A','Na₂SO₄(s) → 2Na⁺(aq) + SO₄²⁻(aq). Two sodium ions and one whole sulfate ion: three ions, and the charges add to zero.',[('B','SO₄⁻','the charges must add to zero; sulfate is SO₄²⁻, which balances two Na⁺ ions.'),('C','S²⁻ and O₂','sulfate is a polyatomic ion; it stays whole in water as SO₄²⁻.')]))]))
# ---------- 13 one picture: what carries the current (t-summary tfill: the cell left, the chain of five rows right, then the write card)
RV = ['A meter puts a number on how well water conducts.','Electrolytes form ions. Nonelectrolytes do not.','Moving ions carry the current, cations and anions opposite ways.','Solid salt\'s ions cannot move. Pure water has very few ions.','Ionic compounds dissociate. The formula gives the ions.']
rvr = '\n'.join(f'          <tr><td><span class="rv" id="s13-r{k+1}" data-label="step {k+1}"><span class="rn">{k+1}</span><span class="rx">{a}</span></span></td></tr>' for k, a in enumerate(RV))
S.append(slide('s13','t-summary tfill','One picture: what carries the current','Summary','Reading §8.2.1 to §8.2.3',f'''    <div class="s13l"><div class="pcol" id="s13-pc">{sim('s13-sim','cell','The model of slide 9, switched on: sodium ions moving toward the negative electrode and chloride ions toward the positive electrode, and electrons moving in the wires.')}{mcaps('s13-sim',[0,1],'s13-cap')}</div>
    </div>
    <div class="s13r">
      <table class="tbl rvt" id="s13-tbl" data-label="the chain">
        <tbody>
{rvr}
        </tbody>
      </table>
      <div class="card s13wc" id="s13-w" data-label="write 90 s"><p class="tag">Write</p><ol class="frames"><li>In salt water, {GAP} carry the current.</li><li>Solid salt does not conduct, because its ions {GAP}.</li><li>One CaCl₂ gives {GAP} ions.</li></ol>{bank(["moving ions","electrons","cannot move","two","three"])}<div class="timer"></div></div>
    </div>''',
 'One picture closes period 1 and answers the driving question\'s first half: moving ions carry the current. The chain, one step a press. The page\'s review table: pure water, 0.055 µS/cm, water\'s own few ions; distilled water, about 1 µS/cm, those plus ions from dissolved CO₂; 0.100 M NaCl, 10.7 mS/cm, Na⁺ and Cl⁻. '
 'The thread: moving ions carry the current. The model draws eight ions; the caption says what it leaves out. '
 'The write step\'s answers: moving ions; cannot move; three. Period 1 ends here: collect three notebooks.',
 [dict(show=['s13-tbl','s13-r1'],stage='s13-sim:on',focus='s13-sim',note='Step 1: a meter puts a number on how well water conducts (slide 6).'),
  dict(show='s13-r2',note='Step 2: electrolytes form ions; nonelectrolytes do not (slide 7).'),
  dict(show='s13-r3',note='Step 3: moving ions carry the current, cations and anions opposite ways (slide 9). Ask a student to point to each in the picture.'),
  dict(show='s13-r4',note='Step 4: solid salt\'s ions cannot move; pure water has very few ions (slide 10).'),
  dict(show='s13-r5',note='Step 5: ionic compounds dissociate; the formula gives the ions (slides 11 and 12). Read the chain once from the top.'),
  dict(hide='s13-tbl',show='s13-w',timer=90,note='Ninety seconds of writing with the frames and the bank; the chain steps back, the picture stays. Answers: moving ions; cannot move; three. End of period 1; collect three notebooks.')]))
# ---------- 14 warm-up (period 2 starts)
S.append(slide('s14','t-turn two','Warm-up','Warm-up','Reading §8.2.1 to §8.2.3',f'''    <div class="qrow" id="s14-q" data-label="answer in your notebook, 90 s">
      <div class="card"><p>Answer in your notebook.</p><ol class="frames"><li>{GAP} µS/cm, because 1 mS/cm = {GAP} µS/cm.</li><li>{GAP} and {GAP} ions, moving {GAP}.</li><li>{EQ('CaCl₂(s) →')} {GAP} + {GAP}. That is {GAP} ions.</li></ol>{bank(["920","1,000","Na⁺","Cl⁻","opposite ways","Ca²⁺(aq)","2Cl⁻(aq)","three"])}</div>
      <div class="timer"></div>
    </div>
    <table class="tbl fill wu" id="s14-tbl">
      <thead><tr><th>Question</th><th>Answer</th></tr></thead>
      <tbody>
        <tr><td>A reading is 0.92 mS/cm. What is it in µS/cm?</td><td class="slot"><span data-b="s14-a1" data-label="answer 1">920 µS/cm. Multiply by 1,000.</span></td></tr>
        <tr><td>In salt water, what carries the current between the electrodes?</td><td class="slot"><span data-b="s14-a2" data-label="answer 2">Na⁺ and Cl⁻ ions, moving opposite ways.</span></td></tr>
        <tr><td>Write the equation for CaCl₂ dissolving. How many ions?</td><td class="slot"><span data-b="s14-a3" data-label="answer 3">{EQ('CaCl₂(s) → Ca²⁺(aq) + 2Cl⁻(aq).')} Three ions.</span></td></tr>
      </tbody>
    </table>''',
 'Period 2 starts here. The three questions retrieve period 1: the bank\'s u82-r2\'s conversion (slides 6 and 8), u82-r4 (slide 9) and the CaCl₂ equation (slide 11). The frames and the bank support the written answers. '
 'The bank\'s u82-r2 in full, for a question: at 25 °C, 850 µS/cm against 0.92 mS/cm; B conducts a little better, 920 against 850 µS/cm, once both are in one unit.',
 [dict(note='Students read the three questions while you take attendance.'),
  dict(show='s14-q',timer=90,note='Ninety seconds. Students answer in the notebook with the three frames; the word bank stays up.'),
  dict(show='s14-a1',note='0.92 mS/cm × 1,000 = 920 µS/cm. The smaller unit gives the larger number.'),
  dict(show='s14-a2',note='Na⁺ and Cl⁻ ions, moving opposite ways: Na⁺ toward the negative electrode, Cl⁻ toward the positive one. Electrons move only in the wires.'),
  dict(show='s14-a3',note='CaCl₂(s) → Ca²⁺(aq) + 2Cl⁻(aq): three ions, one Ca²⁺ and two Cl⁻. The charges add to zero.')]))
# ---------- 15 moles of ions (wide; the mole rows over b12; the rule card; the card; the check alone)
S.append(slide('s15','t-concept wide','Moles of ions','Moles of ions','Reading §8.2.3',f'''    {sim('s15-sim','dissoc','A row, 1 mole of sodium chloride: a sodium ion and a chloride ion, each with a chip of 1 mole, and a total of 2 moles of ions; then a second row, 1 mole of calcium chloride: the calcium ion with 1 mole, the two chloride ions with one chip of 2 moles, and a total of 3 moles of ions.')}
{band('s15-row','b12',caps('s15',[('1 mol NaCl gives 1 mol Na⁺ and 1 mol Cl⁻: 2 mol of ions.','sodium chloride'),('Now 1 mol CaCl₂ dissolves. How many moles of ions?','predict'),('1 mol CaCl₂ gives 1 mol Ca²⁺ and 2 mol Cl⁻: 3 mol of ions.','calcium chloride')]),'s15-sim',(0,1))}
{cover('s15-cv',rulecard('s15-rule',['The coefficients of a dissociation equation are mole ratios.','1 mol CaCl₂ gives 3 mol of ions.']),'rule')}
{cover('s15-cv2',card('s15-c1','Compare','At the same concentration, a CaCl₂ solution holds 1.5 times as many ions as NaCl.</p><p>' + eqline('3 mol ÷ 2 mol = 1.5'),'compare'),'card')}
{cover('s15-cq',check('s15','0.10 mol of calcium nitrate, Ca(NO₃)₂, dissolves. How many moles of nitrate ions does it give?',['0.10 mol','0.30 mol','0.20 mol'],False,'C. Each formula unit gives two NO₃⁻ ions: ' + eqline('0.10 mol × 2 = 0.20 mol') + '.','C',
  ['That leaves out the subscript 2 outside the parentheses.','That is all the ions, Ca²⁺ and NO₃⁻ together. The question asks for nitrate only.','Right. Each formula unit gives two NO₃⁻ ions: 0.10 mol × 2 = 0.20 mol.']),'check','pcover pchk')}''',
 'The page\'s §8.2.3, "Moles of ions": "The coefficients are mole ratios, as in Units 6 and 7. One mole of CaCl₂ gives one mole of Ca²⁺ and two moles of Cl⁻. That is three moles of ions. NaCl gives two moles of ions per mole. So at the same molarity, CaCl₂ solution has 1.5 times as many ions." The slide says "concentration" (plan 6a). '
 'Mole ratios as in Units 6 and 7: the equation\'s coefficients count moles as well as particles. ' + mis(5) + ' '
 'The check is u82-s5; the bank\'s fourth option, said: "0.80 mol" counts the N and O atoms; nitrate stays whole, so count each NO₃⁻ as one ion. The bank\'s u82-r7 is slide 19\'s you-do row 2.',
 [dict(show=['s15-sim','s15-row','s15-p0'],stage='s15-sim:moles/nacl',focus='s15-sim',note='1 mol NaCl gives 1 mol Na⁺ and 1 mol Cl⁻: 2 mol of ions. The chips are moles of ions (the accent color, as in Units 5 and 6).'),
  dict(show='s15-p1',note='Prediction: now 1 mol CaCl₂ dissolves. How many moles of ions? Students write a number with its unit. Listen for "2 mol, like NaCl" (misconception 5).'),
  dict(show='s15-p2',stage='s15-sim:moles',note='1 mol CaCl₂ gives 1 mol Ca²⁺ and 2 mol Cl⁻: 3 mol of ions. The prediction\'s answer.'),
  dict(hide=['s15-sim','s15-row'],show=['s15-cv','s15-rule'],note='Students copy the rule card. The coefficients are mole ratios, as in Units 6 and 7.'),
  dict(hide='s15-cv',show=['s15-cv2','s15-c1'],note='At the same concentration, a CaCl₂ solution holds 1.5 times as many ions as NaCl: 3 mol ÷ 2 mol = 1.5. Slide 17 asks whether it reads 1.5 times as high.'),
  dict(hide='s15-cv2',show=['s15-cq','s15-check'],note='Hands up for A, B or C. The check stands alone.'),
  dict(show='s15-ans',hide='s15-q',cls={'s15-c':'right','s15-check':'done'},note='The question steps back for the answer line. ' + ans_note('C','0.20 mol. Each formula unit gives two NO₃⁻ ions: 0.10 mol × 2 = 0.20 mol.',[('A','0.10 mol','that leaves out the subscript 2 outside the parentheses.'),('B','0.30 mol','that is all the ions, Ca²⁺ and NO₃⁻ together; the question asks for nitrate only.')]))]))
# ---------- 16 strong and weak electrolytes (wide; the molecule over b22, then the two acids over b11 on the same host; the card, the rule
# card, the reading's table; the check alone)
KR = [('Sodium chloride, NaCl','ionic','dissociates into ions','strong electrolyte'),('Hydrogen chloride, HCl','molecular','ionizes almost completely','strong electrolyte'),
      ('Acetic acid, CH₃COOH','molecular','a small fraction ionizes','weak electrolyte'),('Sugar, ethanol','molecular','whole molecules','nonelectrolyte')]
krr = '\n'.join('          <tr>' + ''.join(f'<td>{x}</td>' for x in r) + '</tr>' for r in KR)
S.append(slide('s16','t-concept wide','Strong and weak electrolytes','Strong and weak','Reading §8.2.4',f'''    {sim('s16-sim','acid','A flat sketch: one hydrogen chloride molecule, a hydrogen atom and a chlorine atom on a stick, beside one water molecule; then the hydrogen moves onto the water\'s oxygen: a hydronium ion and a chloride ion, each ringed. Then two beakers at 20 degrees Celsius, both 0.5 percent by mass, with meters: hydrogen chloride about 0.14 molar and acetic acid about 0.083 molar; the meters read 45.1 and 0.3 millisiemens per centimeter. Then a close-up of each: four hydronium ions and four chloride ions, no molecules; nine whole acetic acid molecules, one hydronium ion and one acetate ion.')}
{band('s16-row','b22',caps('s16',[('Hydrogen chloride is molecular.<br>One HCl molecule meets one water molecule.','one molecule'),('An HCl molecule has no ions. Can it form ions in water?','predict'),(EQ('HCl(g) + H₂O(l) → H₃O⁺(aq) + Cl⁻(aq)'),'ionization')]),'s16-sim',(0,1))}
{band('s16-row2','b11',caps('s16',[('Two acids at 20 °C, both 0.5% by mass. Which will read higher?','predict'),('Hydrogen chloride reads 45.1 mS/cm. Acetic acid reads only 0.3 mS/cm.','the readings'),
  ('Nearly all the HCl forms ions. Only a small fraction of acetic acid does.','inside')],start=3),'s16-sim',(0,1))}
{cover('s16-cv',card('s16-c1','Ionization','Forming ions from a molecule that had none is ionization.</p><p>An ionic compound only dissociates.','ionization'),'card')}
{cover('s16-cv2',rulecard('s16-rule',['A strong electrolyte is all, or almost all, ions in water.','A weak electrolyte forms ions from only a small fraction of its molecules.']),'rule')}
{cover('s16-cv3',f'''<div class="card tcard" id="s16-tc" data-label="the reading's table"><table class="tbl kinds" id="s16-tl">
        <thead><tr><th>Substance</th><th>Type</th><th>In water</th><th>Class</th></tr></thead>
        <tbody>
{krr}
        </tbody>
      </table></div>''','table')}
{cover('s16-cq',check('s16','Which pair lists a strong electrolyte, then a weak electrolyte?',['Ethanol; acetic acid','Hydrogen chloride; acetic acid','Sodium chloride; ethanol'],True,'B. HCl ionizes almost completely. Only about 1.3% of acetic acid ionizes at 0.10 M.','B',
  ['Ethanol forms no ions. It is a nonelectrolyte, not a strong electrolyte.','Right. HCl ionizes almost completely. Only about 1.3% of acetic acid ionizes at 0.10 M.','Ethanol forms no ions. It is a nonelectrolyte, not a weak electrolyte.']),'check','pcover pchk')}''',
 'The page\'s §8.2.4, "Strong and weak electrolytes": "A strong electrolyte is completely, or almost completely, ions in water. Soluble ionic compounds such as sodium chloride are strong electrolytes. So is hydrogen chloride. It is molecular. But its molecules react with water to form ions: HCl(g) + H₂O(l) → H₃O⁺(aq) + Cl⁻(aq). Making ions from a molecule is called ionization. An ionic compound only dissociates." '
 '"A weak electrolyte forms ions from only a small fraction of its molecules. Acetic acid, the acid in vinegar, is one. In 0.10 M acetic acid at 25 °C, only about 1.3% of the molecules form ions. The rest stay whole. At 20 °C, 0.5% hydrogen chloride, about 0.14 M, reads 45.1 mS/cm. 0.5% acetic acid, also by mass and about 0.083 M, reads only 0.3 mS/cm." The table and its box "Two ways a solute gives ions" are the page\'s. '
 '<b>Safety:</b> even dilute acids irritate the eyes and skin: goggles and gloves; the teacher prepares every acid solution, and only the teacher tests hydrochloric acid. Acids and their strength return in Unit 9; here they matter only for how many ions they form. The close-up draws 1 molecule in 10 ionized; the real share is about 1 in 77 (plan call 13). '
 'The bank\'s u82-r8, said: dissolving well does not make a substance strong; sugar dissolves very well and forms no ions. The bank\'s u82-r9, said: 0.14 M against 0.083 M explains less than a factor of 2, not 150. The check is u82-s6; the bank\'s fourth option, said: "sucrose; calcium chloride" lists a nonelectrolyte, then a strong electrolyte.',
 [dict(show=['s16-sim','s16-row','s16-p0'],stage='s16-sim:ionize/still',focus='s16-sim',note='Hydrogen chloride is molecular: one HCl molecule, an H atom and a Cl atom sharing electrons, beside one water molecule. A sketch; other water molecules are left out.'),
  dict(show='s16-p1',note='Prediction: an HCl molecule has no ions. Can it form ions in water? Hands up for yes, then no. Students give a reason.'),
  dict(show='s16-p2',stage='s16-sim:ionize',note='The H moves onto the water\'s O: HCl(g) + H₂O(l) → H₃O⁺(aq) + Cl⁻(aq). Read H₃O⁺ as "hydronium ion". The prediction\'s answer: yes.'),
  dict(hide=['s16-sim','s16-row'],show=['s16-cv','s16-c1'],note='Forming ions from a molecule that had none is ionization. An ionic compound only dissociates: its ions were already there (slide 11).'),
  dict(hide='s16-cv',show=['s16-sim','s16-row2','s16-p3'],stage='s16-sim:pair/still',focus='s16-sim',note='Two acids at 20 °C, both 0.5% by mass: hydrogen chloride, about 0.14 M, and acetic acid, about 0.083 M. Prediction: which will read higher? Only the teacher tests hydrochloric acid.'),
  dict(show='s16-p4',stage='s16-sim:pair',note='Hydrogen chloride reads 45.1 mS/cm; acetic acid only 0.3: 45.1 ÷ 0.3 = 150 times. The prediction\'s answer.'),
  dict(show='s16-p5',stage='s16-sim:inside',note='Inside: nearly all the HCl forms ions, no molecule left. In acetic acid most molecules stay whole. In 0.10 M acetic acid only about 1.3%, about 1 molecule in 77, forms ions; the sketch shows 1 in 10.'),
  dict(hide=['s16-sim','s16-row2'],show=['s16-cv2','s16-rule'],note='Students copy the rule card. Soluble ionic compounds such as sodium chloride are strong electrolytes; so is hydrogen chloride.'),
  dict(hide='s16-cv2',show=['s16-cv3','s16-tc'],note='The reading\'s table, all four rows: two ways a solute gives ions. Dissociation: an ionic compound\'s ions, already there, separate. Ionization: a molecular compound reacts with water to form ions it did not have.'),
  dict(hide='s16-cv3',show=['s16-cq','s16-check'],note='Hands up for A, B or C. The check stands alone.'),
  dict(show='s16-ans',hide='s16-q',cls={'s16-b':'right','s16-check':'done'},note='The question steps back for the answer line. ' + ans_note('B','hydrogen chloride; acetic acid. HCl ionizes almost completely; only about 1.3% of acetic acid ionizes at 0.10 M.',[('A','ethanol; acetic acid','ethanol forms no ions: it is a nonelectrolyte, not a strong electrolyte.'),('C','sodium chloride; ethanol','ethanol forms no ions: it is a nonelectrolyte, not a weak electrolyte.')]))]))
# ---------- 17 comparing readings (wide; the bars over b11; the cards; the rule card; the check alone)
S.append(slide('s17','t-concept wide','Comparing readings','Comparing readings','Reading §8.2.4',f'''    {sim('s17-sim','bars','Bar charts in millisiemens per centimeter, each with its scale from 0: at 0.010 molar and 25 degrees Celsius, sodium chloride, 2 ions, 1.18, and calcium chloride, 3 ions, first empty with a question mark, then 2.31; sodium sulfate, 3 ions, 2.13; then potassium chloride, 2 ions, 1.41. Then at 0.100 molar: sodium chloride 10.7 and hydrogen chloride 39.1.')}
{band('s17-row','b11',caps('s17',[('At 0.010 M and 25 °C, NaCl gives 2 ions and CaCl₂ gives 3.','two salts'),('CaCl₂ gives 1.5 times as many ions. Will it read 1.5 times as high?','predict'),
  ('CaCl₂ reads 2.31 mS/cm, about 2 times NaCl. Na₂SO₄ reads 2.13.','three-ion salts'),('KCl also gives 2 ions. Will it read the same as NaCl?','predict'),('KCl reads 1.41 mS/cm, more than NaCl\'s 1.18.','potassium chloride'),
  ('At 0.100 M, HCl also gives 2 ions. Will it read like NaCl?','predict'),('At 0.100 M, HCl reads 39.1 mS/cm and NaCl reads 10.7.','hydrogen chloride')]),'s17-sim')}
{cover('s17-cv',card('s17-c1','More than the count','The reading rises more than the ion count.</p><p>One reason: each Ca²⁺ ion carries two charges.','more than the count'),'card')}
{cover('s17-cv2',card('s17-c2','Speed','H₃O⁺ ions move through water much faster than Na⁺ ions.','speed'),'card')}
{cover('s17-cv3',rulecard('s17-rule',['A reading depends on the number of ions, their charges and their speed.']),'rule')}
{cover('s17-cq',check('s17','At 0.010 M and 25 °C, KCl reads 1.41 mS/cm, NaCl 1.18. What does this show?',['Ions with the same charge can move at different speeds.','KCl gives more ions than NaCl.','K⁺ carries a larger charge than Na⁺.'],True,'A. Both give two ions. K⁺ moves faster than Na⁺.','A',
  ['Right. Both give two ions, and Cl⁻ is in both. K⁺ moves faster than Na⁺.','Both give two ions: KCl → K⁺ + Cl⁻, NaCl → Na⁺ + Cl⁻.','Both carry a 1+ charge: K⁺ and Na⁺. They differ in how fast they move.']),'check','pcover pchk')}''',
 'The page\'s §8.2.4, "Comparing readings": "At 0.010 M and 25 °C, CaCl₂ reads 2.31 mS/cm and Na₂SO₄ reads 2.13. NaCl reads 1.18. The three-ion salts conduct roughly twice as well. But the number of ions is not the whole story. KCl and NaCl both give two ions. Yet KCl reads 1.41. At 0.100 M, HCl reads 39.1 mS/cm and NaCl reads 10.7. HCl\'s H₃O⁺ ions move through water much faster than Na⁺ ions." '
 'The page\'s we10: 2.31 ÷ 1.18 = 1.96, about 2 times, against 3 ÷ 2 = 1.5 times as many ions; the first card is its own check line. Its we11: 39.1 ÷ 10.7 = 3.65; both give two ions per formula unit, so the speed of the ions makes most of the difference. '
 'A reading by itself cannot separate number, charge and speed, or say which ions they are. All rows on this slide are at 25 °C; slides 16 and 18 use the CRC\'s 20 °C rows (plan call 14). The bank\'s u82-r12, said: seawater\'s 53.1 mS/cm against 0.100 M HCl\'s 39.1 cannot show by itself which holds more ions per liter. The check is u82-r10; the bank\'s fourth option, said: "KCl is a strong electrolyte and NaCl is a weak one" is wrong, both are strong.',
 [dict(show=['s17-sim','s17-row','s17-p0'],stage='s17-sim:ions/still',focus='s17-sim',note='At 0.010 M and 25 °C (CRC Handbook): NaCl gives 2 ions and reads 1.18 mS/cm. CaCl₂ gives 3 ions; its bar is still empty.'),
  dict(show='s17-p1',note='Prediction: CaCl₂ gives 1.5 times as many ions (slide 15). Will it read 1.5 times as high? Students write higher, lower or the same as 1.5 times.'),
  dict(show='s17-p2',stage='s17-sim:ions',note='CaCl₂ reads 2.31 mS/cm: 2.31 ÷ 1.18 = 1.96, about 2 times NaCl (we10). Na₂SO₄, also 3 ions, reads 2.13. The prediction\'s answer: more than 1.5 times.'),
  dict(hide=['s17-sim','s17-row'],show=['s17-cv','s17-c1'],note='The reading rises more than the ion count, 1.96 against 1.5. One reason: each Ca²⁺ ion carries two charges (we10\'s check).'),
  dict(hide='s17-cv',show=['s17-sim','s17-row','s17-p3'],focus='s17-sim',note='Prediction: KCl also gives 2 ions, K⁺ and Cl⁻. Will it read the same as NaCl? Hands up for the same, more, less.'),
  dict(show='s17-p4',stage='s17-sim:kcl',note='KCl reads 1.41 mS/cm, more than NaCl\'s 1.18, with the same number of ions and the same charges.'),
  dict(show='s17-p5',note='Prediction: at 0.100 M, HCl also gives 2 ions, H₃O⁺ and Cl⁻. Will it read like NaCl? Hands up.'),
  dict(show='s17-p6',stage='s17-sim:speed',note='At 0.100 M and 25 °C, HCl reads 39.1 mS/cm and NaCl 10.7: 39.1 ÷ 10.7 = 3.65 times (we11).'),
  dict(hide=['s17-sim','s17-row'],show=['s17-cv2','s17-c2'],note='Both give two ions per formula unit, so the speed of the ions makes most of the difference: H₃O⁺ ions move through water much faster than Na⁺ ions.'),
  dict(hide='s17-cv2',show=['s17-cv3','s17-rule'],note='Students copy the rule card: number, charge, speed. A reading alone cannot separate them, or say which ions they are.'),
  dict(hide='s17-cv3',show=['s17-cq','s17-check'],note='Hands up for A, B or C. The check stands alone.'),
  dict(show='s17-ans',hide='s17-q',cls={'s17-a':'right','s17-check':'done'},note='The question steps back for the answer line. ' + ans_note('A','ions with the same charge can move at different speeds. Both give two ions per formula unit, and Cl⁻ is the same in both: K⁺ moves through water faster than Na⁺.',[('B','more ions','both give two ions: KCl → K⁺ + Cl⁻, NaCl → Na⁺ + Cl⁻.'),('C','a larger charge','both carry a 1+ charge; they differ in how fast they move.')]))]))
# ---------- 18 strong or concentrated? (wide; the card first; the bars over b21; the rule card; the check alone; plan call 5: a neutral title)
S.append(slide('s18','t-concept wide','Strong or concentrated?','Concentration','Reading §8.2.4',f'''{cover('s18-cv',card('s18-c1','Two ideas','Strong and weak tell what fraction forms ions.</p><p>Concentrated and dilute tell how much is in each liter.','two ideas'),'card')}
    {sim('s18-sim','bars','Bar charts in millisiemens per centimeter at 20 degrees Celsius: acetic acid, weak, about 0.83 molar, and sodium chloride, strong, about 0.086 molar, both bars empty with question marks; then 1.2 and 8.2. Then potassium chloride, strong, 0.010 molar, 1.28, and acetic acid, weak, about 1.7 molar, 1.5.')}
{band('s18-row','b21',caps('s18',[('At 20 °C: acetic acid, about 0.83 M, and salt water, about 0.086 M.','two solutions'),('The acid is nearly ten times as concentrated. Which conducts better?','predict'),
  ('The salt water reads 8.2 mS/cm. The acid reads only 1.2 mS/cm.','the readings'),('Now dilute KCl, strong, against acetic acid 170 times as concentrated. Which reads higher?','predict'),
  ('At 20 °C, 0.010 M KCl reads 1.28 mS/cm. 10% acetic acid, about 1.7 M, reads 1.5.','dilute against concentrated')]),'s18-sim')}
{cover('s18-cv2',rulecard('s18-rule',['A reading alone cannot tell a weak electrolyte from a dilute strong one.','Compare them at the same concentration and at the same temperature.']),'rule')}
{cover('s18-cq',check('s18','At 20 °C, 0.34 M NaCl reads 30.2 mS/cm and 3.3 M acetic acid 1.7. Which follows?',['Acetic acid is a nonelectrolyte.','The concentrated one always conducts better.','A dilute strong electrolyte can conduct better than a concentrated weak one.'],True,'C. NaCl: about 18 times the reading with about a tenth the solute.','C',
  ['It reads well above water, so it forms some ions. It is a weak electrolyte.','Here the more concentrated solution conducts about 18 times less.','Right. The salt water conducts about 18 times as well. It holds about a tenth of the solute per liter.']),'check','pcover pchk')}''',
 'The page\'s §8.2.4, "Strong is not the same as concentrated": ""Strong" and "weak" say what fraction of a substance forms ions. "Concentrated" and "dilute" say how much of it is in each liter. These are separate ideas. A strong electrolyte can be dilute. A weak one can be concentrated." The title is neutral (plan call 5). '
 '"The CRC Handbook\'s data at 20 °C show it. 5% acetic acid is about as concentrated as vinegar, about 0.83 M. It reads 1.2 mS/cm. 0.5% sodium chloride, about 0.086 M, reads 8.2 mS/cm. In moles per liter, the acetic acid is nearly ten times as concentrated. Yet the salt water conducts about seven times as well." 8.2 ÷ 1.2 = 6.8; 0.83 ÷ 0.086 = 9.7. '
 '"A dilute strong electrolyte can even read lower than a concentrated weak one. At 20 °C, 0.010 M potassium chloride reads 1.28 mS/cm. 10% acetic acid, about 170 times as concentrated, reads 1.5 mS/cm." The KCl reading is the USGS\'s (WSP 2311); the acid\'s the CRC\'s. The percentages are only the labels of the CRC rows. The page\'s we12, said: 1% salt water, about 0.17 M, reads 16.0 mS/cm, and 10% acetic acid 1.5: 16.0 ÷ 1.5 = 10.7, about 11 times. '
 'This slide answers the anticipation guide\'s ag5 (disagree). ' + mis(4) + ' The bank\'s u82-r11, said: a strong electrolyte that reads lower than a weak one may be far more dilute. The check is u82-s7; the bank\'s fourth option, said: "acetic acid\'s ions cannot move as freely" is wrong, the H₃O⁺ ions it forms move fast; it simply forms very few. '
 '<b>Honors, notes only, never assessed</b> (the page\'s box "Conductivity against concentration"): for a strong electrolyte, the reading rises almost in step with the concentration, but not quite. From 0.010 to 0.100 M at 25 °C, ten times the sodium chloride gives 9.0 times the reading, 1.18 to 10.67 mS/cm in the CRC rows: in a more crowded solution, ions of opposite charge hold one another back a little. Dividing a reading by the concentration gives the molar conductivity, which for NaCl falls from 118.5 to 106.7 S cm²/mol over that range. '
 'A weak electrolyte behaves very differently, even when dilute. At 20 °C, ten times the acetic acid, 0.5% to 5% by mass, gives only four times the reading, 0.3 to 1.2 mS/cm, while ten times the sodium chloride gives 8.5 times, 8.2 to 70.1 mS/cm (CRC). One reason is that the more concentrated a weak acid is, the smaller the fraction of its molecules that ionize. Acetic acid\'s reading then levels off at 1.7 mS/cm between 15% and 20% and falls. Very concentrated strong electrolytes pass a peak too, but far higher: calcium chloride\'s is 183 mS/cm, at 25% by mass.',
 [dict(show=['s18-cv','s18-c1'],note='Two separate ideas. Strong and weak: what fraction forms ions. Concentrated and dilute: how much is in each liter. A strong electrolyte can be dilute; a weak one can be concentrated.'),
  dict(hide='s18-cv',show=['s18-sim','s18-row','s18-p0'],stage='s18-sim:conc/still',focus='s18-sim',note='At 20 °C, by mass (CRC Handbook): 5% acetic acid, about 0.83 M, about as concentrated as vinegar; 0.5% salt water, about 0.086 M. The concentrations stand in their own color, as the subject of this slide.'),
  dict(show='s18-p1',note='Prediction: the acid is nearly ten times as concentrated (0.83 ÷ 0.086 = 9.7). Which conducts better? Hands up for the acid, then the salt water. Listen for "the concentrated one" (misconception 4).'),
  dict(show='s18-p2',stage='s18-sim:conc',note='The salt water reads 8.2 mS/cm, the acid only 1.2: the salt water conducts about seven times as well (8.2 ÷ 1.2 = 6.8).'),
  dict(show='s18-p3',note='Prediction: now dilute KCl, a strong electrolyte, against acetic acid about 170 times as concentrated. Which reads higher?'),
  dict(show='s18-p4',stage='s18-sim:trap',note='At 20 °C, 0.010 M KCl reads 1.28 mS/cm; 10% acetic acid, about 1.7 M, reads 1.5. The concentrated weak one reads a little higher: a reading alone cannot tell them apart.'),
  dict(hide=['s18-sim','s18-row'],show=['s18-cv2','s18-rule'],note='Students copy the rule card. Compare at the same concentration and temperature, or know the concentration and what is dissolved.'),
  dict(hide='s18-cv2',show=['s18-cq','s18-check'],note='Hands up for A, B or C. The check stands alone. The CRC rows at 20 °C: 2% sodium chloride by mass, about 0.34 M, and 20% acetic acid by mass, about 3.3 M. 30.2 ÷ 1.7 = 18; 0.34 ÷ 3.3 is about a tenth.'),
  dict(show='s18-ans',hide='s18-q',cls={'s18-c':'right','s18-check':'done'},note='The question steps back for the answer line. ' + ans_note('C','a dilute strong electrolyte can conduct better than a concentrated weak one. The salt water conducts about 18 times as well, with about a tenth of the solute per liter.',[('A','a nonelectrolyte','it reads well above water, so it forms some ions: it is a weak electrolyte.'),('B','always better','here the more concentrated solution conducts about 18 times less.')]))]))
# ---------- 19 I do, we do, you do (t-example: the picture left, an accumulating column right; on the you do the picture steps back and the
# table takes the whole width)
STEPS3 = ['Write the ions from the formula. Keep polyatomic ions whole.','Multiply the moles of compound by each ion\'s number.','Check: the charges add to zero.']
YD = [('1. How many ions does one K₃PO₄ give? Write its equation.',
       f'{EQ("K₃PO₄(s) →")} {GAP}K⁺(aq) + {GAP}(aq). {GAP} ions.', EQ('K₃PO₄(s) → 3K⁺(aq) + PO₄³⁻(aq)') + ': 4 ions'),
      ('2. 0.30 mol of CaCl₂ dissolves. How many moles of Cl⁻ ions?',
       f'0.30 mol × {GAP} = {GAP} mol Cl⁻', eqline('0.30 mol × 2 = 0.60 mol Cl⁻')),
      ('3. 0.150 mol of Al₂(SO₄)₃ dissolves. How many moles of ions in all?',
       f'Al³⁺: 0.150 mol × {GAP} = {GAP}. SO₄²⁻: 0.150 mol × {GAP} = {GAP}. <span class="nw">In all {GAP} mol</span>', 'Al³⁺: 0.300 mol. SO₄²⁻: 0.450 mol. In all 0.750 mol')]
ydr = '\n'.join(f'        <tr><td><span class="yq">{q}</span><span class="yfa"><span class="yf" id="s19-f{k+1}">{f}</span><span class="slot ya" data-b="s19-a{k+1}" data-label="answer {k+1}">{a}</span></span></td></tr>' for k, (q, f, a) in enumerate(YD))
S.append(slide('s19','t-example w58','Moles of ions: I do, we do, you do','Practice','Reading §8.2.3',f'''    <div class="leftcol"><div class="stack">
      {sim('s19-sim','dissoc','A flat sketch: a calcium ion and two chloride ions with 0.500 moles of calcium chloride and a chip of unknown moles under each kind; then two sodium ions and a sulfate ion with 0.200 moles of sodium sulfate and unknown moles of sodium ions.')}
    </div>{mcaps('s19-sim',[0,1],'s19-cap')}</div>
    <div class="col acc" id="s19-col">
      <div class="card stepscard" id="s19-steps" data-label="steps"><p class="tag">Steps</p><ol class="steps">
''' + '\n'.join(f'        <li><span class="k">{k+1}.</span><span>{b}</span></li>' for k, b in enumerate(STEPS3)) + f'''</ol></div>
      <div class="card ido" id="s19-i" data-label="I do"><p class="tag">I do</p><ol class="isteps">
        <li id="s19-i1" data-label="I do: question">0.500 mol of CaCl₂ dissolves. How many moles of ions does it give?</li>
        <li id="s19-i2" data-label="I do: Ca²⁺">Ca²⁺: {eqline('0.500 mol × 1 = 0.500 mol')}</li>
        <li id="s19-i3" data-label="I do: Cl⁻">Cl⁻: {eqline('0.500 mol × 2 = 1.00 mol')}</li>
        <li id="s19-i4" data-label="I do: in all">In all: 1.50 mol of ions</li></ol></div>
      <div class="card ido" id="s19-w" data-label="we do"><p class="tag">We do</p><ol class="isteps">
        <li id="s19-w1" data-label="we do: question">0.200 mol of Na₂SO₄ dissolves. How many moles of Na⁺ ions?</li>
        <li id="s19-w2" data-label="we do: answer">{eqline('0.200 mol × 2 = 0.400 mol Na⁺')}</li></ol></div>
      <div class="ydw" id="s19-yd" data-label="you do">
        <div class="qrow" id="s19-yq"><div class="card" data-zoom="none"><p>Show each step with its units.</p></div><div class="timer"></div></div>
        <table class="tbl compact yd ydstack" id="s19-ydt" data-label="you do table"><tbody>
{ydr}
        </tbody></table>
      </div>
    </div>''',
 'The steps card is the deck\'s own. The page\'s §8.2.3: "The coefficients are mole ratios, as in Units 6 and 7. One mole of CaCl₂ gives one mole of Ca²⁺ and two moles of Cl⁻. That is three moles of ions." '
 'I do: the page\'s Watch we7. Ca²⁺: 0.500 mol × 1 = 0.500 mol; Cl⁻: 0.500 mol × 2 = 1.00 mol; in all 1.50 mol. Check: three ions per formula unit, 3 × 0.500 mol = 1.50 mol. We do: the page\'s Finish it we8, 0.200 mol × 2 = 0.400 mol Na⁺; its other half, said: with the 0.200 mol of SO₄²⁻, that is 0.600 mol of ions in all. '
 'You do: row 1 is the page\'s we5, K₃PO₄(s) → 3K⁺(aq) + PO₄³⁻(aq), 4 ions; phosphate stays whole; charges 3(+1) + (−3) = 0. Row 2 is the bank\'s u82-r7, 0.30 mol × 2 = 0.60 mol Cl⁻. Row 3 is the page\'s we9: Al³⁺ 0.150 × 2 = 0.300 mol; SO₄²⁻ 0.150 × 3 = 0.450 mol; in all 0.750 mol (slide 12\'s aluminum sulfate). '
 'The working breaks only after "=". While circulating, read the units, not only the numbers.',
 [dict(show='s19-steps',stage='s19-sim:ex/ido',focus='s19-steps',note='The three steps: write the ions from the formula, keeping polyatomic ions whole; multiply the moles of compound by each ion\'s number; check that the charges add to zero.'),
  dict(show=['s19-i','s19-i1'],stage='s19-sim:ex/ido',focus='s19-sim',note='I do. Think aloud: CaCl₂(s) → Ca²⁺(aq) + 2Cl⁻(aq). One Ca²⁺ and two Cl⁻ for each formula unit.'),
  dict(show=['s19-i2','s19-i3','s19-i4'],stage='s19-sim:ex/ido',note='Ca²⁺: 0.500 mol × 1 = 0.500 mol. Cl⁻: 0.500 mol × 2 = 1.00 mol. In all 1.50 mol of ions. Check: 3 × 0.500 mol = 1.50 mol; charges (+2) + 2(−1) = 0.'),
  dict(hide='s19-i1',show=['s19-w','s19-w1'],stage='s19-sim:ex/wedo',note='We do: sodium sulfate. Students say each step before the press: Na₂SO₄(s) → 2Na⁺(aq) + SO₄²⁻(aq); two Na⁺ for each formula unit, so multiply by 2.'),
  dict(show='s19-w2',note='0.200 mol × 2 = 0.400 mol Na⁺. With the 0.200 mol of SO₄²⁻, that is 0.600 mol of ions in all.'),
  dict(hide=['s19-sim','s19-steps','s19-i','s19-w'],show=['s19-yd','s19-yq','s19-ydt','s19-f1','s19-f2','s19-f3'],cls={'s19':'yd'},focus='s19-ydt',note='You do: three tasks in the notebook, one per row. Each row has a frame. Read the three rows aloud.'),
  dict(timer=240,label='timer 4 min',note='Four minutes of silent work. Circulate and read the units. Hints: row 1, phosphate stays whole; row 2, how many Cl⁻ in one CaCl₂? Row 3, find each ion, then add.'),
  dict(show='s19-a1',hide='s19-f1',note='K₃PO₄(s) → 3K⁺(aq) + PO₄³⁻(aq): 4 ions. Charges: 3(+1) + (−3) = 0.'),
  dict(show='s19-a2',hide='s19-f2',note='0.30 mol × 2 = 0.60 mol Cl⁻: each CaCl₂ gives two chloride ions.'),
  dict(show='s19-a3',hide='s19-f3',note='Al³⁺: 0.150 mol × 2 = 0.300 mol. SO₄²⁻: 0.150 mol × 3 = 0.450 mol. In all 0.750 mol: five ions per formula unit, 5 × 0.150 mol.')]))
# ---------- 20 checkpoint routine
steps = [('Think · 30 s','alone, no talking'),('Talk · 60 s','tell your partner, then listen'),('Write · 90 s','use the sentence frames'),('Self-check','did you name the ions, and say whether they can move?'),('Compare','read the sample and fix one line')]
sr = '\n'.join(f'        <li id="s20-s{k+1}"><b class="lbl">{a}</b><span>{b}</span></li>' for k,(a,b) in enumerate(steps))
S.append(slide('s20','t-routine','Checkpoint routine','Checkpoint','Objectives 8.2.2 to 8.2.4',f'''    <div class="card prompt"><p>Each checkpoint uses five steps.</p></div>
    {rail('s20')}
    <ol class="steprows">
{sr}
    </ol>''',
 'Routine for slides 21 to 23: think 30 s, talk 60 s, write 90 s, self-check, compare, as Units 6 and 7 and Lesson 8.1. The self-check adds the thread: "Did you name the ions, and say whether they can move?"',
 [dict(note='Explain that the routine repeats for each question.')]+
 [dict(cls=dict([(f's20-r{j+1}','done') for j in range(k)]+[(f's20-s{j+1}','') for j in range(k)]+[(f's20-r{k+1}','now'),(f's20-s{k+1}','now')]),label=['think','talk','write','self-check','compare'][k],note=n) for k,n in enumerate(['Think: silent, no pencils.','Talk: partner A first, then partner B.','Write: the sentence frames and word bank stay on screen.','Self-check: tick each criterion you met. Did you name the ions, and say whether they can move?','Compare: read the sample answer and fix one line.'])]))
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
          dict(show=f'{p}-check',cls={f'{p}-r3':'done',f'{p}-r4':'now'},note='Students tick each criterion they met and fix one line. Did they name the ions, and say whether they can move?'),
          dict(show=f'{p}-sample',hide=f'{p}-pr',cls={f'{p}-r4':'done',f'{p}-r5':'now'},note='The question steps back for the sample (the 35-word budget). ' + notes[1])]
    return slide(sid,'t-routine',title,'Checkpoint',ref,body,'Routine: think 30 s, talk 60 s, write 90 s, self-check, compare. The question stays on screen until the sample.',fr)
S.append(checkpoint('s21','Checkpoint 1','Objective 8.2.2',
  'Solid salt does not conduct. Salt water does. Explain with particles.',
  'Read the question. What is solid salt made of?',
  [f'Both are made of {GAP}.',f'In the solid, the ions {GAP}.',f'In salt water, the ions {GAP}, so they carry the current.'],
  ['ions','molecules','are held in place','can move','electrons'],
  ['ions in both?','ions held in place in the solid?','ions that can move in salt water?'],
  'Both are made of ions. In the solid, the ions are held in place. In salt water, the ions can move, so they carry the current.',
  ['Read the prompt aloud. Ask: what did the cell show on slide 10, switched on?','Compare with the sample. The bank\'s u82-r5: "Both are made of Na⁺ and Cl⁻ ions. Only ions that can move carry a current." (slides 9 and 10).'],
  '"the solid has no ions" (the bank\'s u82-r5 wrong answer) and electrons moving through the water (' + mis(2) + ')'))
S.append(checkpoint('s22','Checkpoint 2','Objective 8.2.3',
  'A student says CaCl₂ gives two particles in water, like NaCl. Use equations to explain the error.',
  'Read the question. How many ions does one NaCl give?',
  [f'{EQ("NaCl(s) → Na⁺(aq) +")} {GAP}.',f'{EQ("CaCl₂(s) →")} {GAP} + {GAP}.',f'So one CaCl₂ gives {GAP} ions, and one NaCl gives {GAP}.'],
  ['Cl⁻(aq)','2Cl⁻(aq)','Ca²⁺(aq)','two','three'],
  ['both equations, with state symbols?','three ions for CaCl₂?','two ions for NaCl?'],
  EQ('NaCl(s) → Na⁺(aq) + Cl⁻(aq).') + ' ' + EQ('CaCl₂(s) → Ca²⁺(aq) + 2Cl⁻(aq).') + ' So one CaCl₂ gives three ions, and one NaCl gives two.',
  ['Read the prompt aloud. Ask: what does the 2 in CaCl₂ mean (slide 11)?','Compare with the sample. The page\'s we4: "3 ions: one Ca²⁺ and two Cl⁻"; check the charges, (+2) + 2(−1) = 0 (slides 11 and 12).'],
  '"two particles, like NaCl" (' + mis(5) + ') and "Cl₂⁻", one ion of two atoms'))
S.append(checkpoint('s23','Checkpoint 3','Objective 8.2.4',
  'A student says a strong electrolyte is a concentrated solution. Use the data to explain the error.',
  'Read the question. What do “strong” and “concentrated” each tell?',
  [f'Strong means {GAP} of the substance forms ions.',f'Concentrated means {GAP} of it is in each liter.',f'At 20 °C, 5% acetic acid reads {GAP} mS/cm. More dilute salt water reads {GAP}.'],
  ['all or almost all','a small fraction','much','1.2','8.2'],
  ['what fraction forms ions?','how much is in each liter?','both readings, with the unit?'],
  'Strong means all or almost all of the substance forms ions. Concentrated means much of it is in each liter. At 20 °C, 5% acetic acid reads 1.2 mS/cm. More dilute salt water reads 8.2.',
  ['Read the prompt aloud. Ask: on slide 18, which solution was more concentrated, and which read higher?','Compare with the sample. The anticipation guide\'s ag5: "Concentration matters too." At 20 °C, 0.010 M potassium chloride reads 1.28 mS/cm, while 10% acetic acid, about 170 times as concentrated, reads 1.5 (slide 18).'],
  '"strong means a lot of it" (' + mis(4) + ')'))
# ---------- 24 predictions and exit ticket
def pa(p, n, q, letter, right, reason, lab, extra=''):
    qp = f'<p class="q">{q}</p>' if q else ''
    return f'''      <div class="card check done" id="{p}" data-label="{lab}" data-mode="none"><p class="tag">Question {n}</p>{qp}<ol class="opts" data-lay="row"><li class="opt right"><b>{letter}</b><span>{right}</span></li></ol>{extra}<p class="reason">{reason}</p></div>'''
SELF = ['moving ions','few ions in distilled water','many ions in seawater','number, charge, speed']
BANK24 = ['moving ions','electrons','few ions','many dissolved ions','charges','speeds','water molecules']
S.append(slide('s24','t-routine t-exit','Predictions and exit ticket','Exit ticket','Objectives 8.2.1 to 8.2.4',f'''    <div class="stack">
      <div class="phaseA" id="s24-A" data-label="answers">
        <div class="stack">
{pa('s24-p1',1,Q1,'B',QO[1],'Pure water is calculated to read about 0.055 µS/cm. Its few ions barely conduct.','answer 1')}
{pa('s24-p2',2,Q2,'A',QO[0],EQ('CaCl₂(s) → Ca²⁺(aq) + 2Cl⁻(aq)') + ': three ions.','answer 2')}
{pa('s24-p3',3,Q3,'B',QO[1],'At 20 °C, dilute KCl read 1.28 mS/cm. Concentrated acetic acid read 1.5.','answer 3')}
        </div>
        <p class="handsup">Hands up if you predicted this.</p>
      </div>
      <div class="phaseB" id="s24-B" data-label="exit ticket">
        <div class="card prompt reg dq"><p>{DQ}</p></div>
        <ol class="rail"><li id="s24-r1">Claim</li><li id="s24-r2">Evidence</li><li id="s24-r3">Reasoning</li><li id="s24-r4">Self-check</li><li id="s24-r5">Sample</li></ol>
        <div class="rt-main">
          <div class="acc">
            <div class="card phase" id="s24-fr" data-label="claim"><p class="tag">Write</p><ol class="frames">
              <li id="s24-f1">In a solution, the current is carried by {GAP}.</li>
              <li id="s24-f2" data-label="evidence">Distilled water reads about 1 µS/cm, because it has {GAP}.</li>
              <li id="s24-f3">Seawater reads about 53,100 µS/cm, because {GAP}.</li>
              <li id="s24-f4" data-label="reasoning">A reading depends on how many ions there are, their {GAP} and <span class="nw">their {GAP}.</span></li>
            </ol>
            <p class="bank" id="s24-bank"><b>Word bank:</b> ''' + ' '.join(f'<span>{b}</span>' for b in BANK24) + f'''</p></div>
            <div class="card" id="s24-check" data-label="self-check"><p class="tag">Self-check: did you write</p><p class="chips">{''.join(f'<span class="chip"><span class="line">{c}</span></span>' for c in SELF)}</p></div>
            <div class="card reg" id="s24-sample" data-label="sample, first part"><p class="tag">Sample, first part</p><p>In a solution, the current is carried by moving ions. Distilled water reads about 1 µS/cm, because it has very few ions.</p></div>
            <div class="card reg" id="s24-sample2" data-label="sample, second part"><p class="tag">Sample, second part</p><p>Seawater reads about 53,100 µS/cm, because it holds many dissolved ions. A reading depends on how many ions there are, their charges and their speeds.</p></div>
          </div>
          <div class="timer"></div>
        </div>
      </div>
    </div>''',
 'Predictions from slide 4 come back first; students check their letters. The reasons are the anticipation guide\'s own feedback, cut: ag1 "Pure water barely conducts: about 0.055 µS/cm, calculated from its own few ions."; ag4 "CaCl₂(s) → Ca²⁺(aq) + 2Cl⁻(aq): one calcium ion and two chloride ions."; ag5 "At 20 °C, 0.010 M potassium chloride, a strong electrolyte, reads 1.28 mS/cm, while 10% acetic acid, a weak one about 170 times as concentrated in moles per liter, reads 1.5." '
 'Then the exit ticket on the driving question, which stays on screen throughout: claim, evidence, reasoning. The frames are built from the page\'s Summarize starters. Collect the exit tickets.',
 [dict(show=['s24-A','s24-p1'],note='Question 1 again: pure water is a good conductor of electricity. Answer 1: B, disagree: pure water reads about 0.055 µS/cm (slide 10). Hands up if you predicted it. Compare with the counts from slide 4.'),
  dict(hide='s24-p1',show='s24-p2',note='Question 2 again: one formula unit of CaCl₂ gives three ions. Answer 2: A, agree (slide 11).'),
  dict(hide='s24-p2',show='s24-p3',note='Question 3 again: a strong electrolyte\'s solution always conducts better than a weak one\'s. Answer 3: B, disagree: dilute KCl read 1.28 mS/cm, concentrated acetic acid 1.5 (slide 18).'),
  dict(hide='s24-A',show=['s24-B','s24-fr','s24-f1'],cls={'s24-r1':'now'},note='Exit ticket on the driving question. Claim first: what carries the current in a solution?'),
  dict(show=['s24-f2','s24-f3'],cls={'s24-r1':'done','s24-r2':'now'},note='Evidence: distilled water and seawater, the launch\'s readings (slides 3 and 8).'),
  dict(show='s24-f4',cls={'s24-r2':'done','s24-r3':'now'},timer=180,label='write 3 min',note='Reasoning: number, charge and speed (slide 17). Three minutes of writing.'),
  dict(show='s24-check',cls={'s24-r3':'done','s24-r4':'now'},note='Self-check with the four chips: moving ions; few ions in distilled water; many ions in seawater; number, charge, speed.'),
  dict(show='s24-sample',cls={'s24-r4':'done','s24-r5':'now'},note='Compare the claim and the first evidence with the sample.'),
  dict(hide=['s24-fr','s24-check','s24-sample'],show='s24-sample2',note='Compare the rest with the sample; the second card replaces the first. Collect the tickets.')]))
# ---------- 25 rate your learning
T = [('8.2.1','classify a substance as an electrolyte or a nonelectrolyte.','slides 6 to 8'),('8.2.2','explain why moving ions carry a current.','slides 9 and 10'),
     ('8.2.3','write a dissociation equation, and count the ions and their moles.','slides 11, 12, 15'),('8.2.4','tell strong from weak, and strong from concentrated.','slides 16 to 18')]
rt = '\n'.join(f'        <li id="s25-t{k+1}"><span><b class="mono lbl">{a}</b> {b}</span><span class="rev small">Review: {c}</span></li>' for k,(a,b,c) in enumerate(T))
S.append(slide('s25','t-routine','Rate your learning','Reflect','All objectives',f'''    <div class="scale lbl"><span>1 finger: not yet</span><span>2 fingers: almost</span><span>3 fingers: I can teach it</span></div>
    <p class="tag">I can</p>
    <ol class="rate">
{rt}
    </ol>''',
 'Fingers 1 to 3 for each target. Students below 3 revisit the review slides named on the right, then the missions.',
 [dict(note='Explain the scale: 1 not yet, 2 almost, 3 I can teach it.')]+
 [dict(cls=dict([(f's25-t{j+1}','') for j in range(k)]+[(f's25-t{k+1}','now')]),label=f'target {k+1}',note=f'Fingers for target 8.2.{k+1}. Note who shows 1 and point to the review slides.') for k in range(4)]))
# ---------- 26 next
S.append(slide('s26','t-summary tnext','Next','Next','Missions 8.2',f'''    <div class="mrow m3">
      <div class="mission card">{use('ic-m1','Icon: a meter with its probe','',vb='0 0 160 120')}<b>Read the meter</b><span>6 samples</span></div>
      <div class="mission card">{use('ic-m2','Icon: a formula unit and its ions','',vb='0 0 160 120')}<b>Count the ions</b><span>4 cases</span></div>
      <div class="mission card">{use('ic-m3','Icon: three beakers: ions, a few ions, whole molecules','',vb='0 0 160 120')}<b>Strong, weak or none</b><span>4 cases</span></div>
    </div>
    <div class="card"><p class="big">Next: Lesson 8.3 asks how much of a solute water can hold.</p></div>''',
 'Missions for Lesson 8.2: Read the meter (6 samples: distilled water, sugar water, 0.0500 M sodium chloride, the river at Goliad, 0.010 M hydrochloric acid in a teacher demonstration, seawater), Count the ions (4 cases: NaCl, CaCl₂, Na₂SO₄, Al₂(SO₄)₃), Strong, weak or none (4 cases). The page\'s Next: "Missions for Lesson 8.2: Read the meter, Count the ions, and Strong, weak or none. Lesson 8.3 then asks how much of a solute water can hold."',
 [dict(note='Point to the three missions. Next: Lesson 8.3 asks how much of a solute water can hold.')]))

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
assert '\u2026' not in html and '...' not in html
open(OUT, 'w', encoding='utf-8').write(html)
# budget.json: each slide's minutes, the sum of its frames' t (B11)
BUD = {k: round(sum(v), 3) for k, v in TIMES.items()}
open(os.path.join(os.path.dirname(__file__), 'budget.json'), 'w', encoding='utf-8').write(json.dumps(BUD) + '\n')
P1, P2 = sum(BUD[f's{i:02d}'] for i in range(1, 14)), sum(BUD[f's{i:02d}'] for i in range(14, 27))
assert abs(P1 - 46.5) < 1e-9 and abs(P2 - 46.5) < 1e-9, (P1, P2)
print('slides:', len(S))
