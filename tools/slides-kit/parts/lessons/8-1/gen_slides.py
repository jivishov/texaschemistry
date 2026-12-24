# Generates slides.html: the 26 slides of Lesson 8.1, Water as a solvent (workshop/plan/8-1.md revision 2, section 5). Run by build.py
# 8 1. Helpers copied and adapted from parts/lessons/7-1/gen_slides.py (7.1's pattern; lessons never import each other).
# Each animation is placed only in the rooms the scratch bench gives its stage (gen_scratch.py ROOMS): the hook; the launch with its band;
# a wide concept slide's picture over its band b<C><M> (C caption-row lines, M model-caption lines); slide 13's summary column; slide
# 19's column. A card, a rule card, a prediction with no picture or a check covers the picture area (pcover; a check pchk), one at a time.
import json, os, re, html as H
OUT = os.path.join(os.path.dirname(__file__), 'slides.html')
def js(v): return json.dumps(v, ensure_ascii=False)
# minutes per frame (RULES 9); each slide sums to the plan's minutes; budget.json holds the sums (period 1 46.5, period 2 46.25)
TIMES = {
 's01':[0.5], 's02':[0.25,0.5,0.5,0.25,0.5,0.5], 's03':[0.5,0.25,0.5,0.25,0.5,1.5], 's04':[0.5,0.75,0.75], 's05':[0.4,0.4,0.45,0.45,0.45,0.45,0.4],
 's06':[0.25,0.5,0.5,0.75,0.25,0.5,0.75,0.5], 's07':[0.4,0.3,0.3,0.6,0.4,0.9,0.6,0.5], 's08':[0.4,0.4,0.5,0.5,0.5,0.75,0.8,0.65],
 's09':[0.4,0.5,0.6,0.6,0.7,0.4,0.7,0.6], 's10':[0.5,0.5,0.5,0.5,0.25,0.5,0.5,0.7,0.55], 's11':[0.5,0.4,0.6,0.5,0.6,0.6,0.5,0.7,0.6],
 's12':[0.3,0.5,0.4,0.4,0.5,0.4,0.4,0.5,0.4,0.7,0.5], 's13':[0.3,0.3,0.4,0.3,0.4,1.8],
 's14':[0.25,1.5,0.25,0.25,0.25], 's15':[0.4,0.5,0.5,0.6,0.6,0.9,0.7,0.55], 's16':[0.3,0.4,0.4,0.6,0.3,0.4,0.4,0.6,0.7,0.5,0.25,0.4],
 's17':[0.3,0.4,0.4,0.4,0.4,0.6,0.55,0.7,0.5], 's18':[0.3,0.4,0.4,0.5,0.9,0.6,0.65,0.5], 's19':[0.25,0.4,0.5,0.4,0.45,0.25,4.0,0.25,0.25,0.25],
 's20':[0.5,0.1,0.1,0.1,0.1,0.1], 's21':[0.2,0.5,1,1.5,0.025,0.025], 's22':[0.2,0.5,1,1.5,0.025,0.025], 's23':[0.2,0.5,1,1.5,0.025,0.025],
 's24':[0.5,0.25,0.25,0.5,0.25,3,0.25,0.25,0.25], 's25':[0.3,0.3,0.3,0.3,0.3], 's26':[0.5]}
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
UNITS = r'g/mL|mL|g|pm|ft|miles|°C|min|s'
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
def bank(xs): return '<p class="bank"><b>Word bank:</b> ' + ' '.join(f'<span>{b}</span>' for b in xs) + '</p>'
# the blueprint's misconceptions and their corrections (lesson sheet; the blueprint's words), for the notes
MIS = {1: ('"When salt dissolves, it disappears or turns into water."', 'The mass stays: 100.0 g + 10.0 g = 110.0 g, and the salt comes back when the water evaporates.'),
       2: ('"Dissolving and melting are the same thing."', 'Salt melts at 801 °C; in room-temperature water its ions leave because water pulls them away.'),
       3: ('"Water is polar because it contains hydrogen and oxygen."', 'Polar bonds and a bent shape are both needed; CO₂ is straight and nonpolar.'),
       4: ('"Water molecules attach the same way to every ion."', 'O ends toward a positive ion, H ends toward a negative ion.'),
       5: ('"Sugar dissolves by breaking into ions, like salt."', 'Whole molecules, held by hydrogen bonds; sugar water does not conduct.'),
       6: ('"Mixing 50 mL of one liquid with 50 mL of another always gives 100 mL."', 'Ethanol and water give about 96.5 mL at 20 °C.')}
def mis(n): return f'Misconception {n} (the blueprint): {MIS[n][0]} Its correction: {MIS[n][1]}'
SAFE = '"hexane is flammable and its vapor is harmful, and iodine stains and irritates: both are handled only by a teacher, in a fume hood."'
# the word and mission icons (lesson sprite, new); colors as the legend: atoms in their element's color with an --ink outline, partial
# charges --dplus and --dminus, the fills --solvent, --solute and --npliq
def at(x, y, r, k): return f'<circle cx="{x}" cy="{y}" r="{r}" class="f-{k} k-ink" stroke-width="3"/>'
def wat(x, y, k=1.0, up=False):
    # a small water molecule: O at (x, y), its H atoms below (or above)
    s = -1 if up else 1
    return at(round(x-17*k, 1), round(y+13*k*s, 1), round(9*k, 1), 'h') + at(round(x+17*k, 1), round(y+13*k*s, 1), round(9*k, 1), 'h') + at(x, y, round(13*k, 1), 'o')
BEAK = lambda x, y, w, h, cls: f'<path d="M{x} {y+h*0.28:.0f}h{w}v{h*0.62:.0f}q0 {h*0.1:.0f} -8 {h*0.1:.0f}h-{w-16}q-8 0 -8 -{h*0.1:.0f}Z" class="{cls}"/><path d="M{x} {y}v{h*0.9:.0f}q0 {h*0.1:.0f} 8 {h*0.1:.0f}h{w-16}q8 0 8 -{h*0.1:.0f}v-{h*0.9:.0f}" fill="none" class="k-ink" stroke-width="4"/>'
SPRITE = '''<svg class="sprite" aria-hidden="true" style="position:absolute;width:0;height:0;overflow:hidden"><defs>
<symbol id="ic-next" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M48 30v40l32-20Z" class="f-acc"/></symbol>
<symbol id="ic-back" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M72 30v40L40 50Z" class="f-acc"/></symbol>
<symbol id="ic-blank" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><rect x="34" y="30" width="52" height="34" rx="4" class="f-ink"/><path d="M52 74h16" class="k-ink" stroke-width="5" stroke-linecap="round"/></symbol>
<symbol id="ic-start" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M30 34v-8h10M90 34v-8H80M30 66v8h10M90 66v8H80" fill="none" class="k-acc" stroke-width="5" stroke-linecap="round"/><path d="M52 38v24l20-12Z" class="f-acc"/></symbol>
<symbol id="ic-soln" viewBox="0 0 160 120">''' + BEAK(36, 10, 88, 100, 'f-solv') + ''.join(f'<circle cx="{x}" cy="{y}" r="5" class="f-solu k-ink" stroke-width="2"/>' for x, y in [(54,54),(80,48),(106,56),(62,76),(92,74),(76,96),(108,92),(50,96)]) + '''</symbol>
<symbol id="ic-solvent" viewBox="0 0 160 120">''' + BEAK(36, 10, 88, 100, 'f-solv') + '''</symbol>
<symbol id="ic-solute" viewBox="0 0 160 120"><path d="M96 74l52-30" class="k-metal" stroke-width="9" stroke-linecap="round"/><ellipse cx="62" cy="80" rx="50" ry="17" class="f-metal k-ink" stroke-width="3"/>''' + ''.join(f'<rect x="{x}" y="{y}" width="18" height="15" class="f-solu k-ink" stroke-width="2.5"/>' for x, y in [(26,62),(44,62),(62,62),(80,62),(35,47),(53,47),(71,47),(53,32)]) + '''</symbol>
<symbol id="ic-aq" viewBox="0 0 160 120">''' + BEAK(36, 10, 88, 100, 'f-solv') + '''<text x="80" y="84" text-anchor="middle" font-size="38" font-weight="700" class="f-ink">(aq)</text></symbol>
<symbol id="ic-part" viewBox="0 0 160 120"><circle cx="46" cy="60" r="34" class="f-dp"/><text x="46" y="73" text-anchor="middle" font-size="36" font-weight="700" class="f-on">δ+</text><circle cx="114" cy="60" r="34" class="f-dm"/><text x="114" y="73" text-anchor="middle" font-size="36" font-weight="700" class="f-on">δ−</text></symbol>
<symbol id="ic-polar" viewBox="0 0 160 120">''' + wat(80, 44, 2.0) + '''</symbol>
<symbol id="ic-hb" viewBox="0 0 160 120">''' + wat(34, 46, 1.35) + '<path d="M70 66h30" class="k-muted" stroke-width="5" stroke-dasharray="7 6"/>' + wat(122, 62, 1.35) + '''</symbol>
<symbol id="ic-hyd" viewBox="0 0 160 120">''' + at(80, 60, 15, 'na') + wat(80, 26, .85, True) + wat(80, 94, .85) + ''.join(at(80+q*37, 60, 11, 'o') + at(80+q*54, 48, 8, 'h') + at(80+q*54, 72, 8, 'h') for q in (-1, 1)) + '''</symbol>
<symbol id="ic-m1" viewBox="0 0 160 120">''' + BEAK(14, 14, 62, 90, 'f-solv') + '''<path d="M92 40h52M92 60h52M92 80h34" class="k-ink" stroke-width="6" stroke-linecap="round"/></symbol>
<symbol id="ic-m2" viewBox="0 0 160 120">''' + BEAK(10, 16, 60, 88, 'f-solv') + BEAK(90, 16, 60, 88, 'f-np8') + '''</symbol>
<symbol id="ic-m3" viewBox="0 0 160 120">''' + at(44, 60, 17, 'na') + at(116, 60, 25, 'cl') + wat(44, 18, .8, True) + wat(44, 102, .8) + '''</symbol>
</defs></svg>'''

S = []
DQ = 'Water is made of small molecules with no overall charge. How does it pull apart a crystal held together by charges?'
# ---------- 1 cover
S.append(slide('s01','t-cover','Water as a solvent','Lesson 8.1','Reading §8.1',f'''    <div class="card dq reg"><p class="tag">Driving question</p><p>{DQ}</p></div>
    <div class="r800">
      <div class="key">{use('ic-next','Next button')}<b>Next</b><span>next step</span></div>
      <div class="key">{use('ic-back','Back button')}<b>Back</b><span>one step back</span></div>
      <div class="key">{use('ic-blank','Blank button')}<b>Blank</b><span>zoom part by part<br>twice fast: blank</span></div>
      <div class="key">{use('ic-start','Start button')}<b>Start</b><span>full screen</span></div>
    </div>''',
 '<b>Driving question.</b> The page\'s own two sentences, word for word. The blueprint\'s long form gives the scene: rock salt under Grand Saline in East Texas, its top about 213 ft down, thought to reach nearly 4 miles down, mined since 1931. Slide 3 shows the scene; slides 11 and 12 answer the question; the exit ticket (slide 24) argues it. '
 '<b>Order.</b> Unit 8\'s first lesson: 8.1 water as a solvent; 8.2 which solutions conduct; 8.3 how much dissolves; 8.4 how fast it dissolves; 8.5 which solids form; 8.6 concentration. '
 '<b>Periods.</b> Two periods. Period 1 (slides 1 to 13): the parts of a solution, water\'s shape and charge, hydrogen bonds, water around ions (objectives 8.1.1 and 8.1.2 and the salt half of 8.1.3). '
 'Period 2 (slides 14 to 26): sugar, like dissolves like, mass and volume, I do, we do, you do, the checkpoints and the exit ticket. Period 1 ends at slide 13; period 2 starts at slide 14 with the warm-up. '
 '<b>What comes first.</b> This deck assumes Unit 4 (ions, electronegativity, polar bonds, hydrogen bonding), Unit 6 (state symbols) and Unit 1 (homogeneous mixtures). '
 '<b>Models.</b> Every particle picture is a model or a sketch, and its caption says what it leaves out. Atom colors show the element, not the charge: a ring and a sign show an ion\'s charge, a δ badge shows a partial charge. '
 '<b>Safety for the whole deck</b> (the page\'s 1(C)): ' + SAFE + ' Ethanol is flammable. Nothing in the laboratory is tasted: sweet tea is a kitchen example. The deck shows drawings only. '
 '<b>Honors.</b> The page\'s Honors box ("Why water weakens the pull between ions") is in slide 12\'s notes only: never on screen, never assessed. '
 '<b>Boundaries.</b> No saturation (8.3), no rate of dissolving (8.4), no solubility rules (8.5), no molarity (8.6), no energy of dissolving (Unit 10). '
 '<b>Sources.</b> OpenStax Chemistry 2e 3.3, 10.1 and 11.1; NIST; Kumar, Schmidt and Skinner 2007 (hydrogen bonds in the liquid); Mähler and Persson 2012 and Powell and others 1988 (the water around the ions); Shannon 1976 (ionic radii); NBS C440 and Circular 19; CRC; USGS; Handbook of Texas. '
 '<b>Clicker.</b> Logitech R800: Next = PageDown, Back = PageUp (while zoomed: exit the zoom), Start/stop = F5 then Escape, Blank = period. Blank zooms one part of the slide per press, animation first; '
 'the press after the last part exits; two fast presses on an unzoomed slide blank the screen. Mouse: click an option to mark it right or wrong; click the slide number or the section label for the slide list. '
 'Laptop: N notes, O overview, T theme, Ctrl+P run-sheet.',
 [dict(note='Two periods. Read the driving question aloud; students copy it. Show the four clicker buttons once, so a zoom or a blank screen is on purpose.')]))
# ---------- 2 hook: many small pulls (the deck's own everyday model; no chemistry; plan call 4)
HL = [('A car is stuck in the mud. One person has a rope.', None), ('One person pulls. The car does not move.', 'one person pulls'),
      ('Now eight people pull together. What will happen?', 'predict'), ('Eight people. Each pull is small.', 'eight people'),
      ('The small pulls add up. The car comes out.', 'pull')]
S.append(slide('s02','t-hook','A car in the mud','Hook','Reading §8.1 (an everyday model)',f'''    {sim('s02-sim','haul','A car stuck in the mud with a rope: one person pulls and the car does not move; then eight people pull on the same rope and the car rolls out of the mud.')}
    <div class="stack card band">
''' + '\n'.join(f'      <p class="line" id="s02-l{k}"{(" data-label=" + js(l)) if l else ""}>{t}</p>' for k, (t, l) in enumerate(HL)) + '''
      <div class="anl" id="s02-an" data-label="an everyday model"><p class="tag">An everyday model</p><p class="anlt">Many small pulls can move what one pull cannot.</p></div>
    </div>''',
 'No chemistry yet: the deck\'s own everyday model (plan call 4; the reading has no analogy). One small pull does nothing; eight small pulls together move the car. '
 'Slide 11 returns to it: many water molecules pull on one ion. Do not say so here. The prediction is easy on purpose: an entry for every student. The model\'s limit, for a question: people choose to pull; particles attract because of their charges.',
 [dict(show='s02-l0',stage='s02-sim:one/still',focus='s02-sim',note='A car stuck in the mud; one person holds a rope. Ask: who has seen this? What do people do?'),
  dict(hide='s02-l0',show='s02-l1',stage='s02-sim:one',note='One person pulls. The rope is tight, but the car does not move.'),
  dict(hide='s02-l1',show='s02-l2',note='Prediction: now eight people pull together. What will happen? Collect two answers; do not judge.'),
  dict(hide='s02-l2',show='s02-l3',stage='s02-sim:many/still',note='Eight people on the same rope, at rest. Each one pulls no harder than the first person did.'),
  dict(hide='s02-l3',show='s02-l4',stage='s02-sim:many',note='They pull together: the car rolls out. The prediction\'s answer.'),
  dict(hide='s02-l4',show='s02-an',note='An everyday model: many small pulls can move what one pull cannot. Students write the sentence; they will use it on slide 11.')]))
# ---------- 3 launch: salt from under Texas
LL = [('Under Grand Saline, Texas, lies a huge body of rock salt.<br>People have mined it since 1931.', None),
      ('Take a spoonful of that rock. Stir it into water.', 'a spoonful'), ('What will you see after a minute?', 'predict'), ('The salt seems to be gone.', 'after a minute')]
S.append(slide('s03','t-launch','Salt from under Texas','Launch','Reading §8.1 opener',f'''    {sim('s03-sim','mine','An illustration, not to scale: the ground cut open, a tall body of rock salt under soil and rock; labels: top of the salt about 213 feet down, mine rooms about 700 feet down, salt thought to reach nearly 4 miles down. Then a glass of water with a spoonful of salt on its bottom; then the salt can no longer be seen.')}
    <div class="card band fband" id="s03-band"><div class="stack">
''' + '\n'.join(f'      <p class="line" id="s03-l{k}"{(" data-label=" + js(l)) if l else ""}>{t}</p>' for k, (t, l) in enumerate(LL)) + f'''
    </div>
    {mcaps('s03-sim', [0], 's03-band')}</div>
    <div class="card dq reg" id="s03-dq" data-label="driving question"><p>{DQ}</p></div>
    <div class="qrow" id="s03-st" data-label="write 60 s"><div><ol class="frames"><li>I think water can take the salt apart because {GAP}.</li></ol>{bank(["pull","charge","ends","crystal"])}</div><div class="timer"></div></div>''',
 'The page\'s opener: "Under Grand Saline in East Texas lies a huge body of rock salt. It starts about 213 ft down. It may go down nearly 4 miles. People have mined it since 1931. The salt is solid rock. Its ions hold each other tightly. Yet a spoonful stirred into water seems to be gone in about a minute. Water molecules have no overall charge. Yet water takes the crystal apart." '
 'The depths are "about" and "thought to" (USGS; the Handbook of Texas for the mine): keep the hedges when you read them. The drawing is not to scale; the zigzag is a break in it. '
 'Ask "Where did the salt go?" and do not resolve it. Listen for "it melted" (' + mis(2) + ') and "it disappeared" (' + mis(1) + ') The answers come on slides 11, 12 and 17.',
 [dict(show='s03-l0',stage='s03-sim:ground',focus='s03-sim',note='Under Grand Saline in East Texas lies a huge body of rock salt, its top about 213 ft down, thought to reach nearly 4 miles down. People have mined it since 1931. It is solid rock.'),
  dict(hide='s03-l0',show='s03-l1',stage='s03-sim:glass',note='Take a spoonful of that rock and stir it into a glass of water. The grains lie on the bottom.'),
  dict(hide='s03-l1',show='s03-l2',note='Prediction: what will you see after a minute? Collect two answers; do not judge.'),
  dict(hide='s03-l2',show='s03-l3',stage='s03-sim:gone',note='The salt seems to be gone. Ask: where did it go? Do not resolve. Listen for "it melted" and "it disappeared".'),
  dict(hide=['s03-sim','s03-band'],show='s03-dq',note='Read the driving question. Students copy it at the top of the notebook page.'),
  dict(show='s03-st',timer=60,note='Sixty seconds with the starter. Collect two answers; do not correct. Slides 11 and 12 answer the question; the exit ticket (slide 24) argues it.')]))
# ---------- 4 predict now (the page's anticipation guide ag1, ag3 and ag5 as A, B or C)
def pq(p, n, q, opts, lab):
    o = ''.join(f'<li class="opt"><b>{l}</b><span>{t}</span></li>' for l, t in zip('ABC', opts))
    return f'      <div class="card check" id="{p}" data-label="{lab}" data-mode="pick"><p class="tag">Question {n}</p><p class="q">{q}</p><ol class="opts col1" data-lay="col">{o}</ol></div>'
Q1 = 'Salt dissolves in water. What happens to the salt?'
Q2 = 'Sugar dissolves in water. What goes into the water?'
Q3 = 'Mix 50 mL of ethanol with 50 mL of water. What volume do you get?'
QO1 = ['It is destroyed.', 'It turns into water.', 'It is still there, spread through the water.']
QO2 = ['Whole sugar molecules', 'Ions, as with salt', 'Melted sugar']
QO3 = ['Exactly 100 mL', 'A little less than 100 mL', 'A little more than 100 mL']
S.append(slide('s04','t-routine pn','Predict now','Predict','Reading §8.1 Before you read',f'''    <div class="scale lbl"><span>A = 1 finger</span><span>B = 2 fingers</span><span>C = 3 fingers</span></div>
    <div class="pnq">
      <div class="stack top">
{pq('s04-q1',1,Q1,QO1,'question 1')}
{pq('s04-q2',2,Q2,QO2,'question 2')}
{pq('s04-q3',3,Q3,QO3,'question 3')}
      </div>
    </div>''',
 'No answers on this slide. Students keep their letters; slide 24 returns all three answers. The questions are the page\'s anticipation guide statements ag1, ag3 and ag5 as A, B or C; the options are the deck\'s own (the guide has statements only). '
 'ag2 ("A water molecule is polar simply because it contains oxygen and hydrogen.") is slide 9; ag4 ("Oil does not dissolve in water because oil molecules are nonpolar.") is slide 16.',
 [dict(show='s04-q1',note='Hands up: one finger A, two B, three C. Count and write the counts on the board. Do not react. A mouse click on an option only highlights it; there is no grading on this slide. Listen for "it is destroyed" (misconception 1).'),
  dict(hide='s04-q1',show='s04-q2',note='Count hands. Listen for "ions, as with salt" (misconception 5).'),
  dict(hide='s04-q2',show='s04-q3',note='Count hands. Listen for "exactly 100 mL" (misconception 6). Keep the three counts for slide 24.')]))
# ---------- 5 targets and words
W = [('ic-soln','solution','solución','a mixture that is the same all the way through'),
     ('ic-solvent','solvent','disolvente','the substance the others dissolve in'),
     ('ic-solute','solute','soluto','a substance dissolved in the solvent'),
     ('ic-aq','aqueous solution','solución acuosa','a solution with water as the solvent'),
     ('ic-part','partial charge','carga parcial','a charge smaller than an ion\'s, written δ+ or δ−'),
     ('ic-polar','polar molecule','molécula polar','a molecule with a partly negative end and a partly positive end'),
     ('ic-hb','hydrogen bonding','enlace de hidrógeno','a strong attraction between molecules; in water, from an H to an O'),
     ('ic-hyd','hydration','hidratación','water molecules surrounding a dissolved particle')]
WIC = {'ic-soln':'a beaker with solute spread through it','ic-solvent':'a beaker of water','ic-solute':'a spoonful of grains','ic-aq':'a beaker marked aq','ic-part':'two badges, delta plus and delta minus',
       'ic-polar':'a bent water molecule','ic-hb':'two water molecules joined by a dashed line','ic-hyd':'an ion with water molecules around it'}
wcs = [f'        <div class="wcard" id="s05-w{k+1}">{use(i,"Icon: "+WIC[i],vb="0 0 160 120")}<p class="t">{t}</p><p class="es">{es}</p><p class="m">{m}</p></div>' for k,(i,t,es,m) in enumerate(W)]
IC1 = [('8.1.1','name the solute and the solvent in a solution.'),('8.1.2','explain why water is polar, and describe its hydrogen bonds.'),('8.1.3','describe how water surrounds ions.')]
IC2 = [('8.1.3','describe how water surrounds sugar molecules.'),('8.1.4','use “like dissolves like” as a rule of thumb.'),('8.1.4','explain why masses add but volumes may not.')]
ican = lambda i, tag, lab, L: f'''      <div class="card" id="{i}" data-label="{lab}"><p class="tag">{tag}</p><ul class="ican">
''' + '\n'.join(f'        <li><b>{a}</b><span>{b}</span></li>' for a, b in L) + '</ul></div>'
LEG = ('<span><i class="i-cat">+</i>positive ion</span><span><i class="i-an">−</i>negative ion</span><span><i class="i-dp">δ+</i>partly positive</span><span><i class="i-dm">δ−</i>partly negative</span>'
       '<span class="lsw f8-solv">solvent</span><span class="lsw f8-solu">solute</span><span><i class="i-m">g</i>mass</span>'
       '<span><svg class="sw" viewBox="0 0 92 46" aria-hidden="true"><path d="M4 23h84" class="k-muted" stroke-width="5" stroke-dasharray="12 9"/></svg>attraction</span>')
S.append(slide('s05','t-words','Targets and words','Targets','Reading §8.1 Vocabulary',f'''    <div class="stack">
{ican('s05-ican','I can: period 1','targets, period 1',IC1)}
{ican('s05-ican2','I can: period 2','targets, period 2',IC2)}
''' + '\n'.join(f'''      <div class="words w2" id="s05-w{'abcd'[q]}" data-label="words {2*q+1} and {2*q+2}">
{chr(10).join(wcs[2*q:2*q+2])}
      </div>''' for q in range(4)) + f'''
    </div>
    <div class="legend" id="s05-leg" data-label="color code">{LEG}</div>''',
 'The Unit 8 color code, set by this deck: a positive ion red-orange with "+", a negative ion blue with "−" (as Units 4 to 6); a partial charge always shows the letter δ, δ+ orange and δ− teal (as Unit 4); the solvent a pale blue fill, the solute a pale sand fill, always with the word; mass brown (as Units 3, 5 and 6); attractions between particles a dashed line. Atom colors show the element, not the charge: O red, H white, C gray, Na violet, Cl green. '
 'Read "δ" as "delta". The eight words are the glossary\'s, each meaning cut to 14 words or fewer, with the Spanish cognates. Others said where they come up: homogeneous mixture (mezcla homogénea), state symbol (símbolo de estado), polar covalent bond (enlace covalente polar), crystal lattice (red cristalina), evaporation (evaporación), like dissolves like (lo semejante disuelve a lo semejante), density (densidad).',
 [dict(show='s05-ican',note='Read the three targets of period 1. Students copy 8.1.1 to 8.1.3. They rate themselves on slide 25.'),
  dict(hide='s05-ican',show='s05-ican2',note='Read the targets of period 2, 8.1.3 again and 8.1.4.'),
  dict(hide='s05-ican2',show='s05-wa',note='Choral reading: English term, then the Spanish cognate. Solution: a mixture that is the same all the way through. Solvent: the substance the others dissolve in.'),
  dict(hide='s05-wa',show='s05-wb',note='Solute: a substance dissolved in the solvent. Aqueous solution: a solution with water as the solvent.'),
  dict(hide='s05-wb',show='s05-wc',note='Partial charge: a charge smaller than an ion\'s, written δ+ or δ−. Read them "delta plus" and "delta minus". Polar molecule: a molecule with a partly negative end and a partly positive end.'),
  dict(hide='s05-wc',show='s05-wd',note='Hydrogen bonding: a strong attraction between molecules; in water, from an H atom of one to the O atom of another. Hydration: water molecules surrounding a dissolved particle.'),
  dict(show='s05-leg',note='Color code: an ion shows a full charge, + or −; a partial charge always shows the letter δ. Solvent and solute are pale fills with their words. A dashed line is an attraction, not a bond inside a molecule.')]))
# ---------- 6 solutions everywhere (wide; the beaker over b10; the rule card; the names; the card; the check alone)
S.append(slide('s06','t-concept wide','Solutions everywhere','Solutions','Reading §8.1.1',f'''    {sim('s06-sim','bench','A beaker of water and a spoonful of salt; then the salt stirred in, the salt water clear and the same all the way through, the spoon empty; then two names with lines into the beaker: solvent, water; solute, salt.')}
{band('s06-row','b10',caps('s06',[('Salt and water.','salt and water'),('After stirring, is the salt at the bottom, or everywhere?','predict'),
  ('The salt water looks the same all the way through.','stirred'),('Salt is the solute. Water is the solvent.','the names')]))}
{cover('s06-cv',rulecard('s06-rule',['A mixture that is the same all the way through is a solution.','The solvent is what the others dissolve in. There is usually most of it.','A solute is dissolved in the solvent.']),'rule')}
{cover('s06-cv2',card('s06-c1','Aqueous','When water is the solvent, the solution is aqueous.</p><p>The dissolved substance gets the symbol (aq).','aqueous'),'card')}
{cover('s06-cq',check('s06','What is an aqueous solution?',['Any liquid solution, whatever its solvent','A solution in which water is the solvent','A solution with a little water as a solute'],True,'B. Dissolved substances in it carry the state symbol (aq).','B',
  ['Many liquid solutions have other solvents. Aqueous means the solvent is water.','Right. Dissolved substances in it carry the state symbol (aq).','In an aqueous solution, water is the solvent, not a solute.']),'check','pcover pchk')}''',
 'The page\'s §8.1.1, "Solutions everywhere": "Unit 1 called salt water a homogeneous mixture. It is the same all the way through. No microscope shows salt grains in it. Chemists call this kind of mixture a solution. A solution has two kinds of parts. The solvent is what the others dissolve in. It is usually the part there is most of. A solute is a substance dissolved in the solvent." '
 '"When water is the solvent, the solution is aqueous. A dissolved substance gets the state symbol (aq), as in Unit 6." So (aq) belongs to the dissolved substance: NaCl(aq), not water(aq). '
 'The beaker is a drawing; it shows no particles. The check is u81-s1; the bank\'s fourth option, said: "A mixture of water and a solid that settles out" is not a solution, because a solution is the same all the way through.',
 [dict(show=['s06-sim','s06-row','s06-p0'],stage='s06-sim:parts/apart',focus='s06-sim',note='Salt and water: a spoonful of table salt beside a beaker of water.'),
  dict(show='s06-p1',note='Prediction: after stirring, is the salt at the bottom, or everywhere? Hands up for bottom, then everywhere. Count; do not judge.'),
  dict(show='s06-p2',stage='s06-sim:parts/mixed',note='The salt water looks the same all the way through. The prediction\'s answer: everywhere. No microscope shows grains of salt in it.'),
  dict(hide=['s06-sim','s06-row'],show=['s06-cv','s06-rule'],note='Students copy the rule card: solution, solvent, solute. "Usually": water stays the solvent even when more grams of sugar than of water are in it.'),
  dict(hide='s06-cv',show=['s06-sim','s06-row','s06-p3'],stage='s06-sim:parts/named',focus='s06-sim',note='Name the parts together: salt is the solute, water is the solvent.'),
  dict(hide=['s06-sim','s06-row'],show=['s06-cv2','s06-c1'],note='When water is the solvent, the solution is aqueous. The dissolved substance gets the state symbol (aq), as in Unit 6. Read "(aq)" as "aqueous".'),
  dict(hide='s06-cv2',show=['s06-cq','s06-check'],note='Hands up for A, B or C. The check stands alone.'),
  dict(show='s06-ans',hide='s06-q',cls={'s06-b':'right','s06-check':'done'},note='The question steps back for the answer line. ' + ans_note('B','a solution in which water is the solvent. Dissolved substances in it carry the state symbol (aq).',[('A','any liquid solution','many liquid solutions have other solvents, such as iodine in hexane; aqueous means the solvent is water.'),('C','a little water as a solute','in an aqueous solution, water is the solvent, not a solute.')]))]))
# ---------- 7 not only liquids (wide, no picture: the reading's table one row a press, the prediction under it; the check alone)
SR = [('Salt water','sodium chloride','water','liquid'),('Soda','carbon dioxide, sugar','water','liquid'),('Vinegar','acetic acid','water','liquid'),('Air','oxygen, argon','nitrogen','gas'),('Brass','zinc','copper','solid')]
srr = '\n'.join('          <tr>' + ''.join(f'<td><span class="tv" data-b="s07-t{k+1}"{f" data-label={js(r[0])}" if c == 0 else ""}>{x}</span></td>' for c, x in enumerate(r)) + '</tr>' for k, r in enumerate(SR))
S.append(slide('s07','t-concept wide','Not only liquids','Solutions','Reading §8.1.1',f'''    <div class="tlcol" id="s07-col">
      <table class="tbl sol" id="s07-tl" data-label="solutions table">
        <thead><tr><th>Solution</th><th>Solute or solutes</th><th>Solvent</th><th>State</th></tr></thead>
        <tbody>
{srr}
        </tbody>
      </table>
      {bigcard('s07-pr','Air is about 78% nitrogen, 21% oxygen and 0.9% argon. Which gas is the solvent?','predict')}
    </div>
{cover('s07-cq',check('s07','Brass is a solid solution of zinc in copper, with more copper than zinc. Which is the solvent?',['Copper','Zinc','Neither: a solid cannot be a solution'],True,'A. Copper is there in the larger amount. Zinc is dissolved in it.','A',
  ['Right. Copper is there in the larger amount. Zinc is dissolved in it.','Zinc is the solute. There is less of it.','A solution can be solid. Brass is the same all the way through.']),'check','pcover pchk')}''',
 'The page\'s table (§8.1.1), word for word, one row a press. "Solutions are not only liquids. Air is a solution of gases. Nitrogen is about 78% of it, so nitrogen is the solvent. Oxygen and argon are solutes. Brass is a solid solution: zinc dissolved in copper. A solute can start as a gas, like the carbon dioxide in soda. It can start as a liquid, like the acetic acid in vinegar." '
 'The percentages are by volume, for dry air. A common brass is about 70% copper and 30% zinc by mass. The check is u81-s2; the bank\'s fourth option, said: "Both, because brass is a compound" is wrong, because brass is a mixture whose makeup can vary. '
 'The bank\'s u81-r2 is the prediction\'s case, said: "Oxygen is the solvent, because it is the gas we breathe" is the wrong answer to listen for.',
 [dict(show=['s07-tl','s07-t1'],note='Read the row across: salt water, sodium chloride, water, liquid. Ask: which column names the part there is most of?'),
  dict(show='s07-t2',note='Soda: two solutes, carbon dioxide and sugar. The carbon dioxide started as a gas; it fizzes out when the bottle opens.'),
  dict(show='s07-t3',note='Vinegar: acetic acid, which started as a liquid, dissolved in water.'),
  dict(show='s07-pr',note='Prediction: air is about 78% nitrogen, 21% oxygen and 0.9% argon. Which gas is the solvent? Listen for "oxygen, because we breathe it".'),
  dict(hide='s07-pr',show='s07-t4',note='Air: nitrogen is the solvent, because there is most of it. Oxygen and argon are solutes. The state is gas.'),
  dict(hide='s07-col',show=['s07-cq','s07-check'],note='Hands up for A, B or C. The check stands alone; the table steps back.'),
  dict(show='s07-ans',hide='s07-q',cls={'s07-a':'right','s07-check':'done'},note='The question steps back for the answer line. ' + ans_note('A','copper is present in the larger amount, and zinc is dissolved in it.',[('B','zinc','zinc is the solute, present in the smaller amount.'),('C','neither','a solution can be solid; brass is the same all the way through.')])),
  dict(hide='s07-cq',show=['s07-col','s07-t5'],note='Brass completes the table: a solid solution, zinc in copper.')]))
# ---------- 8 a bent molecule with polar bonds (wide; the molecule over b21; the rule card; the check alone)
S.append(slide('s08','t-concept wide','A bent molecule with polar bonds','Polarity','Reading §8.1.2',f'''    {sim('s08-sim','mol','One large water molecule, ball and stick: an oxygen atom and two hydrogen atoms, bent at 104.5 degrees, each bond 95.8 picometers long; then the electronegativities, oxygen 3.44 and hydrogen 2.20; then an arrow beside each bond pointing toward the oxygen atom; then badges: delta minus at the oxygen end, delta plus at each hydrogen atom.')}
{band('s08-row','b21',caps('s08',[('One water molecule: one O atom, two H atoms, a bent shape.','the shape'),('Electronegativity tells how hard an atom pulls on shared electrons.','electronegativity'),
  ('Which atom gets more of the shared electrons?','predict'),('Oxygen pulls much harder. Each arrow points toward oxygen.','the pulls'),('The O atom is partly negative, δ−.<br>Each H atom is partly positive, δ+.','partial charges')]),'s08-sim')}
{cover('s08-cv',rulecard('s08-rule',['A polar bond shares electrons unevenly. Its atoms carry partial charges.','A partial charge is smaller than an ion\'s charge.']),'rule')}
{cover('s08-cq',check('s08','Which atom in a water molecule carries a partial negative charge, δ−?',['Each hydrogen atom','Neither: the molecule has no charge','The oxygen atom'],True,'C. Oxygen pulls the shared electrons toward itself.','C',
  ['The H atoms carry δ+. Oxygen pulls the shared electrons away from them.','It has no overall charge. But its charge is unevenly spread.','Right. Oxygen pulls the shared electrons toward itself.']),'check','pcover pchk')}''',
 'The page\'s §8.1.2, "A bent, polar molecule": "A water molecule is one O atom bonded to two H atoms. Each O–H bond is 95.8 pm long. The bonds meet at 104.5°. Oxygen pulls on shared electrons much harder than hydrogen. Their electronegativities are 3.44 and 2.20. So each bond is polar. The O atom gets a partial charge δ−. Each H atom gets δ+." '
 'Read "δ" as "delta" (its first time on screen in a sentence) and "pm" as "picometers". The 95.8 pm is for a single molecule; the angle is Unit 4\'s. The arrows point toward the atom that pulls harder, as Unit 4 draws them. The deck gives no number for the size of a dipole (the blueprint). '
 'The check is u81-s3; the bank\'s fourth option, said: "Both kinds equally" is wrong, 3.44 against 2.20.',
 [dict(show=['s08-sim','s08-row','s08-p0'],stage='s08-sim:shape',focus='s08-sim',note='One water molecule: one O atom, two H atoms, bent at 104.5°, each bond 95.8 pm long. A ball-and-stick model: real atoms have no colors or sticks.'),
  dict(show='s08-p1',stage='s08-sim:en',note='Electronegativity (Unit 4) tells how hard an atom pulls on shared electrons: oxygen 3.44, hydrogen 2.20.'),
  dict(show='s08-p2',note='Prediction: which atom gets more of the shared electrons? Hands up for O, for H, for the same. Students must point to a number.'),
  dict(show='s08-p3',stage='s08-sim:pull',note='Oxygen pulls much harder. Each arrow points toward oxygen, the way the shared electrons are pulled.'),
  dict(show='s08-p4',stage='s08-sim:delta',note='The O atom is partly negative, δ−, "delta minus". Each H atom is partly positive, δ+, "delta plus". The electrons are still shared, not given away.'),
  dict(hide=['s08-sim','s08-row'],show=['s08-cv','s08-rule'],note='Students copy the rule card. A partial charge is smaller than an ion\'s charge: it always carries the letter δ.'),
  dict(hide='s08-cv',show=['s08-cq','s08-check'],note='Hands up for A, B or C. The check stands alone.'),
  dict(show='s08-ans',hide='s08-q',cls={'s08-c':'right','s08-check':'done'},note='The question steps back for the answer line. ' + ans_note('C','the oxygen atom. Its electronegativity, 3.44, pulls the shared electrons toward itself.',[('A','each hydrogen atom','the H atoms carry δ+, because oxygen pulls the shared electrons away from them.'),('B','neither','the molecule has no overall charge, but its charge is unevenly spread: δ− on O, δ+ on each H.')]))]))
# ---------- 9 water and carbon dioxide (wide; the card covers the picture; the pair over b11; the rule card; the card; the check alone)
S.append(slide('s09','t-concept wide','Water and carbon dioxide','Polarity','Reading §8.1.2',f'''{cover('s09-cv',card('s09-c1','A second molecule','Carbon dioxide has polar bonds too. But the molecule is straight.','carbon dioxide'),'card')}
    {sim('s09-sim','mol','A water molecule and a carbon dioxide molecule side by side: water bent, carbon dioxide straight; an arrow beside each bond points toward the oxygen atom, and badges show the partial charges; then a large arrow toward the oxygen end of water, pulls add, polar; under carbon dioxide, pulls cancel, nonpolar.')}
{band('s09-row','b11',caps('s09',[('Each arrow is one bond\'s pull.','the pair'),('Do the two pulls add or cancel in each molecule?','predict'),('Water\'s pulls add. Carbon dioxide\'s pulls cancel.','the answer')]),'s09-sim')}
{cover('s09-cv2',rulecard('s09-rule',['Polar bonds alone do not make a polar molecule.','The shape must keep their pulls from canceling.']),'rule')}
{cover('s09-cv3',card('s09-c2','Water','Water is polar: an O end and an H end. Its overall charge is still zero.','water is polar'),'card')}
{cover('s09-cq',check('s09','Carbon dioxide and water both have polar bonds. Why is only water a polar molecule?',['Its O–H bonds are more polar than C=O bonds.','Its shape is bent, so its pulls add.','Its O atom carries a full negative charge.'],True,'B. In straight CO₂ the two pulls cancel.','B',
  ['They are more polar. But each C=O bond is polar too. Shape decides.','Right. In straight CO₂ the two pulls cancel.','A water molecule has no overall charge. Its O end is only partly negative.']),'check','pcover pchk')}''',
 'The page\'s §8.1.2: "Polar bonds alone do not make a polar molecule. Carbon dioxide has polar bonds too. But it is straight. Its two pulls point opposite ways and cancel. Water is bent. Both pulls lean toward the O atom. They add up. So water has a partly negative O end and a partly positive H end. Its overall charge is still zero." "Each end can attract something. The O end attracts positive charges. The H ends attract negative charges." '
 'Both molecules are drawn on one scale: O–H 95.8 pm, C=O 116 pm. Electronegativities: O 3.44, C 2.55, H 2.20. This slide answers the anticipation guide\'s ag2. ' + mis(3) + ' '
 'The check is u81-r4, cut to three options; the fourth, said: "Water molecules are larger" is wrong twice: size does not make a molecule polar, and carbon dioxide is the larger of the two.',
 [dict(show=['s09-cv','s09-c1'],note='Carbon dioxide has polar bonds too: oxygen 3.44 against carbon 2.55. But the molecule is straight. Ask: is it polar? Do not answer yet.'),
  dict(hide='s09-cv',show=['s09-sim','s09-row','s09-p0'],stage='s09-sim:pair',focus='s09-sim',note='Water and carbon dioxide on one scale. Each arrow is one bond\'s pull on its shared electrons, toward the O atom.'),
  dict(show='s09-p1',note='Prediction: do the two pulls add or cancel in each molecule? Think of two people pulling a cart: both forward, or one each way. Students write add or cancel for each.'),
  dict(show='s09-p2',stage='s09-sim:pair/net',note='Water is bent: both pulls lean toward the O end, so they add. Carbon dioxide is straight: its pulls point opposite ways and cancel. The prediction\'s answer.'),
  dict(hide=['s09-sim','s09-row'],show=['s09-cv2','s09-rule'],note='Students copy the rule card. Listen for "polar because it has hydrogen and oxygen" (misconception 3).'),
  dict(hide='s09-cv2',show=['s09-cv3','s09-c2'],note='Water has a partly negative O end and a partly positive H end. The two together make zero: no overall charge. Each end can attract something.'),
  dict(hide='s09-cv3',show=['s09-cq','s09-check'],note='Hands up for A, B or C. The check stands alone.'),
  dict(show='s09-ans',hide='s09-q',cls={'s09-b':'right','s09-check':'done'},note='The question steps back for the answer line. ' + ans_note('B','its shape is bent, so its pulls add. In straight CO₂ the two pulls cancel.',[('A','more polar bonds','they are more polar, 3.44 − 2.20 against 3.44 − 2.55, but each C=O bond is polar too; the shape decides.'),('C','a full negative charge','a water molecule has no overall charge; its O end is only partly negative.')]))]))
# ---------- 10 hydrogen bonds in water (wide; the pictures over b11; the card; the rule card; the check alone)
S.append(slide('s10','t-concept wide','Hydrogen bonds in water','Hydrogen bonds','Reading §8.1.2',f'''    {sim('s10-sim','hbond','Two water molecules, a dashed line from a hydrogen atom of one to the oxygen atom of the other, labeled hydrogen bond, between molecules; a solid stick labeled covalent bond, inside. Then one molecule in ice with four neighbors and four dashed lines. Then the same five molecules as liquid water at one moment: one neighbor turns away and three dashed lines are left.')}
{band('s10-row','b11',caps('s10',[('The H end of one molecule attracts the O end of the next.','two molecules'),('In ice, each molecule has four hydrogen bonds.','ice'),('Ice melts. Will a molecule keep all four?','predict'),
  ('Liquid water: the same five molecules at one moment.','liquid water'),('Hydrogen bonds break and form all the time.','they move')]),'s10-sim')}
{cover('s10-cv',card('s10-c1','Between molecules','This attraction is hydrogen bonding. It is much weaker than the O–H bond inside.','hydrogen bonding'),'card')}
{cover('s10-cv2',rulecard('s10-rule',['In liquid water, a molecule has about 3.3 hydrogen bonds on average.']),'rule')}
{cover('s10-cq',check('s10','How many hydrogen bonds does a water molecule have, on average?',['4 in the liquid, none in ice','About 3.3 in ice, 4 in the liquid','4 in ice, about 3.3 in the liquid'],True,'C. Motion in the liquid keeps breaking some, so the average is lower.','C',
  ['Ice is the most bonded. Every molecule has all four.','That is reversed. Motion in the liquid breaks some.','Right. Motion in the liquid keeps breaking some, so the average is lower.']),'check','pcover pchk')}''',
 'The page\'s §8.1.2, "Hydrogen bonds in liquid water": "The H end of one water molecule attracts the O end of the next. Unit 4 called this hydrogen bonding. It is a strong attraction between molecules. But it is much weaker than the O–H bond inside a molecule." '
 '"Each water molecule can form four hydrogen bonds. Two come from its H atoms. Two come from its O atom. In ice every molecule has all four. In the liquid, molecules keep moving. Bonds break and form all the time. At any moment a molecule has about 3.3 on average. One careful study gives 3.2 to 3.4. The number depends on what counts as a bond." '
 'At one moment a molecule has a whole number, here 3; the 3.3 is an average over many molecules and moments. The model: O to O 280 pm, one fixed view, so that no atom hides another. "They also matter for dissolving. A solute must break into water\'s hydrogen bonds. It must also leave its own solid. It dissolves well only if water attracts it strongly enough to make up for both." '
 'The check is u81-s4; the bank\'s fourth option, said: "2 in ice; 2 in the liquid" counts only the two through the H atoms. The bank\'s u81-r5 is slide 14\'s second question.',
 [dict(show=['s10-sim','s10-row','s10-p0'],stage='s10-sim:two',focus='s10-sim',note='Two water molecules. The H end of one, δ+, attracts the O end of the next, δ−. The dashed line is an attraction between molecules; the solid stick is a covalent bond inside one.'),
  dict(hide=['s10-sim','s10-row'],show=['s10-cv','s10-c1'],note='This attraction is hydrogen bonding (Unit 4). It is strong for an attraction between molecules, but much weaker than the O–H bond inside.'),
  dict(hide='s10-cv',show=['s10-sim','s10-row','s10-p1'],stage='s10-sim:ice',focus='s10-sim',note='In ice, the ringed molecule has four hydrogen bonds: two through its H atoms, two through its O atom. Trace the four dashed lines. Each neighbor also has four, but only one of each is drawn.'),
  dict(show='s10-p2',note='Prediction: ice melts. Will a molecule keep all four? Hands up for yes, then no.'),
  dict(show='s10-p3',stage='s10-sim:liq/still',note='The same five molecules in liquid water, at one moment.'),
  dict(show='s10-p4',stage='s10-sim:liq',note='Molecules keep moving, and hydrogen bonds between them break and form all the time. At this moment the ringed molecule has three. The prediction\'s answer: no, not all the time.'),
  dict(hide=['s10-sim','s10-row'],show=['s10-cv2','s10-rule'],note='Students copy: about 3.3 on average. One careful study gives 3.2 to 3.4; the number depends on what counts as a bond.'),
  dict(hide='s10-cv2',show=['s10-cq','s10-check'],note='Hands up for A, B or C. The check stands alone.'),
  dict(show='s10-ans',hide='s10-q',cls={'s10-c':'right','s10-check':'done'},note='The question steps back for the answer line. ' + ans_note('C','4 in ice, about 3.3 in the liquid. Motion in the liquid keeps breaking some, so the average is lower.',[('A','4 in the liquid, none in ice','ice is the most bonded: every molecule has all four.'),('B','reversed','that is reversed; motion in the liquid breaks some.')]))]))
# ---------- 11 water around a sodium ion (wide; the crystal over b12; the rule card and the card cover it; the check alone)
S.append(slide('s11','t-concept wide','Water around a sodium ion','Hydration','Reading §8.1.3',f'''    {sim('s11-sim','crystal','A flat sketch of a salt crystal: sodium ions and chloride ions in a pattern, neighbors of opposite charge; then three water molecules near a sodium ion at a corner, pointing every way; then they turn, their oxygen ends toward the sodium ion; then the sodium ion leaves the corner with them.')}
{band('s11-row','b12',caps('s11',[('A salt crystal: Na⁺ and Cl⁻ ions, held by opposite charges.','the crystal'),('Water touches a corner.','water'),('Which end of water will face the Na⁺ ion?','predict'),
  ('The O ends turn toward it.','the O ends turn'),('Many small pulls add up. The ion leaves a corner.','the ion leaves')]),'s11-sim')}
{cover('s11-cv',rulecard('s11-rule',['Opposite charges attract.','The O end is δ−, so it faces a positive ion.']),'rule')}
{cover('s11-cv2',card('s11-c1','A corner','At a corner or an edge, fewer neighbors hold the ion.','a corner'),'card')}
{cover('s11-cq',check('s11','How do water molecules face a sodium ion, Na⁺?',['O ends toward it','H ends toward it','In no set direction'],True,'A. The O end is partly negative. Opposite charges attract.','A',
  ['Right. The O end is partly negative. Opposite charges attract.','The H ends are partly positive. A positive ion would repel them.','Water has no overall charge. But its O end attracts positive ions.']),'check','pcover pchk')}''',
 'The page\'s §8.1.3, "Water around ions": "A salt crystal is a lattice of Na⁺ and Cl⁻ ions. When it touches water, water molecules turn. Their O ends face the Na⁺ ions. Their H ends face the Cl⁻ ions. Many small pulls add up. They pull an ion off a corner or edge, where fewer neighbors hold it. Then water molecules close in around it." '
 'The hook returns: many small pulls move what one pull cannot (slide 2). Ask a student to say what the rope, the people and the car stand for. '
 'The sketch is flat: a real crystal has ions above and below, and water on every side. Three waters are drawn; there are many more. Read "Na⁺" as "sodium ion" and "Cl⁻" as "chloride ion". '
 'The check is u81-r6; the bank\'s fourth option, said: "They form covalent bonds with it" is wrong: evaporate the water and the same salt comes back. Dissolving is not melting (misconception 2): slide 17 returns to it. ' + mis(4),
 [dict(show=['s11-sim','s11-row','s11-p0'],stage='s11-sim:dry',focus='s11-sim',note='A salt crystal: Na⁺ and Cl⁻ ions, each held by neighbors of opposite charge. A flat sketch of a small piece.'),
  dict(show='s11-p1',stage='s11-sim:wet',note='Water touches a corner. For now the molecules point every way.'),
  dict(show='s11-p2',note='Prediction: which end of water will face the Na⁺ ion, the O end or the H end? Students must give a reason with δ+ or δ− (slide 8).'),
  dict(show='s11-p3',stage='s11-sim:naTurn',note='The O ends turn toward it. The prediction\'s answer.'),
  dict(hide=['s11-sim','s11-row'],show=['s11-cv','s11-rule'],note='Students copy the rule card: opposite charges attract. The O end is δ−, so it faces a positive ion.'),
  dict(hide='s11-cv',show=['s11-sim','s11-row','s11-p4'],stage='s11-sim:naOut',focus='s11-sim',note='Each pull is small. Many small pulls add up, as with the car on slide 2. The ion leaves the corner with water around it.'),
  dict(hide=['s11-sim','s11-row'],show=['s11-cv2','s11-c1'],note='Why a corner? At a corner or an edge, fewer neighbors hold the ion, so it leaves first.'),
  dict(hide='s11-cv2',show=['s11-cq','s11-check'],note='Hands up for A, B or C. The check stands alone.'),
  dict(show='s11-ans',hide='s11-q',cls={'s11-a':'right','s11-check':'done'},note='The question steps back for the answer line. ' + ans_note('A','O ends toward it. The O end is partly negative, and opposite charges attract.',[('B','H ends','the H ends are partly positive; a positive ion would repel them.'),('C','no set direction','water has no overall charge, but its ends do: the O end attracts positive ions.')]))]))
# ---------- 12 water around a chloride ion (wide; the crystal over b12; the rule card; the 3D shells on a second host over b10; the prompt
# and the card on limits; the check alone)
S.append(slide('s12','t-concept wide','Water around a chloride ion','Hydration','Reading §8.1.3',f'''    {sim('s12-sim','crystal','The same sketch: three water molecules near a chloride ion at the other corner, pointing every way; then each turns one hydrogen atom toward the chloride ion; then the chloride ion leaves with them.')}
{band('s12-row','b12',caps('s12',[('Now a corner with a chloride ion, Cl⁻.','a new corner'),('This corner is Cl⁻, a negative ion. Which end will face it?','predict'),
  ('Each molecule points one H atom at it.','one H each'),('The chloride ion leaves too.','the ion leaves')]),'s12-sim')}
{cover('s12-cv',rulecard('s12-rule',['Water surrounds each ion that leaves.','This is hydration.']),'rule')}
    {sim('s12-sim2','shell','In three dimensions: a sodium ion with six water molecules around it, their oxygen atoms inward, 243 picometers from the ion; then a chloride ion with six water molecules, one hydrogen atom of each pointing at the ion, 220 to 230 picometers away.',' over')}
{band('s12-row2','b10',caps('s12',[('Six water molecules around Na⁺.','around the sodium ion'),('About six around Cl⁻.','around the chloride ion')],start=4))}
{cover('s12-cv2',bigcard('s12-pr','Every model leaves something out. What does this one leave out?','prompt'),'prompt')}
{cover('s12-cv3',card('s12-c1','The model\'s limits','It leaves out the outer layers of water. It also leaves out the motion.','the limits'),'card')}
{cover('s12-cq',check('s12','Which part of each nearby water molecule points at a chloride ion, Cl⁻?',['Its O atom','Both H atoms equally','One of its H atoms'],True,'C. The partly positive H faces the negative ion.','C',
  ['The O end is partly negative. It faces positive ions, such as Na⁺.','Measurements show one H pointing at the ion, not both.','Right. The partly positive H faces the negative ion.']),'check','pcover pchk')}''',
 'The page\'s §8.1.3: "Surrounding a dissolved particle with water is called hydration. Six water molecules surround a sodium ion. Their O atoms point in. Each O is 243 pm from the ion. About six water molecules surround a chloride ion. Each points one H atom at it. The H is about 220 to 230 pm away. The hydrated ions move off. The next ions are exposed." The chloride\'s O atoms are about 320 pm away. '
 '"Na⁺ has a radius of 102 pm. Cl⁻ has a radius of 181 pm. So chloride is the larger ion. Unit 6 drew ions at the size of their atoms. The scale has changed. The model shows only the first layer of water. A real solution has more layers, and everything moves." '
 'The 3D pictures: distances to scale, the two ions on one size scale, the water atoms drawn smaller so that no atom hides another, one fixed view each. The prompt on limits is objective 8.1.3\'s "and their limits" (TEKS 2(A)); the bank\'s u81-r7 is its model answer. The check is u81-s5; the bank\'s fourth option, said: "No part in particular". ' + mis(4) + ' '
 '<b>Honors, notes only, never assessed</b> (the page\'s box "Why water weakens the pull between ions"): water\'s dielectric constant is about 78 at 25 °C. Far apart in water, Na⁺ and Cl⁻ attract with only about 1/78 of the force they would have at the same distance in air. Close up, the weakening is smaller. For hydrocarbons such as hexane the number is near 2.',
 [dict(show=['s12-sim','s12-row','s12-p0'],stage='s12-sim:clWet',focus='s12-sim',note='The sodium ion has left. Now water reaches the other corner, a chloride ion. The molecules point every way.'),
  dict(show='s12-p1',note='Prediction: this corner is Cl⁻, a negative ion. Which end will face it? Listen for "the O end again" (misconception 4).'),
  dict(show='s12-p2',stage='s12-sim:clTurn',note='Each molecule points one H atom at it: the δ+ end faces the negative ion. The prediction\'s answer.'),
  dict(show='s12-p3',stage='s12-sim:clOut',note='The chloride ion leaves too. The next ions are now at a corner or an edge.'),
  dict(hide=['s12-sim','s12-row'],show=['s12-cv','s12-rule'],note='Students copy the rule card. Hydration: water molecules surrounding a dissolved particle.'),
  dict(hide='s12-cv',show=['s12-sim2','s12-row2','s12-p4'],stage='s12-sim2:na',focus='s12-sim2',note='The first layer of water in three dimensions: six molecules around Na⁺, their O atoms inward, each 243 pm from the ion.'),
  dict(show='s12-p5',stage='s12-sim2:cl',note='About six molecules around Cl⁻, one H of each pointing in, 220 to 230 pm away. Chloride, 181 pm, is the larger ion; sodium is 102 pm.'),
  dict(hide=['s12-sim2','s12-row2'],show=['s12-cv2','s12-pr'],note='Every model leaves something out. Ask: what does this one leave out? Think, then tell a partner. Collect two answers.'),
  dict(hide='s12-cv2',show=['s12-cv3','s12-c1'],note='It leaves out the outer layers of water, and the motion: a real solution has many more molecules, all moving.'),
  dict(hide='s12-cv3',show=['s12-cq','s12-check'],note='Hands up for A, B or C. The check stands alone.'),
  dict(show='s12-ans',hide='s12-q',cls={'s12-c':'right','s12-check':'done'},note='The question steps back for the answer line. ' + ans_note('C','one of its H atoms. The partly positive H faces the negative ion, about 220 to 230 pm from it.',[('A','its O atom','the O end is partly negative and would be repelled; it faces positive ions such as Na⁺.'),('B','both H atoms equally','measurements show one H atom pointing at the ion, with the O about 320 pm away.')]))]))
# ---------- 13 one picture: how water takes salt apart (t-summary tfill: the two ions left, the chain of five rows right, then the write card)
RV = ['Water is bent, and its bonds are polar.','So it has a δ− end and δ+ ends.','O ends face Na⁺. One H of each molecule faces Cl⁻.','Many small pulls take an ion off a corner.','Water surrounds each ion: hydration.']
rvr = '\n'.join(f'          <tr><td><span class="rv" id="s13-r{k+1}" data-label="step {k+1}"><span class="rn">{k+1}</span><span class="rx">{a}</span></span></td></tr>' for k, a in enumerate(RV))
S.append(slide('s13','t-summary tfill','One picture: how water takes salt apart','Summary','Reading §8.1.1 to §8.1.3',f'''    <div class="s13l"><div class="pcol" id="s13-pc">{sim('s13-sim','crystal','A flat sketch: a sodium ion with five water molecules around it, their oxygen ends inward, and a chloride ion with five water molecules around it, one hydrogen atom of each inward.')}{mcaps('s13-sim',[0],'s13-cap')}</div>
    </div>
    <div class="s13r">
      <table class="tbl rvt" id="s13-tbl" data-label="the chain">
        <tbody>
{rvr}
        </tbody>
      </table>
      <div class="card s13wc" id="s13-w" data-label="write 90 s"><p class="tag">Write</p><ol class="frames"><li>Water\'s O end is {GAP}, so it faces {GAP}.</li><li>Each H is {GAP}, so one H faces {GAP}.</li><li>Many small pulls take {GAP} off the crystal.</li></ol>{bank(["δ−","δ+","Na⁺","Cl⁻","ions"])}<div class="timer"></div></div>
    </div>''',
 'One picture closes period 1 and answers the driving question for salt: the chain, one step a press. The page\'s review row: salt, NaCl: Na⁺ and Cl⁻ ions go into the water; water attaches to Na⁺ with its O ends and to Cl⁻ with its H ends. '
 'The thread: opposite charges attract, and small pulls add up. The sketch is flat and draws five waters around each ion; in three dimensions there are about six (slide 12). '
 'The write step\'s answers: δ−, Na⁺; δ+, Cl⁻; ions. Period 1 ends here: collect three notebooks.',
 [dict(show=['s13-tbl','s13-r1'],stage='s13-sim:sum',focus='s13-sim',note='Step 1: water is bent, and its bonds are polar (slides 8 and 9).'),
  dict(show='s13-r2',note='Step 2: so it has a δ− end and δ+ ends. Its overall charge is still zero.'),
  dict(show='s13-r3',note='Step 3: O ends face Na⁺; one H of each molecule faces Cl⁻ (slides 11 and 12). Ask a student to point to each in the picture.'),
  dict(show='s13-r4',note='Step 4: many small pulls take an ion off a corner, as with the car on slide 2.'),
  dict(show='s13-r5',note='Step 5: water surrounds each ion: hydration. Read the chain once from the top.'),
  dict(hide='s13-tbl',show='s13-w',timer=90,note='Ninety seconds of writing with the frames and the bank; the chain steps back, the picture stays. Answers: δ−, Na⁺; δ+, Cl⁻; ions. End of period 1; collect three notebooks.')]))
# ---------- 14 warm-up (period 2 starts)
S.append(slide('s14','t-turn two','Warm-up','Warm-up','Reading §8.1.1 to §8.1.3',f'''    <div class="qrow" id="s14-q" data-label="answer in your notebook, 90 s">
      <div class="card"><p>Answer in your notebook.</p><ol class="frames"><li>The solvent is {GAP}.</li><li>It joins {GAP} and {GAP}, in {GAP}.</li><li>The {GAP} end, because it is partly {GAP}.</li></ol>{bank(["water","H","O","two molecules","negative"])}</div>
      <div class="timer"></div>
    </div>
    <table class="tbl fill wu" id="s14-tbl">
      <thead><tr><th>Question</th><th>Answer</th></tr></thead>
      <tbody>
        <tr><td>Soda is water with dissolved sugar and carbon dioxide. Which is the solvent?</td><td class="slot"><span data-b="s14-a1" data-label="answer 1">Water. There is far more of it.</span></td></tr>
        <tr><td>In water, a hydrogen bond joins which two atoms? Are they in one molecule or two?</td><td class="slot"><span data-b="s14-a2" data-label="answer 2">An H atom and an O atom, in two molecules.</span></td></tr>
        <tr><td>Which end of water faces Na⁺, and why?</td><td class="slot"><span data-b="s14-a3" data-label="answer 3">The O end. It is partly negative.</span></td></tr>
      </tbody>
    </table>''',
 'Period 2 starts here. The three questions retrieve period 1: the bank\'s u81-r1 (slides 6 and 7), u81-r5 (slide 10) and u81-r6 (slide 11). The frames and the bank support the written answers.',
 [dict(note='Students read the three questions while you take attendance.'),
  dict(show='s14-q',timer=90,note='Ninety seconds. Students answer in the notebook with the three frames; the word bank stays up.'),
  dict(show='s14-a1',note='Water: the substance the others dissolve in, and there is far more of it. Carbon dioxide and sugar are solutes; the soda itself is the whole solution.'),
  dict(show='s14-a2',note='An H atom of one molecule and the O atom of another. The O–H bond inside one molecule is covalent, not a hydrogen bond.'),
  dict(show='s14-a3',note='The O end: it is partly negative, δ−, and opposite charges attract.')]))
# ---------- 15 sugar in water (wide; the sugar over b11; the cards; the check alone)
S.append(slide('s15','t-concept wide','Sugar in water','Molecules','Reading §8.1.3',f'''    {sim('s15-sim','sugar','A flat sketch of a sugar crystal in water, each sugar molecule one shape of two joined rings; then three whole molecules leave the crystal; then one large sugar molecule with eight O-H groups and four water molecules joined to them by dashed lines, always from a hydrogen atom to an oxygen atom.')}
{band('s15-row','b11',caps('s15',[('A sugar crystal sits in water.','the crystal'),('What will leave it: ions or whole molecules?','predict'),('Whole molecules leave. Sugar has no ions.','molecules leave'),
  ('Each has eight O–H groups. Water forms hydrogen bonds with them.','eight O–H groups','c40')]),'s15-sim')}
{cover('s15-cv',card('s15-c1','The evidence','In Unit 4, salt water lit a bulb. Sugar water did not.</p><p>A current needs moving charged particles. Sugar adds none.','the evidence'),'card')}
{cover('s15-cq',check('s15','100 g of water dissolves about 204 g of sugar but only 35.9 g of salt. What does this support?',['Sugar makes more ions than salt.','A substance can dissolve well without forming ions.','Sugar is an ionic compound.'],True,'B. Sugar dissolves as whole molecules.','B',
  ['Sugar forms no ions at all.','Right. Sugar dissolves as whole molecules.','Sugar water does not light the bulb. So sugar has no ions.']),'check','pcover pchk')}
{cover('s15-cv2',card('s15-c2','Dissolves','“Dissolves” does not mean “forms ions”.','dissolves'),'card')}''',
 'The page\'s §8.1.3, "Water around molecules": "Whole sugar molecules leave the crystal. Each has eight O–H groups. Water forms hydrogen bonds with them." Sugar is a molecular compound. "The evidence is electrical. In Unit 4, salt water lit a tester\'s bulb. Sugar water did not. A current in a solution needs moving charged particles. Salt water has ions. Sugar water has almost none. The sugar adds no ions. It stays as whole, neutral molecules." "So "dissolves" does not mean "forms ions"." '
 'The sketch: one shape is one whole sugar molecule, C₁₂H₂₂O₁₁, 45 atoms; the large one shows its two rings and its eight O–H groups only. Every dashed line runs from an H to an O: two waters give an H, two take one. '
 'The check is u81-s6, its stem and options cut to the word budget; the solubilities are at 20 °C. In moles the two are close, about 0.60 and 0.61 mol: a sugar molecule is nearly six times as heavy. The bank\'s fourth option, said: "Salt water conducts electricity only weakly because less salt dissolves" is wrong; Lesson 8.2 measures it. '
 'The bank\'s u81-r8 is the evidence card, said: salt water conducts, sugar water does not, because sugar dissolves as neutral molecules. ' + mis(5),
 [dict(show=['s15-sim','s15-row','s15-p0'],stage='s15-sim:crystal',focus='s15-sim',note='A sugar crystal in water. Each shape is one whole sugar molecule.'),
  dict(show='s15-p1',note='Prediction: what will leave it, ions or whole molecules? Listen for "ions, like salt" (misconception 5).'),
  dict(show='s15-p2',stage='s15-sim:leave',note='Whole molecules leave. Sugar is a molecular compound: it has no ions. The prediction\'s answer, and Predict now question 2.'),
  dict(show='s15-p3',stage='s15-sim:hold',note='Each sugar molecule has eight O–H groups. Water forms hydrogen bonds with them: always an H to an O. Trace one dashed line and name its two ends.'),
  dict(hide=['s15-sim','s15-row'],show=['s15-cv','s15-c1'],note='The evidence from Unit 4: salt water lit the bulb, sugar water did not. A current needs moving charged particles, and sugar adds none.'),
  dict(hide='s15-cv',show=['s15-cq','s15-check'],note='Hands up for A, B or C. The numbers are grams at 20 °C. The check stands alone.'),
  dict(show='s15-ans',hide='s15-q',cls={'s15-b':'right','s15-check':'done'},note='The question steps back for the answer line. ' + ans_note('B','a substance can dissolve well without forming ions. Sugar dissolves as whole molecules, held by hydrogen bonds to water.',[('A','more ions than salt','sugar forms no ions at all.'),('C','an ionic compound','sugar water does not light the bulb, so sugar has no ions; it is molecular.')])),
  dict(hide='s15-cq',show=['s15-cv2','s15-c2'],note='Students write it: "dissolves" does not mean "forms ions". Lesson 8.2 measures which solutions conduct.')]))
# ---------- 16 water or hexane? (wide; the tubes over b11; the card; the rule card; the check alone; oil in hexane; the card)
S.append(slide('s16','t-concept wide','Water or hexane?','Like dissolves like','Reading §8.1.4',f'''    {sim('s16-sim','tubes','A test tube of water with drops of oil shaken through it; then two layers, oil on top of water. Then two tubes with iodine crystals, water and hexane; then the water pale brown with most crystals left, the hexane violet with none left. Then one tube of oil in hexane, one clear liquid.')}
{band('s16-row','b11',caps('s16',[('Oil shaken into water.','oil and water'),('Wait a minute. What will you see?','predict'),('Two layers. Oil is less dense, so it floats.','two layers'),('Iodine is nonpolar. So is hexane.','iodine'),
  ('Where will iodine dissolve better?','predict'),('Water: pale brown, most stays solid. Hexane: violet.','iodine dissolves'),('Oil in hexane: one clear liquid.','oil in hexane')]),'s16-sim')}
{cover('s16-cv',card('s16-c1','Oil and water','Oil molecules are nonpolar. Water molecules attract each other much more than they attract oil.</p><p>So water stays together and pushes the oil out.','why'),'card')}
{cover('s16-cv2',rulecard('s16-rule',['Like dissolves like.','Polar and ionic substances tend to dissolve in water.','Nonpolar ones tend to dissolve in nonpolar solvents.']),'rule')}
{cover('s16-cq',check('s16','Use “like dissolves like”. Which pair should mix completely?',['Cooking oil and water','Table salt and hexane','Cooking oil and hexane'],True,'C. Both are nonpolar. They mix in any amount.','C',
  ['Oil is nonpolar and water is polar. They separate into layers.','Salt is ionic and hexane is nonpolar. Salt does not dissolve in it.','Right. Both are nonpolar. They mix in any amount.']),'check','pcover pchk')}
{cover('s16-cv3',card('s16-c2','A rule of thumb','The rule predicts. It does not prove.</p><p>Limestone is ionic, but it barely dissolves in water.','a rule of thumb'),'card')}''',
 'The page\'s §8.1.4, "Like dissolves like": "Oil and water do not mix. Shake them, and they separate into two layers. Oil is less dense, so it floats. Oil molecules are mostly long chains of carbon and hydrogen. They are nonpolar. Water molecules attract each other much more than they attract oil. So the water stays together and pushes the oil out." '
 '"Polar and ionic substances tend to dissolve in polar solvents, such as water. Nonpolar substances tend to dissolve in nonpolar solvents, such as hexane. Oil mixes with hexane completely. Iodine is nonpolar. It barely dissolves in water, which turns pale brown. It dissolves well in hexane, which turns violet." '
 '"The rule predicts. It does not prove. Many ionic compounds barely dissolve in water. Limestone, calcium carbonate, is one. Lesson 8.5 shows how to predict which. Ethanol\'s nonpolar end is short, and it mixes with water in any amount." '
 '<b>Safety:</b> ' + SAFE + ' These are drawings; the deck runs no demonstration. '
 'This slide answers the anticipation guide\'s ag4 (agree). The check is u81-s7; the bank\'s fourth option, said: "Iodine and water" is wrong, iodine dissolves only slightly in water. The bank\'s u81-r9 is slide 19\'s third task; its density option, said: density decides which layer floats, not what dissolves.',
 [dict(show=['s16-sim','s16-row','s16-p0'],stage='s16-sim:oil/still',focus='s16-sim',note='Cooking oil shaken into water: drops of oil spread through it.'),
  dict(show='s16-p1',note='Prediction: wait a minute. What will you see? Students sketch the tube.'),
  dict(show='s16-p2',stage='s16-sim:oil',note='Two layers. Oil is less dense, so it floats. The prediction\'s answer.'),
  dict(hide=['s16-sim','s16-row'],show=['s16-cv','s16-c1'],note='Why? Oil molecules are nonpolar. Water molecules attract each other much more than they attract oil, so water stays together and pushes the oil out.'),
  dict(hide='s16-cv',show=['s16-sim','s16-row','s16-p3'],stage='s16-sim:iodine/still',focus='s16-sim',note='Iodine crystals in water and in hexane. Iodine is nonpolar, and so is hexane. Hexane and iodine are handled only by a teacher, in a fume hood.'),
  dict(show='s16-p4',note='Prediction: where will iodine dissolve better? Hands up for water, then hexane. Students give a reason.'),
  dict(show='s16-p5',stage='s16-sim:iodine',note='Water: pale brown, and most of the iodine stays solid. Hexane: violet, and all of it dissolves. The prediction\'s answer.'),
  dict(hide=['s16-sim','s16-row'],show=['s16-cv2','s16-rule'],note='Students copy the rule card. "Like" means alike in polarity. "Tend to": it is a rule of thumb.'),
  dict(hide='s16-cv2',show=['s16-cq','s16-check'],note='Hands up for A, B or C. The check stands alone.'),
  dict(show='s16-ans',hide='s16-q',cls={'s16-c':'right','s16-check':'done'},note='The question steps back for the answer line. ' + ans_note('C','cooking oil and hexane. Both are nonpolar, and they mix in any amount.',[('A','oil and water','oil is nonpolar and water is polar; they separate into two layers.'),('B','salt and hexane','salt is ionic and hexane is nonpolar; salt does not dissolve in hexane.')])),
  dict(hide='s16-cq',show=['s16-sim','s16-row','s16-p6'],stage='s16-sim:oilhex',focus='s16-sim',note='The answer\'s picture: oil in hexane, one clear liquid.'),
  dict(hide=['s16-sim','s16-row'],show=['s16-cv3','s16-c2'],note='The rule predicts; it does not prove. Limestone, calcium carbonate, is ionic, but it barely dissolves in water. Lesson 8.5 shows how to predict which ionic compounds dissolve.')]))
# ---------- 17 salt water on a balance (wide; the balance over b11; the rule card; the card; the check alone, options in one row)
S.append(slide('s17','t-concept wide','Salt water on a balance','Mass','Reading §8.1.4',f'''    {sim('s17-sim','bench','A beaker of water on a balance that reads 100.0 grams, and a dish with 10.0 grams of salt beside it; then the salt dissolved in the water, the balance reads 110.0 grams; then the water evaporated, white salt left in the beaker, the balance reads 10.0 grams.')}
{band('s17-row','b11',caps('s17',[('100.0 g of water on the balance. 10.0 g of salt beside it.','before'),('Dissolve the salt in the water. What will the balance read?','predict'),('The balance reads 110.0 g. The two masses add.','dissolved'),
  ('Now evaporate all the water. What is left, and how many grams?','predict'),('10.0 g of salt. It was there all along.','dry')]),'s17-sim')}
{cover('s17-cv',rulecard('s17-rule',['Mass is conserved when a solute dissolves.','The masses add. Dissolving is a physical change.']),'rule')}
{cover('s17-cv2',card('s17-c1','Not melting','Dissolving is not melting. Salt melts at 801 °C.</p><p>In water, the pull of water molecules takes it apart.','not melting'),'card')}
{cover('s17-cq',check('s17','A 180.0 g cup holds 250.0 g of tea. A 2.0 g sugar cube dissolves in it. What does a balance under the cup read?',['432.0 g','430.0 g','252.0 g'],False,'A. ' + eqline('180.0 g + 250.0 g + 2.0 g = 432.0 g'),'A',
  ['Right. 180.0 g + 250.0 g + 2.0 g = 432.0 g','That leaves out the sugar. Its mass is still there.','That leaves out the cup. It is on the balance too.']),'check','pcover pchk')}''',
 'The page\'s §8.1.4, "Mass is conserved": "10.0 g of salt plus 100.0 g of water gives 110.0 g of solution. Heat it gently until the water is gone. This is evaporation, as in Unit 1. The same 10.0 g of salt is left. Dissolving is a physical change. No particle is made or lost." '
 '"Dissolving is not melting. Salt melts at 801 °C (Unit 4). In room-temperature water, ions leave because water pulls them away. The crystal does not get hot." '
 'The balance was set to zero with the empty beaker on it, so it reads only what is in the beaker: 100.0 g, 110.0 g, 10.0 g. The case is the page\'s worked example we4; its values are given, not measured here. ' + mis(1) + ' ' + mis(2) + ' '
 'The check is u81-s8; the bank\'s fourth option, said: "Less than 430.0 g" is wrong, whatever happens to the volume, the mass is conserved. Tea is a kitchen example: nothing in the laboratory is tasted. The bank\'s u81-r3 (20.0 g + 80.0 g = 100.0 g) and u81-r10 (5.0 g of salt left) can be said as extra practice.',
 [dict(show=['s17-sim','s17-row','s17-p0'],stage='s17-sim:mass/apart',focus='s17-sim',note='100.0 g of water on the balance, 10.0 g of salt in a dish beside it. The balance was set to zero with the empty beaker.'),
  dict(show='s17-p1',note='Prediction: dissolve the salt in the water. What will the balance read? Students write a number. Listen for 100.0 g (misconception 1).'),
  dict(show='s17-p2',stage='s17-sim:mass/mixed',note='110.0 g: 100.0 g + 10.0 g. The two masses add. The prediction\'s answer.'),
  dict(show='s17-p3',note='Prediction: now evaporate all the water. What is left, and how many grams?'),
  dict(show='s17-p4',stage='s17-sim:mass/dry',note='10.0 g of salt, the same substance that went in. It was there all along. This answers Predict now question 1.'),
  dict(hide=['s17-sim','s17-row'],show=['s17-cv','s17-rule'],note='Students copy the rule card. A physical change: no new substance formed, and the salt came back.'),
  dict(hide='s17-cv',show=['s17-cv2','s17-c1'],note='Dissolving is not melting (misconception 2). Salt melts at 801 °C. In room-temperature water the crystal does not get hot; the pull of water molecules takes it apart.'),
  dict(hide='s17-cv2',show=['s17-cq','s17-check'],note='Hands up for A, B or C. The check stands alone. Ask: what stands on the balance?'),
  dict(show='s17-ans',hide='s17-q',cls={'s17-a':'right','s17-check':'done'},note='The question steps back for the answer line. ' + ans_note('A','432.0 g. 180.0 g + 250.0 g + 2.0 g = 432.0 g: the dissolved sugar still has mass.',[('B','430.0 g','that leaves out the sugar; dissolving does not remove its mass.'),('C','252.0 g','that leaves out the cup, which is also on the balance.')]))]))
# ---------- 18 ethanol and water (wide; the cylinders over b10; the prompt; the card; the check alone; the rule card; the card)
S.append(slide('s18','t-concept wide','Ethanol and water','Volume','Reading §8.1.4',f'''    {sim('s18-sim','bench','Three measuring cylinders: 50.0 milliliters of ethanol, 50.0 milliliters of water, and an empty one with a dashed line at its 100 milliliter mark; then both liquids poured into the third, which fills only to 96.5 milliliters.')}
{band('s18-row','b10',caps('s18',[('50.0 mL of ethanol and 50.0 mL of water, at 20 °C.','two liquids'),('Look back at your prediction for this mixture.','your prediction'),('Only about 96.5 mL.','mixed')]))}
{cover('s18-cv',card('s18-c1','Closer together','Ethanol and water form hydrogen bonds with each other.</p><p>They pack more tightly than either liquid alone.','why'),'card')}
{cover('s18-cq',check('s18','The mixture fills only 96.5 mL. A student says some mass was lost. Is that right?',['Yes: some of it escaped as vapor.','No: the molecules pack closer.','Yes: less volume means less mass.'],True,'B. The masses still add. Mass is conserved. Volume is not.','B',
  ['A balance shows the same total mass before and after.','Right. The masses still add. Mass is conserved. Volume is not.','They need not change together. The same mass now fills less space.']),'check','pcover pchk')}
{cover('s18-cv2',rulecard('s18-rule',['Masses always add.','Volumes may not.']),'rule')}
{cover('s18-cv3',card('s18-c2','In the laboratory','So chemists fill a flask to a mark. Lesson 8.6 does this.','fill to a mark'),'card')}''',
 'The page\'s §8.1.4, "Volumes do not simply add": "Masses always add when substances mix. Volumes may not. Mix 50.0 mL of ethanol and 50.0 mL of water at 20 °C. You get only about 96.5 mL. Ethanol and water form hydrogen bonds with each other. They pack more tightly than either liquid alone." "So chemists fill a flask to a mark to get a known volume. They do not add volumes. Lesson 8.6 does this." '
 'The numbers, for a question: 50.0 mL + 50.0 mL − 96.5 mL = 3.5 mL, 3.5% less. Densities at 20 °C: ethanol 0.7893 g/mL, water 0.9982 g/mL; masses 39.5 g and 49.9 g, together 89.4 g, before and after. '
 'Ethanol is flammable. The check is u81-r11, its options cut to the word budget; the bank\'s fourth option, said: "the cylinder was misread" is wrong, the shrinkage is well measured. ' + mis(6),
 [dict(show=['s18-sim','s18-row','s18-p0'],stage='s18-sim:vol/two',focus='s18-sim',note='50.0 mL of ethanol and 50.0 mL of water, both at 20 °C, and an empty cylinder with its 100 mL mark. Ethanol is flammable.'),
  dict(show='s18-p1',note='Look back at your prediction (slide 4, question 3): exactly 100 mL, a little less, or a little more? Hands up again; anyone may change.'),
  dict(show='s18-p2',stage='s18-sim:vol/mixed',note='Poured together: only about 96.5 mL, under the mark. The prediction\'s answer: a little less.'),
  dict(hide=['s18-sim','s18-row'],show=['s18-cv','s18-c1'],note='Why? Ethanol and water form hydrogen bonds with each other, and they pack more tightly than either liquid alone.'),
  dict(hide='s18-cv',show=['s18-cq','s18-check'],note='Hands up for A, B or C. The check stands alone.'),
  dict(show='s18-ans',hide='s18-q',cls={'s18-b':'right','s18-check':'done'},note='The question steps back for the answer line. ' + ans_note('B','no: the masses still add, to about 89.4 g; the molecules pack closer. Mass is conserved; volume is not.',[('A','escaped as vapor','a balance shows the same total mass before and after.'),('C','less volume, less mass','they need not change together; the same mass now fills less space.')])),
  dict(hide='s18-cq',show=['s18-cv2','s18-rule'],note='Students copy the rule card: masses always add; volumes may not.'),
  dict(hide='s18-cv2',show=['s18-cv3','s18-c2'],note='So chemists do not add volumes. They fill a flask to a mark. Lesson 8.6 does this.')]))
# ---------- 19 I do, we do, you do (t-example: the picture left, an accumulating column right; on the you do the picture steps back and the
# table takes the whole width)
STEPS3 = ['List the parts, with units.','Decide: add the parts, or subtract one.','Check: the whole is heavier than any part.']
YD = [('1. Stir 25.0 g of sugar into 225.0 g of tea, which is mostly water. Name the solute and solvent. Find the mass.',
       f'Solute {GAP}. Solvent {GAP}. {GAP} g + {GAP} g = {GAP} g','Solute: sugar. Solvent: water. 25.0 g + 225.0 g = 250.0 g'),
      ('2. Seawater holds 35 g of salts in every 1,000 g. What mass of water is in 250.0 g of seawater?',
       f'Salts: 250.0 g × 35 g ÷ 1,000 g = {GAP} g. Water: 250.0 g − {GAP} g = {GAP} g','Salts: 8.75 g, about 8.8 g. Water: 250.0 g − 8.8 g = 241.2 g'),
      ('3. Iodine is nonpolar. Will it dissolve better in water or in hexane? Why?',
       f'In {GAP}, because both are {GAP}.','In hexane, because both are nonpolar.')]
ydr = '\n'.join(f'        <tr><td><span class="yq">{q}</span><span class="yfa"><span class="yf" id="s19-f{k+1}">{f}</span><span class="slot ya" data-b="s19-a{k+1}" data-label="answer {k+1}">{a}</span></span></td></tr>' for k, (q, f, a) in enumerate(YD))
S.append(slide('s19','t-example w58','Mass of a solution: I do, we do, you do','Practice','Reading §8.1.1, §8.1.4',f'''    <div class="leftcol"><div class="stack">
      {sim('s19-sim','bench','A beaker of sugar water on a balance whose display shows a question mark, with its three parts beside it: beaker 85.20 grams, water 150.0 grams, sugar 12.5 grams; then a jug of seawater, 1,000 grams, with salts 35 grams and water marked with a question mark.')}
    </div></div>
    <div class="col acc" id="s19-col">
      <div class="card stepscard" id="s19-steps" data-label="steps"><p class="tag">Steps</p><ol class="steps">
''' + '\n'.join(f'        <li><span class="k">{k+1}.</span><span>{b}</span></li>' for k, b in enumerate(STEPS3)) + f'''</ol></div>
      <div class="card ido" id="s19-i" data-label="I do"><p class="tag">I do: add</p><ol class="isteps">
        <li id="s19-i1" data-label="I do: question">A beaker of 85.20 g holds 150.0 g of water. Stir in 12.5 g of sugar. What does the balance read?</li>
        <li id="s19-i2" data-label="I do: answer">{eqline('85.20 g + 150.0 g + 12.5 g = 247.7 g')}</li></ol></div>
      <div class="card ido" id="s19-w" data-label="we do"><p class="tag">We do: subtract</p><ol class="isteps">
        <li id="s19-w1" data-label="we do: question">1,000 g of seawater holds about 35 g of salts. What mass of water does it hold?</li>
        <li id="s19-w2" data-label="we do: answer">{eqline('1,000 g − 35 g = 965 g')} of water, the solvent</li></ol></div>
      <div class="ydw" id="s19-yd" data-label="you do">
        <div class="qrow" id="s19-yq"><div class="card" data-zoom="none"><p>Show each step with its units.</p></div><div class="timer"></div></div>
        <table class="tbl compact yd ydstack" id="s19-ydt" data-label="you do table"><tbody>
{ydr}
        </tbody></table>
      </div>
    </div>''',
 'The steps card is the deck\'s own. The page\'s §8.1.1: "A solution\'s mass is the solvent\'s mass plus every solute\'s mass. Nothing is lost when a solute dissolves. So the masses add. You can also work backward. The solvent\'s mass is the solution\'s mass minus the solutes\'." '
 'I do: the page\'s Finish it we5. 85.20 g + 150.0 g + 12.5 g = 247.70 g, which rounds to 247.7 g, because 150.0 g and 12.5 g are known to a tenth of a gram. We do: the page\'s On your own we3, 1,000 g − 35 g = 965 g of water. '
 'You do: row 1 is the page\'s Watch we1, 25.0 g + 225.0 g = 250.0 g. Row 2 is the page\'s On your own we6 without its evaporation: 250.0 g × 35 g ÷ 1,000 g = 8.75 g, about 8.8 g; 250.0 g − 8.8 g = 241.2 g. Row 3 is the bank\'s u81-r9, a look back at slide 16. '
 'Sweet tea is a kitchen example. While circulating, read the units, not only the numbers.',
 [dict(show='s19-steps',stage='s19-sim:ex/ido',focus='s19-steps',note='The three steps: list the parts, with units; decide, add the parts or subtract one; check that the whole is heavier than any part.'),
  dict(show=['s19-i','s19-i1'],stage='s19-sim:ex/ido',focus='s19-sim',note='I do. Think aloud: the parts are the beaker, the water and the sugar. The balance reads them all, so add.'),
  dict(show='s19-i2',stage='s19-sim:ex/ido',note='85.20 g + 150.0 g + 12.5 g = 247.70 g, which rounds to 247.7 g. Check: heavier than any part. The dissolved sugar still has mass.'),
  dict(hide='s19-i1',show=['s19-w','s19-w1'],stage='s19-sim:ex/wedo',note='We do: seawater. Students say each step before the press: the whole is 1,000 g, one part is 35 g; we want the other part, so subtract.'),
  dict(show='s19-w2',note='1,000 g − 35 g = 965 g of water, the solvent. Check: 965 g is less than the whole.'),
  dict(hide=['s19-sim','s19-steps','s19-i','s19-w'],show=['s19-yd','s19-yq','s19-ydt','s19-f1','s19-f2','s19-f3'],cls={'s19':'yd'},focus='s19-ydt',note='You do: three tasks in the notebook, one per row. Each row has a frame. Read the three rows aloud.'),
  dict(timer=240,label='timer 4 min',note='Four minutes of silent work. Circulate and read the units. Hints: row 1, which part is there most of? Row 2, first find the salts in 250.0 g. Row 3, which rule of thumb?'),
  dict(show='s19-a1',hide='s19-f1',note='Solute: sugar. Solvent: water. 25.0 g + 225.0 g = 250.0 g, heavier than either part.'),
  dict(show='s19-a2',hide='s19-f2',note='Salts: 250.0 g × 35 g ÷ 1,000 g = 8.75 g, about 8.8 g. Water: 250.0 g − 8.8 g = 241.2 g.'),
  dict(show='s19-a3',hide='s19-f3',note='In hexane, because both are nonpolar: like dissolves like. In water most of it stays solid.')]))
# ---------- 20 checkpoint routine
steps = [('Think · 30 s','alone, no talking'),('Talk · 60 s','tell your partner, then listen'),('Write · 90 s','use the sentence frames'),('Self-check','tick each criterion; did you say which end, or which mass?'),('Compare','read the sample and fix one line')]
sr = '\n'.join(f'        <li id="s20-s{k+1}"><b class="lbl">{a}</b><span>{b}</span></li>' for k,(a,b) in enumerate(steps))
S.append(slide('s20','t-routine','Checkpoint routine','Checkpoint','Objectives 8.1.2 to 8.1.4',f'''    <div class="card prompt"><p>Each checkpoint uses five steps.</p></div>
    {rail('s20')}
    <ol class="steprows">
{sr}
    </ol>''',
 'Routine for slides 21 to 23: think 30 s, talk 60 s, write 90 s, self-check, compare, as Units 6 and 7. The self-check adds the thread: "Did you say which end, or which mass?"',
 [dict(note='Explain that the routine repeats for each question.')]+
 [dict(cls=dict([(f's20-r{j+1}','done') for j in range(k)]+[(f's20-s{j+1}','') for j in range(k)]+[(f's20-r{k+1}','now'),(f's20-s{k+1}','now')]),label=['think','talk','write','self-check','compare'][k],note=n) for k,n in enumerate(['Think: silent, no pencils.','Talk: partner A first, then partner B.','Write: the sentence frames and word bank stay on screen.','Self-check: tick each criterion you met. Did you say which end, or which mass?','Compare: read the sample answer and fix one line.'])]))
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
          dict(show=f'{p}-check',cls={f'{p}-r3':'done',f'{p}-r4':'now'},note='Students tick each criterion they met and fix one line. Did they say which end, or which mass?'),
          dict(show=f'{p}-sample',hide=f'{p}-pr',cls={f'{p}-r4':'done',f'{p}-r5':'now'},note='The question steps back for the sample (the 35-word budget). ' + notes[1])]
    return slide(sid,'t-routine',title,'Checkpoint',ref,body,'Routine: think 30 s, talk 60 s, write 90 s, self-check, compare. The question stays on screen until the sample.',fr)
S.append(checkpoint('s21','Checkpoint 1','Objective 8.1.2',
  'A student says water is polar because it contains hydrogen and oxygen. What is missing?',
  'Read the question. What else must a polar molecule have?',
  [f'Water\'s bonds are {GAP}.',f'Its shape is {GAP}, so the pulls {GAP}.',f'Carbon dioxide is {GAP}, so its pulls {GAP}.'],
  ['polar','bent','straight','add','cancel'],
  ['polar bonds?','a bent shape, so the pulls add?','straight carbon dioxide, so its pulls cancel?'],
  'Water\'s bonds are polar. Its shape is bent, so the pulls add. Carbon dioxide is straight, so its pulls cancel.',
  ['Read the prompt aloud. Ask: which molecule on slide 9 also had polar bonds?','Compare with the sample. The anticipation guide\'s ag2: "Its O–H bonds are polar, but the molecule is polar because it is bent. In a straight molecule the two pulls would cancel, as they do in carbon dioxide." (slides 8 and 9).'],
  '"it has hydrogen and oxygen" and nothing about shape (' + mis(3) + ')'))
S.append(checkpoint('s22','Checkpoint 2','Objective 8.1.3',
  'Calcium chloride, CaCl₂, dissolves in water. What goes into the water? How does water face each particle?',
  'Read the question. Calcium chloride is ionic. What are its ions?',
  [f'CaCl₂ dissolves as {GAP}, not as {GAP}.',f'Water\'s {GAP} ends face each Ca²⁺.',f'One {GAP} of each water molecule points at each Cl⁻.'],
  ['separate ions','whole units','O','H'],
  ['separate ions, two Cl⁻ for each Ca²⁺?','O ends to Ca²⁺?','one H of each molecule to Cl⁻?'],
  'CaCl₂ dissolves as separate ions, not as whole units. Water\'s O ends face each Ca²⁺. One H of each water molecule points at each Cl⁻.',
  ['Read the prompt aloud. Ask: how did water face the two ions of table salt?','Compare with the sample. The bank\'s u81-r12: "Each formula unit gives one Ca²⁺ and two Cl⁻, and water faces each ion with its oppositely charged end." (slides 11 and 12).'],
  'whole CaCl₂ units, each wrapped in water (the bank\'s wrong answer), and one way of facing for every ion (' + mis(4) + ')'))
S.append(checkpoint('s23','Checkpoint 3','Objective 8.1.4',
  'A student says dissolved salt is destroyed. Use masses to explain the error.',
  'Read the question. What did the balance read?',
  [f'10.0 g of salt and 100.0 g of water make {GAP} g of solution.',f'When the water evaporates, {GAP} g of salt is left.',f'So the salt was {GAP}.'],
  ['110.0','100.0','10.0','still there','destroyed'],
  ['110.0 g of solution?','10.0 g of salt left?','still there?'],
  '10.0 g of salt and 100.0 g of water make 110.0 g of solution. When the water evaporates, 10.0 g of salt is left. So the salt was still there.',
  ['Read the prompt aloud. Ask: what did the balance on slide 17 read before, after and dry?','Compare with the sample. The anticipation guide\'s ag1: "Every ion is still there, spread through the water. Evaporate the water and the same salt comes back with the same mass." (slide 17).'],
  '"it disappeared" or "it turned into water" (' + mis(1) + ')'))
# ---------- 24 predictions and exit ticket
def pa(p, n, q, letter, right, reason, lab, extra=''):
    qp = f'<p class="q">{q}</p>' if q else ''
    return f'''      <div class="card check done" id="{p}" data-label="{lab}" data-mode="none"><p class="tag">Question {n}</p>{qp}<ol class="opts" data-lay="row"><li class="opt right"><b>{letter}</b><span>{right}</span></li></ol>{extra}<p class="reason">{reason}</p></div>'''
SELF = ['two different ends','O to Na⁺, one H to Cl⁻','many small pulls','hydration']
BANK24 = ['polar','bent','partial charge','δ+','δ−','hydration','Na⁺','Cl⁻','O end','H end']
S.append(slide('s24','t-routine t-exit','Predictions and exit ticket','Exit ticket','Objectives 8.1.1 to 8.1.4',f'''    <div class="stack">
      <div class="phaseA" id="s24-A" data-label="answers">
        <div class="stack">
{pa('s24-p1',1,Q1,'C',QO1[2],'Evaporate the water and the same salt comes back.','answer 1')}
{pa('s24-p2',2,Q2,'A',QO2[0],'Sugar water does not light the bulb: no ions.','answer 2')}
{pa('s24-p3',3,Q3,'B',QO3[1],'About 96.5 mL. The molecules pack more closely.','answer 3')}
        </div>
        <p class="handsup">Hands up if you predicted this.</p>
      </div>
      <div class="phaseB" id="s24-B" data-label="exit ticket">
        <div class="card prompt reg dq"><p>{DQ}</p></div>
        <ol class="rail"><li id="s24-r1">Claim</li><li id="s24-r2">Evidence</li><li id="s24-r3">Reasoning</li><li id="s24-r4">Self-check</li><li id="s24-r5">Sample</li></ol>
        <div class="rt-main">
          <div class="acc">
            <div class="card phase" id="s24-fr" data-label="claim"><p class="tag">Write</p><ol class="frames">
              <li id="s24-f1">A water molecule has no overall charge, but {GAP}.</li>
              <li id="s24-f2" data-label="evidence">At a salt crystal, water molecules turn so that {GAP}.</li>
              <li id="s24-f3">Each ion that leaves is surrounded by {GAP}.</li>
              <li id="s24-f4" data-label="reasoning">Opposite charges attract. Together, many small pulls {GAP}.</li>
            </ol>
            <p class="bank" id="s24-bank"><b>Word bank:</b> ''' + ' '.join(f'<span>{b}</span>' for b in BANK24) + f'''</p></div>
            <div class="card" id="s24-check" data-label="self-check"><p class="tag">Self-check: did you write</p><p class="chips">{''.join(f'<span class="chip"><span class="line">{c}</span></span>' for c in SELF)}</p></div>
            <div class="card reg" id="s24-sample" data-label="sample, first part"><p class="tag">Sample, first part</p><p>A water molecule has no overall charge, but its ends carry partial charges. At a salt crystal, water molecules turn so that O ends face Na⁺. One H of each molecule faces Cl⁻.</p></div>
            <div class="card reg" id="s24-sample2" data-label="sample, second part"><p class="tag">Sample, second part</p><p>Each ion that leaves is surrounded by water. This is hydration. Opposite charges attract. Together, many small pulls take the crystal apart.</p></div>
          </div>
          <div class="timer"></div>
        </div>
      </div>
    </div>''',
 'Predictions from slide 4 come back first; students check their letters. The reasons are the anticipation guide\'s own feedback, cut: ag1 "Every ion is still there, spread through the water. Evaporate the water and the same salt comes back with the same mass."; ag3 "Sugar dissolves as whole, neutral molecules."; ag5 "It gives about 96.5 mL. The masses add, but the molecules pack more closely together." '
 'Then the exit ticket on the driving question, which stays on screen throughout: claim, evidence, reasoning. The first three frames are the page\'s own starters (its Summarize), the last the deck\'s. Collect the exit tickets.',
 [dict(show=['s24-A','s24-p1'],note='Question 1 again: salt dissolves in water; what happens to the salt? Answer 1: C, it is still there, spread through the water (slide 17). Hands up if you predicted it. Compare with the counts from slide 4.'),
  dict(hide='s24-p1',show='s24-p2',note='Question 2 again: what goes into the water when sugar dissolves? Answer 2: A, whole sugar molecules (slide 15). Sugar water does not light the bulb.'),
  dict(hide='s24-p2',show='s24-p3',note='Question 3 again: 50 mL of ethanol and 50 mL of water. Answer 3: B, a little less than 100 mL: about 96.5 mL (slide 18).'),
  dict(hide='s24-A',show=['s24-B','s24-fr','s24-f1'],cls={'s24-r1':'now'},note='Exit ticket on the driving question. Claim first: no overall charge, but what about its ends?'),
  dict(show=['s24-f2','s24-f3'],cls={'s24-r1':'done','s24-r2':'now'},note='Evidence: what the water molecules do at the crystal, and around each ion that leaves (slides 11 and 12).'),
  dict(show='s24-f4',cls={'s24-r2':'done','s24-r3':'now'},timer=180,label='write 3 min',note='Reasoning: opposite charges attract, and small pulls add up. Three minutes of writing.'),
  dict(show='s24-check',cls={'s24-r3':'done','s24-r4':'now'},note='Self-check with the four chips: two different ends; O to Na⁺, one H to Cl⁻; many small pulls; hydration.'),
  dict(show='s24-sample',cls={'s24-r4':'done','s24-r5':'now'},note='Compare the claim and the first evidence with the sample.'),
  dict(hide=['s24-fr','s24-check','s24-sample'],show='s24-sample2',note='Compare the rest with the sample; the second card replaces the first. Collect the tickets.')]))
# ---------- 25 rate your learning
T = [('8.1.1','name the solute and the solvent in a solution.','slides 6 and 7'),('8.1.2','explain why water is polar, and describe its hydrogen bonds.','slides 8 to 10'),
     ('8.1.3','describe how water surrounds ions and sugar molecules.','slides 11, 12, 15'),('8.1.4','use “like dissolves like”, and explain why masses add.','slides 16 to 18')]
rt = '\n'.join(f'        <li id="s25-t{k+1}"><span><b class="mono lbl">{a}</b> {b}</span><span class="rev small">Review: {c}</span></li>' for k,(a,b,c) in enumerate(T))
S.append(slide('s25','t-routine','Rate your learning','Reflect','All objectives',f'''    <div class="scale lbl"><span>1 finger: not yet</span><span>2 fingers: almost</span><span>3 fingers: I can teach it</span></div>
    <p class="tag">I can</p>
    <ol class="rate">
{rt}
    </ol>''',
 'Fingers 1 to 3 for each target. Students below 3 revisit the review slides named on the right, then the missions.',
 [dict(note='Explain the scale: 1 not yet, 2 almost, 3 I can teach it.')]+
 [dict(cls=dict([(f's25-t{j+1}','') for j in range(k)]+[(f's25-t{k+1}','now')]),label=f'target {k+1}',note=f'Fingers for target 8.1.{k+1}. Note who shows 1 and point to the review slides.') for k in range(4)]))
# ---------- 26 next
S.append(slide('s26','t-summary tnext','Next','Next','Missions 8.1',f'''    <div class="mrow m3">
      <div class="mission card">{use('ic-m1','Icon: a beaker beside a list','',vb='0 0 160 120')}<b>Parts of a solution</b><span>6 solutions</span></div>
      <div class="mission card">{use('ic-m2','Icon: a beaker of water and a beaker of hexane','',vb='0 0 160 120')}<b>Sort the substances</b><span>5 cases</span></div>
      <div class="mission card">{use('ic-m3','Icon: two ions and water molecules','',vb='0 0 160 120')}<b>Water around ions</b><span>4 cases</span></div>
    </div>
    <div class="card"><p class="big">Next: Lesson 8.2 measures which solutions conduct electricity, and why.</p></div>''',
 'Missions for Lesson 8.1: Parts of a solution (6 everyday solutions), Sort the substances (5 cases), Water around ions (4 cases). The page\'s Next: "Missions for Lesson 8.1: Parts of a solution, Sort the substances, and Water around ions. Lesson 8.2 then measures which solutions conduct electricity, and why."',
 [dict(note='Point to the three missions. Next: Lesson 8.2 measures which solutions conduct electricity, and why.')]))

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
assert abs(P1 - 46.5) < 1e-9 and abs(P2 - 46.25) < 1e-9, (P1, P2)
# the slide mentions per note and text (xcheck's regex) for the registry's "mentions", printed for build checks
print('slides:', len(S))
