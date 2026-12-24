# Generates slides.html: the 23 slides of Lesson 7.2, Gas pressure (workshop/plan/7-2.md revision 2, section 5; brief 01 section B).
# Run by build.py 7 2. Helpers copied and adapted from parts/lessons/7-1/gen_slides.py (7.1's pattern; lessons never import each
# other).
# Each animation is placed only in the rooms the scratch bench proved for its stage (gen_scratch.py ROOMS): the hook (pin still,
# push); the launch with its band (can start to crush); a wide concept slide's picture over its band b<C><M> (C caption-row lines, M
# model-caption lines: pin area b10, card b20, the can's cutaway b11, the box b22, the barometer b21 and its places b12, the manometer
# b21, the tire gauge b21); beside the 691 px side column (slide 6's rule card beside pin push); slide 14's summary column; slide 16's
# picture column (58 : 42; on the you do the gauge steps back and the table takes the whole width). A card, a rule card, a prediction
# with no picture or a check covers the picture area (pcover; a check pchk), one at a time, as 7.1 covered its pictures.
import json, os, re, html as H
OUT = os.path.join(os.path.dirname(__file__), 'slides.html')
def js(v): return json.dumps(v, ensure_ascii=False)
# minutes per frame (RULES 9: about 0.25 per reveal, a check and a rule card about a minute each, timers at least their minutes); each
# slide sums to the plan's minutes (B11); budget.json holds the sums (period 1 46.25, period 2 26.75)
TIMES = {
 's01':[0.5], 's02':[0.25,0.5,0.5,0.75], 's03':[0.25,0.25,0.25,0.5,0.25,0.5,1.5], 's04':[0.5,0.75,0.75], 's05':[0.5,0.75,0.75,0.5],
 's06':[1.0,0.25,0.25,0.25,0.75,0.25,0.25,1.0,0.5], 's07':[0.5,0.25,1.0,0.25,0.25,1.0,0.5,0.25,0.25,0.25,0.25,0.25],
 's08':[0.5,0.25,1.0,0.5,0.25,1.0,0.25,0.75], 's09':[0.25,0.25,1.0,0.5,0.25,1.0,0.5], 's10':[0.25,0.5,0.25,1.0,0.5,1.0,0.5],
 's11':[0.25,0.25,0.25,1.0,0.25,0.25,1.0,0.25,0.25], 's12':[0.25,1.0,0.25,0.75,1.0,0.5,0.25], 's13':[0.25,0.25,0.25,0.25,0.25,1.0,0.25,1.0,0.25],
 's14':[0.5,0.5,1.5], 's15':[0.25,1.5,0.25,0.25,0.25], 's16':[0.25,0.25,0.5,0.5,0.5,0.25,0.5,3.0,0.25,0.25,0.25], 's17':[0.5,0.1,0.1,0.1,0.1,0.1],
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
            f['show'] = sorted(f['show'], key=lambda i: bool(re.search(r'-(sim\d?|row\w?|side|cv\d?|cq|tl|col|lc|pc)$', i)))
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
# a quantity never breaks across lines on screen: a number and its unit joined with a non-breaking space (6.x; "mm Hg" kept whole),
# an operator kept with the number after it; then the exponents as <sup> (B12: 6.3's sup-gap rule; m², cm², 10²³)
SUPD = '⁰¹²³⁴⁵⁶⁷⁸⁹⁻'
UNITS = r'N/m²|m²|cm²|mm Hg|mm|cm|m|km|ft|N|kPa|Pa|torr|atm|bar|psi|kg|°C|K|nm|px|s|min|molecules|billion|times'
def nb_text(t):
    t = t.replace('mm Hg', 'mm&nbsp;Hg')
    t = re.sub(rf'([\d{SUPD}]\.?) ({UNITS.replace("mm Hg", "mm&nbsp;Hg")})(?![\w/²³])', r'\1&nbsp;\2', t)
    t = re.sub(r'(\S) ([÷×−=+/]) ([\d(√])', r'\1&nbsp;\2&nbsp;\3', t)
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
    per = '1' if int(sid[1:]) <= 14 else '2'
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
# own numbers (sims-72 captions(): p.simcap[data-cap][data-k]); a zoom unit of its own
def mcaps(host, ks, i):
    return ''.join(f'<p class="simcap lbl" id="{i}-m{k}" data-cap="{host}" data-k="{k}" data-label="model caption" data-zoom="caption"></p>' for k in ks)
def band(bid, cls, caps=(), host=None, ks=(0,)):
    # a band under a wide slide's picture, as the bench built it (gen_scratch.py band()): the frame's caption rows (44 px), then the
    # model caption line (34 px)
    cs = ''.join(f'\n      <p class="caprow{(" " + c) if c else ""}" id="{i}" data-label={js(lab)}>{t}</p>' for i, t, lab, c in caps)
    st = f'<div class="stack">{cs}\n    </div>' if caps else ''
    ms = mcaps(host, ks, bid) if host else ''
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
def watch(i, lines, line, tag='Watch'):
    # a worked example on a cover (RULES 6): its question said, one step per line (eqline), then its check line
    return (f'<div class="card rule reg wk" id="{i}" data-label="watch"><p class="tag">{tag}</p>' + ''.join(f'<p class="big wl">{eqline(x)}</p>' for x in lines)
            + f'<p class="big wline">{line}</p></div>')
GAP = '<span class="gap"></span>'
def chips(xs): return '<p class="chips">' + ''.join(f'<span class="chip"><span>{c}</span></span>' for c in xs) + '</p>'
def bank(xs): return '<p class="bank"><b>Word bank:</b> ' + ' '.join(f'<span>{b}</span>' for b in xs) + '</p>'
# the blueprint's misconceptions and their corrections (lesson sheet; the blueprint's words), for the notes
MIS = {1: ('"The cold gas inside the can pulls its walls in."', '"A gas cannot pull. The steam condenses, so almost nothing pushes outward, and the air outside pushes the walls in."'),
       2: ('"The air is too light to push hard on anything."', '"Air at 1 atm pushes about 10 N on every square centimeter, more than a thousand newtons on a 10 cm square card."'),
       3: ('"A barometer reads the same everywhere."', '"At Guadalupe Peak less air lies above, so it holds the mercury about 549 mm high instead of about 760 mm."'),
       4: ('"The mm Hg and the torr are two very different units."', '"1 atm is exactly 760 torr, and 1 torr equals 1 mm Hg to better than one part in a million."'),
       5: ('"A gauge that reads zero means the tire has no air in it."', '"A gauge reads the pressure above the air outside. A flat tire still holds air at about 1 atm."')}
def mis(n): return f'Misconception {n} (the blueprint): {MIS[n][0]} Its correction: {MIS[n][1]}'
SAFE1C = '"mercury appears only in drawings, sealed containers are never heated, and pressurized cylinders appear only as simulations."'
DEMO = ('The demonstration, if the teacher runs it: goggles on; tongs for the hot can; a spoonful of water, no more; the can stays open while it heats; '
        'students watch from a distance; never heat a sealed can.')
HG = 'Mercury is toxic, and its vapor harms the nerves (U.S. EPA), so mercury appears only in drawings; school labs use sealed electronic sensors.'

# the word, legend and mission icons (lesson sprite, new). Colors as the legend and plan section 3: the gas discs in the reading's colors
# with their --ink outline (steam's inner ring too), the pushes --ink arrows, pressures --an, mercury --metal, glass --ink, neutral
# drawings --card2 and --ink
DISC = lambda x, y, r, k: (f'<circle cx="{x}" cy="{y}" r="{r}" class="f-{k} k-ink" stroke-width="3"/>' +
                           (f'<circle cx="{x}" cy="{y}" r="{r*0.55:.1f}" fill="none" class="k-ink" stroke-width="2.5"/>' if k == 'steam' else ''))
ARROW = lambda x, y0, y1: f'<path d="M{x} {y0}V{y1-14}" class="k-ink" stroke-width="6" stroke-linecap="round"/><path d="M{x-11} {y1-16}h22l-11 16Z" class="f-ink"/>'
SPRITE = '''<svg class="sprite" aria-hidden="true" style="position:absolute;width:0;height:0;overflow:hidden"><defs>
<symbol id="ic-next" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M48 30v40l32-20Z" class="f-acc"/></symbol>
<symbol id="ic-back" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M72 30v40L40 50Z" class="f-acc"/></symbol>
<symbol id="ic-blank" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><rect x="34" y="30" width="52" height="34" rx="4" class="f-ink"/><path d="M52 74h16" class="k-ink" stroke-width="5" stroke-linecap="round"/></symbol>
<symbol id="ic-start" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M30 34v-8h10M90 34v-8H80M30 66v8h10M90 66v8H80" fill="none" class="k-acc" stroke-width="5" stroke-linecap="round"/><path d="M52 38v24l20-12Z" class="f-acc"/></symbol>
<symbol id="ic-pres" viewBox="0 0 160 120"><rect x="14" y="78" width="132" height="30" rx="6" class="f-card2 k-ink" stroke-width="3"/>''' + ARROW(44, 10, 76) + ARROW(80, 10, 76) + ARROW(116, 10, 76) + '''</symbol>
<symbol id="ic-atm" viewBox="0 0 160 120"><path d="M8 104h144" class="k-ink" stroke-width="5" stroke-linecap="round"/>''' + DISC(30, 30, 9, 'n2') + DISC(72, 18, 9, 'n2') + DISC(52, 62, 9, 'n2') + DISC(94, 50, 9, 'n2') + DISC(30, 86, 9, 'n2') + DISC(76, 88, 9, 'n2') + ARROW(130, 14, 100) + '''</symbol>
<symbol id="ic-baro" viewBox="0 0 160 120"><rect x="34" y="84" width="92" height="28" rx="4" class="f-metal k-ink" stroke-width="3"/><rect x="66" y="40" width="28" height="56" class="f-metal"/><path d="M66 96V18a14 14 0 0 1 28 0v78" fill="none" class="k-ink" stroke-width="4"/><path d="M34 84v-6M126 84v-6" class="k-ink" stroke-width="3"/></symbol>
<symbol id="ic-mano" viewBox="0 0 160 120"><circle cx="30" cy="40" r="24" class="f-card2 k-ink" stroke-width="3"/><path d="M54 40h22v46a26 26 0 0 0 52 0V12" fill="none" class="k-ink" stroke-width="16" stroke-linejoin="round"/><path d="M54 40h22v46a26 26 0 0 0 52 0V12" fill="none" class="k-card2" stroke-width="10" stroke-linejoin="round"/><path d="M76 70v16a26 26 0 0 0 52 0V52" fill="none" class="k-metal" stroke-width="10"/></symbol>
<symbol id="ic-gauge" viewBox="0 0 160 120"><path d="M48 104h64" class="k-ink" stroke-width="5" stroke-linecap="round"/><path d="M80 104V96" class="k-ink" stroke-width="8"/><circle cx="80" cy="54" r="42" class="f-card2 k-ink" stroke-width="4"/><path d="M50 82l6-6M44 54h8M50 26l6 6M80 14v8M110 26l-6 6M116 54h-8M110 82l-6-6" class="k-ink" stroke-width="4" stroke-linecap="round"/><path d="M80 54L101 31" class="k-an" stroke-width="6" stroke-linecap="round"/><circle cx="80" cy="54" r="6" class="f-an"/></symbol>
<symbol id="ic-abs" viewBox="0 0 160 120"><path d="M30 8v100h110" fill="none" class="k-ink" stroke-width="4" stroke-linecap="round"/><rect x="62" y="70" width="44" height="38" class="f-an" fill-opacity="0.25"/><rect x="62" y="70" width="44" height="38" fill="none" class="k-an" stroke-width="3"/><rect x="62" y="22" width="44" height="48" class="f-an"/><path d="M22 108h14" class="k-ink" stroke-width="4"/></symbol>
<symbol id="ic-m1" viewBox="0 0 160 120"><path d="M8 108l46-62 22 26 24-40 52 76Z" class="f-card2 k-ink" stroke-width="3" stroke-linejoin="round"/><rect x="18" y="86" width="40" height="18" rx="3" class="f-metal k-ink" stroke-width="2.5"/><rect x="31" y="46" width="14" height="46" class="f-metal"/><path d="M31 92V22a7 7 0 0 1 14 0v70" fill="none" class="k-ink" stroke-width="3"/></symbol>
<symbol id="ic-m2" viewBox="0 0 160 120"><rect x="56" y="44" width="48" height="32" rx="8" class="f-card2 k-ink" stroke-width="3"/><path d="M56 60H24M104 60h32M80 44V20M80 76v24" class="k-an" stroke-width="5" stroke-linecap="round"/><path d="M20 52l-10 8 10 8M140 52l10 8-10 8M72 22l8-12 8 12M72 98l8 12 8-12" fill="none" class="k-an" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="ic-m3" viewBox="0 0 160 120"><circle cx="54" cy="56" r="40" class="f-card2 k-ink" stroke-width="4"/><path d="M54 56L76 36" class="k-an" stroke-width="6" stroke-linecap="round"/><circle cx="54" cy="56" r="6" class="f-an"/><path d="M110 108h44" class="k-ink" stroke-width="4"/><rect x="118" y="76" width="28" height="32" class="f-an" fill-opacity="0.25"/><rect x="118" y="76" width="28" height="32" fill="none" class="k-an" stroke-width="3"/><rect x="118" y="36" width="28" height="40" class="f-an"/></symbol>
</defs></svg>'''

S = []
DQ = 'A hot, empty soda can is turned upside down into cold water. Why does it crumple the instant it goes in?'
DQREAD = '"Why does a hot, empty soda can crumple the instant it is turned upside down into cold water?"'
DQSCENE = '"A teacher heats a spoonful of water in an empty soda can until steam pours out, then turns it upside down into cold water."'
# ---------- 1 cover
S.append(slide('s01','t-cover','Gas pressure','Lesson 7.2','Reading §7.2',f'''    <div class="card dq reg"><p class="tag">Driving question</p><p>{DQ}</p></div>
    <div class="r800">
      <div class="key">{use('ic-next','Next button')}<b>Next</b><span>next step</span></div>
      <div class="key">{use('ic-back','Back button')}<b>Back</b><span>one step back</span></div>
      <div class="key">{use('ic-blank','Blank button')}<b>Blank</b><span>zoom part by part<br>twice fast: blank</span></div>
      <div class="key">{use('ic-start','Start button')}<b>Start</b><span>full screen</span></div>
    </div>''',
 '<b>Driving question.</b> The reading\'s and the blueprint\'s question, ' + DQREAD + ' (17 words), is split on screen into two sentences of 14 words or fewer with its words and meaning kept (plan call 3). The blueprint\'s scene: ' + DQSCENE + ' Slide 3 shows the scene; slide 8 answers it; the exit ticket (slide 21) argues it. '
 '<b>Order.</b> Unit 7\'s second lesson: 7.1 the model of moving particles; 7.2 pressure; 7.3 and 7.4 two quantities fixed; 7.5 all four quantities; 7.6 mixtures of gases. This deck assumes 7.1\'s five postulates: postulate 3, pressure from wall collisions, returns on slide 7. '
 '<b>Pacing.</b> One and a half periods. Period 1 (slides 1 to 14, about 46 minutes) teaches all three objectives: pressure as force on an area and from collisions, the can (7.2.1); the barometer, units and the manometer (7.2.2); gauge and absolute pressure and altitude (7.2.3); it ends with the one-picture summary. '
 'Period 2 runs slides 15 to 23 in about 27 minutes (warm-up; I do, we do, you do; the checkpoints; the predictions and the exit ticket; the rating; Next), then the three missions fill the rest of the period. If period 1 runs long, slide 13 can move to period 2 after the warm-up. '
 '<b>Models.</b> The particle box is a model: flat, slowed down, its nitrogen molecules drawn larger than real ones and closer than in air; its caption prints how much it is slowed and how much larger the molecules are drawn, and ends "Colors are a code." Its hits are on-screen counts, never air\'s. '
 'The can\'s cutaway is a sketch, its particles drawn far larger and far fewer; the barometer and the manometer are drawings; the pressures at the four Texas places come from the U.S. Standard Atmosphere, 1976, a model of average conditions, not a weather reading. '
 '<b>Safety for the whole deck</b> (the blueprint\'s 1(C)): ' + SAFE1C + ' The can is a teacher demonstration, shown here as a drawing: goggles and tongs, a spoonful of water, the can open while it heats, students at a distance. 7.2 runs no student lab and shows no reaction, so no status badge appears. '
 '<b>Honors.</b> The reading\'s Honors box ("Why mercury, not water?") is in slide 9\'s notes only: never on screen, never assessed. '
 '<b>Out of core, never shown:</b> the shorthand name for standard conditions (always the temperature and pressure in full), the gas laws as equations, pressure under water as a formula, and the formula of the standard atmosphere (its numbers are shown, never its equations). '
 '<b>Sources.</b> OpenStax Chemistry 2e 9.1; NIST SP 811 B.8 (the unit factors); Museo Galileo and MacTutor on Torricelli and Viviani; the Vanderbilt and UC Davis collapsing-can demonstrations; the NIST WebBook for water\'s vapor pressure; the U.S. Standard Atmosphere, 1976; the National Park Service on Guadalupe Peak; McDonald Observatory; the U.S. EPA on mercury. '
 '<b>Clicker.</b> Logitech R800: Next = PageDown, Back = PageUp (while zoomed: exit the zoom), Start/stop = F5 then Escape, Blank = period. Blank zooms one part of the slide per press, animation first; '
 'the press after the last part exits; two fast presses on an unzoomed slide blank the screen. Mouse: click an option to mark it right or wrong; click the slide number or the section label for the slide list. '
 'Laptop: N notes, O overview, T theme, Ctrl+P run-sheet.',
 [dict(note='One and a half periods. Read the driving question aloud; students copy it. Show the four clicker buttons once, so a zoom or a blank screen is on purpose.')]))
# ---------- 2 hook: a pushpin (the reading's own example of P = F/A; no gas; plan call 4)
HL = [('A pushpin. Your thumb pushes on its wide, flat head.', None), ('Why does the point go into the board, but not into your thumb?', 'predict'),
      ('Press. The point sinks into the board.<br>Your thumb feels only a gentle push.', 'press')]
S.append(slide('s02','t-hook','A pushpin','Hook','Reading §7.2.1 (an everyday push)',f'''    {sim('s02-sim','pin','A pushpin from the side, a drawing: a thumb on its wide, flat head and its point on a board; then an arrow presses the thumb down and the point sinks into the board.')}
    <div class="stack card band">
''' + '\n'.join(f'      <p class="line" id="s02-l{k}"{(" data-label=" + js(l)) if l else ""}>{t}</p>' for k, (t, l) in enumerate(HL)) + '''
      <div class="anl" id="s02-an" data-label="an everyday puzzle"><p class="tag">An everyday puzzle</p><p class="anlt">One push, two very different results.<br>Something besides the push must matter.</p></div>
    </div>''',
 'No gas yet: the reading\'s own example of pressure (§7.2.1: "Think of a pushpin. Your thumb pushes on the wide head. The same push lands on the tiny point. So the point has a high pressure. It goes into the board."). '
 'The prediction is open on purpose: collect ideas ("the point is sharp", "the board is soft") and leave them open. Slide 6 answers it with pressure, P = F/A: the same push on a tiny area gives a high pressure. '
 'The thread of the deck starts here: what pushes, and what pushes back?',
 [dict(show='s02-l0',stage='s02-sim:still',focus='s02-sim',note='A pushpin from the side. Your thumb pushes on its wide, flat head; the point rests on a board.'),
  dict(hide='s02-l0',show='s02-l1',note='Prediction: why does the point go into the board, but not into your thumb? Collect three ideas, such as "the point is sharp" or "the board is soft". Do not judge.'),
  dict(hide='s02-l1',show='s02-l2',stage='s02-sim:push',note='Press. The point sinks into the board, and your thumb feels only a gentle push. Ask: was the push on the thumb and on the board the same push?'),
  dict(hide='s02-l2',show='s02-an',note='An everyday puzzle: one push, two very different results. Something besides the push must matter. Leave it open; slide 6 answers it.')]))
# ---------- 3 launch: the collapsing can (a drawing of the teacher demonstration)
LL = [('A teacher puts a little water in an empty soda can.', None), ('The can is heated until steam pours out.', 'heat'),
      ('With tongs, the teacher turns it upside down into cold water.', 'flip'), ('You know it crumples. Would it crumple if heated with no water inside?', 'predict'),
      ('With a loud crack, the can caves in. The tongs only held it. Nothing else touched it but the water and the air.', 'into the water')]
# each line at most two lines at 56 px: the band's stack keeps the height of its tallest line, and the scene needs the room above it
# (the bench's launch band is two lines), so the flip and its prediction take two presses
S.append(slide('s03','t-launch','The collapsing can','Launch','Reading §7.2 opener',f'''    {sim('s03-sim','can','A drawing of a teacher demonstration: an empty soda can with a little water stands on a hot plate beside a dish of cold water; the can heats until steam pours out; tongs turn it upside down into the cold water; it caves in.')}
    <div class="card band fband" id="s03-band"><div class="stack">
''' + '\n'.join(f'      <p class="line" id="s03-l{k}"{(" data-label=" + js(l)) if l else ""}>{t}</p>' for k, (t, l) in enumerate(LL)) + f'''
    </div>
    {mcaps('s03-sim', [0], 's03-band')}</div>
    <div class="card dq reg" id="s03-dq" data-label="driving question"><p>{DQ}</p></div>
    <div class="qrow" id="s03-st" data-label="write 60 s"><div><ol class="frames"><li>I think the can caves in because {GAP}.</li></ol>{bank(["steam","cold water","inside","outside","air"])}</div><div class="timer"></div></div>''',
 'The reading\'s opener: "A teacher puts a little water in an empty soda can. The can is heated until steam comes out. Then the teacher turns it upside down into cold water, using tongs. With a loud crack, the can caves in. The tongs only held it. Nothing else touched it but the water and the air." The blueprint\'s long driving question: ' + DQREAD + ' Its scene: ' + DQSCENE + ' '
 'The deck shows a drawing of the demonstration. ' + DEMO + ' If the teacher runs it live, the can goes on the hot plate at the start of class, so that it steams by this slide. '
 'The cover already says the can crumples, so the prediction asks what slide 8\'s last card answers: a can heated with no water in it is not crushed. Collect the no-water predictions and leave them open. '
 'The starter and its bank are the deck\'s own; the reading\'s four starters belong to the exit ticket (slide 21). Do not resolve the question here. Listen for "the cold gas pulls the walls in" and "the vacuum sucks it in" (' + mis(1) + ') The answer comes on slide 8.',
 [dict(show='s03-l0',stage='s03-sim:start',focus='s03-sim',note='A teacher puts a little water in an empty soda can, on a hot plate, beside a dish of cold water. The caption says it: a drawing of a teacher demonstration. Goggles and tongs, a spoonful of water, the can open while it heats.'),
  dict(hide='s03-l0',show='s03-l1',stage='s03-sim:heat',note='The can is heated until steam pours out of its opening. The can stays open: a sealed can is never heated.'),
  dict(hide='s03-l1',show='s03-l2',stage='s03-sim:flip',note='With tongs, the teacher turns it upside down into the cold water.'),
  dict(hide='s03-l2',show='s03-l3',note='Prediction: you know it crumples. Would it crumple if heated with no water inside? Hands up for yes, then no. Count; do not judge.'),
  dict(hide='s03-l3',show='s03-l4',stage='s03-sim:crush',note='With a loud crack, the can caves in, in an instant. The tongs only held it; nothing else touched it but the water and the air. Ask: so what pushed the walls in?'),
  dict(hide=['s03-sim','s03-band'],show='s03-dq',note='Read the driving question. Students copy it at the top of the notebook page.'),
  dict(show='s03-st',timer=60,note='Sixty seconds with the starter and the word bank. Collect two answers; do not correct. Listen for "the cold gas pulls the walls in" and "the vacuum sucks it in" (misconception 1). Slide 8 answers the question; the exit ticket (slide 21) argues it.')]))
# ---------- 4 predict now (the reading's anticipation guide ag2, ag4, ag3 as A, B or C; plan call 13)
def pq(p, n, q, opts, lab):
    o = ''.join(f'<li class="opt"><b>{l}</b><span>{t}</span></li>' for l, t in zip('ABC', opts))
    return f'      <div class="card check" id="{p}" data-label="{lab}" data-mode="pick"><p class="tag">Question {n}</p><p class="q">{q}</p><ol class="opts col1" data-lay="col">{o}</ol></div>'
Q1 = 'How hard does the air push on 1 square centimeter of your skin?'
Q2 = 'Are the mm Hg and the torr very different units?'
Q3 = 'Where does a mercury barometer stand lower: Galveston or Guadalupe Peak?'
QO1 = ['Almost not at all: air is too light.', 'About 10 newtons: a 1 kg bag of sugar.', 'About 100 newtons: a 10 kg bag.']
QO2 = ['Yes: a torr is about ten times larger.', 'Yes: the torr is used only for vacuums.', 'No: they are equal for all practical purposes.']
QO3 = ['Lower at Guadalupe Peak', 'The same at both', 'Lower at Galveston']
S.append(slide('s04','t-routine pn','Predict now','Predict','Reading §7.2 Before you read',f'''    <div class="scale lbl"><span>A = 1 finger</span><span>B = 2 fingers</span><span>C = 3 fingers</span></div>
    <div class="pnq">
      <div class="stack top">
{pq('s04-q1',1,Q1,QO1,'question 1')}
{pq('s04-q2',2,Q2,QO2,'question 2')}
{pq('s04-q3',3,Q3,QO3,'question 3')}
      </div>
    </div>''',
 'No answers on this slide. Students keep their letters; slide 21 returns all three answers. The questions are the reading\'s anticipation guide statements ag2, ag4 and ag3 as A, B or C, one per objective; their options are the deck\'s own (the guide has statements only). '
 'The units are written in words here, because slide 6 first defines newtons and the square centimeter. ag1 ("An empty soda can is crushed in cold water because the cold gas inside pulls its walls in.") is the driving question itself, collected on slide 3; ag5 ("A tire gauge that reads zero means the tire has no air in it.") is slide 12\'s check (u72-s7). '
 'Where the answers come: Q1 on slide 6\'s skin card, Q2 on slide 10, Q3 on slide 13.',
 [dict(show='s04-q1',note='Hands up: one finger A, two B, three C. Count and write the counts on the board. Do not react. A mouse click on an option only highlights it; there is no grading on this slide. Listen for "air is too light to push" (misconception 2).'),
  dict(hide='s04-q1',show='s04-q2',note='Count hands. Listen for "a torr is much bigger than a mm Hg" (misconception 4).'),
  dict(hide='s04-q2',show='s04-q3',note='Count hands. Listen for "a barometer reads the same everywhere" (misconception 3). Keep the three counts for slide 21.')]))
# ---------- 5 targets and words
W = [('ic-pres','pressure','presión','the force on a surface divided by its area: P = F/A'),
     ('ic-atm','atmospheric pressure','presión atmosférica','the pressure of the air around us, from the weight of the air above'),
     ('ic-baro','barometer','barómetro','an instrument that measures the pressure of the air'),
     ('ic-mano','manometer','manómetro','a U-tube of liquid that compares a gas\'s pressure with another pressure'),
     ('ic-gauge','gauge pressure','presión manométrica','a gas\'s pressure above the air outside: what a tire gauge shows'),
     ('ic-abs','absolute pressure','presión absoluta','the whole pressure of a gas, measured from zero, a perfect vacuum')]
WIC = {'ic-pres':'three arrows pushing down on a block','ic-atm':'air particles above the ground and an arrow pushing down','ic-baro':'a closed glass tube of mercury standing in a dish of mercury',
       'ic-mano':'a flask joined to a U-tube with mercury in its bend','ic-gauge':'a round dial with a needle','ic-abs':'a bar from zero: a pale part for the air and a solid part above it'}
# each card: the icon, the term, the Spanish cognate on its own line (.es, GLOSS's words), the meaning, ended with a full stop (the
# meanings are read as the slide's sentences: with the three target lines alone the slide reads at grade 8.2, over the gate of 8)
wcs = [f'        <div class="wcard" id="s05-w{k+1}">{use(i,"Icon: "+WIC[i],vb="0 0 160 120")}<p class="t">{t}</p><p class="es">{es}</p><p class="m">{m}.</p></div>' for k,(i,t,es,m) in enumerate(W)]
# the plan's three "I can" lines: on slide 5 as 7.1 shows them (the card's tag "I can", each line the plan's words); on slide 22 each a
# whole sentence ("I can explain ..."), shown one per press: the three lines alone read at grade 8.2, and the three sentences together
# are 37 words (the budget is 35)
ICANF = [('7.2.1','explain pressure as the push of particles hitting a surface.'),('7.2.2','read a barometer and a manometer, and convert pressure units.'),
         ('7.2.3','tell gauge from absolute pressure, and explain the drop with altitude.')]
ICAN = [(a, 'I can ' + b) for a, b in ICANF]
# slide 5's pressure swatch draws the canvas hit mark (7.1's): an --ink wall line and a 6 px --an arc with round caps beside it; the
# push swatch an --ink arrow; the gas swatches the two outlined discs of this deck (nitrogen, and steam with its inner ring)
SW = '<svg class="sw" viewBox="0 0 {w} 46" aria-hidden="true">{b}</svg>'
LEG = (f'<span>{SW.format(w=40, b="<path d=\"M12 4v38\" class=\"k-ink\" stroke-width=\"4\"/><path d=\"M22.3 7A59.3 59.3 0 0 1 22.3 39\" fill=\"none\" class=\"k-an\" stroke-width=\"6\" stroke-linecap=\"round\"/>")}pressure (P)</span>'
       '<span><i class="i-t">T</i>temperature (T)</span><span><i class="i-n">#</i>particles (number, speed, energy)</span>'
       f'<span class="lg">gas particle (color = which gas):<span class="lgs">{SW.format(w=40, b=DISC(20, 23, 17, "n2"))}nitrogen (air)</span><span class="lgs">{SW.format(w=40, b=DISC(20, 23, 17, "steam"))}steam</span></span>'
       f'<span>{SW.format(w=56, b="<path d=\"M4 23h32\" class=\"k-ink\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M34 11l18 12-18 12Z\" class=\"f-ink\"/>")}push (force, N)</span>')
S.append(slide('s05','t-words','Targets and words','Targets','Reading §7.2 Vocabulary',f'''    <div class="stack">
      <div class="card" id="s05-ican" data-label="targets"><p class="tag">I can</p><ul class="ican">
''' + '\n'.join(f'        <li><b>{a}</b><span>{b}</span></li>' for a, b in ICANF) + f'''</ul></div>
      <div class="words" id="s05-wa" data-label="words 1 to 3">
{chr(10).join(wcs[:3])}
      </div>
      <div class="words" id="s05-wb" data-label="words 4 to 6">
{chr(10).join(wcs[3:])}
      </div>
    </div>
    <div class="legend" id="s05-leg" data-label="color code">{LEG}</div>''',
 'The Unit 7 color code (plan section 3): 7.1\'s four legend entries word for word, then a fifth. Pressure (P) is blue: every pressure in any unit (kPa, atm, mm Hg, torr, bar, psi), the wall-hit marks of slide 7 and the bars; temperature (T) burnt orange; particles (number, speed, energy) violet (lilac in the dark theme): the molecule counts; '
 'gas particles in their own colors, each disc with a dark outline: nitrogen (air) blue as in 7.1, steam (water vapor) a gray blue with an inner ring. The new entry: push (force, N), a dark arrow; a force is shown by an arrow\'s length and a newton label, never by a color. Mercury is a gray metal, named in words; glass is outlined; water is a pale tint. '
 'The six words are the glossary\'s, each meaning cut to 14 words or fewer, with the Spanish cognates. Others said where they come up: pascal (pascal), standard atmosphere (atmósfera estándar), millimeter of mercury (milímetro de mercurio), torr (torr), vacuum (vacío, slide 7).',
 [dict(show='s05-ican',note='Read the three targets. Students copy 7.2.1 to 7.2.3. They rate themselves on slide 22.'),
  dict(hide='s05-ican',show='s05-wa',note='Choral reading: English term, then the Spanish cognate. Pressure (presión): the force on a surface divided by its area, P = F/A. Atmospheric pressure (presión atmosférica): the pressure of the air around us, from the weight of the air above. Barometer (barómetro): an instrument that measures the pressure of the air.'),
  dict(hide='s05-wa',show='s05-wb',note='Manometer (manómetro): a U-tube of liquid that compares a gas\'s pressure with another pressure. Gauge pressure (presión manométrica): a gas\'s pressure above the air outside, what a tire gauge shows. Absolute pressure (presión absoluta): the whole pressure of a gas, measured from zero, a perfect vacuum.'),
  dict(show='s05-leg',note='Color code: pressure blue, temperature burnt orange, particles violet, each gas its own color with a dark outline, and a push a dark arrow. Colors are a code: every picture says so.')]))
# ---------- 6 pressure is force on an area (wide; the rule card in the side column beside pin push; pin area over b10; the prediction
# covers the picture; the card on a second host over b20; the Watch and the skin card cover it; the check alone)
W6 = ['A = 0.100 m × 0.100 m = 0.0100 m²', 'F = P × A = 101,325 N/m² × 0.0100 m²', 'F = 1,013 N']
S.append(slide('s06','t-concept wide','Pressure is force on an area','Pressure','Reading §7.2.1',f'''    {sim('s06-sim','pin','The pushpin again, a drawing: the thumb has pushed the point into the board; then the same push is marked at both ends, the wide head ringed and labeled large area, low pressure, the tiny point ringed and labeled tiny area, high pressure.')}
{band('s06-row','b10',caps('s06',[('Same push, tiny area: high pressure. So the point goes in.','tiny area')]))}
    <div class="sidecol col acc" id="s06-side">
      {rulecard('s06-rule',['Pressure is force divided by area: P = F/A.','Force is in newtons, N. Pressure is in pascals, Pa.','One pascal is one newton on each square meter.'])}
    </div>
{cover('s06-cv0',bigcard('s06-pr','The air pushes on a card 10.0 cm square. About how hard?','predict'),'predict')}
    {sim('s06-sim2','card','A square card 10 centimeters on a side, drawn in perspective: three arrows push down on its top face, labeled the air\'s push, 1,013 newtons, with a chip, air 101,325 pascals; then three equal arrows push up on its bottom face, and a label says balanced, no net push.',' over')}
{band('s06-row2','b20',caps('s06',[('The air near sea level: about 101,325 Pa, or 101 kilopascals (kPa).','the air'),('The card is not crushed. The air pushes just as hard on its other side.','both sides')],start=1))}
{cover('s06-cv',watch('s06-wt',W6,'About the weight of a 100 kg mass.'),'watch')}
{cover('s06-cv2',card('s06-c1','Your skin','On each square centimeter of your skin: about 10 N.</p><p>That is the weight of a 1 kg bag of sugar.','your skin'),'card')}
{cover('s06-cq',check('s06','A 10 cm × 10 cm card feels 1,013 N from the air. What force does the air put on a 20 cm × 20 cm card?',['1,013 N, the same','about 2,026 N','about 4,052 N'],False,'C. Doubling each side makes the area four times as large.','C',
  ['The pressure is the same. A larger area at the same pressure feels a larger force.','The sides double, but the area grows by 2 × 2 = 4.','Right. Doubling each side makes the area four times as large.']),'check','pcover pchk')}''',
 'The hook\'s answer: the same push lands on the wide head and on the tiny point; on the tiny area the pressure is high, so the point goes in, while the head spreads the push over your thumb. The reading\'s §7.2.1: "Pressure is force divided by area: P = F/A." "Force is measured in newtons (N). Pressure is measured in pascals (Pa). One pascal is one newton on each square meter. That is a small pressure. A sheet of paper on a desk presses with less than a pascal." '
 'The Watch is the reading\'s we1: "Air at 1 atm has a pressure of 101,325 Pa. What force does it put on one side of a card 10.0 cm × 10.0 cm?" Its hint: "Use pascals and square meters, not kilopascals or square centimeters." Its check: "The area must be in square meters to cancel with N/m². In cm² the answer would be ten thousand times too large." '
 'The skin card is the reading\'s we3: 1 cm² = 1 × 10⁻⁴ m², and 101,325 N/m² × 1 × 10⁻⁴ m² = 10.13 N. Predict now Q1\'s answer is on that card (said on slide 21). The phone screen (we2) is slide 16\'s you-do row 1. '
 'The check is u72-s1. Its 4,052 N is four times the rounded 1,013 N, as the bank prints it (101,325 Pa × 0.0400 m² = 4,053 N). The bank\'s u72-r1 and u72-r2, said: what is pressure? The force on a surface divided by its area, not the total force (that is force) and not the weight of a gas (a gas pushes in every direction). The 10.0 cm card: about 1,013 N; 10.1 N is the force on one square centimeter, and 101,325 N on a whole square meter. ' + mis(2),
 [dict(show=['s06-sim','s06-side','s06-rule'],stage='s06-sim:push',note='Students copy the rule card. Pressure is force divided by area: P = F/A, read "pressure equals force divided by area". Force is in newtons, N; pressure is in pascals, Pa; one pascal is one newton on each square meter. The pin stays pushed in beside the card.'),
  dict(hide='s06-side',show=['s06-row','s06-p0'],stage='s06-sim:area',note='The hook\'s answer. The same push lands on the wide head and on the tiny point. Same push, tiny area: high pressure, so the point goes in. The head spreads the push over your thumb: large area, low pressure.'),
  dict(hide=['s06-sim','s06-row'],show=['s06-cv0','s06-pr'],note='Prediction: the air pushes on a card 10.0 cm square. About how hard? Students write a guess in newtons. Collect three guesses. Listen for "almost nothing, air is too light" (misconception 2).'),
  dict(hide='s06-cv0',show=['s06-sim2','s06-row2','s06-p1'],stage='s06-sim2:side',focus='s06-sim2',note='The card, a drawing. The air near sea level is at about 101,325 Pa, or 101 kilopascals (kPa). Read "kPa" as kilopascals. A sheet of paper on a desk presses with less than a pascal.'),
  dict(hide=['s06-sim2','s06-row2'],show=['s06-cv','s06-wt'],note='Watch (the reading\'s we1): A = 0.100 m × 0.100 m = 0.0100 m². F = P × A = 101,325 N/m² × 0.0100 m² = 1,013 N, about the weight of a 100 kg mass. Use pascals and square meters, not kilopascals or square centimeters; in cm² the answer would be ten thousand times too large. Compare with the guesses.'),
  dict(hide='s06-cv',show=['s06-sim2','s06-row2','s06-p2'],stage='s06-sim2:both',note='The card is not crushed: the air pushes just as hard on its other side, 1,013 N up. The pushes balance. Ask: what pushes, and what pushes back?'),
  dict(hide=['s06-sim2','s06-row2'],show=['s06-cv2','s06-c1'],note='On each square centimeter of your skin: about 10 N (the reading\'s we3, 10.13 N), the weight of a 1 kg bag of sugar. Predict now Q1 is answered here; slide 21 returns to it.'),
  dict(hide='s06-cv2',show=['s06-cq','s06-check'],note='Hands up for A, B or C. The check stands alone, its card in its stem. Listen for "twice as much" (the sides, not the area).'),
  dict(show='s06-ans',hide='s06-q',cls={'s06-c':'right','s06-check':'done'},note='The question steps back for the answer line (the 35-word budget). ' + ans_note('C','about 4,052 N. Doubling each side makes the area four times as large, so the force is 4 × 1,013 N at the same pressure.',[('A','1,013 N, the same','the pressure is the same; a larger area at the same pressure feels a larger force.'),('B','about 2,026 N','the sides double, but the area grows by 2 × 2 = 4; the force grows with the area.')]))]))
# ---------- 7 pressure from collisions (wide; the box over b22; the rule card covers it; the check alone; n20; the cards cover it)
S.append(slide('s07','t-concept wide','Pressure from collisions','Pressure','Reading §7.2.1',f'''    {sim('s07-sim','wall','A model box, 12 nanometers long, of ten nitrogen molecules at 200 kelvins; they move, and a short blue arc marks each hit on a wall, with a chip counting the wall hits each second; then warmed to 400 kelvins they move faster and hit more often; then twenty molecules; then the box empty, a vacuum, with no hits.')}
{band('s07-row','b22',caps('s07',[('A model: 10 nitrogen molecules at 200 K.','the model'),('What do the molecules do to the walls?','predict'),
  ('Each mark is one hit on a wall. Each hit gives a tiny push.','the box moves'),('Warm the gas to 400 K. What happens to the hits?','predict'),
  ('Faster molecules hit more often, and each hit is harder.','400 K'),('Now 20 molecules at 400 K.','20 molecules'),('More molecules, more hits each second.','more hits'),
  ('A space with almost no particles is a vacuum. Nothing in it can hit a wall.','a vacuum')]),'s07-sim')}
{cover('s07-cv',rulecard('s07-rule',['Gas pressure comes from particles hitting the walls.','In air, about 3 × 10²³ particles hit each cm² every second.','Their tiny pushes add up to one steady pressure.']),'rule')}
{cover('s07-cq',check('s07','Ten more molecules join the box at the same temperature. What happens to the pressure?',['It rises: more hits each second.','It falls: the molecules block each other.','It stays the same: same temperature.'],True,'A. Each hit pushes about as hard as before, and there are more hits.','A',
  ['Right. Each hit pushes about as hard as before, and there are more hits.','The molecules are far apart, as postulate 2 says. More molecules mean more wall hits.','The temperature sets how hard each hit is. The number sets how many hits there are.']),'check','pcover pchk')}
{cover('s07-cv2',card('s07-c1','Two ways','More particles, or faster ones, raise the pressure.','two ways'),'card')}
{cover('s07-cv3',card('s07-c2','Only a push','A gas only pushes. It never pulls. A vacuum cannot pull either.','only a push'),'card')}''',
 'Postulate 3 from Lesson 7.1: the pressure comes from collisions of the particles with the walls. The reading\'s §7.2.1: "The third postulate explains a gas\'s push. Each particle that hits a wall gives it a tiny push. In air, about 3 × 10²³ particles hit each square centimeter every second. Their pushes add up to one steady pressure. It is the same on every wall." '
 '"Two things raise the pressure. More particles in the same space make more hits each second. A higher temperature makes the particles faster. They hit more often and harder." '
 'The box is a model: flat, slowed down, its nitrogen molecules drawn 2.5 times their real size and closer than in air (the caption prints the slowdown). Its hit counts are on-screen counts, not air\'s; the reading\'s model counts more molecules, and the deck uses 10 and 20 so the discs fill at most about a fifth of the box. 200 K and 400 K are the reading\'s model temperatures. The kelvin temperature doubles; Lesson 7.4 shows the pressure doubling too (said, not shown). '
 '"A gas only pushes. It never pulls. A vacuum is a space with almost no particles. It cannot pull either. Nothing in it can hit a wall. When a vacuum seems to suck, the gas outside is pushing in. Nothing pushes back." Vacuum is vacío in Spanish (said; it has no word card). '
 'The check is u72-s2, its stem cut; the bank\'s full stem: "Ten more molecules are added to the box at the same temperature. What happens to the pressure, and why?" (the "and why" said aloud). Listen for "a vacuum sucks" (misconception 1, again on slide 8).',
 [dict(show=['s07-sim','s07-row','s07-p0','s07-p1'],stage='s07-sim:n10/still',focus='s07-sim',note='A model: 10 nitrogen molecules at 200 K, at rest for now. Prediction: what do the molecules do to the walls? Collect two answers; do not judge. This is postulate 3 from Lesson 7.1.'),
  dict(hide=['s07-p0','s07-p1'],show='s07-p2',stage='s07-sim:n10',note='They move. Each short blue arc marks one hit on a wall; each hit gives a tiny push. The chip beside the box counts the wall hits each second, on screen, slowed: not air\'s count. Read the slowdown in the caption.'),
  dict(hide=['s07-sim','s07-row'],show=['s07-cv','s07-rule'],note='Students copy the rule card. Gas pressure comes from particles hitting the walls. In air about 3 × 10²³ particles hit each square centimeter every second; their tiny pushes add up to one steady pressure, the same on every wall.'),
  dict(hide='s07-cv',show=['s07-sim','s07-row','s07-p3'],note='The box again, still at 200 K. Prediction: warm the gas to 400 K. What happens to the hits? Hands up for more, fewer, the same.'),
  dict(hide='s07-p3',show='s07-p4',stage='s07-sim:hot',note='At 400 K the same molecules move faster: they hit more often, and each hit is harder. The chip starts its count again. The prediction\'s answer: more hits, and harder ones.'),
  dict(hide=['s07-sim','s07-row'],show=['s07-cq','s07-check'],note='Hands up for A, B or C. The check stands alone, its subject in its stem. The bank asks "and why?": students say why.'),
  dict(show='s07-ans',hide='s07-q',cls={'s07-a':'right','s07-check':'done'},note='The question steps back for the answer line. ' + ans_note('A','it rises, because more molecules hit the walls each second. Each hit pushes about as hard as before, and there are more hits.',[('B','it falls','the molecules are far apart, as postulate 2 says; more molecules mean more wall hits.'),('C','it stays the same','the temperature sets how hard each hit is; the number of molecules sets how many hits there are.')])),
  dict(hide='s07-cq',show=['s07-sim','s07-row','s07-p5'],stage='s07-sim:n20/still',note='The answer\'s picture: now 20 molecules at 400 K, at rest for now.'),
  dict(hide='s07-p5',show='s07-p6',stage='s07-sim:n20',note='More molecules, more hits each second: read the chip. No ratio is shown: in a flat box of hard discs the hits do not double exactly.'),
  dict(hide=['s07-sim','s07-row'],show=['s07-cv2','s07-c1'],note='Two ways to raise the pressure: more particles in the same space, or faster ones.'),
  dict(hide='s07-cv2',show=['s07-sim','s07-row','s07-p7'],stage='s07-sim:vac',note='The box empty: a space with almost no particles is a vacuum (vacío). Nothing in it can hit a wall, so the hits chip reads 0.'),
  dict(hide=['s07-sim','s07-row'],show=['s07-cv3','s07-c2'],note='A gas only pushes. It never pulls. A vacuum cannot pull either. When a vacuum seems to suck, the gas outside is pushing in, and nothing pushes back. Listen for "a vacuum sucks" (misconception 1).')]))
# ---------- 8 the collapsing can (wide; the cutaway over b11; the check alone, asked as the prediction (plan call 8); cond; the rule card
# covers it; cool; the closing card)
S.append(slide('s08','t-concept wide','The collapsing can','Pressure','Reading §7.2.1',f'''    {sim('s08-sim','can','A cutaway sketch of the can with pressure bars beside it, inside and outside: room air inside and out, equal push arrows on the walls, both bars at 101.3 kilopascals; then on the hot plate steam fills the can and pushes most of the air out.')}
{band('s08-row','b11',caps('s08',[('Room air inside and out: about 10 N on each cm², both ways.','both ways','c40'),('Heating fills the can with steam. It pushes most of the air out.','steam','c40'),
  ('The steam condenses to a few drops. Almost no gas pushes out.','condensed','c40'),('If the gas only cooled, the inside would still push back: 79.6 kPa.','only cooled','c40')]),'s08-sim')}
{cover('s08-cq',check('s08','In cold water, why is the can crushed at once?',['The gas cools; its pressure falls a fifth.','The steam condenses; almost no gas pushes out.','A vacuum forms and pulls the walls in.'],True,'B. Inside falls to about 2.3 kPa.','B',
  ['Cooling alone leaves 79.6 kPa inside. The outside push is then only about 2.2 N per cm².','Right. Inside falls to about 2.3 kPa. The air outside pushes about 9.9 N on each cm².','A vacuum cannot pull. The walls are pushed in by the air outside.']),'check','pcover pchk')}
{cover('s08-cv',rulecard('s08-rule',['The can is pushed in from outside. It is not pulled from inside.']),'rule')}
{cover('s08-cv2',card('s08-c1','The numbers','Condensing: about 9.9 N on each cm² from outside.</p><p>Cooling alone: only about 2.2 N.</p><p>A can heated with no water in it is not crushed.','the numbers'),'card')}''',
 'The driving question answered (the exit ticket argues it on slide 21), with the reading\'s steps 1 to 3: "At first the can holds room air at about 1 atm. That is the same as outside. The air outside pushes each square centimeter in with about 10 N. The air inside pushes out with about 10 N. The pushes cancel." '
 '"Heating boils the water. Steam fills the can. It pushes most of the air out of the opening. The pressure inside is still about 1 atm. Then the can goes upside down into cold water. The water seals the opening. The steam touches the cold walls and water. It condenses into a few drops. Almost no gas is left inside." "The can is pushed in from outside. It is not pulled from inside." '
 'Condensing takes a fraction of a second, before the cold water can flow in. The vapor pressure of water at 20 °C is 2.34 kPa (NIST). The reading\'s we5: 101.325 kPa − 2.34 kPa = 98.99 kPa, so 9.90 N on each cm². '
 'The cooling case is Gay-Lussac\'s law (Lesson 7.4; named here in the notes only): 101.325 kPa × 293.15 K ÷ 373.15 K = 79.6 kPa, a drop of about a fifth; we6: 101.325 kPa − 79.60 kPa = 21.73 kPa, so 2.17 N on each cm², about four and a half times less push. The slide-3 no-water predictions are answered by the last card: a can heated with no water in it is not crushed. '
 'The check is u72-s3, asked as the prediction before any inside view of the cold can (plan call 8); its stem cut; the bank\'s full stem: "Which change inside the can explains why it is crushed at once?" Its options in full: "The steam condenses, so almost no gas is left to push outward." / "The gas inside cools, so its pressure falls by about a fifth." / "A vacuum forms and pulls the walls in." '
 'The bank\'s u72-r4 and u72-r5, said: what crushes the can? The air outside, once the steam has condensed; not "the empty space inside, pulling the walls in" and not "the cold water shrinking the metal". If the gas only cooled: about 79.6 kPa; 20.3 kPa comes from a Celsius ratio, and 129 kPa from the ratio upside down. '
 'Safety: ' + DEMO + ' ' + mis(1),
 [dict(show=['s08-sim','s08-row','s08-p0'],stage='s08-sim:bal',focus='s08-sim',note='A cutaway sketch of the can, particles drawn far larger and far fewer. Room air inside and out: about 10 N on each cm², both ways. Both bars read 101.3 kPa. The pushes cancel, so the can keeps its shape.'),
  dict(hide='s08-p0',show='s08-p1',stage='s08-sim:steam',note='On the hot plate the water boils. Steam fills the can and pushes most of the air out of the opening. The pressure inside is still about 1 atm. The can stays open while it heats; a sealed can is never heated.'),
  dict(hide=['s08-sim','s08-row'],show=['s08-cq','s08-check'],note='The check is the prediction: the can goes upside down into cold water; why is it crushed at once? (The stem on screen is cut to "In cold water" for the 35-word budget; say "upside down".) Hands up for A, B or C. Use slide 7: hits push; no particles, no push. Listen for "the cold pulls it in" (misconception 1).'),
  dict(show='s08-ans',hide='s08-q',cls={'s08-b':'right','s08-check':'done'},note='The question steps back for the answer line; its second sentence is said here and shown on the closing card (the 35-word budget). ' + ans_note('B','the steam condenses, so almost no gas is left to push outward. The inside falls to about 2.3 kPa, and the air outside pushes about 9.9 N on each cm².',[('A','the gas cools','cooling alone gives about 79.6 kPa inside: an outside push of only about 2.2 N on each cm².'),('C','a vacuum pulls','a vacuum cannot pull; the walls are pushed in by the air outside.')])),
  dict(hide='s08-cq',show=['s08-sim','s08-row','s08-p2'],stage='s08-sim:cond',note='The answer\'s picture. Upside down, the cold water seals the opening. The steam condenses to a few drops in a fraction of a second; almost no gas pushes out. The inside bar falls to 2.34 kPa, and the walls cave in.'),
  dict(hide=['s08-sim','s08-row'],show=['s08-cv','s08-rule'],note='Students copy the rule card: the can is pushed in from outside. It is not pulled from inside. The thread: what pushes, and what stopped pushing back?'),
  dict(hide='s08-cv',show=['s08-sim','s08-row','s08-p3'],stage='s08-sim:cool',note='The what-if: if the gas only cooled, the inside would still push back at 79.6 kPa (101.325 kPa × 293.15 K ÷ 373.15 K, Gay-Lussac\'s law of Lesson 7.4). The can is not crushed.'),
  dict(hide=['s08-sim','s08-row'],show=['s08-cv2','s08-c1'],note='Condensing: about 9.9 N on each cm² from outside. Cooling alone: only about 2.2 N, less than a quarter. A can heated with no water in it is not crushed: the slide-3 prediction answered. Safety: goggles, tongs, a spoonful of water, the can open while it heats.')]))
# ---------- 9 Torricelli's barometer (wide; the tube over b21; the check alone; push; the rule card and the history card cover it)
HONORS = ('"Why mercury, not water?": "The air holds up a column whose weight per area equals its pressure, so a less dense liquid stands taller. Mercury is 13.6 times as dense as water. '
          'A water barometer at sea level would need a column 0.760 m × 13.6 = 10.3 m tall, about as tall as a three-story building, and a little shorter in practice, because water\'s own vapor fills the space at the top. '
          'A few years before Torricelli, Gasparo Berti in Rome had tried water in a lead pipe more than 10 m long. Mercury\'s short column made a barometer that fits on a wall."')
S.append(slide('s09','t-concept wide','Torricelli\'s barometer','Barometer','Reading §7.2.2',f'''    {sim('s09-sim','baro','A drawing: a glass tube about a meter long, full of mercury, beside a dish of mercury, with a millimeter scale; the tube turns upside down into the dish and the mercury sinks until it stands about 760 millimeters high, the space above it almost empty; then arrows show the air pushing down on the dish.')}
{band('s09-row','b21',caps('s09',[('A glass tube about 1 m long, full of mercury, beside a dish.','the tube'),('Turn it upside down into the dish. Will all the mercury run out?','predict'),
  ('The mercury sinks until it stands about 760 mm high.','the flip'),('The space at the top is almost empty.','almost empty'),('The air pushes on the open dish. That push holds the column up.','the push')]),'s09-sim')}
{cover('s09-cq',check('s09','In a mercury barometer, what holds the column up?',['The empty space above, pulling up','The glass, gripping the mercury','The air pushing down on the dish'],True,'C. The air\'s push on the dish balances the weight of the column.','C',
  ['The space at the top is almost a vacuum, and a vacuum cannot pull.','Mercury does not stick to glass. The column\'s height is set by the air pressure.','Right. The air\'s push on the dish balances the weight of the column.']),'check','pcover pchk')}
{cover('s09-cv',rulecard('s09-rule',['A barometer measures air pressure.','Higher air pressure holds a taller column.','The column\'s height is a unit: the millimeter of mercury, mm Hg.']),'rule')}
{cover('s09-cv2',card('s09-c1','1644','Torricelli described the tube in a letter dated June 11, 1644.</p><p>The torr is named after him.','history'),'card')}''',
 'The reading\'s §7.2.2: "A barometer measures air pressure. The first mercury barometer was a glass tube about a meter long. It was closed at one end and filled with mercury. Then it was turned upside down into a dish of mercury. The mercury sank until it stood about 760 mm high. The space at the top was almost empty. The air pushing on the dish holds the column up. Higher air pressure holds a taller column." '
 'History: Evangelista Torricelli described the tube in a letter to Michelangelo Ricci dated June 11, 1644, and said the weight of the air holds the column up. He planned the experiment in 1643; it was done in Florence in 1644. Sources differ on who did it: Museo Galileo credits Torricelli, MacTutor his colleague Vincenzo Viviani. The torr is named after Torricelli. '
 'Safety: ' + HG + ' The barometer appears only in drawings and models; modern barometers use sealed metal cells or electronic sensors. '
 'The check is u72-r6, its stem cut; the bank\'s full stem: "In a mercury barometer, what holds the column of mercury up in the tube?" Its options in full: "The air pushing down on the mercury in the open dish" / "The empty space at the top of the tube, pulling it up" / "The glass of the tube, gripping the mercury". '
 'The bank\'s u72-r7, said: Torricelli\'s letter of June 11, 1644 describes a glass tube of mercury held up by the weight of the air; not a tire gauge (air-filled tires came in the 1840s) and not the postulates of the kinetic theory (Bernoulli, 1738). '
 '<b>Honors (notes only, never assessed):</b> ' + HONORS + ' Listen for "the vacuum sucks the mercury up" (misconception 1).',
 [dict(show=['s09-sim','s09-row','s09-p0','s09-p1'],stage='s09-sim:fill',focus='s09-sim',note='A drawing: a glass tube about a meter long, closed at one end and full of mercury, beside a dish of mercury. Mercury is toxic, so it appears only in drawings. Prediction: turn it upside down into the dish. Will all the mercury run out? Hands up for yes, then no.'),
  dict(hide=['s09-p0','s09-p1'],show=['s09-p2','s09-p3'],stage='s09-sim:flip',note='The tube turns over into the dish. The mercury sinks until it stands about 760 mm high; the space at the top is almost empty, almost a vacuum. The prediction\'s answer: no, a column stays.'),
  dict(hide=['s09-sim','s09-row'],show=['s09-cq','s09-check'],note='Hands up for A, B or C. The check stands alone. Listen for "the vacuum sucks the mercury up".'),
  dict(show='s09-ans',hide='s09-q',cls={'s09-c':'right','s09-check':'done'},note='The question steps back for the answer line. ' + ans_note('C','the air pushing down on the mercury in the open dish. The air\'s push on the dish balances the weight of the column, so a higher air pressure holds a taller column.',[('A','the empty space, pulling','the space at the top is almost a vacuum, and a vacuum cannot pull; the air pushes the mercury up from below.'),('B','the glass, gripping','mercury does not stick to glass; the column\'s height is set by the air pressure.')])),
  dict(hide='s09-cq',show=['s09-sim','s09-row','s09-p4'],stage='s09-sim:push',note='The answer\'s picture: the air pushes on the open dish, and that push holds the column up. What pushes, and what pushes back? The air pushes; the column\'s weight pushes back.'),
  dict(hide=['s09-sim','s09-row'],show=['s09-cv','s09-rule'],note='Students copy the rule card. A barometer measures air pressure. Higher air pressure holds a taller column. The column\'s height is a unit: the millimeter of mercury, mm Hg, read "millimeters of mercury".'),
  dict(hide='s09-cv',show=['s09-cv2','s09-c1'],note='Torricelli described the tube in a letter to Michelangelo Ricci dated June 11, 1644; it was done in Florence (Torricelli, or his colleague Viviani). The torr is named after him. Mercury is toxic: modern barometers use sealed metal cells or electronic sensors.')]))
# ---------- 10 units of pressure (wide; no canvas: the prediction, the units table and the card in one column; the rule card, the Watch
# and the check cover it)
UT = [('pascal, Pa; kilopascal, kPa','101,325 Pa = 101.325 kPa'),('torr','760 torr'),('millimeter of mercury, mm Hg','760 mm Hg'),('bar','1.01325 bar'),('pound per square inch, psi','14.7 psi')]
utr = '\n'.join(f'          <tr><td>{a}</td><td><span class="pv">{b}</span></td></tr>' for a, b in UT)
S.append(slide('s10','t-concept wide','Units of pressure','Units','Reading §7.2.2',f'''    <div class="tlcol" id="s10-col">
      {bigcard('s10-pr','A barometer reads 745 mm Hg. Is that more or less than 101.325 kPa?','predict')}
      <table class="tbl ut" id="s10-tbl" data-label="units table">
        <caption>1 atm (one standard atmosphere) in five units</caption>
        <thead><tr><th>Unit</th><th>1 atm =</th></tr></thead>
        <tbody>
{utr}
        </tbody>
      </table>
      {card('s10-c1','Two names, one size','1 torr = 1 mm Hg, for all practical purposes.','one size')}
    </div>
{cover('s10-cv',rulecard('s10-rule',['Multiply by a factor of two equal pressures.','Put the unit you have on the bottom. It cancels.']),'rule')}
{cover('s10-cv2',watch('s10-wt',['745 mm Hg × 101.325 kPa / 760 mm Hg','= 99.3 kPa'],'745 is a little less than 760, so a little less than 101.3 kPa.'),'watch')}
{cover('s10-cq',check('s10','A barometer in Galveston reads 759 mm Hg. What is that in kPa?',['101.2 kPa','0.999 kPa','76,900 kPa'],False,'A. ' + eqline('759 mm Hg × 101.325 kPa ÷ 760 mm Hg = 101.2 kPa') + '.','A',
  ['Right. 759 mm Hg × 101.325 kPa ÷ 760 mm Hg = 101.2 kPa.','That is 759 ÷ 760, the pressure in atm. Multiply by 101.325 kPa per atm too.','That multiplies by 101.325 but leaves out the 760.']),'check','pcover pchk')}''',
 'The reading\'s §7.2.2: "Pressure has several units. Each field has favorites. Chemists use atm and kPa. Weather services use millibars or inches of mercury. Tire and scuba gauges in the U.S. read pounds per square inch, psi. The standard atmosphere, atm, is exactly 101,325 Pa. That is close to the average air pressure at sea level." '
 'The table is the reading\'s, its third column ("Where you meet it") said here, not shown: kPa the SI unit, science; torr vacuum gauges, chemistry; mm Hg barometers, blood pressure; bar weather (millibar), industry; psi tires, scuba tanks. 1 atm is exactly 101,325 Pa and exactly 760 torr; 1 bar = 100 kPa exactly; 1 psi = 6.895 kPa, so 1 atm = 14.696 psi. '
 '"The torr and the mm Hg differ by less than one part in a million. So they are equal for all practical purposes." OpenStax writes "mm Hg" and "torr"; NIST, the U.S. standards agency, writes "mmHg" and "Torr"; the values are the same. Predict now Q2\'s answer is on this slide (said on slide 21). '
 '"Guess the size of the answer first. A kPa is about seven times smaller than a psi. So a pressure in kPa is a bigger number than in psi. An atm is a large unit." The reading\'s three checks for any conversion: Units (the unit you start with is on the bottom and cancels); Size (a smaller unit gives a bigger number); Kind (converting never changes a gauge pressure into an absolute one). '
 'The Watch is the reading\'s we7. The check is u72-s5. The bank\'s u72-s4, said as a question: which line lists pressures that are all equal to 1 atm? 760 torr = 101.325 kPa = 14.7 psi; not "760 kPa = 101.325 torr = 1 psi" (the units swapped) and not "1 bar = 1 psi = 1 torr" (1 bar is about 750 torr, 1 psi about 52 torr). '
 'The bank\'s u72-r8, said: 745 mm Hg is 99.3 kPa; 7.35 kPa divides 745 by 101.325, and 75,500 kPa leaves out the 760. ' + mis(4),
 [dict(show=['s10-col','s10-pr'],note='Prediction: a barometer reads 745 mm Hg. Is that more or less than 101.325 kPa? Hands up for more, then less. Read "mm Hg" as millimeters of mercury and "kPa" as kilopascals.'),
  dict(hide='s10-pr',show='s10-tbl',note='1 atm, one standard atmosphere, in five units. Read each name: pascal and kilopascal, torr, millimeter of mercury, bar, pound per square inch. 1 atm is exactly 101,325 Pa and exactly 760 torr. 745 is less than 760: the prediction\'s answer is less.'),
  dict(show='s10-c1',note='1 torr = 1 mm Hg for all practical purposes: they differ by less than one part in a million. Predict now Q2 is answered here. Listen for "a torr is much bigger than a mm Hg" (misconception 4).'),
  dict(hide='s10-col',show=['s10-cv','s10-rule'],note='Students copy the rule card. Multiply by a factor of two equal pressures. Put the unit you have on the bottom, so it cancels, as in Unit 5. Pairs not in the table go through 1 atm.'),
  dict(hide='s10-cv',show=['s10-cv2','s10-wt'],note='Watch (the reading\'s we7): 745 mm Hg × 101.325 kPa / 760 mm Hg = 99.3 kPa; the mm Hg cancels. Check the size: 745 is a little less than 760, so the answer is a little less than 101.3 kPa.'),
  dict(hide='s10-cv2',show=['s10-cq','s10-check'],note='Hands up for A, B or C. The check stands alone. Ask first: will the answer be near 101?'),
  dict(show='s10-ans',hide='s10-q',cls={'s10-a':'right','s10-check':'done'},note='The question steps back for the answer line. ' + ans_note('A','101.2 kPa. 759 mm Hg × 101.325 kPa ÷ 760 mm Hg = 101.2 kPa.',[('B','0.999 kPa','that is 759 ÷ 760, which is the pressure in atm; multiply by 101.325 kPa per atm as well.'),('C','76,900 kPa','that multiplies by 101.325 but leaves out the 760.')]))]))
# ---------- 11 the manometer (wide; the U-tube over b21; the rule card and the sensors card cover it; the check alone; C)
S.append(slide('s11','t-concept wide','The manometer','Manometer','Reading §7.2.2',f'''    {sim('s11-sim','mano','A drawing of a mercury manometer: a round flask of gas joined to a U-tube of mercury whose other arm is open to the air, at 745 millimeters of mercury; for flask A the mercury stands 82 millimeters higher on the open side; for flask B the levels are equal; for flask C it stands 60 millimeters higher on the gas side.')}
{band('s11-row','b21',caps('s11',[('A manometer: a U-tube of mercury. One arm joins a flask of gas.','the manometer'),('The gas in flask A pushes harder than the air. Which way will the mercury move?','predict'),
  ('The mercury moves toward the open side. It stands 82 mm higher there.','flask A'),('Levels equal: the gas is at the air\'s pressure.','flask B'),('Flask C: the air pushes harder.','flask C')]),'s11-sim')}
{cover('s11-cv',rulecard('s11-rule',['Open side higher: gas = air + h.','Gas side higher: gas = air − h.','The difference h is in mm Hg.']),'rule')}
{cover('s11-cv2',card('s11-c1','In class','Mercury is toxic. School labs use sealed electronic sensors that read in kPa.','sensors'),'card')}
{cover('s11-cq',check('s11','Flask C: the mercury stands 60 mm higher on the gas side. The air is at 745 mm Hg. What is the gas pressure?',['60 mm Hg','685 mm Hg','805 mm Hg'],False,'B. The air pushed the mercury toward the gas: 745 − 60 = 685 mm Hg.','B',
  ['60 mm is only the difference between the two pressures.','Right. The air pushed the mercury toward the gas: 745 − 60 = 685 mm Hg.','Adding is right when the gas pushes the mercury toward the open side.']),'check','pcover pchk')}''',
 'The reading\'s §7.2.2: "A barometer measures the air. To measure a gas in a flask, chemists use a manometer. It is a U-shaped tube with some liquid in it. One arm joins the flask. The other is open to the air. The liquid is pushed away from the side with more pressure. The difference in levels shows how far apart the pressures are." '
 '"With mercury, each millimeter of difference is 1 mm Hg. Mercury higher on the open side? The gas pushed harder. Add the difference to the air pressure. Mercury higher on the gas side? The air pushed harder. Subtract the difference. A barometer gives the air pressure." (745 mm Hg here.) '
 'Flask A\'s pressure is not computed on the slide: checkpoint 2 (slide 19) asks for it, with whether to add or subtract (plan call 11). Safety: ' + HG + ' "School labs use sealed electronic pressure sensors. They connect to a computer or calculator. They read in kPa many times a second. Lesson 7.3 uses one." '
 'The check is u72-s6, its stem cut; the bank\'s full stem: "Flask C: the mercury stands 60 mm higher on the gas side, and the air is at 745 mm Hg. What is the gas pressure?" Listen for "the higher side has the higher pressure".',
 [dict(show=['s11-sim','s11-row','s11-p0'],stage='s11-sim:start',focus='s11-sim',note='A drawing of a mercury manometer: a U-tube of mercury. One arm joins a flask of gas; the other is open to the air, at 745 mm Hg from a barometer. The levels are equal for now. Mercury is toxic, so it appears only in drawings.'),
  dict(hide='s11-p0',show='s11-p1',note='Prediction: the gas in flask A pushes harder than the air. Which way will the mercury move? Students point: toward the gas, or toward the open side.'),
  dict(hide='s11-p1',show='s11-p2',stage='s11-sim:A',note='The mercury is pushed away from the side with more pressure: it moves toward the open side and stands 82 mm higher there. Do not compute flask A\'s pressure: checkpoint 2 asks it.'),
  dict(hide=['s11-sim','s11-row'],show=['s11-cv','s11-rule'],note='Students copy the rule card. Open side higher: gas = air + h. Gas side higher: gas = air − h. The difference h is in mm Hg: each millimeter of difference is 1 mm Hg.'),
  dict(hide='s11-cv',show=['s11-sim','s11-row','s11-p3'],stage='s11-sim:B',note='Flask B: the levels are equal, so the gas is at the air\'s pressure, 745 mm Hg.'),
  dict(hide=['s11-sim','s11-row'],show=['s11-cv2','s11-c1'],note='Mercury is toxic, and its vapor harms the nerves. School labs use sealed electronic pressure sensors that read in kPa many times a second. Lesson 7.3 uses one.'),
  dict(hide='s11-cv2',show=['s11-cq','s11-check'],note='Hands up for A, B or C. The check stands alone, its flask in its stem. Ask first: add or subtract? Listen for "the higher side has the higher pressure".'),
  dict(show='s11-ans',hide='s11-q',cls={'s11-b':'right','s11-check':'done'},note='The question steps back for the answer line. ' + ans_note('B','685 mm Hg. The air has pushed the mercury toward the gas, so the gas pressure is below the air\'s: 745 − 60 = 685 mm Hg.',[('A','60 mm Hg','60 mm is only the difference between the two pressures.'),('C','805 mm Hg','adding is right when the gas pushes the mercury toward the open side; here the air wins.')])),
  dict(hide='s11-cq',show=['s11-sim','s11-row','s11-p4'],stage='s11-sim:C',note='The answer\'s picture: flask C, the mercury 60 mm higher on the gas side. The air pushes harder; the gas is at 685 mm Hg.')]))
# ---------- 12 gauge and absolute pressure (wide; the gauge over b21; the rule card first (plan revision 2); bar; the Watch; the check
# alone; flat)
S.append(slide('s12','t-concept wide','Gauge and absolute pressure','Gauge','Reading §7.2.3',f'''    {sim('s12-sim','gauge','A drawing of a tire gauge on a full tire reading 35 pounds per square inch; then beside it a stacked bar of absolute pressure: the air, 14.7, and the gauge, 35, 49.7 in all; then the tire goes flat, the needle swings to zero and the bar shows only the air, 14.7.')}
{band('s12-row','b21',caps('s12',[('A tire gauge on a full tire reads 35 psi, pounds per square inch.','the gauge'),('Is 35 psi all the pressure in the tire?','predict'),
  ('The air outside adds 14.7 psi: 49.7 psi in all.','the bar'),('A flat tire still holds air at about 1 atm.','a flat tire')]),'s12-sim')}
{cover('s12-cv',rulecard('s12-rule',['A gauge reads only the pressure above the air\'s.',eqline('absolute pressure = gauge pressure + atmospheric pressure.'),'The gas laws always use absolute pressure.']),'rule')}
{cover('s12-cv2',watch('s12-wt',['35 psi + 14.70 psi = 49.70 psi','49.70 psi × 6.895 kPa / 1 psi = 343 kPa'],'Absolute is always the larger, by the air pressure.'),'watch')}
{cover('s12-cq',check('s12','A flat tire\'s gauge reads 0 psi. What is the absolute pressure of its air?',['About 1 atm, the same as the air outside','Zero: the tire is empty','About 35 psi, the usual tire pressure'],True,'A. Zero on the gauge means the air inside matches the air outside: about 1 atm.','A',
  ['Right. Zero on the gauge means the air inside matches the air outside: about 1 atm.','An empty tire would need a vacuum inside. A flat tire is full of air.','35 psi is a typical reading for a full tire. A flat tire reads zero.']),'check','pcover pchk')}''',
 'The reading\'s §7.2.3: "A tire gauge works like an open manometer. One side feels the air in the tire. The other feels the air outside. So it reads the gauge pressure. That is the pressure above the air\'s. A flat tire still holds air at the outside pressure. But its gauge reads zero. The whole pressure, from zero, is the absolute pressure." '
 '"The gas laws in Lessons 7.3 to 7.6 always use absolute pressure. The particles push on the walls either way." On equipment you may see "psig" for gauge pressure in psi and "psia" for absolute pressure in psi. The rule card comes before the bar (plan revision 2). '
 'The Watch is the reading\'s we10: "A tire gauge reads 35 psi where the air is at 1 atm. What is the absolute pressure in the tire, in psi and in kPa?" 35 psi + 14.70 psi = 49.70 psi; 49.70 psi × 6.895 kPa / 1 psi = 343 kPa. Its check: "The absolute pressure is always the larger of the two, by the air pressure." '
 'The check is u72-s7 (the anticipation guide\'s ag5). The bank\'s u72-r10, said: a 35 psi gauge reading at 14.7 psi of air is about 49.7 psi absolute; 35 psi is the gauge pressure, and 20.3 psi subtracts instead of adding. ' + mis(5),
 [dict(show=['s12-sim','s12-row','s12-p0','s12-p1'],stage='s12-sim:full',focus='s12-sim',note='A drawing of a tire gauge on a full tire: 35 psi, read "pounds per square inch". Prediction: is 35 psi all the pressure in the tire? Hands up for yes, then no.'),
  dict(hide=['s12-sim','s12-row'],show=['s12-cv','s12-rule'],note='Students copy the rule card. A gauge reads only the pressure above the air\'s: the gauge pressure. Absolute pressure = gauge pressure + atmospheric pressure. The gas laws always use absolute pressure, because the particles push on the walls either way.'),
  dict(hide='s12-cv',show=['s12-sim','s12-row','s12-p2'],stage='s12-sim:bar',note='The bar: the air outside adds 14.7 psi, so the tire holds 49.7 psi in all, absolute. The prediction\'s answer: no, 35 psi is only the part above the air\'s.'),
  dict(hide=['s12-sim','s12-row'],show=['s12-cv2','s12-wt'],note='Watch (the reading\'s we10): 35 psi + 14.70 psi = 49.70 psi absolute. In kPa: 49.70 psi × 6.895 kPa / 1 psi = 343 kPa. The absolute pressure is always the larger, by the air pressure.'),
  dict(hide='s12-cv2',show=['s12-cq','s12-check'],note='Hands up for A, B or C. The check stands alone. Listen for "zero means empty" (misconception 5).'),
  dict(show='s12-ans',hide='s12-q',cls={'s12-a':'right','s12-check':'done'},note='The question steps back for the answer line. ' + ans_note('A','about 1 atm, the same as the air outside. A gauge measures only the pressure above the air\'s; a flat tire\'s air is at the outside pressure.',[('B','zero: the tire is empty','an empty tire would need a vacuum inside; a flat tire is full of air at the outside pressure.'),('C','about 35 psi','35 psi is a typical gauge reading for a full tire; a flat tire\'s gauge reading is zero.')])),
  dict(hide='s12-cq',show=['s12-sim','s12-row','s12-p3'],stage='s12-sim:flat',note='The answer\'s picture: the needle swings to zero, and the bar shows only the air, 14.7 psi absolute. A flat tire still holds air at about 1 atm.')]))
# ---------- 13 pressure and altitude (wide; the prediction covers the picture; the tube and the plot over b12; the rule card and the
# model card cover it; the check alone)
S.append(slide('s13','t-concept wide','Pressure and altitude','Altitude','Reading §7.2.3',f'''    {sim('s13-sim','baro','A drawing of a mercury barometer at the left beside a plot of air pressure in kilopascals, from zero, against elevation in feet: Galveston at sea level, 760 millimeters, 101.3 kilopascals; Houston, almost the same; McDonald Observatory, 6,750 feet, the column lower; Guadalupe Peak, 8,751 feet, 549 millimeters.')}
{band('s13-row','b12',caps('s13',[('Galveston, at sea level: 760 mm, 101.3 kPa.','Galveston','c40'),('Houston, 50 ft up: almost the same.','Houston','c40'),
  ('McDonald Observatory, 6,750 ft: the column is lower.','McDonald Observatory','c40'),('Guadalupe Peak, 8,751 ft, the highest point in Texas: 549 mm.','Guadalupe Peak','c40')]),'s13-sim')}
{cover('s13-cv0',bigcard('s13-pr','Carry a barometer from Galveston up to Guadalupe Peak. What will the column do?','predict'),'predict')}
{cover('s13-cv',rulecard('s13-rule',['Air pressure comes from the weight of the air above.','Go higher, and less air is above you. So the pressure falls.']),'rule')}
{cover('s13-cv2',card('s13-c1','A model','These values come from a model of average conditions.</p><p>On a real day the pressure is a bit higher or lower.','a model'),'card')}
{cover('s13-cq',check('s13','In the U.S. Standard Atmosphere, Galveston has 101.3 kPa and Guadalupe Peak 73.1 kPa. About what share of Galveston\'s air pressure is left at the peak?',['about 28%','about 50%','about 72%'],False,'C. ' + eqline('73.1 kPa ÷ 101.3 kPa = 0.722') + ': close to three-quarters.','C',
  ['28% is the share that is lost. The share left is 72%.','Air pressure falls to half at about 5.5 km, twice the height of the peak.','Right. 73.1 kPa ÷ 101.3 kPa = 0.722: close to three-quarters.']),'check','pcover pchk')}''',
 'The reading\'s §7.2.3: "Air pressure comes from the weight of the air above. Go higher, and less air is above you. So the pressure falls. It does not fall in a straight line. Air near the ground is squeezed by the air above. So the first kilometers lose more pressure than later ones." The curve is said, not drawn: four points between 0 and 9,000 ft barely bend (plan call 12). '
 '"The weight does not press only down. It packs the air below closer together. Its particles hit every surface more often, from below and the sides too." (slide 7\'s hits). '
 'The values are the U.S. Standard Atmosphere, 1976, computed from the reading\'s own function: a model of average conditions, not a weather reading. Elevations from USGS, the observatory and the National Park Service: Galveston 6 ft, Houston 50 ft, McDonald Observatory 6,750 ft, Guadalupe Peak 8,751 ft, the highest point in Texas. At this scale Galveston and Houston are one point, so Houston replaces Galveston\'s point and one label names both. '
 'Safety: ' + HG + ' Predict now Q3\'s answer is on this slide (said on slide 21). The check is u72-s8. The bank\'s u72-r11, said: why is the air pressure lower at Guadalupe Peak? Less air lies above it; cold air still has pressure, and mountains do not push the air away. ' + mis(3),
 [dict(show=['s13-cv0','s13-pr'],note='Prediction: carry a barometer from Galveston up to Guadalupe Peak. What will the column do? Hands up for taller, the same, shorter. Listen for "a barometer reads the same everywhere" (misconception 3).'),
  dict(hide='s13-cv0',show=['s13-sim','s13-row','s13-p0'],stage='s13-sim:galv',focus='s13-sim',note='A drawing of a mercury barometer beside a plot of air pressure against elevation, from zero kPa. Galveston, at sea level: 760 mm, 101.3 kPa. Mercury is toxic, so this is a drawing.'),
  dict(hide='s13-p0',show='s13-p1',stage='s13-sim:hou',note='Houston, 50 ft up: 759 mm, 101.1 kPa, almost the same. At this scale its point sits on Galveston\'s.'),
  dict(hide='s13-p1',show='s13-p2',stage='s13-sim:mcd',note='McDonald Observatory, 6,750 ft: 592 mm, 78.9 kPa. The column is lower.'),
  dict(hide='s13-p2',show='s13-p3',stage='s13-sim:guad',note='Guadalupe Peak, 8,751 ft, the highest point in Texas: 549 mm, 73.1 kPa. The prediction\'s answer: the column falls. Predict now Q3 is answered here.'),
  dict(hide=['s13-sim','s13-row'],show=['s13-cv','s13-rule'],note='Students copy the rule card. Air pressure comes from the weight of the air above. Go higher, and less air is above you, so the pressure falls. It does not fall in a straight line: the air near the ground is squeezed by the air above.'),
  dict(hide='s13-cv',show=['s13-cv2','s13-c1'],note='These values come from the U.S. Standard Atmosphere, 1976: a model of average conditions. On a real day the pressure is a bit higher or lower.'),
  dict(hide='s13-cv2',show=['s13-cq','s13-check'],note='Hands up for A, B or C. The check stands alone, its two values in its stem.'),
  dict(show='s13-ans',hide='s13-q',cls={'s13-c':'right','s13-check':'done'},note='The question steps back for the answer line. ' + ans_note('C','about 72%. 73.1 kPa ÷ 101.3 kPa = 0.722, close to three-quarters.',[('A','about 28%','28% is the share that is lost; the share left is 73.1 ÷ 101.3 = 72%.'),('B','about 50%','air pressure falls to half at about 5.5 km, twice the height of the peak.')]))]))
# ---------- 14 one picture: what pushes, and what pushes back? (t-summary tfill: the box left; the review table, then the line and the
# write step in the column right, one block at a time and the line kept for the write)
RV = [('Pressure','P = F/A; particles hit the walls'),('The can','the steam condenses; the air outside pushes in'),
      ('Units','1 atm = 101.325 kPa = 760 torr = 760 mm Hg = 1.01325 bar = 14.7 psi'),('Manometer','open side higher: add h; gas side higher: subtract h'),
      ('Gauge','absolute = gauge + atmospheric')]
# a row's working breaks only after its "=" (eqline), so the column's width holds the units row
rvr = '\n'.join(f'          <tr><td><span class="rv"><span class="ro">{a}</span><span class="rx">{eqline(b) if " = " in b else b}</span></span></td></tr>' for a, b in RV)
S.append(slide('s14','t-summary tfill','One picture: what pushes, and what pushes back?','Summary','Reading §7.2 Review',f'''    <div class="pcol" id="s14-pc">{sim('s14-sim','wall','The summary box: fifteen nitrogen molecules moving in a box at 300 kelvins; a short blue arc marks each hit on a wall.')}{mcaps('s14-sim',[0],'s14-cap')}</div>
    <div class="s14r">
      <table class="tbl rvt" id="s14-tbl" data-label="the review table">
        <tbody>
{rvr}
        </tbody>
      </table>
      <div class="card" id="s14-th" data-label="the line"><p>Every gas pressure is particles pushing on a surface.</p></div>
      <div class="card s14wc" id="s14-w" data-label="write 90 s"><p class="tag">Write</p><ol class="frames"><li>A gas pushes on a wall because its particles {GAP}.</li></ol>{bank(["hit","move","push","pull"])}<div class="timer"></div></div>
    </div>''',
 'One picture closes period 1: the box with its particles pushing on every wall, and the reading\'s review table (Idea | In short), its five rows cut. The thread: "What pushes, and what pushes back?" '
 'The reading\'s three review lines, said: "7.2.1 Pressure is force per area. A gas pushes, never pulls. The can is crushed by the air outside once the steam inside condenses; cooling alone would lower the pressure by only a fifth." '
 '"7.2.2 A barometer measures the air with a column of mercury; a manometer compares a gas with the air. Conversions use factors built from 1 atm." "7.2.3 Gauges read the pressure above the air\'s. Air pressure falls with altitude: about 72% of Galveston\'s at Guadalupe Peak." '
 'The box is a model: 15 nitrogen molecules at 300 K, slowed, drawn 2.5 times their real size (its caption). Period 1 ends here: collect two answers. Period 2 opens with the warm-up.',
 [dict(show='s14-tbl',stage='s14-sim:sum/still',focus='s14-sim',note='The box at rest, and the review table\'s five rows. Read each row: pressure, the can, units, the manometer, the gauge. Ask for each: what pushes, and what pushes back?'),
  dict(hide='s14-tbl',show='s14-th',stage='s14-sim:sum',note='The box moves: every gas pressure is particles pushing on a surface. The table steps back for the line (one block at a time in the column).'),
  dict(hide='s14-th',show='s14-w',timer=90,note='The line steps back while students write (the column holds one card at a time). Ninety seconds of writing with the frame and the word bank. Collect two answers. Listen for "the particles pull" (misconception 1). End of period 1.')]))
# ---------- 15 warm-up (period 2 starts; the questions first, then the timer with the frames and the bank, then one answer per press)
WU = [('Why does a pushpin\'s point go into a board?','The same push lands on a tiny area, so the pressure is high.'),
      ('What holds up the mercury in a barometer?','The air pushing on the mercury in the open dish.'),
      ('A tire gauge reads 35 psi. What is the absolute pressure?','35 psi + 14.7 psi = 49.7 psi.')]
wur = '\n'.join(f'        <tr><td>{q}</td><td class="slot"><span data-b="s15-a{k+1}" data-label="answer {k+1}">{a}</span></td></tr>' for k, (q, a) in enumerate(WU))
S.append(slide('s15','t-turn two','Warm-up','Warm-up','Reading §7.2.1 to §7.2.3',f'''    <div class="qrow" id="s15-q" data-label="answer in your notebook, 90 s">
      <div class="card"><p>Answer in your notebook.</p><ol class="frames"><li>The same push on a {GAP} area gives a {GAP} pressure.</li><li>The air pushes on the {GAP}.</li><li>Absolute = gauge + {GAP}.</li></ol>{bank(["tiny","higher","dish","atmospheric","14.7"])}</div>
      <div class="timer"></div>
    </div>
    <table class="tbl fill wu" id="s15-tbl">
      <thead><tr><th>Question</th><th>Answer</th></tr></thead>
      <tbody>
{wur}
      </tbody>
    </table>''',
 'Period 2 starts here. The three questions retrieve period 1, one per objective: pressure as force on an area (slides 2 and 6), the barometer (slide 9), and gauge and absolute pressure (slide 12). The frames and the bank are the support for the written answers.',
 [dict(note='Students read the three questions while you take attendance.'),
  dict(show='s15-q',timer=90,note='Ninety seconds. Students answer in the notebook with the three frames; the word bank stays up.'),
  dict(show='s15-a1',note='The same push lands on a tiny area, so the pressure is high: P = F/A (slide 6). Ask: what pushes, and what pushes back?'),
  dict(show='s15-a2',note='The air pushing on the mercury in the open dish (slide 9). Listen for "the vacuum pulls it up" (misconception 1).'),
  dict(show='s15-a3',note='35 psi + 14.7 psi = 49.7 psi absolute (slide 12). Absolute = gauge + atmospheric.')]))
# ---------- 16 I do, we do, you do (t-example: the gauge left, an accumulating column right, 7.1's layout; on the you do the gauge steps
# back and the table takes the whole width: the gauge has no you-do stage, and the bench proved it only in the 58% column)
STEPS4 = ['Write what is given, with units.','Say which pressures are gauge and which are absolute.','Pick the equation or the factor. The unit you have goes on the bottom.','Check the size of the answer.']
YD = [('1. A phone screen is 15.0 cm × 7.00 cm. What force does air at 101,325 Pa put on it?',
       f'A = {GAP} m × {GAP} m = {GAP} m²; F = 101,325 N/m² × {GAP} m² = {GAP} N','0.150 m × 0.0700 m = 0.01050 m²; × 101,325 N/m² = 1,064 N'),
      ('2. A sensor reads an absolute pressure of 620 torr. What is that in atm?',
       f'620 torr × 1 atm / {GAP} torr = {GAP} atm','620 torr × 1 atm / 760 torr = 0.816 atm'),
      ('3. A car\'s door sticker asks for 35 psi. What is that in kPa?',
       f'35 psi × {GAP} kPa / 1 psi = {GAP} kPa','35 psi × 6.895 kPa / 1 psi = 241 kPa, a gauge pressure')]
ydr = '\n'.join(f'        <tr><td><span class="yq">{q}</span><span class="yfa"><span class="yf" id="s16-f{k+1}">{f}</span><span class="slot ya" data-b="s16-a{k+1}" data-label="answer {k+1}">{a}</span></span></td></tr>' for k, (q, f, a) in enumerate(YD))
S.append(slide('s16','t-example w58','Gauge, absolute and altitude: I do, we do, you do','Practice','Reading §7.2.1 to §7.2.3',f'''    <div class="leftcol" id="s16-lc"><div class="stack">
      {sim('s16-sim','gauge','A drawing of a basketball with a gauge reading 8.0 pounds per square inch in Galveston; then a stacked bar of absolute pressure, the air 14.7 and the gauge 8.0, 22.7 in all; then at Guadalupe Peak the air part falls to 10.6 and the gauge part rises to 12.1, the total still 22.7.')}
    </div>{mcaps('s16-sim',[0],'s16-cap')}</div>
    <div class="col acc" id="s16-col">
      <div class="card stepscard" id="s16-steps" data-label="steps"><p class="tag">Steps</p><ol class="steps">
''' + '\n'.join(f'        <li><span class="k">{k+1}.</span><span>{b}</span></li>' for k, b in enumerate(STEPS4)) + f'''</ol></div>
      <div class="card ido" id="s16-i" data-label="I do"><p class="tag">I do: a basketball</p><ol class="isteps">
        <li id="s16-i1" data-label="I do: question">A basketball reads 8.0 psi on a gauge in Galveston. The air is at 14.7 psi. What is the absolute pressure inside?</li>
        <li id="s16-i2">{eqline('absolute = gauge + atmospheric')}</li>
        <li id="s16-i3">{eqline('= 8.0 psi + 14.7 psi')}</li>
        <li id="s16-i4" data-label="I do: answer">{eqline('= 22.7 psi')}</li>
        <li id="s16-i5">About 1.5 times the air's pressure.</li></ol></div>
      <div class="card ido" id="s16-w" data-label="we do"><p class="tag">We do: Guadalupe Peak</p><ol class="isteps">
        <li id="s16-w1" data-label="we do: question">Carry the ball to Guadalupe Peak, where the air is 10.6 psi. What does the gauge read?</li>
        <li id="s16-w2">{eqline('gauge = absolute − atmospheric')}</li>
        <li id="s16-w3" data-label="we do: answer">{eqline('= 22.7 psi − 10.6 psi = 12.1 psi')}</li></ol></div>
      {card('s16-c1','The ball','The ball\'s air did not change. The air outside pushes less.','the ball')}
      <div class="ydw" id="s16-yd" data-label="you do">
        <div class="qrow" id="s16-yq"><div class="card" data-zoom="none"><p>Show each step with its units.</p>{bank(["0.150","0.0700","760","6.895"])}</div><div class="timer"></div></div>
        <table class="tbl compact yd ydstack" id="s16-ydt" data-label="you do table"><tbody>
{ydr}
        </tbody></table>
      </div>
    </div>''',
 'The steps card is the deck\'s own order of work: write what is given, with units; say which pressures are gauge and which are absolute; pick the equation or the factor, the unit you have on the bottom; check the size of the answer. Beside step 4, say the reading\'s three checks for any conversion: Units, Size, Kind. '
 'I do: the reading\'s Finish it (we11), "A basketball is pumped to 8.0 psi on a gauge in Galveston, where the air is at 14.7 psi. What is the absolute pressure inside?" 8.0 psi + 14.7 psi = 22.7 psi absolute, about 1.5 times the air\'s pressure. Its hint: "Absolute pressure is always larger than the gauge reading." '
 'We do: the reading\'s On your own (we12), "The ball is carried in a backpack up the trail to Guadalupe Peak, where the U.S. Standard Atmosphere gives 10.6 psi. Its air keeps the same temperature and volume. What does the gauge read now?" 22.7 psi − 10.6 psi = 12.1 psi. The NBA rule: a game ball holds between 7.5 and 8.5 psi on its gauge. '
 'You do (plan call 9): row 1 is the reading\'s we2 (hint "Use pascals, not kilopascals, and square meters, not square centimeters."; its Not yet: "Change each side to meters first: 0.150 m × 0.0700 m. Then multiply the area by 101,325 N/m²."); row 2 is we9 (0.816 atm is also 82.7 kPa); row 3 is we8 (hint "A kPa is the smaller unit, so the number grows."; the 35 psi stays a gauge pressure after converting, the third check). '
 'The reading\'s Not yet for every row: "Write down what is given and what is asked, then check that the units cancel. Say which pressures are gauge and which are absolute." The bank\'s u72-r12, said: at the peak the gauge reads about 12.1 psi; 3.9 psi subtracts the drop in air pressure, and 8.0 psi forgets that the air outside changed.',
 [dict(show='s16-steps',stage='s16-sim:ball',note='The steps of every task today: write what is given, with units; say which pressures are gauge and which are absolute; pick the equation or the factor, the unit you have on the bottom; check the size of the answer.'),
  dict(hide='s16-steps',show=['s16-i','s16-i1'],stage='s16-sim:ball',note='I do: a basketball reads 8.0 psi on a gauge in Galveston, where the air is at 14.7 psi. What is the absolute pressure inside? Think aloud: step 2, the 8.0 psi is a gauge pressure. The steps card steps back.'),
  dict(show=['s16-i2','s16-i3','s16-i4','s16-i5'],stage='s16-sim:ball/abs',note='Absolute = gauge + atmospheric = 8.0 psi + 14.7 psi = 22.7 psi, about 1.5 times the air\'s pressure. The hint: absolute pressure is always larger than the gauge reading. The bar shows it.'),
  dict(hide=['s16-i1','s16-i3'],show=['s16-w','s16-w1'],note='We do: carry the ball to Guadalupe Peak, where the air is 10.6 psi. What does the gauge read? Students say each step before the press: which pressure stays the same? The I-do card shrinks to its result.'),
  dict(show=['s16-w2','s16-w3'],stage='s16-sim:peak',note='Gauge = absolute − atmospheric = 22.7 psi − 10.6 psi = 12.1 psi. The bar: the air part falls to 10.6, the gauge part rises to 12.1, the total stays 22.7.'),
  dict(show='s16-c1',note='The ball\'s air did not change. The air outside pushes less, so the gauge reads more. The NBA rule: a game ball holds 7.5 to 8.5 psi on its gauge.'),
  dict(hide=['s16-lc','s16-steps','s16-i','s16-w','s16-c1'],show=['s16-yd','s16-yq','s16-ydt','s16-f1','s16-f2','s16-f3'],cls={'s16':'yd'},note='You do: three tasks in the notebook, one per row; the gauge steps back and the table takes the whole width. Show each step with its units. Each row has a frame; the word bank holds the numbers to fill in. Read the three rows aloud.'),
  dict(timer=180,label='timer 3 min',note='Three minutes of silent work. Circulate and read the units, not only the numbers. Hints: row 1, use pascals and square meters; row 3, a kPa is the smaller unit, so the number grows.'),
  dict(show='s16-a1',hide='s16-f1',note='0.150 m × 0.0700 m = 0.01050 m²; 101,325 N/m² × 0.01050 m² = 1,064 N. The air on the other side of the phone balances it.'),
  dict(show='s16-a2',hide='s16-f2',note='620 torr × 1 atm / 760 torr = 0.816 atm, which is also 82.7 kPa. An atm is a large unit, so the number is near 1.'),
  dict(show='s16-a3',hide='s16-f3',note='35 psi × 6.895 kPa / 1 psi = 241 kPa. Like the 35 psi, it is a gauge pressure: converting units never changes the kind.')]))
# ---------- 17 checkpoint routine
steps = [('Think · 30 s','alone, no talking'),('Talk · 60 s','tell your partner, then listen'),('Write · 90 s','use the sentence frames'),('Self-check','tick each criterion; did you say what pushes, and what pushes back?'),('Compare','read the sample and fix one line')]
sr = '\n'.join(f'        <li id="s17-s{k+1}"><b class="lbl">{a}</b><span>{b}</span></li>' for k,(a,b) in enumerate(steps))
S.append(slide('s17','t-routine','Checkpoint routine','Checkpoint','Objectives 7.2.1 to 7.2.3',f'''    <div class="card prompt"><p>Each checkpoint: five steps.</p></div>
    {rail('s17')}
    <ol class="steprows">
{sr}
    </ol>''',
 'Routine for slides 18 to 20: think 30 s, talk 60 s, write 90 s, self-check, compare, as 7.1. The self-check adds the thread: "Did you say what pushes, and what pushes back?"',
 [dict(note='Explain that the routine repeats for each question.')]+
 [dict(cls=dict([(f's17-r{j+1}','done') for j in range(k)]+[(f's17-s{j+1}','') for j in range(k)]+[(f's17-r{k+1}','now'),(f's17-s{k+1}','now')]),label=['think','talk','write','self-check','compare'][k],note=n) for k,n in enumerate(['Think: silent, no pencils.','Talk: partner A first, then partner B.','Write: the sentence frames and word bank stay on screen.','Self-check: tick each criterion you met. Did you say what pushes, and what pushes back?','Compare: read the sample answer and fix one line.'])]))
# ---------- 18 to 20 checkpoints (7.1's routine; the question steps back on the self-check frame, so the criteria fit the 35-word budget)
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
          dict(show=f'{p}-check',hide=f'{p}-pr',cls={f'{p}-r3':'done',f'{p}-r4':'now'},note='The question steps back for the criteria (the 35-word budget); the frames stay above them. Students tick each criterion they met and fix one line. Did they say what pushes, and what pushes back?'),
          dict(show=f'{p}-sample',cls={f'{p}-r4':'done',f'{p}-r5':'now'},note=notes[1])]
    return slide(sid,'t-routine',title,'Checkpoint',ref,body,'Routine: think 30 s, talk 60 s, write 90 s, self-check, compare. The question stays on screen until the self-check.',fr)
S.append(checkpoint('s18','Checkpoint 1','Objective 7.2.1',
  'A student says the air is too light to push hard on anything. Use the 10.0 cm card to explain the error.',
  'Read the question. How hard does the air push on the card?',
  [f'Air pushes about {GAP} N on each cm².',f'On the card, that is about {GAP} N.',f'The card is not crushed because {GAP}.'],
  ['10','1,013','the other side','balance','pulls'],
  ['about 10 N on each cm²?','about 1,013 N on the card?','an equal push on the other side?'],
  'Air pushes about 10 N on each cm². On the card, that is about 1,013 N. The card is not crushed because the air pushes on the other side too.',
  ['Read the prompt aloud. Ask: what does the air push with on each square centimeter, and on the whole card?','Compare with the sample. Reading §7.2.1: 101,325 Pa is about 10 N on each cm² (slide 6\'s skin card); on the card\'s 0.0100 m² that is about 1,013 N; the air pushes just as hard on its other side, so the pushes balance.'],
  '"the air weighs almost nothing" (' + mis(2) + ')'))
S.append(checkpoint('s19','Checkpoint 2','Objective 7.2.2',
  'A manometer\'s mercury stands 82 mm higher on the open side. The air is at 745 mm Hg.</p><p>Find the gas pressure. Do you add or subtract? Explain.',
  'Read the question. Which side is higher?',
  [f'The mercury is higher on the {GAP} side.',f'So the gas pushes {GAP} than the air.',f'Gas pressure = 745 mm Hg {GAP} 82 mm Hg = {GAP} mm Hg.'],
  ['open','gas','harder','weaker','+','−'],
  ['the mercury higher on the open side?','the gas pushes harder than the air?','add h to the air\'s pressure?'],
  'The mercury is higher on the open side. So the gas pushes harder than the air. Gas pressure = 745 mm Hg + 82 mm Hg = 827 mm Hg.',
  ['Read the prompt aloud. This is slide 11\'s flask A. Ask: which way did the mercury move, and which side pushed harder?','Compare with the sample. The bank\'s u72-r9, written: the gas pushes the mercury toward the open side, so it is above the air pressure: 745 + 82 = 827 mm Hg. Its slips: 663 mm Hg (subtracting, right only if the mercury stood higher on the gas side) and 82 mm Hg (only the difference).'],
  '"subtract, because the gas side is lower" (the bank\'s 663 mm Hg).'))
S.append(checkpoint('s20','Checkpoint 3','Objective 7.2.3',
  'At Guadalupe Peak, a mercury barometer stands about 549 mm high.</p><p>At Galveston it stands about 760 mm. Why is it lower at the peak?',
  'Read the question. What does the air pressure come from?',
  [f'Air pressure comes from the {GAP} of the air above.',f'At the peak, {GAP} air lies above.',f'So the air holds the mercury only about {GAP} mm high.'],
  ['weight','less','549','760','colder'],
  ['the weight of the air above?','less air above the peak?','a shorter column, about 549 mm?'],
  'Air pressure comes from the weight of the air above. At the peak, less air lies above. So the air holds the mercury only about 549 mm high.',
  ['Read the prompt aloud. Ask: what holds the column up (slide 9), and what is above the peak (slide 13)?','Compare with the sample. The bank\'s u72-r11 and misconception 3, written: less air lies above the peak, so less weight of air presses down; the peak stands 2,667 m above sea level. Cold air still has pressure, and mountains do not push the air away.'],
  '"cold air has no pressure" (the bank\'s second option; ' + mis(3) + ')'))
# ---------- 21 predictions and exit ticket
def pa(p, n, q, letter, right, reason, lab, extra=''):
    # a slide-4 stem is said, not shown (q=None), where the answer card would pass the 35-word budget with the hands-up line
    qp = f'<p class="q">{q}</p>' if q else ''
    return f'''      <div class="card check done" id="{p}" data-label="{lab}" data-mode="none"><p class="tag">Question {n}</p>{qp}<ol class="opts" data-lay="row"><li class="opt right"><b>{letter}</b><span>{right}</span></li></ol>{extra}<p class="reason">{reason}</p></div>'''
SELF = ['the steam condenses','almost nothing pushes out','the air outside pushes in','cooling alone pushes far less']
BANK21 = ['pressure','collisions','condense','atmospheric pressure','push','vacuum','kPa','newtons per square centimeter']
S.append(slide('s21','t-routine t-exit','Predictions and exit ticket','Exit ticket','Objectives 7.2.1 to 7.2.3',f'''    <div class="stack">
      <div class="phaseA" id="s21-A" data-label="answers">
        <div class="stack">
{pa('s21-p1',1,None,'B','About 10 N, the weight of a 1 kg bag of sugar.','101,325 N on each m² is 10.1 N on each cm².','answer 1')}
{pa('s21-p2',2,None,'C','No: they are equal for all practical purposes.','1 atm is exactly 760 torr, and 1 torr = 1 mm Hg.','answer 2')}
{pa('s21-p3',3,Q3,'A',QO3[0],'Less air lies above, so the column stands about 549 mm, not 760.','answer 3')}
        </div>
        <p class="handsup">Hands up if you predicted this.</p>
      </div>
      <div class="phaseB" id="s21-B" data-label="exit ticket">
        <div class="card prompt reg dq"><p>{DQ}</p></div>
        <ol class="rail"><li id="s21-r1">Claim</li><li id="s21-r2">Evidence</li><li id="s21-r3">Reasoning</li><li id="s21-r4">Self-check</li><li id="s21-r5">Sample</li></ol>
        <div class="rt-main">
          <div class="acc">
            <div class="card phase" id="s21-fr" data-label="claim"><p class="tag">Write</p><ol class="frames">
              <li id="s21-f1">At first the air inside and outside the can {GAP}.</li>
              <li id="s21-f2" data-label="evidence">In the cold water, the steam inside {GAP}.</li>
              <li id="s21-f3" data-label="reasoning">With almost no particles hitting the inside walls, {GAP}.</li>
              <li id="s21-f4">Cooling alone would push far less because {GAP}.</li>
            </ol>
            <p class="bank" id="s21-bank"><b>Word bank:</b> ''' + ' '.join(f'<span>{b}</span>' for b in BANK21) + f'''</p></div>
            <div class="card" id="s21-check" data-label="self-check"><p class="tag">Self-check: did you write</p><p class="chips">{''.join(f'<span class="chip"><span class="line">{c}</span></span>' for c in SELF)}</p></div>
            <div class="card reg" id="s21-sample" data-label="sample: claim and evidence"><p class="tag">Sample: claim and evidence</p><p>At first the air inside and outside the can pushed equally. In the cold water, the steam inside condensed to a few drops.</p></div>
            <div class="card reg" id="s21-sample2" data-label="sample: reasoning"><p class="tag">Sample: reasoning</p><p>With almost no particles hitting the inside walls, the outside air pushed in. Cooling alone would leave 79.6 kPa inside to push back.</p></div>
          </div>
          <div class="timer"></div>
        </div>
      </div>
    </div>''',
 'Predictions from slide 4 come back first; students check their letters against the counts. Each reason is the anticipation guide\'s own feedback, cut: ag2 "Air at 1 atm pushes with 101,325 newtons on each square meter, which is 10.1 newtons on each square centimeter."; ag4 "1 atm is exactly 760 torr, and 1 torr equals 1 mm Hg to better than one part in a million."; ag3 "Less air lies above the peak, so the air holds the mercury about 549 mm high instead of about 760 mm." '
 'ag1 and ag5, said: the can is not pulled in, since a gas cannot pull; a tire gauge that reads zero still has air at about 1 atm in the tire. '
 'Then the CER exit ticket on the driving question, which stays on screen throughout. The four frames are the reading\'s own starters (its Summarize: "Answer the driving question in 3 to 4 sentences."), in claim, evidence and reasoning order; the bank is the reading\'s. '
 'The blueprint\'s assess line: "A correct number does not prove a correct setup." Ask for the reasoning, not only the 2.3 kPa. Collect the exit tickets.',
 [dict(show=['s21-A','s21-p1'],note='Question 1 again (said, not shown: the 35-word budget): how hard does the air push on 1 square centimeter of your skin? Answer 1: B, about 10 N, the weight of a 1 kg bag of sugar. 101,325 N on each m² is 10.1 N on each cm² (slide 6). Hands up if you predicted it. Compare with the counts from slide 4.'),
  dict(hide='s21-p1',show='s21-p2',note='Question 2 again (said, not shown): are the mm Hg and the torr very different units? Answer 2: C, no: they are equal for all practical purposes. 1 atm is exactly 760 torr, and 1 torr = 1 mm Hg (slide 10).'),
  dict(hide='s21-p2',show='s21-p3',note='Question 3 again: where does a mercury barometer stand lower, Galveston or Guadalupe Peak? Answer 3: A, lower at Guadalupe Peak. Less air lies above, so the column stands about 549 mm, not 760 (slide 13).'),
  dict(hide='s21-A',show=['s21-B','s21-fr','s21-f1'],cls={'s21-r1':'now'},note='Exit ticket on the driving question. Claim first: at first, how did the air inside and outside the can push?'),
  dict(show='s21-f2',cls={'s21-r1':'done','s21-r2':'now'},note='Evidence: what the steam inside did in the cold water (slide 8).'),
  dict(show=['s21-f3','s21-f4'],cls={'s21-r2':'done','s21-r3':'now'},timer=180,label='write 3 min',note='Reasoning: what pushes, and what stopped pushing back? Then why cooling alone would push far less. Three minutes of writing.'),
  dict(show='s21-check',cls={'s21-r3':'done','s21-r4':'now'},note='Self-check with the four chips: the steam condenses; almost nothing pushes out; the air outside pushes in; cooling alone pushes far less.'),
  dict(show='s21-sample',cls={'s21-r4':'done','s21-r5':'now'},note='Compare the claim and the evidence with the sample.'),
  dict(hide=['s21-fr','s21-check','s21-sample'],show='s21-sample2',note='Compare the reasoning with the sample; the second card replaces the first (the 35-word budget). A correct number does not prove a correct setup. Collect the tickets.')]))
# ---------- 22 rate your learning
T = [(a, b.rstrip('.'), c) for (a, b), c in zip(ICANF, ['slides 6 to 8','slides 9 to 11','slides 12, 13'])]
# deck 7.1's slide 25: the three targets under the tag "I can", all shown from the first frame; the highlight moves row by row
# (teacher review R2: bare codes read as missing text); checklist rows without the end period, so the slide's prose grade stays 8 or less
rt = '\n'.join(f'        <li id="s22-t{k+1}"><span><b class="mono lbl">{a}</b> {b}</span><span class="rev small">Review: {c}</span></li>' for k,(a,b,c) in enumerate(T))
S.append(slide('s22','t-routine','Rate your learning','Reflect','All objectives',f'''    <div class="scale lbl"><span>1 finger: not yet</span><span>2 fingers: almost</span><span>3 fingers: I can teach it</span></div>
    <p class="tag">I can</p>
    <ol class="rate">
{rt}
    </ol>''',
 'Fingers 1 to 3 for each target. Students below 3 revisit the review slides named on the right, then the missions.',
 [dict(note='Explain the scale: 1 not yet, 2 almost, 3 I can teach it.')]+
 [dict(cls=dict([(f's22-t{j+1}','') for j in range(k)]+[(f's22-t{k+1}','now')]),label=f'target {k+1}',note=f'Fingers for target 7.2.{k+1}: read it aloud. Note who shows 1 and point to the review slides.') for k in range(3)]))
# ---------- 23 next
S.append(slide('s23','t-summary tnext','Next','Next','Missions 7.2',f'''    <div class="mrow m3">
      <div class="mission card">{use('ic-m1','Icon: a mercury barometer in front of a mountain','',vb='0 0 160 120')}<b>Barometer readings</b><span>4 tasks</span></div>
      <div class="mission card">{use('ic-m2','Icon: a pressure in the middle with arrows out to other units','',vb='0 0 160 120')}<b>Unit conversions</b><span>4 cases</span></div>
      <div class="mission card">{use('ic-m3','Icon: a gauge dial beside a stacked bar of absolute pressure','',vb='0 0 160 120')}<b>Gauge and absolute</b><span>4 cases</span></div>
    </div>
    <div class="card"><p class="big">Next: Lesson 7.3 squeezes a gas and measures how its pressure changes.</p></div>''',
 'Missions for Lesson 7.2: Barometer readings (4 tasks, one for each Texas place), Unit conversions (4 cases), Gauge and absolute (4 cases). They fill the rest of period 2, about 20 minutes. '
 'The reading\'s Next: "Missions for Lesson 7.2: Barometer readings, Unit conversions, and Gauge and absolute. Lesson 7.3 then squeezes a gas and measures how its pressure changes." (shortened to one line).',
 [dict(note='Point to the three missions; they fill the rest of the period. Next: Lesson 7.3 squeezes a gas and measures how its pressure changes.')]))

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
assert len(S) == 23
open(OUT, 'w', encoding='utf-8').write(html)
# budget.json: each slide's minutes, the sum of its frames' t (B11)
BUD = {k: round(sum(v), 3) for k, v in TIMES.items()}
open(os.path.join(os.path.dirname(__file__), 'budget.json'), 'w', encoding='utf-8').write(json.dumps(BUD) + '\n')
P1, P2 = sum(BUD[f's{i:02d}'] for i in range(1, 15)), sum(BUD[f's{i:02d}'] for i in range(15, 24))
assert abs(P1 - 46.25) < 1e-9 and abs(P2 - 26.75) < 1e-9, (P1, P2)
print('slides:', len(S))
