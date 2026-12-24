# Generates slides.html: the 26 slides of Lesson 7.5, The ideal gas law (workshop/plan/7-5.md revision 2, section 5; brief 01 section
# B). Run by build.py 7 5. Helpers copied and adapted from parts/lessons/7-1/gen_slides.py (7.1's pattern; lessons never import each
# other).
# Each animation is placed only in the rooms the scratch bench proved for its stage (gen_scratch.py ROOMS): the hook with its band; the
# launch with its band; a wide concept slide's picture over its band h<px> (the band one fixed height, its caption rows 40 px and the
# model caption 34 px); beside the 691 px side column with no band (the flight); slide 13's summary column; slide 19's columns (58 : 42,
# and 40 : 60 on the you do). A card, a rule card or a check covers the picture area (pcover; a check pchk), one at a time, as 7.1 did.
import json, os, re, html as H
HERE = os.path.dirname(__file__)
OUT = os.path.join(HERE, 'slides.html')
def js(v): return json.dumps(v, ensure_ascii=False)
# minutes per frame (RULES 9: about 0.25 per reveal, a check and a rule card about a minute each, timers at least their minutes); each
# slide sums to the plan's minutes (B11); budget.json holds the sums (period 1 44.75, period 2 46.75)
TIMES = {
 's01':[0.5], 's02':[0.75,1.0,0.75], 's03':[0.5,0.75,0.5,0.25,0.5,1.0], 's04':[0.75,0.75,0.5], 's05':[0.5,0.75,0.75,0.5],
 's06':[0.5,0.5,0.5,1.0,0.5,1.0,0.5,0.5], 's07':[0.5,0.5,0.5,1.0,0.5,0.5,0.5,0.75],
 's08':[0.25,1.0,0.25,0.25,0.25,1.0,0.25,0.25,0.25,0.25,0.25,0.25], 's09':[0.25,0.25,0.25,0.25,1.0,0.5,0.25,1.0],
 's10':[1.0,1.0,0.25,0.25,0.25,0.25,1.0,0.25,0.25], 's11':[1.0,0.5,0.25,0.5,0.25,1.0,0.5,0.25,0.5], 's12':[0.5,0.5,0.5,0.75,0.5,0.25],
 's13':[0.25,0.25,0.25,0.25,0.25,0.75,1.5],
 's14':[0.25,1.5,0.25,0.25,0.25], 's15':[0.5,0.5,0.5,0.25,1.0,0.25,1.0,0.25,0.25], 's16':[0.5,0.25,1.0,1.0,0.25,1.0,0.25,0.25,0.25],
 's17':[0.5,1.0,0.75,1.0,0.5,0.25,0.5], 's18':[0.5,1.0,0.25,0.25,0.25,0.25,0.25,1.0,0.25,0.75],
 's19':[1.0,0.25,0.5,0.25,0.25,0.5,0.25,0.25,4.0,0.1,0.1,0.05],
 's20':[0.5,0.1,0.1,0.1,0.1,0.1], 's21':[0.2,0.5,1,1.5,0.025,0.025], 's22':[0.2,0.5,1,1.5,0.025,0.025], 's23':[0.2,0.5,1,1.5,0.025,0.025],
 's24':[0.5,0.25,0.25,0.5,0.25,3,0.25,0.25,0.25], 's25':[0.3,0.4,0.4,0.4], 's26':[0.5]}
NOTES_ALL = {}
TEXT_ALL = {}
def frames(sid, fr):
    assert len(TIMES[sid]) == len(fr), (sid, len(TIMES[sid]), len(fr))
    for f, t in zip(fr, TIMES[sid]): f['t'] = t
    # the runtime's cue names the next frame by its first shown block's data-label: containers (hosts, bands, covers, the side column,
    # the slide's wrappers) go after the block the frame is about
    for f in fr:
        if isinstance(f.get('show'), list):
            f['show'] = sorted(f['show'], key=lambda i: bool(re.search(r'-(sim\d?|row[a-z]?|side|cv\d?|cq[a-z]?|tl|col|g)$', i)))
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
# the number after it; then the exponents as <sup> (B12: 6.3's sup-gap rule)
SUPD = '⁰¹²³⁴⁵⁶⁷⁸⁹⁻'
UNITS = r'L/mol|L·kPa/\(mol·K\)|L·atm/\(mol·K\)|L·torr/\(mol·K\)|g/mol|kPa|atm|torr|mol|mL|km|nm|cm|°C|K|L|m|g|u|s|min|times|billion|atoms'
def nb_text(t):
    t = re.sub(rf'([\d{SUPD}]\.?) ({UNITS})(?![\w/²³(])', r'\1&nbsp;\2', t)
    t = re.sub(r'(\S) ([÷×−=]) ([\d(√∛\[])', r'\1&nbsp;\2&nbsp;\3', t)
    return t
def sup_text(t):
    return re.sub(f'[{SUPD}]+', lambda m: '<sup>' + m.group(0).translate(str.maketrans('⁰¹²³⁴⁵⁶⁷⁸⁹⁻', '0123456789−')) + '</sup>', t)
# every equation on screen stays on one line (brief 01a fix 1, the teacher's standing word): a run of operands joined by = × ÷ + − (and a
# chemical equation with its arrow) goes into a no-wrap span (span.nw, as 7.4); a run of plain lowercase words ("color = which") is
# not an equation and is left alone; text already inside a no-wrap span is not wrapped again. Slide 17's path of words keeps each
# arrow with the step after it, so a line never ends with "→". Step 02 (R1 of review 01a): no visible text block ends on a one-word
# line; where one did, its last two words are joined by a non-breaking space (slide 8's label keeps "kelvin temperature" together and
# its dot before it). Slide 4's three finger chips are each one no-wrap span (eqwrap leaves them whole), so no chip holds a nested,
# styled span (.scale span).
EQOP = r'(?: |&nbsp;|\u00a0)[=×÷+−](?: |&nbsp;|\u00a0)'
EQTOK = r'[^ \t\n<>]+'
EQRUN = re.compile(rf'(?<![^ \t\n>]){EQTOK}(?:{EQOP}{EQTOK})+')
FORM = r'\d*[A-Z][^ \t\n<>]*'
CHEQ = re.compile(rf'(?<![^ \t\n>]){FORM}(?: \+ {FORM})* → {FORM}(?: \+ {FORM})*')
def eqwrap(t):
    def w(m):
        x = m.group(0)
        return f'<span class="nw">{x}</span>' if re.search(r'[\dA-Z∛√₀-₉]', x) else x
    def each(t, rx):
        return ''.join(x if k % 2 else rx.sub(w, x) for k, x in enumerate(re.split(r'(<span class="nw">.*?</span>)', t)))
    return each(each(t, CHEQ), EQRUN)
def nb_html(h):
    out, skip, spans = [], 0, []
    for part in re.split(r'(<[^>]+>)', h):
        if part.startswith('<'):
            if re.match(r'<(script|aside|svg|style)\b', part): skip += 1
            elif re.match(r'</(script|aside|svg|style)>', part): skip -= 1
            if re.match(r'<span\b', part): spans.append('class="nw"' in part)
            elif part == '</span>' and spans: spans.pop()
            part = re.sub(r'data-fb="([^"]*)"', lambda m: 'data-fb="' + nb_text(m.group(1)) + '"', part)
            out.append(part)
        else:
            out.append(part if skip else sup_text(part if any(spans) else eqwrap(nb_text(part))))
    return ''.join(out)
# a write-frame blank keeps its punctuation (6.1)
def gapkeep(h):
    return re.sub(r'<span class="gap"></span>([.,;:?!)])', r'<span class="gapk"><span class="gap"></span>\1</span>', h)
# an equation on screen never breaks (brief 01a fix 1): the whole equation one no-wrap span; a chain too long for its column is set as
# steps, one per line (eqsteps), each later line starting with its operator, so no line ends with = × ÷ + − (nb_text joins each
# number to its unit first)
def eqline(s):
    return f'<span class="nw">{nb_text(s)}</span>'
def eqsteps(*lines):
    return '<br>'.join(eqline(l) for l in lines)
# the equation's letters in their colors (plan section 3): P --an, V --ink, n --accent, R --muted, T --temp (equation card and tables)
def ql(s):
    return re.sub(r'(?<![A-Za-z·])([PVnRT])(?![a-z])', lambda m: f'<span class="q-{m.group(1)}">{m.group(1)}</span>', s)
def slide(sid, cls, title, sec, ref, body, notes, fr):
    per = '1' if int(sid[1:]) <= 13 else '2'
    body = gapkeep(nb_html(body))
    NOTES_ALL.setdefault(sid, []).append(notes)
    TEXT_ALL[sid] = re.sub(r'<[^>]+>', ' ', body)
    return f'''<section class="slide {cls}" id="{sid}" data-period="{per}" data-title="{title}" data-sec="{sec}" data-ref="{ref}">
  <h2>{title}</h2>
  <div class="body">
{body}
  </div>
  <aside class="notes">{notes}</aside>
  {frames(sid, fr)}
</section>
'''
# a feedback line is HTML the runtime puts in the check's .fb line: its equations wrapped as on the slide (its quantities joined first;
# the joins as U+00A0 characters, which the HTML parser would make of &nbsp; in the attribute anyway)
def fbtext(f):
    parts = re.split(r'(<span class="nw">.*?</span>)', f)
    return ''.join(x if k % 2 else eqwrap(nb_text(x)) for k, x in enumerate(parts)).replace('&nbsp;', '\u00a0')
def optli(p, opts, right, fb):
    out = ''
    for l, t, f in zip('ABCD', opts, fb or [None] * 4):
        g = f' data-ok="{1 if l == right else 0}" data-fb="{H.escape(fbtext(f), quote=True)}"' if f is not None else ''
        out += f'<li class="opt" id="{p}-{l.lower()}"{g}><b>{l}</b><span>{t}</span></li>'
    return out
def check(p, q, opts, col, ans, right, fb):
    # the plan marks every option list "one row" (col False) or "stacked" (col True); fb: one feedback line per option (the right one is
    # its reason, "Right." first); the answer line: the letter, then the reason
    L = 'col' if col else 'row'
    fb = [('Right. ' + ans) if l == right else f for l, f in zip('ABC', fb)]
    return f'''      <div class="card check" id="{p}-check" data-label="check">
        <p class="tag">Check</p>
        <p class="q" id="{p}-q">{q}</p>
        <ol class="opts{' col1' if col else ''}" id="{p}-opts" data-lay="{L}">{optli(p, opts, right, fb)}</ol>
        <div class="af"><p class="ans" id="{p}-ans" data-label="answer"><b class="k">{right}.</b> {ans}</p><p class="fb" aria-live="polite"></p></div>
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
# own numbers (sims-75 capSet(): p.simcap[data-cap][data-k]); a zoom unit of its own
def mcaps(host, ks, i):
    return ''.join(f'<p class="simcap lbl" id="{i}-m{k}" data-cap="{host}" data-k="{k}" data-label="model caption" data-zoom="caption"></p>' for k in ks)
def band(bid, cls, caps=(), host=None, ks=(0,), boxed=False):
    # a band under a wide slide's picture, as the bench built it (gen_scratch.py band()): the frame's caption rows (40 px), then the
    # model caption lines (34 px); two model caption lines zoom as one unit
    cs = ''.join(f'\n      <p class="caprow{(" " + c) if c else ""}" id="{i}" data-label={js(lab)}>{t}</p>' for i, t, lab, c in caps)
    st = f'<div class="stack">{cs}\n    </div>' if caps else ''
    ms = mcaps(host, ks, bid) if host else ''
    if host and len(ks) > 1:
        ms = f'<div class="capgrp" data-zoom="caption" data-label="model captions">{ms.replace(" data-zoom=" + chr(34) + "caption" + chr(34), "")}</div>'
    if boxed:
        # a boxed band (slides 10 to 12): the caption rows in a card under the picture (the layout audit's emptiness gate); the card is
        # no zoom unit of its own, so its rows and the model caption zoom one by one as in every band
        return f'''    <div class="ptrow rows card bcard {cls}" id="{bid}" data-label="caption" data-zoom="none">{st}{ms}</div>'''
    return f'''    <div class="ptrow rows {cls}" id="{bid}" data-label="caption">{st}{ms}</div>'''
def caps(p, rows, start=0):
    # rows: (text, label) or (text, label, class)
    return [(f'{p}-p{k+start}', r[0], r[1], r[2] if len(r) > 2 else '') for k, r in enumerate(rows)]
def cover(i, inner, lab, cls='pcover'):
    return f'    <div class="{cls}" id="{i}" data-label="{lab}">{inner}</div>'
def bigcard(i, text, lab, cls='prompt', tag=None, extra=''):
    t = f'<p class="tag">{tag}</p>' if tag else ''
    return f'<div class="card {cls}" id="{i}" data-label="{lab}">{t}<p class="big">{text}</p>{extra}</div>'
def rulecard(i, lines, tag='Rule', cls='', ids=None, lab='rule'):
    # ids: per line None (shown with the card) or (id, label) of a line revealed on a later frame
    ps = ''.join(f'<p class="big"{(" id=" + js(ids[k][0]) + " data-label=" + js(ids[k][1])) if ids and ids[k] else ""}>{t}</p>' for k, t in enumerate(lines))
    return f'<div class="card rule reg{(" " + cls) if cls else ""}" id="{i}" data-label="{lab}"><p class="tag">{tag}</p>' + ps + '</div>'
def mcard(i, tag, lines, lab, cls=''):
    # a card of several sentences, each its own paragraph (the reading's cards)
    return f'<div class="card{(" " + cls) if cls else ""}" id="{i}" data-label="{lab}"><p class="tag">{tag}</p>' + ''.join(f'<p>{t}</p>' for t in lines) + '</div>'
GAP = '<span class="gap"></span>'
def bank(xs): return '<p class="bank"><b class="k">Word bank:</b> ' + ' '.join(f'<span>{b}</span>' for b in xs) + '</p>'
# the blueprint's misconceptions and their corrections (lesson sheet; the blueprint's words), for the notes
MIS = {1: ('"Equal volumes of helium and argon at one temperature and pressure have equal masses."', '"They hold equal numbers of atoms. An argon atom has about ten times the mass of a helium atom."'),
       2: ('"0.08206 and 8.314 are two different gas constants."', '"They are one constant in different units: 0.08206 × 101.325 = 8.314." (The deck prints the bank\'s 0.082057 × 101.325 = 8.314, since 0.08206 × 101.325 = 8.3147.)'),
       3: ('"One mole of any gas always fills 22.4 L."', '"22.4 L/mol holds only at 0 °C and 1 atm. At 25 °C and 1 atm a mole fills 24.47 L; the molar volume is RT/P."'),
       4: ('"A balloon holding 66 times its launch volume is about 66 times as wide."', '"Volume grows as the cube of the width, so 66 times the volume is about 4 times the width."'),
       5: ('"Real gases always behave as ideal gases."', '"They come closest at low pressure and high temperature. Squeezed or cooled, attractions and the particles\' own size matter."')}
def mis(n): return f'Misconception {n} (the blueprint): {MIS[n][0]} Its correction: {MIS[n][1]}'
SAFE1C = '"mercury appears only in drawings, sealed containers are never heated, and pressurized cylinders appear only as simulations."'
WRONGNUM = 'The blueprint\'s common wrong numbers to listen for: a Celsius temperature, a gauge pressure, an R in the wrong units, a ratio upside down, grams in place of moles.'
# the word and mission icons (lesson sprite, new). Colors as the legend and plan section 3: the atoms in the reading's SP colors with
# their --ink outline, the equation's letters in their colors, moles --accent, neutral drawings --card2 and --ink
DISC = lambda x, y, r, k: f'<circle cx="{x}" cy="{y}" r="{r}" class="f-{k} k-ink" stroke-width="3"/>'
SPRITE = '''<svg class="sprite" aria-hidden="true" style="position:absolute;width:0;height:0;overflow:hidden"><defs>
<symbol id="ic-next" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M48 30v40l32-20Z" class="f-acc"/></symbol>
<symbol id="ic-back" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M72 30v40L40 50Z" class="f-acc"/></symbol>
<symbol id="ic-blank" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><rect x="34" y="30" width="52" height="34" rx="4" class="f-ink"/><path d="M52 74h16" class="k-ink" stroke-width="5" stroke-linecap="round"/></symbol>
<symbol id="ic-start" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M30 34v-8h10M90 34v-8H80M30 66v8h10M90 66v8H80" fill="none" class="k-acc" stroke-width="5" stroke-linecap="round"/><path d="M52 38v24l20-12Z" class="f-acc"/></symbol>
<symbol id="ic-avo" viewBox="0 0 160 120"><rect x="8" y="22" width="104" height="76" rx="4" class="f-card2 k-ink" stroke-width="4"/><rect x="96" y="27" width="12" height="66" rx="2" class="f-card k-ink" stroke-width="3"/><rect x="108" y="55" width="40" height="10" rx="3" class="f-card k-ink" stroke-width="3"/>''' + DISC(30, 44, 10, 'he') + DISC(56, 76, 10, 'he') + DISC(78, 44, 10, 'he') + DISC(30, 80, 10, 'he') + '''</symbol>
<symbol id="ic-igl" viewBox="0 0 160 120"><rect x="6" y="18" width="148" height="84" rx="14" class="f-card2 k-ink" stroke-width="3"/><text x="80" y="76" text-anchor="middle" font-size="40" font-weight="700"><tspan class="f-an">P</tspan><tspan class="f-ink">V</tspan><tspan class="f-ink">=</tspan><tspan class="f-acc">n</tspan><tspan class="f-muted">R</tspan><tspan class="f-temp">T</tspan></text></symbol>
<symbol id="ic-R" viewBox="0 0 160 120"><rect x="28" y="8" width="104" height="104" rx="12" class="f-card2 k-ink" stroke-width="3"/><text x="62" y="80" text-anchor="middle" font-size="64" font-weight="700" class="f-muted">R</text><path d="M94 40h24M94 60h24M94 80h24" class="k-ink" stroke-width="5" stroke-linecap="round"/></symbol>
<symbol id="ic-vm" viewBox="0 0 160 120"><path d="M30 42h64v64H30Z" class="f-card2 k-ink" stroke-width="4" stroke-linejoin="round"/><path d="M30 42l22-22h64L94 42Z" class="f-card2 k-ink" stroke-width="4" stroke-linejoin="round"/><path d="M94 42l22-22v64l-22 22Z" class="f-card2 k-ink" stroke-width="4" stroke-linejoin="round"/><text x="62" y="82" text-anchor="middle" font-size="22" font-weight="700" class="f-acc">1 mol</text></symbol>
<symbol id="ic-sonde" viewBox="0 0 160 120"><circle cx="80" cy="38" r="30" class="f-card2 k-ink" stroke-width="4"/><path d="M80 68v22" class="k-ink" stroke-width="3"/><rect x="68" y="90" width="24" height="22" rx="3" class="f-card k-ink" stroke-width="3"/><path d="M104 92q10 6 0 12M112 88q14 10 0 20" fill="none" class="k-muted" stroke-width="3" stroke-linecap="round"/></symbol>
<symbol id="ic-m1" viewBox="0 0 160 120"><path d="M6 96h148" class="k-ink" stroke-width="4"/><circle cx="80" cy="34" r="26" class="f-card2 k-ink" stroke-width="4"/><path d="M80 60v16" class="k-ink" stroke-width="3"/><rect x="70" y="76" width="20" height="16" rx="3" class="f-card k-ink" stroke-width="3"/><path d="M20 106h120" class="k-muted" stroke-width="4" stroke-dasharray="10 8"/></symbol>
<symbol id="ic-m2" viewBox="0 0 160 120"><rect x="14" y="10" width="60" height="46" rx="8" class="f-card2 k-ink" stroke-width="3"/><rect x="86" y="10" width="60" height="46" rx="8" class="f-card2 k-ink" stroke-width="3"/><rect x="14" y="64" width="60" height="46" rx="8" class="f-card2 k-ink" stroke-width="3"/><rect x="86" y="64" width="60" height="46" rx="8" fill="none" class="k-ink" stroke-width="3" stroke-dasharray="8 6"/><text x="44" y="44" text-anchor="middle" font-size="30" font-weight="700" class="f-an">P</text><text x="116" y="44" text-anchor="middle" font-size="30" font-weight="700" class="f-ink">V</text><text x="44" y="98" text-anchor="middle" font-size="30" font-weight="700" class="f-acc">n</text><text x="116" y="98" text-anchor="middle" font-size="30" font-weight="700" class="f-ink">?</text></symbol>
<symbol id="ic-m3" viewBox="0 0 160 120"><path d="M23.1 64H56.9L68 96a8 8 0 0 1-8 10H20a8 8 0 0 1-8-10Z" class="f-water"/><path d="M30 14h20v30l18 52a8 8 0 0 1-8 10H20a8 8 0 0 1-8-10l18-52Z" fill="none" class="k-ink" stroke-width="4" stroke-linejoin="round"/><rect x="26" y="10" width="28" height="11" rx="3" class="f-card2 k-ink" stroke-width="3"/><path d="M40 32V7a4 4 0 0 1 4-4H70a4 4 0 0 1 4 4V32a4 4 0 0 0 4 4H88" fill="none" class="k-ink" stroke-width="4"/><rect x="88" y="24" width="62" height="24" rx="4" class="f-card2 k-ink" stroke-width="3"/><path d="M118 28v16" class="k-ink" stroke-width="4"/><path d="M118 36h34" class="k-ink" stroke-width="4"/></symbol>
</defs></svg>'''

S = []
DQ = 'A weather balloon leaves Corpus Christi 1.5 m across. How wide is it 30 km up, and why does it burst?'
LEAD = '"A National Weather Service team at Corpus Christi releases a balloon about 1.5 m across, and two hours later it bursts more than 30 km up."'
# ---------- 1 cover
S.append(slide('s01','t-cover','The ideal gas law','Lesson 7.5','Reading §7.5',f'''    <div class="card dq reg"><p class="tag">Driving question</p><p>{DQ}</p></div>
    <div class="r800">
      <div class="key">{use('ic-next','Next button')}<b>Next</b><span>next step</span></div>
      <div class="key">{use('ic-back','Back button')}<b>Back</b><span>one step back</span></div>
      <div class="key">{use('ic-blank','Blank button')}<b>Blank</b><span>zoom part by part<br>twice fast: blank</span></div>
      <div class="key">{use('ic-start','Start button')}<b>Start</b><span>full screen</span></div>
    </div>''',
 '<b>Driving question.</b> The reading\'s two sentences, unchanged (9 and 11 words; plan call 3). The blueprint\'s lead sentence: ' + LEAD + ' Slide 3 shows the scene; slides 15 and 16 answer it; the exit ticket (slide 24) argues it. No picture here: the reading\'s opener drawing shows the balloon at its burst size, the answer. '
 '<b>Order.</b> Unit 7: 7.1 the model of moving particles; 7.2 pressure; 7.3 and 7.4 the amount of gas held fixed (Boyle\'s, Charles\'s and Gay-Lussac\'s laws, and the combined gas law); 7.5 all four quantities and the ideal gas law; 7.6 mixtures of gases. The thread for today: "Four quantities, one law." '
 '<b>Periods.</b> Two periods. Period 1 (slides 1 to 13): Avogadro\'s law, the four laws joined in PV = nRT, the one constant R, using PV = nRT, molar volumes (objective 7.5.1 and the first half of 7.5.2). '
 'Period 2 (slides 14 to 26): the balloon\'s flight and size, gas from a reaction, real gases, I do, we do, you do, the checkpoints and the exit ticket (the rest of 7.5.2 and 7.5.3). Period 1 ends at slide 13; period 2 starts at slide 14 with the warm-up. '
 '<b>Assumed.</b> Unit 6\'s moles, molar masses and mole ratios; Lessons 7.3 and 7.4\'s laws, the combined gas law included; the kelvin scale (K = °C + 273.15). Students need a calculator with a cube-root key. '
 '<b>Models.</b> The cylinder (slides 6, 7 and 13) is a model: flat, slowed down, the atoms drawn larger and so closer than in air; its caption prints how much it is slowed and how much larger the atoms are drawn, and ends "Colors are a code." The tiles and the cubes draw a calculation. The balloon\'s flight uses the U.S. Standard Atmosphere, a model of average air, not a weather reading. The reaction is a drawing with calculated readings, labeled "Simulation only." The real-gas wall (slide 18) is a sketch, not to scale. '
 '<b>Safety for the whole deck</b> (the blueprint\'s 1(C)): ' + SAFE1C + ' So slide 19\'s steel cylinder is a calculation, never a cylinder handled. Hydrogen is flammable; 7.5 runs no demonstration (slide 17\'s reaction is a drawing). '
 '<b>Words.</b> Standard temperature and pressure is named once, on slide 11, as a reference condition that sources define differently; everywhere else the deck writes the temperature and pressure out. '
 '<b>Honors.</b> The reading\'s Honors boxes are in the notes only, never on screen, never assessed: "Density from the ideal gas law" on slide 7, "The van der Waals equation" on slide 18. '
 '<b>Sources.</b> OpenStax Chemistry 2e 9.2, 9.3 and 9.6; NIST CODATA 2022 (the Avogadro and Boltzmann constants, so R); the National Weather Service\'s Radiosonde Observation fact sheet, Upper Air Sites and Amarillo pages; the U.S. Standard Atmosphere, 1976; NIST Chemistry WebBook SRD 69; Jensen 2003 (the history of R); Unit 6, Lesson 6.6. '
 '<b>Clicker.</b> Logitech R800: Next = PageDown, Back = PageUp (while zoomed: exit the zoom), Start/stop = F5 then Escape, Blank = period. Blank zooms one part of the slide per press, animation first; '
 'the press after the last part exits; two fast presses on an unzoomed slide blank the screen. Mouse: click an option to mark it right or wrong; click the slide number or the section label for the slide list. '
 'Laptop: N notes, O overview, T theme, Ctrl+P run-sheet.',
 [dict(note='Two periods. Read the driving question aloud; students copy it. Show the four clicker buttons once, so a zoom or a blank screen is on purpose.')]))
# ---------- 2 hook: two party balloons (the deck's own everyday puzzle; no chemistry; plan call 4)
S.append(slide('s02','t-hook','Two party balloons','Hook','Reading §7.5.1 (an everyday puzzle)',f'''    {sim('s02-sim','party','Two party balloons of one size, labeled helium and air, held at mid-height by a hand between a ceiling and a floor; then the hand opens: the helium balloon rises to the ceiling and the air balloon drifts down to the floor.')}
    <div class="stack card band">
      <div class="hl" id="s02-l0"><p class="line">Two party balloons, the same size. One holds helium. One holds air.</p><p class="line" data-label="predict">Let go of both. What will each balloon do?</p></div>
      <p class="line" id="s02-l1" data-label="let go">The helium balloon rises to the ceiling. The air balloon drifts down.</p>
      <div class="anl" id="s02-an" data-label="an everyday puzzle"><p class="tag">An everyday puzzle</p><p class="anlt">Same size. Same pressure inside. Why does only one&nbsp;float?</p></div>
    </div>''',
 'No chemistry yet: the deck\'s own everyday puzzle (plan call 4; the reading has no hook of its own here). Two balloons of one size, one of helium and one of air. Let go, one floats to the ceiling and one drifts to the floor. '
 'The prediction is easy on purpose: an entry for every student. Collect answers; do not judge. Leave the puzzle open: slide 7 answers it (equal numbers of particles, not equal masses; the helium has about one seventh the mass of the air it pushes aside). '
 'The other candidate hook, blowing up a balloon one breath at a time, would show Avogadro\'s law before slide 6\'s prediction, so it is not used.',
 [dict(show='s02-l0',stage='s02-sim:held',focus='s02-sim',note='Two party balloons, the same size: one holds helium, one holds air. Prediction: let go of both. What will each balloon do? Hands up for "both rise", "both fall", "one of each". Collect; do not judge.'),
  dict(hide='s02-l0',show='s02-l1',stage='s02-sim:go',note='The hand opens. The helium balloon rises to the ceiling; the air balloon drifts down to the floor. The prediction\'s answer. Ask: the same size, so what is different inside?'),
  dict(hide='s02-l1',show='s02-an',note='An everyday puzzle: same size, same pressure inside. Why does only one float? Leave it open: slide 7 answers it. Do not say "lighter gas" yet; ask what "lighter" could mean for gas particles.')]))
# ---------- 3 launch: a weather balloon at Corpus Christi
LL = [('A weather balloon at Corpus Christi, on the coast. It is about 1.5 m across.', None),
      ('The team lets go. How high do you think it will climb?', 'predict'),
      ('It rises. It carries a radiosonde, a small instrument package. It radios the air\'s pressure and temperature every second.', 'it rises'),
      ('About two hours later, more than 30 km up, it bursts.', 'it bursts')]
S.append(slide('s03','t-launch','A weather balloon at Corpus Christi','Launch','Reading §7.5 opener',f'''    {sim('s03-sim','launch','A sketch of the beach at Corpus Christi: two team members hold a weather balloon about 1.5 meters across, its radiosonde hanging below on a line; then they let go and the balloon rises out of the top of the picture with its radiosonde.')}
    <div class="card band fband" id="s03-band"><div class="stack">
''' + '\n'.join(f'      <p class="line" id="s03-l{k}"{(" data-label=" + js(l)) if l else ""}>{t}</p>' for k, (t, l) in enumerate(LL)) + f'''
    </div>
    {mcaps('s03-sim', [0], 's03-band')}</div>
    <div class="card dq reg" id="s03-dq" data-label="driving question"><p>{DQ}</p></div>
    <div class="qrow" id="s03-st" data-label="write 60 s"><div><ol class="frames"><li>I think the balloon bursts because {GAP}.</li></ol>{bank(["air","gas","size","height"])}</div><div class="timer"></div></div>''',
 'The reading\'s opener: "On the coast at Corpus Christi, a National Weather Service team releases a weather balloon filled with helium or hydrogen. Stations at Amarillo, Brownsville, Dallas/Fort Worth, Del Rio and Midland do the same, at about 6 a.m. and 6 p.m. while daylight saving time is in force (5 a.m. and 5 p.m. in winter). Each balloon carries a radiosonde that radios the air\'s pressure, temperature and humidity every second. At launch the balloon is about 1.5 m across. About two hours later, more than 30 km up, it bursts." '
 'The blueprint\'s lead sentence: ' + LEAD + ' The deck runs no demonstration: the beach is a sketch, not to scale. Collect the heights; most guesses are far lower than 30 km. Do not resolve the burst. '
 'The starter and its bank are the deck\'s own and neutral; the reading\'s four starters belong to the exit ticket (slide 24). Listen for "the sun heats it" and "the gas freezes" (u75-s5\'s wrong options) and "it gets 66 times wider" (' + mis(4) + ') The answer comes on slides 15 and 16.',
 [dict(show='s03-l0',stage='s03-sim:ground',focus='s03-sim',note='A weather balloon at Corpus Christi, on the coast, about 1.5 m across. Teams at Amarillo, Brownsville, Dallas/Fort Worth, Del Rio and Midland launch too, at about 6 a.m. and 6 p.m. The caption says it: a sketch, not to scale.'),
  dict(hide='s03-l0',show='s03-l1',note='Prediction: the team lets go. How high do you think it will climb? Students write a height. Collect three answers on the board; do not judge.'),
  dict(hide='s03-l1',show='s03-l2',stage='s03-sim:up',note='It rises with its radiosonde, a small instrument package. It radios the air\'s pressure, temperature and humidity every second. Read "radiosonde" as "ray-dee-oh-sond". It is filled with helium or hydrogen.'),
  dict(hide='s03-l2',show='s03-l3',note='About two hours later, more than 30 km up, it bursts. Compare with the guesses on the board: most were far lower.'),
  dict(hide=['s03-sim','s03-band'],show='s03-dq',note='Read the driving question. Students copy it at the top of the notebook page.'),
  dict(show='s03-st',timer=60,note='Sixty seconds with the starter. Collect two answers; do not correct. Listen for "the sun heats it", "the gas freezes" and "it gets 66 times wider" (misconception 4). Slides 15 and 16 answer the question; the exit ticket (slide 24) argues it.')]))
# ---------- 4 predict now (the reading's anticipation guide ag1, ag3, ag4 as A, B or C; plan call 6)
def pq(p, n, q, opts, lab, col=True):
    o = ''.join(f'<li class="opt"><b>{l}</b><span>{t}</span></li>' for l, t in zip('ABC', opts))
    return f'      <div class="card check" id="{p}" data-label="{lab}" data-mode="pick"><p class="tag">Question {n}</p><p class="q">{q}</p><ol class="opts{" col1" if col else ""}" data-lay="{"col" if col else "row"}">{o}</ol></div>'
Q1 = 'Two balloons of one size, at one temperature and pressure, hold helium and argon. How do their masses compare?'
Q2 = 'Does one mole of any gas always fill 22.4 L?'
Q3 = 'A weather balloon grows to 66 times its launch volume. How many times as wide is it?'
QO1 = ['The argon balloon has more mass.', 'They have equal masses.', 'The helium balloon has more mass.']
QO2 = ['Yes: every gas, at any conditions.', 'No: each gas has its own molar volume.', 'No: only at 0 °C and 1 atm.']
QO3 = ['About 66 times', 'About 4 times', 'About 22 times']
S.append(slide('s04','t-routine pn','Predict now','Predict','Reading §7.5 Before you read',f'''    <div class="scale lbl"><span class="nw">A&nbsp;=&nbsp;1 finger</span><span class="nw">B&nbsp;=&nbsp;2 fingers</span><span class="nw">C&nbsp;=&nbsp;3 fingers</span></div>
    <div class="pnq">
      <div class="stack top">
{pq('s04-q1',1,Q1,QO1,'question 1')}
{pq('s04-q2',2,Q2,QO2,'question 2')}
{pq('s04-q3',3,Q3,QO3,'question 3',False)}
      </div>
    </div>''',
 'No answers on this slide. Students keep their letters; slide 24 returns all three answers. The questions are the reading\'s anticipation guide statements ag1, ag3 and ag4 as A, B or C, one per objective; the options are the deck\'s own (the guide has statements only; plan call 6). '
 'ag2 ("0.08206 and 8.314 are two different gas constants.") is slide 9\'s check (u75-r4, the same idea); ag5 ("Real gases behave most like ideal gases at low pressure and high temperature.") was deck 7.1\'s Predict-now question 3, so it is not asked again.',
 [dict(show='s04-q1',note='Hands up: one finger A, two B, three C. Count and write the counts on the board. Do not react. A mouse click on an option only highlights it; there is no grading on this slide. Listen for "equal masses" (misconception 1).'),
  dict(hide='s04-q1',show='s04-q2',note='Count hands. Listen for "yes, every gas" (misconception 3).'),
  dict(hide='s04-q2',show='s04-q3',note='Count hands. Listen for "about 66 times" (misconception 4). Keep the three counts for slide 24.')]))
# ---------- 5 targets and words
W = [('ic-avo','Avogadro\'s law','ley de Avogadro','links a gas\'s volume to its moles, at one temperature and pressure'),
     ('ic-igl','ideal gas law','ley de los gases ideales','PV = nRT: pressure, volume, moles and kelvin temperature, joined by R'),
     ('ic-R','ideal gas constant','constante de los gases ideales','R: the number that joins P, V, n and T in PV = nRT'),
     ('ic-vm','molar volume','volumen molar','the volume one mole of gas fills, always stated with its temperature and pressure'),
     ('ic-sonde','radiosonde','radiosonda','a small instrument package a weather balloon carries up; it radios its&nbsp;readings')]
WIC = {'ic-avo':'a cylinder of helium atoms with a piston','ic-igl':'the letters P V equals n R T in their colors','ic-R':'a card with a large R and three short lines',
       'ic-vm':'a cube labeled 1 mol','ic-sonde':'a weather balloon with a small box hanging below it'}
wcs = [f'        <div class="wcard" id="s05-w{k+1}">{use(i,"Icon: "+WIC[i],vb="0 0 160 120")}<p class="t">{t}</p><p class="es">{es}</p><p class="m">{m}</p></div>' for k,(i,t,es,m) in enumerate(W)]
ICAN = [('7.5.1','explain Avogadro\'s law, and how PV = nRT joins four gas laws.'),('7.5.2','use PV = nRT to find molar volumes and a balloon\'s size.'),
        ('7.5.3','find a reaction\'s gas volume, and say when gases are not ideal.')]
# the pressure swatch draws the canvas hit mark (7.1's): an --ink wall line and a 6 px --an arc with round caps beside it
SW = '<svg class="sw" viewBox="0 0 {w} 46" aria-hidden="true">{b}</svg>'
LEG = (f'<span>{SW.format(w=40, b="<path d=\"M12 4v38\" class=\"k-ink\" stroke-width=\"4\"/><path d=\"M22.3 7A59.3 59.3 0 0 1 22.3 39\" fill=\"none\" class=\"k-an\" stroke-width=\"6\" stroke-linecap=\"round\"/>")}pressure (P)</span>'
       '<span><i class="i-t">T</i>temperature (T)</span><span><i class="i-n">#</i>particles (number, speed, energy)</span>'
       f'<span>{SW.format(w=132, b=DISC(21, 23, 17, "he") + DISC(66, 23, 17, "ar") + DISC(111, 23, 17, "co2"))}gas particle (color = which gas)</span>'
       '<span><i class="i-mol">mol</i>moles (amount)</span><span><i class="i-g">g</i>grams (mass)</span>')
S.append(slide('s05','t-words','Targets and words','Targets','Reading §7.5 Vocabulary',f'''    <div class="stack">
      <div class="card" id="s05-ican" data-label="targets"><p class="tag">I can</p><ul class="ican">
''' + '\n'.join(f'        <li><b>{a}</b><span>{b}</span></li>' for a, b in ICAN) + f'''</ul></div>
      <div class="words w2" id="s05-wa" data-label="words 1 and 2">
{chr(10).join(wcs[:2])}
      </div>
      <div class="words" id="s05-wb" data-label="words 3 to 5">
{chr(10).join(wcs[2:])}
      </div>
    </div>
    <div class="legend" id="s05-leg" data-label="color code">{LEG}</div>''',
 'The Unit 7 color code (plan section 3): 7.1\'s four legend entries word for word, then Unit 6\'s two. Pressure (P) is blue, an arc just outside a wall line (the wall-hit marks on slide 6\'s piston); temperature (T) a burnt orange; particles (number, speed, energy) violet (lilac in the dark theme); gas particles in the reading\'s species colors, each disc with a dark outline: helium orange, argon purple, carbon dioxide gray. Then moles (amount) teal and grams (mass) brown, as in Unit 6. '
 'Volume is ink with its unit (no legend entry). In PV = nRT the letters keep these colors: P blue, V ink, n teal, R gray (a constant), T orange. '
 'The five words are the glossary\'s, each meaning cut to 14 words or fewer, with the Spanish cognates. Two meanings are reworded on purpose so no card answers a later prediction or check (plan call 24): the glossary\'s Avogadro\'s law says "volume is directly proportional to the amount in moles" (slide 6\'s prediction), and its ideal gas constant says "one constant written in different units" (slide 9\'s check). '
 'Others said where they come up: standard temperature and pressure (temperatura y presión estándar, slide 11), mole (mol), molar mass (masa molar), stoichiometry (estequiometría), mole ratio (relación molar), conversion factor (factor de conversión), law of combining volumes (ley de los volúmenes de combinación).',
 [dict(show='s05-ican',note='Read the three targets. Students copy 7.5.1 to 7.5.3. They rate themselves on slide 25.'),
  dict(hide='s05-ican',show='s05-wa',note='Choral reading: English term, then the Spanish cognate. Avogadro\'s law (ley de Avogadro): it links a gas\'s volume to its moles, at one temperature and pressure. Ideal gas law (ley de los gases ideales): PV = nRT, read "P V equals n R T".'),
  dict(hide='s05-wa',show='s05-wb',note='Ideal gas constant (constante de los gases ideales): R, the number that joins P, V, n and T. Molar volume (volumen molar): always stated with its temperature and pressure. Radiosonde (radiosonda): the weather balloon\'s instrument package.'),
  dict(show='s05-leg',note='Color code: pressure blue, temperature burnt orange, particles violet, each gas its own color with a dark outline; then moles teal and grams brown, as in Unit 6. Colors are a code: every model\'s caption says so.')]))
# ---------- 6 Avogadro's law (wide; the cylinder over h230 (the same room as the Watch, so add9 resumes without a jump); the hits card covers it; the check alone; the rule card; the Watch in the
# band (h230) under the cylinder at the end of add9)
AV_CHECK = check('s06','A balloon is filled to twice as many moles, at one temperature and pressure. What happens to its volume?',['It halves.','It doubles.','It stays the same: the pressure is constant.'],True,
  'Twice the particles fill twice the space.','B',['Adding gas does not shrink a balloon. Volume and moles rise together.',None,'The pressure stays the same because the balloon grows.'])
S.append(slide('s06','t-concept wide','Avogadro\'s law','Avogadro','Reading §7.5.1',f'''    {sim('s06-sim','avo','A model cylinder 12 nanometers long with a free piston on the right: six helium atoms, orange discs, move inside with the piston at 6 nanometers; then three more atoms enter one by one through a port in the left wall, and the piston glides out to 9 nanometers while the atoms keep moving and marks show their hits on the piston.')}
{band('s06-row','h230',caps('s06',[('A model: 6 helium atoms in a cylinder. The piston is free, so the pressure stays the&nbsp;same.','the model'),('Add 3 more atoms at the same temperature. What will the piston do?','predict'),
  ('The piston moves out. 9 atoms fill 1.5 times the space.','add 3 atoms')]),'s06-sim',(0,1))}
{band('s06-rowb','h230',caps('s06',[('Watch: 0.100 mol of helium fills 2.40 L. It is filled to 0.150 mol.','watch'),('What is its new volume, V₂?','the question'),
  (eqline('V₂ = V₁ × n₂/n₁ = 2.40 L × 0.150 mol ÷ 0.100 mol'),'the working'),(eqline('= 3.60 L') + ': 1.5 times the gas fills 1.5 times the space.','the answer')],start=3),'s06-sim',(0,1))}
{cover('s06-cv',mcard('s06-c1','Why the piston moves',['At first, more atoms hit each bit of the piston each second.','The gas pushes harder than the air outside.','The piston moves out until the hits are back to normal.'],'why it moves'),'card')}
{cover('s06-cq',AV_CHECK,'check','pcover pchk')}
{cover('s06-cv2',rulecard('s06-rule',['Avogadro\'s law: at one temperature and pressure, volume is proportional to moles.','V₁/n₁ = V₂/n₂','Twice the moles fill twice the space.']),'rule')}''',
 'The reading\'s §7.5.1: "Lessons 7.3 and 7.4 kept the amount of gas fixed. Filling a balloon changes it. In 1811 Amedeo Avogadro had an idea. Equal volumes of gases at the same temperature and pressure hold equal numbers of molecules. Unit 6 used this idea. Turned around, it says more. At a constant temperature and pressure, volume is directly proportional to moles: V₁/n₁ = V₂/n₂. This is Avogadro\'s law." '
 'The thread, "Four quantities, one law.", is first said here: Lessons 7.3 and 7.4 kept the amount of gas fixed; filling a balloon changes it, and n is the fourth quantity. Unit 6 used Avogadro\'s idea for the law of combining volumes. '
 'The model is the reading\'s Avogadro model, flat: the reading\'s 20, 30 and 40 particles become 6 and 9 here, the same ratio with room (plan call 7); 9 ÷ 6 = 1.5, and the piston moves from 6 nm to 9 nm. The model prints no pressure (flat discs give no honest kPa); 300 K is in the caption. '
 'The check is u75-r2, its stem cut (call 5); the bank\'s full stem: "More helium is pumped into a balloon at a constant temperature and pressure until it holds twice as many moles. What happens to its volume?" Its options: "It doubles" / "It halves" / "It stays the same, because the pressure is constant". '
 'Its feedback for C in full: "The pressure stays the same because the balloon grows. Twice the particles, at the same speed, would push twice as hard on the same walls." The Watch is the reading\'s we1. ' + mis(1) + ' (it starts to break on slide 7).',
 [dict(show=['s06-sim','s06-row','s06-p0','s06-p1'],stage='s06-sim:n6/still',focus='s06-sim',note='A model: 6 helium atoms in a cylinder with a free piston, at rest for now. The air outside pushes on the piston, so the pressure stays the same. Prediction: add 3 more atoms at the same temperature. What will the piston do? Hands up for "in", "out", "stay". Listen for "the pressure goes up" (r2\'s C).'),
  dict(hide=['s06-p0','s06-p1'],show='s06-p2',stage='s06-sim:add9',note='Three atoms enter one by one through the port. Then the piston glides out from 6 nm to 9 nm. 9 atoms fill 1.5 times the space: 9 ÷ 6 = 1.5. The prediction\'s answer: out.'),
  dict(hide=['s06-sim','s06-row'],show=['s06-cv','s06-c1'],note='The reading\'s particle picture: at first more atoms hit each bit of the piston each second, so the gas pushes harder than the air outside. The piston moves out until the hits are back to normal. Point back at the marks on the piston.'),
  dict(hide='s06-cv',show=['s06-cq','s06-check'],note='Hands up for A, B or C. The check stands alone, its conditions in its stem. Listen for "it stays the same, the pressure is constant".'),
  dict(show='s06-ans',hide='s06-q',cls={'s06-b':'right','s06-check':'done'},note='The question steps back for the answer line (the 35-word budget). ' + ans_note('B','it doubles. At one temperature and pressure, volume is proportional to moles: twice the particles fill twice the space.',[('A','it halves','adding gas does not shrink a balloon; volume and moles rise together.'),('C','the pressure is constant','the pressure stays the same because the balloon grows. Twice the particles, at the same speed, would push twice as hard on the same walls.')])),
  dict(hide='s06-cq',show=['s06-cv2','s06-rule'],note='Students copy the rule card: Avogadro\'s law. At one temperature and pressure, volume is proportional to moles: V₁/n₁ = V₂/n₂, read "V one over n one equals V two over n two". Twice the moles fill twice the space.'),
  dict(hide='s06-cv2',show=['s06-sim','s06-rowb','s06-p3','s06-p4'],stage='s06-sim:add9',focus='s06-sim',note='Watch (the reading\'s we1): a balloon holds 0.100 mol of helium in 2.40 L. At the same temperature and pressure it is filled to 0.150 mol. What is its new volume? Students guess first. The cylinder above is the end of the model\'s run.'),
  dict(show=['s06-p3','s06-p5','s06-p6'],stage='s06-sim:add9',note='Given V₁ = 2.40 L, n₁ = 0.100 mol, n₂ = 0.150 mol. V₂ = V₁ × n₂/n₁ = 2.40 L × 0.150 mol ÷ 0.100 mol = 3.60 L. Check: 1.5 times the gas fills 1.5 times the space. The question steps back; the stem stays.')]))
# ---------- 7 equal numbers, not equal masses (wide; two cylinders over h216, then h130; the card covers them; the check alone; pair/mass;
# the masses card and the floating card cover the picture)
S.append(slide('s07','t-concept wide','Equal numbers, not equal masses','Avogadro','Reading §7.5.1',f'''    {sim('s07-sim','avo','Two model cylinders side by side, each 7.5 nanometers long with a free piston, each holding 6 helium atoms with its piston at 6 nanometers; then the right cylinder\'s atoms become argon in place, larger purple discs, and both gases move: the argon atoms move slower, their hits on the piston come less often, and the two pistons stay at the same place; then the chips show the mass of each gas.')}
{band('s07-row','h216',caps('s07',[('Two cylinders, each with 6 helium atoms. The free pistons sit at the same place.','the model'),('Now put 6 argon atoms in the right cylinder instead.','predict'),
  ('Argon is about ten times heavier. What will its piston do?','predict')]),'s07-sim',(0,1))}
{band('s07-rowb','h130',caps('s07',[('The piston stays put. Argon hits less often, but each hit is harder.','argon'),('Equal numbers, not equal masses.','the masses')],start=3),'s07-sim',(0,1))}
{cover('s07-cv',mcard('s07-c1','Why it stays put',['All gases at one temperature have the same average kinetic&nbsp;energy.','So a light, fast atom and a heavy, slow one push equally.'],'why'),'card')}
{cover('s07-cq',check('s07','Identical balloons at one T and P hold helium and nitrogen. Which is true?',['Nitrogen holds more particles: they are heavier.','Helium holds more particles: they are smaller.','They hold equal numbers of particles.'],True,
  'Equal volumes at one T and P hold equal numbers, whatever the gas.','C',['Heavier particles move more slowly but hit harder. Equal volumes hold equal&nbsp;numbers.','In a gas the particles are far apart, so their size hardly matters.',None]),'check','pcover pchk')}
{cover('s07-cv2',mcard('s07-c2','The masses',['A mole of helium is 4.003 g. A mole of air is about 29 g.','So the helium has about one seventh the mass of the air.'],'the masses'),'card')}
{cover('s07-cv3',mcard('s07-c3','Why it floats',['That is why it floats: it weighs less than the air it pushes aside.'],'why it floats'),'card')}''',
 'The reading\'s §7.5.1: "The particle picture explains it. Add particles to a balloon. At first more of them hit each bit of wall each second." and "All gases at the same temperature have the same average kinetic energy, so a light, fast atom and a heavy, slow one push equally; equal volumes hold equal numbers of particles, whatever the gas." '
 'The swap is the reading\'s own Try it ("Then switch to argon and compare the volume and the mass."): a thought experiment, not a real process. Argon atoms move √(39.95 ÷ 4.003) = 3.16 times slower, so their hits come less often, but each hit is harder. '
 '39.95 ÷ 4.003 = 9.98, "about ten times": six helium atoms are 24.02 u and six argon atoms 239.7 u (read "u" as atomic mass units). The reading\'s On your own (we3): "A party balloon holds 0.150 mol of helium. An identical balloon at the same temperature and pressure is filled with argon (39.95 g/mol). What mass of argon does it hold?" Same volume, temperature and pressure, so the same amount: 0.150 mol × 39.95 g/mol = 5.99 g, about ten times the 0.600 g of helium. '
 'The hook answered: 4.003 g against about 29 g a mole, about one seventh; with its rubber, the helium balloon weighs less than the air it pushes aside, so it floats; the air balloon does not. Predict now Q1 is answered here. u75-r1, said: a helium balloon and an argon balloon of one volume at one T and P share the same number of atoms, not the same mass or density. '
 'The check is u75-s1, its stem cut (call 5); the bank\'s full stem: "Two identical balloons at the same temperature and pressure hold helium and nitrogen. Which statement is true?" Its options: "They hold equal numbers of particles" / "The nitrogen balloon holds more particles, because they are heavier" / "The helium balloon holds more particles, because they are smaller". ' + mis(1) + ' '
 '<b>Honors, notes only, never assessed</b> (the reading\'s box "Density from the ideal gas law", in full): "The ideal gas law also gives a gas\'s density. Since n = mass/M, PV = (mass/M)RT, so mass/V = PM/RT. At 25 °C and 1 atm, carbon dioxide (44.01 g/mol) has a density of 1.80 g/L, and air (about 28.96 g/mol) 1.18 g/L, so carbon dioxide sinks and collects in low places."',
 [dict(show=['s07-sim','s07-row','s07-p0','s07-p1','s07-p2'],stage='s07-sim:pair/still',focus='s07-sim',note='Two model cylinders, each with 6 helium atoms; the free pistons sit at the same place. Prediction: now put 6 argon atoms in the right cylinder instead. Argon is about ten times heavier. What will its piston do? Hands up for "in", "out", "stay". Listen for "heavier gas pushes harder, so out" and "heavy atoms sink, so in".'),
  dict(hide='s07-row',show=['s07-rowb','s07-p3'],stage='s07-sim:pair',note='The right cylinder\'s atoms become argon in place, a thought experiment (the reading\'s Try it). The piston stays put. Argon hits less often, but each hit is harder: watch the marks on the two pistons. The prediction\'s answer.'),
  dict(hide=['s07-sim','s07-rowb'],show=['s07-cv','s07-c1'],note='Why: all gases at one temperature have the same average kinetic energy (Lesson 7.1). So a light, fast atom and a heavy, slow one push equally.'),
  dict(hide='s07-cv',show=['s07-cq','s07-check'],note='Hands up for A, B or C. The check stands alone; T and P are read "temperature" and "pressure". Listen for "nitrogen, heavier, more particles" (misconception 1).'),
  dict(show='s07-ans',hide='s07-q',cls={'s07-c':'right','s07-check':'done'},note='The question steps back for the answer line (the 35-word budget). ' + ans_note('C','they hold equal numbers of particles. Equal volumes at one temperature and pressure hold equal numbers, whatever the gas.',[('A','nitrogen, heavier','heavier particles move more slowly but hit harder; equal volumes hold equal numbers.'),('B','helium, smaller','in a gas the particles are far apart, so their size hardly matters; equal volumes hold equal numbers.')])),
  dict(hide='s07-cq',show=['s07-sim','s07-rowb','s07-p4'],stage='s07-sim:pair/mass',focus='s07-sim',note='The answer\'s picture: the mass of the gas, 24.02 u of helium against 239.7 u of argon, about 10 times. Read "u" as atomic mass units. Equal numbers, not equal masses. Predict now Q1 is answered: the argon balloon has more mass.'),
  dict(hide=['s07-sim','s07-rowb'],show=['s07-cv2','s07-c2'],note='A mole of helium is 4.003 g; a mole of air is about 29 g. So the helium has about one seventh the mass of the air. The reading\'s we3, said: 0.150 mol of helium is 0.600 g; the same balloon of argon holds 5.99 g.'),
  dict(hide='s07-cv2',show=['s07-cv3','s07-c3'],note='The hook answered: the helium balloon, rubber and all, weighs less than the air it pushes aside, so it floats. The air balloon weighs a little more than the air it pushes aside (its rubber), so it drifts down.')]))
# ---------- 8 one law for all four (t-concept: the cards one at a time beside the equation card; the table under both from row 1; the check
# alone covers the slide)
EQ = '<span class="q-P">P</span><span class="q-V">V</span> = <span class="q-n">n</span><span class="q-R">R</span><span class="q-T">T</span>'
EQL = '<span class="q-P">pressure</span> · <span class="q-V">volume</span> · <span class="q-n">moles</span> · <span class="q-R">R</span> ·&nbsp;<span class="q-T">kelvin&nbsp;temperature</span>'
T8 = [('n and T','PV = constant','Boyle\'s'),('n and P','V/T = constant','Charles\'s'),('n and V','P/T = constant','Gay-Lussac\'s'),('P and T','V/n = constant','Avogadro\'s'),('n only','PV/T = constant','combined')]
t8r = '\n'.join(f'          <tr><td><span class="tv" data-b="s08-t{k+1}" data-label="row {k+1}">{ql(a)}</span></td><td><span class="tv" data-b="s08-t{k+1}"><span class="nw">{ql(b)}</span></span></td><td><span class="tv" data-b="s08-t{k+1}">{c}</span></td></tr>' for k, (a, b, c) in enumerate(T8))
S.append(slide('s08','t-concept','One law for all four','Ideal gas law','Reading §7.5.1',f'''    <div class="s08g" id="s08-g">
      <div class="s08top">
        <div class="s08cards">
          <div class="card" id="s08-c0" data-label="four laws"><p class="tag">Four laws</p><p>Four laws now describe a gas. One equation holds them all.</p></div>
          {rulecard('s08-rule',['P is the absolute pressure. T is the kelvin temperature.','R, the ideal gas constant, is the same for every gas.'])}
          <div class="card" id="s08-c1" data-label="Clapeyron"><p class="tag">1834</p><p>Émile Clapeyron first joined Boyle\'s and Charles\'s laws, in 1834.</p></div>
          {bigcard('s08-pr','Hold n and T fixed. Which law is&nbsp;left?','predict')}
          <div class="card" id="s08-c2" data-label="an ideal gas"><p class="tag">An ideal gas</p><p>An ideal gas follows this law exactly. Real gases at everyday conditions come close.</p></div>
        </div>
        <div class="card eqcard" id="s08-eq" data-label="the ideal gas law"><p class="tag">The ideal gas law</p><p class="eq"><span class="nw">{EQ}</span></p><p class="eql">{EQL}</p></div>
      </div>
      <table class="tbl s08t" id="s08-tbl" data-label="the four laws">
        <thead><tr><th>Hold constant</th><th>PV = nRT becomes</th><th>Law</th></tr></thead>
        <tbody>
{t8r}
        </tbody>
      </table>
    </div>
{cover('s08-cq',check('s08','Which quantities does PV = nRT hold constant to give Charles\'s law?',['The amount n and the pressure P','The amount n and the temperature T','The pressure P and the temperature T'],True,
  'With n and P fixed, V/T is fixed: V₁/T₁ = V₂/T₂.','A',[None,'That gives Boyle\'s law, P₁V₁ = P₂V₂.','That gives Avogadro\'s law, V₁/n₁ = V₂/n₂.']),'check','pcover pchk')}''',
 'The reading\'s §7.5.1: "Four laws now describe a gas. Volume goes down as pressure goes up (Boyle). Volume goes up with kelvin temperature (Charles) and with moles (Avogadro). Pressure goes up with kelvin temperature (Gay-Lussac). In 1834 Émile Clapeyron joined Boyle\'s and Charles\'s laws into one equation. In the 1870s chemists wrote it per mole, so it held Avogadro\'s law too. That is the ideal gas law: PV = nRT." '
 'The standard text adds "first August Horstmann" for the per-mole form (notes only). "P is the absolute pressure. V is the volume. n is the moles. T is the kelvin temperature. R is the ideal gas constant. It is the same for every gas. An ideal gas follows this law exactly. Its particles take up no room and do not attract each other (Lesson 7.1\'s postulates 2 and 4). Real gases at everyday conditions come close." '
 'The table is the reading\'s, word for word; the combined law is Lesson 7.4\'s. u75-r3 (which law does PV = nRT become with n and T held? Boyle\'s) is row 1: the prediction is the I do for row 1. The check is u75-s2, word for word.',
 [dict(show=['s08-g','s08-c0','s08-eq'],note='Four laws now describe a gas: Boyle\'s, Charles\'s, Gay-Lussac\'s and Avogadro\'s. One equation holds them all. Read PV = nRT as "P V equals n R T". The label line: pressure, volume, moles, R, kelvin temperature. n is the amount in moles (slide 6).'),
  dict(hide='s08-c0',show='s08-rule',note='Students copy the rule card. P is the absolute pressure (Lesson 7.2: never a gauge reading); T is the kelvin temperature. R, the ideal gas constant, is the same for every gas.'),
  dict(hide='s08-rule',show='s08-c1',note='Émile Clapeyron first joined Boyle\'s and Charles\'s laws, in 1834. In the 1870s chemists wrote it per mole, so it held Avogadro\'s law too (the reading\'s standard text names August Horstmann; notes only).'),
  dict(hide='s08-c1',show='s08-pr',note='Prediction: hold n and T fixed. Which law is left? Students write the law\'s name. Collect two answers. This is the I do for row 1.'),
  dict(show=['s08-tbl','s08-t1'],note='Row 1: hold n and T constant, and PV = nRT becomes PV = constant: Boyle\'s law (u75-r3). The prediction\'s answer.'),
  dict(hide='s08-g',show=['s08-cq','s08-check'],note='Hands up for A, B or C. The check stands alone. Listen for "n and T" (Boyle\'s) and "P and T" (Avogadro\'s).'),
  dict(show='s08-ans',hide='s08-q',cls={'s08-a':'right','s08-check':'done'},note='The question steps back for the answer line (the 35-word budget). ' + ans_note('A','the amount n and the pressure P. With n and P fixed, V/T = nR/P is fixed, so V₁/T₁ = V₂/T₂.',[('B','n and T','that gives Boyle\'s law, P₁V₁ = P₂V₂.'),('C','P and T','that gives Avogadro\'s law, V₁/n₁ = V₂/n₂.')])),
  dict(hide='s08-cq',show=['s08-g','s08-t2'],note='Row 2: hold n and P constant: V/T = constant, Charles\'s law. The check\'s answer.'),
  dict(show='s08-t3',note='Row 3: hold n and V constant: P/T = constant, Gay-Lussac\'s law (Lesson 7.4).'),
  dict(show='s08-t4',note='Row 4: hold P and T constant: V/n = constant, Avogadro\'s law (slide 6).'),
  dict(show='s08-t5',note='Row 5: hold only n constant: PV/T = constant, the combined gas law (Lesson 7.4).'),
  dict(hide='s08-pr',show='s08-c2',note='An ideal gas follows this law exactly: its particles take up no room and do not attract each other. Real gases at everyday conditions come close. Slide 18 shows where they do not.')]))
# ---------- 9 one constant, three ways (t-concept: the card left, the R table right with its row frames from frame 0; the check alone)
R9 = [('0.08206 L·atm/(mol·K)','atmospheres'),('8.314 L·kPa/(mol·K)','kilopascals'),('62.36 L·torr/(mol·K)','torr or mm Hg')]
r9r = '\n'.join(f'          <tr><td><span class="tv q-R" data-b="s09-r{k+1}" data-label="R row {k+1}">{a}</span></td><td><span class="tv q-pu" data-b="s09-u">{b}</span></td></tr>' for k, (a, b) in enumerate(R9))
S.append(slide('s09','t-concept','One constant, three ways','Ideal gas law','Reading §7.5.1',f'''    <div class="s09g" id="s09-g">
      <div class="s09l">
        <div class="card" id="s09-c0" data-label="three numbers"><p class="tag">R</p><p>Books print R with three different numbers:</p></div>
        {rulecard('s09-rule',['R has units, so its number depends on the pressure&nbsp;unit.',eqline('0.082057 × 760 = 62.36') + '.','Choose the R whose units match. Put V in liters and T in kelvins.'])}
      </div>
      <table class="tbl s09t" id="s09-tbl" data-label="the R table">
        <thead><tr><th>R</th><th>Use when the pressure is in</th></tr></thead>
        <tbody>
{r9r}
        </tbody>
      </table>
    </div>
{cover('s09-cq',check('s09','R is 0.08206 L·atm/(mol·K) and also 8.314 L·kPa/(mol·K). How are they related?',['The first is for ideal gases, the second for real gases.','The first is a newer, more accurate value.','One constant in different units: ' + eqline('0.082057 × 101.325 = 8.314') + '.'],True,
  '1 atm = 101.325 kPa, so the two numbers describe one constant.','C',['Both are the one ideal gas constant. Only their units differ.','Both come from the same exact constants. They differ only in the pressure unit.',None]),'check','pcover pchk')}''',
 'The reading\'s §7.5.1: "R has units. So its number depends on the units of pressure and volume. It is one constant, written three ways." Its table, word for word: 0.08206 L·atm/(mol·K) for atmospheres; 8.314 L·kPa/(mol·K) for kilopascals; 62.36 L·torr/(mol·K) for torr or mm Hg. '
 '"Multiply the first by 101.325 and you get the second. Multiply it by 760 and you get the third. Each value comes from two exact SI constants." R is built from the Avogadro and Boltzmann constants (CODATA 2022), both exact, so R is exact; 8.314 J/(mol·K) to four figures. '
 'The printed link uses the bank\'s 0.082057, because 0.08206 × 101.325 = 8.3147 would read 8.315 (plan call 8). Read "L·kPa/(mol·K)" as "liter kilopascals per mole kelvin". An R in the wrong units gives an answer 101, 760 or 7.5 times off (7.5 = 760 ÷ 101.325). '
 'The check is u75-r4, its stem cut (call 5); the bank\'s full stem: "R is given as 0.08206 L·atm/(mol·K) and as 8.314 L·kPa/(mol·K). How are these related?" Its options: "They are the same constant in different units: 0.082057 × 101.325 = 8.314" / "The first is for ideal gases and the second for real gases" / "The first is the newer, more accurate value". The anticipation guide\'s ag2 is this check. ' + mis(2),
 [dict(show=['s09-g','s09-c0','s09-tbl'],note='Books print R with three different numbers. The table\'s header: R, and the pressure unit to use it with. Ask: three numbers for one constant?'),
  dict(show='s09-r1',note='0.08206 L·atm/(mol·K): read "liter atmospheres per mole kelvin".'),
  dict(show='s09-r2',note='8.314 L·kPa/(mol·K): liter kilopascals per mole kelvin.'),
  dict(show='s09-r3',note='62.36 L·torr/(mol·K): liter torr per mole kelvin. Ask: are these three different constants?'),
  dict(hide='s09-g',show=['s09-cq','s09-check'],note='Hands up for A, B or C. The check stands alone. Listen for "two different constants" (misconception 2) and "one is for real gases".'),
  dict(show='s09-ans',hide='s09-q',cls={'s09-c':'right','s09-check':'done'},note='The question steps back for the answer line (the 35-word budget). ' + ans_note('C','one constant in different units: 0.082057 × 101.325 = 8.314. 1 atm = 101.325 kPa, so the two numbers describe one constant.',[('A','ideal and real gases','both are the one ideal gas constant; only their units differ.'),('B','newer, more accurate','both are computed from the same exact constants; they differ only in the pressure unit.')])),
  dict(hide='s09-cq',show=['s09-g','s09-u'],note='The second column: atmospheres, kilopascals, torr or mm Hg. Use the R whose pressure unit matches the problem.'),
  dict(hide='s09-c0',show='s09-rule',note='Students copy the rule card: R has units, so its number depends on the pressure unit. 0.082057 × 760 = 62.36. Choose the R whose units match; put V in liters and T in kelvins. An R in the wrong units gives an answer 101, 760 or 7.5 times off.')]))
# ---------- 10 using PV = nRT (wide; two rule cards cover the picture; the tiles in one row over h300 with the Watch in the band; the check
# alone; the slips card)
S.append(slide('s10','t-concept wide','Using PV = nRT','Ideal gas law','Reading §7.5.2',f'''    {sim('s10-sim','tiles','A row of five tiles: P 101.325 kilopascals, V 1,767 liters, n unknown, T 288.15 kelvins from 15 degrees Celsius, and R 8.314 liter kilopascals per mole kelvin, which matches kilopascals; then the n tile reads 74.7 moles.')}
{band('s10-row','h300',caps('s10',[('Watch: the launch balloon holds 1,767 L of helium at 101.325 kPa and 15 °C.','watch'),('How many moles is that?','the question'),
  (eqline('T = 15 + 273.15 = 288.15 K') + '. The pressure is in kPa, so R = 8.314.','kelvins and R'),(eqline('n = PV/RT = (101.325)(1,767) ÷ [(8.314)(288.15)]'),'the setup'),
  (eqline('n = 74.7 mol') + ': about 24 L per mole.','the answer')]),boxed=True)}
{cover('s10-cv',rulecard('s10-rule',['The gas laws of Lessons 7.3 and 7.4 compare two&nbsp;states.','PV = nRT describes one state. Give it any three of P, V, n and T.']),'rule')}
{cover('s10-cv2',rulecard('s10-rule2',['Rearrange first:',eqline('n = PV/RT') + ', ' + eqline('V = nRT/P') + ',',eqline('P = nRT/V') + ', ' + eqline('T = PV/nR') + '.'],lab='rearrange'),'rule')}
{cover('s10-cq',check('s10','A student finds n = PV/RT with P = 101.3 kPa, V = 2.00 L and R = 0.08206. What happens?',['1,000 times too small.','About 101 times too large: this R needs atm.','It is correct: R is a constant.'],True,
  'Use 8.314 with kPa, or change 101.3 kPa to 1.000 atm.','B',['That is the milliliter slip. Here the pressure unit does not match R.',None,'R is one constant, but its number depends on its units.']),'check','pcover pchk')}
{cover('s10-cv3',mcard('s10-c1','Two slips',['Two slips cause most wrong answers.','A Celsius temperature, and an R in the wrong units.'],'two slips'),'card')}''',
 'The reading\'s §7.5.2: "The gas laws of Lessons 7.3 and 7.4 compare two states of one sample. The ideal gas law describes one state. Give it any three of P, V, n and T. It gives the fourth. Rearrange first, then put in numbers: n = PV/RT, V = nRT/P, P = nRT/V, T = PV/nR." '
 '"Two slips cause most wrong answers. Putting in a Celsius temperature gives nonsense. Using R in the wrong units gives an answer 101, 760 or 7.5 times off. A round balloon 1.50 m across holds 1.767 m³. That is 1,767 L." (the standard text: 4/3 × π × (0.75 m)³ = 1.767 m³). '
 'The Watch is the reading\'s we4, and the "Launch day" mission\'s second task, shown because the reading works it: Given P = 101.325 kPa, V = 1,767 L, T = 15 °C = 288.15 K; n = PV/RT with R = 8.314 L·kPa/(mol·K) to match kPa; (101.325 kPa)(1,767 L) ÷ [(8.314 L·kPa/(mol·K))(288.15 K)] = 74.7 mol. Check: about 24 L per mole, as Unit 6\'s molar volumes lead you to expect. The tiles are the deck\'s own drawing of the reading\'s calculator. '
 'The check is u75-s3, its stem cut (call 5); the bank\'s full stem: "A student puts P = 101.3 kPa, V = 2.00 L and R = 0.08206 into n = PV/RT. What happens?" Its options: "The answer is about 101 times too large, because this R needs atm" / "The answer is correct, because R is a constant" / "The answer is 1,000 times too small". '
 'With the slips card, said: u75-r5 (pressure in kPa and volume in L: use 8.314 L·kPa/(mol·K)) and u75-r6 (1.00 mol in 10.0 L at 27 °C with T = 27: the temperature must be 300.15 K, so the answer is about eleven times too small). The assess section: "A correct number does not prove a correct setup." Ask for the rearranged equation in the notebook, with kelvins, absolute pressures and units that cancel. ' + WRONGNUM,
 [dict(show=['s10-cv','s10-rule'],note='Students copy the rule card. The gas laws of Lessons 7.3 and 7.4 compare two states of one sample. PV = nRT describes one state: give it any three of P, V, n and T, and it gives the fourth.'),
  dict(hide='s10-cv',show=['s10-cv2','s10-rule2'],note='Rearrange first, then put in the numbers: n = PV/RT, V = nRT/P, P = nRT/V, T = PV/nR. Read "PV/RT" as "P V over R T".'),
  dict(hide='s10-cv2',show=['s10-sim','s10-row','s10-p0','s10-p1'],stage='s10-sim:launch',focus='s10-sim',note='Watch (the reading\'s we4): the launch balloon holds 1,767 L of helium at 101.325 kPa and 15 °C. How many moles is that? The 1,767 L comes from the 1.50 m sphere: 4/3 × π × (0.75 m)³ = 1.767 m³. The n tile is the unknown.'),
  dict(show=['s10-p0','s10-p1','s10-p2'],note='Step 1, kelvins: T = 15 + 273.15 = 288.15 K. Step 2, the R that matches: the pressure is in kPa, so R = 8.314 L·kPa/(mol·K).'),
  dict(show=['s10-p0','s10-p1','s10-p2','s10-p3'],note='Step 3, rearrange and put in: n = PV/RT = (101.325)(1,767) ÷ [(8.314)(288.15)]. The kPa and the L cancel, and so do the kelvins.'),
  dict(show=['s10-p0','s10-p2','s10-p3','s10-p4'],stage='s10-sim:launch/n',note='n = 74.7 mol, about 24 L per mole, as Unit 6\'s molar volumes lead you to expect. The question steps back; the stem stays.'),
  dict(hide=['s10-sim','s10-row'],show=['s10-cq','s10-check'],note='Hands up for A, B or C. The check stands alone. Listen for "it is correct, R is a constant".'),
  dict(show='s10-ans',hide='s10-q',cls={'s10-b':'right','s10-check':'done'},note='The question steps back for the answer line (the 35-word budget). ' + ans_note('B','about 101 times too large, because this R needs atm. Use 8.314 L·kPa/(mol·K) with kPa, or change 101.3 kPa to 1.000 atm.',[('A','1,000 times too small','that is the milliliter slip; here the pressure unit does not match R.'),('C','correct, R is a constant','R is one constant, but its number depends on its units; the units must cancel.')])),
  dict(hide='s10-cq',show=['s10-cv3','s10-c1'],note='Two slips cause most wrong answers: a Celsius temperature, and an R in the wrong units. u75-r6, said: 1.00 mol in 10.0 L at 27 °C with T = 27 gives an answer about eleven times too small; use 300.15 K. A correct number does not prove a correct setup: ask for the rearranged equation with its units.')]))
# ---------- 11 molar volume (wide; the RT/P card covers the picture; the cubes over h230 with the Watch, then any, the prediction, c0; the
# check alone; c100; the card on standard temperature and pressure)
S.append(slide('s11','t-concept wide','Molar volume','Molar volume','Reading §7.5.2',f'''    {sim('s11-sim','cube','One mole of an ideal gas drawn to scale as a cube: two cubes side by side, one mole of helium and one mole of carbon dioxide, each 24.47 liters at 25 degrees Celsius and 1 atmosphere; then the mole cooled to 0 degrees Celsius at 1 atmosphere, a smaller cube of 22.41 liters with the 24.47 liter cube dashed; then at 0 degrees Celsius and 100 kilopascals, 22.71 liters with the 22.41 liter cube dashed.')}
{band('s11-row','h230',caps('s11',[(eqline('V/n = RT/P = (0.08206)(298.15 K) ÷ 1 atm = 24.47 L/mol'),'watch'),('Unit 6\'s table rounds this to 24.5.','the check'),
  ('At 25 °C and 1 atm: 24.47 L for helium and for carbon dioxide.','any gas'),('Cool the mole to 0 °C, still at 1 atm. Bigger cube or smaller?','predict'),
  ('Smaller: 22.41 L at 0 °C and 1 atm.','0 °C'),('100 kPa is a little less than 1 atm, so a mole fills a little more.','100 kPa')]),'s11-sim',boxed=True)}
{cover('s11-cv',rulecard('s11-rule',['Divide PV = nRT by n and by P: ' + eqline('V/n = RT/P') + '.','That is the volume of one mole, the molar volume.']),'rule')}
{cover('s11-cq',check('s11','What is the molar volume of an ideal gas at 0 °C and 100 kPa?',['22.71 L/mol','24.47 L/mol','22.41 L/mol'],False,
  eqline('RT/P = 8.314 × 273.15 ÷ 100 = 22.71 L/mol') + '.','A',[None,'That is the molar volume at 25 °C and 1 atm.','That is at 0 °C and 1 atm. At 100 kPa a mole fills a little more.']),'check','pcover pchk')}
{cover('s11-cv2',mcard('s11-c1','Standard conditions',['Many books say STP, for standard temperature and pressure.','They do not agree. IUPAC uses 0 °C and 100 kPa.','Many U.S. books use 0 °C and 1 atm. This course writes the conditions out.'],'standard conditions'),'card')}''',
 'The reading\'s §7.5.2: "Unit 6 gave a table of molar volumes: 22.41 L/mol at 0 °C and 101.325 kPa, 22.71 L/mol at 0 °C and 100 kPa, and 24.5 L/mol at 25 °C and 1 atm. The ideal gas law shows where they come from. Divide both sides of PV = nRT by n and by P: V/n = RT/P." '
 '"For an ideal gas, the volume of one mole depends only on temperature and pressure. It does not depend on the gas. Real gases come very close. Change either one, and the molar volume changes. So a molar volume always comes with its conditions." Real gases at room conditions come within a percent or two. '
 'The same cube for any gas follows from slide 7 (equal volumes, equal numbers) and from RT/P, which holds no property of the gas. The Watch is the reading\'s we7: (0.08206 L·atm/(mol·K))(298.15 K) ÷ 1 atm = 24.47 L/mol; Unit 6\'s table rounds this to 24.5. The cubes are drawn to one scale, 8 px per cm: 24.47 L is a 29.0 cm edge, 22.41 L a 28.2 cm edge. '
 '"Many books say STP, for standard temperature and pressure. They do not agree on what it means. IUPAC uses 0 °C and 100 kPa. There a mole fills 22.71 L. OpenStax and many U.S. books use 0 °C and 1 atm. There it fills 22.41 L. Many books round this to 22.4 L." IUPAC changed its standard pressure from 1 atm to 100 kPa in 1982. This is the one place the deck names STP. '
 'The check is u75-s4, word for word. u75-r7 (why a molar volume always comes with a temperature and a pressure: RT/P changes with both) and u75-r8 (22.4 L and 22.71 L are both right, at 1 atm and at 100 kPa) are said. Predict now Q2 is answered here. ' + mis(3),
 [dict(show=['s11-cv','s11-rule'],note='Students copy the rule card. Divide both sides of PV = nRT by n and by P: V/n = RT/P, the volume of one mole, the molar volume. Read "RT/P" as "R T over P".'),
  dict(hide='s11-cv',show=['s11-sim','s11-row','s11-p0','s11-p1'],stage='s11-sim:any',focus='s11-sim',note='Watch (the reading\'s we7): the molar volume at 25 °C and 1 atm. V/n = RT/P = (0.08206)(298.15 K) ÷ 1 atm = 24.47 L/mol. The R for atm, the temperature in kelvins. Unit 6\'s table rounds this to 24.5.'),
  dict(show='s11-p2',note='The cubes, drawn to scale: at 25 °C and 1 atm, 24.47 L for helium and for carbon dioxide. Ask: why the same? Slide 7: equal volumes hold equal numbers; RT/P holds nothing about the gas.'),
  dict(show='s11-p3',note='Prediction: cool the mole to 0 °C, still at 1 atm. Bigger cube or smaller? Hands up. Collect.'),
  dict(show='s11-p4',stage='s11-sim:c0',note='Smaller: 22.41 L at 0 °C and 1 atm; the 24.47 L cube stays dashed. Colder gas takes less room (Charles\'s law). Many books round 22.41 to 22.4, which holds only at 0 °C and 1 atm.'),
  dict(hide=['s11-sim','s11-row'],show=['s11-cq','s11-check'],note='Hands up for A, B or C. The check stands alone. Listen for "22.41" (the 1 atm value).'),
  dict(show='s11-ans',cls={'s11-a':'right','s11-check':'done'},note=ans_note('A','22.71 L/mol. RT/P = 8.314 × 273.15 ÷ 100 = 22.71 L/mol, as Unit 6\'s table gives it.',[('B','24.47 L/mol','that is the molar volume at 25 °C and 1 atm.'),('C','22.41 L/mol','that is the molar volume at 0 °C and 101.325 kPa (1 atm); at 100 kPa the gas fills a little more.')]) + ' Predict now Q2 is answered: a mole fills 22.4 L only at 0 °C and 1 atm.'),
  dict(hide='s11-cq',show=['s11-sim','s11-row','s11-p5'],stage='s11-sim:c100',focus='s11-sim',note='The answer\'s picture: 22.71 L at 0 °C and 100 kPa, the 22.41 L cube dashed. 100 kPa is a little less than 1 atm, so a mole fills a little more; the edges differ by only 1 px, so read the labels.'),
  dict(hide=['s11-sim','s11-row'],show=['s11-cv2','s11-c1'],note='The one place the deck names STP. Many books say STP, for standard temperature and pressure. They do not agree: IUPAC uses 0 °C and 100 kPa (since 1982), where a mole fills 22.71 L; many U.S. books use 0 °C and 1 atm, where it fills 22.41 L. This course writes the conditions out. u75-r8, said: 22.4 L and 22.71 L are both right, at different pressures.')]))
# ---------- 12 thin air spreads a mole out (wide; the cubes over h230; the prediction; peak; three cards cover the picture, one at a time)
S.append(slide('s12','t-concept wide','Thin air spreads a mole out','Molar volume','Reading §7.5.2',f'''    {sim('s12-sim','cube','One mole of an ideal gas drawn to scale as a cube at 10 degrees Celsius and 101.325 kilopascals on the coast, 23.23 liters; then on Guadalupe Peak at 10 degrees Celsius and 73.14 kilopascals, a larger cube of 32.19 liters with the 23.23 liter cube dashed.')}
{band('s12-row','h230',caps('s12',[('At 10 °C on the coast, at 101.325 kPa, a mole fills 23.23 L.','the coast'),('On Guadalupe Peak the air is at 73.14 kPa, still 10 °C.','predict'),
  ('How much more space will a mole fill: about 5%, 40% or 4 times?','predict'),('32.19 L at the same 10 °C.','the peak')]),'s12-sim',boxed=True)}
{cover('s12-cv',rulecard('s12-we9',[eqline('V/n = (8.314)(283.15 K) ÷ 73.14 kPa'),eqline('= 32.19 L/mol')],tag='Guadalupe Peak',lab='the working'),'card')}
{cover('s12-cv2',mcard('s12-c1','About 40% more',['The thinner air spreads each mole over about 40% more&nbsp;space.'],'40% more'),'card')}
{cover('s12-cv3',mcard('s12-c2','Higher still',['A weather balloon climbs into air far thinner than this.'],'higher still'),'card')}''',
 'The reading\'s On your own (we9): "On top of Guadalupe Peak, the highest point in Texas, the 1976 U.S. Standard Atmosphere, a model of average air, gives 73.14 kPa. What is the molar volume there at 10 °C?" (8.314)(283.15) ÷ 73.14 = 32.19 L/mol. "The thinner air spreads each mole over about 40% more space than at the coast at the same 10 °C (23.23 L/mol)." 32.19 ÷ 23.23 = 1.39. '
 '73.14 kPa is the U.S. Standard Atmosphere\'s, a model of average air; Lesson 7.2 used Guadalupe Peak for a barometer, here it is a molar volume (plan call 11). The reading\'s Finish it we8 (Houston, 25.34 L/mol) is the warm-up\'s third question (slide 14). A molar volume always comes with its conditions (u75-r7, said). The bridge card is the deck\'s own.',
 [dict(show=['s12-sim','s12-row','s12-p0'],stage='s12-sim:coast',focus='s12-sim',note='At 10 °C on the coast, at 101.325 kPa, a mole fills 23.23 L: RT/P with the kelvins, 283.15 K.'),
  dict(show=['s12-p0','s12-p1','s12-p2'],note='Prediction: on Guadalupe Peak, the highest point in Texas, the air is at 73.14 kPa, still 10 °C. How much more space will a mole fill: about 5%, 40% or 4 times? Hands up for each. Collect.'),
  dict(show=['s12-p0','s12-p3'],stage='s12-sim:peak',note='32.19 L at the same 10 °C: the bigger cube, the coast\'s 23.23 L cube dashed inside it. The prediction\'s answer: about 40% more.'),
  dict(hide=['s12-sim','s12-row'],show=['s12-cv','s12-we9'],note='The reading\'s we9, one step per line: V/n = (8.314)(283.15 K) ÷ 73.14 kPa = 32.19 L/mol. The R for kPa; the temperature in kelvins. The 73.14 kPa is the U.S. Standard Atmosphere\'s, a model of average air.'),
  dict(hide='s12-cv',show=['s12-cv2','s12-c1'],note='The thinner air spreads each mole over about 40% more space: 32.19 ÷ 23.23 = 1.39.'),
  dict(hide='s12-cv2',show=['s12-cv3','s12-c2'],note='The deck\'s own bridge to period 2: a weather balloon climbs into air far thinner than this. Slides 15 and 16 follow it up to 30 km.')]))
# ---------- 13 one picture: PV = nRT (t-summary tfill: the cylinder left, the review table right; the thread and the write step left)
RV = [('Avogadro\'s law','V₁/n₁ = V₂/n₂ at one T and P'),('Ideal gas law','PV = nRT, with absolute P and kelvins'),('R','match its units to the&nbsp;pressure'),('Molar volume','RT/P, always with its&nbsp;conditions')]
rvr = '\n'.join(f'          <tr><td><span class="rv" id="s13-r{k+1}" data-label="row {k+1}"><span class="ro">{a}</span><span class="rx">{b}</span></span></td></tr>' for k, (a, b) in enumerate(RV))
S.append(slide('s13','t-summary tfill','One picture: PV = nRT','Summary','Reading Review',f'''    <div class="s13l"><div class="pcol" id="s13-pc">{sim('s13-sim','avo','The summary cylinder: nine helium atoms moving in a model cylinder with its free piston at 9 nanometers; chips name the pressure, held by the free piston, and the volume, the space under the piston, and count 9 atoms.')}{mcaps('s13-sim',[0,1],'s13-cap')}</div>
      <div class="card" id="s13-th" data-label="the thread"><p>Four quantities, one law.</p></div>
      <div class="card" id="s13-w" data-label="write 90 s"><p class="tag">Write</p><ol class="frames"><li>Before using PV = nRT, change T to {GAP}.</li><li>Choose the R whose {GAP} match.</li></ol>{bank(["kelvins","units","Celsius","grams"])}<div class="timer"></div></div>
    </div>
    <div class="s13r">
      <table class="tbl rvt" id="s13-tbl" data-label="the review table">
        <thead><tr><th>Idea: in short</th></tr></thead>
        <tbody>
{rvr}
        </tbody>
      </table>
    </div>''',
 'One picture closes period 1: the cylinder with all four quantities at work (P held by the free piston, V the space under it, n the atoms, T in the caption), and the reading\'s review table (Idea | In short), its first four rows cut to projector length, one row per press. '
 'The reading\'s full rows, said: "Avogadro\'s law | V₁/n₁ = V₂/n₂ at constant T and P; equal numbers, not equal masses"; "Ideal gas law | PV = nRT; absolute P, liters, kelvins"; "R | 0.08206 L·atm, 8.314 L·kPa or 62.36 L·torr per (mol·K): match the pressure unit"; "Molar volume | RT/P: 22.41 L/mol at 0 °C and 1 atm, 24.47 L/mol at 25 °C and 1 atm; state the conditions". The other three rows (the balloon, gas stoichiometry, real gases) come in period 2. '
 'The thread, said together: "Four quantities, one law." Period 1 ends here: collect three notebooks.',
 [dict(show='s13-tbl',stage='s13-sim:sum/still',focus='s13-sim',note='The cylinder at rest, with its four quantities: P held by the free piston, V the space under the piston, n the 9 atoms, and T, 300 K, in the caption. The review table\'s four rows to fill.'),
  dict(show='s13-r1',stage='s13-sim:sum',note='The atoms move. Row 1: Avogadro\'s law, V₁/n₁ = V₂/n₂ at one temperature and pressure (slides 6 and 7): equal numbers, not equal masses.'),
  dict(show='s13-r2',note='Row 2: the ideal gas law, PV = nRT, with the absolute pressure and kelvins (slide 8).'),
  dict(show='s13-r3',note='Row 3: R, one constant: match its units to the pressure (slides 9 and 10).'),
  dict(show='s13-r4',note='Row 4: molar volume, RT/P, always with its conditions (slides 11 and 12).'),
  dict(hide='s13-pc',show='s13-th',note='The thread line, said together: four quantities, one law. The cylinder steps back; the table stays up.'),
  dict(show='s13-w',timer=90,note='Ninety seconds of writing with the frames and the word bank, under the thread; the table stays up. End of period 1; collect three notebooks. Listen for "Celsius" (a Celsius temperature in PV = nRT).')]))
# ---------- 14 warm-up (period 2 starts; the questions first, then the timer with the frames and the bank, then one answer per press)
S.append(slide('s14','t-turn two','Warm-up','Warm-up','Reading §7.5.1, §7.5.2',f'''    <div class="qrow" id="s14-q" data-label="answer in your notebook, 90 s">
      <div class="card"><p>Answer in your notebook.</p><ol class="frames"><li>Hold n and T, and {eqline(f'PV = {GAP}:')} {GAP}\'s law.</li><li>With the pressure in kPa, use {eqline(f'R = {GAP}.')}</li><li>{eqline(f'V/n = ({GAP})({GAP} K) ÷ 101.1 kPa = {GAP} L/mol')}</li></ol>{bank(["constant","Boyle","Charles","8.314","0.08206","308.15"])}</div>
      <div class="timer"></div>
    </div>
    <table class="tbl fill wu" id="s14-tbl">
      <thead><tr><th>Question</th><th>Answer</th></tr></thead>
      <tbody>
        <tr><td>Hold n and T fixed in PV = nRT. Which law is&nbsp;left?</td><td class="slot"><span data-b="s14-a1" data-label="answer 1">Boyle\'s law: PV = constant, P₁V₁ = P₂V₂.</span></td></tr>
        <tr><td>A problem gives the pressure in kPa. Which R matches?</td><td class="slot"><span data-b="s14-a2" data-label="answer 2">8.314 L·kPa/(mol·K)</span></td></tr>
        <tr><td>Houston on a summer afternoon: 35 °C and 101.1 kPa. What is the molar volume?</td><td class="slot"><span data-b="s14-a3" data-label="answer 3">{eqline("8.314 × 308.15 ÷ 101.1 = 25.34 L/mol")}</span></td></tr>
      </tbody>
    </table>''',
 'Period 2 starts here. The three questions retrieve period 1: the table of slide 8 (Boyle\'s law from PV = nRT), the R that matches the pressure unit (slides 9 and 10), and a molar volume from RT/P (slides 11 and 12). The third is the reading\'s Finish it (we8): "On a summer afternoon in Houston the air is at 35 °C and 101.1 kPa. What is the molar volume of an ideal gas there?" '
 'Its check: "8.314 × 308.15 ÷ 101.1 = 25.34 L/mol: warmer than 25 °C, so a little more than 24.47." Its hint: "Work out RT/P for these conditions; do not use a value from a table." The frames and the bank are the RULES 7 support for the written answers; the bank holds both R values and both law names, so it gives no answer away.',
 [dict(note='Students read the three questions while you take attendance.'),
  dict(show='s14-q',timer=90,note='Ninety seconds. Students answer in the notebook with the three frames; the word bank stays up.'),
  dict(show='s14-a1',note='Boyle\'s law: with n and T fixed, PV = constant, so P₁V₁ = P₂V₂ (slide 8, row 1).'),
  dict(show='s14-a2',note='8.314 L·kPa/(mol·K): its units match kPa (slide 9). Listen for 0.08206 (the R for atm, about 101 times off).'),
  dict(show='s14-a3',note='8.314 × 308.15 ÷ 101.1 = 25.34 L/mol: warmer than 25 °C, so a little more than 24.47. The kelvins: 35 + 273.15 = 308.15 K. Work out RT/P for the conditions; do not use a value from a table.')]))
# ---------- 15 the balloon's flight (wide; the flight beside the side column, no band; cards one at a time in the side column; the check
# alone covers the slide)
FLCAP = '<div class="sidecap capgrp" data-zoom="caption" data-label="model caption">' + mcaps('{h}', [0, 1], '{s}').replace(' data-zoom="caption"', '') + '</div>'
def flcap(h, s): return FLCAP.replace('{h}', h).replace('{s}', s)
def scard(i, lines, lab, tag=None, cls=''):
    t = f'<p class="tag">{tag}</p>' if tag else ''
    return f'<div class="card{(" " + cls) if cls else ""}" id="{i}" data-label="{lab}">{t}' + ''.join(f'<p{(" class=" + chr(34) + "eqs" + chr(34)) if "=" in x else ""}>{x}</p>' for x in lines) + '</div>'
S.append(slide('s15','t-concept wide','The balloon\'s flight','The balloon','Reading §7.5.2',f'''    {sim('s15-sim','flight','A weather balloon beside a height axis from 0 to 30 kilometers, the sky darkening with height: at launch, 1.50 meters across, at 101.325 kilopascals and 288.15 kelvins; then it climbs to 30 kilometers, growing slowly at first and faster and faster, to 1.197 kilopascals and 226.5 kelvins; then a chip: 66.5 times the launch volume.')}
    <div class="sidecol fl" id="s15-side">
      {scard('s15-l0',['At launch: 1.50 m across, at 101.325 kPa and 288.15 K.'],'at launch')}
      {scard('s15-l1',['As it climbs, will it grow at a steady rate, or faster and faster?'],'predict',cls='prompt')}
      {scard('s15-l2',['It grows faster and faster as the air thins.','At 30 km: 1.197 kPa, 226.5 K.'],'the climb')}
      {scard('s15-c1',['Thin rubber: the gas stays at about the air\'s pressure.','Sealed: the moles n stay the&nbsp;same.'],'rubber and sealed',tag='The balloon')}
      <div class="card" id="s15-w" data-label="watch"><p class="tag">Watch: the volume at 30 km</p><p class="eqs">Pressure alone:<br>{eqline("101.325 ÷ 1.197 = 84.6 times")}</p><p class="eqs" id="s15-w2" data-label="step 2">{eqsteps("× (226.5 ÷ 288.15)", "= 84.6 × 0.786 = 66.5 times")}</p></div>
      {rulecard('s15-rule',['n and R cancel:',eqline('V/V₀ = (P₀/P) × (T/T₀)')])}
      {scard('s15-l3',['66.5 times its launch volume, in average air.'],'66.5 times')}
      {flcap('s15-sim','s15-side')}
    </div>
{cover('s15-cq',check('s15','Pressure falls to 1/85 by 30 km, but the volume grows only 66 times. Why?',['Some gas leaks out.','The rubber squeezes the gas harder.','The air up there is colder: 226.5 K.'],True,
  'The cold shrinks the gas by the ratio of the kelvin temperatures.','C',['The model keeps all the gas. The cold air explains the difference.','The thin balloon pushes back only a little. The difference is the cold air.',None]),'check','pcover pchk')}''',
 'The reading\'s §7.5.2: "A weather balloon is thin rubber. So its gas stays at about the air\'s pressure. As it climbs, the air\'s pressure falls. The gas spreads out. The balloon is sealed, so n stays the same. V = nRT/P. Compare any height with the launch. Then n and R cancel: V/V₀ = (P₀/P) × (T/T₀)." This is Lesson 7.4\'s combined gas law with n held. '
 '"The U.S. Standard Atmosphere is a model of average air. It gives 101.325 kPa and 288.15 K at sea level. At 30 km it gives 1.197 kPa and 226.5 K. The pressure has fallen to about 1/85. That alone would grow the balloon 85 times. The cold shrinks it by 226.5/288.15. So it ends up about 66 times its launch volume." The model is of average conditions, not a weather reading. '
 'The faster and faster growth: the width factor is 1.44 at 10 km, 2.40 at 20 km and 4.05 at 30 km, because the air\'s pressure falls by about the same fraction for each kilometer climbed, so the volume multiplies. The rise draws widths to scale but prints none (the width is slide 16\'s, the driving question); heights are not to scale. '
 'The Watch is the reading\'s we10: (101.325 ÷ 1.197) × (226.5 ÷ 288.15) = 66.5 times. Check: less than 85, because the gas has cooled. Listen for "85 times". '
 'The check is u75-r9, its stem cut (call 5); the bank\'s full stem: "Between launch and 30 km, the air\'s pressure falls to about 1/85 of its sea-level value, but the balloon\'s volume grows only about 66 times. Why less?" Its options: "The air at 30 km is colder, 226.5 K against 288.15 K at launch, which shrinks the gas by the ratio of the kelvin temperatures" / "Some of the gas leaks out" / "The balloon\'s rubber holds the gas at a higher pressure".',
 [dict(show=['s15-sim','s15-side','s15-l0','s15-l1'],stage='s15-sim:ground',focus='s15-sim',note='The balloon at launch: 1.50 m across, at 101.325 kPa and 288.15 K (15 °C). The axis shows height; widths are to scale, heights are not. Prediction: as it climbs, will it grow at a steady rate, or faster and faster? Hands up for each. Collect.'),
  dict(hide=['s15-l0','s15-l1'],show='s15-l2',stage='s15-sim:rise',note='It climbs to 30 km and grows faster and faster as the air thins: slowly at first, much faster high up. At 30 km: 1.197 kPa and 226.5 K. The prediction\'s answer: faster and faster.'),
  dict(hide='s15-l2',show='s15-c1',note='Thin rubber: the gas stays at about the air\'s pressure. Sealed: the moles n stay the same. So V = nRT/P, and only P and T change.'),
  dict(hide='s15-c1',show='s15-w',note='Watch (the reading\'s we10), step 1, the pressure alone: 101.325 ÷ 1.197 = 84.6 times. Ask: is that the whole story?'),
  dict(hide=['s15-sim','s15-side'],show=['s15-cq','s15-check'],note='Hands up for A, B or C. The check stands alone, its numbers in its stem. Listen for "some gas leaks out".'),
  dict(show='s15-ans',hide='s15-q',cls={'s15-c':'right','s15-check':'done'},note='The question steps back for the answer line (the 35-word budget). ' + ans_note('C','the air up there is colder: 226.5 K against 288.15 K at launch. The cold shrinks the gas by the ratio of the kelvin temperatures.',[('A','some gas leaks out','the model keeps all the gas; the cold air explains the difference.'),('B','the rubber squeezes','the thin balloon pushes back only a little; the difference comes from the cold air at 30 km.')])),
  dict(hide=['s15-cq','s15-w'],show=['s15-sim','s15-side','s15-rule'],note='Students copy the rule card: n and R cancel, so V/V₀ = (P₀/P) × (T/T₀), read "V over V nought equals P nought over P, times T over T nought". This is Lesson 7.4\'s combined gas law with n held.'),
  dict(hide='s15-rule',show=['s15-w','s15-w2'],note='Step 2, the cold: × (226.5 ÷ 288.15) = 84.6 × 0.786 = 66.5 times. Check: less than 85, because the gas has cooled.'),
  dict(show='s15-l3',stage='s15-sim:vol',note='The answer\'s picture: 66.5 times its launch volume, in average air. The Watch\'s two steps stay above it. Ask, and leave for slide 16: is it 66.5 times as wide?')]))
# ---------- 16 how wide is it, and why does it burst? (wide; the flight on its own host beside the side column; two checks alone)
S.append(slide('s16','t-concept wide','How wide is it, and why does it burst?','The balloon','Reading §7.5.2',f'''    {sim('s16-sim','flight','The weather balloon at 30 kilometers, 66.5 times its launch volume; then the launch balloon drawn beside it to scale, dashed, with the widths 1.50 meters and 6.08 meters, 4.05 times as wide; then the balloon bursts into a few pieces of rubber and the radiosonde starts down.')}
    <div class="sidecol fl" id="s16-side">
      {scard('s16-l0',['The volume grew 66.5 times. How many times as wide is the&nbsp;balloon?'],'predict',cls='prompt')}
      {scard('s16-l1',[eqline('∛66.54 = 4.052') + ', so<br>' + eqline('1.50 m × 4.052 = 6.08 m') + '&nbsp;across.'],'the width')}
      {rulecard('s16-rule',['Volume grows as the cube of the width.','So the width grows only by the cube root of the volume.'])}
      {scard('s16-l2',['The Weather Service says its balloons burst at 6 to 8 m across.'],'it bursts')}
      {flcap('s16-sim','s16-side')}
    </div>
{cover('s16-cq',check('s16-r10','A balloon\'s volume grows 64 times as it rises. By how much does its width grow?',['4 times','64 times','8 times'],False,
  eqline('4 × 4 × 4 = 64') + '.','A',[None,'Volume grows as the cube of the width, so take the cube root of 64.',eqline('8 × 8 × 8 = 512') + '. The cube root of 64 is 4.']),'check','pcover pchk')}
{cover('s16-cqb',check('s16-s5','Why does a weather balloon burst high up?',['The sun heats the gas until it explodes.','The pressure outside falls, and the gas stretches the rubber too far.','The gas turns liquid in the cold.'],True,
  'At 30 km: about 66 times its launch volume.','B',['The air at 30 km is colder than at the ground. Falling pressure grows the balloon.',None,'Helium and hydrogen stay gases far below 226 K.']),'check','pcover pchk')}
{cover('s16-cv',mcard('s16-c1','The burst',['At about 6.1 m, it is near the 6 to 8 m where such balloons&nbsp;burst.'],'the burst'),'card')}''',
 'The reading\'s §7.5.2: "Volume grows as the cube of the width. So the width grows by the cube root: ∛66.5 = 4.05. A balloon 1.50 m across at launch is about 6.1 m across at 30 km. The Weather Service says its balloons burst at 6 to 8 m. Then the rubber can stretch no more." '
 'The width line is the reading\'s Finish it (we11), printed as the reading prints it: "∛66.54 = 4.052, and 1.50 m × 4.052 = 6.08 m: inside the 6 to 8 m at which the balloons burst." (never 1.50 × 4.05, which would print 6.07). Read "∛" as "the cube root of". '
 'The prediction is slide 4\'s Q3 asked again, so students can revise. The bank uses "diameter" (u75-r10); the deck says "width", as the driving question does. The checks are u75-r10, word for word with "width", and u75-s5, its stem cut (call 5); the bank\'s full stem: "Why does a weather balloon burst high in the sky?" Its options: "The air\'s pressure falls so far that the gas inside expands until the rubber can stretch no more" / "The sun heats the gas until it explodes" / "The gas inside turns liquid in the cold". '
 'The driving question is answered here; the exit ticket (slide 24) argues it. Predict now Q3 is answered here. The "Launch day" mission\'s 15 km and 7.0 m burst tasks are not shown. ' + mis(4),
 [dict(show=['s16-sim','s16-side','s16-l0'],stage='s16-sim:vol',focus='s16-sim',note='Slide 4\'s question 3 again, to revise: the volume grew 66.5 times. How many times as wide is the balloon? Hands up for 66, 4 and 22. Compare with the counts from slide 4. Listen for "66 times" (misconception 4).'),
  dict(show='s16-l1',stage='s16-sim:size',note='The question stays; the launch balloon drawn beside it to scale, dashed. ∛66.54 = 4.052, read "the cube root of 66.54", so 1.50 m × 4.052 = 6.08 m across: about 4 times as wide. The prediction\'s answer.'),
  dict(hide=['s16-l0','s16-l1'],show='s16-rule',note='Students copy the rule card: volume grows as the cube of the width, so the width grows only by the cube root of the volume. 4 × 4 × 4 = 64 is a cube.'),
  dict(hide=['s16-sim','s16-side'],show=['s16-cq','s16-r10-check'],note='Hands up for A, B or C. The check stands alone, with new numbers: 64 times. Listen for "64 times" and "8 times".'),
  dict(show='s16-r10-ans',cls={'s16-r10-a':'right','s16-r10-check':'done'},note=ans_note('A','4 times, because volume grows as the cube of the width: 4 × 4 × 4 = 64. A balloon about 1.5 m across at launch is about 6 m across at 30 km.',[('B','64 times','volume grows as the cube of the width, so the width grows by the cube root of 64.'),('C','8 times','8 × 8 × 8 = 512; the cube root of 64 is 4 (8 is the square root).')])),
  dict(hide='s16-cq',show=['s16-cqb','s16-s5-check'],note='The second check, about the burst. Hands up for A, B or C. Listen for "the sun heats it" and "the gas freezes" (slide 3\'s guesses).'),
  dict(show='s16-s5-ans',hide='s16-s5-q',cls={'s16-s5-b':'right','s16-s5-check':'done'},note='The question steps back for the answer line. ' + ans_note('B','the pressure outside falls, and the gas stretches the rubber too far. At 30 km the balloon holds about 66 times its launch volume and is about four times as wide.',[('A','the sun heats it','the air at 30 km is colder than at the ground; the falling pressure, not heat, grows the balloon.'),('C','the gas turns liquid','helium and hydrogen stay gases far below 226 K; the balloon grows because the pressure outside falls.')])),
  dict(hide=['s16-cqb','s16-rule'],show=['s16-sim','s16-side','s16-l1','s16-l2'],stage='s16-sim:burst',note='The width card returns above the burst line. The answer\'s picture: the balloon bursts into a few pieces of rubber, and the radiosonde starts down (it falls on a parachute and is often found). The Weather Service says its balloons burst at 6 to 8 m across.'),
  dict(hide=['s16-sim','s16-side'],show=['s16-cv','s16-c1'],note='At about 6.1 m, it is near the 6 to 8 m where such balloons burst. The driving question is answered: it grows about 4 times as wide, to about 6 m, as the air\'s pressure falls, and the rubber can stretch no more. The exit ticket argues it.')]))
# ---------- 17 gas from a reaction (wide; the reaction over h230; the path card covers it; the Watch in the band; the check alone; fizz; read)
S.append(slide('s17','t-concept wide','Gas from a reaction','Gas stoichiometry','Reading §7.5.3',f'''    {sim('s17-sim','rxn','A drawing with calculated readings: a flask of hydrochloric acid in excess with a magnesium ribbon of 0.486 grams, a tube to a horizontal gas syringe with a scale from 0 to 600 milliliters, and chips for 24 degrees Celsius and 98.9 kilopascals; then bubbles rise, the ribbon shrinks away and the plunger slides out to 500 milliliters; then the label 0.500 liters of hydrogen.')}
{band('s17-row','h230',caps('s17',[('0.486 g of magnesium drops into excess hydrochloric acid.','the reaction'),('The room is at 24 °C and 98.9 kPa.','the room'),
  ('About how much hydrogen will the syringe collect: 50 mL, 250 mL or 500 mL?','predict'),('Watch: Mg + 2HCl → MgCl₂ + H₂','watch'),
  (eqline('0.486 g ÷ 24.305 g/mol = 0.019996 mol') + ' Mg (not yet rounded)','moles of Mg'),(eqline('× 1 mol H₂ / 1 mol Mg = 0.019996 mol H₂'),'the mole ratio'),
  ('The syringe fills to 500 mL: 0.02 mol at about 25 L/mol.','the reaction'),('The path also runs backward: n = PV/RT, the mole ratio, then the molar mass.','backward')]),'s17-sim')}
{cover('s17-cv',rulecard('s17-path',['Unit 6 went grams →&nbsp;moles →&nbsp;mole ratio. A gas adds one step.','grams →&nbsp;moles →&nbsp;mole ratio →&nbsp;moles of gas →&nbsp;liters'],tag='The path',lab='the path'),'rule')}
{cover('s17-cq',check('s17','0.0200 mol of hydrogen is made at 24 °C and 98.9 kPa. Which setup gives its volume?',['0.0200 mol × 22.4 L/mol','0.0200 mol × 8.314 × 24 ÷ 98.9 kPa','0.0200 mol × 8.314 × 297.15 K ÷ 98.9 kPa'],True,
  eqline('V = nRT/P = 0.500 L') + ', about 500 mL.','C',['22.4 L/mol holds only at 0 °C and 1 atm. Work out RT/P here.','The temperature must be in kelvins: 24 + 273.15 = 297.15 K.',None]),'check','pcover pchk')}''',
 'The reading\'s §7.5.3: "In Unit 6, stoichiometry went from grams to moles with a molar mass. Then it went from moles of one substance to moles of another with a mole ratio. For a gas, the ideal gas law adds one more step. It goes from moles to liters at the stated temperature and pressure. Each step is a conversion factor. The last one is RT/P." "The path also runs backward. Start from a volume of hydrogen. Turn it into moles with n = PV/RT. Use the mole ratio. Then use the molar mass to get grams of metal." '
 'Unit 6\'s C.9(C) (gas volume relationships). The Watch is the reading\'s we13: 0.486 g ÷ 24.305 g/mol = 0.019996 mol Mg, not yet rounded; × 1 mol H₂ / 1 mol Mg = 0.019996 mol H₂; (0.019996 mol)(8.314)(297.15 K) ÷ 98.9 kPa = 0.4995 L, which rounds to 0.500 L, about 500 mL. Check: 0.02 mol at about 25 L/mol is about 0.5 L. '
 'u75-r11, said: the step that turns moles of hydrogen into liters at 24 °C and 98.9 kPa is V = nRT/P (moles times RT/P), not 22.4 L/mol and not a molar mass. The reading\'s On your own (we15), an extension: passing electricity through water splits it, 2H₂O → 2H₂ + O₂; 1.00 g of water (18.02 g/mol) gives 0.055494 mol × (1 mol O₂ / 2 mol H₂O) = 0.027747 mol of oxygen, and at 30 °C and 99.0 kPa, V = (0.027747)(8.314)(303.15) ÷ 99.0 = 0.706 L. '
 'Safety: hydrogen is flammable; the picture is a simulation, and 7.5 runs no demonstration. A real lab uses small amounts, goggles and no flames, by the school\'s rules. The gas goes into a syringe, not over water, so no water vapor arises (Lesson 7.6 corrects for it). The "Gas from a reaction" mission\'s cases are not shown. The check is u75-s6, word for word. ' + WRONGNUM,
 [dict(show=['s17-sim','s17-row','s17-p0','s17-p1','s17-p2'],stage='s17-sim:start',focus='s17-sim',note='A drawing with calculated readings, a simulation: 0.486 g of magnesium drops into excess hydrochloric acid; the room is at 24 °C and 98.9 kPa. Prediction: about how much hydrogen will the syringe collect: 50 mL, 250 mL or 500 mL? Hands up for each. Hydrogen is flammable: this is a drawing, not a demonstration.'),
  dict(hide=['s17-sim','s17-row'],show=['s17-cv','s17-path'],note='Students copy the path card. Unit 6 went grams → moles → mole ratio; a gas adds one step: moles of gas → liters, by RT/P at the stated temperature and pressure.'),
  dict(hide='s17-cv',show=['s17-sim','s17-row','s17-p3','s17-p4','s17-p5'],stage='s17-sim:start',focus='s17-sim',note='Watch (the reading\'s we13), the factors: Mg + 2HCl → MgCl₂ + H₂. 0.486 g ÷ 24.305 g/mol = 0.019996 mol Mg, not yet rounded. The mole ratio: 1 mol H₂ per mol Mg, so 0.019996 mol H₂. The last step is the check.'),
  dict(hide=['s17-sim','s17-row'],show=['s17-cq','s17-check'],note='Hands up for A, B or C. The check stands alone, with 0.0200 mol rounded. Listen for 22.4 L/mol and for a Celsius temperature.'),
  dict(show='s17-ans',hide='s17-q',cls={'s17-c':'right','s17-check':'done'},note='The question steps back for the answer line (the 35-word budget). ' + ans_note('C','0.0200 mol × 8.314 × 297.15 K ÷ 98.9 kPa: V = nRT/P = 0.500 L, about 500 mL.',[('A','× 22.4 L/mol','22.4 L/mol holds only at 0 °C and 1 atm; work out RT/P for the stated conditions.'),('B','× 24','the temperature must be in kelvins: 24 + 273.15 = 297.15 K.')])),
  dict(hide='s17-cq',show=['s17-sim','s17-row','s17-p6'],stage='s17-sim:fizz',focus='s17-sim',note='The answer\'s picture: bubbles rise, the ribbon shrinks away, and the syringe fills to 500 mL: 0.02 mol at about 25 L/mol. The prediction\'s answer: 500 mL.'),
  dict(show=['s17-p6','s17-p7'],stage='s17-sim:read',note='At rest at 500 mL: 0.500 L of hydrogen. The path also runs backward: from a volume, n = PV/RT, then the mole ratio, then the molar mass gives grams of metal (slide 19\'s you-do row 3). u75-r11, said: moles to liters is V = nRT/P.')]))
# ---------- 18 when a real gas is not ideal (wide; the sketch over h230; two checks alone; the card covers the picture)
S.append(slide('s18','t-concept wide','When a real gas is not ideal','Real gases','Reading §7.5.3',f'''    {sim('s18-sim','realWall','A sketch, not to scale: a wall at the right and carbon dioxide molecules, gray discs; four molecules far apart, one meets the wall with a full push; then molecules crowded behind the one at the wall, dashed lines from its neighbors pulling it back, its push shorter; then molecules packed with little empty space and several hit marks on the wall.')}
{band('s18-row','h230',caps('s18',[('At everyday pressures the particles are far apart. Each hit is a full push.','apart'),('Crowded close, a particle about to hit the wall is pulled back.','pulled back'),
  ('Squeeze it still harder. Will its pressure end up below or above the ideal value?','predict'),('Now the particles\' own volume matters. They hit more often: above ideal.','packed')]),'s18-sim')}
{cover('s18-cq',check('s18-s7','At high pressure, carbon dioxide\'s pressure falls below the ideal gas law\'s prediction. Which postulate is failing first?',['The particles do not attract each other.','The particles move in straight lines.','The collisions are elastic.'],True,
  'Attractions pull particles back from the walls, so they hit more gently.','A',[None,'Particles still move in straight lines between collisions. Attractions are what the model leaves out.','The collisions stay elastic. Attractions between the particles lower the pressure.']),'check','pcover pchk')}
{cover('s18-cv',mcard('s18-c1','Two ideas',['PV = nRT rests on two ideas from Lesson 7.1.','The particles are tiny. They do not attract each other.'],'two ideas'),'card')}
{cover('s18-cqb',check('s18-s8','At 300 K and 0.250 L per mole, which gas departs more from PV = nRT?',['Nitrogen: its molecules are lighter.','Carbon dioxide: its particles attract more strongly.','Both the same: both are at 300 K.'],True,
  'Gases whose particles attract strongly depart sooner.','B',['Mass does not set the departure. Carbon dioxide\'s stronger attractions do.',None,'Each gas departs by its own amount, set by its particles.']),'check','pcover pchk')}
{cover('s18-cv2',rulecard('s18-rule',['Real gases act most like ideal gases at low pressure and high temperature.','There the particles are far apart and fast.']),'rule')}''',
 'The reading\'s §7.5.3: "The ideal gas law rests on two postulates. The particles are tiny compared with the space between them. They do not attract or repel each other. At everyday pressures both are close to true. In air the molecules fill only about 0.06% of the space. They spend almost all their time far apart." '
 '"Squeeze a gas hard, or cool it. Then both postulates fail. Close together, the particles feel their attractions. A particle about to hit a wall is pulled back. It hits more gently. So the pressure falls below the ideal value. At even higher pressures the particles\' own volume matters. They have less empty space than V. So they hit the walls more often, and the pressure rises." '
 '"So real gases act most like ideal gases at low pressure and high temperature. There the particles are far apart and fast. Gases whose particles attract strongly, like carbon dioxide, depart sooner than nitrogen or helium." Lesson 7.1\'s slide 17 (a real gas squeezed and cooled) is recalled. The sketch is the deck\'s own. '
 'The checks are u75-s7, word for word, and u75-s8, cut to the core (call 5). The bank\'s full stem: "Which gas, at 300 K in 0.250 L per mole, departs more from the ideal gas law: nitrogen or carbon dioxide?" Its options: "Carbon dioxide, whose stronger attractions give a larger a" / "Nitrogen, whose molecules are lighter" / "Both depart equally, since both are at 300 K". The bank\'s option A names the Honors constant a, and its feedback lines name the Honors constant a and the measured values ("Measured, carbon dioxide\'s pressure there is about 59% of the ideal value, and nitrogen\'s is within 1% of it."; "Mass does not set the departure. Carbon dioxide\'s larger attractions, a = 3.59 against 1.39, do."), so the deck cuts them. '
 'u75-r12, said: a real gas behaves least like an ideal gas at high pressure and low temperature, near the point where it condenses. ' + mis(5) + ' The blueprint\'s "two real gases" model is the reading\'s Honors chart, not drawn (plan call 9). '
 '<b>Honors, notes only, never assessed</b> (the reading\'s box "The van der Waals equation", in full): "In 1873 Johannes van der Waals corrected the ideal gas law for both effects. In the van der Waals equation, (P + an²/V²)(V − nb) = nRT, the constant a measures the attractions and b the space a mole of particles fills. For 1.00 mol at 300 K in 0.250 L, where the ideal gas law predicts 98.5 atm, it gives 94.5 atm for nitrogen (96% of ideal) and 61.3 atm for carbon dioxide (62%). Measured values are 99.0 atm for nitrogen (100.5%) and 58.3 atm for carbon dioxide (59%): the equation gets carbon dioxide\'s large departure about right, but it exaggerates nitrogen\'s small one." The reading\'s chart plots both as the gas is squeezed (a = 1.39 for nitrogen and 3.59 for carbon dioxide, in L²·atm/mol²).',
 [dict(show=['s18-sim','s18-row','s18-p0'],stage='s18-sim:apart',focus='s18-sim',note='A sketch, not to scale: carbon dioxide molecules near a wall. At everyday pressures the particles are far apart. Each hit is a full push. In air the molecules fill only about 0.06% of the space (Lesson 7.1).'),
  dict(hide=['s18-sim','s18-row'],show=['s18-cq','s18-s7-check'],note='Hands up for A, B or C. The check stands alone. Recall Lesson 7.1\'s postulates. Listen for "straight lines".'),
  dict(show='s18-s7-ans',hide='s18-s7-q',cls={'s18-s7-a':'right','s18-s7-check':'done'},note='The question steps back for the answer line (the 35-word budget). ' + ans_note('A','the particles do not attract each other. Attractions pull particles back from the walls, so they hit with less force. At still higher pressure the particles\' own volume pushes the pressure above ideal.',[('B','straight lines','particles still move in straight lines between collisions; the attractions are what the ideal model leaves out.'),('C','elastic collisions','the collisions stay elastic; attractions between the particles are what lower the pressure.')])),
  dict(hide='s18-cq',show=['s18-cv','s18-c1'],note='PV = nRT rests on two ideas from Lesson 7.1: the particles are tiny compared with the space between them, and they do not attract each other. At everyday pressures both are close to true.'),
  dict(hide='s18-cv',show=['s18-sim','s18-row','s18-p1'],stage='s18-sim:pull',focus='s18-sim',note='The answer\'s picture: crowded close, a particle about to hit the wall is pulled back by those behind it (the dashed lines). Its push is shorter: it hits more gently, so the pressure falls below the ideal value.'),
  dict(show=['s18-p1','s18-p2'],note='Prediction: squeeze it still harder. Will its pressure end up below or above the ideal value? Hands up for below, then above. Collect.'),
  dict(show=['s18-p1','s18-p3'],stage='s18-sim:pack',note='Packed: now the particles\' own volume matters. They have less empty space than V, so they hit the walls more often: above ideal. The prediction\'s answer.'),
  dict(hide=['s18-sim','s18-row'],show=['s18-cqb','s18-s8-check'],note='Hands up for A, B or C. The second check stands alone. Listen for "nitrogen, lighter".'),
  dict(show='s18-s8-ans',hide='s18-s8-q',cls={'s18-s8-b':'right','s18-s8-check':'done'},note='The question steps back for the answer line (the 35-word budget). ' + ans_note('B','carbon dioxide, whose particles attract more strongly. Gases whose particles attract strongly depart sooner.',[('A','nitrogen, lighter','mass does not set the departure; carbon dioxide\'s stronger attractions do.'),('C','both the same','each gas departs by its own amount, set by its particles.')]) + ' Honors students: the reading\'s box gives the numbers (these notes).'),
  dict(hide='s18-cqb',show=['s18-cv2','s18-rule'],note='Students copy the rule card: real gases act most like ideal gases at low pressure and high temperature, where the particles are far apart and fast. Ask: and least like ideal? High pressure and low temperature, near condensing (u75-r12).')]))
# ---------- 19 find the unknown: I do, we do, you do (t-example: the tiles left, an accumulating column right; 7.1's slide 19; on the you
# do the tiles step to 40% and the table takes the column, 60%)
STEPS4 = ['Change every temperature to&nbsp;kelvins.','Choose the R whose units match the pressure.','Rearrange PV = nRT for the&nbsp;unknown.','Put in the numbers. Check that the units cancel.']
YD = [('1. A balloon holds 0.200 mol of helium in 4.80 L. It shrinks to 3.60 L at one T and P. How many moles are&nbsp;left?',
       eqline(f'n₂ = 0.200 mol × {GAP} L ÷ {GAP} L = {GAP} mol'),'0.150 mol: three quarters of the volume, three quarters of the helium.'),
      ('2. At 20 km the U.S. Standard Atmosphere gives 5.529 kPa and 216.65 K. By what factor has the balloon\'s volume grown?',
       eqline(f'(101.325 ÷ {GAP}) × ({GAP} ÷ 288.15) = {GAP} times'),'13.78 times. ∛13.78 = 2.40, so about 3.6 m across.'),
      ('3. A Lubbock lab at 90.0 kPa needs 250 mL of hydrogen at 22 °C. What mass of magnesium reacts? Mg + 2HCl → MgCl₂ + H₂',
       eqline(f'n(H₂) = (90.0)({GAP} L) ÷ [(8.314)({GAP} K)] = {GAP} mol') + '<br>' + eqline(f'1 mol Mg per mol H₂: {GAP} mol Mg × 24.305 g/mol = {GAP} g'),'0.009169 mol of H₂ needs 0.009169 mol of Mg: 0.223 g.')]
ydr = '\n'.join(f'        <tr><td><span class="yq cell">{q}</span><span class="yfa"><span class="yf cell" id="s19-f{k+1}">{f}</span><span class="slot ya cell" data-b="s19-a{k+1}" data-label="answer {k+1}">{a}</span></span></td></tr>' for k, (q, f, a) in enumerate(YD))
S.append(slide('s19','t-example w58','Find the unknown: I do, we do, you do','Practice','Reading §7.5.1 to §7.5.3',f'''    <div class="leftcol"><div class="stack">
      {sim('s19-sim','tiles','Four tiles in a grid with the R tile under them: for the I do, V 10.0 liters, n 4.00 moles, T 298.15 kelvins from 25 degrees Celsius, P unknown in atmospheres, and R 0.08206 liter atmospheres per mole kelvin; then P 9.79 atmospheres; for the we do, P 101.3 kilopascals, V 2.00 liters, n 0.0800 moles, T unknown, R 8.314; then T 304.61 kelvins, 31.5 degrees Celsius; on the you do, every tile a question mark and the R tile reading match the pressure unit.')}
    </div></div>
    <div class="col acc" id="s19-col">
      <div class="card stepscard" id="s19-steps" data-label="steps"><p class="tag">Steps</p><ol class="steps">
''' + '\n'.join(f'        <li><span class="k">{k+1}.</span><span>{b}</span></li>' for k, b in enumerate(STEPS4)) + f'''</ol></div>
      <div class="card ido" id="s19-i" data-label="I do"><p class="tag">I do: the steel cylinder</p><ol class="isteps">
        <li id="s19-i1" data-label="I do: question">A 10.0 L steel cylinder holds 4.00 mol of helium at 25 °C. What is the pressure in atm?</li>
        <li id="s19-i2">{eqline('T = 25 + 273.15 = 298.15 K')}</li>
        <li id="s19-i3">The answer is in atm: {eqline('R = 0.08206 L·atm/(mol·K)')}</li>
        <li id="s19-i4">{eqsteps('P = nRT/V', '= (4.00)(0.08206)(298.15) ÷ 10.0')}</li>
        <li id="s19-i5" data-label="I do: answer">{eqline('= 9.79 atm')}</li>
        <li id="s19-i6" data-label="almost ten times">Almost ten times the air\'s&nbsp;pressure.</li></ol></div>
      <div class="card ido" id="s19-w" data-label="we do"><p class="tag">We do: the sealed flask</p><ol class="isteps">
        <li id="s19-w1" data-label="we do: question">A sealed 2.00 L flask holds 0.0800 mol of air at 101.3 kPa. What is its temperature in °C?</li>
        <li id="s19-w2">The pressure is in kPa: {eqline('R = 8.314')}</li>
        <li id="s19-w3">{eqsteps('T = PV/nR', '= (101.3)(2.00) ÷ [(0.0800)(8.314)]')}</li>
        <li id="s19-w4" data-label="we do: answer">{eqline('= 304.61 K')}</li>
        <li id="s19-w5" data-label="in °C">{eqline('304.61 − 273.15 = 31.46 °C,')} {eqline('about 31.5 °C:')} a hot summer day.</li></ol></div>
      <div class="ydw" id="s19-yd" data-label="you do">
        <div class="qrow" id="s19-yq"><div class="card" data-zoom="none"><p>Show each step with its units.</p></div><div class="timer"></div></div>
        <table class="tbl compact yd ydstack" id="s19-ydt" data-label="you do table"><tbody>
{ydr}
        </tbody></table>
      </div>
    </div>''',
 'The steps card is the deck\'s own, in the reading\'s order of work: change every temperature to kelvins; choose the R whose units match the pressure; rearrange PV = nRT for the unknown; put in the numbers and check that the units cancel. '
 'I do: the reading\'s Finish it (we5), "A 10.0 L steel cylinder holds 4.00 mol of helium at 25 °C. What is the pressure in atm?" P = nRT/V = (4.00 mol)(0.08206 L·atm/(mol·K))(298.15 K) ÷ 10.0 L = 9.79 atm, almost ten times the air\'s pressure. Its hint: "The answer is wanted in atm, so use the R that has atm in it." '
 'Safety (the blueprint\'s 1(C)): pressurized cylinders appear only as simulations; the steel cylinder is a calculation, never a cylinder handled or heated. '
 'We do: the reading\'s On your own (we6), "A sealed 2.00 L flask holds 0.0800 mol of air at 101.3 kPa. What is its temperature in °C?" T = (101.3 kPa)(2.00 L) ÷ [(0.0800 mol)(8.314 L·kPa/(mol·K))] = 304.61 K; 304.61 − 273.15 = 31.46 °C, about 31.5 °C, a hot summer day. The tiles are the deck\'s own drawing of the reading\'s calculator. '
 'You do (plan call 15), one per objective: row 1 the reading\'s Finish it (we2), 0.200 × 3.60 ÷ 4.80 = 0.150 mol; its hint "Less volume at the same temperature and pressure means less gas." Row 2 the On your own (we12), (101.325 ÷ 5.529) × (216.65 ÷ 288.15) = 18.33 × 0.7519 = 13.78 times, so ∛13.78 = 2.40 times as wide: 3.6 m. '
 'Row 3 the Finish it (we14), n(H₂) = (90.0 kPa)(0.250 L) ÷ [(8.314)(295.15 K)] = 0.009169 mol; 1 mol Mg per mol H₂; 0.009169 mol × 24.305 g/mol = 0.2229 g, about 0.223 g, a little under half of slide 17\'s 0.486 g. Its hint: "Use liters, kelvins and the R for kPa." '
 'Listen for 22.4 L/mol, a Celsius temperature, 250 L for 250 mL, and grams in place of moles (the blueprint\'s common wrong numbers). While circulating, read the units, not only the numbers.',
 [dict(show='s19-steps',stage='s19-sim:ido',focus='s19-steps',note='The steps of every task today: kelvins first; the R whose units match the pressure; rearrange PV = nRT for the unknown; put in the numbers and check that the units cancel. Students copy them.'),
  dict(show=['s19-i','s19-i1'],stage='s19-sim:ido',focus='s19-sim',note='I do: a 10.0 L steel cylinder holds 4.00 mol of helium at 25 °C. What is the pressure in atm? Think aloud: the tiles hold V, n and T; P is the unknown. The steel cylinder is a calculation only.'),
  dict(show=['s19-i2','s19-i3','s19-i4','s19-i5'],stage='s19-sim:ido',note='T = 25 + 273.15 = 298.15 K. The answer is wanted in atm, so R = 0.08206 L·atm/(mol·K). P = nRT/V = (4.00)(0.08206)(298.15) ÷ 10.0 = 9.79 atm.'),
  dict(show='s19-i6',stage='s19-sim:ido/P',note='The P tile fills in: 9.79 atm, almost ten times the air\'s pressure. Check that the units cancel: L, mol and K.'),
  dict(hide=['s19-i1','s19-i2','s19-i3','s19-i4'],show=['s19-w','s19-w1'],stage='s19-sim:wedo',note='We do: a sealed 2.00 L flask holds 0.0800 mol of air at 101.3 kPa. What is its temperature in °C? Students say each step before the press: which R, which rearrangement. The I-do card shrinks to its result and its comparison.'),
  dict(show=['s19-w2','s19-w3','s19-w4'],note='The pressure is in kPa: R = 8.314. T = PV/nR = (101.3)(2.00) ÷ [(0.0800)(8.314)] = 304.61 K.'),
  dict(show='s19-w5',stage='s19-sim:wedo/T',note='304.61 − 273.15 = 31.46 °C, about 31.5 °C: a hot summer day. The question asked for °C, so the kelvins come back to °C at the end.'),
  dict(hide=['s19-steps','s19-i','s19-w'],show=['s19-yd','s19-yq','s19-ydt','s19-f1','s19-f2','s19-f3'],stage='s19-sim:youdo',cls={'s19':'yd'},note='You do: three tasks in the notebook, one per row. Show each step with its units. Each row has a frame. Read the three rows aloud. The tiles are all question marks; the R tile says to match the pressure unit.'),
  dict(timer=240,label='timer 4 min',note='Four minutes of silent work. Circulate and read the units, not only the numbers. Hints: row 1, less volume at the same T and P means less gas; row 3, use liters, kelvins and the R for kPa. Listen for 22.4 L/mol, 250 L for 250 mL, grams in place of moles.'),
  dict(show='s19-a1',hide='s19-f1',note='0.200 × 3.60 ÷ 4.80 = 0.150 mol: three quarters of the volume, three quarters of the helium (Avogadro\'s law).'),
  dict(show='s19-a2',hide='s19-f2',note='(101.325 ÷ 5.529) × (216.65 ÷ 288.15) = 18.33 × 0.7519 = 13.78 times; ∛13.78 = 2.40 times as wide, so 1.50 m becomes about 3.6 m.'),
  dict(show='s19-a3',hide='s19-f3',note='n(H₂) = (90.0)(0.250 L) ÷ [(8.314)(295.15 K)] = 0.009169 mol; 1 mol Mg per mol H₂, so 0.009169 mol × 24.305 g/mol = 0.223 g, a little under half of slide 17\'s 0.486 g.')]))
# ---------- 20 checkpoint routine
steps = [('Think · 30 s','alone, no talking'),('Talk · 60 s','tell your partner, then listen'),('Write · 90 s','use the sentence frames'),('Self-check','tick each criterion. Did you use kelvins, absolute pressure and units that cancel?'),('Compare','read the sample and fix one line')]
sr = '\n'.join(f'        <li id="s20-s{k+1}"><b class="lbl">{a}</b><span>{b}</span></li>' for k,(a,b) in enumerate(steps))
S.append(slide('s20','t-routine','Checkpoint routine','Checkpoint','Objectives 7.5.1 to 7.5.3',f'''    <div class="card prompt"><p>Five checkpoint steps:</p></div>
    {rail('s20')}
    <ol class="steprows">
{sr}
    </ol>''',
 'Routine for slides 21 to 23: think 30 s, talk 60 s, write 90 s, self-check, compare, as 7.1. The self-check adds the assess section\'s line: "Did you use kelvins, absolute pressure and units that cancel?" (the assess section: a correct number does not prove a correct setup).',
 [dict(note='Explain that the routine repeats for each question.')]+
 [dict(cls=dict([(f's20-r{j+1}','done') for j in range(k)]+[(f's20-s{j+1}','') for j in range(k)]+[(f's20-r{k+1}','now'),(f's20-s{k+1}','now')]),label=['think','talk','write','self-check','compare'][k],note=n) for k,n in enumerate(['Think: silent, no pencils.','Talk: partner A first, then partner B.','Write: the sentence frames and word bank stay on screen.','Self-check: tick each criterion you met. Did you use kelvins, absolute pressure and units that cancel?','Compare: read the sample answer and fix one line.'])]))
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
          dict(show=f'{p}-check',hide=f'{p}-pr',cls={f'{p}-r3':'done',f'{p}-r4':'now'},note='The question steps back for the self-check (the 35-word budget). Students tick each criterion they met and fix one line. Did they use kelvins, absolute pressure and units that cancel?'),
          dict(show=f'{p}-sample',cls={f'{p}-r4':'done',f'{p}-r5':'now'},note=notes[1])]
    return slide(sid,'t-routine',title,'Checkpoint',ref,body,'Routine: think 30 s, talk 60 s, write 90 s, self-check, compare. The question stays on screen until the self-check.',fr)
S.append(checkpoint('s21','Checkpoint 1','Objective 7.5.1',
  'A student says an argon balloon holds more atoms than the same helium balloon. Their reason: argon is heavier. Explain the error.',
  'Read the question. What does Avogadro\'s law say about equal volumes?',
  [f'At one T and P, equal volumes hold equal {GAP}.',f'An argon atom has about {GAP} times the mass of a helium&nbsp;atom.',f'So the argon balloon has more {GAP}, not more atoms.'],
  ['numbers','ten','mass','seven','atoms'],
  ['equal volumes at one T and P hold equal numbers?','an argon atom has about ten times the mass?','so the argon has more mass, not more atoms?'],
  'At one T and P, equal volumes hold equal numbers of atoms. An argon atom has about ten times the mass of a helium atom. So the argon balloon has more mass, not more atoms.',
  ['Read the prompt aloud. Ask: on slide 7, did the argon piston move?','Compare with the sample. Reading §7.5.1: equal volumes of gases at the same temperature and pressure hold equal numbers of particles (Avogadro, 1811); 39.95 ÷ 4.003 = 9.98, about ten times the mass; so the argon balloon is about ten times heavier, with the same number of atoms (slide 7).'],
  '"heavier gas, more particles" (' + mis(1) + ' u75-s1\'s option A.)'))
S.append(checkpoint('s22','Checkpoint 2','Objective 7.5.2',
  'A student says one mole of any gas always fills 22.4 L. Explain the error.',
  'Read the question. What does a molar volume always come with?',
  [f'That value holds only at {GAP} and {GAP}.',f'At 25 °C and 1 atm, a mole fills {GAP} L.',f'The molar volume is {GAP}, so it changes with T and P.'],
  ['0 °C','1 atm','24.47','RT/P','22.71'],
  ['22.4 L/mol only at 0 °C and 1 atm?','24.47 L at 25 °C and 1 atm?','the molar volume is RT/P for the stated conditions?'],
  '22.4 L/mol holds only at 0 °C and 1 atm. At 25 °C and 1 atm, a mole fills 24.47 L. The molar volume is RT/P, so it changes with T and P.',
  ['Read the prompt aloud. Ask: on slides 11 and 12, how many sizes did the mole\'s cube take?','Compare with the sample. Reading §7.5.2: V/n = RT/P depends only on the temperature and the pressure; 22.41 L/mol at 0 °C and 1 atm (often rounded to 22.4), 22.71 at 0 °C and 100 kPa, 24.47 at 25 °C and 1 atm, 32.19 on Guadalupe Peak at 10 °C; so a molar volume always comes with its conditions (slides 11 and 12).'],
  '"22.4 is the volume of a mole" (' + mis(3) + ')'))
S.append(checkpoint('s23','Checkpoint 3','Objective 7.5.3',
  'Squeezed hard, carbon dioxide\'s pressure falls below the ideal value. Explain why with particles.',
  'Read the question. What do crowded particles feel?',
  [f'Crowded together, the particles {GAP} each other.',f'A particle about to hit the wall is {GAP} back.',f'So it hits more {GAP}, and the pressure falls.'],
  ['attract','pulled','gently','repel','harder'],
  ['crowded particles attract?','one about to hit the wall is pulled back?','it hits more gently, so the pressure is below ideal?'],
  'Crowded together, the particles attract each other. A particle about to hit the wall is pulled back. So it hits more gently, and the pressure falls.',
  ['Read the prompt aloud. Ask: on slide 18, what did the dashed lines do?','Compare with the sample. Reading §7.5.3: close together, the particles feel their attractions; a particle about to hit a wall is pulled back and hits more gently, so the pressure falls below the ideal value (slide 18). At still higher pressure the particles\' own volume pushes the pressure above ideal.'],
  '"the particles stick to the wall" and "the pressure must rise when squeezed" (above ideal only at still higher pressure, from the particles\' own volume). ' + mis(5)))
# ---------- 24 predictions and exit ticket
def pa(p, n, q, letter, right, reason, lab, extra=''):
    qp = f'<p class="q">{q}</p>' if q else ''
    return f'''      <div class="card check done" id="{p}" data-label="{lab}" data-mode="none"><p class="tag">Question {n}</p>{qp}<ol class="opts" data-lay="row"><li class="opt right"><b>{letter}</b><span>{right}</span></li></ol>{extra}<p class="reason">{reason}</p></div>'''
SELF = ['the air\'s pressure falls','same moles, so V grows','66 times the volume, 4 times the width','the rubber can stretch no more']
BANK24 = ['ideal gas law','moles','absolute pressure','kelvins','66 times','cube root','6 m','rubber','stretch']
S.append(slide('s24','t-routine t-exit','Predictions and exit ticket','Exit ticket','Objectives 7.5.1 to 7.5.3',f'''    <div class="stack">
      <div class="phaseA" id="s24-A" data-label="answers">
        <div class="stack">
{pa('s24-p1',1,None,'A',QO1[0],'Equal numbers of atoms, but an argon atom is about ten times heavier.','answer 1')}
{pa('s24-p2',2,None,'C',QO2[2],'At 25 °C and 1 atm a mole fills 24.47 L. The molar volume is RT/P.','answer 2')}
{pa('s24-p3',3,None,'B',QO3[1],'Volume grows as the cube of the width. ∛66 is about 4.','answer 3')}
        </div>
        <p class="handsup">Hands up if you predicted this.</p>
      </div>
      <div class="phaseB" id="s24-B" data-label="exit ticket">
        <div class="card prompt reg dq"><p>{DQ}</p></div>
        <ol class="rail"><li id="s24-r1">Claim</li><li id="s24-r2">Evidence</li><li id="s24-r3">Reasoning</li><li id="s24-r4">Self-check</li><li id="s24-r5">Sample</li></ol>
        <div class="rt-main">
          <div class="acc">
            <div class="card phase" id="s24-fr" data-label="claim"><p class="tag">Write</p><ol class="frames">
              <li id="s24-f1">As the balloon climbs, the air\'s pressure {GAP}.</li>
              <li id="s24-f2" data-label="evidence">The balloon keeps the same moles of gas, so PV = nRT shows {GAP}.</li>
              <li id="s24-f3">At 30 km its volume is about {GAP} times larger, but its width {GAP}.</li>
              <li id="s24-f4" data-label="reasoning">The balloon bursts because {GAP}.</li>
            </ol>
            <p class="bank" id="s24-bank"><b class="k">Word bank:</b> ''' + ' '.join(f'<span>{b}</span>' for b in BANK24) + f'''</p></div>
            <div class="card" id="s24-check" data-label="self-check"><p class="tag">Self-check: did you write</p><p class="chips">{''.join(f'<span class="chip"><span class="line">{c}</span></span>' for c in SELF)}</p></div>
            <div class="card reg" id="s24-sample" data-label="sample: the climb"><p class="tag">Sample: the climb</p><p>As the balloon climbs, the air\'s pressure falls. It keeps the same moles, so PV = nRT shows its volume grows.</p></div>
            <div class="card reg" id="s24-sample2" data-label="sample: the burst"><p class="tag">Sample: the burst</p><p>At 30 km the volume is about 66 times larger. The width grows only about 4 times, to about 6 m. The balloon bursts because the rubber can stretch no more.</p></div>
          </div>
          <div class="timer"></div>
        </div>
      </div>
    </div>''',
 'Predictions from slide 4 come back first; students check their letters. Each reason is the anticipation guide\'s own feedback, cut: ag1 "They hold equal numbers of atoms. An argon atom has about ten times the mass of a helium atom, so the argon is about ten times heavier (§7.5.1)."; ag3 "22.4 L/mol holds only at 0 °C and 1 atm. At 25 °C and 1 atm a mole fills 24.47 L; the molar volume is RT/P for the stated conditions (§7.5.2)."; '
 'ag4 "Volume grows as the cube of the width, so 66 times the volume is about 4 times the width: 1.5 m at launch, about 6 m at 30 km (§7.5.2)." Then the CER exit ticket on the driving question, which stays on screen throughout. The four frames are the reading\'s own starters (its Summarize: "Answer the driving question in 3 to 4 sentences."); the bank is the reading\'s. Collect the exit tickets.',
 [dict(show=['s24-A','s24-p1'],note='Question 1 again: two balloons of one size, at one temperature and pressure, hold helium and argon. How do their masses compare? Answer 1: A, the argon balloon has more mass. Equal numbers of atoms, but an argon atom is about ten times heavier (slide 7). Hands up if you predicted it. Compare with the counts from slide 4.'),
  dict(hide='s24-p1',show='s24-p2',note='Question 2 again: does one mole of any gas always fill 22.4 L? Answer 2: C, no: only at 0 °C and 1 atm. At 25 °C and 1 atm a mole fills 24.47 L; the molar volume is RT/P (slide 11).'),
  dict(hide='s24-p2',show='s24-p3',note='Question 3 again: a weather balloon grows to 66 times its launch volume. How many times as wide is it? Answer 3: B, about 4 times. Volume grows as the cube of the width; the cube root of 66 is about 4 (slide 16).'),
  dict(hide='s24-A',show=['s24-B','s24-fr','s24-f1'],cls={'s24-r1':'now'},note='Exit ticket on the driving question. Claim first: as the balloon climbs, what does the air\'s pressure do?'),
  dict(show=['s24-f2','s24-f3'],cls={'s24-r1':'done','s24-r2':'now'},note='Evidence: the same moles, so PV = nRT shows the volume grows (slide 15); at 30 km about 66 times the volume, but only about 4 times the width (slide 16).'),
  dict(show='s24-f4',cls={'s24-r2':'done','s24-r3':'now'},timer=180,label='write 3 min',note='Reasoning: why does it burst? The rubber can stretch no more at 6 to 8 m (slide 16). Three minutes of writing.'),
  dict(show='s24-check',cls={'s24-r3':'done','s24-r4':'now'},note='Self-check with the four chips: the air\'s pressure falls; same moles, so V grows; 66 times the volume, 4 times the width; the rubber can stretch no more.'),
  dict(show='s24-sample',cls={'s24-r4':'done','s24-r5':'now'},note='Compare the climb with the sample.'),
  dict(hide=['s24-fr','s24-check','s24-sample'],show='s24-sample2',note='Compare the burst with the sample; the second card replaces the first (the 35-word budget). Collect the tickets.')]))
# ---------- 25 rate your learning
T = [(a, b, c) for (a, b), c in zip(ICAN, ['slides 6 to 9','slides 10 to 12, 15, 16','slides 17, 18'])]
rt = '\n'.join(f'        <li id="s25-t{k+1}"><span><b class="mono lbl">{a}</b> {b}</span><span class="rev small">Review: {c}</span></li>' for k,(a,b,c) in enumerate(T))
S.append(slide('s25','t-routine','Rate your learning','Reflect','All objectives',f'''    <div class="scale lbl"><span>1 finger: not yet</span><span>2 fingers: almost</span><span>3 fingers: I can teach it</span></div>
    <p class="tag">I can</p>
    <ol class="rate">
{rt}
    </ol>''',
 'Fingers 1 to 3 for each target. Students below 3 revisit the review slides named on the right, then the missions.',
 [dict(note='Explain the scale: 1 not yet, 2 almost, 3 I can teach it.')]+
 [dict(cls=dict([(f's25-t{j+1}','') for j in range(k)]+[(f's25-t{k+1}','now')]),label=f'target {k+1}',note=f'Fingers for target 7.5.{k+1}. Note who shows 1 and point to the review slides.') for k in range(3)]))
# ---------- 26 next
S.append(slide('s26','t-summary tnext','Next','Next','Missions 7.5',f'''    <div class="mrow m3">
      <div class="mission card">{use('ic-m1','Icon: a weather balloon with its radiosonde over the ground','',vb='0 0 160 120')}<b>Launch day</b><span>5 tasks</span></div>
      <div class="mission card">{use('ic-m2','Icon: four tiles, P, V, n and a question mark','',vb='0 0 160 120')}<b>Find the unknown</b><span>4 cases</span></div>
      <div class="mission card">{use('ic-m3','Icon: a flask of acid joined by a tube to a gas syringe','',vb='0 0 160 120')}<b>Gas from a reaction</b><span>4 cases</span></div>
    </div>
    <div class="card"><p class="big">Next: Lesson 7.6 mixes gases, in Dalton\'s law of partial&nbsp;pressures.</p></div>''',
 'Missions for Lesson 7.5: Launch day (5 tasks beside the balloon model: its volume at launch, its moles of helium, the growth factor and width at 15 km, the volume at a 7.0 m burst), Find the unknown (4 cases: How much helium in the cylinder?; A can in a hot car; How warm is the air?; Fog that sinks), Gas from a reaction (4 cases: A baking-soda volcano; Filling an airbag; Working backward; Volumes in a ratio). '
 'The reading\'s Next: "Missions for Lesson 7.5: Launch day, Find the unknown, and Gas from a reaction. Lesson 7.6 then mixes gases, in Dalton\'s law of partial pressures." (shortened to one line).',
 [dict(note='Point to the three missions. Next: Lesson 7.6 mixes gases, in Dalton\'s law of partial pressures.')]))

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
open(os.path.join(HERE, 'budget.json'), 'w', encoding='utf-8').write(json.dumps(BUD) + '\n')
P1, P2 = sum(BUD[f's{i:02d}'] for i in range(1, 14)), sum(BUD[f's{i:02d}'] for i in range(14, 27))
assert abs(P1 - 44.75) < 1e-9 and abs(P2 - 46.75) < 1e-9, (P1, P2)
# the slide mentions per note and text (xcheck's regex) for the registry's "mentions", written for the registry entry
TITLES = {m.group(1): m.group(2) for m in re.finditer(r'<section class="slide [^"]*" id="(s\d\d)"[^>]*data-title="([^"]*)"', html)}
def rng(s):
    out = []
    for part in re.split(r'\s*,\s*', s.replace(' and ', ', ')):
        m = re.fullmatch(r'(\d+)\s*to\s*(\d+)', part.strip())
        if m: out += list(range(int(m.group(1)), int(m.group(2)) + 1))
        elif part.strip().isdigit(): out.append(int(part))
    return out
MENT = {}
for sid in sorted(TITLES):
    if sid == 's25': continue
    txt = ' '.join(NOTES_ALL.get(sid, [])) + ' ' + TEXT_ALL.get(sid, '')
    txt = re.sub(r'<[^>]+>', '', txt)
    for mm in re.finditer(r'\b[Ss]lides?\s+(\d+(?:\s*(?:to|and|,)\s*\d+)*)', txt):
        for k in rng(mm.group(1)):
            MENT[f'{sid}:{k}'] = H.unescape(TITLES[f's{k:02d}'])
open('/tmp/claude-0/s/820919388217/scratchpad/impl01/mentions75.json' if os.path.isdir('/tmp/claude-0/s/820919388217/scratchpad/impl01') else os.devnull, 'w', encoding='utf-8').write(json.dumps(MENT, ensure_ascii=False))
print('slides:', len(S), 'mentions:', len(MENT))
