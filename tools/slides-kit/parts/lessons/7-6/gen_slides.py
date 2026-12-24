# Generates slides.html: the 24 slides of Lesson 7.6, Dalton's law of partial pressures (workshop/plan/7-6.md revision 2, section 5;
# brief 01 section B). Run by build.py 7 6. Helpers copied and adapted from parts/lessons/7-4/gen_slides.py (7.1's pattern; lessons
# never import each other).
# Each animation is placed only in the rooms the scratch bench proved for its stage (gen_scratch.py ROOMS): the hook (slide 2); the
# launch with its band (slide 3); a wide concept slide's picture over its band b<C><M> (C caption-row lines, M model-caption lines): the
# mixture box over b12 (slide 6), the three boxes over b22 (slides 7, 8), the share and the balance over b21 (slides 9, 10), the air
# bars over b22 (slide 14), the vapor sketch over b22 (slide 15); a picture beside the 691 px side column, which then stops above the
# band b01 or b02 (the model caption alone): the share's and the balance's first frames (slides 9, 10, b01), the air's Finish it
# (slide 14, b02), the narrow tube (slide 16, b01); slide 12's summary column; slide 17's example column (52 : 48, t-example w52). A card, a rule card,
# a prediction with no picture or a check covers the picture area (pcover; a check pchk), one at a time, as 7.1 covered its pictures;
# beside a picture a card stands in the side column.
import json, os, re, html as H
OUT = os.path.join(os.path.dirname(__file__), 'slides.html')
def js(v): return json.dumps(v, ensure_ascii=False)
# minutes per frame (RULES 9: about 0.25 per reveal, a check and a rule card about a minute each, timers at least their minutes): the
# frame minutes plan section 5 lists, in order; budget.json holds the sums (period 1 40.5, period 2 41.75)
TIMES = {
 's01':[0.5], 's02':[0.25,0.5,0.5,0.5,0.75], 's03':[0.25,0.5,0.5,0.25,0.5,0.25,0.25,1.0], 's04':[0.5,0.75,0.75], 's05':[0.5,0.75,0.75,0.5],
 's06':[0.25,0.5,1.0,1.0,0.5,0.25,0.25,0.25], 's07':[0.25,0.25,0.5,1.0,0.25,1.0,0.5,0.5], 's08':[1.0,0.25,0.5,0.5,0.25,0.5,0.25,1.0,0.5],
 's09':[0.25,0.5,1.0,0.25,0.5,0.25,1.0,0.5], 's10':[0.25,0.5,0.5,1.0,0.75,0.5,1.0,0.5], 's11':[0.5,0.25,0.5,1.0,0.5,0.25,0.25,0.5],
 's12':[0.25,0.25,0.25,0.25,0.25,0.25,0.5,1.5], 's13':[0.25,1.5,0.25,0.25,0.25], 's14':[0.25,0.5,1.0,0.5,0.25,1.0,0.5,0.5,0.5],
 's15':[0.5,0.25,0.5,1.0,0.25,0.5,1.0,0.5], 's16':[0.25,0.5,0.5,1.0,0.5,0.25,1.0,0.5], 's17':[1.0,0.25,0.5,0.5,0.25,0.25,0.5,0.5,0.25,0.25,3.0,0.25],
 's18':[0.5,0.1,0.1,0.1,0.1,0.1], 's19':[0.2,0.5,1,1.5,0.025,0.025], 's20':[0.2,0.5,1,1.5,0.025,0.025], 's21':[0.2,0.5,1,1.5,0.025,0.025],
 's22':[0.5,0.25,0.25,0.5,3.0,0.5,0.5], 's23':[0.25,0.25,0.25,0.25], 's24':[0.5]}
NOTES_ALL = {}
# the symbols' subscripts as the reading writes them (P<sub>O₂</sub>, X<sub>He</sub>, n<sub>total</sub>): written P_O₂ here
SUBS = r'total|barometer|gas|H₂O|H₂|N₂|O₂|He|Ar|A|B|C'
def sb(t): return re.sub(rf'\b([PXn])_({SUBS})(?![A-Za-z₀-₉])', r'\1<sub>\2</sub>', t)
def frames(sid, fr):
    assert len(TIMES[sid]) == len(fr), (sid, len(TIMES[sid]), len(fr))
    for f, t in zip(fr, TIMES[sid]): f['t'] = t
    # the runtime's cue names the next frame by its first shown block's data-label: containers (hosts, bands, covers, the side column)
    # go after the block the frame is about
    for f in fr:
        if isinstance(f.get('show'), list):
            f['show'] = sorted(f['show'], key=lambda i: bool(re.search(r'-(sim\d?|row\w?|side|cv\d?|cq|tl|col|tbl)$', i)))
        if 'note' in f: f['note'] = sb(f['note'])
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
# number after it; then the exponents as <sup> (B12: 6.3's sup-gap rule)
SUPD = '⁰¹²³⁴⁵⁶⁷⁸⁹⁻'
UNITS = r'g/mol|kPa|mL|mol|L|K|°C|g|m|nm|s|min|atm|billion|times'
def nb_text(t):
    t = re.sub(rf'([\d{SUPD}]\.?) ({UNITS})(?![\w/²³])', r'\1&nbsp;\2', t)
    t = re.sub(r'([\d{SUPD}]\.?) (g/mol)', r'\1&nbsp;\2', t)
    t = re.sub(r'\b(Unit|Lesson) (\d)', r'\1&nbsp;\2', t)
    t = re.sub(r'(\S) ([÷×−=+→]) ([\d(√∛−\[])', r'\1&nbsp;\2&nbsp;\3', t)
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
            # (the feedback's non-breaking spaces as the character itself, so the shown line and the option's data-fb read the same)
            part = re.sub(r'data-fb="([^"]*)"', lambda m: 'data-fb="' + H.escape(sb(nb_text(H.unescape(m.group(1)))).replace('&nbsp;', '\u00a0'), quote=True) + '"', part)
            out.append(part)
        else:
            out.append(part if skip else sb(sup_text(nb_text(part))))
    return ''.join(out)
# a write-frame blank keeps its punctuation (6.1)
def gapkeep(h):
    return re.sub(r'<span class="gap"></span>([.,;:?!)%])', r'<span class="gapk"><span class="gap"></span>\1</span>', h)
# a working on screen breaks only right after its "=" (the teacher's equation rule; B2): each piece up to and with its "=" a no-wrap span
def eqline(s):
    parts = s.split(' = ')
    return ' '.join(f'<span class="nw">{p}{" =" if k < len(parts) - 1 else ""}</span>' for k, p in enumerate(parts))
def slide(sid, cls, title, sec, ref, body, notes, fr, bodycls=''):
    per = '1' if int(sid[1:]) <= 12 else '2'
    body = gapkeep(nb_html(body))
    notes = sb(notes)
    NOTES_ALL.setdefault(sid, []).append(notes)
    BODIES[sid] = (title, body)
    return f'''<section class="slide {cls}" id="{sid}" data-period="{per}" data-title="{title}" data-sec="{sec}" data-ref="{ref}">
  <h2>{title}</h2>
  <div class="body{(" " + bodycls) if bodycls else ""}">
{body}
  </div>
  <aside class="notes">{notes}</aside>
  {frames(sid, fr)}
</section>
'''
BODIES = {}
# as the readability audit counts: tokens with a letter (a subscript is its own token)
def words(t): return len([w for w in re.sub(r'<[^>]+>', ' ', sb(t)).split() if re.search(r'[A-Za-z]', w)])
def optli(p, opts, right, fb):
    out = ''
    for l, t, f in zip('ABCD', opts, fb or [None] * 4):
        g = f' data-ok="{1 if l == right else 0}" data-fb="{H.escape(f, quote=True)}"' if f is not None else ''
        out += f'<li class="opt" id="{p}-{l.lower()}"{g}><b>{l}</b><span>{t}</span></li>'
    return out
CHECKS = {}
def check(p, q, opts, col, ans, right, fb):
    # the plan marks every option list "one row" (col False) or "stacked" (col True); fb: one feedback line per option (the bank's, cut;
    # the right one is its reason, "Right." first). The check frame stays inside the 35-word budget; the answer frame too, the stem
    # stepping back as 7.1's (CHECKS records the counts)
    L = 'col' if col else 'row'
    nq, no, na = words(q), sum(words(o) for o in opts), words(ans)
    assert nq + no <= 35, (p, nq + no)
    CHECKS[p] = dict(right=right, col=col, q=q, opts=opts, ans=ans, fb=fb, check_words=nq + no, answer_words=no + na)
    assert no + na <= 35, (p, no + na)
    for f in fb:
        for s in re.split(r'(?<=[.?!])\s+', f):
            assert words(s) <= 14, (p, s)
    return f'''      <div class="card check" id="{p}-check" data-label="check">
        <p class="tag">Check</p>
        <p class="q" id="{p}-q">{q}</p>
        <ol class="opts{' col1' if col else ''}" id="{p}-opts" data-lay="{L}">{optli(p, opts, right, fb)}</ol>
        <div class="af"><p class="ans" id="{p}-ans" data-label="answer">{ans}</p><p class="fb" aria-live="polite"></p></div>
      </div>'''
def ansframe(p, right, note):
    # the answer frame (7.1's): the question steps back, the marked option and the reason line stay
    return dict(show=f'{p}-ans', hide=f'{p}-q', cls={f'{p}-{right.lower()}': 'right', f'{p}-check': 'done'}, note=note)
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
# own numbers (sims-76 captions(): p.simcap[data-cap][data-k], with the tube's "Simulation only." badge); a zoom unit of its own
# the tube's model caption is its badge alone, "Simulation only." (two words, 34 px): at the zoom's 2.2x ceiling it fills 39% of the
# screen (the zoom audit asks 60%), so on slides 16 and 17 it stays out of the zoom cycle, as 6.2's two short captions (NOZOOM there);
# the animation and its parts remain the frame's units; slide 3 zooms it inside its caption band (report: deviations)
def mcaps(host, ks, i, nozoom=False):
    z = 'none' if nozoom else 'caption'
    return ''.join(f'<p class="simcap lbl" id="{i}-m{k}" data-cap="{host}" data-k="{k}" data-label="model caption" data-zoom="{z}"></p>' for k in ks)
def band(bid, cls, caps=(), host=None, ks=(0,), grp=False, nozoom=False):
    # a band under a wide slide's picture, as the bench built it (gen_scratch.py band()): the frame's caption rows (44 px, or 40 px with
    # c40), then the model caption (34 px). grp: the band zooms as one unit
    cs = ''.join(f'\n      <p class="caprow{(" " + c) if c else ""}" id="{i}" data-label={js(lab)}>{t}</p>' for i, t, lab, c in caps)
    st = f'<div class="stack">{cs}\n    </div>' if caps else '<div class="stack"></div>'
    ms = mcaps(host, ks, bid, nozoom) if host else ''
    if grp:
        ms = ms.replace(' data-zoom="caption"', '')
        return f'''    <div class="ptrow rows {cls}" id="{bid}" data-label="caption"><div class="capgrp" id="{bid}-g" data-zoom="caption" data-label="the caption band">{st}{ms}</div></div>'''
    return f'''    <div class="ptrow rows {cls}" id="{bid}" data-label="caption">{st}{ms}</div>'''
def caps(p, rows, start=0):
    # rows: (text, label) or (text, label, class)
    return [(f'{p}-p{k+start}', r[0], r[1], r[2] if len(r) > 2 else '') for k, r in enumerate(rows)]
def cover(i, inner, lab, cls='pcover'):
    return f'    <div class="{cls}" id="{i}" data-label="{lab}">{inner}</div>'
def rulecard(i, lines, tag='Rule', cls='', lab='rule'):
    # lines: text, or (text, extra class) for a label line (.lbl: outside the prose budget)
    ps = ''.join(f'<p class="big{(" " + t[1]) if isinstance(t, tuple) else ""}">{t[0] if isinstance(t, tuple) else t}</p>' for t in lines)
    return f'<div class="card rule reg{(" " + cls) if cls else ""}" id="{i}" data-label="{lab}"><p class="tag">{tag}</p>' + ps + '</div>'
def stepcard(i, tag, lines, lab, cls='', head=None):
    # a Watch or Finish-it card: an optional heading line, then one line per press (each its own block)
    hd = f'<p class="wq" id="{i}-q" data-label={js(head[1])}>{head[0]}</p>' if head else ''
    ls = ''.join(f'<li id="{i}{k+1}" data-label={js(l)}>{t}</li>' for k, (t, l) in enumerate(lines))
    return f'<div class="card steps4 reg{(" " + cls) if cls else ""}" id="{i}" data-label="{lab}"><p class="tag">{tag}</p>{hd}<ol class="wsteps">{ls}</ol></div>'
GAP = '<span class="gap"></span>'
def bank(xs): return '<p class="bank"><b>Word bank:</b> ' + ' '.join(f'<span>{b}</span>' for b in xs) + '</p>'
# the blueprint's misconceptions and their corrections (lesson sheet; the blueprint's words), for the notes
MIS = {1: ('"The gases in a mixture get in each other\'s way, so their pressures do not simply add."', '"Ideal particles do not attract or repel, so each gas pushes on the walls as it would alone, and the pushes add."'),
       2: ('"In air, nitrogen, oxygen and argon each give one third of the pressure."', '"Each share is the mole fraction: nitrogen gives 78.08%, argon less than 1%."'),
       3: ('"On Guadalupe Peak the air has less oxygen in it."', '"The air is still 20.95% oxygen. The total pressure falls, so oxygen\'s partial pressure falls to about 72% of its sea-level value."'),
       4: ('"Hydrogen collected over water is pure hydrogen."', '"Water evaporates into the tube. The hydrogen\'s pressure is the total minus water\'s vapor pressure."'),
       5: ('"Water\'s vapor pressure depends on the barometer or on how much gas is in the tube."', '"It depends only on the water\'s temperature: 2.06 kPa at 18 °C, 4.25 kPa at 30 °C."')}
def mis(n): return f'Misconception {n} (the blueprint): {MIS[n][0]} Its correction: {MIS[n][1]}'
# safety (B7; the blueprint's 1(C))
SAFE_CYL = 'pressurized cylinders appear only as simulations'
SAFE_ACID = 'if the class runs the reaction, the school\'s acid and eye-protection rules apply'
SAFE_H2 = 'hydrogen is flammable: no flames near the tube or the trough'
# the word, legend and mission icons (lesson sprite, new; the four clicker keys and the legend's swatches as 7.1's). Colors as the legend
# and plan section 3: pressure --an, the particles --e, moles --accent, grams --warm, volumes and neutral drawings --ink and --card2, the
# water --water, the species discs in the reading's colors with their --ink outline, the water vapor cyan with its inner ring
DISC = lambda x, y, r, k: (f'<circle cx="{x}" cy="{y}" r="{r}" class="f-{k} k-ink" stroke-width="3"/>' +
                           (f'<circle cx="{x}" cy="{y}" r="{r*0.55:.1f}" fill="none" class="k-ink" stroke-width="2.5"/>' if k == 'wv' else ''))
SPRITE = '''<svg class="sprite" aria-hidden="true" style="position:absolute;width:0;height:0;overflow:hidden"><defs>
<symbol id="ic-next" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M48 30v40l32-20Z" class="f-acc"/></symbol>
<symbol id="ic-back" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M72 30v40L40 50Z" class="f-acc"/></symbol>
<symbol id="ic-blank" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><rect x="34" y="30" width="52" height="34" rx="4" class="f-ink"/><path d="M52 74h16" class="k-ink" stroke-width="5" stroke-linecap="round"/></symbol>
<symbol id="ic-start" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M30 34v-8h10M90 34v-8H80M30 66v8h10M90 66v8H80" fill="none" class="k-acc" stroke-width="5" stroke-linecap="round"/><path d="M52 38v24l20-12Z" class="f-acc"/></symbol>
<symbol id="ic-pp" viewBox="0 0 160 120"><rect x="14" y="14" width="112" height="92" rx="6" class="f-card k-ink" stroke-width="5"/>''' + DISC(50, 44, 14, 'n2') + DISC(88, 78, 14, 'n2') + '''<path d="M136 34a44 44 0 0 1 0 52" fill="none" class="k-an" stroke-width="6" stroke-linecap="round"/></symbol>
<symbol id="ic-dl" viewBox="0 0 160 120"><rect x="10" y="14" width="104" height="92" rx="6" class="f-card k-ink" stroke-width="5"/>''' + DISC(38, 42, 13, 'n2') + DISC(84, 40, 13, 'o2') + DISC(60, 80, 13, 'ar') + '''<circle cx="138" cy="60" r="16" class="f-card k-an" stroke-width="4"/><path d="M138 60l9-9" class="k-an" stroke-width="4" stroke-linecap="round"/></symbol>
<symbol id="ic-mf" viewBox="0 0 160 120"><rect x="8" y="40" width="144" height="40" rx="4" class="f-card k-ink" stroke-width="4"/><path d="M36.8 40v40M65.6 40v40M94.4 40v40M123.2 40v40" class="k-ink" stroke-width="3"/>''' + DISC(22, 60, 11, 'n2') + DISC(51, 60, 11, 'n2') + DISC(80, 60, 11, 'n2') + DISC(109, 60, 11, 'o2') + DISC(138, 60, 11, 'o2') + '''</symbol>
<symbol id="ic-vp" viewBox="0 0 160 120"><path d="M30 10v100h100V10" fill="none" class="k-ink" stroke-width="5"/><rect x="33" y="76" width="94" height="32" class="f-wat"/><path d="M33 76h94" class="k-ink" stroke-width="3"/>''' + DISC(62, 34, 12, 'wv') + DISC(100, 48, 12, 'wv') + '''<path d="M48 70V54M42 60l6-8 6 8" fill="none" class="k-ink" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="ic-mx" viewBox="0 0 160 120"><rect x="18" y="12" width="124" height="96" rx="6" class="f-card k-ink" stroke-width="5"/>''' + DISC(48, 40, 13, 'n2') + DISC(96, 36, 13, 'ar') + DISC(70, 80, 13, 'o2') + DISC(114, 78, 13, 'n2') + '''</symbol>
<symbol id="ic-m1" viewBox="0 0 160 120"><path d="M8 66h144v46H8Z" class="f-wat"/><path d="M8 66h144" class="k-ink" stroke-width="3"/><path d="M8 112h144" class="k-ink" stroke-width="4"/><path d="M62 96V12h36v84" fill="none" class="k-ink" stroke-width="4"/><path d="M64 46h32v48H64Z" class="f-wat"/><path d="M64 46h32" class="k-ink" stroke-width="2"/><path d="M98 24h8M98 34h8M98 44h8" class="k-ink" stroke-width="3"/></symbol>
<symbol id="ic-m2" viewBox="0 0 160 120"><rect x="44" y="20" width="72" height="92" rx="24" class="f-card2 k-ink" stroke-width="4"/><rect x="68" y="6" width="24" height="16" rx="4" class="f-card2 k-ink" stroke-width="3"/>''' + DISC(68, 50, 11, 'he') + DISC(92, 66, 11, 'o2') + DISC(70, 88, 11, 'he') + '''</symbol>
<symbol id="ic-m3" viewBox="0 0 160 120"><path d="M14 66L56 14l42 52Z" class="f-card2 k-ink" stroke-width="4" stroke-linejoin="round"/><path d="M8 84q18-12 36 0t36 0 36 0 36 0" fill="none" class="k-ink" stroke-width="4"/><path d="M8 104q18-12 36 0t36 0 36 0 36 0" fill="none" class="k-ink" stroke-width="4"/><circle cx="126" cy="30" r="14" class="f-card2 k-ink" stroke-width="3"/></symbol>
</defs></svg>'''
S = []
DQ1, DQ2 = 'Gas from 0.0500 g of magnesium fills 52.3 mL of a tube over water.', 'How much of that gas is hydrogen?'
DQ = f'{DQ1} {DQ2}'
SCENE = '"A class in San Antonio repeats Unit 6\'s reaction of magnesium with hydrochloric acid and collects the hydrogen over water."'
SLOW = 'about 110 billion'
# ---------- 1 cover
S.append(slide('s01','t-cover',"Dalton's law of partial pressures",'Lesson 7.6','Reading §7.6',f'''    <div class="card dq reg"><p class="tag">Driving question</p><p>{DQ}</p></div>
    <div class="r800">
      <div class="key">{use('ic-next','Next button')}<b>Next</b><span>next step</span></div>
      <div class="key">{use('ic-back','Back button')}<b>Back</b><span>one step back</span></div>
      <div class="key">{use('ic-blank','Blank button')}<b>Blank</b><span>zoom part by part<br>twice fast: blank</span></div>
      <div class="key">{use('ic-start','Start button')}<b>Start</b><span>full screen</span></div>
    </div>''',
 '<b>Driving question.</b> The reading\'s and the blueprint\'s question, in its two sentences: "' + DQ + '" The blueprint\'s scene: ' + SCENE + ' Slide 3 shows the scene as the reading\'s model; slide 17 answers it with the tube; the exit ticket (slide 22) argues it. '
 '<b>Periods.</b> Two periods. Period 1 is slides 1 to 12 (about 40.5 minutes): the hook and the launch, two gases in one box, Dalton\'s law, each gas\'s own pressure from its moles, the mole fraction, moles and not mass, the partial pressures of dry air at sea level, and the one-picture summary. '
 'Period 2 starts at slide 13 (about 41.75 minutes): the warm-up, the air on Guadalupe Peak and under the Gulf, water vapor in the tube, correcting for it, the tube\'s I do, we do, you do, the checkpoints, the predictions and the exit ticket; the missions fill the rest of the period. '
 '<b>Order.</b> Lesson 7.1 built the particle model; 7.2 pressure from collisions; 7.3 and 7.4 held two quantities fixed (Boyle\'s, Charles\'s and Gay-Lussac\'s laws); 7.5 brought all four together in the ideal gas law; 7.6 splits a total pressure among the gases of a mixture. This is the last Unit 7 deck. '
 '<b>Left out on purpose.</b> How much of a gas dissolves in water waits for Unit 8; phase changes are left out beyond what a gas collected over water needs (only water\'s vapor pressure, from a table). '
 '<b>Safety for the whole deck</b> (the blueprint\'s 1(C)): ' + SAFE_CYL + '; ' + SAFE_ACID + ', and ' + SAFE_H2 + '. The tube over water is the reading\'s model, labeled "Simulation only."; no lab procedure is taught on a slide. '
 '<b>Models.</b> The mixture box is a model: flat, slowed ' + SLOW + ' times, in a box 12 nm long, the molecules drawn 2.75 times their real size and so closer than in air; its caption prints both numbers and ends "Colors are a code." The three boxes are a still drawing of the same idea, the particles drawn 3.5 times their real size. The flask of helium and argon, the balance and the water-vapor close-up are sketches, not to scale; their captions say so. '
 'The air bars print the reading\'s numbers (NASA\'s dry air; the U.S. Standard Atmosphere, 1976). The throwers and the garage door are a drawing. '
 '<b>Sources</b> (the reading\'s list): OpenStax Chemistry 2e, 9.3 and 10.3; the Memoirs of the Literary and Philosophical Society of Manchester, vol. V, part II (1802): John Dalton, "Experimental Essays", read October 2, 16 and 30, 1801; the NIST Chemistry WebBook (water\'s saturation pressure); NASA\'s Earth Fact Sheet (dry air); NOAA\'s Global Monitoring Laboratory (carbon dioxide); the U.S. Standard Atmosphere, 1976; the National Park Service (Guadalupe Peak); NOAA, Flower Garden Banks National Marine Sanctuary and its 2008 Condition Report; the U.S. Navy Diving Manual (seawater\'s density); Unit 6, Lesson 6.5 (magnesium and hydrochloric acid). '
 '<b>Clicker.</b> Logitech R800: Next = PageDown, Back = PageUp (while zoomed: exit the zoom), Start/stop = F5 then Escape, Blank = period. Blank zooms one part of the slide per press, animation first; '
 'the press after the last part exits; two fast presses on an unzoomed slide blank the screen. Mouse: click an option to mark it right or wrong; click the slide number or the section label for the slide list. '
 'Laptop: N notes, O overview, T theme, Ctrl+P run-sheet.',
 [dict(note='Two periods. Read the driving question aloud; students copy it. Show the four clicker buttons once, so a zoom or a blank screen is on purpose. Safety: ' + SAFE_ACID + '; ' + SAFE_H2 + '.')]))
# ---------- 2 hook: two throwers, one door (the deck's own everyday puzzle; no numbers, no chemistry; plan call 2)
HL = [('Two friends and a garage door. Each friend has a bucket of balls.', 'the door'), ('The first friend throws. Each ball hits the door and drops.', 'one thrower'),
      ("The second friend starts throwing too. Will the first friend's balls hit less often?", 'predict'),
      ("No. Each friend's balls hit as often as before. The door takes every hit.", 'two throwers')]
S.append(slide('s02','t-hook','Two throwers, one door','Hook','Reading §7.6.1 (an everyday puzzle)',f'''    {sim('s02-sim','throw','A drawing: two friends stand at the left, each beside a bucket of balls, tennis balls by one and rubber balls by the other, and a garage door at the right; the first friend throws three tennis balls, one every 1.5 seconds, each hitting the door and dropping; then both throw, the second friend\'s two rubber balls between the first friend\'s, on the same beat as before.')}
    <div class="stack card band">
''' + '\n'.join(f'      <p class="line" id="s02-l{k}" data-label={js(l)}>{t}</p>' for k, (t, l) in enumerate(HL)) + '''
      <div class="anl" id="s02-an" data-label="an everyday puzzle"><p class="tag">An everyday puzzle</p><p class="anlt">Gas particles crash into each other all the time. Do two gases' pushes still simply add?</p></div>
    </div>''',
 'No chemistry and no numbers yet: the deck\'s own everyday picture of slide 6\'s question. Two friends throw balls at one garage door; each friend\'s throws keep their beat when the other joins, and the door takes every hit. '
 'The balls hardly ever meet in the air, while gas particles collide all the time, so the puzzle on the last card is real. Leave it open: slides 6 and 7 answer it (elastic collisions only trade speed, so on average each gas still gives the walls its own push). '
 'Collect words; do not judge. Listen for "they get in the way", "the door can only take so many" (' + mis(1) + ')',
 [dict(show='s02-l0',stage='s02-sim:still',focus='s02-sim',note='Two friends and a garage door. Each friend has a bucket of balls: tennis balls and rubber balls.'),
  dict(hide='s02-l0',show='s02-l1',stage='s02-sim:one',note='The first friend throws three tennis balls, one every second and a half. Each ball hits the door and drops. Ask: how often does the door get hit?'),
  dict(hide='s02-l1',show='s02-l2',note='Prediction: the second friend starts throwing too. Will the first friend\'s balls hit less often? Hands up for "less often", "just as often", "more often". Count; do not judge. Listen for "they get in the way".'),
  dict(hide='s02-l2',show='s02-l3',stage='s02-sim:two',note='No. Each friend\'s balls hit as often as before, on the same beat. The door takes every hit: the two throwers\' hits add up.'),
  dict(hide='s02-l3',show='s02-an',note='An everyday puzzle: gas particles crash into each other all the time. Do two gases\' pushes still simply add? Leave it open; slides 6 and 7 answer it. Listen for "the door can only take so many" (misconception 1).')]))
# ---------- 3 launch: hydrogen over water in San Antonio (the reading's opener; plan call 3)
LL = [('A class in San Antonio repeats a reaction from Unit 6. Magnesium ribbon goes into hydrochloric acid.', 'the reaction'),
      ('<span class="nw">Mg + 2HCl → MgCl₂ + H₂.</span> The hydrogen runs into a tube of water, turned upside down in a trough.', 'the tube'),
      ('What will the hydrogen do to the water in the tube?', 'predict'),
      ('The gas gathers at the top and pushes the water down.', 'the hydrogen'),
      ('The students line up the water inside and outside. They read 52.3 mL.', 'the levels'),
      ('But water evaporates into the tube. So the gas there is a mixture.', 'a mixture')]
S.append(slide('s03','t-launch','Hydrogen over water in San Antonio','Launch','Reading §7.6 opener',f'''    {sim('s03-sim','tube','The reading\'s model of the class\'s collection: at the left a flask of hydrochloric acid with a magnesium ribbon, 0.0500 grams; a rubber tube runs from its stopper into a trough of water, where a tube of water stands upside down, marked every 10 milliliters; the water is at 22 degrees Celsius and the barometer reads 99.2 kilopascals. Bubbles rise into the tube and push its water down; then the tube is lowered until the water inside and outside are level, and the reading is 52.3 milliliters.')}
    <div class="card band fband" id="s03-band"><div class="stack">
''' + '\n'.join(f'      <p class="line" id="s03-l{k}" data-label={js(l)}>{t}</p>' for k, (t, l) in enumerate(LL)) + f'''
    </div>
    {mcaps('s03-sim', [0], 's03-band')}</div>
    <div class="card dq reg" id="s03-dq" data-label="driving question"><p>{DQ1}</p><p>{DQ2}</p></div>
    <div class="qrow" id="s03-st" data-label="write 60 s"><div><ol class="frames"><li>I think {GAP} of the gas is hydrogen, because {GAP}.</li></ol>{bank(["all","most","water vapor","mixture"])}</div><div class="timer"></div></div>''',
 'The reading\'s opener: "Hydrogen bubbles into a tube of water turned upside down. The gas that collects is not all hydrogen." "A chemistry class in San Antonio repeats a reaction from Unit 6. They put 0.0500 g of magnesium ribbon in hydrochloric acid: Mg + 2HCl → MgCl₂ + H₂. The hydrogen runs through a rubber tube into a tube of water turned upside down in a trough of water. The gas pushes the water down. When the bubbling stops and the flask is cool again, the students line up the water inside and outside the tube. They read 52.3 mL. The water is at 22 °C. The barometer reads 99.2 kPa. But water evaporates into the tube. So the gas there is a mixture." '
 'The class weighed the 0.0500 g of ribbon. The reaction is Unit 6\'s (Lesson 6.5, magnesium and hydrochloric acid); Lesson 7.5 collected the same reaction\'s hydrogen in a syringe. Why the students line up the levels is slide 16\'s question; here it is only shown. '
 'Collect the ideas: slide 17 answers the driving question, and the exit ticket (slide 22) argues it. The starter and the bank hint without answering. '
 'Safety: ' + SAFE_ACID + '; ' + SAFE_H2 + '. ' + mis(4),
 [dict(show='s03-l0',stage='s03-sim:start',focus='s03-sim',note='A class in San Antonio repeats a reaction from Unit 6: magnesium ribbon, 0.0500 g, goes into hydrochloric acid. Safety: ' + SAFE_ACID + '.'),
  dict(hide='s03-l0',show='s03-l1',note='Mg + 2HCl → MgCl₂ + H₂, read "magnesium plus hydrochloric acid gives magnesium chloride and hydrogen". The hydrogen runs through the rubber tube into a tube of water, turned upside down in a trough. Hydrogen is flammable: no flames near the tube.'),
  dict(hide='s03-l1',show='s03-l2',note='Prediction: what will the hydrogen do to the water in the tube? Students write one idea. Collect three; do not judge.'),
  dict(hide='s03-l2',show='s03-l3',stage='s03-sim:fizz',note='The gas gathers at the closed top and pushes the water down. The ribbon is used up.'),
  dict(hide='s03-l3',show='s03-l4',stage='s03-sim:level',note='When the bubbling stops and the flask is cool again, the students line up the water inside and outside the tube. They read 52.3 mL. Why they line up the levels waits for slide 16.'),
  dict(hide='s03-l4',show='s03-l5',note='But water evaporates into the tube. So the gas there is a mixture. Ask: so is it all hydrogen? Listen for "it is pure hydrogen" (misconception 4).'),
  dict(hide=['s03-sim','s03-band'],show='s03-dq',note='Read the driving question. Students copy it at the top of the notebook page.'),
  dict(show='s03-st',timer=60,note='Sixty seconds with the starter and the word bank. Collect two answers; do not correct. Slide 17 answers it; the exit ticket (slide 22) argues it.')]))
# ---------- 4 predict now (the reading's anticipation guide ag2, ag3, ag5 as A, B or C; plan call 13)
def pq(p, n, q, opts, lab, col):
    o = ''.join(f'<li class="opt"><b>{l}</b><span>{t}</span></li>' for l, t in zip('ABC', opts))
    qs = ''.join(f'<p class="q">{x}</p>' for x in q)
    return f'      <div class="card check" id="{p}" data-label="{lab}" data-mode="pick"><p class="tag">Question {n}</p>{qs}<ol class="opts{" col1" if col else ""}" data-lay="{"col" if col else "row"}">{o}</ol></div>'
Q1 = ['Air is mostly nitrogen, oxygen and argon.', 'How do they share its pressure?']
Q2 = ['On top of Guadalupe Peak, what share of the air is oxygen?']
Q3 = ['Hydrogen is collected over cool water and over warm water.', 'Over which is there more water vapor in the tube?']
QO1 = ["Each gas's share matches its share of particles.", 'Each gives one third.', 'The heaviest gas gives the most.']
QO2 = ['Less than at the coast', 'More than at the coast', 'The same as at the coast']
QO3 = ['Over the cool water', 'Over the warm water', 'The same over both']
PN = [('A', QO1[0]), ('C', QO2[2]), ('B', QO3[1])]
S.append(slide('s04','t-routine pn','Predict now','Predict','Reading §7.6 Before you read',f'''    <div class="scale lbl"><span>A = 1 finger</span><span>B = 2 fingers</span><span>C = 3 fingers</span></div>
    <div class="pnq">
      <div class="stack top">
{pq('s04-q1',1,Q1,QO1,'question 1',True)}
{pq('s04-q2',2,Q2,QO2,'question 2',True)}
{pq('s04-q3',3,Q3,QO3,'question 3',True)}
      </div>
    </div>''',
 'No answers on this slide. Students keep their letters; slide 22 returns all three answers. The questions are the reading\'s anticipation guide statements ag2, ag3 and ag5 as A, B or C, one per objective; the options are the deck\'s own (the guide has statements only). '
 'ag1 ("In a mixture of gases, each gas pushes on the walls as if it were there alone.") is slide 6\'s subject; ag4 ("Hydrogen collected in a tube over water is pure hydrogen.") is answered by the launch\'s last card (plan call 13). All three option lists are stacked.',
 [dict(show='s04-q1',note='Hands up: one finger A, two B, three C. Count and write the counts on the board. Do not react. A mouse click on an option only highlights it; there is no grading on this slide. Listen for "a third each" (misconception 2).'),
  dict(hide='s04-q1',show='s04-q2',note='Count hands. Listen for "less oxygen up there" (misconception 3).'),
  dict(hide='s04-q2',show='s04-q3',note='Count hands. Listen for "the same, the barometer sets it" (misconception 5). Keep the three counts for slide 22.')]))
# ---------- 5 targets and words
W = [('ic-pp','partial pressure','presión parcial',"One gas's pressure alone, in the same volume, at the same temperature."),
     ('ic-dl',"Dalton's law of partial pressures",'ley de Dalton de las presiones parciales','The law for the total pressure of a mixture of gases.'),
     ('ic-mf','mole fraction','fracción molar',"One gas's moles divided by all the moles of gas in the mixture."),
     ('ic-vp','vapor pressure','presión de vapor','The pressure of the vapor a liquid forms in a closed space.'),
     ('ic-mx','mixture','mezcla','Two or more substances mixed together but not chemically combined.')]
WIC = {'ic-pp':'one gas alone in a box, a pressure mark at its wall','ic-dl':'a box of three gases beside a pressure dial','ic-mf':'a strip of five cells, three of one gas and two of another',
       'ic-vp':'a closed jar over water, two vapor particles above it','ic-mx':'a box of particles of three different gases'}
wcs = [f'        <div class="wcard" id="s05-w{k+1}">{use(i,"Icon: "+WIC[i],vb="0 0 160 120")}<p class="t">{t}</p><p class="es">{es}</p><p class="m">{m}</p></div>' for k,(i,t,es,m) in enumerate(W)]
ICAN = [('7.6.1','explain with particles why partial pressures add up.'),('7.6.2','find partial pressures and mole fractions, from the coast to the Gulf.'),
        ('7.6.3','correct a gas collected over water, then find how much formed.')]
# the legend (B5): 7.1's four entries word for word with 7.1's swatches (the pressure arc on its wall line, the temperature and the
# particle pills, 7.1's species discs: nitrogen, helium and ethanol with its ring, copied), then Unit 6's two, moles and grams
SW = '<svg class="sw" viewBox="0 0 {w} 46" aria-hidden="true">{b}</svg>'
LEG = (f'<span>{SW.format(w=40, b="<path d=\"M12 4v38\" class=\"k-ink\" stroke-width=\"4\"/><path d=\"M22.3 7A59.3 59.3 0 0 1 22.3 39\" fill=\"none\" class=\"k-an\" stroke-width=\"6\" stroke-linecap=\"round\"/>")}pressure (P)</span>'
       '<span><i class="i-t">T</i>temperature (T)</span><span><i class="i-n">#</i>particles (number, speed, energy)</span>'
       f'<span>{SW.format(w=132, b='<circle cx="21" cy="23" r="17" class="f-n2 k-ink" stroke-width="3"/><circle cx="66" cy="23" r="13" class="f-he k-ink" stroke-width="3"/><circle cx="111" cy="23" r="17" class="f-etoh k-ink" stroke-width="3"/><circle cx="111" cy="23" r="9.4" fill="none" class="k-ink" stroke-width="2.5"/>')}gas particle (color = which gas)</span>'
       '<span><i class="i-mol">mol</i>moles (amount)</span><span><i class="i-g">g</i>grams (mass)</span>')
S.append(slide('s05','t-words','Targets and words','Targets','Reading §7.6 Vocabulary',f'''    <div class="stack">
      <div class="card" id="s05-ican" data-label="targets"><p class="tag">I can</p><ul class="ican">
''' + '\n'.join(f'        <li><b>{a}</b><span>{b}</span></li>' for a, b in ICAN) + f'''</ul></div>
      <div class="words w3" id="s05-wa" data-label="words 1 to 3">
{chr(10).join(wcs[:3])}
      </div>
      <div class="words w2" id="s05-wb" data-label="words 4 and 5">
{chr(10).join(wcs[3:])}
      </div>
    </div>
    <div class="legend" id="s05-leg" data-label="color code">{LEG}</div>''',
 'The Unit 7 color code, set by Lesson 7.1 (plan section 3), its four legend entries word for word: pressure (P) is blue (the wall-hit marks, an arc just outside the wall line, and every partial pressure and total); temperature (T) a burnt orange of its own; particles (number, speed, energy) violet (lilac in the dark theme); gas particles in the reading\'s species colors, each disc with a dark outline. Then Unit 6\'s two: moles (amount) in the accent color, which also marks a mole fraction (a share of moles), and grams (mass) in the warm color. Volume is ink with its unit (no legend entry). Water vapor is drawn cyan with an inner ring, so color is never its only cue. '
 'The five words are the glossary\'s (part 6), each meaning cut to 14 words or fewer and worded so that no card answers a later prediction or check (plan call 7): Dalton\'s law by what it is about, not its statement; vapor pressure without what it depends on. The glossary\'s full meanings are said on each idea\'s slide. '
 'Said, not shown: kinetic molecular theory (teoría cinética molecular), ideal gas law (ley de los gases ideales), mole ratio (relación molar), U.S. Standard Atmosphere (Atmósfera Estándar de EE. UU.).',
 [dict(show='s05-ican',note='Read the three targets. Students copy 7.6.1 to 7.6.3. They rate themselves on slide 23.'),
  dict(hide='s05-ican',show='s05-wa',note='Choral reading: English term, then the Spanish cognate. Partial pressure, presión parcial: one gas\'s pressure alone. Dalton\'s law of partial pressures, ley de Dalton de las presiones parciales: the law for a mixture\'s total pressure. Mole fraction, fracción molar: one gas\'s share of the moles.'),
  dict(hide='s05-wa',show='s05-wb',note='Vapor pressure, presión de vapor: the pressure of the vapor a liquid forms in a closed space. Mixture, mezcla: two or more substances mixed but not chemically combined. Say also: kinetic molecular theory, teoría cinética molecular; ideal gas law, ley de los gases ideales; mole ratio, relación molar.'),
  dict(show='s05-leg',note='Color code: pressure blue, temperature burnt orange, particles violet, each gas its own color with a dark outline, moles the accent color and grams the warm color. Colors are a code: every model says so.')]))
# ---------- 6 two gases in one box (wide; the box over b12; the rule card covers it; the check alone, before any bar; the answer; the
# bars side by side; the answer picture, argon added)
S.append(slide('s06','t-concept wide','Two gases in one box','Partial pressure','Reading §7.6.1',f'''    {sim('s06-sim','mix','A model box 12 nanometers long: nine nitrogen molecules, blue, and three oxygen molecules, red, moving at 300 kelvins, a short blue arc marking each hit on a wall; then a bar beside the box for each gas, its height set by its count, nine and three; then five argon atoms, violet, are added and a third bar appears, while the nitrogen\'s bar keeps its height.')}
{band('s06-row','b12',caps('s06',[('A model: nitrogen and oxygen in one box, at 300 K.','the model'),('Each mark is one hit. Both gases hit every wall.','the hits'),
  ("Each bar is one gas's own push, from its count.",'the bars'),("Five argon atoms added. The nitrogen's bar keeps its height.",'the answer picture'),('The argon adds a bar of its own.','argon')]),'s06-sim')}
{cover('s06-cv',rulecard('s06-rule',['Each gas in a mixture has its own partial pressure.','That is the pressure it would exert alone, at the same volume and temperature.','It is written like P_O₂ for oxygen.'],tag='Partial pressure'),'rule')}
{cover('s06-cq',check('s06',"Five argon atoms join a box of nitrogen and oxygen at the same temperature. What happens to the nitrogen's partial pressure?",['It falls.','It stays the same.','It rises.'],False,"B. The nitrogen's push depends only on its own particles, the volume and the temperature.",'B',
  ['The argon adds its own hits to the walls. The nitrogen\'s particles hit as often as before.',"Right. It depends only on its own particles, the volume and the temperature. The total rises by the argon's share.",'In an ideal gas the particles do not push each other between collisions.']),'check','pcover pchk')}''',
 'The reading\'s §7.6.1: "Most gases around us are mixtures. Air is nitrogen, oxygen, argon and a little carbon dioxide. Each gas in a mixture has its own partial pressure. That is the pressure it would exert alone in the same space, at the same temperature. It is written with the gas as a subscript, like P_O₂ for oxygen." Read P_O₂ as "P sub O two, the pressure of oxygen". The glossary\'s meaning, said now: "The pressure one gas in a mixture would exert if it filled the same volume alone, at the same temperature." '
 'The box is the reading\'s mixture box (U2.mixBox) on Lesson 7.1\'s engine; Lesson 7.1\'s two-gas box (its slide 11) is the same idea, taken here to three gases. This box prints no pressure (plan call 8): a flat box of hard discs is not an ideal gas, so its bars are worked out from the counts, as the reading\'s own model\'s bars are. The bars stand side by side: nothing on this slide adds them (slide 7\'s prediction). '
 'The anticipation guide\'s ag1 ("In a mixture of gases, each gas pushes on the walls as if it were there alone.") is this slide\'s subject. The box\'s collisions are elastic: they only trade speed between particles, so on average each gas gives the walls the same push (the hook\'s open question). '
 'The check is the bank\'s u76-s1, its stem cut and its subject in its stem; the bank\'s full stem: "Five argon atoms are added to the box of nitrogen and oxygen, at the same temperature. What happens to the nitrogen\'s partial pressure?"; its options: "It stays the same" / "It falls, because the argon takes some of the pressure" / "It rises, because the argon pushes the nitrogen". '
 'The reading\'s Try it: "Add five argon atoms and watch the nitrogen\'s band." ' + mis(1),
 [dict(show=['s06-sim','s06-row','s06-p0'],stage='s06-sim:mix/still',focus='s06-sim',note='A model, at rest: nine nitrogen molecules and three oxygen molecules in one box, at 300 K. The caption says it: slowed ' + SLOW + ' times, the particles drawn 2.75 times their real size. Colors are a code: nitrogen blue, oxygen red.'),
  dict(show='s06-p1',stage='s06-sim:mix',note='The model moves. Each blue mark is one hit on a wall. Both gases hit every wall. Ask: which gas makes more hits? The one with more particles.'),
  dict(hide=['s06-sim','s06-row'],show=['s06-cv','s06-rule'],note='Students copy the rule card. Each gas in a mixture has its own partial pressure: the pressure it would exert alone, at the same volume and temperature. Read P_O₂ as "P sub O two, the pressure of oxygen".'),
  dict(hide='s06-cv',show=['s06-cq','s06-check'],note='Hands up for A, B or C. The check stands alone; no bar is drawn yet. Listen for "the argon crowds the nitrogen out" (misconception 1).'),
  ansframe('s06','B',ans_note('B','it stays the same. The nitrogen\'s partial pressure depends only on its own particles, the volume and the temperature. The total rises by the argon\'s share.',[('A','it falls','the argon adds its own hits to the walls; the nitrogen\'s particles hit as often as before.'),('C','it rises','in an ideal gas the particles do not push each other between collisions.')])),
  dict(hide='s06-cq',show=['s06-sim','s06-row','s06-p2'],stage='s06-sim:mix/bar',focus='s06-sim',note='The box again, still moving. Each bar is one gas\'s own push, worked out from its count: nine nitrogen, three oxygen. The bars stand side by side; nothing adds them yet.'),
  dict(show='s06-p3',stage='s06-sim:ar/still',note='The answer\'s picture: five argon atoms added, at the same temperature. The nitrogen\'s bar keeps its height: its push depends only on its own particles.'),
  dict(show='s06-p4',stage='s06-sim:ar',note='The model moves again. The argon adds a bar of its own; the nitrogen\'s and the oxygen\'s bars are as tall as before.')]))
# ---------- 7 Dalton's law (wide; the three boxes over b22; the prediction; the rule card covers it; both; the check alone; the history
# card covers it)
S.append(slide('s07','t-concept wide',"Dalton's law",'Dalton\'s law','Reading §7.6.1',f'''    {sim('s07-sim','alone','A drawing of three boxes of one size and temperature: box 1 holds six nitrogen molecules, each with a short motion tail, and a narrow bar at its right six units tall; box 2 holds two oxygen molecules and a bar two units tall; box 3 holds the same six nitrogen and two oxygen molecules together, its bar the two bands stacked, eight units tall, with dashed lines from the tops of bars 1 and 2 to its band edges.')}
{band('s07-row','b22',caps('s07',[('Box 1: nitrogen alone. Its bar is its own push.','box 1'),('Box 2: oxygen alone, in the same size box, at the same temperature.','box 2'),
  ('Now put both gases in box 3, at the same temperature. How tall will its bar be?','predict'),('Box 3: both together. Its bar is the two bars stacked.','box 3')]),'s07-sim')}
{cover('s07-cv','<div class="card rule reg" id="s07-rule" data-label="rule"><p class="tag">Rule</p><p class="big">Dalton\'s law of partial pressures:</p><p class="big">The total pressure of a mixture is the sum of its partial pressures.</p><p class="big eqr">' + eqline('P_total = P_A + P_B + P_C') + '</p><p class="big lbl eql">one term for each gas</p></div>','rule')}
{cover('s07-cq',check('s07',"Why do ideal gases' partial pressures simply add up?",['Heavier particles push harder and make up the difference.','The gases react and make more pressure.','Ideal particles neither attract nor repel, so each acts alone.'],True,'C. The wall feels every hit: the pushes add.','C',
  ['A heavier particle hits harder, but it moves more slowly and hits less often. At one temperature the two effects cancel.',"Dalton's law is for gases that do not react.",'Right. The wall feels every hit, whichever gas makes it, so the pushes add.']),'check','pcover pchk')}
{cover('s07-cv2',card('s07-c1','John Dalton','John Dalton, a teacher in Manchester, England, studied the air. In October 1801 he read essays to a science society. They were printed in 1802.','history'),'card')}''',
 'The reading\'s §7.6.1: "John Dalton was a teacher in Manchester, England. He studied the air and the water vapor in it. In October 1801 he read some essays to a science society in Manchester. They were printed in 1802. The first one says each gas in a mixture is pressed only by its own kind. Today this is called Dalton\'s law of partial pressures. The total pressure of a mixture is the sum of the partial pressures of its gases." '
 'The equation is the reading\'s P_total = P_A + P_B + P_C, and so on, one term for each gas (said aloud; no ellipsis on screen, plan call 12). The essay (the standard version): Essay I, "On the Constitution of mixed Gases; and particularly of the Atmosphere", read on October 2, 16 and 30, 1801, printed in the Manchester Memoirs, 1802. '
 'Why (the reading): "The kinetic molecular theory explains why. Ideal gas particles do not attract or repel each other. So each gas hits the walls just as it would alone. The wall feels every hit, from any gas. So the pushes add." The hook\'s puzzle answered: gas particles do collide, but elastic collisions only trade speed, so on average each gas\'s push on the walls is the same as alone. '
 'The check is the bank\'s u76-r3, its stem and options cut (revision 2 item 2); the bank\'s full stem: "Why do the partial pressures of a mixture of ideal gases simply add up to the total?"; its options: "Each gas\'s particles hit the walls just as they would alone, because ideal gas particles neither attract nor repel each other" / "Heavier particles push harder, so they make up the difference" / "The gases react with each other and make more pressure". '
 'Ask u76-r1 aloud: "What is the partial pressure of one gas in a mixture?" (the pressure it would exert alone in the same volume and temperature; not its share worked out from its mass; not the pressure at which it turns into a liquid). ' + mis(1),
 [dict(show=['s07-sim','s07-row','s07-p0'],stage='s07-sim:n2',focus='s07-sim',note='A drawing, not a moving model. Box 1: nitrogen alone. Its bar is its own push: six molecules, six units. The caption says it: particles drawn 3.5 times their real size.'),
  dict(show='s07-p1',stage='s07-sim:o2',note='Box 2: oxygen alone, in the same size box, at the same temperature. Two molecules, a bar two units tall.'),
  dict(show='s07-p2',note='Prediction: put both gases in box 3, at the same temperature. How tall will its bar be? Students sketch it. Collect three; some will say "shorter, they get in each other\'s way".'),
  dict(hide=['s07-sim','s07-row'],show=['s07-cv','s07-rule'],note='Students copy the rule card. Dalton\'s law of partial pressures: the total pressure of a mixture is the sum of its partial pressures. P_total = P_A + P_B + P_C, and so on: one term for each gas.'),
  dict(hide='s07-cv',show=['s07-sim','s07-row','s07-p3'],stage='s07-sim:both',focus='s07-sim',note='Box 3: both together. Its bar is the two bars stacked: six units plus two, eight in all. The dashed lines match the bands to bars 1 and 2. The prediction\'s answer.'),
  dict(hide=['s07-sim','s07-row'],show=['s07-cq','s07-check'],note='Hands up for A, B or C. Ask: why do the pushes simply add? Listen for "heavier particles push harder".'),
  ansframe('s07','C',ans_note('C','ideal particles neither attract nor repel, so each gas acts alone. The wall feels every hit, whichever gas makes it, so the pushes add.',[('A','heavier particles push harder','a heavier particle hits harder, but it moves more slowly and hits less often; at one temperature the two effects cancel, so each particle of any gas adds the same push on average.'),('B','the gases react','Dalton\'s law is for gases that do not react; each keeps hitting the walls as it would alone.')])),
  dict(hide='s07-cq',show=['s07-cv2','s07-c1'],note='John Dalton, a teacher in Manchester, England, studied the air and the water vapor in it. In October 1801 he read essays to a science society; they were printed in 1802. His first essay says each gas in a mixture is pressed only by its own kind.')]))
# ---------- 8 each gas's own pressure (wide; the three boxes over b22 fill the width, so every card covers the picture; the rule card; the
# Watch; we1; the Finish it; the check alone)
S.append(slide('s08','t-concept wide',"Each gas's own pressure",'Dalton\'s law','Reading §7.6.1',f'''    {sim('s08-sim','alone','The three boxes again, nitrogen alone, oxygen alone and both together; then under each box its amount and its pressure: 0.150 moles and 74.4 kilopascals, 0.0500 moles and 24.8 kilopascals, 0.200 moles and 99.2 kilopascals.')}
{band('s08-row','b22',caps('s08',[('The boxes stand for the 5.00 L flask. Check: 0.200 mol of any gas gives 99.2 kPa.','the check')]),'s08-sim')}
{cover('s08-cv',rulecard('s08-rule',['PV = nRT also works for each gas on its own.','So P_A = n_A RT/V.'],tag='Each gas on its own'),'rule')}
{cover('s08-cv2',stepcard('s08-w','Watch',[(eqline('T = 25 + 273.15 = 298.15 K'),'the kelvins'),(eqline('P_N₂ = (0.150)(8.314)(298.15) ÷ 5.00 = 74.4 kPa'),'nitrogen'),
  (eqline('P_O₂ = (0.0500)(8.314)(298.15) ÷ 5.00 = 24.8 kPa'),'oxygen'),(eqline('P_total = 74.4 + 24.8 = 99.2 kPa'),'the total')],'watch',head=('A 5.00 L flask at 25 °C holds 0.150 mol N₂ and 0.0500 mol O₂. Find each partial pressure and the total.','the question')),'watch')}
{cover('s08-cv3',stepcard('s08-f','Finish it',[(eqline('P_total = (0.0400)(8.314)(298.15) ÷ 2.00 = 49.58 kPa'),'the total'),('Every particle counts, whichever gas it is.','every particle counts')],'finish it',head=('A 2.00 L flask at 25 °C holds 0.0300 mol He and 0.0100 mol Ar. Find the total pressure. Use the total moles.','the question')),'finish it')}
{cover('s08-cq',check('s08',"A flask holds nitrogen at 60 kPa. Oxygen is added at the same temperature until the total is 80 kPa. What is the oxygen's partial pressure?",['20 kPa','80 kPa','140 kPa'],False,'A. P_O₂ = 80 − 60 = 20 kPa. The nitrogen still pushes with its own 60 kPa.','A',
  ['Right. P_O₂ = 80 − 60 = 20 kPa. The nitrogen still pushes with its own 60 kPa.',"80 kPa is the total of both gases. Subtract the nitrogen's partial pressure.",'The total is 80 kPa, so neither gas can push with more than that.']),'check','pcover pchk')}''',
 'The reading\'s §7.6.1: "The ideal gas law, PV = nRT, also works for each gas on its own. R is the ideal gas constant. So P_A = n_A RT/V." R = 8.314 L·kPa/(mol·K), the value whose units match a pressure in kPa (Lesson 7.5). '
 'The Watch is the reading\'s we1: T = 298.15 K; P_N₂ = (0.150)(8.314)(298.15) ÷ 5.00 = 74.4 kPa; P_O₂ = 24.8 kPa; total 99.2 kPa (74.36, 24.79 and 99.15 kPa, not yet rounded: the reading keeps four significant figures in the middle and rounds only at the end). Its check: "The total is what 0.200 mol of any gas gives: (0.200)(8.314)(298.15) ÷ 5.00 = 99.15 kPa." '
 'The Finish it is the reading\'s we2 (its check: "about half an atmosphere. Helium and argon add their pushes. Every particle counts, whichever gas it is: use the total moles."). The helium\'s own share (we3) is slide 9\'s prediction, so it is not said here. '
 'The check is the bank\'s u76-r2, its stem cut ("until the total pressure is 80 kPa"). The boxes stand for the 5.00 L flask: their counts are in the flask\'s 3 : 1 ratio, not its numbers of molecules.',
 [dict(show=['s08-cv','s08-rule'],stage='s08-sim:both',note='Students copy the rule card. PV = nRT, the ideal gas law of Lesson 7.5, also works for each gas on its own. So P_A = n_A RT/V: each gas\'s own moles give its own pressure. R = 8.314 L·kPa/(mol·K).'),
  dict(hide='s08-cv',show=['s08-cv2','s08-w','s08-w-q'],note='Watch (the reading\'s we1): a 5.00 L flask at 25 °C holds 0.150 mol N₂ and 0.0500 mol O₂. Find each partial pressure and the total. Ask first: which gas will push harder? The one with more moles.'),
  dict(show=['s08-w1','s08-w2'],note='Kelvins first: T = 25 + 273.15 = 298.15 K. Then P_N₂ = (0.150)(8.314)(298.15) ÷ 5.00 = 74.36 kPa, about 74.4 kPa.'),
  dict(show=['s08-w3','s08-w4'],note='P_O₂ = (0.0500)(8.314)(298.15) ÷ 5.00 = 24.79 kPa, about 24.8 kPa. P_total = 74.4 + 24.8 = 99.2 kPa: Dalton\'s law.'),
  dict(hide='s08-cv2',show=['s08-sim','s08-row','s08-p0'],stage='s08-sim:we1',focus='s08-sim',note='The boxes stand for the 5.00 L flask: under each, its amount and its pressure. The check: 0.200 mol of any gas gives 99.2 kPa, (0.200)(8.314)(298.15) ÷ 5.00 = 99.15 kPa.'),
  dict(hide=['s08-sim','s08-row'],show=['s08-cv3','s08-f','s08-f-q'],note='Finish it (the reading\'s we2): a 2.00 L flask at 25 °C holds 0.0300 mol He and 0.0100 mol Ar. Find the total pressure. Use the total moles. Students work it in the notebook.'),
  dict(show=['s08-f1','s08-f2'],note='P_total = (0.0400)(8.314)(298.15) ÷ 2.00 = 49.58 kPa, about half an atmosphere. Every particle counts, whichever gas it is.'),
  dict(hide='s08-cv3',show=['s08-cq','s08-check'],note='Hands up for A, B or C. Listen for "80 kPa".'),
  ansframe('s08','A',ans_note('A','20 kPa. P_total = P_N₂ + P_O₂, so P_O₂ = 80 − 60 = 20 kPa. The nitrogen still pushes with its own 60 kPa.',[('B','80 kPa','80 kPa is the total of both gases; subtract the nitrogen\'s partial pressure.'),('C','140 kPa','the total is 80 kPa, so neither gas can push with more than that; subtract: 80 − 60 = 20 kPa.')]))]))
# ---------- 9 mole fraction (wide; the flask beside the side column over b01; the prediction; the rule card covers it; x and p over b21;
# the card covers it; the check alone)
S.append(slide('s09','t-concept wide','Mole fraction','Mole fraction','Reading §7.6.2',f'''    {sim('s09-sim','share','A sketch, not to scale: a flask holding six helium atoms, orange, and two argon atoms, violet, beside the chips 0.0300 moles helium and 0.0100 moles argon; then a strip of four equal cells, three helium and one argon, with the mole fractions 0.750 and 0.250; then a stacked bar, 49.58 kilopascals in all, helium 37.18 and argon 12.39 kilopascals.')}
{band('s09-row0','b01',(),'s09-sim')}
{band('s09-row','b21 wband',caps('s09',[('X_He = 0.0300 ÷ 0.0400 = 0.750<br>So P_A = X_A P_total.','the mole fraction'),('P_He = 0.750 × 49.576 kPa = 37.18 kPa<br>P_Ar = 0.250 × 49.576 kPa = 12.39 kPa','the partial pressures')],start=1),'s09-sim').replace('<div class="stack">','<div class="stack"><div class="card wcard9" id="s09-wc" data-label="watch">',1).replace('</p>\n    </div>','</p></div>\n    </div>',1)}
    <div class="sidecol col acc up01" id="s09-side">
{card('s09-k0','The flask','The 2.00 L flask again: 0.0300 mol helium and 0.0100 mol argon.','the flask')}
{card('s09-k1','Predict',"The total is 49.58 kPa. How much of it is the helium's?",'predict')}
    </div>
{cover('s09-cv',rulecard('s09-rule',["A gas's share of the pressure is its share of the particles.",'That share is its mole fraction.',eqline('X_A = n_A/n_total = P_A/P_total')],tag='Mole fraction'),'rule')}
{cover('s09-cv2',card('s09-c1','Mole fractions','The mole fractions add up to 1. A mole fraction has no unit.','the mole fractions'),'card')}
{cover('s09-cq',check('s09',"In a mixture at 120 kPa, oxygen's partial pressure is 30 kPa. What is its mole fraction?",['4.0','0.30','0.25'],False,'C. X_O₂ = P_O₂ ÷ P_total = 30 ÷ 120 = 0.25.','C',
  ['That divides the total by the part. A mole fraction is never more than 1.','30 is the partial pressure in kPa. Divide it by the total, 120 kPa.','Right. X_O₂ = P_O₂ ÷ P_total = 30 ÷ 120 = 0.25.']),'check','pcover pchk')}''',
 'The reading\'s §7.6.2: "At one temperature and volume, a gas\'s partial pressure goes with its moles. So each gas\'s share of the pressure is its share of the particles. That share is its mole fraction: its moles divided by the total moles. A mole fraction has no unit. The mole fractions of a mixture add up to 1." Its equation: X_A = n_A/n_total = P_A/P_total, so P_A = X_A P_total. Read X_He as "X sub helium, the mole fraction of helium". '
 'The sketch draws 6 helium and 2 argon atoms for the flask\'s 0.0300 and 0.0100 mol (3 : 1), at 25 °C, not to scale. The prediction is the reading\'s we3 ("In the same flask, what is the helium\'s partial pressure?"): its answer, 37.18 kPa, is the p frame\'s first line (the reading\'s we4, worked from the helium\'s own moles), and we5 is its second, 12.39 kPa. 37.18 + 12.39 = 49.57 kPa, the total within rounding. '
 'The reading\'s first shortcut that goes wrong: "The gases do not share the pressure equally. A gas that is three quarters of the particles gives three quarters of the pressure." Listen for "half each" (' + mis(2) + ') '
 'Ask u76-r4 aloud: 2.0 mol of helium and 6.0 mol of nitrogen at 100 kPa; the helium\'s partial pressure is 25 kPa (X_He = 2.0 ÷ 8.0 = 0.25); not 50 kPa (an equal split), not 33 kPa (2.0 ÷ 6.0 compares the gases). '
 'The check is the bank\'s u76-s3, as the bank prints it.',
 [dict(show=['s09-sim','s09-row0','s09-side','s09-k0'],stage='s09-sim:n',focus='s09-sim',note='A sketch: the 2.00 L flask of slide 8\'s Finish it, 0.0300 mol helium and 0.0100 mol argon at 25 °C. It draws six helium atoms and two argon atoms: 3 for every 1.'),
  dict(hide='s09-k0',show='s09-k1',note='Prediction: the total is 49.58 kPa. How much of it is the helium\'s? Students write a number in kPa. Collect three; listen for "half, 24.79 kPa" (misconception 2).'),
  dict(hide=['s09-sim','s09-row0','s09-side'],show=['s09-cv','s09-rule'],note='Students copy the rule card. A gas\'s share of the pressure is its share of the particles. That share is its mole fraction: X_A = n_A/n_total = P_A/P_total.'),
  dict(hide='s09-cv',show=['s09-sim','s09-row','s09-p1'],stage='s09-sim:x',focus='s09-sim',note='Watch (the reading\'s we4): X_He = 0.0300 ÷ 0.0400 = 0.750: three of every four particles are helium. So P_A = X_A P_total.'),
  dict(show='s09-p2',stage='s09-sim:p',note='P_He = 0.750 × 49.576 kPa = 37.18 kPa; P_Ar = 0.250 × 49.576 kPa = 12.39 kPa (the reading\'s we5). The prediction\'s answer: 37.18 kPa, three quarters of the total. 37.18 + 12.39 = 49.57 kPa, the total within rounding.'),
  dict(hide=['s09-sim','s09-row'],show=['s09-cv2','s09-c1'],note='The mole fractions add up to 1: 0.750 + 0.250 = 1. A mole fraction has no unit: moles divided by moles.'),
  dict(hide='s09-cv2',show=['s09-cq','s09-check'],note='Hands up for A, B or C. Listen for "0.30".'),
  ansframe('s09','C',ans_note('C','0.25. X_O₂ = P_O₂ ÷ P_total = 30 ÷ 120 = 0.25.',[('A','4.0','that divides the total by the part; a mole fraction is a part of the whole, so it is never more than 1.'),('B','0.30','30 is the partial pressure in kPa; divide it by the total, 120 kPa.')]))]))
# ---------- 10 equal masses of two gases (wide; the balance beside the side column over b01; the prediction; moles over b21; the rule
# card covers it; the On your own covers it, 45 s; x; the check alone)
S.append(slide('s10','t-concept wide','Equal masses of two gases','Mole fraction','Reading §7.6.2',f'''    {sim('s10-sim','mass','A sketch, not to scale: a two-pan balance, level, a closed jar on each pan, 4.00 grams of helium and 4.00 grams of argon; then beside it ten helium discs and one argon disc, each disc about 0.1 moles, with 0.99925 and 0.10013 moles; then the eleven discs glide into one balloon, and the helium\'s mole fraction reads 0.9089.')}
{band('s10-row0','b01',(),'s10-sim')}
{band('s10-row','b21',caps('s10',[('Helium: '+eqline('4.00 g ÷ 4.003 g/mol = 0.99925 mol')+'<br>Argon: '+eqline('4.00 g ÷ 39.95 g/mol = 0.10013 mol'),'the moles'),(eqline('X_He = 0.99925 ÷ 1.09938 = 0.9089')+'<br>Half the mass, but about 91% of the particles and of the pressure.','the mole fraction')]),'s10-sim')}
    <div class="sidecol col acc up01" id="s10-side">
{card('s10-k0','Equal masses','4.00 g of helium and 4.00 g of argon: the same mass.','equal masses')}
{card('s10-k1','Predict',"Both go into one balloon. What share of the pressure is helium's: half, more, or less?",'predict')}
    </div>
{cover('s10-cv',rulecard('s10-rule',['The share follows moles, not mass.','Change grams to moles first.'],tag='Moles, not mass'),'rule')}
{cover('s10-cv2','<div class="card oyo" id="s10-o" data-label="on your own, 45 s"><p class="tag">On your own</p><p>Both gases go into one balloon. What is the helium\'s mole fraction?</p><p>Helium: 0.99925 mol. Argon: 0.10013 mol.</p><div class="timer"></div></div>','on your own')}
{cover('s10-cq',check('s10',"Dry air is 20.95% oxygen by volume and about 23% by mass. Which gives oxygen's mole fraction?",['About 23% by mass: X = 0.23','20.95% by volume: X = 0.2095','Neither: it cannot be found'],True,'B. At one temperature and pressure, equal gas volumes hold equal numbers of particles. So percent by volume is mole percent.','B',
  ['An oxygen molecule is heavier than an average air molecule. So its mass share is larger than its particle share.','Right. Equal gas volumes hold equal numbers of particles. So volume percent is mole percent.','Percent by volume divided by 100 is the mole fraction: 0.2095.']),'check','pcover pchk')}''',
 'The reading\'s second shortcut that goes wrong: "The share also follows moles, not mass. Change grams to moles first." The On your own is the reading\'s we6: n_He = 0.99925 mol and n_Ar = 0.10013 mol, so X_He = 0.99925 ÷ 1.09938 = 0.9089. "Half the mass, but about 91% of the particles and of the pressure." '
 'The sketch draws one disc for about 0.1 mol (10 : 1 for 9.98 : 1); the balance is level because the masses are equal. The molar masses are the reading\'s (4.003 and 39.95 g/mol). The prediction asks for the helium\'s share of the pressure, not Lesson 7.5\'s "which has more atoms". '
 'The check is the bank\'s u76-r5, its stem cut ("about 23% oxygen by mass"), its reason line the bank\'s, with its condition kept: "At one temperature and pressure, equal volumes of gases hold equal numbers of particles, so percent by volume is the mole percent." Behind it is Lesson 7.5\'s Avogadro\'s law. '
 'The reading: "For ideal gases, percent by volume is the same as mole percent. Each gas\'s volume is measured alone, at the mixture\'s temperature and pressure. There, equal volumes hold equal numbers of particles." (slide 11 uses it).',
 [dict(show=['s10-sim','s10-row0','s10-side','s10-k0'],stage='s10-sim:grams',focus='s10-sim',note='A sketch: 4.00 g of helium and 4.00 g of argon, each in a closed jar. The balance is level: the same mass.'),
  dict(hide='s10-k0',show='s10-k1',note='Prediction: both go into one balloon. What share of the pressure is helium\'s: half, more, or less? Hands up for each. Collect the reasons; many will say "half, the same mass".'),
  dict(hide=['s10-row0','s10-side'],show=['s10-row','s10-p0'],stage='s10-sim:moles',note='Grams to moles: helium 4.00 g ÷ 4.003 g/mol = 0.99925 mol; argon 4.00 g ÷ 39.95 g/mol = 0.10013 mol. Each disc stands for about 0.1 mol: ten helium, one argon.'),
  dict(hide=['s10-sim','s10-row'],show=['s10-cv','s10-rule'],note='Students copy the rule card. The share follows moles, not mass. Change grams to moles first.'),
  dict(hide='s10-cv',show=['s10-cv2','s10-o'],timer=45,label='on your own, 45 s',note='On your own (the reading\'s we6), 45 seconds in the notebook: both gases go into one balloon. What is the helium\'s mole fraction? Helium 0.99925 mol, argon 0.10013 mol.'),
  dict(hide='s10-cv2',show=['s10-sim','s10-row','s10-p1'],stage='s10-sim:x',focus='s10-sim',note='X_He = 0.99925 ÷ 1.09938 = 0.9089. Half the mass, but about 91% of the particles and of the pressure. The prediction\'s answer: more than half, far more.'),
  dict(hide=['s10-sim','s10-row'],show=['s10-cq','s10-check'],note='Hands up for A, B or C. Listen for "23%, by mass".'),
  ansframe('s10','B',ans_note('B','20.95% by volume: X = 0.2095. At one temperature and pressure, equal volumes of gases hold equal numbers of particles, so percent by volume is the mole percent.',[('A','about 23% by mass','an oxygen molecule is heavier than an average air molecule, so its share of the mass is larger than its share of the particles; use percent by volume.'),('C','neither','percent by volume divided by 100 is the mole fraction for ideal gases: 0.2095.')]))]))
# ---------- 11 the partial pressures of air (t-concept: the dry-air table left, laid out from the start, its rows one per press; the
# card, the Watch and the last card right, one at a time; the check alone)
AIRT = [('nitrogen, N₂','78.08%','0.7808','79.11 kPa'),('oxygen, O₂','20.95%','0.2095','21.23 kPa'),('argon, Ar','0.934%','0.00934','0.946 kPa'),('carbon dioxide, CO₂','0.042%','0.00042','0.043 kPa')]
air_rows = '\n'.join(f'          <tr id="s11-r{k+1}">' + ''.join(f'<td><span class="tv" data-b="s11-t{k+1}"{(" data-label=" + js("row " + str(k+1))) if j == 0 else ""}>{c}</span></td>' for j, c in enumerate(r)) + '</tr>' for k, r in enumerate(AIRT))
S.append(slide('s11','t-concept','The partial pressures of air','Air','Reading §7.6.1, §7.6.2',f'''    <div class="aircol">
      <table class="tbl airt" id="s11-tbl" data-label="the dry-air table">
        <thead><tr><th>Gas</th><th>Percent by volume</th><th>Mole fraction</th><th>Partial pressure at 101.325 kPa</th></tr></thead>
        <tbody>
{air_rows}
        </tbody>
      </table>
    </div>
    <div class="col acc" id="s11-col">
{card('s11-c0','Dry air','NASA lists what dry air is made of, by volume. Each percent divided by 100 is a mole fraction.','dry air')}
{card('s11-w','Watch',eqline('0.2095 × 101.325 kPa = 21.23 kPa') + ', about a fifth of the total.','watch')}
{card('s11-c1','Real air','The carbon dioxide number is rising: 425.62 parts per million in 2025 (NOAA). Real air also holds some water vapor. That is why the table is for dry air.','real air')}
    </div>
{cover('s11-cq',check('s11','Dry air at sea level: 101.3 kPa. Nitrogen gives 79.1 kPa and oxygen 21.2 kPa. What do the other gases give?',['About 1.0 kPa','33.8 kPa, a third of the total','Nothing: those two are all of it'],True,'A. 101.3 − 79.1 − 21.2 = 1.0 kPa, mostly argon.','A',
  ['Right. 101.3 − 79.1 − 21.2 = 1.0 kPa, mostly argon.','The gases do not share the pressure equally. Subtract the two partial pressures from the total.','Their partial pressures add to 100.3 kPa, not 101.3 kPa. The rest is mostly argon.']),'check','pcover pchk')}''',
 'The reading\'s §7.6.2: "NASA lists what dry air is made of, by volume. Each percent divided by 100 is a mole fraction. The U.S. Standard Atmosphere is a model of average air. At sea level it gives 101.325 kPa. Each gas\'s partial pressure is its mole fraction times that total." The table is the reading\'s, word for word; its rows come one per press so that the check\'s answer (the argon) is not on screen before it. '
 'The Watch is the reading\'s we7 (its check: "About a fifth of the total, as oxygen is about a fifth of the air."). The last card is the reading\'s: "The carbon dioxide number is rising. NOAA gives 425.62 parts per million for 2025. Real air also holds some water vapor. That is why the table is for dry air." '
 'The check is the bank\'s u76-s2, a 7.6.1 item (Dalton\'s law applied to air) on the §7.6.2 table, so the footer names both sections (plan call 10); its stem and options cut; the bank\'s full stem: "Dry air at sea level is at 101.3 kPa. Nitrogen gives 79.1 kPa and oxygen 21.2 kPa. What do the other gases give?"; its options: "About 1.0 kPa" / "About 33.8 kPa, a third of the total" / "Nothing: nitrogen and oxygen are all of the air". '
 'The anticipation guide\'s ag2 ("In air, nitrogen, oxygen and argon each provide one third of the pressure."): disagree, "Nitrogen is 78.08% of dry air and gives 78.08% of the pressure; argon gives less than 1%." ' + mis(2),
 [dict(show=['s11-c0','s11-tbl'],note='NASA lists what dry air is made of, by volume. Each percent divided by 100 is a mole fraction. The U.S. Standard Atmosphere, a model of average air, gives 101.325 kPa at sea level.'),
  dict(show='s11-t1',note='Row 1: nitrogen, N₂, 78.08% by volume, mole fraction 0.7808, partial pressure 79.11 kPa: 0.7808 × 101.325 kPa.'),
  dict(hide='s11-c0',show=['s11-w','s11-t2'],note='Watch (the reading\'s we7): oxygen, 20.95%, mole fraction 0.2095. P_O₂ = 0.2095 × 101.325 kPa = 21.23 kPa, about a fifth of the total, as oxygen is about a fifth of the air.'),
  dict(hide=['s11-tbl','s11-col'],show=['s11-cq','s11-check'],note='Hands up for A, B or C. The table steps back. Listen for "a third of the total" (misconception 2).'),
  ansframe('s11','A',ans_note('A','about 1.0 kPa. 101.3 − 79.1 − 21.2 = 1.0 kPa, mostly argon.',[('B','33.8 kPa, a third of the total','the gases do not share the pressure equally; subtract the two partial pressures from the total.'),('C','nothing','their partial pressures add to 100.3 kPa, not 101.3 kPa; the rest, about 1.0 kPa, is mostly argon.')])),
  dict(hide=['s11-cq','s11-w'],show=['s11-tbl','s11-col','s11-c0','s11-t3'],note='Row 3: argon, Ar, 0.934%, mole fraction 0.00934, 0.946 kPa: the check\'s answer, most of the 1.0 kPa.'),
  dict(show='s11-t4',note='Row 4: carbon dioxide, CO₂, 0.042%, 0.00042, 0.043 kPa. Read "parts per million" in full; never "ppm".'),
  dict(hide='s11-c0',show='s11-c1',note='The carbon dioxide number is rising: NOAA gives 425.62 parts per million for 2025. Real air also holds some water vapor; that is why the table is for dry air. Period 1\'s summary is next.')]))
# ---------- 12 one picture (t-summary tfill: the box left, the review table right, one row per press; the thread line; the write step)
RV = [('Partial pressure',"one gas's pressure alone, at the same volume and temperature"),("Dalton's law",'P_total = P_A + P_B + P_C'),
      ('Mole fraction','X_A = n_A/n_total = P_A/P_total. Moles, not mass.'),('Air','X_O₂ = 0.2095: 21.23 kPa at sea level')]
rvr = '\n'.join(f'          <tr><td><span class="rv" id="s12-r{k+1}" data-label="row {k+1}"><span class="ro">{a}</span><span class="rx">{b}</span></span></td></tr>' for k, (a, b) in enumerate(RV))
S.append(slide('s12','t-summary tfill','One picture: each gas pushes as if alone','Summary','Reading Review',f'''    <div class="s12l"><div class="pcol" id="s12-pc">{sim('s12-sim','mix','The summary box: nine nitrogen, three oxygen and five argon particles moving in one box at 300 kelvins, a short blue arc marking each hit on a wall.')}{mcaps('s12-sim',[0],'s12-cap')}</div>
      <div class="card" id="s12-th" data-label="the thread"><p>Each gas pushes as if alone.</p></div>
      <div class="card s12wc" id="s12-w" data-label="write 90 s"><p class="tag">Write</p><ol class="frames"><li>A gas's share of the pressure is its {GAP}.</li><li>Change grams to {GAP} first.</li></ol>{bank(["mole fraction","moles","mass","one third"])}<div class="timer"></div></div>
    </div>
    <div class="s12r">
      <table class="tbl rvt" id="s12-tbl" data-label="the review table">
        <tbody>
{rvr}
        </tbody>
      </table>
    </div>''',
 'One picture closes period 1: the box with all three gases, and the reading\'s review table (Idea | In short), its first four rows, cut to projector length, one per press. The thread: "Each gas pushes as if alone." (the reading\'s review: "each gas hits the walls as if alone"). '
 'The reading\'s review rows in full: "Partial pressure | the pressure one gas would exert alone in the same volume and at the same temperature"; "Dalton\'s law | P_total = P_A + P_B + and so on; each gas hits the walls as if alone"; "Mole fraction | X_A = n_A/n_total = P_A/P_total; moles, not mass; no unit"; "Air | X_O₂ = 0.2095: 21.23 kPa at sea level, 15.32 kPa on Guadalupe Peak, 59.13 kPa at 18 m under the Gulf". The rows "Air" in full and "Over water" come back in period 2. '
 'The reading\'s key ideas, said: "7.6.1 In a mixture of gases that do not react, each gas pushes as if alone, so the partial pressures add up to the total." "7.6.2 Each gas\'s share of the pressure is its mole fraction." Period 1 ends here: collect three notebooks.',
 [dict(show='s12-tbl',stage='s12-sim:sum/still',focus='s12-sim',note='The box at rest, all three gases, and the review table\'s four rows to fill: an idea, then what it says in short.'),
  dict(stage='s12-sim:sum',label='the model moves',note='The model moves: each gas hits every wall, each with its own push. Ask: what does each gas do?'),
  dict(show='s12-r1',note='Row 1, partial pressure: one gas\'s pressure alone, at the same volume and temperature (slide 6).'),
  dict(show='s12-r2',note='Row 2, Dalton\'s law: P_total = P_A + P_B + P_C, one term for each gas (slides 7 and 8).'),
  dict(show='s12-r3',note='Row 3, mole fraction: X_A = n_A/n_total = P_A/P_total; moles, not mass (slides 9 and 10).'),
  dict(show='s12-r4',note='Row 4, air: X_O₂ = 0.2095, so 21.23 kPa of oxygen at sea level (slide 11).'),
  dict(hide='s12-pc',show='s12-th',note='The thread line, said together: each gas pushes as if alone. The box steps back; the table stays up.'),
  dict(show='s12-w',timer=90,note='Ninety seconds of writing with the two frames and the word bank: a gas\'s share of the pressure is its mole fraction; change grams to moles first. End of period 1; collect three notebooks. Listen for "one third" (misconception 2).')],bodycls='s12g'))
# ---------- 13 warm-up (period 2 starts; the questions first, then the timer with the frames and the bank, then one answer per press)
S.append(slide('s13','t-turn two','Warm-up','Warm-up','Reading §7.6.1, §7.6.2',f'''    <div class="qrow" id="s13-q" data-label="answer in your notebook, 90 s">
      <div class="card"><p>Answer in your notebook.</p><ol class="frames"><li>{eqline("P_total = " + GAP + " + " + GAP + " = " + GAP + " kPa")}</li><li>{eqline("X_O₂ = 1 ÷ " + GAP + " = " + GAP + ", so P_O₂ = " + GAP + " × 400 kPa")}</li><li>{eqline("P_N₂ = " + GAP + " × 101.325 kPa = " + GAP + " kPa")}</li></ol>{bank(["4","0.25","0.7808","add","multiply"])}</div>
      <div class="timer"></div>
    </div>
    <table class="tbl fill wu" id="s13-tbl">
      <thead><tr><th>Question</th><th>Answer</th></tr></thead>
      <tbody>
        <tr><td>Helium gives 37.18 kPa and argon 12.39 kPa. What is the total?</td><td class="slot"><span data-b="s13-a1" data-label="answer 1">{eqline("37.18 + 12.39 = 49.57 kPa")}, the flask's 49.58 kPa within rounding.</span></td></tr>
        <tr><td>1 mol of oxygen and 3 mol of helium are at 400 kPa. Find P_O₂.</td><td class="slot"><span data-b="s13-a2" data-label="answer 2">{eqline("X_O₂ = 1 ÷ 4 = 0.25")}, so {eqline("P_O₂ = 0.25 × 400 kPa = 100 kPa")}.</span></td></tr>
        <tr><td>Dry air is 78.08% nitrogen. Find P_N₂ at 101.325 kPa.</td><td class="slot"><span data-b="s13-a3" data-label="answer 3">{eqline("P_N₂ = 0.7808 × 101.325 kPa = 79.11 kPa")}.</span></td></tr>
      </tbody>
    </table>''',
 'Period 2 starts here. The three questions retrieve period 1: Dalton\'s law with the 2.00 L flask\'s helium and argon (slide 9), the mole fraction from moles (the bank\'s u76-s4: 100 kPa; its wrong numbers 200 kPa, equal shares, and 133 kPa, 1 ÷ 3), and the air\'s nitrogen (slide 11). The frames and the bank are the RULES 7 support for the written answers.',
 [dict(note='Students read the three questions while you take attendance.'),
  dict(show='s13-q',timer=90,note='Ninety seconds. Students answer in the notebook with the three frames; the word bank stays up.'),
  dict(show='s13-a1',note='37.18 + 12.39 = 49.57 kPa: the 2.00 L flask\'s 49.58 kPa, within rounding. Dalton\'s law: the pushes add.'),
  dict(show='s13-a2',note='X_O₂ = 1 ÷ 4 = 0.25, so P_O₂ = 0.25 × 400 kPa = 100 kPa. Listen for 200 kPa (equal shares) and 133 kPa (1 ÷ 3 compares the gases).'),
  dict(show='s13-a3',note='P_N₂ = 0.7808 × 101.325 kPa = 79.11 kPa, slide 11\'s first row. The same mole fraction times a different total: slide 14.')]))
# ---------- 14 up a mountain and under the Gulf (wide; the bars over b22 on one 0 to 300 kPa axis on every frame; the prediction; the
# rule card covers it; the Finish it covers it, the answer blank; peak with the answer in the band; the check alone, before the depth
# card; the depth card covers it; reef)
S.append(slide('s14','t-concept wide','Up a mountain and under the Gulf','Air','Reading §7.6.2',f'''    {sim('s14-sim','air','Horizontal stacked bars of dry air on one axis from 0 to 300 kilopascals, nitrogen blue and oxygen red, argon and carbon dioxide too thin to see: the coast at sea level, 101.325 kilopascals with 21.23 of oxygen; then Guadalupe Peak, 2,667 meters up, 73.14 kilopascals with 15.32 of oxygen; then the reef cap 18 meters down, 282.26 kilopascals with 59.13 of oxygen; the oxygen\'s mole fraction, 0.2095, the same at all three.')}
{band('s14-row','b22',caps('s14',[('The coast, at sea level: 101.325 kPa in all. Oxygen gives 21.23 kPa.','the coast'),("Guadalupe Peak is 2,667 m up. Its air is at 73.14 kPa. What happens to oxygen's partial pressure?",'predict'),
  (eqline('P_O₂ = 0.2095 × 73.14 kPa = 15.32 kPa') + '<br>72% of the sea-level value: each breath holds less oxygen.','the peak'),
  ("The West Flower Garden Bank's reef cap, 18 m down: 282.26 kPa.<br>0.2095 × 282.26 kPa = 59.13 kPa, 2.8 times the sea-level value.",'the reef cap')]),'s14-sim')}
{cover('s14-cv3',stepcard('s14-f','Finish it',[(eqline('P_O₂ = 0.2095 × 73.14 kPa = GAPX'),'the blank')],'finish it',head=("Find oxygen's partial pressure on Guadalupe Peak, where the air is at 73.14 kPa.",'the question')).replace('GAPX', GAP),'finish it')}
{cover('s14-cv',rulecard('s14-rule',['The make-up of air hardly changes with height. The total pressure does.','Same mole fraction, lower total.'],tag='Up a mountain'),'rule')}
{cover('s14-cq',check('s14','Where does a person breathe air with the highest oxygen partial pressure?',['On Guadalupe Peak, where the air is cleaner','At Galveston, at sea level',"In a diver's air at 18 m under the Gulf"],True,'C. There the total is about 282 kPa, so P_O₂ is about 59 kPa.','C',
  ["The peak's air has the same 20.95% oxygen at a lower total pressure. So its P_O₂ is the lowest of the three.",'Sea level is in the middle. Under water the total pressure, and so P_O₂, is higher still.','Right. There the total is about 282 kPa, so P_O₂ is about 59 kPa.']),'check','pcover pchk')}
{cover('s14-cv2',card('s14-c1','Under water',"Under water the total goes up. Each 10 m of seawater adds about 1 atm. A diver's air comes at the pressure around the diver.",'under water'),'card')}''',
 'The reading\'s §7.6.2: "The make-up of air hardly changes with height. The total pressure does. On top of Guadalupe Peak, 2,667 m up, the U.S. Standard Atmosphere gives about 73 kPa (73.14 kPa). So each breath holds less oxygen. Under water the total goes up. Each 10 m of seawater adds about 1 atm. A diver\'s air comes at the pressure around the diver." "About 1 atm" is approximate: 10 m of seawater at 1,025 kg/m³ adds 100.5 kPa. '
 'The Finish it is the reading\'s we8 (its check: "15.32 kPa, 72% of the 21.23 kPa at sea level. Each breath there carries fewer oxygen molecules than at the coast. Same mole fraction, lower total."). The reef is the reading\'s we9 (the air\'s 101.325 kPa plus the water\'s 180.93 kPa, 282.26 kPa in all; "2.8 times the sea-level value. The case file compares it with the limit NOAA sets for its divers."). '
 'The coast is the worked examples\' sea level, 101.325 kPa (plan call 9); Galveston, 2 m up, is at 101.30 kPa in the Standard Atmosphere, so its oxygen is 21.22 kPa. Guadalupe Peak\'s 73.14 kPa also appeared in Lessons 7.2 and 7.5. The Flower Garden Banks are 80 to 125 miles off Texas and Louisiana. '
 'The check is the bank\'s u76-s5, its stem cut, asked before the depth card (plan call 17): students reason from everyday experience that water\'s weight raises the total (ears hurt at the bottom of a pool). Ask u76-r6 aloud (the peak\'s air: the same mole fraction of oxygen, but a lower partial pressure) and u76-r7 (at 18 m the total is about 282 kPa, so P_O₂ = 0.2095 × 282 kPa = 59.1 kPa; not extra oxygen in the tank, not water vapor). '
 'The anticipation guide\'s ag3: disagree, "The air is still 20.95% oxygen. What falls is the total pressure, so oxygen\'s partial pressure falls with it, to about 72% of its sea-level value, and each breath holds less oxygen." ' + mis(3),
 [dict(show=['s14-sim','s14-row','s14-p0'],stage='s14-sim:sea',focus='s14-sim',note='The air\'s partial pressures as bars: the coast, at sea level, 101.325 kPa in all. Oxygen gives 21.23 kPa; its mole fraction is 0.2095. Argon and carbon dioxide are too thin to see.'),
  dict(show='s14-p1',note='Prediction: Guadalupe Peak is 2,667 m up. Its air is at 73.14 kPa. What happens to oxygen\'s partial pressure? Students write "higher", "lower" or "the same" and a reason. Listen for "there is less oxygen up there" (misconception 3).'),
  dict(hide=['s14-sim','s14-row'],show=['s14-cv','s14-rule'],note='Students copy the rule card. The make-up of air hardly changes with height. The total pressure does. Same mole fraction, lower total.'),
  dict(hide='s14-cv',show=['s14-cv3','s14-f','s14-f-q','s14-f1'],note='Finish it (the reading\'s we8): oxygen\'s partial pressure on Guadalupe Peak, where the U.S. Standard Atmosphere gives 73.14 kPa. P_O₂ = 0.2095 × 73.14 kPa. Students work it in the notebook.'),
  dict(hide='s14-cv3',show=['s14-sim','s14-row','s14-p2'],stage='s14-sim:peak',focus='s14-sim',note='The peak\'s bar, on the same axis: P_O₂ = 0.2095 × 73.14 kPa = 15.32 kPa, 72% of the sea-level value. Each breath holds less oxygen. The prediction\'s answer: lower, with the same mole fraction.'),
  dict(hide=['s14-sim','s14-row'],show=['s14-cq','s14-check'],note='Hands up for A, B or C. Ask: what does the water above a diver do to the total? Ears hurt at the bottom of a pool.'),
  ansframe('s14','C',ans_note('C','in a diver\'s air at 18 m under the Gulf. There the total pressure is about 282 kPa, so P_O₂ is about 59 kPa, against about 21 kPa at Galveston and 15 kPa on Guadalupe Peak.',[('A','on Guadalupe Peak','the peak\'s air has the same 20.95% oxygen at a lower total pressure, so its P_O₂ is the lowest of the three.'),('B','at Galveston','sea level is in the middle; under water the total pressure, and so P_O₂, is higher still.')])),
  dict(hide='s14-cq',show=['s14-cv2','s14-c1'],note='Under water the total goes up. Each 10 m of seawater adds about 1 atm (100.5 kPa). A diver\'s air comes at the pressure around the diver.'),
  dict(hide='s14-cv2',show=['s14-sim','s14-row','s14-p3'],stage='s14-sim:reef',focus='s14-sim',note='The answer\'s picture (the reading\'s we9): the West Flower Garden Bank\'s reef cap, 18 m down: 282.26 kPa. P_O₂ = 0.2095 × 282.26 kPa = 59.13 kPa, 2.8 times the sea-level value. The case file compares it with NOAA\'s limit for its divers.')]))
# ---------- 15 water vapor in the tube (wide; the card covers the picture; the vapor sketch over b22; the prediction; the rule card covers
# it; v30; the vapor-pressure rows cover it; the check alone)
VPR = [('18','2.065'),('22','2.645'),('26','3.364'),('30','4.247')]
vpr = '\n'.join(f'          <tr><td>{t} °C</td><td>{v} kPa</td></tr>' for t, v in VPR)
S.append(slide('s15','t-concept wide','Water vapor in the tube','Over water','Reading §7.6.3',f'''{cover('s15-cv',card('s15-c0','Water vapor','Some water particles always move fast enough to escape into the gas. Some of them come back.','water vapor'),'card')}
    {sim('s15-sim','vapor','A sketch, not to scale: the closed top of a tube over a band of water, with five water-vapor particles, cyan with a dark ring, in the gas space, and two arrows at the surface, one up, leave, and one down, return; the water at 22 degrees Celsius; then the water warms to 30 degrees Celsius and three more particles rise into the gas space, eight in all.')}
{band('s15-row','b22',caps('s15',[('In the closed tube, vapor builds up until as many come back as leave.','the vapor'),("What sets how much water vapor is in the tube? The water's temperature, the barometer, or the hydrogen?",'predict'),
  ('Warmer water has more particles fast enough to escape.','warmer water')]),'s15-sim')}
{cover('s15-cv2',rulecard('s15-rule',["The pressure of that vapor is water's vapor pressure.","It depends only on the water's temperature.",'Not on the barometer, or on how much gas is in the tube.'],tag='Vapor pressure'),'rule')}
{cover('s15-cv3','<div class="card vpc" id="s15-vp" data-label="the vapor-pressure rows" data-zoom="none"><p class="tag">Water\'s vapor pressure</p><table class="tbl vpt" id="s15-vpt"><thead><tr><th>Water (°C)</th><th>Vapor pressure (kPa)</th></tr></thead><tbody>' + vpr + '</tbody></table><p class="lbl vpl" data-zoom="caption" data-label="the source">From NIST\'s table, 15 to 30 °C</p></div>','vapor-pressure rows')}
{cover('s15-cq',check('s15',"Hydrogen is collected over water at the barometer's pressure. Why is the hydrogen's own pressure lower?",['Water vapor supplies part of the total.','The water pulls on the gas.','Some hydrogen dissolves in the water.'],True,'A. P_total = P_H₂ + P_H₂O. The vapor supplies part of the total.','A',
  ["Right. P_total = P_H₂ + P_H₂O. The hydrogen's share is the total minus the vapor's.",'Water does not pull the gas. It evaporates, and its vapor pushes with part of the total.','Very little hydrogen dissolves. The main correction is the water vapor in the tube.']),'check','pcover pchk')}''',
 'The reading\'s §7.6.3: "Some gases do not dissolve much in water. Hydrogen and oxygen are two. They are often collected by letting them push water out of an upside-down tube. This is gas collected over water. Some water particles always move fast enough to escape into the gas. Some of them come back. In the closed tube, water vapor builds up until as many come back as leave." '
 '"The pressure of that vapor is water\'s vapor pressure. It depends only on the water\'s temperature. Warmer water has more particles fast enough to escape. It does not depend on the barometer, or on how much gas is in the tube. The table below is from NIST." The rows are four of the reading\'s sixteen (15 to 30 °C), to four figures. '
 'The sketch draws only the water vapor, its number of particles set by the vapor pressure (5 at 22 °C, 8 at 30 °C: 2.645 and 4.247 kPa). The glossary\'s meaning, said now: "The pressure of the gas a liquid forms in a closed space, once as many particles return to the liquid each second as leave it. It depends only on the liquid and its temperature." '
 'The check is the bank\'s u76-s6, its stem and options cut; the bank\'s full stem: "Hydrogen collected over water fills a tube at the barometer\'s pressure. Why is the hydrogen\'s own pressure less than the barometer\'s?"; its options: "Water vapor in the tube supplies part of the total" / "The water pulls on the gas" / "Some hydrogen dissolves in the water". '
 'The anticipation guide\'s ag5: agree, "Warmer water has more particles fast enough to escape: 2.06 kPa at 18 °C, 4.25 kPa at 30 °C." ' + mis(5),
 [dict(show=['s15-cv','s15-c0'],stage='s15-sim:v22',note='Back to the tube over water. Some water particles always move fast enough to escape into the gas. Some of them come back.'),
  dict(hide='s15-cv',show=['s15-sim','s15-row','s15-p0'],focus='s15-sim',note='A sketch of the top of the tube, water at 22 °C. Only the water vapor is drawn, not the hydrogen. In the closed tube, vapor builds up until as many come back as leave.'),
  dict(show='s15-p1',note='Prediction: what sets how much water vapor is in the tube? The water\'s temperature, the barometer, or the hydrogen? Hands up for each. Listen for "a higher barometer pushes more vapor in" (misconception 5).'),
  dict(hide=['s15-sim','s15-row'],show=['s15-cv2','s15-rule'],note='Students copy the rule card. The pressure of that vapor is water\'s vapor pressure. It depends only on the water\'s temperature: not on the barometer, or on how much gas is in the tube. The prediction\'s answer.'),
  dict(hide='s15-cv2',show=['s15-sim','s15-row','s15-p2'],stage='s15-sim:v30',focus='s15-sim',note='The water warms to 30 °C. Warmer water has more particles fast enough to escape: eight particles now, against five at 22 °C.'),
  dict(hide=['s15-sim','s15-row'],show=['s15-cv3','s15-vp'],note='From NIST\'s table, four of its rows: 18 °C, 2.065 kPa; 22 °C, 2.645 kPa; 26 °C, 3.364 kPa; 30 °C, 4.247 kPa. Warmer water, more vapor.'),
  dict(hide='s15-cv3',show=['s15-cq','s15-check'],note='Hands up for A, B or C. Listen for "some hydrogen dissolves".'),
  ansframe('s15','A',ans_note('A','water vapor in the tube supplies part of the total. P_total = P_H₂ + P_H₂O, so the hydrogen\'s share is the total minus water\'s vapor pressure.',[('B','the water pulls on the gas','water does not pull the gas; it evaporates into the tube, and its vapor pushes with part of the total.'),('C','some hydrogen dissolves','very little hydrogen dissolves; the main correction is the water vapor in the tube.')]))]))
# ---------- 16 correcting for water vapor (wide; the narrow tube beside the side column over b01; the prediction; matched; the rule card
# covers it; the Watch in the side column; bar; the check alone)
S.append(slide('s16','t-concept wide','Correcting for water vapor','Over water','Reading §7.6.3',f'''    {sim('s16-sim','tube','The reading\'s model of the tube in its trough after the reaction: the water inside stands higher than outside, a bracket marking the levels not matched; then the tube is lowered until the levels match, and the reading is 52.3 milliliters at 22 degrees Celsius; then a stacked bar beside the trough, 99.2 kilopascals in all: hydrogen 96.6 kilopascals and a thin band of water vapor, 2.645 kilopascals.')}
{band('s16-row','b01',(),'s16-sim',nozoom=True)}
    <div class="sidecol col acc up01" id="s16-side">
{card('s16-k0','The tube','The bubbling has stopped. The water inside stands higher than outside.','the tube')}
{card('s16-k1','Predict','Why do the students move the tube until the levels match?','predict')}
      <div class="card" id="s16-k2" data-label="levels matched"><p class="tag">Why</p><p>Levels matched: the gas is at the air's pressure, which the barometer reads.</p><p>52.3 mL at 22 °C. The barometer reads 99.2 kPa.</p></div>
      {stepcard('s16-w','Watch',[(eqline('P_H₂ = 99.2 kPa − 2.645 kPa = 96.56 kPa') + ', about 96.6 kPa','the working')],'watch',head=('The table gives 2.645 kPa at 22 °C.','the table'))}
{card('s16-k3','The bar','The vapor is only 2.7% of the gas, but it counts.','the bar')}
    </div>
{cover('s16-cv',rulecard('s16-rule',["By Dalton's law, the total is the hydrogen's share plus the vapor's.",eqline('P_H₂ = P_total − P_H₂O')],tag='Over water'),'rule')}
{cover('s16-cq',check('s16',"Hydrogen is collected over water at 26 °C, where water's vapor pressure is 3.364 kPa. The barometer reads 100.2 kPa, with the levels matched. What is the hydrogen's partial pressure?",['103.6 kPa','96.8 kPa','100.2 kPa'],False,'B. P_H₂ = 100.2 − 3.364 = 96.8 kPa.','B',
  ["That adds the water vapor. The hydrogen's share is the total minus the water's.",'Right. P_H₂ = 100.2 − 3.364 = 96.8 kPa.','That is the total for the hydrogen and the water vapor together. Subtract the vapor pressure.']),'check','pcover pchk')}''',
 'The reading\'s §7.6.3: "Line up the water inside and outside the tube. Then the gas in the tube is at the air\'s pressure. The barometer reads it. By Dalton\'s law, that total is the hydrogen\'s share plus the water vapor\'s share. Our model starts with no air in the flask. So the tube holds only hydrogen and water vapor. In a real lab, the first bubbles are air from the flask. But the same amount of hydrogen stays behind in the flask, so the moles still come out right. The hydrogen\'s pressure is the total minus water\'s vapor pressure." '
 'The prediction is the bank\'s u76-r10 ("Why is the tube raised or lowered until the water level inside matches the level outside?"): then the gas is at the air\'s pressure, which the barometer reads; not "to make the tube hold exactly 50 mL" (the volume is read from the marks), not "to stop the water evaporating" (water evaporates whatever its level). The gap on full is schematic, not to scale. '
 'The Watch is the reading\'s we10: P_H₂ = 99.2 kPa − 2.645 kPa = 96.56 kPa, about 96.6 kPa (96.56 goes into slide 17). Its check: "The water vapor is only 2.7% of the gas, but that is more than the measurement\'s uncertainty." The bank\'s u76-s7 is the Watch\'s own numbers (not asked again). '
 'Ask u76-s8 aloud with slide 15\'s rows: the same reaction over water at 30 °C instead of 18 °C needs a larger correction, 4.247 kPa against 2.065 kPa (not smaller, not the same). '
 'Honors only, said, never assessed (the reading\'s box "Levels that are not matched"): "If the water inside the tube stands higher than outside, the gas is at less than the barometer\'s pressure." P_barometer = P_gas + ρgh; for 8.0 cm of water, ρgh = (1,000)(9.80665)(0.080) = 785 Pa, so the gas is at 99.2 − 0.785 = 98.415 kPa, and the hydrogen\'s share at 22 °C is 98.415 − 2.645 = 95.77 kPa. '
 'The check is the bank\'s u76-r9, its stem cut ("and the water levels are matched"). ' + mis(4),
 [dict(show=['s16-sim','s16-row','s16-side','s16-k0'],stage='s16-sim:full',focus='s16-sim',note='The reading\'s model: the bubbling has stopped and the flask is cool. The water inside the tube stands higher than outside: the levels are not matched. No volume is read yet.'),
  dict(hide='s16-k0',show='s16-k1',note='Prediction (the bank\'s u76-r10): why do the students move the tube until the levels match? Students write a reason. Collect three. Listen for "to make it 50 mL" and "to stop the water evaporating".'),
  dict(hide='s16-k1',show='s16-k2',stage='s16-sim:matched',note='The tube is lowered until the levels match. Levels matched: the gas is at the air\'s pressure, which the barometer reads. 52.3 mL at 22 °C; the barometer reads 99.2 kPa. The prediction\'s answer.'),
  dict(hide=['s16-sim','s16-row','s16-side'],show=['s16-cv','s16-rule'],note='Students copy the rule card. By Dalton\'s law, the total is the hydrogen\'s share plus the vapor\'s. So P_H₂ = P_total − P_H₂O.'),
  dict(hide=['s16-cv','s16-k2'],show=['s16-sim','s16-row','s16-side','s16-w','s16-w-q','s16-w1'],focus='s16-side',note='Watch (the reading\'s we10): the table gives 2.645 kPa at 22 °C. P_H₂ = 99.2 kPa − 2.645 kPa = 96.56 kPa, about 96.6 kPa. Keep 96.56 for slide 17.'),
  dict(hide='s16-w',show='s16-k3',stage='s16-sim:bar',focus='s16-sim',note='The bar: 99.2 kPa in all, the hydrogen 96.6 kPa and the thin water-vapor band, 2.645 kPa. The vapor is only 2.7% of the gas, but it counts: more than the measurement\'s uncertainty.'),
  dict(hide=['s16-sim','s16-row','s16-side'],show=['s16-cq','s16-check'],note='Hands up for A, B or C. Listen for "103.6 kPa" (adding the vapor).'),
  ansframe('s16','B',ans_note('B','96.8 kPa. P_H₂ = 100.2 − 3.364 = 96.8 kPa.',[('A','103.6 kPa','that adds the water vapor; the total is 100.2 kPa, and the hydrogen\'s share is the total minus the water\'s.'),('C','100.2 kPa','that is the total for the hydrogen and the water vapor together; subtract the vapor pressure.')]))]))
# ---------- 17 gas in the tube: I do, we do, you do (t-example w52: the tube left, a column right holding one phase at a time)
STEPS4 = ["Read the water's vapor pressure at its temperature.",'P_H₂ = P_barometer − P_H₂O','n = PV/RT, with V in liters and T in kelvins.','Use the mole ratio: 1 mol Mg for each 1 mol H₂.']
S.append(slide('s17','t-example w52','Gas in the tube: I do, we do, you do','Practice','Reading §7.6.3',f'''    <div class="leftcol" id="s17-lc"><div class="stack">
      {sim('s17-sim','tube','The reading\'s model of the tube in its trough, the levels matched: 52.3 milliliters with the water at 22 degrees Celsius; then 54.6 milliliters with the water at 30 degrees Celsius; then 51.3 milliliters at 18 degrees Celsius.')}
      <div class="card yfr" id="s17-yf" data-label="you do, 3 min"><p class="tag">Write</p><ol class="frames"><li>{eqline('P_H₂ = '+GAP+' kPa − '+GAP+' kPa = '+GAP+' kPa')}</li><li>{eqline('n = ('+GAP+')('+GAP+') ÷ [(8.314)('+GAP+')] = '+GAP+' mol')}</li><li>{eqline('m = '+GAP+' mol × 24.305 g/mol = '+GAP+' g')}</li></ol><div class="qrow">{bank(["kPa","L","K","mol","g"])}<div class="timer"></div></div></div>
    </div>{mcaps('s17-sim',[0],'s17-cap',True)}</div>
    <div class="col acc" id="s17-col">
      <div class="card stepscard reg" id="s17-steps" data-label="steps"><p class="tag">Steps</p><ol class="steps">
''' + '\n'.join(f'        <li><span class="k">{k+1}.</span><span>{eqline(b) if "=" in b and k == 1 else b}</span></li>' for k, b in enumerate(STEPS4)) + f'''</ol></div>
      <div class="card ido" id="s17-i" data-label="I do"><p class="tag">I do</p><ol class="isteps">
        <li id="s17-i1" data-label="I do: the pressure">52.3 mL at 22 °C, so {eqline('P_H₂ = 96.56 kPa')}.</li>
        <li id="s17-i2" data-label="I do: the moles">{eqline('n = (96.56)(0.0523) ÷ [(8.314)(295.15)] = 0.002058 mol H₂')}</li>
        <li id="s17-i3" data-label="I do: the magnesium">{eqline('0.002058 mol × 24.305 g/mol = 0.0500 g Mg')}, the mass the class weighed.</li>
        <li id="s17-i4" data-label="I do: without the correction">With 99.2 kPa instead: 0.002114 mol, 2.7% too much.</li></ol></div>
      <div class="card ido" id="s17-w" data-label="we do"><p class="tag">We do</p><ol class="isteps">
        <li id="s17-w1" data-label="we do: the question">The same reaction over water at 30 °C fills 54.6 mL.</li>
        <li id="s17-w2" data-label="we do: the pressure">The table gives 4.247 kPa. {eqline('P_H₂ = 99.2 − 4.247 = 94.95 kPa')}</li>
        <li id="s17-w3" data-label="we do: the moles">{eqline('n = (94.95)(0.0546) ÷ [(8.314)(303.15)] = GAPX mol')}</li>
        <li id="s17-w4" data-label="we do: answer">0.002057 mol H₂, so 0.0500 g Mg again.</li></ol></div>
      <div class="ydw" id="s17-yd" data-label="you do">
        <div class="qrow" id="s17-yq"><div class="card"><p class="tag">You do</p><p>At 18 °C the gas fills 51.3 mL. The table gives 2.065 kPa.</p><p>Find P_H₂, n and the mass of magnesium.</p><p class="rline">R = 8.314 L·kPa/(mol·K); Mg: 24.305 g/mol</p><p class="ysh" id="s17-ys" data-label="show each step">Show each step with its units.</p></div></div>
        <div class="card yda" id="s17-ya" data-label="answer"><p>{eqline('P_H₂ = 97.14 kPa')}; {eqline('n = 0.002059 mol H₂')}; 0.0500 g Mg</p></div>
      </div>
    </div>'''.replace('GAPX', GAP),
 'The steps card is the deck\'s own, in the reading\'s order of work: read water\'s vapor pressure at its temperature; P_H₂ = P_barometer − P_H₂O; n = PV/RT, with V in liters and T in kelvins; use the mole ratio, 1 mol Mg for each 1 mol H₂ (Unit 6). '
 'I do: the reading\'s we11 and we12: n = (96.56)(0.0523) ÷ [(8.314)(295.15)] = 0.002058 mol of hydrogen ("With 99.2 kPa instead, the answer would be 0.002114 mol, 2.7% too much. Use the hydrogen\'s pressure, not the barometer\'s."); 0.002058 mol H₂ × (1 mol Mg/1 mol H₂) × 24.305 g/mol = 0.0500 g, the mass the class weighed. "That answers the driving question." '
 'We do and you do: the reading\'s own model at 30 °C and 18 °C (U2.overWaterSim: the same 0.0500 g of magnesium and 99.2 kPa; the volume that model shows; plan call 4). The volume grows with the temperature because the vapor takes more of the total and the hydrogen is warmer: the same moles of hydrogen each time. '
 'You do\'s answers: P_H₂ = 99.2 − 2.065 = 97.14 kPa; n = (97.14)(0.0513) ÷ [(8.314)(291.15)] = 0.002059 mol H₂; × 24.305 g/mol = 0.0500 g Mg. Wrong numbers to expect: 99.2 kPa used (0.002102 mol, 0.05110 g, about 2.1% high); 18 used in place of 291.15 K. The Honors box\'s levels are not used here.',
 [dict(show='s17-steps',stage='s17-sim:matched',focus='s17-steps',note='The steps of every task today: read water\'s vapor pressure at its temperature; subtract it from the barometer; n = PV/RT with liters and kelvins; then the mole ratio to the magnesium.'),
  dict(hide='s17-steps',show=['s17-i','s17-i1'],stage='s17-sim:matched',focus='s17-sim',note='I do: the class\'s tube, 52.3 mL at 22 °C, levels matched. From slide 16: P_H₂ = 96.56 kPa. Think aloud: step 3 needs liters and kelvins, 0.0523 L and 295.15 K.'),
  dict(show='s17-i2',stage='s17-sim:matched',note='n = PV/RT = (96.56)(0.0523) ÷ [(8.314)(295.15)] = 0.002058 mol H₂ (the reading\'s we11).'),
  dict(show='s17-i3',note='The mole ratio: 1 mol Mg for each 1 mol H₂. 0.002058 mol × 24.305 g/mol = 0.0500 g Mg, the mass the class weighed (the reading\'s we12). That answers the driving question.'),
  dict(show='s17-i4',note='With the barometer\'s 99.2 kPa instead: 0.002114 mol, 2.7% too much. Use the hydrogen\'s pressure, not the barometer\'s.'),
  dict(hide='s17-i',show=['s17-w','s17-w1'],stage='s17-sim:w30',note='We do (the reading\'s model at 30 °C): the same reaction over water at 30 °C fills 54.6 mL. Students say each step before the press. Ask: what do we read from the table?'),
  dict(show='s17-w2',note='The table gives 4.247 kPa at 30 °C. P_H₂ = 99.2 − 4.247 = 94.95 kPa.'),
  dict(show='s17-w3',note='n = (94.95)(0.0546) ÷ [(8.314)(303.15)]: 54.6 mL is 0.0546 L, and 30 °C is 303.15 K. The class works the answer.'),
  dict(show='s17-w4',note='0.002057 mol H₂, so 0.0500 g Mg again: the same moles of hydrogen; the warmer gas and the larger vapor share fill more space.'),
  dict(hide='s17-w',show=['s17-yd','s17-yq'],stage='s17-sim:y18',note='You do (the reading\'s model at 18 °C): the gas fills 51.3 mL; the table gives 2.065 kPa. Find P_H₂, n and the mass of magnesium. R and the molar mass are on the card.'),
  dict(hide=['s17-sim','s17-cap-m0'],show=['s17-ys','s17-yf'],timer=180,label='you do, 3 min',note='Three minutes of silent work: show each step with its units. Circulate: the vapor pressure from the table first, then liters and kelvins. Listen for 99.2 kPa used as the hydrogen\'s pressure.'),
  dict(hide=['s17-yf','s17-ys'],show=['s17-sim','s17-cap-m0','s17-ya'],stage='s17-sim:y18',label='answer',note='P_H₂ = 99.2 − 2.065 = 97.14 kPa; n = (97.14)(0.0513) ÷ [(8.314)(291.15)] = 0.002059 mol H₂; × 24.305 g/mol = 0.0500 g Mg. With 99.2 kPa: 0.002102 mol, 0.05110 g, about 2.1% high. With 18 in place of 291.15 K: far too much.')]))
# ---------- 18 checkpoint routine
steps = [('Think · 30 s','alone, no talking'),('Talk · 60 s','tell your partner, then listen'),('Write · 90 s','use the sentence frames'),('Self-check',"Did you use moles, kelvins and the hydrogen's own pressure?"),('Compare','read the sample and fix one line')]
sr = '\n'.join(f'        <li id="s18-s{k+1}"><b class="lbl">{a}</b><span>{b}</span></li>' for k, (a, b) in enumerate(steps))
S.append(slide('s18','t-routine','Checkpoint routine','Checkpoint','Objectives 7.6.1 to 7.6.3',f'''    <div class="card prompt"><p>Each checkpoint uses five steps.</p></div>
    {rail('s18')}
    <ol class="steprows">
{sr}
    </ol>''',
 'Routine for slides 19 to 21: think 30 s, talk 60 s, write 90 s, self-check, compare, as 7.1 and 7.4. The self-check adds the assess section\'s line: "Did you use moles, kelvins and the hydrogen\'s own pressure?"',
 [dict(note='Explain that the routine repeats for each question.')]+
 [dict(cls=dict([(f's18-r{j+1}','done') for j in range(k)]+[(f's18-s{j+1}','') for j in range(k)]+[(f's18-r{k+1}','now'),(f's18-s{k+1}','now')]),label=['think','talk','write','self-check','compare'][k],note=n) for k,n in enumerate(['Think: silent, no pencils.','Talk: partner A first, then partner B.','Write: the sentence frames and word bank stay on screen.','Self-check: tick each criterion you met. Did you use moles, kelvins and the hydrogen\'s own pressure?','Compare: read the sample answer and fix one line.'])]))
# ---------- 19 to 21 checkpoints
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
          dict(show=f'{p}-check',cls={f'{p}-r3':'done',f'{p}-r4':'now'},note='Students tick each criterion they met and fix one line. Did they use moles, kelvins and the hydrogen\'s own pressure where the question needs them? ' + notes[2]),
          dict(show=f'{p}-sample',hide=f'{p}-pr',cls={f'{p}-r4':'done',f'{p}-r5':'now'},note='The question steps back for the sample (the 35-word budget). ' + notes[1])]
    return slide(sid,'t-routine',title,'Checkpoint',ref,body,'Routine: think 30 s, talk 60 s, write 90 s, self-check, compare. The question stays on screen until the sample.',fr)
S.append(checkpoint('s19','Checkpoint 1','Objective 7.6.1',
  "A student says gases in one box get in each other's way. So their pressures cannot simply add. Explain the error with particles.",
  'Read the question. Do ideal gas particles pull or push each other?',
  [f'Ideal gas particles do not {GAP} or {GAP} each other.',f'So each gas hits the walls as if it were {GAP}.',f'The wall feels every hit, so the pushes {GAP}.'],
  ['attract','repel','alone','add','cancel'],
  ['no attraction or repulsion?','each gas as if alone?','the pushes add?'],
  'Ideal gas particles do not attract or repel each other. So each gas hits the walls as if it were alone. The wall feels every hit, so the pushes add.',
  ['Read the prompt aloud. Ask: on slide 7, what did box 3\'s bar do?','Compare with the sample. The reading\'s §7.6.1: "Ideal gas particles do not attract or repel each other. So each gas hits the walls just as it would alone. The wall feels every hit, from any gas. So the pushes add." Collisions between particles are elastic: they only trade speed (slide 7).',
   'The criteria in full: ideal gas particles neither attract nor repel; so each gas hits the walls as if it were alone; the wall feels every hit, so the pushes add (Dalton\'s law).'],
  '"the gases block each other" (' + mis(1) + ')'))
S.append(checkpoint('s20','Checkpoint 2','Objective 7.6.2',
  'A hiker says the air on Guadalupe Peak has less oxygen in it. Explain what is right and what is wrong.',
  'Read the question. On the peak, what changes: the share or the total?',
  [f'The air is still {GAP}% oxygen, so its mole fraction is the same.',f'The total pressure is lower: {GAP} kPa.',f'So {eqline("P_O₂ = 0.2095 × 73.14 kPa = " + GAP + " kPa")}, less than at sea level.'],
  ['20.95','73.14','15.32','21.23','78.08'],
  ['the same mole fraction, 0.2095?','a lower total, 73.14 kPa?','a lower P_O₂, 15.32 kPa?'],
  f'The air is still 20.95% oxygen, so its mole fraction is the same. The total pressure is lower: 73.14 kPa. So {eqline("P_O₂ = 0.2095 × 73.14 kPa = 15.32 kPa")}, less than at sea level.',
  ['Read the prompt aloud. Ask: on slide 14, what stayed the same on the peak?','Compare with the sample. The reading: "The make-up of air hardly changes with height. The total pressure does." 0.2095 × 73.14 kPa = 15.32 kPa, 72% of the 21.23 kPa at sea level: each breath holds less oxygen (slide 14). What is right: each breath holds less oxygen. What is wrong: the air still has the same share of oxygen.',
   'The criteria in full: the same mole fraction, 0.2095 (20.95% by volume); a lower total, 73.14 kPa; so a lower partial pressure, 15.32 kPa, and each breath holds less oxygen.'],
  '"the oxygen floats down", "there is less oxygen up there" (' + mis(3) + ')'))
S.append(checkpoint('s21','Checkpoint 3','Objective 7.6.3',
  "A student uses the barometer's 99.2 kPa as the hydrogen's pressure. Explain the error, and give the right pressure at 22 °C.",
  'Read the question. What else is in the tube?',
  [f'The gas in the tube is hydrogen plus {GAP}.',f"By Dalton's law, {eqline('P_H₂ = 99.2 kPa − ' + GAP + ' kPa = ' + GAP + ' kPa')}.",f'Using 99.2 kPa gives {GAP}% too much hydrogen.'],
  ['water vapor','2.645','96.6','2.7','air'],
  ['a mixture with water vapor?','minus 2.645 kPa: 96.6 kPa?','2.7% too much with 99.2 kPa?'],
  f"The gas in the tube is hydrogen plus water vapor. By Dalton's law, {eqline('P_H₂ = 99.2 kPa − 2.645 kPa = 96.6 kPa')}. Using 99.2 kPa gives 2.7% too much hydrogen.",
  ['Read the prompt aloud. Ask: on slide 16, what made up the bar\'s 99.2 kPa?','Compare with the sample. The reading: "Without the correction, the San Antonio class would get 2.7% too much hydrogen." 99.2 − 2.645 = 96.56 kPa, about 96.6 kPa (slide 16); n = 0.002058 mol, not 0.002114 mol (slide 17).',
   'The criteria in full: the gas in the tube is a mixture of hydrogen and water vapor; subtract water\'s vapor pressure at the water\'s temperature, 2.645 kPa at 22 °C, to get 96.6 kPa; using the barometer\'s value gives 2.7% too much hydrogen.'],
  '"the tube holds only hydrogen" (' + mis(4) + ')'))
# ---------- 22 predictions and exit ticket
def pa(p, n, letter, right, reason, lab):
    # the slide-4 stem is said, not shown: each answer card stays inside the 35-word budget with the hands-up line
    return f'''      <div class="card check done" id="{p}" data-label="{lab}" data-mode="none"><p class="tag">Question {n}</p><ol class="opts" data-lay="row"><li class="opt right"><b>{letter}</b><span>{right}</span></li></ol><p class="reason">{reason}</p></div>'''
BANK22 = ['partial pressure','vapor pressure','water vapor','mole fraction','levels matched','2.645 kPa','96.6 kPa','mole ratio']
SAMP = [('Sample: the mixture',"The gas in the tube is a mixture of hydrogen and water vapor. By Dalton's law, the barometer's 99.2 kPa is the sum of their partial pressures."),
        ('Sample: the hydrogen',"The hydrogen's partial pressure is then " + eqline('99.2 − 2.645 = 96.6 kPa') + ', and ' + eqline('n = PV/RT') + ' gives 0.002058 mol. That matches the magnesium because the mole ratio is 1 to 1: ' + eqline('0.002058 mol × 24.305 g/mol = 0.0500 g') + '.')]
# the exit ticket's rail has the plan's three phases (Read, Write, Sample; 7.4's slide 23 had four with a self-check): three short
# words fill 50% to 59% of the screen at the zoom's 2.2x ceiling (the zoom audit asks 60%), so the rail stays out of the zoom cycle
# there, as 6.2's short captions; the driving question, the starters with the bank and the samples remain units (report: deviations)
S.append(slide('s22','t-routine t-exit','Predictions and exit ticket','Exit ticket','Objectives 7.6.1 to 7.6.3',f'''    <div class="stack">
      <div class="phaseA" id="s22-A" data-label="answers">
        <div class="stack">
{pa('s22-p1',1,'A',QO1[0],'Nitrogen is 78.08% of dry air and gives 78.08% of the pressure.','answer 1')}
{pa('s22-p2',2,'C',QO2[2],"The air is still 20.95% oxygen. The total pressure falls, so oxygen's partial pressure falls.",'answer 2')}
{pa('s22-p3',3,'B',QO3[1],'Warmer water has more particles fast enough to escape. 2.065 kPa at 18 °C, 4.247 kPa at 30 °C.','answer 3')}
        </div>
        <p class="handsup">Hands up if you predicted this.</p>
      </div>
      <div class="phaseB" id="s22-B" data-label="exit ticket">
        <div class="card prompt reg dq" id="s22-dq"><p>{DQ}</p></div>
        <ol class="rail" data-zoom="none"><li id="s22-r1">Read</li><li id="s22-r2">Write</li><li id="s22-r3">Sample</li></ol>
        <div class="rt-main">
          <div class="acc">
            <div class="card phase" id="s22-fr" data-label="the starters"><p class="tag">Write: claim, evidence, reasoning</p><ol class="frames">
              <li>The gas in the tube is a mixture of {GAP}.</li>
              <li>By Dalton's law, the barometer's 99.2 kPa is {GAP}.</li>
              <li>The hydrogen's partial pressure is then {GAP}, and n = PV/RT gives {GAP}.</li>
              <li>That matches the magnesium because {GAP}.</li>
            </ol>
            <p class="bank" id="s22-bank"><b>Word bank:</b> ''' + ' '.join(f'<span>{b}</span>' for b in BANK22[:4]) + f'''</p>
            <p class="bank bank2" id="s22-bank2">''' + ' '.join(f'<span>{b}</span>' for b in BANK22[4:]) + f'''</p></div>
''' + '\n'.join(f'            <div class="card reg" id="s22-s{k+1}" data-label={js(t.lower())}><p class="tag">{t}</p><p>{x}</p></div>' for k, (t, x) in enumerate(SAMP)) + '''
          </div>
          <div class="timer"></div>
        </div>
      </div>
    </div>''',
 'Predictions from slide 4 come back first; students check their letters. The slide-4 stems are said, not shown (the 35-word budget). Each reason is the anticipation guide\'s own feedback, cut (ag2, ag3, ag5). '
 'Then the CER exit ticket on the driving question, which stays on screen while students write. The four starters and the word bank are the reading\'s Summarize (SEP 2(C)), its trailing dots written as blanks. '
 'The criteria: claim, the gas in the tube is a mixture of hydrogen and water vapor, and only part of the 52.3 mL\'s pressure is the hydrogen\'s; evidence, 99.2 kPa − 2.645 kPa = 96.6 kPa, n = PV/RT = 0.002058 mol, × 24.305 g/mol = 0.0500 g, the mass weighed; reasoning, Dalton\'s law (each gas pushes as if alone, so the partial pressures add to the barometer\'s total), with the levels matched and water\'s vapor pressure read at the water\'s temperature. Collect the exit tickets.',
 [dict(show=['s22-A','s22-p1'],note='Question 1 again (said): air is mostly nitrogen, oxygen and argon; how do they share its pressure? Answer: A, each gas\'s share matches its share of particles. Nitrogen is 78.08% of dry air and gives 78.08% of the pressure; argon less than 1% (slide 11). Hands up if you predicted it. Compare with the counts from slide 4.'),
  dict(hide='s22-p1',show='s22-p2',note='Question 2 again (said): on top of Guadalupe Peak, what share of the air is oxygen? Answer: C, the same as at the coast. The air is still 20.95% oxygen; the total pressure falls, so oxygen\'s partial pressure falls, to about 72% of its sea-level value (slide 14).'),
  dict(hide='s22-p2',show='s22-p3',note='Question 3 again (said): over cool water and over warm water, where is there more water vapor in the tube? Answer: B, over the warm water. Warmer water has more particles fast enough to escape: 2.065 kPa at 18 °C, 4.247 kPa at 30 °C (slide 15).'),
  dict(hide='s22-A',show=['s22-B','s22-fr'],cls={'s22-r1':'now'},note='Exit ticket on the driving question. Read the four starters aloud: the mixture, Dalton\'s law, the hydrogen\'s pressure and moles, the magnesium. The word bank stays up.'),
  dict(cls={'s22-r1':'done','s22-r2':'now'},timer=180,label='write 3 min',note='Three minutes of writing. Circulate: the vapor pressure subtracted in the evidence; Dalton\'s law in the reasoning.'),
  dict(hide=['s22-dq','s22-fr'],show='s22-s1',cls={'s22-r2':'done','s22-r3':'now'},note='Compare with the sample, one part per press; the question and the starters step back. The mixture: hydrogen and water vapor; by Dalton\'s law the barometer\'s 99.2 kPa is the sum of their partial pressures.'),
  dict(hide='s22-s1',show='s22-s2',note='The hydrogen: 99.2 − 2.645 = 96.6 kPa, and n = PV/RT gives 0.002058 mol; the mole ratio is 1 to 1, so 0.002058 mol × 24.305 g/mol = 0.0500 g, the magnesium weighed. Collect the tickets.')]))
# ---------- 23 rate your learning
T = [(a, b, c) for (a, b), c in zip(ICAN, ['slides 6 to 8, 11','slides 9 to 11, 14','slides 15 to 17'])]
rt = '\n'.join(f'        <li id="s23-t{k+1}"><span><b class="mono lbl">{a}</b> {b}</span><span class="rev small">Review: {c}</span></li>' for k, (a, b, c) in enumerate(T))
S.append(slide('s23','t-routine','Rate your learning','Reflect','All objectives',f'''    <div class="scale lbl"><span>1 finger: not yet</span><span>2 fingers: almost</span><span>3 fingers: I can teach it</span></div>
    <p class="tag">I can</p>
    <ol class="rate">
{rt}
    </ol>''',
 'Fingers 1 to 3 for each target. Students below 3 revisit the review slides named on the right, then the missions.',
 [dict(note='Explain the scale: 1 not yet, 2 almost, 3 I can teach it.')]+
 [dict(cls=dict([(f's23-t{j+1}','') for j in range(k)]+[(f's23-t{k+1}','now')]),label=f'target {k+1}',note=f'Fingers for target 7.6.{k+1}. Note who shows 1 and point to the review slides.') for k in range(3)]))
# ---------- 24 next
S.append(slide('s24','t-summary tnext','Next','Next','Missions 7.6',f'''    <div class="mrow m3">
      <div class="mission card">{use('ic-m1','Icon: a tube of gas standing upside down in a trough of water','',vb='0 0 160 120')}<b>Gas in the tube</b><span>4 tasks</span></div>
      <div class="mission card">{use('ic-m2','Icon: a gas tank holding two kinds of particles','',vb='0 0 160 120')}<b>Mixtures</b><span>4 cases</span></div>
      <div class="mission card">{use('ic-m3','Icon: a mountain above the waves','',vb='0 0 160 120')}<b>Up a mountain and under the Gulf</b><span>3 cases</span></div>
    </div>
    <div class="card nextc"><p class="big">Then the case file: Gas for the reef survey.</p><p class="big">Next unit: Unit 8, Solutions and Solubility.</p></div>''',
 'Missions for Lesson 7.6 (the reading\'s Next): Gas in the tube (4 tasks: the hydrogen\'s partial pressure, its moles, the magnesium that reacted, and an Honors task with the levels not matched), Mixtures (4 cases: Helium and oxygen in one tank; Oxygen over water; What is in the natural gas?; A shielding gas), Up a mountain and under the Gulf (3 cases: Thin air at the telescope; Oxygen on the East bank; Twice the oxygen). '
 'Then the case file, "Gas for the reef survey": it uses the whole unit, the reef survey\'s breathing gas; its File 6 is this lesson\'s. This is the last Unit 7 deck; the next unit is Unit 8, Solutions and Solubility (plan call 15). The missions fill the rest of period 2.',
 [dict(note='Point to the three missions, then the case file: Gas for the reef survey. Next unit: Unit 8, Solutions and Solubility.')]))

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
assert 'GAPX' not in html
assert len(S) == 24, len(S)
open(OUT, 'w', encoding='utf-8').write(html)
# budget.json: each slide's minutes, the sum of its frames' t (B11)
BUD = {k: round(sum(v), 3) for k, v in TIMES.items()}
open(os.path.join(os.path.dirname(__file__), 'budget.json'), 'w', encoding='utf-8').write(json.dumps(BUD) + '\n')
P1, P2 = sum(BUD[f's{i:02d}'] for i in range(1, 13)), sum(BUD[f's{i:02d}'] for i in range(13, 25))
assert abs(P1 - 40.5) < 1e-9 and abs(P2 - 41.75) < 1e-9, (P1, P2)
# every "slide N" mention in the notes and the text (xcheck's regex), for the registry's mentions (B9); the rate slide is xcheck's own
TITLES = {int(k[1:]): v[0] for k, v in BODIES.items()}
MRE = re.compile(r'\b[Ss]lides?\s+(\d+(?:\s*(?:to|and|,)\s*\d+)*)')
def rng(t):
    out = []
    for p in t.replace(' and ', ', ').split(','):
        m = re.fullmatch(r'\s*(\d+)(?: to (\d+))?\s*', p); a = int(m.group(1)); b = int(m.group(2) or a); out += list(range(a, b + 1))
    return out
MENTIONS = {}
for sid, (title, body) in BODIES.items():
    if title == 'Rate your learning': continue
    txt = [re.sub(r'<[^>]+>', ' ', n) for n in NOTES_ALL[sid]] + [H.unescape(re.sub(r'<[^>]+>', ' ', body))]
    for t in txt:
        for m in MRE.finditer(t):
            for k in rng(m.group(1)):
                assert 1 <= k <= 24, (sid, m.group(0))
                MENTIONS[f'{sid}:{k}'] = TITLES[k]
if os.environ.get('MENTIONS76'): open(os.environ['MENTIONS76'], 'w', encoding='utf-8').write(json.dumps(MENTIONS, ensure_ascii=False, indent=1) + '\n')
# the checks' word counts (for the report), to a path outside the repo when asked
if os.environ.get('CHECKS76'): open(os.environ['CHECKS76'], 'w', encoding='utf-8').write(json.dumps(CHECKS, indent=1, ensure_ascii=False) + '\n')
print('slides:', len(S), 'mentions:', len(MENTIONS))
