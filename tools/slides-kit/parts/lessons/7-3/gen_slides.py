# Generates slides.html: the 23 slides of Lesson 7.3, Pressure and volume: Boyle's law (workshop/plan/7-3.md revision 2, section 5;
# brief 01 section B). Run by build.py 7 3. Helpers copied and adapted from parts/lessons/7-1/gen_slides.py (7.1's pattern, itself
# 6.6's; lessons never import each other); the status badge from parts/lessons/6-6/gen_slides.py.
# Each animation is placed only in the rooms the scratch bench proved for its stage (gen_scratch.py ROOMS): the hook and the launch with
# their bands; a wide concept slide's picture over its band b<C><M>[s] (C caption-row lines, M model-caption lines, s the badge row);
# slide 7's 520 px table column beside the syringe over its band; slide 16's left column; slide 14's summary column. A card, a rule
# card, a Watch or a check covers the picture area (pcover; a check pchk), one at a time, as 7.1 covered its pictures.
import json, os, re, html as H
from decimal import Decimal, ROUND_HALF_UP
HERE = os.path.dirname(__file__)
OUT = os.path.join(HERE, 'slides.html')
def js(v): return json.dumps(v, ensure_ascii=False)
# minutes per frame (RULES 9, B11: 0.25 per reveal, a check and a rule card a minute each, timers at least their minutes); each slide
# sums to the plan's minutes; budget.json holds the sums (period 1 46.25, period 2 28)
TIMES = {
 's01':[0.5], 's02':[0.25,0.5,0.25,0.5,0.25,0.25], 's03':[0.25,0.5,0.5,0.25,0.25,0.25,1.5], 's04':[0.5,0.75,0.75], 's05':[0.5,0.75,0.75,0.5],
 's06':[0.25,0.25,0.5,0.5,1.0,0.5,0.25,1.0,0.25], 's07':[0.5,0.5,0.25,0.25,0.25,0.25,0.5,1.0,0.5,0.5],
 's08':[0.25,0.25,1.0,0.25,1.0,0.25,0.25,0.25,0.25,0.25], 's09':[0.25,0.25,1.0,0.5,0.25,0.25,0.25,0.25,0.25,0.25,0.25,0.25],
 's10':[0.5,0.25,0.25,1.0,0.5,0.25,0.25,0.25,0.25,0.25], 's11':[1.0,0.25,0.25,0.25,0.25,0.25,0.25,0.25,0.25,1.0,0.25],
 's12':[0.25,0.25,0.25,1.0,0.25,1.0,0.25,0.25,0.25,0.25], 's13':[0.25,0.25,0.5,0.25,0.25,0.25,0.25,0.5,0.25,1.0,0.25,0.25],
 's14':[0.25,0.5,0.25,0.25,0.25,0.25,0.75],
 's15':[0.25,1.5,0.25,0.25,0.25], 's16':[0.5,0.5,0.75,0.5,0.25,0.25,0.25,4.0,0.25,0.25,0.25], 's17':[0.25,0.15,0.15,0.15,0.15,0.15],
 's18':[0.2,0.5,1,1.5,0.025,0.025], 's19':[0.2,0.5,1,1.5,0.025,0.025], 's20':[0.2,0.5,1,1.5,0.025,0.025],
 's21':[0.5,0.25,0.25,0.5,0.25,3,0.25,0.25,0.25], 's22':[0.25,0.25,0.25,0.25], 's23':[0.5]}
NOTES_ALL = {}
def frames(sid, fr):
    assert len(TIMES[sid]) == len(fr), (sid, len(TIMES[sid]), len(fr))
    for f, t in zip(fr, TIMES[sid]): f['t'] = t
    # the runtime's cue names the next frame by its first shown block's data-label: containers (hosts, bands, covers, the side column)
    # go after the block the frame is about
    for f in fr:
        if isinstance(f.get('show'), list):
            f['show'] = sorted(f['show'], key=lambda i: bool(re.search(r'-(sim\d?|row\d?|side|cv\d?|cq|tl|col|pc)$', i)))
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
# a quantity never breaks across lines on screen: a number and its unit joined with a non-breaking space, an operator kept with the
# number after it; then the exponents as <sup> (6.3's sup-gap rule; mL⁻¹). Subscripts stay as their own characters (P₁, V₂), as the
# canvas prints them.
SUPD = '⁰¹²³⁴⁵⁶⁷⁸⁹⁻'
UNITS = r'kPa·mL|kPa|psi|mL⁻¹|mL|nm|K|°C|atm|min|s|L|mm|m|ft|units|billion|times|molecules|minutes'
def nb_text(t):
    t = re.sub(rf'([\d{SUPD}]\.?) ({UNITS})(?![\w/²³])', r'\1&nbsp;\2', t)
    t = re.sub(r'(\S) ([÷×−=+]) ([\d(√∛])', r'\1&nbsp;\2&nbsp;\3', t)
    return t
def sup_text(t):
    return re.sub(f'[{SUPD}]+', lambda m: '<sup>' + m.group(0).translate(str.maketrans('⁰¹²³⁴⁵⁶⁷⁸⁹⁻', '0123456789−')) + '</sup>', t)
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
# a hyphenated word never broken at its hyphen (review 01, F4): each in the deck's own text (not in notes, scripts, svg or attributes)
# a no-wrap span .hy (css-73): "J-tube" (slide 10's title and caption row) and "air-pump" (slide 10's first card, broken there)
HYW = ('J-tube', 'air-pump')
def hyk(h):
    out, skip = [], 0
    for part in re.split(r'(<[^>]+>)', h):
        if part.startswith('<'):
            if re.match(r'<(script|aside|svg|style)\b', part): skip += 1
            elif re.match(r'</(script|aside|svg|style)>', part): skip -= 1
        elif not skip:
            for w in HYW:
                part = part.replace(w, f'<span class="hy">{w}</span>')
        out.append(part)
    return ''.join(out)
# a write-frame blank keeps its punctuation (6.1)
def gapkeep(h):
    return re.sub(r'<span class="gap"></span>([.,;:?!)])', r'<span class="gapk"><span class="gap"></span>\1</span>', h)
# a working on screen breaks only right after its "=" (the teacher's equation rule; B2): each piece up to and with its "=" a no-wrap span
def eqline(s):
    parts = s.split(' = ')
    return ' '.join(f'<span class="nw">{p}{" =" if k < len(parts) - 1 else ""}</span>' for k, p in enumerate(parts))
TITLES = {}
def slide(sid, cls, title, sec, ref, body, notes, fr, bodycls=''):
    per = '1' if int(sid[1:]) <= 14 else '2'
    TITLES[int(sid[1:])] = title
    body = hyk(gapkeep(nb_html(body)))
    NOTES_ALL.setdefault(sid, []).append(notes)
    return f'''<section class="slide {cls}" id="{sid}" data-period="{per}" data-title="{title}" data-sec="{sec}" data-ref="{ref}">
  <h2>{hyk(title)}</h2>
  <div class="body{(" " + bodycls) if bodycls else ""}">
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
# the status badge (parts/lessons/6-6/gen_slides.py badge(), its sim icon and SAFE['sim'] text; B6): --muted with a dashed outline
SV = '<svg viewBox="0 0 34 34" aria-hidden="true">%s</svg>'
K = 'fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"'
IC_SIM = SV % f'<path d="M3 24a14 14 0 0 1 28 0" {K}/><path d="M17 24l7-9" {K}/>'
SAFE_SIM = 'Simulation only.'
def badge(i):
    return f'<div class="srow"><p class="sbadge" id="{i}" data-label="status badge">{IC_SIM}{SAFE_SIM}</p></div>'
# the model captions (B6): labels in the band (34 px, --muted, .lbl: outside the prose budget), filled by the animation itself from its
# own numbers (sims-73 captions(): p.simcap[data-cap][data-k]); a zoom unit of its own (the J-tube's two lines one unit)
def mcaps(host, ks, i):
    ms = ''.join(f'<p class="simcap lbl" id="{i}-m{k}" data-cap="{host}" data-k="{k}" data-label="model caption" data-zoom="caption"></p>' for k in ks)
    if len(ks) > 1:
        ms = f'<div class="capgrp" data-zoom="caption" data-label="model captions">{ms.replace(" data-zoom=" + chr(34) + "caption" + chr(34), "")}</div>'
    return ms
def band(bid, cls, caps=(), host=None, ks=(0,), bdg=False):
    # a band under a wide slide's picture, as the bench built it (gen_scratch.py band()): the frame's caption rows (44 px), then the
    # model caption lines (34 px), then the status badge on its own row
    cs = ''.join(f'\n      <p class="caprow{(" " + c) if c else ""}" id="{i}" data-label={js(lab)}>{t}</p>' for i, t, lab, c in caps)
    st = f'<div class="stack">{cs}\n    </div>' if caps else ''
    ms = mcaps(host, ks, bid) if host else ''
    bd = badge(bid + '-bd') if bdg else ''
    return f'''    <div class="ptrow rows {cls}" id="{bid}" data-label="caption">{st}{ms}{bd}</div>'''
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
    return f'<div class="card rule reg{(" " + cls) if cls else ""}" id="{i}" data-label="{tag.lower()}"><p class="tag">{tag}</p>' + ps + '</div>'
GAP = '<span class="gap"></span>'
def bank(xs): return '<p class="bank"><b>Word bank:</b> ' + ' '.join(f'<span>{b}</span>' for b in xs) + '</p>'
# the blueprint's misconceptions and their corrections (lesson sheet, verbatim), for the notes
MIS = {1: ('"Squeezing a gas makes its particles hit the walls harder."', '"At the same temperature the particles move just as fast. They hit more often, because they have half the space to cross."'),
       2: ('"A graph of P against V for a gas at one temperature is a straight line."', '"P against V is a curve. P against 1/V is the straight line, as the syringe data show."'),
       3: ('"More readings remove every error."', '"Averaging reduces the sensor\'s flicker, a random error, but not the steady fall of P × V caused by the tube, a systematic one."'),
       4: ('"A gauge reading can go straight into Boyle\'s law."', '"A pump whose gauge reads 0 still holds air at the outside pressure; 0 × V₁ would give zero at every volume."'),
       5: ('"A sealed bag at the observatory always grows to the volume Boyle\'s law predicts."', '"Boyle\'s law gives the free volume. Once the film is taut, the gas stays at a higher pressure than the air outside."')}
def mis(n): return f'Misconception {n} (the blueprint): {MIS[n][0]} Its correction: {MIS[n][1]}'
SAFE1C = '"mercury appears only in drawings, sealed containers are never heated, and pressurized cylinders appear only as simulations."'
BADGEWHY = ('The badge "Simulation only." (the standing word: the reading gives no safety line for this scene, and the blueprint\'s data '
            'notes call these drawn diagrams with calculated readings, labeled as simulations).')

# ---------- the lesson's numbers, computed from the reading's constants (lesson sheet "Data the deck may use"; facts.js recomputes them)
def r1(x, q='0.1'): return Decimal(str(x)).quantize(Decimal(q), rounding=ROUND_HALF_UP)
VOLS, TUBE, P0, NOISE = [20, 18, 16, 14, 12, 10], 0.8, 101.3, [0, 0.3, -0.2, 0.4, -0.3, 0.2]
READ = [r1(P0 * (20 + TUBE) / (v + TUBE) + n) for v, n in zip(VOLS, NOISE)]
assert [str(x) for x in READ] == ['101.3', '112.4', '125.2', '142.8', '164.3', '195.3'], READ
PV = [int(r1(float(p) * v, '1')) for p, v in zip(READ, VOLS)]
assert PV == [2026, 2023, 2003, 1999, 1972, 1953], PV
INV = [str(r1(1 / v, '0.0001')) for v in VOLS]
assert INV == ['0.0500', '0.0556', '0.0625', '0.0714', '0.0833', '0.1000'], INV
RISE = [str(r1(float(READ[k + 1]) - float(READ[k]))) for k in range(5)]
assert RISE == ['11.1', '12.8', '17.6', '21.5', '31.0'], RISE
def th(n): return f'{n:,}'
PVS = ', '.join(th(x) for x in PV)

S = []
DQ1, DQ2 = 'A sealed bag of chips rides from Houston up to the McDonald Observatory.', 'Why is it puffed up tight when it gets there?'
DQ = DQ1 + ' ' + DQ2
DQREAD = '"Why is a sealed bag of chips from Houston puffed up tight by the time it reaches the McDonald Observatory?"'
DQLONG = '"A family drives a sealed bag of chips from Houston up Mount Locke to the McDonald Observatory, with the car kept near one temperature."'
# the word, legend and mission icons (lesson sprite, new). Colors as the legend and plan section 3: pressure --an, the N2 disc in the
# reading's blue with its --ink outline, volume --ink, neutrals --card2 and --ink, the gold film in its --ink outline
DISC = lambda x, y, r: f'<circle cx="{x}" cy="{y}" r="{r}" class="f-n2 k-ink" stroke-width="3"/>'
SPRITE = '''<svg class="sprite" aria-hidden="true" style="position:absolute;width:0;height:0;overflow:hidden"><defs>
<symbol id="ic-next" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M48 30v40l32-20Z" class="f-acc"/></symbol>
<symbol id="ic-back" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M72 30v40L40 50Z" class="f-acc"/></symbol>
<symbol id="ic-blank" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><rect x="34" y="30" width="52" height="34" rx="4" class="f-ink"/><path d="M52 74h16" class="k-ink" stroke-width="5" stroke-linecap="round"/></symbol>
<symbol id="ic-start" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M30 34v-8h10M90 34v-8H80M30 66v8h10M90 66v8H80" fill="none" class="k-acc" stroke-width="5" stroke-linecap="round"/><path d="M52 38v24l20-12Z" class="f-acc"/></symbol>
<symbol id="ic-boyle" viewBox="0 0 160 120"><rect x="10" y="20" width="96" height="34" rx="4" class="f-card2 k-ink" stroke-width="4"/><path d="M106 37h30M136 24v26" class="k-ink" stroke-width="5" stroke-linecap="round"/><rect x="10" y="70" width="48" height="34" rx="4" class="f-card2 k-ink" stroke-width="4"/><path d="M58 87h60M118 74v26" class="k-ink" stroke-width="5" stroke-linecap="round"/><path d="M146 87h-16M136 79l-8 8 8 8" fill="none" class="k-an" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="ic-inv" viewBox="0 0 160 120"><path d="M18 8v96h132" fill="none" class="k-ink" stroke-width="5"/><path d="M30 14C38 64 58 84 140 90" fill="none" class="k-an" stroke-width="6" stroke-linecap="round"/></symbol>
<symbol id="ic-dir" viewBox="0 0 160 120"><path d="M18 8v96h132" fill="none" class="k-ink" stroke-width="5"/><path d="M18 104L138 18" fill="none" class="k-an" stroke-width="6" stroke-linecap="round"/></symbol>
<symbol id="ic-sensor" viewBox="0 0 160 120"><rect x="6" y="18" width="92" height="22" rx="4" class="f-card2 k-ink" stroke-width="4"/><path d="M98 29h20M118 16v26" class="k-ink" stroke-width="5" stroke-linecap="round"/><path d="M12 40v24" class="k-ink" stroke-width="5"/><rect x="6" y="64" width="112" height="48" rx="8" class="f-card k-ink" stroke-width="4"/><rect x="20" y="74" width="84" height="28" rx="4" class="f-card2 k-an" stroke-width="3"/></symbol>
<symbol id="ic-rand" viewBox="0 0 160 120"><path d="M10 60h140" class="k-muted" stroke-width="4" stroke-dasharray="10 7"/><circle cx="26" cy="46" r="9" class="f-card2 k-an" stroke-width="4"/><circle cx="58" cy="74" r="9" class="f-card2 k-an" stroke-width="4"/><circle cx="90" cy="40" r="9" class="f-card2 k-an" stroke-width="4"/><circle cx="122" cy="78" r="9" class="f-card2 k-an" stroke-width="4"/></symbol>
<symbol id="ic-sys" viewBox="0 0 160 120"><path d="M10 40h140" class="k-muted" stroke-width="4" stroke-dasharray="10 7"/><path d="M10 82h140" class="k-ink" stroke-width="3"/><circle cx="26" cy="82" r="9" class="f-card2 k-an" stroke-width="4"/><circle cx="58" cy="82" r="9" class="f-card2 k-an" stroke-width="4"/><circle cx="90" cy="82" r="9" class="f-card2 k-an" stroke-width="4"/><circle cx="122" cy="82" r="9" class="f-card2 k-an" stroke-width="4"/><path d="M140 48v24M132 64l8 8 8-8" fill="none" class="k-ink" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="ic-m1" viewBox="0 0 160 120"><rect x="8" y="14" width="90" height="26" rx="4" class="f-card2 k-ink" stroke-width="4"/><path d="M98 27h22M120 16v22" class="k-ink" stroke-width="5" stroke-linecap="round"/><path d="M14 40v20" class="k-ink" stroke-width="5"/><rect x="8" y="60" width="70" height="44" rx="8" class="f-card k-ink" stroke-width="4"/><rect x="18" y="70" width="50" height="24" rx="4" class="f-card2 k-an" stroke-width="3"/><path d="M96 64h52M96 80h52M96 96h52" class="k-ink" stroke-width="4" stroke-linecap="round"/></symbol>
<symbol id="ic-m2" viewBox="0 0 160 120"><rect x="10" y="22" width="100" height="30" rx="4" class="f-card2 k-ink" stroke-width="4"/><path d="M110 37h28M138 24v26" class="k-ink" stroke-width="5" stroke-linecap="round"/><rect x="10" y="72" width="60" height="30" rx="4" class="f-card2 k-ink" stroke-width="4"/><path d="M70 87h44M114 74v26" class="k-ink" stroke-width="5" stroke-linecap="round"/><path d="M126 66v-10M126 98v10" class="k-muted" stroke-width="4" stroke-linecap="round"/></symbol>
<symbol id="ic-m3" viewBox="0 0 160 120"><rect x="30" y="10" width="100" height="100" rx="10" fill="none" class="k-muted" stroke-width="4" stroke-dasharray="12 8"/><path d="M48 22h64v76H48Z" class="f-gold k-ink" stroke-width="4" stroke-linejoin="round"/><path d="M48 32h64M48 88h64" class="k-edge" stroke-width="3"/></symbol>
</defs></svg>'''

# ---------- 1 cover
S.append(slide('s01','t-cover',"Pressure and volume: Boyle's law",'Lesson 7.3','Reading §7.3',f'''    <div class="card dq reg"><p class="tag">Driving question</p><p>{DQ}</p></div>
    <div class="r800">
      <div class="key">{use('ic-next','Next button')}<b>Next</b><span>next step</span></div>
      <div class="key">{use('ic-back','Back button')}<b>Back</b><span>one step back</span></div>
      <div class="key">{use('ic-blank','Blank button')}<b>Blank</b><span>zoom part by part<br>twice fast: blank</span></div>
      <div class="key">{use('ic-start','Start button')}<b>Start</b><span>full screen</span></div>
    </div>''',
 '<b>Driving question.</b> The reading\'s question, ' + DQREAD + ' (20 words), is split on screen into two sentences of 14 words or fewer with its words and meaning kept (plan call 3). The blueprint\'s long form, with its scene: ' + DQLONG + ' Slide 3 shows the scene; slide 13 answers it; the exit ticket (slide 21) argues it. '
 '<b>Pacing.</b> One and a half periods. Period 1 is slides 1 to 14, about 46 minutes: the hook, the launch, the three objectives and the one-picture summary. Period 2 starts at slide 15 with the warm-up: about 28 minutes of routines (slides 15 to 23), then the missions fill the rest. '
 'If period 1 runs long, slide 10 (the J-tube and the history) moves to period 2 after the warm-up (period 1 about 42.5 minutes, period 2 about 31.75); say "two halves" (plan call 2). '
 '<b>Order.</b> Unit 7: 7.1 the model of moving particles; 7.2 pressure from collisions; 7.3 pressure and volume, with the amount of gas and the temperature held; 7.4 temperature; 7.5 all four quantities together; 7.6 mixtures of gases. '
 '<b>Left out today.</b> Changes of temperature (7.4), the amount of gas and the law that joins all four quantities (7.5), and mixtures (7.6) stay out: every gas on these slides keeps one amount and one temperature. '
 '<b>Models.</b> The piston box is a model: flat, slowed down, the particles drawn larger, and so closer than in air; its caption prints how much it is slowed and how much larger the particles are drawn, and ends "Colors are a code." '
 'The sealed syringe of the hook, the syringe lab, the syringe of slide 11, the pump and the bag are drawings with the reading\'s calculated readings, so each carries the badge "Simulation only."; the J-tube is a drawing to scale, because mercury is toxic; the trip is a drawing of the reading\'s drive. '
 '<b>Safety for the whole deck</b> (the blueprint\'s 1(C)): ' + SAFE1C + ' The deck runs no lab: the syringe and the sensor are a model of a school lab. Never heat a sealed container. '
 '<b>Honors.</b> The reading\'s Honors box ("Why the plunger is pushed slowly") is in slide 7\'s notes only: never on screen, never assessed. '
 '<b>Sources</b> (the reading\'s list): OpenStax Chemistry 2e, 9.2 (Boyle\'s law, P against V and P against 1/V); the Science History Institute on Robert Boyle (New Experiments Physico-Mechanicall, 1660, and its second edition of 1662); the Wellcome Collection and the Internet Archive scan of Boyle\'s Defence against Franciscus Linus (London, 1662: the J-tube table and "Mr. Townly\'s Theory"); Richard Towneley (C. Webster, 1965); Encyclopaedia Britannica on Edme Mariotte (1676); Franciscus Linus; the U.S. Standard Atmosphere, 1976 (the air pressures at Houston and the observatory); the McDonald Observatory (2,057 m; the Davis Mountains); the U.S. EPA on mercury. '
 '<b>Clicker.</b> Logitech R800: Next = PageDown, Back = PageUp (while zoomed: exit the zoom), Start/stop = F5 then Escape, Blank = period. Blank zooms one part of the slide per press, animation first; '
 'the press after the last part exits; two fast presses on an unzoomed slide blank the screen. Mouse: click an option to mark it right or wrong; click the slide number or the section label for the slide list. '
 'Laptop: N notes, O overview, T theme, Ctrl+P run-sheet.',
 [dict(note='One and a half periods. Read the driving question aloud; students copy it. Show the four clicker buttons once, so a zoom or a blank screen is on purpose.')]))
# ---------- 2 hook: a syringe sealed with a finger (the reading's §7.3.1 opener; no particles, no numbers; plan call 4)
HL = [('A syringe full of air. A finger seals its tip.', None), ('Push the plunger in. What will you feel?', 'predict'),
      ('The air pushes back. The further you push, the harder it pushes.', 'push'), ('Now let go. What will the plunger do?', 'predict'),
      ('It springs back to where it started.', 'let go')]
S.append(slide('s02','t-hook','A syringe sealed with a finger','Hook','Reading §7.3.1 (an everyday squeeze)',f'''    {sim('s02-sim','seal','A syringe full of air drawn from the side, a finger sealing its tip at the left: the plunger is pushed in and an arrow inside shows the air pushing back, growing as the air gets less room; let go, the plunger springs back to its start.')}
    <div class="card band fband" id="s02-band"><div class="stack">
''' + '\n'.join(f'      <p class="line" id="s02-l{k}"{(" data-label=" + js(l)) if l else ""}>{t}</p>' for k, (t, l) in enumerate(HL)) + f'''
      <div class="anl" id="s02-an" data-label="an everyday puzzle"><p class="tag">An everyday puzzle</p><p class="anlt">No air got in or out. Why does the air push back harder in less room?</p></div>
    </div>{mcaps('s02-sim', [0], 's02-band')}{badge('s02-bd')}</div>''',
 'The reading\'s §7.3.1 opener, the hook at kid level (plan call 4): "Seal a syringe\'s tip with your finger. Push the plunger. The air inside pushes back harder as you go. Let go, and the plunger springs back." No particles and no numbers yet. '
 'Said, not shown: "The amount of air is the same. The temperature is the same. Only the volume changed." Slide 6 answers the puzzle. ' + BADGEWHY + ' '
 'Listen for the bank\'s u73-r1 wrong ideas: "the particles shrink, so more of them fit" and "they move faster, so they hit harder" (' + mis(1) + ')',
 [dict(show='s02-l0',stage='s02-sim:still',focus='s02-sim',note='A syringe full of air. A finger seals its tip, so no air can get in or out. The badge \"Simulation only.\" is the standing word: the reading gives no safety line for this scene. Ask: what is inside the syringe?'),
  dict(hide='s02-l0',show='s02-l1',note='Prediction: push the plunger in. What will you feel? Students say it to a partner. Collect two answers; do not judge.'),
  dict(hide='s02-l1',show='s02-l2',stage='s02-sim:push',note='The air pushes back. The further you push, the harder it pushes: the inside arrow grows as the air gets less room. The prediction\'s answer.'),
  dict(hide='s02-l2',show='s02-l3',note='Prediction: now let go. What will the plunger do? Hands up for "stays", "springs back", "goes further in".'),
  dict(hide='s02-l3',show='s02-l4',stage='s02-sim:let',note='It springs back to where it started. Say the reading\'s lines: the amount of air is the same; the temperature is the same; only the volume changed.'),
  dict(hide='s02-l4',show='s02-an',cue='slide 3: A bag of chips',note='An everyday puzzle, left open: no air got in or out, so why does the air push back harder in less room? Listen for "the particles shrink, so more of them fit" and "they move faster, so they hit harder" (misconception 1). Slide 6 answers it.')]))
# ---------- 3 launch: a bag of chips goes up a mountain (the reading's opener; the trip)
LL = [('A family buys a bag of chips in Houston. The bag is sealed and slack.', None),
      ('On the drive up, how much bigger will the bag get?', 'predict'),
      ('They drive west into the Davis Mountains, up Mount Locke. The car stays near one temperature.', 'the drive'),
      ('At the McDonald Observatory, the bag is puffed up tight like a pillow.', 'the top'),
      ('Nobody opened it. Nothing was added.', 'sealed')]
S.append(slide('s03','t-launch','A bag of chips goes up a mountain','Launch','Reading §7.3 opener',f'''    {sim('s03-sim','trip','A road drawn from the side, from Houston at the left up Mount Locke to the McDonald Observatory at the right; a car drives up the road while, in an inset, the bag of chips in the car puffs up from slack to tight.')}
    <div class="card band fband" id="s03-band"><div class="stack">
''' + '\n'.join(f'      <p class="line" id="s03-l{k}"{(" data-label=" + js(l)) if l else ""}>{t}</p>' for k, (t, l) in enumerate(LL)) + f'''
    </div>
    {mcaps('s03-sim', [0], 's03-band')}</div>
    <div class="card dq reg" id="s03-dq" data-label="driving question"><p>{DQ}</p></div>
    <div class="qrow" id="s03-st" data-label="write 60 s"><div><ol class="frames"><li>I think the bag puffs up because {GAP}.</li></ol>{bank(["air outside","pushes","less","gas inside"])}</div><div class="timer"></div></div>''',
 'The reading\'s opener: "A family buys a bag of chips in Houston. They drive west to the McDonald Observatory, in the Davis Mountains. They drive up to the big telescopes at the top of Mount Locke. There, the bag is puffed up tight like a pillow. Nobody opened it. Nothing was added. The car stayed near the same temperature." '
 'The blueprint\'s long driving question: ' + DQLONG + ' The trip is a drawing of the reading\'s drive (no apparatus, no readings), so it carries its caption and no badge. The bag in the inset follows the reading\'s model: it grows until its film is taut at 1.65 L, then holds that shape for the rest of the climb. '
 'Collect the size guesses: slide 13 returns to them (1.50 L in Houston, 1.65 L at the top). The bank hints without answering. The exit ticket (slide 21) argues the question.',
 [dict(show='s03-l0',stage='s03-sim:hou',focus='s03-sim',note='A family buys a bag of chips in Houston. The bag is sealed and slack. Ask: what is inside the bag besides chips? Gas, to cushion them.'),
  dict(hide='s03-l0',show='s03-l1',note='Prediction: on the drive up, how much bigger will the bag get? The cover says it puffs up, not how much. Students write a guess: a little, twice as big, more. Collect three guesses for slide 13.'),
  dict(hide='s03-l1',show='s03-l2',stage='s03-sim:drive',note='They drive west into the Davis Mountains, up Mount Locke. The car stays near one temperature, so the temperature is not the cause. Watch the bag in the inset.'),
  dict(hide='s03-l2',show='s03-l3',stage='s03-sim:top',note='At the McDonald Observatory, 6,750 ft up, the bag is puffed up tight like a pillow.'),
  dict(hide='s03-l3',show='s03-l4',note='Nobody opened it. Nothing was added. Ask: so what changed? Do not answer yet.'),
  dict(hide=['s03-sim','s03-band'],show='s03-dq',note='Read the driving question. Students copy it at the top of the notebook page.'),
  dict(show='s03-st',timer=60,note='Sixty seconds with the starter and the bank. Collect two answers; do not correct. Slide 13 answers the question; the exit ticket (slide 21) argues it.')]))
# ---------- 4 predict now (the reading's anticipation guide ag2, ag3 and ag5 as A, B or C; plan call 13; pick mode)
def pq(p, n, q, opts, lab):
    o = ''.join(f'<li class="opt"><b>{l}</b><span>{t}</span></li>' for l, t in zip('ABC', opts))
    return f'      <div class="card check" id="{p}" data-label="{lab}" data-mode="pick"><p class="tag">Question {n}</p><p class="q">{q}</p><ol class="opts col1" data-lay="col">{o}</ol></div>'
Q1 = 'Squeeze a gas into half the space at one temperature. What happens to its pressure?'
Q2 = "Graph a gas's pressure against its volume, at one temperature. What shape do you get?"
Q3 = 'A sealed chip bag rides up a mountain. What does its gas do?'
QO1 = ['It goes up, but less than double.', 'It doubles.', 'It goes up four times.']
QO2 = ['A curve', 'A straight line going up', 'A straight line going down']
QO3 = ['Nothing: it is sealed.', 'It spreads to match the outside air.', 'It stops once the film is tight, at a higher pressure.']
S.append(slide('s04','t-routine pn','Predict now','Predict','Reading §7.3 Before you read',f'''    <div class="scale lbl"><span>A = 1 finger</span><span>B = 2 fingers</span><span>C = 3 fingers</span></div>
    <div class="pnq">
      <div class="stack top">
{pq('s04-q1',1,Q1,QO1,'question 1')}
{pq('s04-q2',2,Q2,QO2,'question 2')}
{pq('s04-q3',3,Q3,QO3,'question 3')}
      </div>
    </div>''',
 'No answers on this slide. Students keep their letters; slide 21 returns all three answers (B, A, C). The questions are the reading\'s anticipation guide statements ag2, ag3 and ag5 as A, B or C; the options are the deck\'s own. '
 'Q1\'s options all go up, because slide 2 has already shown the push back growing (plan call 19). ag1 ("Squeezing a gas slowly into half the space, so that its temperature stays the same, makes its particles hit the walls harder.") is slide 6\'s prediction; ag4 ("Robert Boyle published his pressure and volume measurements in 1662.") is slide 10\'s history.',
 [dict(show='s04-q1',note='Hands up: one finger A, two B, three C. Count and write the counts on the board. Do not react. A mouse click on an option only highlights it; there is no grading on this slide.'),
  dict(hide='s04-q1',show='s04-q2',note='Count hands. Listen for "a straight line going down" (misconception 2).'),
  dict(hide='s04-q2',show='s04-q3',note='Count hands. Listen for "it spreads until it matches the outside air" (misconception 5). Keep the three counts for slide 21.')]))
# ---------- 5 targets and words
W = [('ic-boyle',"Boyle's law",'ley de Boyle','For a fixed amount of gas at one temperature, P₁V₁ = P₂V₂.'),
     ('ic-inv','inversely proportional','inversamente proporcional','Their product stays the same: double one, and the other halves.'),
     ('ic-dir','directly proportional','directamente proporcional','Their ratio stays the same: double one, and the other doubles.'),
     ('ic-sensor','pressure sensor','sensor de presión',"An instrument that measures a gas's pressure, usually in kilopascals."),
     ('ic-rand','random error','error aleatorio','Readings scatter above and below the true value. Averaging reduces it.'),
     ('ic-sys','systematic error','error sistemático','Every reading shifts the same way. More readings do not remove it.')]
WIC = {'ic-boyle':'a long air column, then a short one, its plunger pushed in','ic-inv':'a curve falling steeply, then flattening','ic-dir':'a straight line rising from zero',
       'ic-sensor':'a syringe joined by a tube to a sensor box with a window','ic-rand':'four points scattered above and below a dashed line','ic-sys':'four points all shifted below a dashed line'}
wcs = [f'        <div class="wcard" id="s05-w{k+1}">{use(i,"Icon: "+WIC[i],vb="0 0 160 120")}<p class="t">{t}</p><p class="es">{es}</p><p class="m">{m}</p></div>' for k,(i,t,es,m) in enumerate(W)]
ICAN = [('7.3.1','explain with particle hits why less room means more pressure.'),('7.3.2','record and graph syringe data, and find its errors.'),
        ('7.3.3',"use Boyle's law, and explain the free and the taut bag.")]
SW = '<svg class="sw" viewBox="0 0 {w} 46" aria-hidden="true">{b}</svg>'
LEG = (f'<span>{SW.format(w=40, b="<path d=\"M12 4v38\" class=\"k-ink\" stroke-width=\"4\"/><path d=\"M22.3 7A59.3 59.3 0 0 1 22.3 39\" fill=\"none\" class=\"k-an\" stroke-width=\"6\" stroke-linecap=\"round\"/>")}pressure (P)</span>'
       '<span><i class="i-t">T</i>temperature (T)</span><span><i class="i-n">#</i>particles (number, speed, energy)</span>'
       f'<span>{SW.format(w=42, b=DISC(21, 23, 17))}gas particle (color = which gas)</span>')
S.append(slide('s05','t-words','Targets and words','Targets','Reading §7.3 Vocabulary',f'''    <div class="stack">
      <div class="card" id="s05-ican" data-label="targets"><p class="tag">I can</p><ul class="ican">
''' + '\n'.join(f'        <li><b>{a}</b><span>{b}</span></li>' for a, b in ICAN) + f'''</ul></div>
      <div class="words" id="s05-wa" data-label="words 1 to 3">
{chr(10).join(wcs[:3])}
      </div>
      <div class="words" id="s05-wb" data-label="words 4 to 6">
{chr(10).join(wcs[3:])}
      </div>
    </div>
    <div class="legend" id="s05-leg" data-label="color code">{LEG}</div>''',
 'The Unit 7 color code (7.1\'s, plan section 3), the four legend entries word for word: pressure (P) is blue (the wall-hit marks on slide 6, an arc just outside the wall line; every pressure value and unit, the sensor\'s digits, the gauge\'s needle); temperature (T) is a burnt orange of its own (the 300 K chip, "room temperature", "car kept near one temperature"); particles (number, speed, energy) violet (lilac in the dark theme: "10 molecules"); the gas particle in the reading\'s species color with a dark outline: 7.3 draws one gas, nitrogen, so the swatch shows its disc only (7.1 showed three; plan call 17). '
 'Volume is ink with its unit and an outlined shape (no legend entry). '
 'The six words are the glossary\'s, each meaning cut to 14 words or fewer, with the Spanish cognates; Boyle\'s law is also "ley de Boyle-Mariotte" (slide 10). The glossary\'s full meanings: Boyle\'s law, "For a fixed amount of an ideal gas at a constant temperature, the pressure is inversely proportional to the volume: P₁V₁ = P₂V₂. Halve the volume and the pressure doubles. Real gases follow it closely at low pressures."; '
 'inversely proportional, "Two quantities are inversely proportional when their product stays the same: if one is multiplied by 2, the other is divided by 2. A graph of one against 1 over the other is a straight line through the origin."; '
 'directly proportional, "Two quantities are directly proportional when their ratio stays the same: if one is multiplied by 2, so is the other. A graph of one against the other is a straight line through the origin."; '
 'pressure sensor, "An electronic instrument that measures the pressure of a gas and sends the reading to a computer or calculator, usually in kilopascals. School labs use it in place of a mercury manometer."; '
 'random error, "Error that scatters readings both above and below the true value, from small changes no one controls, such as the last digit of a sensor flickering. Taking more readings and averaging reduces it."; '
 'systematic error, "Error that shifts every reading the same way, such as gas in a sensor\'s tube that a syringe\'s scale does not count. Calibration or a better method removes it; more readings do not." '
 'From Lesson 7.2, said: absolute pressure (presión absoluta), the whole pressure measured from zero, and gauge pressure (presión manométrica), the pressure above the air\'s.',
 [dict(show='s05-ican',note='Read the three targets. Students copy 7.3.1 to 7.3.3. They rate themselves on slide 22.'),
  dict(hide='s05-ican',show='s05-wa',note='Choral reading: English term, then the Spanish cognate. Boyle\'s law (ley de Boyle): for a fixed amount of gas at one temperature, P one V one equals P two V two. Inversely proportional: their product stays the same. Directly proportional: their ratio stays the same.'),
  dict(hide='s05-wa',show='s05-wb',note='Pressure sensor (sensor de presión): it measures a gas\'s pressure, usually in kilopascals. Random error: readings scatter above and below; averaging reduces it. Systematic error: every reading shifts the same way; more readings do not remove it.'),
  dict(show='s05-leg',note='Color code: pressure blue, temperature burnt orange, particles violet, and the gas its own color with a dark outline. Colors are a code: every box says so.')]))
# ---------- 6 pressure and volume (wide; the piston over b22; the check alone; the answer picture; the rule card and the card cover it)
S.append(slide('s06','t-concept wide','Pressure and volume','Particles','Reading §7.3.1',f'''    {sim('s06-sim','piston','A model cylinder 12 nanometers long holding 10 nitrogen molecules at 300 kelvins, a piston at its right end; a short arc marks each hit on a wall and on the piston; the piston moves in slowly to half the length, and the marks come more often on each part of the wall.')}
{band('s06-row','b22',caps('s06',[('A model: 10 nitrogen molecules in a cylinder at 300 K.','the model'),('Each mark is one hit on a wall.','wall hits'),
  ('Push the piston in to half the space. Will each hit be harder?','predict'),('The piston moves in slowly. The walls keep the gas at 300 K.','push the piston'),
  ('Same speeds, twice as crowded: more hits on each part of the wall.','the picture again'),('Less room, more hits.','the thread','c50')]),'s06-sim',(0,))}
{cover('s06-cq',check('s06','Why does a smaller volume raise the pressure, at one temperature?',['The particles hit the walls harder.','The same particles hit each part of the wall more often.','The particles push each other apart.'],True,'B. They move just as fast, but they are crowded closer together.','B',
  ['At the same temperature each hit is, on average, just as hard as before.','Right. They move just as fast, but they are crowded closer together.','In the kinetic theory the particles exert no forces on each other between collisions.']),'check','pcover pchk')}
{cover('s06-cv',rulecard('s06-rule',['Same temperature: the particles move just as fast.','Each hit is just as hard.','Half the space: twice as many hits on each part of the wall.','So about twice the pressure.']),'rule')}
{cover('s06-cv2',card('s06-c1','Pressure and volume','Their product stays the same: pressure and volume are inversely proportional.','inversely proportional'),'card')}''',
 'The reading\'s §7.3.1: "The temperature is the same. So the particles move just as fast. Each hit is just as hard. But in half the space, the particles are twice as crowded. Twice as many reach each part of the wall each second. So the pressure is about twice as large." "So pressure and volume are inversely proportional. Multiply one by a number, and the other is divided by it. Their product stays the same. This is true for a fixed amount of gas at one temperature." '
 'The box is the deck\'s model (plan call 7): 10 nitrogen molecules, not the reading\'s 40, drawn 2.5 times their real size, so the discs cover 8.7% of the cylinder full and 17.5% at half; the walls hold 300 K. It prints no pressure and no hit count: the numbers come from the syringe lab (slide 7). The reading\'s own piston (40 molecules, 100% to 33%) is its Try it; u73-s1\'s third of the volume is warm-up question 1 (slide 15). '
 'The check is u73-s2, the thread\'s source: the thread first appears on the answer picture, after the answer (plan call 21). The bank\'s u73-r1 and u73-r2 are asked aloud. ' + mis(1),
 [dict(show=['s06-sim','s06-row','s06-p0'],stage='s06-sim:full/still',focus='s06-sim',note='A model: 10 nitrogen molecules in a cylinder at 300 K, the piston at its right end. The caption says how much it is slowed and how much larger the molecules are drawn. Ask: what do the particles do?'),
  dict(show='s06-p1',stage='s06-sim:full',note='The molecules move. Each short blue arc marks one hit on a wall, the piston\'s face included. These hits are the pressure (Lesson 7.2).'),
  dict(show='s06-p2',note='Prediction (the reading\'s ag1): push the piston in to half the space. Will each hit be harder? Hands up for yes, then no. Count; do not judge. Listen for "they hit harder" and "they speed up" (misconception 1).'),
  dict(show='s06-p3',stage='s06-sim:half',note='The piston moves in slowly over three seconds. The walls keep the gas at 300 K, so the molecules move just as fast. Watch the marks: they come more often on each part of the wall.'),
  dict(hide=['s06-sim','s06-row'],show=['s06-cq','s06-check'],note='Hands up for A, B or C. The check stands alone, its subject in its stem. Ask aloud the bank\'s u73-r1 (the particles at the same speeds, or faster, or shrunk?) and u73-r2 (100% to 50% at 300 K: about double, about half, or the same?).'),
  dict(show='s06-ans',hide='s06-q',cls={'s06-b':'right','s06-check':'done'},note='The question steps back for the answer line (the 35-word budget). ' + ans_note('B','the same particles hit each part of the wall more often. They move at the same speeds, but they are crowded closer together, so more of them reach each part of the wall each second.',[('A','harder hits','at the same temperature each hit is, on average, just as hard as before.'),('C','pushing apart','in the kinetic theory the particles exert no forces on each other between collisions.')]) + ' u73-r2\'s wrong answers, said: "It about halves" is the direction for a gas given more room; "It stays the same" forgets that the volume sets how often the hits come.'),
  dict(hide='s06-cq',show=['s06-sim','s06-row','s06-p4','s06-p5'],focus='s06-sim',note='The answer\'s picture: the same box at half the volume, still moving. Same speeds, twice as crowded: more hits on each part of the wall. The thread for today, said together: less room, more hits.'),
  dict(hide=['s06-sim','s06-row'],show=['s06-cv','s06-rule'],note='Students copy the rule card: same temperature, the particles move just as fast, so each hit is just as hard; half the space gives twice as many hits on each part of the wall; so about twice the pressure.'),
  dict(hide='s06-cv',show=['s06-cv2','s06-c1'],note='Plain words first: their product stays the same. The term: pressure and volume are inversely proportional. Multiply one by a number, and the other is divided by it.')]))
# ---------- 7 a syringe and a pressure sensor (wide; the lab over b21s beside the readings table in the 520 px column; the check alone)
RD = '\n'.join(f'          <tr><td><span class="tv" data-b="s07-r{k+1}" data-label="{v}.0 mL">{v}.0</span></td><td class="pc"><span class="tv" data-b="s07-r{k+1}">{p}</span></td><td><span class="tv" data-b="s07-pv">{th(x)}</span></td></tr>'
               for k, (v, p, x) in enumerate(zip(VOLS, READ, PV)))
S.append(slide('s07','t-concept wide','A syringe and a pressure sensor','Syringe lab','Reading §7.3.2',f'''    {sim('s07-sim','lab','A syringe drawn from the side with a scale from 0 to 20 milliliters, joined by a short tube to a pressure sensor whose window shows the reading in kilopascals; the plunger is pushed in 2.0 milliliters at a time, and the window shows dashes while it moves, then the new reading.')}
{band('s07-row','b21s',caps('s07',[('A school lab: a syringe joined to a pressure sensor by a short tube.','the lab'),('Each step is 2.0 mL. <br>Will each step raise the pressure by the same amount?','predict'),
  (f'{READ[1]} kPa: up {RISE[0]} kPa.','2.0 mL in','c50'),(f'Each step raised it more: up {RISE[4]} kPa at the last.','the last step'),(f'Half the volume, 10.0 mL: {READ[5]} kPa, about twice.','half the volume'),
  (f'P × V: {th(PV[0])} kPa·mL at 20.0 mL and {th(PV[5])} at 10.0 mL.','P × V'),('Close, within 4%. But it falls a little each step.','close')]),'s07-sim',(0,),True)}
    <div class="sidecol tcol" id="s07-side">
      <table class="tbl rd" id="s07-tbl" data-label="readings table">
        <thead><tr><th>V (mL)</th><th>P (kPa)</th><th><span class="tv" data-b="s07-pv" data-label="P × V">P × V<br>(kPa·mL)</span></th></tr></thead>
        <tbody>
{RD}
        </tbody>
      </table>
    </div>
{cover('s07-cq',check('s07','In the syringe lab, which quantities stay the same while the plunger moves?',['The pressure and the volume','The volume and the temperature','The amount of air and its temperature'],True,'C. The syringe is sealed to the sensor. The plunger moves slowly.','C',
  ['Those are the two quantities that change. They are what the lab measures.','The volume is what the plunger changes. The amount of air and the temperature are held.','Right. The syringe is sealed to the sensor. The plunger moves slowly.']),'check','pcover pchk')}''',
 'The reading\'s §7.3.2: "A school lab joins a syringe to a pressure sensor with a short tube. The plunger starts at 20.0 mL, full of room air. The reading is recorded. Then the plunger is pushed in steps of 2.0 mL. Each reading is recorded. No air gets in or out. So the amount of gas is fixed." '
 'The method in the reading\'s words: "The plunger is pushed slowly. It is held still for a few seconds before each reading. A gas warms when it is squeezed fast. The pause lets it cool back to room temperature. Hold the barrel by its end, not in a warm hand." The window shows dashes while the plunger moves and just after, then the settled reading (plan call 9). '
 'The table puts the chosen volume first and the measured pressure second (the reading\'s order: "The volume, which you chose, goes first. The pressure, which you measured, goes second."). The readings are the reading\'s model (READ: 101.3 kPa × 20.8 mL ÷ (V + 0.8 mL) plus its stated scatter), so the drawing carries the badge "Simulation only." ' + BADGEWHY + ' '
 f'The steps\' rises, computed: {", ".join(RISE)} kPa. The bank\'s u73-r4 feedback, said: "each equal step down in volume raises the pressure more than the last one did." The reading\'s we1 is the P × V frame: "Half the volume gave nearly twice the pressure, so the products are close, within 4%. But the second is smaller, and §7.3.2 asks why." '
 'The check is u73-r3, its stem cut; the bank\'s full stem: "In the syringe lab, which quantities are kept the same while the plunger moves?" '
 '<b>Honors, notes only, never assessed</b> (the reading\'s box "Why the plunger is pushed slowly", written out): a gas squeezed with no heat flowing out warms up. In the reading\'s insulated piston, at half the volume the model\'s gas reaches about 415 K, against 396 K for real nitrogen squeezed with no heat loss (and about 345 and 337 K at 75%, about 500 and 466 K at 33%). Then its pressure is higher than Boyle\'s law gives. Letting it cool back to room temperature brings the pressure back to the Boyle value. So the lab pushes slowly and waits before each reading.',
 [dict(show=['s07-sim','s07-row','s07-side','s07-p0','s07-r1'],stage='s07-sim:v20',focus='s07-sim',note='A school lab: a syringe joined to a pressure sensor by a short tube, at 20.0 mL of room air. The sensor reads 101.3 kPa, row 1 of the table. Read "kPa" as kilopascals and "mL" as milliliters. The badge "Simulation only." is the standing word: a drawn diagram with calculated readings, and no safety line in the reading for it. Never heat a sealed syringe.'),
  dict(show='s07-p1',note='Prediction: each step is 2.0 mL. Will each step raise the pressure by the same amount? Hands up for "the same", "more each time", "less each time". Collect the counts.'),
  dict(show=['s07-p2','s07-r2'],stage='s07-sim:v18',note=f'The plunger moves 2.0 mL in, slowly. The window shows dashes while it moves, then the settled reading: {READ[1]} kPa at 18.0 mL, up {RISE[0]} kPa.'),
  dict(hide='s07-p2',show='s07-r3',stage='s07-sim:v16',note=f'16.0 mL: {READ[2]} kPa, up {RISE[1]} kPa.'),
  dict(show='s07-r4',stage='s07-sim:v14',note=f'14.0 mL: {READ[3]} kPa, up {RISE[2]} kPa.'),
  dict(show='s07-r5',stage='s07-sim:v12',note=f'12.0 mL: {READ[4]} kPa, up {RISE[3]} kPa.'),
  dict(show=['s07-p3','s07-p4','s07-r6'],stage='s07-sim:v10',note=f'10.0 mL: {READ[5]} kPa. Each step raised it more: up {RISE[4]} kPa at the last. The prediction\'s answer: more each time. Half the volume gave about twice the pressure. The bank\'s u73-r4 feedback: each equal step down in volume raises the pressure more than the last one did.'),
  dict(hide=['s07-sim','s07-row','s07-side'],show=['s07-cq','s07-check'],note='Hands up for A, B or C. The check stands alone; the table and the syringe step back.'),
  dict(show='s07-ans',hide='s07-q',cls={'s07-c':'right','s07-check':'done'},note='The question steps back for the answer line. ' + ans_note('C','the amount of air and its temperature. The syringe is sealed to the sensor, so no air gets in or out, and the plunger is moved slowly so the air stays at room temperature.',[('A','the pressure and the volume','those are the two quantities that change; they are what the lab measures.'),('B','the volume and the temperature','the volume is what the plunger changes; the amount of air and the temperature are held.')])),
  dict(hide='s07-cq',show=['s07-sim','s07-row','s07-side','s07-p5','s07-p6','s07-pv'],focus='s07-tbl',note=f'The P × V column, read "P times V": {PVS} kPa·mL. The reading\'s we1: 101.3 kPa × 20.0 mL = {th(PV[0])} kPa·mL; 195.3 kPa × 10.0 mL = {th(PV[5])} kPa·mL. Close, within 4% ({th(PV[5])} ÷ {th(PV[0])} = 0.964). But it falls a little each step: slide 9 asks why.')]))
# ---------- 8 graphing Boyle's data (wide; the plot over b11; the check alone as the prediction; the rule, the we2 card, the strip and the
# prediction cover the picture; then inv and inv/fit)
S.append(slide('s08','t-concept wide',"Graphing Boyle's data",'Syringe lab','Reading §7.3.2',f'''    {sim('s08-sim','plot','A graph of the six syringe readings as rings: pressure in kilopascals up, volume in milliliters across, a curve through them; then the axes change to pressure against one over the volume and the rings move to a nearly straight line, with a dashed best-fit line that meets the pressure axis about 8 kilopascals above zero.')}
{band('s08-row','b11',caps('s08',[('The six readings: pressure against volume.','the graph'),('They lie on a curve: steep at small volumes, nearly flat at large.','the curve','c40'),
  ('The same readings: pressure against 1/V.','P against 1/V'),('Close to a straight line. It meets the axis about 8 kPa above zero.','the line','c40')]),'s08-sim',(0,))}
{cover('s08-cq',check('s08','Which graph of the syringe data is close to a straight line?',['P against 1/V','P against V','V against T'],False,'A. P is inversely proportional to V, so directly proportional to 1/V.','A',
  ['Right. P is inversely proportional to V, so directly proportional to 1/V.','P against V is a curve: steep at small volumes, flat at large ones.','The temperature did not change in this lab. That graph belongs to Lesson 7.4.']),'check','pcover pchk')}
{cover('s08-cv',rulecard('s08-rule',['A curve is hard to test by eye.','If P is inversely proportional to V, P is directly proportional to 1/V.','Then P against 1/V is a straight line through zero.']),'rule')}
{cover('s08-cv2',card('s08-c1','Finish it','1/V at 12.0 mL: ' + eqline('1 ÷ 12.0 mL = 0.0833 mL⁻¹') + ', per milliliter.','1/V at 12.0 mL') + chr(10) + '      <div class="card strip" id="s08-st" data-label="the 1/V strip"><p class="sline">1/V (mL⁻¹): ' + ', '.join(INV) + '</p></div>' + chr(10) + '      ' + bigcard('s08-pr','Will the line through the six points pass exactly through zero?','predict'),'card')}''',
 'The reading\'s §7.3.2 graphing: "A graph of pressure against volume is a curve. It is nearly flat at large volumes. It rises steeply at small volumes. A 2.0 mL step is a bigger share of a small volume. A curve is hard to test by eye. Is it really an inverse proportion?" "So scientists change one variable to make the graph straight. If P is inversely proportional to V, then P is directly proportional to 1/V. A graph of P against 1/V is a straight line through zero. The syringe data fall close to such a line. The best line crosses the axis about 8 kPa above zero." '
 'The check is u73-s3, asked as the prediction, before the rule card and the 1/V graph (plan call 6); its option C "V against T" and its feedback naming Lesson 7.4 stay as the bank writes them. The bank\'s u73-r4 (its stem asks about "a straight line through the origin") is said at the rule card. '
 'The we2 card is the reading\'s Finish it: "1 ÷ 12.0 mL = 0.0833 mL⁻¹. Smaller volumes give larger values of 1/V, so the order flips: the smallest volume is at the left of the P–V graph and at the right of the P–1/V graph." The graph is one at a time across the full width (plan call 8); the intercept is an arrowhead on the axis, not a ring. "About 8 kPa, not zero: a small clue. Slide 9 follows it." ' + mis(2),
 [dict(show=['s08-sim','s08-row','s08-p0'],stage='s08-sim:pv',focus='s08-sim',note='The six readings from slide 7 as rings: pressure up, read "P in kilopascals", against volume across. Ask: what shape do the points make?'),
  dict(show='s08-p1',stage='s08-sim:pv/curve',note='They lie on a curve: steep at small volumes, nearly flat at large. Why: a 2.0 mL step is a bigger share of a small volume. Listen for "P against V is a straight line going down" (misconception 2).'),
  dict(hide=['s08-sim','s08-row'],show=['s08-cq','s08-check'],note='The check is the prediction: which graph of the syringe data is close to a straight line? Hands up for A, B or C. Collect the counts before the answer.'),
  dict(show='s08-ans',cls={'s08-a':'right','s08-check':'done'},note=ans_note('A','P against 1/V. P is inversely proportional to V, so it is directly proportional to 1/V.',[('B','P against V','P against V is a curve that falls steeply at small volumes and flattens at large ones.'),('C','V against T','the temperature did not change in this lab; that graph belongs to Lesson 7.4.')])),
  dict(hide='s08-cq',show=['s08-cv','s08-rule'],note='Students copy the rule card: a curve is hard to test by eye; if P is inversely proportional to V, P is directly proportional to 1/V; then P against 1/V is a straight line through zero. Say the bank\'s u73-r4: which graph is close to a straight line through the origin? P against 1/V.'),
  dict(hide='s08-cv',show=['s08-cv2','s08-c1'],note='Finish it (the reading\'s we2): 1/V at 12.0 mL. Read "1/V" as "one over V". 1 ÷ 12.0 mL = 0.0833 per milliliter, written mL to the minus one. Smaller volumes give larger values of 1/V, so the order flips.'),
  dict(show='s08-st',note='The six 1/V values, from 20.0 mL to 10.0 mL: ' + ', '.join(INV) + ' per milliliter.'),
  dict(hide='s08-c1',show='s08-pr',note='Prediction: will the line through the six points pass exactly through zero? Hands up for yes, then no.'),
  dict(hide='s08-cv2',show=['s08-sim','s08-row','s08-p2'],stage='s08-sim:inv',focus='s08-sim',note='The axes change: the same six readings, pressure against 1/V. The points move to their 1/V places; the smallest volume is now at the right.'),
  dict(show='s08-p3',stage='s08-sim:inv/fit',note='Close to a straight line. The dashed best-fit line meets the axis about 8 kPa above zero: the arrowhead on the axis marks it, not a reading. The prediction\'s answer: not exactly. About 8 kPa, not zero: a small clue. Slide 9 follows it.')]))
# ---------- 9 sources of error (wide; the random-error card and the P x V strip cover the picture; the check alone as the prediction; the
# lab's tube over b21s; the Watch and the other-errors card cover it; the second plot host over b11 opens at inv/fit at rest)
W4 = ['Count the tube: 20.8 mL and 10.8 mL.', eqline(f'101.3 kPa × 20.8 mL = 2,107 kPa·mL'), eqline(f'195.3 kPa × 10.8 mL = 2,109 kPa·mL'), 'They agree to 0.1%.']
S.append(slide('s09','t-concept wide','Sources of error','Syringe lab','Reading §7.3.2',f'''{cover('s09-cv',card('s09-c1','Random error','The readings scatter a little, up and down. That is random error. On a real sensor, more readings and averaging reduce it.','random error') + chr(10) + '      <div class="card strip" id="s09-st" data-label="the P × V strip"><p class="sline">P × V on the scale: ' + PVS + ' kPa·mL</p></div>','card')}
    {sim('s09-sim','lab','The syringe at the 10.0 milliliter mark joined to the sensor, which reads 195.3 kilopascals; the air in the short tube is outlined with a dashed bracket and labeled: the tube holds 0.8 milliliters of air the scale leaves out.')}
{band('s09-row','b21s',caps('s09',[('The gas fills the syringe and the tube. The scale counts only the syringe.','the tube')]),'s09-sim',(0,),True)}
    {sim('s09-sim2','plot','The graph of pressure against one over the volume with its dashed best-fit line meeting the pressure axis about 8 kilopascals above zero; then the tube is counted in every volume, the rings and the line move, and the line meets the axis close to zero.',' over')}
{band('s09-row2','b11',caps('s09',[("Count the tube's air too. Where will the line meet the axis now?",'predict','c40'),('With the tube counted, the line meets the axis close to zero.','the tube counted','c40')],start=1),'s09-sim2',(0,))}
{cover('s09-cq',check('s09','On the scale, P × V drifts down from 2,026 to 1,953 kPa·mL. What kind of error?',['No error: P × V should fall.','Random: the sensor scatters.',"Systematic: the tube's air is left out of every volume."],True,'C. It shifts every result the same way. More readings do not remove it.','C',
  ['For a fixed amount of gas at one temperature, P × V stays the same.','Random scatter goes both up and down. This drift goes one way.','Right. It shifts every result the same way. More readings do not remove it.']),'check','pcover pchk')}
{cover('s09-cv2',rulecard('s09-w',W4,tag='Watch',ids=[None,('s09-w1','the products'),('s09-w2','the second product'),('s09-w3','they agree')]),'watch')}
{cover('s09-cv3',card('s09-c2','Other errors','A real lab has other errors too. Air can leak past the plunger. Pushing too fast warms the gas. Each gives a method step: check the seal, and wait before reading.','other errors'),'card')}''',
 'The reading\'s §7.3.2 errors: "The syringe data show two kinds of error. The readings scatter a little, up and down. That is random error. On a real sensor, more readings and averaging reduce it. P × V also falls steadily, from 2,026 to 1,953 kPa·mL. It falls the same way every step. That is systematic error. More readings do not fix it." '
 '"The tube causes it. The gas fills the syringe and the tube. But the scale counts only the syringe. In the model the tube holds 0.8 mL of air. That is 4% of the gas at 20.0 mL. It is 7% at 10.0 mL. So the scale misses more gas as the plunger goes in. Add 0.8 mL to every volume. Then P × V stays the same, within the scatter." '
 '"A real lab has other errors too. Air can leak past the plunger at high pressure. Then P × V falls over time. Pushing too fast warms the gas. Then the reading is too high." '
 'The check is u73-s4, asked as the prediction before the tube is shown (plan call 10); its stem cut; the bank\'s full stem: "P × V from the syringe\'s scale drifts down from 2,026 to 1,953 kPa·mL. What kind of error is this?" The Watch is the reading\'s we4: "They now agree to 0.1%. The drift was systematic, and correcting the volume removed it." '
 'The second graph opens at rest where slide 8 ended and has its own prediction (plan revision 2). The bank\'s u73-r5 and u73-r6 are asked aloud. The lab carries the badge "Simulation only." (the standing word). ' + mis(3),
 [dict(show=['s09-cv','s09-c1'],stage=['s09-sim:tube','s09-sim2:inv/fit'],note='The reading: the readings scatter a little, up and down. That is random error, readings that scatter (the term from slide 5). On a real sensor, more readings and averaging reduce it.'),
  dict(show='s09-st',note=f'P × V on the scale, read "P times V": {PVS} kPa·mL. Ask: is that scatter, up and down? It falls the same way every step.'),
  dict(hide='s09-cv',show=['s09-cq','s09-check'],note='The check is the prediction: what kind of error is this drift? Hands up for A, B or C. Listen for "random, the sensor is broken" and "more readings will fix it" (misconception 3).'),
  dict(show='s09-ans',hide='s09-q',cls={'s09-c':'right','s09-check':'done'},note='The question steps back for the answer line. ' + ans_note('C','systematic: the tube\'s air is left out of every volume. It shifts the results the same way at every step, and correcting the volumes removes it.',[('A','no error','for a fixed amount of gas at one temperature, P × V stays the same.'),('B','random','random scatter goes both up and down; this drift goes one way.')]) + ' The bank\'s u73-r5, said: the most likely cause of the steady drift is the air in the sensor\'s tube that the scale does not count; not random scatter, and not Boyle\'s law failing for air.'),
  dict(hide='s09-cq',show=['s09-sim','s09-row','s09-p0'],focus='s09-sim',note='The cause: the gas fills the syringe and the tube, but the scale counts only the syringe. In the model the tube holds 0.8 mL: 4% of the gas at 20.0 mL and 7% at 10.0 mL. The badge "Simulation only." is the standing word: a drawn diagram with calculated readings, and no safety line in the reading for it.'),
  dict(hide=['s09-sim','s09-row'],show=['s09-cv2','s09-w'],note='Watch (the reading\'s we4): count the tube\'s 0.8 mL. The gas volumes are 20.8 mL and 10.8 mL.'),
  dict(show='s09-w1',note='101.3 kPa × 20.8 mL = 2,107 kPa·mL.'),
  dict(show='s09-w2',note='195.3 kPa × 10.8 mL = 2,109 kPa·mL. The bank\'s u73-r6, said: about 2,109 kPa·mL, close to the 2,107 at the 20.0 mL mark; not 1,953 (the tube left out) and not 18.1 kPa/mL (divided).'),
  dict(show='s09-w3',note='They agree to 0.1%. The drift was systematic, and correcting the volume removed it.'),
  dict(hide='s09-cv2',show=['s09-cv3','s09-c2'],note='A real lab has other errors too: a leak makes P × V fall over time; pushing too fast warms the gas, so the reading is too high. Each gives a method step: check the seal, and wait before reading.'),
  dict(hide='s09-cv3',show=['s09-sim2','s09-row2','s09-p1'],focus='s09-sim2',note='Slide 8\'s graph again, at rest: the line meets the axis about 8 kPa above zero. Prediction: count the tube\'s air in every volume. Where will the line meet the axis now? Hands up for "higher", "the same", "closer to zero".'),
  dict(show='s09-p2',stage='s09-sim2:tube',note='The axis now reads 1/V with the tube counted. The points and the line move; the line meets the axis close to zero. The prediction\'s answer: closer to zero.')]))
# ---------- 10 Boyle's J-tube (wide; two history cards cover the picture; the J-tube over b12 beside a 520 px side column: the Linus
# card, then the timeline rows, so the tall, narrow J-tube's frames are not more than a third empty; the check alone as the prediction;
# pour; the closing card covers it)
TL = [('1662', 'Boyle prints his table, in his Defence against Linus'), ('', "He credits 'Mr. Townly's Theory': the idea of Richard Towneley"), ('1676', 'Edme Mariotte finds it on his own')]
tlr = '\n'.join(f'          <tr><td><span class="tv" data-b="s10-t{k+1}" data-label="timeline row {k+1}">{a}</span></td><td><span class="tv" data-b="s10-t{k+1}">{b}</span></td></tr>' for k, (a, b) in enumerate(TL))
S.append(slide('s10','t-concept wide',"Boyle's J-tube",'History','Reading §7.3.2',f'''{cover('s10-cv',card('s10-c1','Robert Boyle',"Robert Boyle studied 'the spring of the air'. That is how air pushes back when it is squeezed. In 1660 he published his air-pump experiments.",'Robert Boyle') + chr(10) + card('s10-c2','Franciscus Linus','Franciscus Linus disagreed. He said air could not push so hard.','Linus'),'card')}
    {sim('s10-sim','jtube',"A J-shaped glass tube drawn to scale, its short arm at the left sealed, its long arm at the right open, mercury in the bend; air is trapped in the short arm, 12 units long at 1 atmosphere; mercury is poured into the open arm, and the trapped air shrinks to 6 units at about 2 atmospheres.")}
{band('s10-row','b12',caps('s10',[("Boyle's answer: air trapped by mercury in the sealed arm of a J-tube.",'the J-tube','c40'),('One more atm of mercury: the air went from 12 units to 6.','more mercury','c40')]),'s10-sim',(0,1))}
{cover('s10-cq',check('s10','Boyle added mercury to the open arm. What happened to the trapped air?',['It let the air escape.',"It raised the air's pressure, and its volume shrank.",'It warmed the air, and its volume grew.'],True,'B. Twice the pressure gave about half the volume.','B',
  ['The short arm was sealed, so the same air was trapped throughout.','Right. Twice the pressure gave about half the volume.',"The mercury pressed on the air; Boyle's measurements were made near one temperature."]),'check','pcover pchk')}
    <div class="sidecol tcol t12" id="s10-side" data-label="side column">
      <div class="card" id="s10-s2" data-label="Linus, beside the J-tube"><p class="tag">Franciscus Linus</p><p>Franciscus Linus disagreed. He said air could not push so hard.</p></div>
      <div class="tlw" id="s10-tl" data-label="timeline"><table class="tbl tl" id="s10-tlt">
        <tbody>
{tlr}
        </tbody>
      </table></div>
    </div>
{cover('s10-cv2',card('s10-c3','Boyle–Mariotte','Many Spanish-language books call it the Boyle–Mariotte law.','Boyle–Mariotte'),'card')}''',
 'The reading\'s §7.3.2 J-tube: "Robert Boyle worked in England. He studied \'the spring of the air\'. That is how air pushes back when it is squeezed. In 1660 he published his air-pump experiments. The book was New Experiments Physico-Mechanicall. A scholar named Franciscus Linus disagreed. He said air could not push so hard." Linus also said that an invisible thread held up the mercury in a barometer (his "funiculus"). '
 '"Boyle answered with measurements. He trapped air in the short, sealed arm of a J-shaped tube. Mercury held it in. Then he poured more mercury into the long, open arm. The mercury pressed on the trapped air. He measured the air column at each step. Twice the pressure gave half the volume. He printed his table in 1662, in his Defence against Linus." '
 '"Boyle did not say the idea was his. He said his results agreed with \'Mr. Townly\'s Theory\'. Richard Towneley had suggested it to him. Today it is called Boyle\'s law, because Boyle\'s measurements tested it. Many Spanish-language books call it the Boyle–Mariotte law. Edme Mariotte found it on his own in 1676." The 1660 book\'s full title: New Experiments Physico-Mechanicall, Touching the Spring of the Air, and Its Effects. '
 'Safety: "Mercury is toxic. So this lesson only draws the J-tube. A syringe and a sensor do the same job safely." (the reading; the blueprint\'s 1(C): mercury appears only in drawings). The J-tube carries this line in its caption and no badge (plan call 16). The figure\'s numbers only: 12 units to 6, 1 atm to about 2 atm, about 760 mm more mercury (760 mm ÷ 25.4 mm an inch = 29.9 units; plan call 11). '
 'The check is u73-s5, asked as the prediction, its stem cut for the 35-word budget; the bank\'s full stem: "In Boyle\'s J-tube, what did adding mercury to the long, open arm do to the air trapped in the short, closed arm?" The bank\'s u73-r7 and the reading\'s ag4 (Predict now\'s history, slide 4) are said at the timeline.',
 [dict(show=['s10-cv','s10-c1'],stage='s10-sim:start',note='Robert Boyle worked in England. He studied "the spring of the air": how air pushes back when it is squeezed (the hook of slide 2). In 1660 he published his air-pump experiments, New Experiments Physico-Mechanicall.'),
  dict(hide='s10-c1',show='s10-c2',note='A scholar named Franciscus Linus disagreed. He said air could not push so hard; he said an invisible thread held up the mercury in a barometer. Ask: how could Boyle answer him?'),
  dict(hide='s10-cv',show=['s10-sim','s10-row','s10-p0','s10-side','s10-s2'],focus='s10-sim',note='Linus\'s claim stays beside the picture. Boyle answered with measurements: air trapped by mercury in the short, sealed arm of a J-shaped tube, 12 units long, one unit for each of Boyle\'s inches. Mercury is toxic, so this lesson only draws the J-tube; a syringe and a sensor do the same job safely.'),
  dict(hide=['s10-sim','s10-row','s10-side'],show=['s10-cq','s10-check'],note='The check is the prediction: Boyle poured more mercury into the long, open arm. What happened to the trapped air? Hands up for A, B or C.'),
  dict(show='s10-ans',hide='s10-q',cls={'s10-b':'right','s10-check':'done'},note='The question steps back for the answer line (the 35-word budget). ' + ans_note('B','it raised the pressure on the air, and the air\'s volume shrank. Twice the pressure gave about half the volume.',[('A','the air escaped','the short arm was sealed, so the same air was trapped throughout.'),('C','warmed, grew','the mercury pressed on the air; Boyle\'s measurements were made near one temperature.')])),
  dict(hide='s10-cq',show=['s10-sim','s10-row','s10-p1','s10-side'],stage='s10-sim:pour',focus='s10-sim',note='The answer\'s picture, beside Linus\'s claim: Boyle pours mercury into the open arm. The open arm ends about 760 mm of mercury higher, one more atm: the trapped air goes from 12 units to 6, at about 2 atm. Twice the pressure, half the volume.'),
  dict(hide=['s10-s2','s10-p1'],show=['s10-tl','s10-t1'],note='The timeline replaces Linus\'s card beside the J-tube. 1662: Boyle prints his table, in his Defence against Franciscus Linus, printed with the second edition of his book. The bank\'s u73-r7, said: not a letter to Torricelli in 1644, and not OpenStax, a modern textbook. Predict now\'s history (the reading\'s ag4): Boyle published in 1662.'),
  dict(show='s10-t2',note='He credits "Mr. Townly\'s Theory": the idea of Richard Towneley. Boyle did not say the idea was his. Today it is called Boyle\'s law because Boyle\'s measurements tested it.'),
  dict(show='s10-t3',note='1676: Edme Mariotte, in France, finds it on his own.'),
  dict(hide=['s10-sim','s10-row','s10-side'],show=['s10-cv2','s10-c3'],note='Many Spanish-language books call it the Boyle–Mariotte law: ley de Boyle-Mariotte.')]))
# ---------- 11 Boyle's law (wide; the rule card first; the syringe over b11s; the Watch covers it; ans; the check alone, one row)
W7 = ['Decide first: less room, so more than 101.3 kPa.', 'P₂ = P₁V₁ ÷ V₂', eqline('P₂ = 101.3 kPa × 60.0 mL ÷ 40.0 mL'), 'P₂ = 152 kPa']
S.append(slide('s11','t-concept wide',"Boyle's law",'Boyle\'s law','Reading §7.3.3',f'''{cover('s11-cv',rulecard('s11-rule',["Boyle's law: for a fixed amount of gas at one temperature,",'P₁V₁ = P₂V₂','Use one pressure unit and one volume unit. Then the units cancel.']),'rule')}
    {sim('s11-sim','boyle','A sealed syringe drawn from the side with a scale from 0 to 60 milliliters, its plunger at 60.0 milliliters, chips beside it: V one 60.0 milliliters, P one 101.3 kilopascals; the plunger is pushed slowly to 40.0 milliliters; then P two 152 kilopascals.')}
{band('s11-row','b11s',caps('s11',[('Watch: 60.0 mL of air at 101.3 kPa. The tip is sealed.','the syringe'),('Push it slowly to 40.0 mL. About how many times the pressure?','predict'),
  ('Now 40.0 mL. P₂ is not known yet.','40.0 mL'),('The volume fell 1.5 times, so the pressure rose 1.5 times.','the answer','c40')]),'s11-sim',(0,),True)}
{cover('s11-cv2',rulecard('s11-w',W7,tag='Watch',ids=[None,('s11-w1','the equation'),('s11-w2','the numbers'),('s11-w3','the result')]),'watch')}
{cover('s11-cq',check('s11','Air in a syringe at 100.0 kPa fills 50.0 mL. The tip is sealed and the plunger pushed to 20.0 mL. What is the new pressure?',['250 kPa','40.0 kPa','130 kPa'],False,'A. ' + eqline('100.0 kPa × 50.0 mL ÷ 20.0 mL = 250 kPa') + '.','A',
  ['Right. 100.0 kPa × 50.0 mL ÷ 20.0 mL = 250 kPa.','That turns the volume ratio upside down. Squeezing raises the pressure.',"Boyle's law multiplies by the volume ratio. It does not add the change in volume."]),'check','pcover pchk')}''',
 'The reading\'s §7.3.3: "Boyle\'s law says this. For a fixed amount of gas at one temperature, pressure is inversely proportional to volume. P × V stays the same. So the pressure and volume before a change, P₁ and V₁, give the same product as after it, P₂ and V₂. Boyle\'s law describes an ideal gas. Air follows it very closely at everyday pressures." '
 '"Any units work. Both pressures must use one unit. Both volumes must use one unit. Then the units cancel. Before you calculate, decide which way the answer goes. A smaller volume needs a larger pressure. A lower pressure lets the gas fill more space. A ratio upside down moves the wrong way." '
 'Honors, said only: for nitrogen at room temperature, P × V changes by less than 0.1% between 100 and 200 kPa; real gases follow the law less well at very high pressures or close to condensing (7.1\'s real gases). '
 'The Watch is the reading\'s we7: "The volume went down, so the pressure went up, by the factor 60.0/40.0 = 1.5." The bank\'s u73-r8 (we7\'s numbers) is said at the Watch: its wrong answer 67.5 kPa turns the ratio upside down. The check is u73-s6 (the reading\'s we8 numbers). u73-r9 (units cancel) waits for slide 16. '
 'The syringe is sealed and pushed slowly: a drawing with calculated readings, so it carries the badge "Simulation only." Never heat a sealed container: a warmed gas pushes harder (Lesson 7.4).',
 [dict(show=['s11-cv','s11-rule'],stage='s11-sim:v60',note='Students copy the rule card. Read it aloud: Boyle\'s law, for a fixed amount of gas at one temperature, P one V one equals P two V two. Use one pressure unit and one volume unit; then the units cancel.'),
  dict(hide='s11-cv',show=['s11-sim','s11-row','s11-p0'],focus='s11-sim',note='Watch: a syringe holds 60.0 mL of air at 101.3 kPa. The tip is sealed, so the amount of air is fixed. V one and P one are on the chips. The badge "Simulation only." is the standing word: a drawn diagram with calculated readings, and no safety line in the reading for it. Never heat a sealed container.'),
  dict(show='s11-p1',note='Prediction: push it slowly to 40.0 mL. About how many times the pressure? Students write a factor. Collect three answers.'),
  dict(show='s11-p2',stage='s11-sim:v40',note='The plunger moves slowly to 40.0 mL, so the air stays at one temperature. P two is not known yet.'),
  dict(hide=['s11-sim','s11-row'],show=['s11-cv2','s11-w'],note='Watch (the reading\'s we7). Decide first: less room, so the pressure must be more than 101.3 kPa. Listen for 67.5 kPa, the bank\'s u73-r8 slip: the volume ratio upside down.'),
  dict(show='s11-w1',note='Rearrange: P two equals P one V one divided by V two.'),
  dict(show='s11-w2',note='Put in the numbers with their units: 101.3 kPa × 60.0 mL ÷ 40.0 mL. The mL cancel.'),
  dict(show='s11-w3',note='P two = 152 kPa. More than 101.3 kPa, as decided. The volume went down by the factor 60.0 ÷ 40.0 = 1.5, so the pressure went up by 1.5.'),
  dict(hide='s11-cv2',show=['s11-sim','s11-row','s11-p3'],stage='s11-sim:ans',focus='s11-sim',note='The chip now reads P two = 152 kPa. The volume fell 1.5 times, so the pressure rose 1.5 times.'),
  dict(hide=['s11-sim','s11-row'],show=['s11-cq','s11-check'],note='Hands up for A, B or C. Ask first: should the answer be more or less than 100 kPa? The assess section: a correct number does not prove a correct setup; ask for the rearranged equation in the notebook.'),
  dict(show='s11-ans',cls={'s11-a':'right','s11-check':'done'},note=ans_note('A','250 kPa. 100.0 kPa × 50.0 mL ÷ 20.0 mL = 250 kPa: the volume fell to 1/2.5 of its start, so the pressure rose 2.5 times.',[('B','40.0 kPa','that turns the volume ratio upside down; squeezing raises the pressure.'),('C','130 kPa','Boyle\'s law multiplies by the volume ratio; it does not add the change in volume.')]))]))
# ---------- 12 absolute pressure in Boyle's law (wide; the pump over b21s; the check alone; the rule card and the Watch cover it; bars)
W10 = [eqline('P₁ = 0 psi + 14.7 psi = 14.7 psi'), eqline('P₂ = 14.7 psi × 0.60 L ÷ 0.15 L = 58.8 psi'), eqline('Gauge: 58.8 psi − 14.7 psi = 44 psi')]
S.append(slide('s12','t-concept wide',"Absolute pressure in Boyle's law","Boyle's law",'Reading §7.3.3',f'''    {sim('s12-sim','pump','A hand pump drawn from the side, its outlet sealed, with a dial gauge reading 0 pounds per square inch and the air outside at 14.7; the handle is pushed slowly until the air fills a quarter of the barrel, and the needle rises to 44; then a stacked bar: air 14.7 plus gauge 44, 58.8 pounds per square inch absolute.')}
{band('s12-row','b21s',caps('s12',[('A pump holds 0.60 L of air. Its gauge reads 0 psi.','the pump'),('The air outside is at 14.7 psi.','the air outside'),
  ('Squeeze the air slowly to 0.15 L. A student says four times 0 is 0. Will the gauge read 0?','predict'),('The gauge reads 44 psi, not 0.','the gauge'),
  ('A quarter of the volume, four times the absolute pressure.','the bar')]),'s12-sim',(0,),True)}
{cover('s12-cq',check('s12',"Why must the pressures in Boyle's law be absolute?",['Absolute pressures are always in kPa.','Gauges are not accurate enough.','The law describes the push of all the particles, measured from zero.'],True,'C. A gauge reading of 0 would give zero at every volume.','C',
  ['An absolute pressure can be in any unit. It must be measured from zero.',"Gauges can be very accurate. They measure from the air's pressure, not from zero.",'Right. A gauge reading of 0 would give zero at every volume.']),'check','pcover pchk')}
{cover('s12-cv',rulecard('s12-rule',["Boyle's law needs the whole pressure, measured from zero: the absolute pressure.","Add the air's pressure to a gauge reading first.",'For a gauge answer, subtract it at the end.']),'rule')}
{cover('s12-cv2',rulecard('s12-w',W10,tag='Watch',ids=[None,('s12-w1','P₂'),('s12-w2','the gauge')]),'watch')}''',
 'The reading\'s §7.3.3: "Boyle\'s law describes the push of all the particles. So its pressures must be absolute, from zero. A gauge reading put straight into the law goes wrong. A pump\'s gauge can read 0 while it holds air at the outside pressure. But 0 × V₁ gives zero at every volume. Add the air pressure to each gauge reading first. If the question asks for a gauge reading, subtract it at the end." '
 '"Boyle\'s law also needs a fixed amount of gas at one temperature. A tire being filled gains air. So Boyle\'s law alone cannot describe it. A pump pushed fast warms its air. So the example below is pushed slowly. Lesson 7.4 adds temperature. Lesson 7.5 adds the amount of gas." '
 'The Watch is the reading\'s we10: "A quarter of the volume gives four times the absolute pressure. The gauge reads three atmospheres\' worth, not four." The chips print the reading\'s 44 psi, which is 44.1 rounded, as we10 prints it, so 14.7 + 44 reads 58.7 against the 58.8 total. '
 '7.2\'s gauge pressure (the pressure above the air\'s) and absolute pressure (measured from zero) are said. The check is u73-s7, asked before the rule card that would answer it (plan call 12). The bank\'s u73-r10 (we10\'s numbers) is said at the Watch: its wrong 0 psi (the gauge reading put straight into the law) and 59 psi (the absolute pressure, not the gauge reading). ' + mis(4),
 [dict(show=['s12-sim','s12-row','s12-p0','s12-p1'],stage='s12-sim:start',focus='s12-sim',note='A pump holds 0.60 L of air, its outlet sealed. Its gauge reads 0 psi, read "pounds per square inch". The air outside is at 14.7 psi. The badge "Simulation only." is the standing word: a drawn diagram with calculated readings, and no safety line in the reading for it.'),
  dict(show='s12-p2',note='Prediction: squeeze the air slowly to 0.15 L, a quarter. A student says four times 0 is 0. Will the gauge read 0? Hands up for yes, then no. Listen for "0 times anything is 0" (misconception 4).'),
  dict(show='s12-p3',stage='s12-sim:push',note='The handle is pushed slowly to 0.15 L. The needle rises: the gauge reads 44 psi, not 0. The prediction\'s answer.'),
  dict(hide=['s12-sim','s12-row'],show=['s12-cq','s12-check'],note='Hands up for A, B or C. The check stands alone, before the rule card.'),
  dict(show='s12-ans',hide='s12-q',cls={'s12-c':'right','s12-check':'done'},note='The question steps back for the answer line. ' + ans_note('C','the law describes the push of all the particles, measured from zero. A gauge reading of 0 would give zero pressure at every volume.',[('A','always in kPa','an absolute pressure can be in any unit; what matters is that it is measured from zero.'),('B','not accurate','gauges can be very accurate; they measure from the air\'s pressure, not from zero.')])),
  dict(hide='s12-cq',show=['s12-cv','s12-rule'],note='Plain words first, then the term. Students copy the rule card: Boyle\'s law needs the whole pressure, measured from zero, the absolute pressure. Add the air\'s pressure to a gauge reading first; for a gauge answer, subtract it at the end.'),
  dict(hide='s12-cv',show=['s12-cv2','s12-w'],note='Watch (the reading\'s we10). P one: 0 psi on the gauge plus 14.7 psi of air = 14.7 psi absolute.'),
  dict(show='s12-w1',note='P two = 14.7 psi × 0.60 L ÷ 0.15 L = 58.8 psi absolute. Listen for 59 psi as the answer (the bank\'s u73-r10 slip: that is the absolute pressure).'),
  dict(show='s12-w2',note='Gauge: 58.8 psi − 14.7 psi = 44 psi, 44.1 rounded, as the reading prints it. The gauge reads three atmospheres\' worth, not four.'),
  dict(hide='s12-cv2',show=['s12-sim','s12-row','s12-p4'],stage='s12-sim:bars',focus='s12-sim',note='The stacked bar: the air\'s 14.7 psi plus the gauge\'s 44 psi make 58.8 psi absolute. A quarter of the volume, four times the absolute pressure. Boyle\'s law also needs a fixed amount and one temperature: a tire being filled gains air, and a pump pushed fast warms its air.')]))
# ---------- 13 the chip bag (wide; the bag over b22s; the card, the prediction and the Finish-it cover it; free; taut; the check alone; held)
W11 = ['Ask first: does thinner air outside give the gas more room or less?', eqline('V₂ = 101.1 kPa × 1.50 L ÷ 78.94 kPa'), 'V₂ = 1.92 L']
S.append(slide('s13','t-concept wide','The chip bag',"Boyle's law",'Reading §7.3.3',f'''    {sim('s13-sim','bag','The bag of chips drawn from the front, slack in Houston, with arrows of the outside and inside pushes, both 101.1 kilopascals; at the observatory the outside is 78.94 kilopascals; a dashed outline grows to 1.92 liters, what the gas would fill if it could stretch; then the real bag grows only to 1.65 liters, taut, its inside push 91.9 kilopascals.')}
{band('s13-row','b22s',caps('s13',[("In Houston the bag is slack. Its gas is at the air's pressure.",'Houston'),("If it could stretch: 1.92 L, at the outside air's pressure.",'if it could stretch'),
  ('A bag is not a balloon. Will the real bag reach 1.92 L?','predict'),('No. Its film goes taut at 1.65 L.','the real bag'),
  (eqline('101.1 kPa × 1.50 L ÷ 1.65 L = 91.9 kPa'),'the inside'),('The taut film holds back the difference. The bag feels as tight as a drum.','the film','c40')]),'s13-sim',(0,1),True)}
{cover('s13-cv',card('s13-c1','The observatory','At the observatory, the air outside is at only 78.94 kPa.','the air outside') + chr(10) + '      ' + bigcard('s13-pr','If the film could stretch freely, how much room would the gas fill?','predict'),'card')}
{cover('s13-cv2',rulecard('s13-w',W11,tag='Finish it',ids=[None,('s13-w1','the numbers'),('s13-w2','the result')]),'finish it')}
{cover('s13-cq',check('s13','The bag is taut at 1.65 L, not the free 1.92 L. What is true?',['The gas has leaked out.','The taut film holds the gas above the outside pressure.',"Boyle's law is wrong for chip bags."],True,'B. At 1.65 L the gas is at about 91.9 kPa.','B',
  ['The bag is sealed. Its gas is held at a higher pressure, not lost.','Right. At 1.65 L the gas is at about 91.9 kPa.',"Boyle's law is right either way. Here the film fixes V₂ at 1.65 L."]),'check','pcover pchk')}''',
 'The reading\'s §7.3.3 chip bag: "A chip bag is sealed with some gas inside. The gas cushions the chips. In Houston the bag is slack. So the gas is at the air\'s pressure, 101.1 kPa. The McDonald Observatory is 2,057 m (6,750 ft) up. There the air pressure is only 78.94 kPa. The gas pushes the film out. It stops when the pressures match, or when the film stops it." '
 '"Boyle\'s law gives the volume the gas would fill if it could expand freely. Gas that filled 1.50 L in Houston would fill 1.92 L. The car kept the bag near one temperature. So temperature is left out. But a bag is not a balloon. Once the film is taut, it hardly stretches. So the gas stops short of 1.92 L. It stays above the outside pressure. The tight film holds back the difference. That is why the bag feels like a drum." '
 'The Finish it is the reading\'s we11 (1.50 L × 1.281 = 1.92 L: the pressure fell by a factor of 1.281, so the free volume grows by the same factor); the answer picture\'s line is we12 (91.9 kPa, about 13 kPa above the 78.94 kPa outside). The air pressures are from the U.S. Standard Atmosphere, 1976 (the caption). No solid bag is drawn above 1.65 L: the free 1.92 L is a dashed outline only (plan call 20). '
 'The check is u73-s8, its stem cut for the 35-word budget; the bank\'s full stem: "At the observatory, Boyle\'s law gives 1.92 L for the bag\'s gas, but the bag is taut at 1.65 L. What is true?" The bank\'s u73-r11 (its wrong 1.17 L turns the pressure ratio upside down) and u73-r12 are said. Never heat a sealed container. ' + BADGEWHY + ' ' + mis(5),
 [dict(show=['s13-sim','s13-row','s13-p0'],stage='s13-sim:hou',focus='s13-sim',note='In Houston the bag is slack, so its gas is at the air\'s pressure: 101.1 kPa outside and inside, equal arrows. It holds 1.50 L. The badge "Simulation only." is the standing word: a drawn diagram with calculated readings, and no safety line in the reading for it. Never heat a sealed container.'),
  dict(hide=['s13-sim','s13-row'],show=['s13-cv','s13-c1'],note='At the observatory, 2,057 m (6,750 ft) up, the air outside is at only 78.94 kPa. The car kept the bag near one temperature, so temperature is left out.'),
  dict(show='s13-pr',note='Prediction: if the film could stretch freely, how much room would the gas fill? Students write a volume. Collect three; compare with slide 3\'s guesses.'),
  dict(hide='s13-cv',show=['s13-cv2','s13-w'],note='Finish it (the reading\'s we11). Ask first: does thinner air outside give the gas more room or less? More room.'),
  dict(show='s13-w1',note='V two = 101.1 kPa × 1.50 L ÷ 78.94 kPa. The kPa cancel. Listen for 1.17 L (the bank\'s u73-r11 slip: the pressure ratio upside down).'),
  dict(show='s13-w2',note='V two = 1.92 L: the pressure fell by a factor of 1.281, so the free volume grows by the same factor, about 28% more.'),
  dict(hide='s13-cv2',show=['s13-sim','s13-row','s13-p1'],stage='s13-sim:free',focus='s13-sim',note='The dashed outline: what the gas would fill if it could stretch, 1.92 L, at the outside air\'s pressure. It is not the real bag. Listen for "the bag always grows to what Boyle\'s law says" (misconception 5).'),
  dict(show='s13-p2',note='Prediction: a bag is not a balloon. Will the real bag reach 1.92 L? Hands up for yes, then no.'),
  dict(show='s13-p3',stage='s13-sim:taut',note='No. Its film goes taut at 1.65 L and hardly stretches after that. The prediction\'s answer. Slide 3\'s guesses: 1.50 L in Houston, 1.65 L at the top.'),
  dict(hide=['s13-sim','s13-row'],show=['s13-cq','s13-check'],note='Hands up for A, B or C. The check stands alone; the inside pressure is not shown until the answer.'),
  dict(show='s13-ans',hide='s13-q',cls={'s13-b':'right','s13-check':'done'},note='The question steps back for the answer line. ' + ans_note('B','the gas is above the outside pressure, because the taut film holds it in. At 1.65 L the gas is at about 91.9 kPa, while the air outside is at 78.94 kPa.',[('A','leaked','the bag is sealed; its gas is held at a higher pressure, not lost.'),('C','Boyle\'s law is wrong','Boyle\'s law is right for the gas either way: with the outside pressure as P₂ it gives 1.92 L; here the film fixes V₂ at 1.65 L, and the law gives 91.9 kPa.')]) + ' The bank\'s u73-r12, said: about 92 kPa, above the 78.94 kPa outside; not 78.94 kPa, and not 1.92 L.'),
  dict(hide='s13-cq',show=['s13-sim','s13-row','s13-p4','s13-p5'],stage='s13-sim:held',focus='s13-sim',note='The answer\'s picture (the reading\'s we12): 101.1 kPa × 1.50 L ÷ 1.65 L = 91.9 kPa inside, about 13 kPa above the 78.94 kPa outside. The inside arrows are longer. The taut film holds back the difference: the bag feels as tight as a drum. Less room than it would fill, so more hits on the film.')]))
# ---------- 14 one picture: less room, more hits (t-summary tfill: the piston left with its caption and a gas label, the review table right)
RV = [('Particles', 'less room: the same particles hit each part of the wall more often'),
      ("Boyle's law", 'P₁V₁ = P₂V₂ for a fixed amount of gas at one temperature; absolute pressures'),
      ('Graphs', 'P against V: a curve; P against 1/V: close to a straight line'),
      ('Errors', "random: the scatter; systematic: the tube's 0.8 mL of air"),
      ('The bag', 'free: 1.92 L at 78.94 kPa; taut at 1.65 L: 91.9 kPa inside')]
rvr = '\n'.join(f'          <tr><td><span class="rv" id="s14-r{k+1}" data-label="row {k+1}"><span class="ro rh">{a}</span><span class="rx">{b}</span></span></td></tr>' for k, (a, b) in enumerate(RV))
GASL = f'<span class="gasl lbl"><svg class="gsw" viewBox="0 0 42 46" aria-hidden="true">{DISC(21, 23, 17)}</svg>nitrogen</span>'
S.append(slide('s14','t-summary tfill','One picture: less room, more hits','Summary','Reading §7.3 Review',f'''    <div class="s13l"><div class="pcol" id="s14-pc">{sim('s14-sim','piston','The summary box: 10 nitrogen molecules moving in a cylinder at 300 kelvins, the piston held at half the length; a short arc marks each hit on a wall and on the piston.')}<div class="capgas" id="s14-cap" data-zoom="caption" data-label="model caption"><span class="simcap lbl" data-cap="s14-sim" data-k="0"></span>{GASL}</div></div>
    </div>
    <div class="s13r">
      <table class="tbl rvt" id="s14-tbl" data-label="the review table">
        <tbody>
{rvr}
        </tbody>
      </table>
      <div class="card" id="s14-th" data-label="the thread"><p>Less room, <span class="nw">more hits.</span></p></div>
    </div>''',
 'One picture closes period 1: the box at half the volume, its molecules hitting each part of the wall more often, and the reading\'s review table, one row per press (the reading\'s five rows, as the plan cuts them: "a smaller volume" becomes "less room", "the readings\' scatter" "the scatter", "free to expand" "free"). '
 'On this 900 px column the box\'s legend row does not fit (it needs 584 px of 527), so the gas is named in a short label after the caption, "nitrogen" with its disc (the coordinator\'s answer). '
 'The reading\'s objective summaries, said: 7.3.1 "At one temperature the particles move just as fast; in a smaller volume they are more crowded, so more of them hit each part of the wall each second, and the pressure rises." 7.3.2 "Syringe data give P × V nearly constant and P against 1/V close to a line. Boyle published his J-tube measurements in 1662, crediting the idea to Richard Towneley." '
 '7.3.3 "With the outside air\'s pressure as P₂, P₁V₁ = P₂V₂ gives the volume of a gas that is free to expand. A taut bag fixes V₂ instead, and holds its gas above the outside pressure." Period 1 ends here; the next period opens with the warm-up.',
 [dict(show='s14-tbl',stage='s14-sim:sum/still',focus='s14-sim',note='The box at rest at half the volume, and the review table\'s five rows to fill.'),
  dict(show='s14-r1',stage='s14-sim:sum',note='The box moves. Row 1, particles: less room, so the same particles hit each part of the wall more often (slide 6). Ask: what do the particles do?'),
  dict(show='s14-r2',note='Row 2, Boyle\'s law: P one V one equals P two V two, for a fixed amount of gas at one temperature, with absolute pressures (slides 11 and 12).'),
  dict(show='s14-r3',note='Row 3, graphs: P against V is a curve; P against 1/V is close to a straight line (slide 8).'),
  dict(show='s14-r4',note='Row 4, errors: random, the scatter; systematic, the tube\'s 0.8 mL of air (slide 9).'),
  dict(show='s14-r5',note='Row 5, the bag: free, 1.92 L at 78.94 kPa; taut at 1.65 L, 91.9 kPa inside (slide 13).'),
  dict(hide='s14-tbl',show='s14-th',note='The thread line, said together: less room, more hits. The review table was read row by row; the closing frame keeps the picture and the thread. End of period 1; collect three notebooks.')],bodycls='s13g'))
# ---------- 15 warm-up (period 2 starts; the questions first, then the timer with the frames and the bank, then one answer per press)
S.append(slide('s15','t-turn two','Warm-up','Warm-up','Reading §7.3.1 to §7.3.3',f'''    <div class="qrow" id="s15-q" data-label="answer in your notebook, 90 s">
      <div class="card"><p>Answer in your notebook.</p><ol class="frames"><li>A third of the volume: about {GAP} times the pressure.</li><li>P against {GAP} is close to a straight line.</li><li>In Boyle's law, P₁ is {GAP} psi, not 0.</li></ol>{bank(["3","1/V","14.7","V","one-third"])}</div>
      <div class="timer"></div>
    </div>
    <table class="tbl fill wu" id="s15-tbl">
      <thead><tr><th>Question</th><th>Answer</th></tr></thead>
      <tbody>
        <tr><td>The piston goes from 100% to 33% of full at 300 K. What happens to the pressure?</td><td class="slot"><span data-b="s15-a1" data-label="answer 1">It becomes about 3 times as large: three times the hits on each area.</span></td></tr>
        <tr><td>Why do scientists graph P against 1/V?</td><td class="slot"><span data-b="s15-a2" data-label="answer 2">Its points fall close to a straight line, which is easy to test.</span></td></tr>
        <tr><td>A pump's gauge reads 0 psi. The air is at 14.7 psi. What is P₁ in Boyle's law?</td><td class="slot"><span data-b="s15-a3" data-label="answer 3">14.7 psi: Boyle's law uses absolute pressure.</span></td></tr>
      </tbody>
    </table>''',
 'Period 2 starts here. The three questions retrieve period 1: the piston and the hits (slide 6; question 1 is the bank\'s u73-s1, said, not graded: plan call 5), the graphs (slide 8), and absolute pressure (slide 12). The frames and the bank are the RULES 7 support for the written answers.',
 [dict(note='Students read the three questions while you take attendance.'),
  dict(show='s15-q',timer=90,note='Ninety seconds. Students answer in the notebook with the three frames; the word bank stays up.'),
  dict(show='s15-a1',note='It becomes about 3 times as large: one-third of the volume gives about three times as many wall hits on each area each second (the bank\'s u73-s1). Its wrong answers: about one-third as large (a smaller volume gives a higher pressure), and the same (only the temperature stays the same).'),
  dict(show='s15-a2',note='Its points fall close to a straight line, which is easy to test: if the line is straight, P × V stays the same (slide 8).'),
  dict(show='s15-a3',cue="slide 16: The syringe and Boyle's law",note='14.7 psi: Boyle\'s law uses absolute pressure, the whole pressure measured from zero (slide 12).')]))
# ---------- 16 the syringe and Boyle's law: I do, we do, you do (t-example w58: the lab left, an accumulating column right; 7.1's slide 19)
STEPS4 = ['Write what is given, with units.', 'Make both pressures absolute, in one unit.', 'Decide: should the answer be larger or smaller?', 'Use P₁V₁ = P₂V₂. Check that the answer moves that way.']
YD = [('1. A syringe holds 30.0 mL of air at 98.0 kPa. What volume gives 147 kPa?', f'V₂ = {GAP} × {GAP} ÷ {GAP}', eqline('98.0 kPa × 30.0 mL ÷ 147 kPa = 20.0 mL')),
      ('2. At the 10.0 mL mark, what percent of the gas is in the tube?', f'Share = {GAP} ÷ {GAP} × 100', eqline('0.8 mL ÷ 10.8 mL × 100 = 7.4%')),
      ("3. Why may Boyle's law use milliliters instead of liters?", f'The same {GAP} is on both sides, so it {GAP}.', 'The same unit is on both sides, so it cancels.')]
ydr = '\n'.join(f'        <tr><td><span class="yq">{q}</span><span class="yfa"><span class="yf" id="s16-f{k+1}">{f}</span><span class="slot ya" data-b="s16-a{k+1}" data-label="answer {k+1}">{a}</span></span></td></tr>' for k, (q, f, a) in enumerate(YD))
S.append(slide('s16','t-example w58',"The syringe and Boyle's law: I do, we do, you do",'Practice','Reading §7.3.2, §7.3.3',f'''    <div class="leftcol"><div class="stack">
      {sim('s16-sim','lab','The syringe joined to the pressure sensor: on the I do its plunger at the 15.0 milliliter mark and the window showing a question mark; on the we do at the 14.0 milliliter mark, the window reading 142.8 kilopascals and the tube outlined.')}
    </div>{mcaps('s16-sim', [0], 's16-lc')}{badge('s16-bd')}</div>
    <div class="col acc" id="s16-col">
      <div class="card stepscard" id="s16-steps" data-label="steps"><p class="tag">Steps</p><ol class="steps">
''' + '\n'.join(f'        <li><span class="k">{k+1}.</span><span>{b}</span></li>' for k, b in enumerate(STEPS4)) + f'''</ol></div>
      <div class="card ido" id="s16-i" data-label="I do"><p class="tag">I do: 15.0 mL</p><ol class="isteps">
        <li id="s16-i1" data-label="I do: question">Use P × V from the 20.0 mL reading. Predict the reading at 15.0 mL.</li>
        <li id="s16-i2">{eqline('P × V = 101.3 kPa × 20.0 mL = 2,026 kPa·mL')}</li>
        <li id="s16-i3" data-label="I do: answer">{eqline('P = 2,026 kPa·mL ÷ 15.0 mL = 135.1 kPa')}</li>
        <li id="s16-i4">It lies between the readings at 16.0 and 14.0 mL, as it should.</li></ol></div>
      <div class="card ido" id="s16-w" data-label="we do"><p class="tag">We do: 14.0 mL</p><ol class="isteps">
        <li id="s16-w1" data-label="we do: question">The sensor reads 142.8 kPa at the 14.0 mL mark. Find P × V with the tube.</li>
        <li id="s16-w2" data-label="ask first">Ask first: the tube adds 0.8 mL of gas.</li>
        <li id="s16-w3" data-label="we do: working">{eqline('142.8 kPa × (14.0 mL + 0.8 mL) = 142.8 kPa × 14.8 mL')}</li>
        <li id="s16-w4" data-label="we do: answer">= 2,113 kPa·mL, within the scatter of 2,107 and 2,109.</li></ol></div>
      <div class="ydw" id="s16-yd" data-label="you do">
        <div class="qrow" id="s16-yq"><div class="card" data-zoom="none"><p>Show each step with its units.</p></div><div class="timer"></div></div>
        <table class="tbl compact yd ydstack" id="s16-ydt" data-label="you do table"><tbody>
{ydr}
        </tbody></table>
      </div>
    </div>''',
 'The steps card is the deck\'s own order of work, in the reading\'s words (Given, Equation, Setup, Check, with "decide which way the answer goes" and absolute pressures from slides 11 and 12); it steps back when the I-do question appears. '
 'I do: the reading\'s we3, "Using P × V from the 20.0 mL reading, predict the sensor reading at 15.0 mL." 2,026 kPa·mL ÷ 15.0 mL = 135.1 kPa. "It lies between the readings at 16.0 mL and 14.0 mL, as it should." The lab shows the plunger at 15.0 mL and a "?" in the window: a predicted value, not a reading. '
 'We do: the reading\'s we5, "The sensor reads 142.8 kPa at the 14.0 mL mark. Find P × V with the tube\'s 0.8 mL counted." 142.8 kPa × 14.8 mL = 2,113 kPa·mL, within the scatter of 2,107 and 2,109. "The tube adds to the gas; it is not taken away." '
 'You do: row 1 is the reading\'s we9 ("The pressure rose 1.5 times, so the volume fell to two-thirds."); row 2 its we6 ("about twice the 3.8% at the 20.0 mL mark. A short, narrow tube keeps this error small."); row 3 the bank\'s u73-r9, asked only here (its wrong options: "Boyle\'s law only works in milliliters", and "Milliliters and liters are the same size": a liter is 1,000 mL; they may be mixed only after one is converted). '
 'The frames on each row are the scaffold; row 3\'s frame is the deck\'s own. The lab carries the badge "Simulation only." While circulating, read the units, not only the numbers.',
 [dict(show='s16-steps',stage='s16-sim:v15',focus='s16-steps',note='The steps of every task today: write what is given, with units; make both pressures absolute, in one unit; decide whether the answer should be larger or smaller; use P one V one equals P two V two and check that the answer moves that way.'),
  dict(hide='s16-steps',show=['s16-i','s16-i1'],stage='s16-sim:v15',focus='s16-sim',note='I do (the reading\'s we3): use P × V from the 20.0 mL reading to predict the reading at 15.0 mL. The plunger is at 15.0 mL; the window shows a question mark, a prediction, not a reading. Think aloud: less room than 20.0 mL, so more than 101.3 kPa. The lab carries the badge "Simulation only.", as on slide 7.'),
  dict(show=['s16-i2','s16-i3','s16-i4'],stage='s16-sim:v15',note='P × V = 101.3 kPa × 20.0 mL = 2,026 kPa·mL. P = 2,026 kPa·mL ÷ 15.0 mL = 135.1 kPa. It lies between the readings at 16.0 and 14.0 mL (125.2 and 142.8 kPa), as it should.'),
  dict(hide=['s16-i1','s16-i2','s16-i4'],show=['s16-w','s16-w1'],stage='s16-sim:v14t',note='We do (the reading\'s we5): the sensor reads 142.8 kPa at the 14.0 mL mark. Find P × V with the tube counted. Students say each step before the press. The I-do card shrinks to its result.'),
  dict(show='s16-w2',note='Ask first: the tube adds 0.8 mL to the gas. It adds; it is not taken away.'),
  dict(show='s16-w3',note='142.8 kPa × (14.0 mL + 0.8 mL) = 142.8 kPa × 14.8 mL.'),
  dict(show='s16-w4',note='= 2,113 kPa·mL, within the scatter of 2,107 and 2,109 (slide 9).'),
  dict(hide=['s16-i','s16-w'],show=['s16-yd','s16-yq','s16-ydt','s16-f1','s16-f2','s16-f3'],timer=240,label='you do, 4 min',note='You do: three tasks in the notebook, one per row, each with its frame. Read the three rows aloud, then four minutes of silent work. Circulate and read the units. Hints: row 1, decide first (more pressure, so less volume); row 2, the gas is the mark plus the tube.'),
  dict(show='s16-a1',hide='s16-f1',note='98.0 kPa × 30.0 mL ÷ 147 kPa = 20.0 mL. The pressure rose 1.5 times, so the volume fell to two-thirds.'),
  dict(show='s16-a2',hide='s16-f2',note='0.8 mL ÷ 10.8 mL × 100 = 7.4%, about twice the 3.8% at the 20.0 mL mark. A short, narrow tube keeps this error small.'),
  dict(show='s16-a3',hide='s16-f3',note='The same unit is on both sides of the equation, so any volume unit cancels (the bank\'s u73-r9). Its wrong options: Boyle\'s law only works in milliliters; milliliters and liters are the same size (a liter is 1,000 mL).')]))
# ---------- 17 checkpoint routine
steps = [('Think · 30 s','alone, no talking'),('Talk · 60 s','tell your partner, then listen'),('Write · 90 s','use the sentence frames'),
         ('Self-check','tick each criterion. Did you say what particles do: less room, more hits?'),('Compare','read the sample, fix one line')]
sr = '\n'.join(f'        <li id="s17-s{k+1}"><b class="lbl">{a}</b><span>{b}</span></li>' for k,(a,b) in enumerate(steps))
S.append(slide('s17','t-routine','Checkpoint routine','Checkpoint','Objectives 7.3.1 to 7.3.3',f'''    <div class="card prompt"><p>Each checkpoint: five steps.</p></div>
    {rail('s17')}
    <ol class="steprows">
{sr}
    </ol>''',
 'Routine for slides 18 to 20: think 30 s, talk 60 s, write 90 s, self-check, compare, as 7.1. The self-check adds the thread: "Did you say what the particles do: less room, more hits?"',
 [dict(note='Explain that the routine repeats for each question.')]+
 [dict(cls=dict([(f's17-r{j+1}','done') for j in range(k)]+[(f's17-s{j+1}','') for j in range(k)]+[(f's17-r{k+1}','now'),(f's17-s{k+1}','now')]),label=['think','talk','write','self-check','compare'][k],note=n) for k,n in enumerate(['Think: silent, no pencils.','Talk: partner A first, then partner B.','Write: the sentence frames and word bank stay on screen.','Self-check: tick each criterion you met. Did you say what the particles do: less room, more hits?','Compare: read the sample answer and fix one line.'])]))
# ---------- 18 to 20 checkpoints (misconceptions 1, 3 and 4 written out; plan call 15)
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
          dict(show=f'{p}-check',cls={f'{p}-r3':'done',f'{p}-r4':'now'},note='Students tick each criterion they met and fix one line. Did they say what the particles do: less room, more hits?'),
          dict(show=f'{p}-sample',hide=f'{p}-pr',cls={f'{p}-r4':'done',f'{p}-r5':'now'},note='The question steps back for the sample (the 35-word budget). ' + notes[1])]
    return slide(sid,'t-routine',title,'Checkpoint',ref,body,'Routine: think 30 s, talk 60 s, write 90 s, self-check, compare. The question stays on screen until the sample.',fr)
S.append(checkpoint('s18','Checkpoint 1','Objective 7.3.1',
  'A student says squeezing a gas makes its particles hit the walls harder. Explain the error.',
  'Read the question. At one temperature, how fast do the particles move?',
  [f'At one temperature the particles move {GAP} fast.',f'In half the space they are twice as {GAP}.',f'So each part of the wall is hit {GAP} as often.'],
  ['just as','crowded','twice','harder','faster'],
  ['the same speeds: hits just as hard?','twice as crowded?','twice the hits on each part of the wall?'],
  'At one temperature the particles move just as fast. In half the space they are twice as crowded. So each part of the wall is hit twice as often.',
  ['Read the prompt aloud. Ask: what do the particles do when the space is halved?','Compare with the sample. The criteria: the same temperature means the same speeds, so each hit is just as hard; half the space makes the particles twice as crowded; twice as many hits on each part of the wall, so about twice the pressure (slide 6).'],
  '"the particles speed up", "they get squished" (' + mis(1) + ')'))
S.append(checkpoint('s19','Checkpoint 2','Objective 7.3.2',
  'A student says more readings will remove the drift in P × V. Explain the error.',
  'Read the question. Does the drift scatter, or go one way?',
  [f'Averaging reduces {GAP} error, the scatter.',f'The drift goes one way, so it is {GAP} error.',f"It goes away when the tube's {GAP} is counted."],
  ['random','systematic','0.8 mL','more readings','temperature'],
  ['averaging reduces random error only?','a drift one way is systematic?',"counting the tube's 0.8 mL removes it?"],
  "Averaging reduces random error, the scatter. The drift goes one way, so it is systematic error. It goes away when the tube's 0.8 mL is counted.",
  ['Read the prompt aloud. Ask: on slide 9, what removed the drift?','Compare with the sample. The criteria: averaging reduces random error only; a drift in one direction is systematic; counting the tube\'s 0.8 mL in every volume removes it (slide 9).'],
  '"the sensor is broken", "Boyle\'s law is wrong for air" (' + mis(3) + ' The bank\'s u73-r5 wrong options.)'))
S.append(checkpoint('s20','Checkpoint 3','Objective 7.3.3',
  "A pump's gauge reads 0 psi. A student puts P₁ = 0 into Boyle's law. Explain the error.",
  'Read the question. What does a gauge reading of 0 mean?',
  [f'A gauge reads only the pressure above the {GAP}.',f'At 0 psi on the gauge, the air inside is at {GAP} psi.',f"Boyle's law needs {GAP} pressures, measured from zero."],
  ["air's",'14.7','absolute','gauge','zero'],
  ["a gauge reads the pressure above the air's?",'the air inside at 14.7 psi absolute?','absolute pressures, or 0 × V₁ gives zero?'],
  "A gauge reads only the pressure above the air's. At 0 psi on the gauge, the air inside is at 14.7 psi. Boyle's law needs absolute pressures, measured from zero.",
  ['Read the prompt aloud. Ask: on slide 12, what did the gauge read after the push?','Compare with the sample. The criteria: a gauge reads the pressure above the air\'s; the air inside is at 14.7 psi absolute; Boyle\'s law needs absolute pressures, or 0 × V₁ gives zero at every volume (slide 12).'],
  '"the gauge is broken", "use 0 and add 14.7 at the end" (' + mis(4) + ')'))
# ---------- 21 predictions and exit ticket
def pa(p, n, q, letter, right, reason, lab, extra=''):
    # the slide-4 stem is said, not shown (q=None): each answer card stays inside the 35-word budget with the hands-up line
    qp = f'<p class="q">{q}</p>' if q else ''
    return f'''      <div class="card check done" id="{p}" data-label="{lab}" data-mode="none"><p class="tag">Question {n}</p>{qp}<ol class="opts" data-lay="row"><li class="opt right"><b>{letter}</b><span>{right}</span></li></ol>{extra}<p class="reason">{reason}</p></div>'''
SELF = ['101.1 and 78.94 kPa','1.92 L if free','taut at 1.65 L','91.9 kPa inside']
BANK21 = ['pressure','volume',"Boyle's law",'inversely proportional','collisions','absolute pressure','taut','kPa','liters']
S.append(slide('s21','t-routine t-exit','Predictions and exit ticket','Exit ticket','Objectives 7.3.1 to 7.3.3',f'''    <div class="stack">
      <div class="phaseA" id="s21-A" data-label="answers">
        <div class="stack">
{pa('s21-p1',1,None,'B',QO1[1],'P₁V₁ = P₂V₂: half the volume, twice the pressure.','answer 1')}
{pa('s21-p2',2,None,'A','A curve.','P against 1/V is the straight line.','answer 2')}
{pa('s21-p3',3,None,'C',QO3[2],'Once the film is taut, the gas stays above the outside pressure.','answer 3')}
        </div>
        <p class="handsup">Hands up if you predicted this.</p>
      </div>
      <div class="phaseB" id="s21-B" data-label="exit ticket">
        <div class="card prompt reg dq"><p>{DQ}</p></div>
        <ol class="rail"><li id="s21-r1">Claim</li><li id="s21-r2">Evidence</li><li id="s21-r3">Reasoning</li><li id="s21-r4">Self-check</li><li id="s21-r5">Sample</li></ol>
        <div class="rt-main">
          <div class="acc">
            <div class="card phase" id="s21-fr" data-label="claim"><p class="tag">Write</p><ol class="frames">
              <li id="s21-f1">In Houston the gas in the slack bag is at {GAP}.</li>
              <li id="s21-f2" data-label="evidence">As the car climbs, the air outside {GAP}.</li>
              <li id="s21-f3" data-label="reasoning">Boyle's law says the gas would fill {GAP}.</li>
              <li id="s21-f4">The bag stops growing because {GAP}.</li>
            </ol>
            <p class="bank" id="s21-bank"><b>Word bank:</b> ''' + ' '.join(f'<span>{b}</span>' for b in BANK21) + f'''</p></div>
            <div class="card" id="s21-check" data-label="self-check"><p class="tag">Self-check: did you write</p><p class="chips">{''.join(f'<span class="chip"><span class="line">{c}</span></span>' for c in SELF)}</p></div>
            <div class="card reg" id="s21-sample" data-label="sample: claim and evidence"><p class="tag">Sample: claim and evidence</p><p>In Houston the gas in the slack bag is at 101.1 kPa. As the car climbs, the air outside pushes less: 78.94 kPa at the top.</p></div>
            <div class="card reg" id="s21-sample2" data-label="sample: reasoning"><p class="tag">Sample: reasoning</p><p>Boyle's law says the gas would fill 1.92 L, if the film could stretch. The bag stops growing because its film is taut at 1.65 L. So its gas stays at 91.9 kPa, above the 78.94 kPa outside.</p></div>
          </div>
          <div class="timer"></div>
        </div>
      </div>
    </div>''',
 'Predictions from slide 4 come back first; students check their letters. Each reason is the anticipation guide\'s own feedback, cut: ag2 "Pressure and volume are inversely proportional: P₁V₁ = P₂V₂, so half the volume means twice the pressure."; ag3 "P against V is a curve. P against 1/V is the straight line."; ag5 "Boyle\'s law gives the volume the gas would fill if it could expand freely. Once the bag\'s film is taut, the gas stays at a higher pressure than the air outside." The slide-4 stems are said, not shown (the 35-word budget). '
 'Then the CER exit ticket on the driving question, which stays on screen throughout. The four frames are the reading\'s own starters (its Summarize: "Answer the driving question in 3 to 4 sentences."), each ending in a blank; the bank is the reading\'s (SEP 3(A)). '
 'The criteria: claim, the gas pushes the film out until it is taut; evidence, 101.1 kPa to 78.94 kPa outside, 1.92 L free, 1.65 L taut, 91.9 kPa inside; reasoning, Boyle\'s law with the amount and the temperature held. Collect the exit tickets.',
 [dict(show=['s21-A','s21-p1'],note='Question 1 again: squeeze a gas into half the space at one temperature; what happens to its pressure? Answer 1: B, it doubles. P one V one equals P two V two: half the volume, twice the pressure (slide 11). Hands up if you predicted it. Compare with the counts from slide 4.'),
  dict(hide='s21-p1',show='s21-p2',note='Question 2 again: graph a gas\'s pressure against its volume at one temperature; what shape? Answer 2: A, a curve. P against 1/V is the straight line (slide 8). Listen for "a straight line going down" (misconception 2).'),
  dict(hide='s21-p2',show='s21-p3',note='Question 3 again: a sealed chip bag rides up a mountain; what does its gas do? Answer 3: C, it stops once the film is tight, at a higher pressure. Once the film is taut, the gas stays above the outside pressure (slide 13; misconception 5).'),
  dict(hide='s21-A',show=['s21-B','s21-fr','s21-f1'],cls={'s21-r1':'now'},note='Exit ticket on the driving question. Claim first: in Houston, what is the gas in the slack bag at?'),
  dict(show='s21-f2',cls={'s21-r1':'done','s21-r2':'now'},note='Evidence: the numbers. As the car climbs, what does the air outside do (slide 13)?'),
  dict(show=['s21-f3','s21-f4'],cls={'s21-r2':'done','s21-r3':'now'},timer=180,label='write 3 min',note='Reasoning: Boyle\'s law, and why the bag stops growing. Less room than the gas would fill, so more hits on the film. Three minutes of writing.'),
  dict(show='s21-check',cls={'s21-r3':'done','s21-r4':'now'},note='Self-check with the four chips: 101.1 and 78.94 kPa; 1.92 L if free; taut at 1.65 L; 91.9 kPa inside.'),
  dict(show='s21-sample',cls={'s21-r4':'done','s21-r5':'now'},note='Compare the claim and the evidence with the sample.'),
  dict(hide=['s21-fr','s21-check','s21-sample'],show='s21-sample2',note='Compare the reasoning with the sample; the second card replaces the first (the 35-word budget). Collect the tickets.')]))
# ---------- 22 rate your learning
T = [(a, b, c) for (a, b), c in zip(ICAN, ['slide 6','slides 7 to 10','slides 11 to 13'])]
rt = '\n'.join(f'        <li id="s22-t{k+1}"><span><b class="mono lbl">{a}</b> {b}</span><span class="rev small">Review: {c}</span></li>' for k,(a,b,c) in enumerate(T))
S.append(slide('s22','t-routine','Rate your learning','Reflect','All objectives',f'''    <div class="scale lbl"><span>1 finger: not yet</span><span>2 fingers: almost</span><span>3 fingers: I can teach it</span></div>
    <p class="tag">I can</p>
    <ol class="rate">
{rt}
    </ol>''',
 'Fingers 1 to 3 for each target. Students below 3 revisit the review slides named on the right, then the missions.',
 [dict(note='Explain the scale: 1 not yet, 2 almost, 3 I can teach it.')]+
 [dict(cls=dict([(f's22-t{j+1}','') for j in range(k)]+[(f's22-t{k+1}','now')]),label=f'target {k+1}',note=f'Fingers for target 7.3.{k+1}. Note who shows 1 and point to the review slides.') for k in range(3)]))
# ---------- 23 next
S.append(slide('s23','t-summary tnext','Next','Next','Missions 7.3',f'''    <div class="mrow m3">
      <div class="mission card">{use('ic-m1','Icon: a syringe on a sensor beside a short table','',vb='0 0 160 120')}<b>Syringe data</b><span>4 tasks</span></div>
      <div class="mission card">{use('ic-m2','Icon: a long air column and a short one','',vb='0 0 160 120')}<b>Boyle's law</b><span>4 cases</span></div>
      <div class="mission card">{use('ic-m3','Icon: a chip bag inside a dashed outline','',vb='0 0 160 120')}<b>Free or taut</b><span>4 cases</span></div>
    </div>
    <div class="card"><p class="big">Next: Lesson 7.4 holds the volume or the pressure and changes the temperature.</p></div>''',
 'Missions for Lesson 7.3 (they fill the rest of period 2, about 20 minutes): Syringe data (4 tasks beside the syringe model: P × V at two marks, the tube\'s correction, a prediction at a mark the model does not offer), Boyle\'s law (4 cases: Squeezing a syringe; Finding a volume; A balloon in a vacuum chamber; Pressures in torr), Free or taut (4 cases: The free volume; The taut bag; A gauge on a pump; A bottle that crumples). '
 'The reading\'s Next: "Missions for Lesson 7.3: Syringe data, Boyle\'s law, and Free or taut. Lesson 7.4 then holds the volume or the pressure and changes the temperature." (shortened to one line).',
 [dict(note='Point to the three missions. Next: Lesson 7.4 holds the volume or the pressure and changes the temperature.')]))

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
assert len(S) == 23, len(S)
open(OUT, 'w', encoding='utf-8').write(html)
# budget.json: each slide's minutes, the sum of its frames' t (B11)
BUD = {k: round(sum(v), 3) for k, v in TIMES.items()}
open(os.path.join(HERE, 'budget.json'), 'w', encoding='utf-8').write(json.dumps(BUD) + '\n')
P1, P2 = sum(BUD[f's{i:02d}'] for i in range(1, 15)), sum(BUD[f's{i:02d}'] for i in range(15, 24))
assert abs(P1 - 46.25) < 1e-9 and abs(P2 - 28) < 1e-9, (P1, P2)
# the slide mentions per note and text (xcheck's regex) for the registry's "mentions", printed for the build log; the rate slide's review
# lines are xcheck's own check and are left out, as xcheck leaves them out
def rng(t):
    out = []
    for p in t.replace(' and ', ', ').split(','):
        m = re.fullmatch(r'\s*(\d+)(?: to (\d+))?\s*', p)
        a = int(m.group(1)); b = int(m.group(2) or a); out += list(range(a, b + 1))
    return out
MENT = {}
for sec in re.findall(r'<section class="slide[^"]*" id="(s\d\d)".*?</section>', html, re.S):
    pass
for m in re.finditer(r'<section class="slide[^"]*" id="(s\d\d)"(.*?)</section>', html, re.S):
    sid, body = m.group(1), m.group(2)
    if TITLES[int(sid[1:])] == 'Rate your learning': continue
    txt = H.unescape(re.sub(r'<[^>]+>', ' ', re.sub(r'<script>.*?</script>|<aside class="notes">.*?</aside>', ' ', body, flags=re.S)))
    txt = re.sub(r'\s+', ' ', txt)
    for t in NOTES_ALL[sid] + [txt]:
        t = H.unescape(re.sub(r'<[^>]+>', '', t))
        for mm in re.finditer(r'\b[Ss]lides?\s+(\d+(?:\s*(?:to|and|,)\s*\d+)*)', t):
            for k in rng(mm.group(1)):
                MENT[f'{sid}:{k}'] = TITLES[k]
open(os.path.join(HERE, 'mentions.json'), 'w', encoding='utf-8').write(json.dumps(MENT, ensure_ascii=False, indent=0) + '\n')
print('slides:', len(S), 'mentions:', len(MENT))
