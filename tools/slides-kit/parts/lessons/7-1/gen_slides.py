# Generates slides.html: the 26 slides of Lesson 7.1, The kinetic molecular theory (workshop/plan/7-1.md revision 2, section 5; brief
# 01 section B). Run by build.py 7 1. Helpers copied and adapted from parts/lessons/6-6/gen_slides.py (6.6's pattern; lessons never
# import each other).
# Each animation is placed only in the rooms the scratch bench proved for its stage (gen_scratch.py ROOMS): the hook; the launch with
# its band; a wide concept slide's picture over its band b<C><M> (C caption-row lines, M model-caption lines); beside the 691 px side
# column (slide 8's check, the syringes at the end of push); slide 13's summary column; slide 19's columns (58 : 42, and 36 : 64 on the
# you do). A card, a rule card, a prediction with no picture or a check covers the picture area (pcover; a check pchk), one at a time,
# as 6.6 covered its pictures.
import json, os, re, html as H
OUT = os.path.join(os.path.dirname(__file__), 'slides.html')
def js(v): return json.dumps(v, ensure_ascii=False)
# minutes per frame (RULES 9: about 0.25 per reveal, a check and a rule card about a minute each, timers at least their minutes); each
# slide sums to the plan's minutes (B11); budget.json holds the sums (period 1 46.5, period 2 46.5)
TIMES = {
 's01':[0.5], 's02':[0.25,0.5,0.5,0.25,0.5,0.5], 's03':[0.25,0.5,0.5,0.25,0.5,1.5], 's04':[0.5,0.75,0.75], 's05':[0.5,0.75,0.75,0.5],
 's06':[0.5,0.5,0.5,0.5,1.0,0.5,1.0], 's07':[0.25,0.5,0.5,0.5,0.5,0.5,0.25,1.0,0.5], 's08':[0.5,0.5,1.0,0.75,1.25],
 's09':[1.0,0.5,0.5,0.5,0.5,0.5,1.0,0.25], 's10':[0.5,0.25,0.5,1.0,1.0,0.5,0.5,0.25,0.25,0.25], 's11':[0.5,0.5,0.5,1.0,0.75,1.0],
 's12':[0.5,0.25,0.5,0.5,0.25,0.5,0.5,1.0,0.5,0.5], 's13':[0.25,0.25,0.25,0.25,0.25,0.25,0.5,1.5],
 's14':[0.25,1.5,0.25,0.25,0.25], 's15':[0.5,0.5,1.0,0.5,0.75,0.5,0.5,0.25], 's16':[0.25,0.25,0.75,0.25,0.5,1.0,0.25,1.0,0.5,0.25,0.25,0.25],
 's17':[0.25,0.5,0.25,0.5,0.25,0.25,0.5,1.0,0.5,0.25,0.25,0.5], 's18':[0.25,0.25,0.25,0.25,0.25,0.25,0.25,1.0,0.5,0.5],
 's19':[0.25,0.25,0.5,0.25,0.5,0.25,0.5,4.0,0.2,0.15,0.15],
 's20':[0.5,0.1,0.1,0.1,0.1,0.1], 's21':[0.2,0.5,1,1.5,0.025,0.025], 's22':[0.2,0.5,1,1.5,0.025,0.025], 's23':[0.2,0.5,1,1.5,0.025,0.025],
 's24':[0.5,0.25,0.25,0.5,0.25,3,0.25,0.25,0.25], 's25':[0.3,0.4,0.4,0.4], 's26':[0.5]}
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
# the number after it; then the exponents as <sup> (B12: 6.3's sup-gap rule; the readings print 10²², cm², nm³)
SUPD = '⁰¹²³⁴⁵⁶⁷⁸⁹⁻'
UNITS = r'm/s|cm²/s|cm²|cm|nm³|nm|mL|J|K|°C|atm|min|s|L|m|h|g/mol|days|hours|minutes|diameters|molecules|billion'
def nb_text(t):
    t = re.sub(rf'([\d{SUPD}]\.?) ({UNITS})(?![\w/²³])', r'\1&nbsp;\2', t)
    t = re.sub(r'(\S) ([÷×−=]) ([\d(√∛])', r'\1&nbsp;\2&nbsp;\3', t)
    return t
def sup_text(t):
    t = re.sub(f'[{SUPD}]+', lambda m: '<sup>' + m.group(0).translate(str.maketrans('⁰¹²³⁴⁵⁶⁷⁸⁹⁻', '0123456789−')) + '</sup>', t)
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
MIS = {1: ('"The molecules of a gas are packed closely together, as in a liquid."', '"In air at 25 °C and 1 atm the molecules are about nine diameters apart and fill well under 1% of the space."'),
       2: ('"At one temperature, all the particles of a gas move at the same speed."', '"A sample has a wide spread of speeds. The temperature sets their average kinetic energy, and the speed chart shows the spread."'),
       3: ('"Helium atoms are faster, so they carry more energy than nitrogen molecules at the same temperature."', '"At one temperature every gas has the same average kinetic energy. Helium atoms are lighter, so they move faster for the same energy."'),
       4: ('"A scent crosses a room by diffusion, because its molecules move at hundreds of meters per second."', '"Billions of collisions a second turn the path into a zig-zag. Diffusion alone would take about ten days to cross an 8 m room; air currents do the work."'),
       5: ('"Heating a gas makes its particles bigger."', '"The particles keep their size; heated, they move faster on average."')}
def mis(n): return f'Misconception {n} (the blueprint): {MIS[n][0]} Its correction: {MIS[n][1]}'
SAFE1C = '"mercury appears only in drawings, sealed containers are never heated, and pressurized cylinders appear only as simulations."'
# the word, postulate and mission icons (lesson sprite, new). Colors as the legend and plan section 3: the species discs in the
# reading's colors with their --ink outline (ethanol's inner ring too), the particle quantities --e, the temperature --temp, the
# wall-hit arcs --an, neutral drawings --card2 and --ink
DISC = lambda x, y, r, k: (f'<circle cx="{x}" cy="{y}" r="{r}" class="f-{k} k-ink" stroke-width="3"/>' +
                           (f'<circle cx="{x}" cy="{y}" r="{r*0.55:.1f}" fill="none" class="k-ink" stroke-width="2.5"/>' if k == 'etoh' else ''))
SPRITE = '''<svg class="sprite" aria-hidden="true" style="position:absolute;width:0;height:0;overflow:hidden"><defs>
<symbol id="ic-next" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M48 30v40l32-20Z" class="f-acc"/></symbol>
<symbol id="ic-back" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M72 30v40L40 50Z" class="f-acc"/></symbol>
<symbol id="ic-blank" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><rect x="34" y="30" width="52" height="34" rx="4" class="f-ink"/><path d="M52 74h16" class="k-ink" stroke-width="5" stroke-linecap="round"/></symbol>
<symbol id="ic-start" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M30 34v-8h10M90 34v-8H80M30 66v8h10M90 66v8H80" fill="none" class="k-acc" stroke-width="5" stroke-linecap="round"/><path d="M52 38v24l20-12Z" class="f-acc"/></symbol>
<symbol id="ic-kmt" viewBox="0 0 160 120"><rect x="8" y="8" width="144" height="104" rx="8" class="f-card2 k-ink" stroke-width="4"/>''' + DISC(44, 40, 12, 'n2') + DISC(110, 78, 12, 'n2') + DISC(96, 32, 12, 'n2') + '''<path d="M60 48l22 12M118 64l16-14M80 28l-16-4" class="k-e" stroke-width="4" stroke-linecap="round"/></symbol>
<symbol id="ic-post" viewBox="0 0 160 120"><rect x="28" y="6" width="104" height="108" rx="10" class="f-card2 k-ink" stroke-width="3"/><text x="48" y="42" font-size="24" font-weight="700" class="f-e">1</text><text x="48" y="72" font-size="24" font-weight="700" class="f-e">2</text><text x="48" y="102" font-size="24" font-weight="700" class="f-e">3</text><path d="M70 34h46M70 64h46M70 94h46" class="k-ink" stroke-width="5" stroke-linecap="round"/></symbol>
<symbol id="ic-ideal" viewBox="0 0 160 120"><rect x="8" y="8" width="144" height="104" rx="8" fill="none" class="k-ink" stroke-width="4" stroke-dasharray="10 7"/>''' + DISC(40, 36, 7, 'n2') + DISC(118, 34, 7, 'n2') + DISC(76, 82, 7, 'n2') + DISC(128, 90, 7, 'n2') + '''</symbol>
<symbol id="ic-ake" viewBox="0 0 160 120"><path d="M14 100h132" class="k-ink" stroke-width="4"/><rect x="24" y="64" width="22" height="36" class="f-e"/><rect x="56" y="34" width="22" height="66" class="f-e"/><rect x="88" y="48" width="22" height="52" class="f-e"/><rect x="120" y="76" width="22" height="24" class="f-e"/><path d="M14 58h132" class="k-ink" stroke-width="4" stroke-dasharray="9 6"/></symbol>
<symbol id="ic-diff" viewBox="0 0 160 120"><rect x="8" y="16" width="144" height="88" rx="8" class="f-card2 k-ink" stroke-width="4"/>''' + DISC(30, 40, 9, 'etoh') + DISC(36, 82, 9, 'etoh') + '''<path d="M44 56l14-10 10 16 14-12 10 14 16-10" fill="none" class="k-ink" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>''' + DISC(122, 54, 9, 'etoh') + '''</symbol>
<symbol id="ic-p1" viewBox="0 0 120 100"><path d="M104 8v84" class="k-ink" stroke-width="5"/>''' + DISC(26, 70, 13, 'n2') + '''<path d="M42 60l52-30M94 30l-26 0M94 30l-12 22" fill="none" class="k-e" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="ic-p2" viewBox="0 0 120 100"><rect x="6" y="6" width="108" height="88" rx="6" fill="none" class="k-ink" stroke-width="4"/>''' + DISC(28, 28, 6, 'n2') + DISC(90, 30, 6, 'n2') + DISC(56, 70, 6, 'n2') + DISC(96, 76, 6, 'n2') + '''</symbol>
<symbol id="ic-p3" viewBox="0 0 120 100"><path d="M90 8v84" class="k-ink" stroke-width="5"/><path d="M98 34A65 65 0 0 1 98 66" fill="none" class="k-an" stroke-width="4.8" stroke-linecap="round"/>''' + DISC(64, 50, 13, 'n2') + '''<path d="M14 50h30" class="k-e" stroke-width="5" stroke-linecap="round"/></symbol>
<symbol id="ic-p4" viewBox="0 0 120 100">''' + DISC(40, 50, 14, 'n2') + DISC(80, 50, 14, 'n2') + '''<path d="M24 50H6M96 50h18" class="k-e" stroke-width="5" stroke-linecap="round"/><path d="M14 42 6 50l8 8M106 42l8 8-8 8" fill="none" class="k-e" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="ic-p5" viewBox="0 0 120 100"><rect x="14" y="8" width="20" height="62" rx="10" class="f-card2 k-ink" stroke-width="3"/><rect x="19" y="30" width="10" height="44" class="f-temp"/><circle cx="24" cy="80" r="14" class="f-temp k-ink" stroke-width="3"/><path d="M50 92h62" class="k-ink" stroke-width="4"/><rect x="58" y="56" width="20" height="36" class="f-e"/><rect x="86" y="24" width="20" height="68" class="f-e"/></symbol>
<symbol id="ic-m1" viewBox="0 0 160 120"><rect x="10" y="18" width="62" height="84" rx="8" class="f-card2 k-ink" stroke-width="3"/><rect x="88" y="18" width="62" height="84" rx="8" class="f-card2 k-ink" stroke-width="3"/><text x="119" y="76" text-anchor="middle" font-size="40" font-weight="700" class="f-e">3</text><path d="M22 42h38M22 60h38M22 78h26" class="k-ink" stroke-width="5" stroke-linecap="round"/><path d="M72 60h16" class="k-ink" stroke-width="4" stroke-dasharray="4 4"/></symbol>
<symbol id="ic-m2" viewBox="0 0 160 120"><rect x="16" y="10" width="22" height="70" rx="11" class="f-card2 k-ink" stroke-width="3"/><rect x="22" y="34" width="10" height="50" class="f-temp"/><circle cx="27" cy="92" r="15" class="f-temp k-ink" stroke-width="3"/>''' + DISC(92, 64, 16, 'n2') + '''<path d="M112 64h34M134 54l12 10-12 10" fill="none" class="k-e" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="ic-m3" viewBox="0 0 160 120"><rect x="8" y="16" width="144" height="88" rx="8" class="f-card2 k-ink" stroke-width="4"/>''' + DISC(34, 46, 10, 'etoh') + DISC(34, 82, 10, 'etoh') + DISC(96, 60, 12, 'n2') + DISC(122, 60, 12, 'n2') + '''<path d="M96 60h26" class="k-muted" stroke-width="3" stroke-dasharray="5 4"/></symbol>
</defs></svg>'''

S = []
DQ = 'Air molecules move at hundreds of meters per second. So why does a scent take minutes to cross a room?'
DQREAD = '"If air molecules move at hundreds of meters per second, why does a scent take minutes to cross a room?"'
DQLONG = ('"A bottle of vanilla extract is opened at the front of a classroom, and a student at the back smells it a few minutes later. '
          'If air molecules move at hundreds of meters per second, why does a scent take minutes to cross a room?"')
# ---------- 1 cover
S.append(slide('s01','t-cover','The kinetic molecular theory','Lesson 7.1','Reading §7.1',f'''    <div class="card dq reg"><p class="tag">Driving question</p><p>{DQ}</p></div>
    <div class="r800">
      <div class="key">{use('ic-next','Next button')}<b>Next</b><span>next step</span></div>
      <div class="key">{use('ic-back','Back button')}<b>Back</b><span>one step back</span></div>
      <div class="key">{use('ic-blank','Blank button')}<b>Blank</b><span>zoom part by part<br>twice fast: blank</span></div>
      <div class="key">{use('ic-start','Start button')}<b>Start</b><span>full screen</span></div>
    </div>''',
 '<b>Driving question.</b> The reading\'s question, ' + DQREAD + ' (19 words), is split on screen into two sentences of 14 words or fewer with its words and meaning kept (plan call 3). The blueprint\'s long form, with the scene: ' + DQLONG + ' Slide 3 shows the scene; slides 15 and 16 answer it; the exit ticket (slide 24) argues it. '
 '<b>Order.</b> Unit 7\'s first lesson: 7.1 the model of moving particles; 7.2 pressure from collisions; 7.3 and 7.4 two quantities fixed (Boyle\'s and Charles\'s pictures); 7.5 all four quantities and the ideal gas law; 7.6 mixtures of gases. '
 '<b>Periods.</b> Two periods. Period 1 (slides 1 to 13): what a gas does, the five postulates, the empty space, temperature and kinetic energy, two gases at one temperature, the speeds (objective 7.1.1 and the first half of 7.1.2). '
 'Period 2 (slides 14 to 26): collisions, diffusion, real gases, the history, I do, we do, you do, the checkpoints and the exit ticket (the rest of 7.1.2 and 7.1.3). Period 1 ends at slide 13; period 2 starts at slide 14 with the warm-up. '
 '<b>Unit 4 comes first.</b> This deck assumes Unit 4\'s dispersion forces; they are named on slide 17 and in checkpoint 3 only. '
 '<b>Models.</b> The particle boxes are models: flat, slowed down, the particles drawn larger, and so closer than in air; each caption prints how much it is slowed and how much larger the particles are drawn, and ends "Colors are a code." Slide 9 shows the real spacing to scale. The room (slides 3 and 16) is a sketch, not to scale; the syringes (slide 8) a drawing, labeled a simulation. '
 '<b>Safety for the whole deck</b> (the blueprint\'s 1(C)): ' + SAFE1C + ' 7.1 runs no lab and shows no reaction, so no status badge appears. The syringes and the warming box are drawings: never heat a sealed container. '
 '<b>Honors.</b> The reading\'s Honors box ("The root-mean-square speed") is in slide 12\'s notes only: never on screen, never assessed. The blueprint\'s boundary: no gas escaping through a pinhole and no rate law for it, and no shorthand name for standard conditions (always the temperature and pressure in full). '
 '<b>Sources.</b> OpenStax Chemistry 2e 9.5 and 9.6; NIST CODATA 2022 (R and k); Seinfeld and Pandis (the mean free path); NIST TN 2279 (ethanol\'s diffusion coefficient); 21 CFR 169.175 (vanilla extract); NIST WebBook (nitrogen condenses at 77 K); PubChem for vanillin; the kinetic diameters from Ismail, Khulbe and Matsuura 2015 and Matteucci and others 2006; Flamm 1998 (Boltzmann); the Stanford Encyclopedia (the history). '
 '<b>Clicker.</b> Logitech R800: Next = PageDown, Back = PageUp (while zoomed: exit the zoom), Start/stop = F5 then Escape, Blank = period. Blank zooms one part of the slide per press, animation first; '
 'the press after the last part exits; two fast presses on an unzoomed slide blank the screen. Mouse: click an option to mark it right or wrong; click the slide number or the section label for the slide list. '
 'Laptop: N notes, O overview, T theme, Ctrl+P run-sheet.',
 [dict(note='Two periods. Read the driving question aloud; students copy it. Show the four clicker buttons once, so a zoom or a blank screen is on purpose.')]))
# ---------- 2 hook: an air-hockey table (the deck's own everyday model; no chemistry; plan call 4)
HL = [('An air-hockey table. A puck floats on a thin layer of air.', None), ('It glides in a straight line until it hits a rail.', 'glide'),
      ('Add eleven pucks at one end. What will the table look like soon?', 'predict'), ('Twelve pucks, packed at one end.', 'twelve pucks'),
      ('They glide, collide and spread over the whole table.', 'play')]
S.append(slide('s02','t-hook','An air-hockey table','Hook','Reading §7.1 (an everyday model)',f'''    {sim('s02-sim','hockey','An air-hockey table seen from above: one puck at rest, then gliding in straight lines and bouncing off the rails; then twelve pucks packed at one end, which glide, collide and spread over the whole table.')}
    <div class="stack card band">
''' + '\n'.join(f'      <p class="line" id="s02-l{k}"{(" data-label=" + js(l)) if l else ""}>{t}</p>' for k, (t, l) in enumerate(HL)) + '''
      <div class="anl" id="s02-an" data-label="an everyday model"><p class="tag">An everyday model</p><p class="anlt">Real pucks slow down and stop on their own.</p></div>
    </div>''',
 'No chemistry yet: the deck\'s own everyday model (plan call 4; the reading has no analogy). A puck glides in a straight line and bounces off the rails; many pucks spread over the whole table. '
 'The prediction is easy on purpose: an entry for every student. Collect sketches or words; do not judge. '
 'The card\'s limit, said and left open: "Do gas particles slow down and stop too?" Slide 6 asks it as its prediction, so do not answer it here.',
 [dict(show='s02-l0',stage='s02-sim:still',focus='s02-sim',note='An air-hockey table from above. A puck floats on a thin layer of air. Ask: what will it do when I push it?'),
  dict(hide='s02-l0',show='s02-l1',stage='s02-sim:glide',note='It glides in a straight line until it hits a rail, then bounces off and glides straight again.'),
  dict(hide='s02-l1',show='s02-l2',note='Prediction: add eleven pucks at one end. What will the table look like soon? Students sketch or say it. Collect two answers; do not judge.'),
  dict(hide='s02-l2',show='s02-l3',stage='s02-sim:many',note='Twelve pucks, packed at one end, at rest.'),
  dict(hide='s02-l3',show='s02-l4',stage='s02-sim:crowd',note='They glide, collide and spread over the whole table. The prediction\'s answer: spread out everywhere.'),
  dict(hide='s02-l4',show='s02-an',note='An everyday model, and its limit: real pucks slow down and stop on their own. Ask, and leave open: do gas particles slow down and stop too? Slide 6 asks it.')]))
# ---------- 3 launch: a scent at the front of the room
LL = [('A bottle of vanilla extract is opened at the front of a room. A student sits 8 m away.', None),
      ('Air molecules move at about 500 m/s. How long could one take to cross 8 m?', 'predict'),
      ('If it flew straight: 8 m ÷ 500 m/s = 0.016 s.<br>That is about a sixtieth of a second.', 'one flight'),
      ('But the student smells it a few minutes later.', 'minutes later')]
S.append(slide('s03','t-launch','A scent at the front of the room','Launch','Reading §7.1 opener',f'''    {sim('s03-sim','room','A classroom from the side, a sketch: a bottle of vanilla extract on the desk at the front and a student 8 m away; then an air molecule drawn as a nitrogen disc flies straight across, 500 m/s, 0.016 s; then a clock: a few minutes later.')}
    <div class="card band fband" id="s03-band"><div class="stack">
''' + '\n'.join(f'      <p class="line" id="s03-l{k}"{(" data-label=" + js(l)) if l else ""}>{t}</p>' for k, (t, l) in enumerate(LL)) + f'''
    </div>
    {mcaps('s03-sim', [0], 's03-band')}</div>
    <div class="card dq reg" id="s03-dq" data-label="driving question"><p>{DQ}</p></div>
    <div class="qrow" id="s03-st" data-label="write 60 s"><div><ol class="frames"><li>I think the scent takes minutes because {GAP}.</li></ol>{bank(["bump into","path","still air","slow down"])}</div><div class="timer"></div></div>''',
 'The reading\'s opener: "A bottle of vanilla extract is opened at the front of a room. A few minutes later a student at the back smells it. Air molecules typically move at about 500 m/s. At that speed they could cross the 8 m room in about a sixtieth of a second. But the scent takes minutes." The blueprint\'s long driving question: ' + DQLONG + ' '
 'The flying disc is an air molecule (nitrogen\'s disc, the reading\'s 500 m/s is air\'s; plan call 22). Scent molecules are gas molecules too and move at hundreds of meters per second. Vanilla extract is a food flavoring; the deck runs no demonstration (the reading gives none). '
 'The starter is the deck\'s own; the reading\'s four starters belong to the exit ticket. Do not resolve the question here. Listen for "the scent molecules are slow" and "it diffuses at hundreds of meters per second" (' + mis(4) + ') The answer comes on slides 15 and 16.',
 [dict(show='s03-l0',stage='s03-sim:room',focus='s03-sim',note='A bottle of vanilla extract is opened at the front of a room. A student sits 8 m away. The caption says it: a sketch, not to scale.'),
  dict(hide='s03-l0',show='s03-l1',note='Prediction: air molecules move at about 500 m/s. How long could one take to cross 8 m? Students write a time. Collect three answers; do not judge.'),
  dict(hide='s03-l1',show='s03-l2',stage='s03-sim:fly',note='If it flew straight: 8 m ÷ 500 m/s = 0.016 s, about a sixtieth of a second. The flying disc is an air molecule.'),
  dict(hide='s03-l2',show='s03-l3',stage='s03-sim:wait',note='But the student smells it a few minutes later. Ask: what could take so long?'),
  dict(hide=['s03-sim','s03-band'],show='s03-dq',note='Read the driving question. Students copy it at the top of the notebook page.'),
  dict(show='s03-st',timer=60,note='Sixty seconds with the starter. Collect two answers; do not correct. Listen for "the scent molecules are slow" and "it diffuses at hundreds of meters per second" (misconception 4). Slides 15 and 16 answer the question; the exit ticket (slide 24) argues it.')]))
# ---------- 4 predict now (the reading's anticipation guide ag1, ag2, ag5 as A, B or C; plan call 12)
def pq(p, n, q, opts, lab):
    o = ''.join(f'<li class="opt"><b>{l}</b><span>{t}</span></li>' for l, t in zip('ABC', opts))
    return f'      <div class="card check" id="{p}" data-label="{lab}" data-mode="pick"><p class="tag">Question {n}</p><p class="q">{q}</p><ol class="opts col1" data-lay="col">{o}</ol></div>'
Q1 = 'How close together are the molecules of air?'
Q2 = 'In nitrogen at one temperature, do all the molecules move at the same speed?'
Q3 = 'Real gases are not perfect. When do they act most like the model?'
QO1 = ['Touching, as in a liquid', 'Far apart, with mostly empty space between', 'About one molecule apart']
QO2 = ['Yes: one temperature means one speed.', 'Yes, until the gas is heated.', 'No: some move slowly and some move fast.']
QO3 = ['At low pressure and high temperature', 'At high pressure and low temperature', 'Only at 0 °C and 1 atm']
# the finger code as slide 25's finger scale (a label row), so each question card keeps the plan's full wording inside 35 words
S.append(slide('s04','t-routine pn','Predict now','Predict','Reading §7.1 Before you read',f'''    <div class="scale lbl"><span>A = 1 finger</span><span>B = 2 fingers</span><span>C = 3 fingers</span></div>
    <div class="pnq">
      <div class="stack top">
{pq('s04-q1',1,Q1,QO1,'question 1')}
{pq('s04-q2',2,Q2,QO2,'question 2')}
{pq('s04-q3',3,Q3,QO3,'question 3')}
      </div>
    </div>''',
 'No answers on this slide. Students keep their letters; slide 24 returns all three answers. The questions are the reading\'s anticipation guide statements ag1, ag2 and ag5 as A, B or C, one per objective; the options of Q1 and Q2 are the deck\'s own (the guide has statements only), Q3 uses the item bank\'s u71-r10 options, said here as a prediction (plan call 12). '
 'ag3 ("At the same temperature, helium atoms and nitrogen molecules have the same average kinetic energy.") is slide 11\'s check (u71-s3, the same idea); ag4 ("A scent crosses a room in minutes because its molecules diffuse through the air at hundreds of meters per second.") is the driving question itself, collected on slide 3.',
 [dict(show='s04-q1',note='Hands up: one finger A, two B, three C. Count and write the counts on the board. Do not react. A mouse click on an option only highlights it; there is no grading on this slide. Listen for "touching, as in a liquid" (misconception 1).'),
  dict(hide='s04-q1',show='s04-q2',note='Count hands. Listen for "one temperature means one speed" (misconception 2).'),
  dict(hide='s04-q2',show='s04-q3',note='Count hands. Keep the three counts for slide 24.')]))
# ---------- 5 targets and words
W = [('ic-kmt','kinetic molecular theory','teoría cinética molecular','a model that explains gases by the motion of their particles'),
     ('ic-post','postulate','postulado','a starting statement of a theory, tested against observations'),
     ('ic-ideal','ideal gas','gas ideal','a model gas that behaves exactly as the theory describes'),
     ('ic-ake','average kinetic energy','energía cinética promedio','the energy of motion of the particles, averaged over all of them'),
     ('ic-diff','diffusion','difusión','the spreading of one substance through another by random motion')]
WIC = {'ic-kmt':'a box of three gas particles, each with a motion line','ic-post':'a card with three numbered lines','ic-ideal':'tiny particles far apart in a dashed box',
       'ic-ake':'four bars of different heights and a dashed line at their average','ic-diff':'scent particles in a box, one with a zig-zag path across it'}
# each card: the icon, the term, the Spanish cognate on its own line (.es, GLOSS's words), the meaning
wcs = [f'        <div class="wcard" id="s05-w{k+1}">{use(i,"Icon: "+WIC[i],vb="0 0 160 120")}<p class="t">{t}</p><p class="es">{es}</p><p class="m">{m}</p></div>' for k,(i,t,es,m) in enumerate(W)]
ICAN = [('7.1.1','describe the five postulates and explain what a gas does.'),('7.1.2','relate temperature to kinetic energy, compare speeds, and explain slow diffusion.'),
        ('7.1.3','explain when real gases fail the model, and how the theory grew.')]
# slide 5's pressure swatch and slide 7's ic-p3 draw the canvas hit mark (brief 02 F5): an --ink wall line and a 6 px --an arc with round
# caps beside it, nearly flat (sagitta about 2 px over a chord of about 32 px); ic-p3 is drawn at 1.25 px a unit, so its 4.8 is 6 px
SW = '<svg class="sw" viewBox="0 0 {w} 46" aria-hidden="true">{b}</svg>'
LEG = (f'<span>{SW.format(w=40, b="<path d=\"M12 4v38\" class=\"k-ink\" stroke-width=\"4\"/><path d=\"M22.3 7A59.3 59.3 0 0 1 22.3 39\" fill=\"none\" class=\"k-an\" stroke-width=\"6\" stroke-linecap=\"round\"/>")}pressure (P)</span>'
       '<span><i class="i-t">T</i>temperature (T)</span><span><i class="i-n">#</i>particles (number, speed, energy)</span>'
       f'<span>{SW.format(w=132, b=DISC(21, 23, 17, "n2") + DISC(66, 23, 13, "he") + DISC(111, 23, 17, "etoh"))}gas particle (color = which gas)</span>')
S.append(slide('s05','t-words','Targets and words','Targets','Reading §7.1 Vocabulary',f'''    <div class="stack">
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
 'The Unit 7 color code, set by this deck (plan section 3), the four legend entries word for word: pressure (P) is blue (the wall-hit marks on slide 6, an arc just outside the wall line); temperature (T) is a burnt orange of its own; particles (number, speed, energy) violet (lilac in the dark theme); gas particles in the reading\'s species colors, each disc with a dark outline: nitrogen blue, helium orange, ethanol (the scent) green with an inner ring. '
 'Volume is ink with its unit and an outlined box (no legend entry). Moles and grams keep Unit 6\'s colors and join the legend in 7.4 to 7.6. '
 'The five words are the glossary\'s, each meaning cut to 14 words or fewer, with the Spanish cognates. Others said where they come up: kinetic energy (energía cinética), elastic collision (choque elástico), real gas (gas real), mean free path (recorrido libre medio), condensation (condensación), model (modelo), scientific theory (teoría científica), scientific law (ley científica), dispersion forces (fuerzas de dispersión).',
 [dict(show='s05-ican',note='Read the three targets. Students copy 7.1.1 to 7.1.3. They rate themselves on slide 25.'),
  dict(hide='s05-ican',show='s05-wa',note='Choral reading: English term, then the Spanish cognate. Kinetic molecular theory: a model that explains gases by the motion of their particles. Postulate: a starting statement of a theory, tested against observations.'),
  dict(hide='s05-wa',show='s05-wb',note='Ideal gas: a model gas that behaves exactly as the theory describes. Average kinetic energy: the energy of motion of the particles, averaged over all of them. Diffusion: the spreading of one substance through another by random motion.'),
  dict(show='s05-leg',note='Color code: pressure blue, temperature burnt orange, particles violet, and each gas its own color with a dark outline. Colors are a code: every box says so.')]))
# ---------- 6 what a gas does (wide; the box over b22; two cards cover the picture; the check alone; then hits)
S.append(slide('s06','t-concept wide','What a gas does','Postulates','Reading §7.1.1',f'''    {sim('s06-sim','gasBox','A model box, 12 nanometers long: twelve nitrogen particles packed in the left half behind a divider; the divider lifts and they spread through the whole box, never stopping; then a short arc marks each hit on a wall.')}
{band('s06-row','b22',caps('s06',[('A model: nitrogen in the left half of a box.','the model'),('Lift the divider. Will the gas particles slow down and stop?','predict'),
  ('The particles never stop. They spread through the whole box.','the divider lifts'),('Each mark is one hit. In room air, each cm² of wall takes about 3 × 10²³ hits a second.','wall hits')]),'s06-sim')}
{cover('s06-cv',card('s06-c1','What a gas does','A gas fills any container. It can be squeezed into a smaller space. It pushes out on every wall.','what a gas does'),'card')}
{cover('s06-cv2',card('s06-c2','One theory','One theory explains all three. It is the kinetic molecular theory. Its gas is made of tiny particles that never stop.','one theory'),'card')}
{cover('s06-cq',check('s06','Where does the pressure of a gas come from?',['The weight of the molecules resting on the bottom','The molecules pushing each other apart','Collisions of the molecules with the container walls'],True,'C. Each molecule that hits a wall pushes on it.','C',
  ['The molecules do not rest. They hit every wall, the top and sides included.','The theory says the molecules exert no forces on each other. The push comes from their collisions with the walls.','Right. Each molecule that hits a wall pushes on it.']),'check','pcover pchk')}''',
 'The reading\'s §7.1.1: "Gases do things that solids and liquids do not. A gas fills any container. It can be squeezed into a smaller space. It pushes out on every wall. The kinetic molecular theory explains all three. It pictures a gas as tiny particles that never stop moving." '
 'The hook\'s open question (do gas particles slow down and stop?) is the prediction here; the box answers it: the particles never stop. The thread, "What do the particles do?", is first said here. '
 'The box is a model: flat, slowed down, particles drawn 2.5 times their real size and closer than in air (the caption); slide 9 shows the real spacing. The check is u71-r3; it stands alone, its subject in its stem. '
 'The bank\'s full feedback: "Correct. Each molecule that hits a wall pushes on it. In room air about 3 × 10²³ molecules hit each square centimeter of wall every second, so their pushes add up to a steady pressure." Lesson 7.2 builds gas pressure on these hits. Listen for "the gas stays where it was put" (' + mis(1) + ')',
 [dict(show=['s06-sim','s06-row','s06-p0','s06-p1'],stage='s06-sim:fill/still',focus='s06-sim',note='A model: twelve nitrogen particles in the left half of a box, behind a divider. Prediction: lift the divider. Will the gas particles slow down and stop? Hands up for yes, then no. Count; do not judge. This is the hook\'s open question.'),
  dict(hide=['s06-p0','s06-p1'],show='s06-p2',stage='s06-sim:fill/play',note='The divider lifts. The particles never stop. They spread through the whole box. The prediction\'s answer: no, they never stop. Ask: what do the particles do? They keep moving in straight lines between hits.'),
  dict(hide=['s06-sim','s06-row'],show=['s06-cv','s06-c1'],note='The reading: a gas fills any container, it can be squeezed into a smaller space, and it pushes out on every wall. Three things a gas does that solids and liquids do not.'),
  dict(hide='s06-cv',show=['s06-cv2','s06-c2'],note='One theory explains all three: the kinetic molecular theory. Its gas is made of tiny particles that never stop moving. The thread for today: what do the particles do?'),
  dict(hide='s06-cv2',show=['s06-cq','s06-check'],note='Hands up for A, B or C. The check stands alone, its subject in its stem. Listen for "the weight of the gas" and "the molecules push each other apart".'),
  dict(show='s06-ans',hide='s06-q',cls={'s06-c':'right','s06-check':'done'},note='The question steps back for the answer line (the 35-word budget). ' + ans_note('C','collisions of the molecules with the container walls. Each molecule that hits a wall pushes on it, and in room air about 3 × 10²³ molecules hit each square centimeter every second.',[('A','the weight on the bottom','the molecules do not rest; they hit every wall, the top and sides included, so a gas pushes in every direction.'),('B','pushing each other apart','the theory says the molecules exert no forces on each other; the push comes from their collisions with the walls.')])),
  dict(hide='s06-cq',show=['s06-sim','s06-row','s06-p3'],stage='s06-sim:hits',focus='s06-sim',note='The answer\'s picture: each short blue arc marks one hit on a wall, just outside the wall line. In room air each square centimeter of wall takes about 3 × 10²³ hits a second. Their pushes add up to the pressure (Lesson 7.2).')]))
# ---------- 7 the five postulates (t-concept: a full-width row of five cards, no particle box; plan call 5; the check alone)
POST = [('ic-p1','Constant straight-line motion','Particles move all the time, in straight lines between collisions.','a particle moving in a straight line to a wall and bouncing off'),
        ('ic-p2','Tiny particles, far apart','The particles are tiny compared with the space between them.','four tiny particles far apart in a box'),
        ('ic-p3','Pressure from wall collisions','Their hits on the walls make the pressure.','a particle hitting a wall, a blue arc at the wall'),
        ('ic-p4','No forces; elastic collisions','They do not attract or repel. Collisions lose no energy.','two particles bouncing apart'),
        ('ic-p5','Average kinetic energy ∝ kelvin temperature','The kelvin temperature sets their average kinetic energy.','a thermometer beside two energy bars')]
OSQ = ['"Gases are composed of molecules that are in continuous motion, travelling in straight lines and changing direction only when they collide with other molecules or with the walls of a container."',
       '"The molecules composing the gas are negligibly small compared to the distances between them."',
       '"The pressure exerted by a gas in a container results from collisions between the gas molecules and the container walls."',
       '"Gas molecules exert no attractive or repulsive forces on each other or the container walls; therefore, their collisions are elastic (do not involve a loss of energy)."',
       '"The average kinetic energy of the gas molecules is proportional to the kelvin temperature of the gas."']
# five numbered card frames stand from the first press (the row's places); each card's icon and label come one per press
pcs = '\n'.join(f'        <div class="card pcard" data-label="postulate card {k+1}"><p class="pn">{k+1}</p><div class="pci" id="s07-k{k+1}" data-label="postulate {k+1}">{use(i,"Icon: "+d)}<p class="pl">{l}</p></div></div>' for k,(i,l,_,d) in enumerate(POST))
pls = '\n'.join(f'      <p class="line pline" id="s07-l{k+1}" data-label="postulate {k+1}: in plain words">{t}</p>' for k,(_,_,t,_) in enumerate(POST))
S.append(slide('s07','t-concept','The five postulates','Postulates','Reading §7.1.1',f'''    <div class="pstack">
      <div class="card" id="s07-c0" data-label="starting statements"><p class="tag">Five starting statements</p><p>OpenStax gives the theory as five starting statements. They are called postulates.</p></div>
      <div class="prow" id="s07-row" data-label="the five postulates">
{pcs}
      </div>
{pls}
      <div class="card" id="s07-c6" data-label="an ideal gas"><p class="tag">An ideal gas</p><p>Together they describe an ideal gas. It behaves just as the theory says.</p></div>
    </div>
{cover('s07-cq',check('s07','A gas spreads to fill every part of its container. Which postulate explains this?',['1 · continuous straight-line motion','3 · pressure from wall collisions','5 · average kinetic energy and temperature'],True,'A. The molecules never stop, so they reach every part of the container.','A',
  ['Right. The molecules never stop, so they reach every part of the container.','That postulate is about the push on the walls, not about reaching every part.','That postulate links speed and temperature. Filling the container comes from constant motion.']),'check','pcover pchk')}''',
 'The reading\'s §7.1.1: "OpenStax Chemistry 2e gives the theory as five postulates. They describe an ideal gas. That is a model gas that behaves just as the theory says. The list uses OpenStax\'s order and words." '
 'The five OpenStax quotes, verbatim (plan call 5: on screen the reading\'s short labels and simpler sentences): 1 ' + OSQ[0] + ' 2 ' + OSQ[1] + ' 3 ' + OSQ[2] + ' 4 ' + OSQ[3] + ' 5 ' + OSQ[4] + ' '
 '"The fourth postulate means every collision is elastic. Two particles can trade energy. But no energy is lost. The fifth links the model to temperature in kelvins. K = °C + 273.15. Lesson 7.4 explains that scale." For helium, read atoms for molecules. '
 'The reading: "Its starting statements are called postulates. They have been tested for more than 150 years." (its theory, law and model sentences wait for slide 18\'s answer frame). The check is u71-s1, the postulate sorter\'s first observation (plan call 20); the sorter is the first mission.',
 [dict(show='s07-c0',note='OpenStax gives the theory as five starting statements, called postulates. Read "postulate" as "a starting statement, tested against observations" (slide 5).'),
  dict(hide='s07-c0',show=['s07-row','s07-k1','s07-l1'],note='Postulate 1, constant straight-line motion. OpenStax: ' + OSQ[0] + ' The hook\'s puck glided straight until it hit a rail.'),
  dict(hide='s07-l1',show=['s07-k2','s07-l2'],note='Postulate 2, tiny particles, far apart. OpenStax: ' + OSQ[1] + ' Slide 9 measures how far apart.'),
  dict(hide='s07-l2',show=['s07-k3','s07-l3'],note='Postulate 3, pressure from wall collisions. OpenStax: ' + OSQ[2] + ' Slide 6\'s wall marks.'),
  dict(hide='s07-l3',show=['s07-k4','s07-l4'],note='Postulate 4, no forces; elastic collisions. OpenStax: ' + OSQ[3] + ' Elastic: two particles can trade energy, but no energy is lost. So a gas never runs down, unlike the pucks.'),
  dict(hide='s07-l4',show=['s07-k5','s07-l5'],note='Postulate 5, average kinetic energy ∝ kelvin temperature; read "∝" as "is proportional to". OpenStax: ' + OSQ[4] + ' K = °C + 273.15 (Lesson 7.4 explains the scale). For helium, read atoms for molecules.'),
  dict(hide='s07-l5',show='s07-c6',note='Together the five postulates describe an ideal gas: a model gas that behaves just as the theory says. Slide 17 shows where real gases differ.'),
  dict(hide=['s07-row','s07-c6'],show=['s07-cq','s07-check'],note='Hands up for A, B or C. The check stands alone. Say the assess section\'s caution: a correct match of a postulate does not prove understanding. Ask students to explain an observation with what the particles do.'),
  dict(show='s07-ans',hide='s07-q',cls={'s07-a':'right','s07-check':'done'},note='The question steps back for the answer line (the 35-word budget). ' + ans_note('A','continuous straight-line motion. The molecules never stop, so they reach every part of the container.',[('B','3, wall collisions','that postulate is about the push on the walls, not about reaching every part.'),('C','5, kinetic energy and temperature','that postulate links speed and temperature; filling the container comes from constant motion.')]) + ' Ask one student to explain it with what the particles do.')]))
# ---------- 8 room to squeeze (wide; the syringes over b12; the check in the side column beside the syringes at the end of push; then
# inside with the card in the band)
S.append(slide('s08','t-concept wide','Room to squeeze','Postulates','Reading §7.1.1',f'''    {sim('s08-sim','syringes','Two sealed syringes side by side, a drawing: the top one holds air, the bottom one water. Equal arrows push both plungers; the air plunger moves in two thirds of the way, the water plunger barely moves. Then two round close-ups: in the air, tiny particles far apart; in the water, particles touching.')}
{band('s08-row','b12',caps('s08',[('Two sealed syringes: one of air, one of water.','the syringes','c40'),('Push both plungers equally hard. How far will each one move?','predict','c40'),
  ('The air squeezes into a much smaller space. The water barely moves.','push'),('This empty space lets a gas be squeezed. It also lets gases mix.','the card')]),'s08-sim',(0,1))}
    <div class="sidecol col acc" id="s08-side">
{check('s08','Which postulate explains why only the air squeezes?',['Pressure comes from collisions with the walls.','Gas molecules are tiny and far apart: mostly empty space.','Gas molecules attract each other strongly.'],True,'Pushing closes up the empty space. In water the particles already touch.','B',
  ['That explains the push on the plunger. It does not explain the room to squeeze.','Right. Pushing closes up the empty space. In water the particles already touch.','The theory assumes no attractions. The room comes from the empty space.'])}
      {mcaps('s08-sim',[0],'s08-side')}
    </div>''',
 'The reading\'s §7.1.1 box "What the theory explains": "A gas can be compressed: most of it is empty space between the particles." Its sketch: "A sketch, not to scale. In a liquid the particles touch; in a gas they are far apart and move in straight lines between collisions." '
 'The syringes are a drawing labeled as a simulation (the blueprint\'s model note); the close-ups are a sketch, not to scale. Safety (the blueprint\'s 1(C)): ' + SAFE1C + ' Never heat a sealed container, and never over-push a sealed syringe. '
 'Slide 6 said a gas can be squeezed, so the prediction asks how far (plan revision 2). The check is u71-r2, the postulate sorter\'s second observation; it stands in the side column beside the syringes at the end of the push, which show the subject, not the answer (plan call 18). '
 'The bank\'s full stem: "A sealed syringe of air can be pushed in to a much smaller volume. The same syringe full of water barely moves. Which postulate explains the difference?" Its options: "Gas molecules are tiny compared with the space between them, so a gas is mostly empty space." / "The pressure of a gas comes from collisions with the walls." / "Gas molecules attract each other strongly." ' + mis(1),
 [dict(show=['s08-sim','s08-row','s08-p0','s08-p1'],stage='s08-sim:still',focus='s08-sim',note='Two sealed syringes, a drawing: one of air, one of water. Prediction: push both plungers equally hard. How far will each one move? Students write a guess for each. Collect two answers. Never heat a sealed container, and never over-push a sealed syringe.'),
  dict(hide=['s08-p0','s08-p1'],show='s08-p2',stage='s08-sim:push',note='Equal pushes. The air squeezes into a much smaller space; the water barely moves. The prediction\'s answer.'),
  dict(hide='s08-row',show=['s08-side','s08-check'],note='Hands up for A, B or C. The syringes stay beside the check at the end of the push. Listen for "air molecules squash" and "water is heavier".'),
  dict(show='s08-ans',hide='s08-q',cls={'s08-b':'right','s08-check':'done'},note='The question steps back for the answer line (the 35-word budget). ' + ans_note('B','gas molecules are tiny and far apart: mostly empty space. Pushing the plunger closes up the empty space between the molecules. In a liquid the particles already touch.',[('A','pressure from wall collisions','that postulate explains the push on the plunger; it does not explain why there is room to squeeze the gas.'),('C','strong attractions','the theory assumes no attractions at all; the room to squeeze comes from the empty space between the molecules.')])),
  dict(hide='s08-side',show=['s08-row','s08-p3','s08-row-m1'],stage='s08-sim:inside',note='The close-ups, a sketch, not to scale: in the air the particles are tiny and far apart; in the water they touch. The reading: this empty space lets a gas be squeezed. It also lets gases mix (slide 16). Never heat a sealed container.')]))
# ---------- 9 small particles, wide spaces (wide; the Watch first, a method (RULES 6), covering the picture; the cell over b10; the check
# alone, options in one row)
W1 = ['A liter of air at 25 °C and 1 atm holds 2.461 × 10²² molecules.', eqline('1.00 L = 1.00 × 10²⁴ nm³'),
      eqline('Share: 1.00 × 10²⁴ nm³ ÷ 2.461 × 10²² = 40.63 nm³'), eqline('∛(40.63 nm³) = 3.44 nm') + ', the typical spacing.']
S.append(slide('s09','t-concept wide','Small particles, wide spaces','Postulates','Reading §7.1.1',f'''{cover('s09-cv',rulecard('s09-rule',W1,tag='Watch',ids=[None,('s09-w1','the volume'),('s09-w2','the share'),('s09-w3','the spacing')]),'watch')}
    {sim('s09-sim','spacing','To scale: a square 3.44 nanometers wide, the average space of one nitrogen molecule in air at 25 °C and 1 atm, with a dot 0.364 nanometers across, the molecule; then a ruler of molecule widths along the square: 9.45 widths.')}
{band('s09-row','b10',caps('s09',[('To scale: the 3.44 nm of space each molecule has, and the molecule.','to scale'),('About how many molecule widths is the spacing?','predict'),
  ('3.44 nm ÷ 0.364 nm = 9.45: about nine diameters.','the ruler')]))}
{cover('s09-cq',check('s09','Think of air at 25 °C and 1 atm. About what share of its volume do the molecules themselves fill?',['about 60%','about 6%','about 0.06%'],False,'C. About nine diameters apart: the molecules fill well under a thousandth of the space.','C',
  ['That would be a liquid, with its particles touching. A gas is mostly empty space.','That is a hundred times too much. The molecules fill well under 1% of the space.','Right. About nine diameters apart: the molecules fill well under a thousandth of the space.']),'check','pcover pchk')}''',
 'The reading\'s Watch (§7.1.1, we1), a method, so it comes first (RULES 6): "A liter of air at 25 °C and 1 atm holds 2.461 × 10²² molecules. What is the typical spacing between the molecules?" Given 1.00 L = 1.00 × 10²⁴ nm³; space per molecule = volume ÷ number; spacing = ∛(space per molecule); 1.00 × 10²⁴ nm³ ÷ 2.461 × 10²² = 40.63 nm³ (not yet rounded); ∛40.63 nm³ = 3.44 nm. '
 'Its check: "That is about nine times the 0.364 nm diameter of a nitrogen molecule, so the gas is mostly empty space." The square is drawn to scale (the spacing caption on the canvas); the gas boxes of slides 6, 10, 11 and 13 draw particles far larger and closer than this. '
 'The bank\'s u71-r4 is said at the prediction: the spacing is about 9.5 diameters; its wrong answers, to listen for, are about 0.11 (the ratio upside down) and about 3.1 (the diameter subtracted). '
 'The reading\'s On your own (we3), said on the answer frame: π × (0.364 nm)³ ÷ 6 = 0.02525 nm³; 0.02525 ÷ 40.6 × 100% = 0.0622%. The square shows widths; the 0.06% is a share of volume, a 3D cube, which the flat picture cannot show. '
 'The Finish it (helium, 13.2 diameters) is slide 19\'s you-do row 1. The check is u71-s2, its stem cut (call 6); the bank\'s full stem: "About what share of the volume of air at 25 °C and 1 atm do the molecules themselves take up?" Its options are the bank\'s, word for word, in the order about 60%, about 6%, about 0.06%. Predict now Q1 is answered here. ' + mis(1),
 [dict(show=['s09-cv','s09-rule'],note='The Watch first: a liter of air at 25 °C and 1 atm holds 2.461 × 10²² molecules. Ask: how much space does each one get? Read "nm" as nanometers.'),
  dict(show=['s09-w1','s09-w2'],note='1.00 L = 1.00 × 10²⁴ nm³. Share it out: 1.00 × 10²⁴ nm³ ÷ 2.461 × 10²² = 40.63 nm³ for each molecule (not yet rounded).'),
  dict(show='s09-w3',note='The cube root, read "the cube root of": ∛(40.63 nm³) = 3.44 nm, the typical spacing between molecules.'),
  dict(hide='s09-cv',show=['s09-sim','s09-row','s09-p0'],stage='s09-sim:cell',focus='s09-sim',note='To scale: the 3.44 nm square each molecule has, on average, in air at 25 °C and 1 atm, and the molecule, 0.364 nm across.'),
  dict(hide='s09-p0',show='s09-p1',note='Prediction: about how many molecule widths is the spacing? Students write a number. Listen for about 0.11 (upside down) and about 3.1 (subtracted), the bank\'s u71-r4 wrong answers.'),
  dict(hide='s09-p1',show='s09-p2',stage='s09-sim:ruler',note='3.44 nm ÷ 0.364 nm = 9.45: about nine diameters. The prediction\'s answer. The reading\'s check: so the gas is mostly empty space.'),
  dict(hide=['s09-sim','s09-row'],show=['s09-cq','s09-check'],note='Hands up for A, B or C. The check stands alone, its conditions in its stem. Listen for "about 60%" (misconception 1).'),
  dict(show='s09-ans',hide='s09-q',cls={'s09-c':'right','s09-check':'done'},note='The question steps back for the answer line. ' + ans_note('C','about 0.06%. The typical spacing is about 9 diameters, so the molecules fill well under a thousandth of the space: π × (0.364 nm)³ ÷ 6 = 0.02525 nm³, and 0.02525 ÷ 40.6 × 100% = 0.0622% (the reading\'s On your own).',[('A','about 60%','that would be a liquid, with its particles touching; a gas is mostly empty space.'),('B','about 6%','that is a hundred times too much; at a typical spacing of about 9 diameters, the molecules fill well under 1% of the space.')]))]))
# ---------- 10 temperature and kinetic energy (wide; the box over b22; the rule card covers it; the check alone; t300/bar; the Watch
# covers the picture, the box held at t300/bar)
S.append(slide('s10','t-concept wide','Temperature and kinetic energy','Temperature','Reading §7.1.2',f'''    {sim('s10-sim','gasBox','A model box of twelve nitrogen particles beside a thermometer reading 150 kelvins; the particles move; then the thermometer reads 300 kelvins and they move faster on average, the same size; then two bars of average kinetic energy, the 300 K bar twice as long as the 150 K bar.')}
{band('s10-row','b22',caps('s10',[('A model: nitrogen at 150 K.','the model'),('Heat the gas. Do its particles get bigger, or faster?','predict'),('At 150 K the particles move.','150 K'),
  ('At 300 K they move faster on average. They stay the same size.','300 K'),('The 300 K bar is twice as long as the 150 K bar.','the bars')]),'s10-sim')}
{cover('s10-cv',rulecard('s10-rule',['A moving particle has kinetic energy. It equals ½mv².','The theory uses the average for the whole gas.','It is proportional to the kelvin temperature.']),'rule')}
{cover('s10-cq',check('s10','A gas is warmed from 150 K to 300 K. What happens to the average kinetic energy?',['It rises four times.','It doubles.','It rises by √2, about 1.4 times.'],True,'B. 300 K is twice 150 K, so the average kinetic energy doubles.','B',
  ['The average kinetic energy follows the kelvin temperature directly, not its square.','Right. 300 K is twice 150 K, so the average kinetic energy doubles.','√2 is how much the average speed rises. The energy doubles.']),'check','pcover pchk')}
{cover('s10-cv2','<div class="card rule reg" id="s10-wt" data-label="watch"><p class="tag">Watch</p><p class="big">Air warms from 20 °C to 40 °C. By what factor does the energy rise?</p>'
  + f'<p class="big" id="s10-w1" data-label="the working">{eqline("K = °C + 273.15")}</p><p class="big" id="s10-w2">{eqline("313.15 K ÷ 293.15 K = 1.068")}, about 7%</p>'
  + '<p class="big" id="s10-w3" data-label="kelvins">Using °C would say it doubled. Always use kelvins.</p></div>','watch')}''',
 'The reading\'s §7.1.2: "A moving particle has kinetic energy. It equals ½mv². In a gas, collisions keep changing each particle\'s speed. Some particles are slow and some are fast. So the fifth postulate is about the average kinetic energy. It is not about one particle. The average is proportional to the temperature in kelvins." '
 '"Doubling the kelvin temperature doubles the average kinetic energy. Going from 150 K to 300 K doubles it." "Heating does not make particles bigger. It makes them faster on average. Cooling slows them. But collisions never wear them down." '
 'In a closed box with no heat flowing in or out, the average kinetic energy stays the same. The box is a model drawn warming; never heat a sealed container (the blueprint\'s 1(C): ' + SAFE1C + ') Heat itself is Unit 10. '
 'No energy bar appears before t300/bar (plan revision 2). The rule card does not say "many speeds": slide 12 asks that. The check is u71-s5. '
 'The Watch is the reading\'s we4: "Air in a closed room warms from 20 °C to 40 °C. By what factor does the average kinetic energy of its molecules rise?" KE₂ ÷ KE₁ = T₂ ÷ T₁ in kelvins; 293.15 K and 313.15 K; 313.15 K ÷ 293.15 K = 1.068, a rise of about 7%. Its check: "Using °C would give 40 ÷ 20 = 2, which says the energy doubled. On the Kelvin scale, 40 °C is only a little warmer than 20 °C." '
 'The bank\'s u71-r6 is the Watch\'s case, said not asked: its wrong answers "doubles" and "stays the same". The Finish it (27.0 °C to 327.2 °C) is slide 19\'s you-do row 2. ' + mis(5),
 [dict(show=['s10-sim','s10-row','s10-p0','s10-p1'],stage='s10-sim:t150/still',focus='s10-sim',note='A model: twelve nitrogen particles at 150 K, the thermometer beside the box. Prediction: heat the gas. Do its particles get bigger, or faster? Hands up for bigger, faster, or both. Listen for "bigger" (misconception 5). Never heat a sealed container: this is a drawing.'),
  dict(hide=['s10-p0','s10-p1'],show='s10-p2',stage='s10-sim:t150',note='At 150 K the particles move.'),
  dict(hide='s10-p2',show='s10-p3',stage='s10-sim:t300',note='At 300 K they move faster on average, and they stay the same size. The prediction\'s answer: faster, not bigger.'),
  dict(hide=['s10-sim','s10-row'],show=['s10-cv','s10-rule'],note='Students copy the rule card: a moving particle has kinetic energy, ½mv². The theory uses the average for the whole gas. It is proportional to the kelvin temperature (postulate 5).'),
  dict(hide='s10-cv',show=['s10-cq','s10-check'],note='Hands up for A, B or C. The check stands alone, its temperatures in its stem.'),
  dict(show='s10-ans',hide='s10-q',cls={'s10-b':'right','s10-check':'done'},note='The question steps back for the answer line. ' + ans_note('B','it doubles. The average kinetic energy is proportional to the kelvin temperature, and 300 K is twice 150 K.',[('A','four times','the average kinetic energy follows the kelvin temperature directly, not its square.'),('C','by √2','√2 is how much the average speed rises; the average kinetic energy doubles.')])),
  dict(hide='s10-cq',show=['s10-sim','s10-row','s10-p4'],stage='s10-sim:t300/bar',focus='s10-sim',note='The answer\'s picture: two bars of average kinetic energy. The 300 K bar is twice as long as the 150 K bar.'),
  dict(hide=['s10-sim','s10-row'],show=['s10-cv2','s10-wt'],note='Watch: air in a closed room warms from 20 °C to 40 °C. By what factor does the average kinetic energy rise? Students guess first. Listen for "it doubles" (the bank\'s u71-r6 wrong answer).'),
  dict(show=['s10-w1','s10-w2'],note='K = °C + 273.15: 293.15 K and 313.15 K. 313.15 K ÷ 293.15 K = 1.068, a rise of about 7%.'),
  dict(show='s10-w3',note='Using °C would give 40 ÷ 20 = 2, which says the energy doubled. On the Kelvin scale, 40 °C is only a little warmer than 20 °C. Always use kelvins.')]))
# ---------- 11 two gases, one temperature (wide; the box over b22, no thermometer beside helium (call 19); the card covers it; the check
# alone; mix/bars with the rule card in the band)
S.append(slide('s11','t-concept wide','Two gases, one temperature','Temperature','Reading §7.1.2',f'''    {sim('s11-sim','gasBox','A model box at 300 kelvins with eight helium atoms, small orange discs, and eight nitrogen molecules, larger blue discs; the helium atoms move faster on average; then two equal bars of average kinetic energy, helium and nitrogen.')}
{band('s11-row','b22',caps('s11',[('A model: helium and nitrogen together at 300 K.','the model'),('Which particles move faster on average?','predict'),
  ('The small, light helium atoms move faster on average.','play'),('Kinetic energy is ½mv². So lighter particles must move faster for the same energy.','the rule','reg')]),'s11-sim')}
{cover('s11-cv',card('s11-c1','Helium and nitrogen','A helium atom has one-seventh the mass of a nitrogen molecule.','one-seventh the mass'),'card')}
{cover('s11-cq',check('s11','Helium and nitrogen share a box at 300 K. Which have the greater average kinetic energy?',['Neither: both have the same average.','The nitrogen molecules, because they are heavier','The helium atoms, because they move faster'],True,'A. Every gas at one temperature has the same average kinetic energy.','A',
  ['Right. Every gas at one temperature has the same average kinetic energy.','Heavier particles move slower, by just enough that the average energy is the same.','Helium is faster but lighter. The two effects cancel.']),'check','pcover pchk')}''',
 'The reading\'s §7.1.2: "At one temperature, every gas has the same average kinetic energy. Kinetic energy is ½mv². So lighter particles must move faster." Helium 4.003 g/mol, nitrogen 28.01 g/mol: one-seventh the mass. '
 'No thermometer beside helium (plan call 19: in the dark theme the temperature color and the helium disc are close), so the caption says "Both gases are at 300 K." The particles are drawn 3.5 times their real size here, so helium stays 60 px across (call 10). '
 'The check is u71-s3, its stem cut (call 6); the bank\'s full stem: "Helium and nitrogen are in one box at 300 K. Which particles have the greater average kinetic energy?"; its option A in full: "Neither: both have the same average kinetic energy." The anticipation guide\'s ag3 is this idea. The postulate sorter\'s observation 6 is this case. '
 'The reading\'s Try it (150, 300 and 600 K), said: at each temperature the two average kinetic energies match, while helium is always about 2.6 times as fast. ' + mis(3),
 [dict(show=['s11-sim','s11-row','s11-p0','s11-p1'],stage='s11-sim:mix/still',focus='s11-sim',note='A model: eight helium atoms (small, orange) and eight nitrogen molecules (larger, blue) together at 300 K. Prediction: which particles move faster on average? Hands up for helium, nitrogen, or the same.'),
  dict(hide=['s11-p0','s11-p1'],show='s11-p2',stage='s11-sim:mix/play',note='The small, light helium atoms move faster on average. The prediction\'s answer.'),
  dict(hide=['s11-sim','s11-row'],show=['s11-cv','s11-c1'],note='A helium atom has one-seventh the mass of a nitrogen molecule: 4.003 g/mol against 28.01 g/mol.'),
  dict(hide='s11-cv',show=['s11-cq','s11-check'],note='Hands up for A, B or C. The check stands alone. Listen for "helium, because it moves faster" (misconception 3).'),
  dict(show='s11-ans',hide='s11-q',cls={'s11-a':'right','s11-check':'done'},note='The question steps back for the answer line (the 35-word budget). ' + ans_note('A','neither: both have the same average kinetic energy. At one temperature every gas has the same average kinetic energy, whatever its mass.',[('B','nitrogen, heavier','heavier particles move slower, by just enough that the average kinetic energy is the same.'),('C','helium, faster','helium is faster but lighter; the two effects cancel, so the average kinetic energy is the same.')])),
  dict(hide='s11-cq',show=['s11-sim','s11-row','s11-p3'],stage='s11-sim:mix/bars',focus='s11-sim',note='The answer\'s picture: two equal bars of average kinetic energy. The rule: kinetic energy is ½mv², so lighter particles must move faster for the same energy. Students copy it.')]))
# ---------- 12 speeds in a gas sample (wide; the card and the prediction cover the picture; the chart over b20; the rule card covers it;
# the check alone; both/rms)
S.append(slide('s12','t-concept wide','Speeds in a gas sample','Temperature','Reading §7.1.2',f'''{cover('s12-cv',card('s12-c1','One temperature','At 25 °C both gases have the same average kinetic energy: 6.17 × 10⁻²¹ J.','same energy')+bigcard('s12-pr','Do all the nitrogen molecules move at one speed?','predict'),'card')}
    {sim('s12-sim','speedChart','A chart of molecular speeds from 0 to 4,000 meters per second in bins of 200: nitrogen at 25 °C, a wide spread of bars with a curve over them; a dashed line at its root-mean-square speed, 515 meters per second; then helium\'s bars, which spread further right; then helium\'s line at 1,363 meters per second.')}
{band('s12-row','b20',caps('s12',[('Nitrogen at 25 °C: a wide spread of speeds.','nitrogen'),('A few are almost still. A few are much faster.','the spread'),
  ('A kind of average speed, the root-mean-square speed: 515 m/s.','the rms speed'),('Will helium\'s speeds spread wider or narrower?','predict'),
  ('Helium at 25 °C: its bars spread further right.','helium bars'),('Helium 1,363 m/s against nitrogen 515 m/s: 2.65 times as fast.','2.65 times')]))}
{cover('s12-cv2',rulecard('s12-rule',['The speeds differ by the square root of the mass ratio.']),'rule')}
{cover('s12-cq',check('s12','Helium and nitrogen share one temperature. How do their average speeds compare?',['They move at the same speed.','Helium atoms move about 7 times as fast.','Helium atoms move about 2.6 times as fast.'],True,'C. ' + eqline('√(28.01 ÷ 4.003) = 2.65'),'C',
  ['The average kinetic energies match, not the speeds.','7 is the ratio of the masses. The speeds differ by its square root.','Right. √(28.01 ÷ 4.003) = 2.65.']),'check','pcover pchk')}''',
 'The reading\'s §7.1.2: "At 25 °C nitrogen molecules have a root-mean-square speed of 515 m/s. This is a kind of average speed. Helium atoms have one-seventh the mass. Their root-mean-square speed is 1,363 m/s. The speeds differ by the square root of the mass ratio. √(28.01 ÷ 4.003) = 2.65. Each gas also has a wide spread of speeds. A few molecules are almost still. A few are much faster than average." '
 'The 6.17 × 10⁻²¹ J is (3/2)kT at 298.15 K, true for every gas (the reading). "Nitrogen molecules also spin. This lesson counts only their motion from place to place." '
 'The chart is drawn from the theory, the share of molecules in each 200 m/s bin (plan call 9), not counted from a small box. Helium has about 0.2% of its atoms above 3,000 m/s. '
 'The check is u71-s4; the reading\'s On your own (we6: √(28.014 ÷ 4.0026) = √7.00 = 2.65 times as fast) is its answer. Predict now Q2 is answered here. ' + mis(2) + ' '
 '<b>Honors, notes only, never assessed</b> (the reading\'s box "The root-mean-square speed", in full): "The root-mean-square speed is √(3RT/M), where R is the ideal gas constant, 8.314 J/(mol·K) (Lesson 7.5), T is the temperature in kelvins and M is the molar mass in kg/mol. For nitrogen at 298.15 K: √(3 × 8.314 × 298.15 ÷ 0.028014) = 515 m/s. In 1859 James Clerk Maxwell worked out how the speeds are spread out, a curve now called the Maxwell–Boltzmann distribution. Its peak, the most probable speed, lies a little below the root-mean-square speed: 421 m/s for nitrogen at 298.15 K. The ordinary average speed, √(8RT/πM), is 475 m/s. On the slides, the speed chart draws this curve over its bars."',
 [dict(show=['s12-cv','s12-c1'],note='At 25 °C both gases have the same average kinetic energy, 6.17 × 10⁻²¹ J (slide 11\'s rule). Read "10⁻²¹" as "ten to the minus twenty-one".'),
  dict(hide='s12-c1',show='s12-pr',note='Prediction: do all the nitrogen molecules move at one speed? Hands up for yes, then no. Listen for "one temperature means one speed" (misconception 2).'),
  dict(hide='s12-cv',show=['s12-sim','s12-row','s12-p0','s12-p1'],stage='s12-sim:n2',focus='s12-sim',note='Nitrogen at 25 °C: a wide spread of speeds, the bars from the theory with the curve over them. A few molecules are almost still; a few are much faster. The prediction\'s answer: no.'),
  dict(hide=['s12-p0','s12-p1'],show='s12-p2',stage='s12-sim:n2/rms',note='A kind of average speed, the root-mean-square speed: 515 m/s. Read "m/s" as meters per second.'),
  dict(hide='s12-p2',show='s12-p3',note='Prediction: will helium\'s speeds spread wider or narrower? Slide 11 showed helium is faster. Hands up for wider, narrower, the same.'),
  dict(hide='s12-p3',show='s12-p4',stage='s12-sim:both',note='Helium at 25 °C: its bars spread further right, and wider. The prediction\'s answer: wider.'),
  dict(hide=['s12-sim','s12-row'],show=['s12-cv2','s12-rule'],note='Students copy the rule card: the speeds differ by the square root of the mass ratio. Read "√" as "the square root of".'),
  dict(hide='s12-cv2',show=['s12-cq','s12-check'],note='Hands up for A, B or C. The check stands alone.'),
  dict(show='s12-ans',cls={'s12-c':'right','s12-check':'done'},note=ans_note('C','about 2.6 times as fast. √(28.01 ÷ 4.003) = 2.65: the lighter particle moves faster for the same kinetic energy.',[('A','the same speed','the average kinetic energies match, not the speeds; the lighter helium atoms move faster.'),('B','7 times','7 is the ratio of the masses; the speeds differ by the square root of that ratio, about 2.6.')])),
  dict(hide='s12-cq',show=['s12-sim','s12-row','s12-p5'],stage='s12-sim:both/rms',focus='s12-sim',note='The answer\'s picture: helium 1,363 m/s against nitrogen 515 m/s, 2.65 times as fast. Honors students: the curve is the Maxwell–Boltzmann distribution (these notes only).')]))
# ---------- 13 one picture: the five postulates (t-summary tfill: the box left, the review table, the thread and the write step right)
RV = [('A gas fills its container','Postulate 1: continuous straight-line motion'),('A gas can be compressed','Postulate 2: tiny particles, far apart'),
      ('A gas pushes on its walls','Postulate 3: collisions with the walls'),('A gas does not run down','Postulate 4: no forces, elastic collisions'),
      ('Hotter gas, faster particles','Postulate 5: average kinetic energy ∝ kelvin temperature')]
# the table's five row frames stand from the first frame; each row (the observation over the postulate that explains it) comes one per
# press. Stacked rows: beside a box at least 791 px long the column is 540 px, and two columns at 34 px would need 790 px of its 687.
rvr = '\n'.join(f'          <tr><td><span class="rv" id="s13-r{k+1}" data-label="row {k+1}"><span class="ro">{a}</span><span class="rx">{b}</span></span></td></tr>' for k, (a, b) in enumerate(RV))
S.append(slide('s13','t-summary tfill','One picture: the five postulates','Summary','Reading Review',f'''    <div class="s13l"><div class="pcol" id="s13-pc">{sim('s13-sim','gasBox','The summary box: twelve nitrogen particles moving in a box at 298 kelvins beside its thermometer; a short arc marks each hit on a wall.')}{mcaps('s13-sim',[0],'s13-cap')}</div>
      <div class="card" id="s13-th" data-label="the thread"><p>Explain each one by what the particles do.</p></div>
      <div class="card s13wc" id="s13-w" data-label="write 90 s"><p class="tag">Write</p><ol class="frames"><li>A gas can be squeezed because its particles {GAP}.</li></ol>{bank(["tiny","far apart","empty space","touch"])}<div class="timer"></div></div>
    </div>
    <div class="s13r">
      <table class="tbl rvt" id="s13-tbl" data-label="the review table">
        <tbody>
{rvr}
        </tbody>
      </table>
    </div>''',
 'One picture closes period 1: the box with every postulate at work, and the reading\'s review table (Observation | Explained by), one row per press, word for word. The table is the postulate sorter\'s key (plan call 20). '
 'The thread: "What do the particles do?" (the blueprint\'s assess section: "Ask students to explain an observation with what the particles do."). '
 'The reading\'s review lines, said: "7.1.1 Five postulates describe an ideal gas. In air the typical spacing between molecules is about nine diameters, and they fill about 0.06% of the space." "7.1.2 Temperature measures average kinetic energy. At one temperature lighter particles move faster: root-mean-square speeds of 1,363 m/s for helium and 515 m/s for nitrogen at 25 °C." (the rest of 7.1.2 is period 2). '
 'Period 1 ends here: collect three notebooks.',
 [dict(show='s13-tbl',stage='s13-sim:sum/still',focus='s13-sim',note='The box at rest, and the review table\'s five rows to fill: an observation, then the postulate that explains it.'),
  dict(show='s13-r1',stage='s13-sim:sum',note='The box moves. Row 1: a gas fills its container. Postulate 1: continuous straight-line motion (slides 6 and 7). Ask: what do the particles do?'),
  dict(show='s13-r2',note='Row 2: a gas can be compressed. Postulate 2: tiny particles, far apart (slides 8 and 9).'),
  dict(show='s13-r3',note='Row 3: a gas pushes on its walls. Postulate 3: collisions with the walls (slide 6\'s wall marks).'),
  dict(show='s13-r4',note='Row 4: a gas does not run down. Postulate 4: no forces, elastic collisions; unlike the pucks of slide 2.'),
  dict(show='s13-r5',note='Row 5: hotter gas, faster particles. Postulate 5: average kinetic energy ∝ kelvin temperature (slides 10 to 12).'),
  dict(hide='s13-pc',show='s13-th',note='The thread line, said together: explain each one by what the particles do. The box steps back; the table stays up.'),
  dict(show='s13-w',timer=90,note='Ninety seconds of writing with the frame and the word bank, under the thread; the table stays up. End of period 1; collect three notebooks. Listen for "touch" (misconception 1).')]))
# ---------- 14 warm-up (period 2 starts; the questions first, then the timer with the frames and the bank, then one answer per press)
S.append(slide('s14','t-turn two','Warm-up','Warm-up','Reading §7.1.1, §7.1.2',f'''    <div class="qrow" id="s14-q" data-label="answer in your notebook, 90 s">
      <div class="card"><p>Answer in your notebook.</p><ol class="frames"><li>Postulate {GAP}: the particles {GAP} the walls.</li><li>Helium is {GAP}, so it moves {GAP}.</li><li>In kelvins, 20 °C is {GAP} K.</li></ol>{bank(["3","hit","lighter","faster","293"])}</div>
      <div class="timer"></div>
    </div>
    <table class="tbl fill wu" id="s14-tbl">
      <thead><tr><th>Question</th><th>Answer</th></tr></thead>
      <tbody>
        <tr><td>A balloon stays round. Which postulate explains it?</td><td class="slot"><span data-b="s14-a1" data-label="answer 1">Postulate 3: the gas particles hit every part of the rubber.</span></td></tr>
        <tr><td>At one temperature, why do helium atoms move faster than nitrogen molecules?</td><td class="slot"><span data-b="s14-a2" data-label="answer 2">They are lighter, and they carry the same average kinetic energy.</span></td></tr>
        <tr><td>Air warms from 20 °C to 40 °C. Does its energy double?</td><td class="slot"><span data-b="s14-a3" data-label="answer 3">No: 293 K to 313 K is only about 7%.</span></td></tr>
      </tbody>
    </table>''',
 'Period 2 starts here. The three questions retrieve period 1: the third postulate (slides 6, 7 and 13; the balloon is the postulate sorter\'s observation 3), two gases at one temperature (slides 11 and 12), and the kelvin scale (slide 10\'s Watch). The frames and the bank are the RULES 7 support for the written answers.',
 [dict(note='Students read the three questions while you take attendance.'),
  dict(show='s14-q',timer=90,note='Ninety seconds. Students answer in the notebook with the three frames; the word bank stays up.'),
  dict(show='s14-a1',note='Postulate 3: the gas particles hit every part of the rubber, inside, from every direction, so the balloon stays round. Ask: what do the particles do?'),
  dict(show='s14-a2',note='They are lighter, and they carry the same average kinetic energy (slide 11): 1,363 m/s against 515 m/s at 25 °C (slide 12). Listen for "helium has more energy" (misconception 3).'),
  dict(show='s14-a3',note='No: 293 K to 313 K is only about 7% (313.15 K ÷ 293.15 K = 1.068). Always use kelvins.')]))
# ---------- 15 collisions in a gas (wide; the path box over b22; the check alone; count; three cards cover the picture, one at a time)
S.append(slide('s15','t-concept wide','Collisions in a gas','Diffusion','Reading §7.1.2',f'''    {sim('s15-sim','path','A model box of nitrogen molecules, one ringed in amber; the molecules move, and the ringed one leaves a path of short straight lines, a zig-zag; then a chip counts its collisions with other molecules.')}
{band('s15-row','b22',caps('s15',[('A model: nitrogen molecules, one of them ringed.','the model'),('Will the ringed molecule cross the box in a straight line?','predict'),
  ('Follow the ringed molecule. Its path is a zig-zag of short straight lines.','follow it'),('Each collision sends it a new way. The chip counts them.','count')]),'s15-sim')}
{cover('s15-cq',check('s15','A nitrogen molecule in air moves at about 500 m/s. Why does it zig-zag?',['It slows down and speeds up.','It hits a molecule about every 65 nm and turns.','Other molecules attract it sideways.'],True,'B. It goes straight between collisions, but those lines are very short.','B',
  ['Its speed changes only in collisions. The zig-zag comes from the turns.','Right. It goes straight between collisions, but those lines are very short.','The ideal model has no attractions. The turns come from collisions.']),'check','pcover pchk')}
{cover('s15-cv',card('s15-c1','The mean free path','In air, a molecule goes only about 65 nm between collisions. That distance is its mean free path.','mean free path'),'card')}
{cover('s15-cv2',card('s15-c2','Collisions','At its average speed, 475 m/s, it collides about 7 billion times a second.','7 billion a second'),'card')}
{cover('s15-cv3',card('s15-c3','One second','In one second it travels about half a kilometer of zig-zag. It ends up close to where it started.','half a kilometer'),'card')}''',
 'The reading\'s §7.1.2: "The first postulate says each particle moves in a straight line until it hits something. In air those lines are very short. A nitrogen molecule at 25 °C and 1 atm goes only about 65 nm between collisions. This is its mean free path. Its average speed is about 475 m/s. That is a little below its root-mean-square speed. Dividing 475 m/s by 65 nm gives about 7 billion collisions a second." '
 '"Each collision sends the molecule a new way. Its path is a zig-zag of short straight lines. In one second it travels about half a kilometer along the path. But its turns are random. So it ends up close to where it started." '
 'The model\'s molecules are drawn four times too big, so they meet far more often than real ones (the caption): that is why the 12 nm box shows several collisions. The counter counts only collisions with other molecules, not the bounces off the walls. The 475 m/s is the mean speed, a little below slide 12\'s 515 m/s root-mean-square speed. Clausius\'s mean free path (1858) returns on slide 18. '
 'The check is u71-r7, its stem cut (call 6). The bank\'s full stem: a nitrogen molecule in room air moves at about 500 m/s, yet its path is a zig-zag; why? Its option B in full: "It collides with another molecule about every 65 nm, billions of times a second." Its feedback: "Correct. Between collisions it travels in a straight line, as the first postulate says, but those lines are very short." ' + mis(4) + ' It begins to break here.',
 [dict(show=['s15-sim','s15-row','s15-p0','s15-p1'],stage='s15-sim:still',focus='s15-sim',note='A model: nitrogen molecules, one of them ringed. Prediction: will the ringed molecule cross the box in a straight line? Hands up for yes, then no. Students apply postulate 1.'),
  dict(show=['s15-p2','s15-p0'],stage='s15-sim:play',note='The model line stays; the prediction gives way to what happens. Follow the ringed molecule. Its path is a zig-zag of short straight lines. The prediction\'s answer: no. Do not say why yet: the check asks it.'),
  dict(hide=['s15-sim','s15-row'],show=['s15-cq','s15-check'],note='Hands up for A, B or C. The check stands alone, its 500 m/s in air in its stem.'),
  dict(show='s15-ans',hide='s15-q',cls={'s15-b':'right','s15-check':'done'},note='The question steps back for the answer line (the 35-word budget). ' + ans_note('B','it hits a molecule about every 65 nm and turns, billions of times a second. Between collisions it travels in a straight line, as the first postulate says, but those lines are very short.',[('A','slows and speeds up','its speed changes only in collisions; the zig-zag comes from the change in direction at each one.'),('C','attracted sideways','the ideal model has no attractions; the turns come from collisions.')])),
  dict(hide='s15-cq',show=['s15-sim','s15-row','s15-p3'],stage='s15-sim:count',focus='s15-sim',note='The answer\'s picture: each collision sends it a new way, and the chip counts them. The counter adds only collisions with other molecules, not the bounces off the walls. The model\'s molecules are drawn four times too big, so they meet far more often than real ones.'),
  dict(hide=['s15-sim','s15-row'],show=['s15-cv','s15-c1'],note='In air, a molecule goes only about 65 nm between collisions: its mean free path, the distance between collisions. Read "nm" as nanometers.'),
  dict(hide='s15-cv',show=['s15-cv2','s15-c2'],note='At its average speed, 475 m/s, it collides about 7 billion times a second: 475 m/s divided by 65 nm. The 475 m/s is the ordinary average, a little below slide 12\'s 515 m/s.'),
  dict(hide='s15-cv2',show=['s15-cv3','s15-c3'],note='In one second it travels about half a kilometer of zig-zag, but its turns are random, so it ends up close to where it started. Ask: so how does a scent ever cross a room? Slide 16.')]))
# ---------- 16 diffusion through still air (wide; the diffusion box over b12; the rule and the card cover it; the check alone; the room on
# a second host over b21, at rest, then the currents; the last card covers the picture)
S.append(slide('s16','t-concept wide','Diffusion through still air','Diffusion','Reading §7.1.2',f'''    {sim('s16-sim','diffuse','A long model box of still air, nitrogen discs, with green scent molecules, ethanol, starting at the left end; they wander and few reach the right half, while a chip counts how many have; then the box without the air: the scent molecules cross at once.')}
{band('s16-row','b12',caps('s16',[('A model: scent molecules start at the left of still air.','the model'),('How soon will the scent reach the right half?','predict'),
  ('They wander. Few reach the right half.','play'),('Start again with the air removed. How will the scent move now?','predict'),('With no air to hit, the scent crosses at once.','no air')]),'s16-sim')}
{cover('s16-cv',rulecard('s16-rule',['Diffusion: one substance spreads through another by random motion.','In still air, its distance grows with the square root of the time: √(6Dt).','Here t is the time, and D is the diffusion coefficient.']),'rule')}
{cover('s16-cv2',card('s16-c1','Ethanol in still air','Ethanol in air at 298 K: D = 0.129 cm²/s.</p><p>1 minute: 6.8 cm. 1 hour: 53 cm.','ethanol'),'card')}
{cover('s16-cq',check('s16','In still air, ethanol diffuses about 53 cm in an hour. How long would diffusion alone take to cross 8 m?',['about 10 days','about 15 hours','about 2 minutes'],False,'A. ' + eqline('t = x² ÷ 6D = (800 cm)² ÷ (6 × 0.129 cm²/s)') + '<br>' + eqline('= 8.27 × 10⁵ s') + ', about 9.6 days','A',
  ['Right. t = x² ÷ 6D = (800 cm)² ÷ (6 × 0.129 cm²/s) = 8.27 × 10⁵ s, about 9.6 days.','The distance grows only with √t. 15 times the distance takes 225 times as long.','That is what an air current can do. Diffusion through still air is far slower.']),'check','pcover pchk')}
    {sim('s16-sim2','room','The classroom again, a sketch: the vanilla extract at the front, the student 8 m away, a heater by the wall; then curved air currents carry green scent molecules from the bottle to the student.',' over')}
{band('s16-row2','b21',caps('s16',[('Room air is never still.','room air'),('Heaters, doors and people keep it moving. Currents carry the scent.','currents')],start=5),'s16-sim2',group=True)}
{cover('s16-cv3',card('s16-c2','Some books get this wrong','Some books say diffusion alone brings a smell in minutes. The numbers show it cannot.','some books'),'card')}''',
 'The reading\'s §7.1.2: "Diffusion is the spreading of one substance through another. Its particles move at random. A scent molecule in still air is knocked off course billions of times a second. So it wanders. Its typical distance grows with the square root of the time. That distance is √(6Dt). Here t is the time. D is the diffusion coefficient in air." '
 '"Vanilla extract is at least 35% ethanol by volume. Ethanol is a small molecule. Its diffusion in air has been measured. D is 0.129 cm²/s at 298 K. In still air it goes 6.8 cm in one minute. It goes 53 cm in an hour. Crossing an 8 m room this way would take about ten days. The vanilla smell comes mainly from vanillin. Vanillin is heavier than ethanol and diffuses more slowly. The scent would take even longer." '
 '"Yet the scent gets there in minutes. Room air is never still. Heaters, air conditioning, doors and people keep it moving. These air currents carry the scent. Diffusion only covers the last short distances. Some books say diffusion alone brings a smell in minutes. The numbers show it cannot." (the blueprint: the page says plainly that some books get this wrong). '
 'The answer line is the reading\'s Watch (we7): x = 8.0 m = 800 cm; D = 0.129 cm²/s; t = x² ÷ 6D; (800 cm)² ÷ (6 × 0.129 cm²/s) = 640 000 cm² ÷ 0.774 cm²/s = 8.27 × 10⁵ s; 1 day = 86 400 s, so 9.6 days. Its check: "Days, not minutes: so the scent that arrives in minutes must be carried by moving air." '
 'The model\'s Air switch removes the air molecules (the noair stages), not the currents. The check is u71-s6, its stem cut (call 6); the bank\'s full stem: "In still air, ethanol diffuses about 53 cm in an hour. About how long would diffusion alone take to carry it across an 8 m classroom?" Its options are the bank\'s, word for word. The driving question is answered here; the exit ticket (slide 24) argues it. ' + mis(4),
 [dict(show=['s16-sim','s16-row','s16-p0'],stage='s16-sim:still',focus='s16-sim',note='A model: green scent molecules (ethanol, from the vanilla extract) start at the left end of a box of still air; the blue discs are the air (nitrogen).'),
  dict(show='s16-p1',note='Prediction: how soon will the scent reach the right half? Students apply slide 15\'s zig-zag. Collect two guesses.'),
  dict(show='s16-p2',stage='s16-sim:play',note='They wander. Few reach the right half; the chip counts how many have. The prediction\'s answer: slowly.'),
  dict(hide='s16-p2',show='s16-p3',stage='s16-sim:noair/still',note='Prediction: start again with the air removed. How will the scent move now? Hands up for faster, slower, the same.'),
  dict(hide='s16-p3',show='s16-p4',stage='s16-sim:noair',note='With no air to hit, the scent crosses at once. So the air molecules, and their collisions, slow the scent down. The switch removes the air molecules, not the currents.'),
  dict(hide=['s16-sim','s16-row'],show=['s16-cv','s16-rule'],note='Students copy the rule card. Diffusion: one substance spreads through another by random motion. In still air its distance grows with the square root of the time, √(6Dt); read "√" as "the square root of". D is the diffusion coefficient.'),
  dict(hide='s16-cv',show=['s16-cv2','s16-c1'],note='Ethanol in air at 298 K: D = 0.129 cm²/s; read "cm²/s" as square centimeters per second. In still air: 6.8 cm in 1 minute, 53 cm in 1 hour. Vanilla extract is at least 35% ethanol by volume.'),
  dict(hide='s16-cv2',show=['s16-cq','s16-check'],note='Hands up for A, B or C. The check stands alone, its conditions in its stem. Listen for "about 2 minutes" (misconception 4).'),
  dict(show='s16-ans',cls={'s16-a':'right','s16-check':'done'},note=ans_note('A','about 10 days. t = x² ÷ 6D = (800 cm)² ÷ (6 × 0.129 cm²/s) = 8.27 × 10⁵ s; 1 day = 86 400 s, so 9.6 days (the reading\'s Watch). Days, not minutes.',[('B','about 15 hours','that treats the distance as growing in step with the time; it grows only with √t, so 15 times the distance takes 225 times as long.'),('C','about 2 minutes','that is what an air current can do; diffusion through still air is far slower, because of the collisions.')]) + ' Vanillin is heavier and slower, so the scent would take even longer.'),
  dict(hide='s16-cq',show=['s16-sim2','s16-row2','s16-p5'],stage='s16-sim2:room',focus='s16-sim2',note='The room again, a sketch, at rest. Room air is never still.'),
  dict(hide='s16-p5',show='s16-p6',stage='s16-sim2:currents',note='Heaters, doors and people keep it moving. Air currents carry the scent; diffusion only covers the last short distances. The bank\'s u71-r8, said: what carries the scent so quickly? Air currents; not "diffusion alone at about 500 m/s", and not "the scent is lighter than air".'),
  dict(hide=['s16-sim2','s16-row2'],show=['s16-cv3','s16-c2'],note='Some books say diffusion alone brings a smell in minutes. The numbers show it cannot. The driving question is answered: the molecules are fast, but they collide billions of times a second; moving air carries the scent. The exit ticket argues it.')]))
# ---------- 17 real gases (wide; the real-gas box over b22; the check alone; two cards and the rule cover the picture)
S.append(slide('s17','t-concept wide','Real gases','Real gases','Reading §7.1.3',f'''    {sim('s17-sim','realGas','A model box of twelve nitrogen molecules at 300 kelvins, fast and spread out; then a wall moves in and squeezes them into a third of the box, where they fill a real share of the space; then the gas at 80 kelvins with attractions off, slow; then attractions on: the slow molecules stay close and gather, and a chip counts the molecules touching a neighbor.')}
{band('s17-row','b22',caps('s17',[('A model: nitrogen at 300 K.','the model'),('Room conditions: the molecules are fast and spread out. The model works well.','room'),
  ('Squeeze the gas hard. Which postulate might stop fitting?','predict'),('Now the molecules fill a real share of the space. Postulate 2 fails.','squeeze'),
  ('Cool the gas to 80 K and switch on attractions. What will the molecules do?','predict'),('At 80 K with attractions off, the gas just slows down.','cold'),
  ('With attractions on, the slow molecules stay close and gather.','stick')]),'s17-sim')}
{cover('s17-cq',check('s17','At 80 K with attractions on, the model\'s nitrogen clumps. Which postulate stops describing it?',['1 · continuous straight-line motion','5 · average kinetic energy and temperature','4 · no forces between the molecules'],True,'C. Slow molecules stay close, and dispersion forces hold them: condensation begins.','C',
  ['The molecules still move. What has changed is that their attractions now matter.','The temperature still sets the average kinetic energy. The new part is the attraction.','Right. Slow molecules stay close, and dispersion forces hold them: condensation begins.']),'check','pcover pchk')}
{cover('s17-cv',card('s17-c1','Real gases','No gas is exactly ideal. Its particles take up some space. They also attract each other.','not ideal'),'card')}
{cover('s17-cv2',card('s17-c2','Condensation','Nitrogen condenses at 77 K (−196 °C) at 1 atm.','77 K'),'card')}
{cover('s17-cv3',rulecard('s17-rule',['The model works best at low pressure and high temperature.']),'rule')}''',
 'The reading\'s §7.1.3: "No gas is exactly ideal. A real gas differs from the model in two ways. Its particles take up some space. They also attract each other. These are the intermolecular forces of Unit 4. In nitrogen they are dispersion forces." '
 '"In room air these differences barely matter. The molecules fill only about 0.06% of the space. They move too fast for weak attractions to hold them. Squeeze a gas hard, and the molecules fill a real share of the space. Then the second postulate fails. Cool it, and slow molecules pull on each other. Then the fourth postulate fails." '
 '"Cooled enough, a gas turns into a liquid. This is condensation. Nitrogen condenses at 77 K (−196 °C) at 1 atm. So the model works best at low pressure and high temperature. It works less well near condensation or at high pressure. For everyday air it works well. Lesson 7.5 measures how well." '
 'The blueprint\'s core interactive "a real gas squeezed and cooled": the reading\'s model has the temperature and the attraction switch; the moving wall of the squeeze is the deck\'s own drawing. The model\'s attraction is a simplified pull, a stand-in for Unit 4\'s dispersion forces (named only). The chip counts the molecules touching a neighbor. The chip shows the count averaged over each second. '
 'Safety (the blueprint\'s 1(C)): pressurized cylinders appear only as simulations; this box is a model. The check is u71-s7. u71-r11 is checkpoint 3. Predict now Q3 is answered on the rule frame.',
 [dict(show=['s17-sim','s17-row','s17-p0'],stage='s17-sim:room/still',focus='s17-sim',note='A model: twelve nitrogen molecules at 300 K, at rest for now.'),
  dict(hide='s17-p0',show='s17-p1',stage='s17-sim:room',note='Room conditions: the molecules are fast and spread out. The model works well.'),
  dict(hide='s17-p1',show='s17-p2',note='Prediction: squeeze the gas hard. Which postulate might stop fitting? Students name a number. The moving wall is the deck\'s drawing.'),
  dict(hide='s17-p2',show='s17-p3',stage='s17-sim:squeeze',note='The wall squeezes the gas into a third of the box. Now the molecules fill a real share of the space. Postulate 2 fails. The prediction\'s answer.'),
  dict(hide='s17-p3',show='s17-p4',note='Prediction: cool the gas to 80 K and switch on attractions. What will the molecules do? Collect two answers.'),
  dict(hide='s17-p4',show='s17-p5',stage='s17-sim:cold',note='At 80 K with attractions off, the gas just slows down. The thermometer reads 80 K.'),
  dict(hide='s17-p5',show='s17-p6',stage='s17-sim:stick',note='With attractions on, the slow molecules stay close and gather; the chip counts the molecules touching a neighbor. The attraction is a simplified pull, a stand-in for Unit 4\'s dispersion forces.'),
  dict(hide=['s17-sim','s17-row'],show=['s17-cq','s17-check'],note='Hands up for A, B or C. The check stands alone.'),
  dict(show='s17-ans',hide='s17-q',cls={'s17-c':'right','s17-check':'done'},note='The question steps back for the answer line. ' + ans_note('C','4, no forces between the molecules. Slow molecules stay close, and dispersion forces hold them: condensation begins.',[('A','1, straight-line motion','the molecules still move; what has changed is that their attractions now matter.'),('B','5, kinetic energy and temperature','the temperature still sets the average kinetic energy; the new part is the attraction.')])),
  dict(hide='s17-cq',show=['s17-cv','s17-c1'],note='No gas is exactly ideal. Its particles take up some space, and they attract each other: the intermolecular forces of Unit 4, in nitrogen dispersion forces.'),
  dict(hide='s17-cv',show=['s17-cv2','s17-c2'],note='Cooled enough, a gas turns into a liquid: condensation. Nitrogen condenses at 77 K (−196 °C) at 1 atm.'),
  dict(hide='s17-cv2',show=['s17-cv3','s17-rule'],note='Students copy the rule card: the model works best at low pressure and high temperature. Predict now Q3 is answered (A). For everyday air it works well; Lesson 7.5 measures how well. Pressurized cylinders appear only as simulations.')]))
# ---------- 18 where the theory came from (wide; no picture: the prediction and the timeline rows; the check alone)
TL = [('1738','Bernoulli: hits on the walls are the pressure'),('1857','Clausius, building on Krönig (1856), puts it on a firm footing'),('1858','Clausius: the mean free path'),
      ('1859 to 1860','Maxwell: the spread of speeds'),('1868 and 1872','Boltzmann extends it')]
# the timeline's five row frames stand from its first press; each row's year and line come one per press
tlr = '\n'.join(f'          <tr><td><span class="tv" data-b="s18-t{k+1}" data-label="timeline row {k+1}">{a}</span></td><td><span class="tv" data-b="s18-t{k+1}">{b}</span></td></tr>' for k, (a, b) in enumerate(TL))
S.append(slide('s18','t-concept wide','Where the theory came from','History','Reading §7.1.3',f'''    <div class="tlcol" id="s18-col">
      {bigcard('s18-pr','Bernoulli had the idea in 1738. How soon did scientists take it up?','predict')}
      <table class="tbl tl" id="s18-tl" data-label="timeline">
        <tbody>
{tlr}
        </tbody>
      </table>
      {card('s18-c1','A century','More than a century. Each step was tested against measurements.','the wait')}
    </div>
{cover('s18-cq',check('s18','Why is the kinetic molecular theory a theory, not a law?',['It has not been tested yet.','It explains gas behavior with a model of moving particles.','It is only a guess about gases.'],True,'B. A law describes a pattern. A theory explains why it happens.','B',
  ['It has been tested for over 150 years. A theory is a well-tested explanation.','Right. A law describes a pattern. A theory explains why it happens.','A scientific theory is supported by many lines of evidence.']),'check','pcover pchk')}
{cover('s18-cv',card('s18-c2','The gas laws','Lessons 7.3 to 7.6 show the gas laws. The five postulates explain each one.','the gas laws'),'card')}''',
 'The reading\'s §7.1.3: "In 1738 Daniel Bernoulli wrote a book called Hydrodynamica. He pictured a gas as many tiny particles. They move fast in all directions. Their hits on the walls are the pressure. Few people paid attention for over a century." '
 '"In 1857 Rudolf Clausius made the theory widely known. He built on a paper by August Krönig from 1856. In 1858 he added the mean free path. It explained why gases mix slowly though their molecules are fast. That is this chapter\'s puzzle." (the driving question of slides 3, 15 and 16). '
 '"James Clerk Maxwell described the spread of speeds. He read his paper in 1859. It was printed in 1860." (read at Aberdeen). "Ludwig Boltzmann built on it in 1868 and 1872." "Many scientists built the theory over more than a century. Each step was tested against measurements. The theory explained gas laws found much earlier. Lessons 7.3 to 7.6 show those laws. The five postulates explain each one." '
 'The bank\'s u71-r12 (who pictured gas pressure as particle hits in 1738?) is said, not asked: Bernoulli, not Maxwell or Boltzmann. The check is u71-s8, its stem cut (call 6); the bank\'s full stem: "Why is the kinetic molecular theory called a theory and not a law?"; its option B in full: "It explains why gases behave as they do, using a model of moving particles." The theory, law and model sentences of §7.1.1 are said on the answer frame, not before the check.',
 [dict(show='s18-pr',note='Prediction: Bernoulli had the idea in 1738. How soon did scientists take it up? Students guess a number of years. Collect three guesses.'),
  dict(show=['s18-tl','s18-t1'],note='1738: Daniel Bernoulli\'s book Hydrodynamica. He pictured a gas as many tiny particles; their hits on the walls are the pressure (postulate 3). Few people paid attention for over a century. The bank\'s u71-r12, said: who in 1738? Bernoulli, not Maxwell or Boltzmann.'),
  dict(show='s18-t2',note='1857: Rudolf Clausius made the theory widely known, building on a paper by August Krönig from 1856. The prediction\'s answer: more than a century.'),
  dict(show='s18-t3',note='1858: Clausius added the mean free path (slide 15). It explained why gases mix slowly though their molecules are fast: this chapter\'s puzzle (slides 3, 15 and 16).'),
  dict(show='s18-t4',note='1859 to 1860: James Clerk Maxwell described the spread of speeds (slide 12). He read his paper at Aberdeen in 1859; it was printed in 1860.'),
  dict(show='s18-t5',note='1868 and 1872: Ludwig Boltzmann built on it.'),
  dict(hide='s18-pr',show='s18-c1',note='More than a century. Many scientists built the theory, and each step was tested against measurements. The prediction steps back: its answer is on the screen.'),
  dict(hide='s18-col',show=['s18-cq','s18-check'],note='Hands up for A, B or C. The check stands alone; the timeline steps back.'),
  dict(show='s18-ans',hide='s18-q',cls={'s18-b':'right','s18-check':'done'},note='The question steps back for the answer line (the 35-word budget). ' + ans_note('B','it explains gas behavior with a model of moving particles. A law describes a pattern; a theory explains it, and this one explains the gas laws.',[('A','not tested yet','it has been tested for over 150 years; a theory is a well-tested explanation.'),('C','only a guess','a scientific theory is supported by many lines of evidence; it explains, while a law describes.')]) + ' The reading\'s §7.1.1, said now: "The kinetic molecular theory is a scientific theory. It explains why gases behave as they do. The gas laws in this unit are scientific laws. A law describes a pattern. It does not say why. The theory is also a model. It makes real gases simpler."'),
  dict(hide='s18-cq',show=['s18-cv','s18-c2'],note='Lessons 7.3 to 7.6 show the gas laws, found much earlier. The five postulates explain each one.')]))
# ---------- 19 I do, we do, you do (t-example: the chart left, an accumulating column right; 6.6's slide 19; on the you do the chart
# steps to 36% and the table takes the column, 64%)
STEPS4 = ['Write what is given, with units.','Pick the equation.','Put in the numbers with matching units.','Check that the answer makes sense.']
YD = [('1. At the same temperature and pressure, helium has the same 3.44 nm spacing. A helium atom is 0.26 nm across. How many diameters apart?',
       f'3.44 nm ÷ {GAP} nm = {GAP} diameters','13.2 diameters. Helium is smaller, so it has more diameters of room.'),
      ('2. A gas is at 27.0 °C. To what °C must it be heated to double its average kinetic energy?',
       f'27.0 + 273.15 = {GAP} K; × 2 = {GAP} K; − 273.15 = {GAP} °C','600.30 K − 273.15 = 327.2 °C. Doubling 27 °C to 54 °C raises the energy only 9%.'),
      ('3. In still air, a scent diffuses about 21.5 cm in 10 minutes. About how far in 40 minutes?',
       f'√4 = {GAP}, so {GAP} × 21.5 cm = {GAP} cm','About 43 cm, twice as far: √4 = 2.')]
ydr = '\n'.join(f'        <tr><td><span class="yq">{q}</span><span class="yfa"><span class="yf" id="s19-f{k+1}">{f}</span><span class="slot ya" data-b="s19-a{k+1}" data-label="answer {k+1}">{a}</span></span></td></tr>' for k, (q, f, a) in enumerate(YD))
S.append(slide('s19','t-example w58','Diffusion and spacing: I do, we do, you do','Practice','Reading §7.1.1, §7.1.2',f'''    <div class="leftcol"><div class="stack">
      {sim('s19-sim','rootChart','A chart of distance against time for ethanol diffusing in still air, the curve x equals the square root of 6 D t rising quickly, then more and more slowly; a point at 10 minutes, 21.5 centimeters; then a point at 1 hour, 52.8 centimeters; on the you do, the axes only.')}
    </div></div>
    <div class="col acc" id="s19-col">
      <div class="card stepscard" id="s19-steps" data-label="steps"><p class="tag">Steps</p><ol class="steps">
''' + '\n'.join(f'        <li><span class="k">{k+1}.</span><span>{b}</span></li>' for k, b in enumerate(STEPS4)) + f'''</ol></div>
      <div class="card ido" id="s19-i" data-label="I do"><p class="tag">I do: 10.0 minutes</p><ol class="isteps">
        <li id="s19-i1" data-label="I do: question">How far does ethanol typically diffuse in still air in 10.0 minutes?</li>
        <li id="s19-i2">{eqline('t = 600 s')}</li>
        <li id="s19-i3">{eqline('6Dt = 6 × 0.129 cm²/s × 600 s = 464.4 cm²')}</li>
        <li id="s19-i4" data-label="I do: answer">{eqline('x = √(464.4 cm²) = 21.5 cm')}</li>
        <li id="s19-i5">About the width of a sheet of paper.</li></ol></div>
      <div class="card ido" id="s19-w" data-label="we do"><p class="tag">We do: 1.00 hour</p><ol class="isteps">
        <li id="s19-w1" data-label="we do: question">Now 1.00 hour. How far does it diffuse?</li>
        <li id="s19-w2">{eqline('6Dt = 6 × 0.129 cm²/s × 3,600 s = 2,786 cm²')}</li>
        <li id="s19-w3" data-label="we do: answer">{eqline('x = √(2,786 cm²) = 52.8 cm')}</li>
        <li id="s19-w4" data-label="six times the time">Six times the time gives only √6 = 2.45 times the distance.</li></ol></div>
      <div class="ydw" id="s19-yd" data-label="you do">
        <div class="qrow" id="s19-yq"><div class="card" data-zoom="none"><p>Show each step with its units.</p></div><div class="timer"></div></div>
        <table class="tbl compact yd ydstack" id="s19-ydt" data-label="you do table"><tbody>
{ydr}
        </tbody></table>
      </div>
    </div>''',
 'The steps card is the deck\'s own, in the reading\'s order of work (Given, Equation, Setup, Check): write what is given, with units; pick the equation; put in the numbers with matching units; check that the answer makes sense. '
 'I do: the reading\'s Finish it (we8), "How far does ethanol typically diffuse in still air in 10.0 minutes?" t = 600 s; √(6 × 0.129 cm²/s × 600 s) = √(464.4 cm²) = 21.5 cm, about the width of a sheet of paper. Its hint: "Keep the 6, and take the square root at the end." '
 'We do: the reading\'s On your own (we9), "How far does ethanol typically diffuse in still air in 1.00 hour?" √(6 × 0.129 cm²/s × 3,600 s) = √2,786 cm² = 52.8 cm. "Six times the time of example 2 gives only √6 = 2.45 times the distance." The chart is the deck\'s own drawing of √(6Dt) with the reading\'s two distances (call 11). '
 'You do (call 7): row 1 is the reading\'s Finish it (we2), helium, 3.44 nm ÷ 0.26 nm = 13.2; its hint "Put the larger length, the spacing, on top." Row 2 is the Finish it (we5), 27.0 °C + 273.15 = 300.15 K; 2 × 300.15 K = 600.30 K; 600.30 K − 273.15 = 327.15 °C, which rounds to 327.2 °C; its hint "Double the kelvin temperature, not the Celsius one." Row 3 is the bank\'s u71-r9 (about 43 cm; its wrong answers about 86 cm, in step with the time, and about 5.4 cm, a quarter). The you-do chart draws the axes only, so it does not show row 3\'s answer. '
 'While circulating, read the units, not only the numbers.',
 [dict(show='s19-steps',stage='s19-sim:start',focus='s19-steps',note='The steps of every task today: write what is given, with units; pick the equation; put in the numbers with matching units; check that the answer makes sense.'),
  dict(show=['s19-i','s19-i1'],stage='s19-sim:start',focus='s19-sim',note='I do: how far does ethanol typically diffuse in still air in 10.0 minutes? Think aloud: step 1, the given: D = 0.129 cm²/s, and the time in seconds.'),
  dict(show=['s19-i2','s19-i3','s19-i4','s19-i5'],stage='s19-sim:ido',note='t = 600 s. 6Dt = 6 × 0.129 cm²/s × 600 s = 464.4 cm². x = √(464.4 cm²) = 21.5 cm, about the width of a sheet of paper. The hint: keep the 6, and take the square root at the end.'),
  dict(hide=['s19-i1','s19-i2','s19-i3'],show=['s19-w','s19-w1'],note='We do: now 1.00 hour. How far does it diffuse? Students say each step before the press: t = 3,600 s, then 6Dt, then the square root. The I-do card shrinks to its result.'),
  dict(show=['s19-w2','s19-w3'],stage='s19-sim:wedo',note='6Dt = 6 × 0.129 cm²/s × 3,600 s = 2,786 cm². x = √(2,786 cm²) = 52.8 cm.'),
  dict(show='s19-w4',note='Six times the time gives only √6 = 2.45 times the distance. The chart shows it: the curve rises more and more slowly.'),
  dict(hide=['s19-steps','s19-i','s19-w'],show=['s19-yd','s19-yq','s19-ydt','s19-f1','s19-f2','s19-f3'],stage='s19-sim:youdo',cls={'s19':'yd'},note='You do: three tasks in the notebook, one per row. Show each step with its units. Each row has a frame. Read the three rows aloud. The chart shows the axes only.'),
  dict(timer=240,label='timer 4 min',note='Four minutes of silent work. Circulate and read the units, not only the numbers. Hints: row 1, put the larger length, the spacing, on top; row 2, double the kelvin temperature, not the Celsius one.'),
  dict(show='s19-a1',hide='s19-f1',note='3.44 nm ÷ 0.26 nm = 13.2 diameters. Helium is smaller, so it has more diameters of room.'),
  dict(show='s19-a2',hide='s19-f2',note='27.0 + 273.15 = 300.15 K; × 2 = 600.30 K; − 273.15 = 327.15 °C, which rounds to 327.2 °C. Doubling 27 °C to 54 °C would raise the energy only 9%.'),
  dict(show='s19-a3',hide='s19-f3',note='About 43 cm, twice as far: √4 = 2. The bank\'s wrong answers: about 86 cm (in step with the time) and about 5.4 cm (a quarter).')]))
# ---------- 20 checkpoint routine
steps = [('Think · 30 s','alone, no talking'),('Talk · 60 s','tell your partner, then listen'),('Write · 90 s','use the sentence frames'),('Self-check','tick each criterion; did you say what the particles do?'),('Compare','read the sample and fix one line')]
sr = '\n'.join(f'        <li id="s20-s{k+1}"><b class="lbl">{a}</b><span>{b}</span></li>' for k,(a,b) in enumerate(steps))
S.append(slide('s20','t-routine','Checkpoint routine','Checkpoint','Objectives 7.1.1 to 7.1.3',f'''    <div class="card prompt"><p>Each checkpoint uses five steps.</p></div>
    {rail('s20')}
    <ol class="steprows">
{sr}
    </ol>''',
 'Routine for slides 21 to 23: think 30 s, talk 60 s, write 90 s, self-check, compare, as 6.6. The self-check adds the thread: "Did you say what the particles do?"',
 [dict(note='Explain that the routine repeats for each question.')]+
 [dict(cls=dict([(f's20-r{j+1}','done') for j in range(k)]+[(f's20-s{j+1}','') for j in range(k)]+[(f's20-r{k+1}','now'),(f's20-s{k+1}','now')]),label=['think','talk','write','self-check','compare'][k],note=n) for k,n in enumerate(['Think: silent, no pencils.','Talk: partner A first, then partner B.','Write: the sentence frames and word bank stay on screen.','Self-check: tick each criterion you met. Did you say what the particles do?','Compare: read the sample answer and fix one line.'])]))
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
          dict(show=f'{p}-check',cls={f'{p}-r3':'done',f'{p}-r4':'now'},note='Students tick each criterion they met and fix one line. Did they say what the particles do?'),
          dict(show=f'{p}-sample',hide=f'{p}-pr',cls={f'{p}-r4':'done',f'{p}-r5':'now'},note='The question steps back for the sample (the 35-word budget). ' + notes[1])]
    return slide(sid,'t-routine',title,'Checkpoint',ref,body,'Routine: think 30 s, talk 60 s, write 90 s, self-check, compare. The question stays on screen until the sample.',fr)
S.append(checkpoint('s21','Checkpoint 1','Objective 7.1.1',
  'A student draws air as particles touching, like a liquid. Explain the error.',
  'Read the question. How far apart are the molecules of air?',
  [f'In air the molecules are about {GAP} diameters apart.',f'They fill only about {GAP} of the space.',f'That is why air can be {GAP}.'],
  ['nine','0.06%','squeezed','empty space','touch'],
  ['about nine diameters apart?','about 0.06% of the space?','mostly empty space, so a gas can be squeezed?'],
  'In air the molecules are about nine diameters apart. They fill only about 0.06% of the space. That is why air can be squeezed.',
  ['Read the prompt aloud. Ask: what do the particles do, and how far apart are they?','Compare with the sample. Reading §7.1.1: the typical spacing is 3.44 nm, about nine times the 0.364 nm diameter of a nitrogen molecule (slide 9); the molecules fill only about 0.06% of the space; this empty space lets a gas be squeezed (slide 8, postulate 2).'],
  '"gas particles touch, just spread out more" (' + mis(1) + ')'))
S.append(checkpoint('s22','Checkpoint 2','Objective 7.1.2',
  'A student says heating a gas makes its particles bigger. Explain the error.',
  'Read the question. What does heating change in the particles?',
  [f'Heated particles keep their {GAP}.',f'On average they move {GAP}.',f'Their average {GAP} rises with the kelvin temperature.'],
  ['size','faster','kinetic energy','slower','bigger'],
  ['the size stays the same?','faster on average?','average kinetic energy ∝ kelvin temperature?'],
  'Heated particles keep their size. On average they move faster. Their average kinetic energy rises with the kelvin temperature.',
  ['Read the prompt aloud. Ask: on slide 10, did the particles grow?','Compare with the sample. Reading §7.1.2: "Heating does not make particles bigger. It makes them faster on average." The average kinetic energy is proportional to the kelvin temperature (postulate 5; slide 10).'],
  '"the particles expand" (' + mis(5) + ' No check tests it; this checkpoint does, call 14.)'))
S.append(checkpoint('s23','Checkpoint 3','Objective 7.1.3',
  'Nitrogen is squeezed hard and cooled until it starts to condense. Which two postulates fail, and why?',
  'Read the question. What changes when the molecules crowd and slow?',
  [f'Postulate {GAP} fails: the molecules fill a real share of the space.',f'Postulate {GAP} fails: slow molecules {GAP} each other.'],
  ['2','4','attract','dispersion forces','space'],
  ['postulate 2: a real share of the space?','postulate 4: held by dispersion forces?'],
  'Postulate 2 fails: the molecules fill a real share of the space. Postulate 4 fails: slow molecules attract each other.',
  ['Read the prompt aloud. Ask: what did the real-gas box do when squeezed, and when cooled with attractions on?','Compare with the sample. The bank\'s u71-r11, written: "Crowded molecules take up a real share of the space, and slow ones are held together by dispersion forces." (slide 17). Its other options, 1 and 3, and 5 (no temperature), are the errors to look for.'],
  '"postulate 5 fails, the gas has no temperature" (the bank\'s third option).'))
# ---------- 24 predictions and exit ticket
def pa(p, n, q, letter, right, reason, lab, extra=''):
    # the slide-4 stem is said, not shown (q=None): each answer card stays inside the 35-word budget with the hands-up line
    qp = f'<p class="q">{q}</p>' if q else ''
    return f'''      <div class="card check done" id="{p}" data-label="{lab}" data-mode="none"><p class="tag">Question {n}</p>{qp}<ol class="opts" data-lay="row"><li class="opt right"><b>{letter}</b><span>{right}</span></li></ol>{extra}<p class="reason">{reason}</p></div>'''
SELF = ['air currents carry it','about ten days by diffusion','a zig-zag of collisions','billions of collisions a second']
BANK24 = ['collision','mean free path','zig-zag','diffusion','√(6Dt)','days','air currents','postulate']
S.append(slide('s24','t-routine t-exit','Predictions and exit ticket','Exit ticket','Objectives 7.1.1 to 7.1.3',f'''    <div class="stack">
      <div class="phaseA" id="s24-A" data-label="answers">
        <div class="stack">
{pa('s24-p1',1,Q1,'B',QO1[1],'About nine diameters apart: they fill well under 1% of the space.','answer 1')}
{pa('s24-p2',2,None,'C',QO2[2],'A wide spread of speeds. The temperature sets their average kinetic energy.','answer 2')}
{pa('s24-p3',3,Q3,'A',QO3[0],'Then the molecules are far apart and fast.','answer 3')}
        </div>
        <p class="handsup">Hands up if you predicted this.</p>
      </div>
      <div class="phaseB" id="s24-B" data-label="exit ticket">
        <div class="card prompt reg dq"><p>{DQ}</p></div>
        <ol class="rail"><li id="s24-r1">Claim</li><li id="s24-r2">Evidence</li><li id="s24-r3">Reasoning</li><li id="s24-r4">Self-check</li><li id="s24-r5">Sample</li></ol>
        <div class="rt-main">
          <div class="acc">
            <div class="card phase" id="s24-fr" data-label="claim"><p class="tag">Write</p><ol class="frames">
              <li id="s24-f1">The scent crosses the room in minutes because {GAP}.</li>
              <li id="s24-f2" data-label="evidence">The numbers show that diffusion alone would take {GAP}.</li>
              <li id="s24-f3" data-label="reasoning">Air molecules move fast, but each one {GAP}.</li>
              <li id="s24-f4">Because of these collisions, diffusion through still air {GAP}.</li>
            </ol>
            <p class="bank" id="s24-bank"><b>Word bank:</b> ''' + ' '.join(f'<span>{b}</span>' for b in BANK24) + f'''</p></div>
            <div class="card" id="s24-check" data-label="self-check"><p class="tag">Self-check: did you write</p><p class="chips">{''.join(f'<span class="chip"><span class="line">{c}</span></span>' for c in SELF)}</p></div>
            <div class="card reg" id="s24-sample" data-label="sample: claim and evidence"><p class="tag">Sample: claim and evidence</p><p>The scent crosses the room in minutes because air currents carry it. The numbers show that diffusion alone would take about ten days.</p></div>
            <div class="card reg" id="s24-sample2" data-label="sample: reasoning"><p class="tag">Sample: reasoning</p><p>Air molecules move fast, but each one collides billions of times a second. Because of these collisions, diffusion through still air is slow.</p></div>
          </div>
          <div class="timer"></div>
        </div>
      </div>
    </div>''',
 'Predictions from slide 4 come back first; students check their letters. Each reason is the anticipation guide\'s own feedback, cut: ag1 "In air at 25 °C and 1 atm the typical spacing between molecules is about 9 diameters, so they fill well under 1% of the space."; ag2 "The particles of a sample move at many different speeds. The temperature measures their average kinetic energy."; ag5 "Their molecules are then far apart and fast, so their own volume and their attractions matter very little." '
 'Then the CER exit ticket on the driving question, which stays on screen throughout. The four frames are the reading\'s own starters (its Summarize: "Answer the driving question in 3 to 4 sentences."), in claim, evidence and reasoning order; the bank is the reading\'s. Collect the exit tickets.',
 [dict(show=['s24-A','s24-p1'],note='Question 1 again: how close together are the molecules of air? Answer 1: B, far apart, with mostly empty space between. About nine diameters apart: they fill well under 1% of the space (slide 9). Hands up if you predicted it. Compare with the counts from slide 4.'),
  dict(hide='s24-p1',show='s24-p2',note='Read question 2 again (the stem is said, not shown: the 35-word budget): in nitrogen at one temperature, do all the molecules move at the same speed? Answer 2: C, no: some move slowly and some move fast. A wide spread of speeds; the temperature sets their average kinetic energy (slide 12).'),
  dict(hide='s24-p2',show='s24-p3',note='Question 3 again: real gases are not perfect; when do they act most like the model? Answer 3: A, at low pressure and high temperature. Then the molecules are far apart and fast, so their own volume and their attractions matter very little (slide 17).'),
  dict(hide='s24-A',show=['s24-B','s24-fr','s24-f1'],cls={'s24-r1':'now'},note='Exit ticket on the driving question. Claim first: why does the scent cross the room in minutes?'),
  dict(show='s24-f2',cls={'s24-r1':'done','s24-r2':'now'},note='Evidence: the numbers. Diffusion alone across 8 m would take about ten days (slide 16).'),
  dict(show=['s24-f3','s24-f4'],cls={'s24-r2':'done','s24-r3':'now'},timer=180,label='write 3 min',note='Reasoning: what do the particles do? Fast, but a zig-zag of collisions, billions a second (slide 15). Three minutes of writing.'),
  dict(show='s24-check',cls={'s24-r3':'done','s24-r4':'now'},note='Self-check with the four chips: air currents carry it; about ten days by diffusion; a zig-zag of collisions; billions of collisions a second.'),
  dict(show='s24-sample',cls={'s24-r4':'done','s24-r5':'now'},note='Compare the claim and the evidence with the sample.'),
  dict(hide=['s24-fr','s24-check','s24-sample'],show='s24-sample2',note='Compare the reasoning with the sample; the second card replaces the first (the 35-word budget). Collect the tickets.')]))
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
 [dict(cls=dict([(f's25-t{j+1}','') for j in range(k)]+[(f's25-t{k+1}','now')]),label=f'target {k+1}',note=f'Fingers for target 7.1.{k+1}. Note who shows 1 and point to the review slides.') for k in range(3)]))
# ---------- 26 next
S.append(slide('s26','t-summary tnext','Next','Next','Missions 7.1',f'''    <div class="mrow m3">
      <div class="mission card">{use('ic-m1','Icon: an observation card matched to a postulate number','',vb='0 0 160 120')}<b>Match the postulates</b><span>6 observations</span></div>
      <div class="mission card">{use('ic-m2','Icon: a thermometer and a fast particle','',vb='0 0 160 120')}<b>Energy and speed</b><span>4 cases</span></div>
      <div class="mission card">{use('ic-m3','Icon: scent particles in a box and two nitrogen molecules held close','',vb='0 0 160 120')}<b>Diffusion and real gases</b><span>4 cases</span></div>
    </div>
    <div class="card"><p class="big">Next: Lesson 7.2 uses the third postulate to explain gas pressure.</p></div>''',
 'Missions for Lesson 7.1: Match the postulates (the postulate sorter, the blueprint\'s core interactive: six everyday observations, each matched to the postulate that explains it; plan call 20), Energy and speed (4 cases: Warming the air; Helium and air; Hydrogen and oxygen; Doubling the energy), Diffusion and real gases (4 cases: One hour of still air; Two meters by diffusion; Nitrogen at 200 bar; Nitrogen becomes a liquid). '
 'The reading\'s Next: "Missions for Lesson 7.1: Match the postulates, Energy and speed, and Diffusion and real gases. Lesson 7.2 then uses the third postulate to explain gas pressure." (shortened to one line).',
 [dict(note='Point to the three missions. Next: Lesson 7.2 uses the third postulate to explain gas pressure.')]))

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
assert abs(P1 - 46.5) < 1e-9 and abs(P2 - 46.5) < 1e-9, (P1, P2)
# the slide mentions per note and text (xcheck's regex) for the registry's "mentions", printed for build checks
print('slides:', len(S))
