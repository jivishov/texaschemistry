# Generates slides.html: the 25 slides of Lesson 7.4, Temperature: Charles's and Gay-Lussac's laws (workshop/plan/7-4.md revision 2,
# section 5; brief 01 section B). Run by build.py 7 4. Helpers copied and adapted from parts/lessons/7-1/gen_slides.py (7.1's pattern;
# lessons never import each other).
# Each animation is placed only in the rooms the scratch bench proved for its stage (gen_scratch.py ROOMS): the hook (slide 2); the
# launch with its band (slide 3); a wide concept slide's picture over its band b<C><M> (C caption-row lines, M model-caption lines): the
# heat cylinder over b12 (slides 6, 7), the plot over b11 (slides 8, 9, 10), the soft bag over b11 (slide 16), the tire over b11 (slide
# 17); the bath beside the 691 px side column, which stops above the band b11 (slides 8, 10, 12, 13); slide 14's summary column; slide
# 18's example column (58 : 42). A card, a rule card, a prediction with no picture or a check covers the picture area (pcover; a check
# pchk), one at a time, as 7.1 covered its pictures; beside the bath a card stands in the side column.
import json, os, re, html as H
OUT = os.path.join(os.path.dirname(__file__), 'slides.html')
def js(v): return json.dumps(v, ensure_ascii=False)
# minutes per frame (RULES 9: about 0.25 per reveal, a check and a rule card about a minute each, timers at least their minutes): the
# frame minutes plan section 5 lists, in order; budget.json holds the sums (period 1 43.75, period 2 37.5)
TIMES = {
 's01':[0.5], 's02':[0.25,0.5,0.25,0.5,0.25,0.5], 's03':[0.25,0.5,0.25,0.5,0.25,0.25,0.25,1.0], 's04':[0.5,0.75,0.75], 's05':[0.5,0.75,0.75,0.5],
 's06':[0.25,0.25,0.5,0.25,0.25,1.0,0.5,1.0,0.25], 's07':[0.25,0.25,1.0,0.5,1.0,0.25,0.25], 's08':[0.25,0.25,0.5,0.25,0.25,0.5,0.25,0.5,0.5],
 's09':[0.5,0.25,1.0,0.5,0.25,1.0,0.25,0.25,0.25,0.5], 's10':[0.25,0.5,0.25,0.25,0.25,1.0,0.5,0.25,0.25], 's11':[0.25,0.25,1.0,0.5,0.25,0.25,0.25,0.25,0.5],
 's12':[1.0,0.25,0.25,0.25,0.25,0.25,0.25,1.0,0.5], 's13':[1.0,0.25,0.25,0.25,0.25,0.25,0.5,0.25,0.25,0.75], 's14':[0.25,0.25,0.5,0.5,0.25,0.25,0.5],
 's15':[0.25,1.5,0.25,0.25,0.25], 's16':[0.25,1.0,0.5,1.0,0.5,0.25,0.25,0.25,0.25,0.25], 's17':[1.0,1.0,0.25,0.5,0.25,0.25,0.25,0.25,1.0,0.5,0.25],
 's18':[0.25]*10 + [4.0] + [0.25]*3,
 's19':[0.5,0.1,0.1,0.1,0.1,0.1], 's20':[0.2,0.5,1,1.5,0.025,0.025], 's21':[0.2,0.5,1,1.5,0.025,0.025], 's22':[0.2,0.5,1,1.5,0.025,0.025],
 's23':[0.5,0.25,0.25,0.5,3,0.25,0.25,0.25,0.25], 's24':[0.25,0.25,0.25,0.25], 's25':[0.5]}
NOTES_ALL = {}
def frames(sid, fr):
    assert len(TIMES[sid]) == len(fr), (sid, len(TIMES[sid]), len(fr))
    for f, t in zip(fr, TIMES[sid]): f['t'] = t
    # the runtime's cue names the next frame by its first shown block's data-label: containers (hosts, bands, covers, the side column)
    # go after the block the frame is about
    for f in fr:
        if isinstance(f.get('show'), list):
            f['show'] = sorted(f['show'], key=lambda i: bool(re.search(r'-(sim\d?|row\w?|side|cv\d?|cq|tl|col)$', i)))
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
UNITS = r'kPa/K|kPa|psi|mL|L|K|°C|°F|nm|min|s|PM|AM|billion|times|degrees'
def nb_text(t):
    t = re.sub(rf'([\d{SUPD}]\.?) ({UNITS})(?![\w/²³])', r'\1&nbsp;\2', t)
    t = re.sub(r'(\S) ([÷×−=+]) ([\d(√∛−])', r'\1&nbsp;\2&nbsp;\3', t)
    t = t.replace('No. 138', 'No.&nbsp;138')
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
            out.append(part if skip else gl(sup_text(nb_text(part))))
    return ''.join(out)
# the name Gay-Lussac never breaks at its hyphen (brief 01a fix 1): the whole word that holds it ("Gay-Lussac's") in a neutral no-wrap
# span (span.gl in css.css), the plain hyphen kept, so every text audit reads the same words; on screen text only (not in attributes,
# notes, scripts or the SVG sprite)
def gl(t): return re.sub(r"[^\s<>]*Gay-Lussac[^\s<>]*", lambda m: '<span class="gl">' + m.group(0) + '</span>', t)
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
  <h2>{gl(title)}</h2>
  <div class="body">
{body}
  </div>
  <aside class="notes">{notes}</aside>
  {frames(sid, fr)}
</section>
'''
# as the readability audit counts: tokens with a letter
def words(t): return len([w for w in re.sub(r'<[^>]+>', ' ', t).split() if re.search(r'[A-Za-z]', w)])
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
    CHECKS[p] = dict(right=right, col=col, check_words=nq + no, answer_words=no + na)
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
# own numbers (sims-74 captions(): p.simcap[data-cap][data-k], with the "Simulation only." badge); a zoom unit of its own
def mcaps(host, ks, i):
    return ''.join(f'<p class="simcap lbl" id="{i}-m{k}" data-cap="{host}" data-k="{k}" data-label="model caption" data-zoom="caption"></p>' for k in ks)
def band(bid, cls, caps=(), host=None, ks=(0,), grp=False):
    # a band under a wide slide's picture, as the bench built it (gen_scratch.py band()): the frame's caption row (44 px, or 40 px with
    # c40), then the model caption (34 px). grp: the band zooms as one unit, the frame's line with its model caption (7.1's "model
    # captions" group), where a line alone is too short to fill 60% at the 2.2x cap (slide 9's "The reading's three samples.", slide
    # 10's "Ice water: 94.0 kPa." and "Hot water: 121.4 kPa.")
    cs = ''.join(f'\n      <p class="caprow{(" " + c) if c else ""}" id="{i}" data-label={js(lab)}>{t}</p>' for i, t, lab, c in caps)
    st = f'<div class="stack">{cs}\n    </div>' if caps else '<div class="stack"></div>'
    ms = mcaps(host, ks, bid) if host else ''
    if grp:
        ms = ms.replace(' data-zoom="caption"', '')
        return f'''    <div class="ptrow rows {cls}" id="{bid}" data-label="caption"><div class="capgrp" id="{bid}-g" data-zoom="caption" data-label="the caption band">{st}{ms}</div></div>'''
    return f'''    <div class="ptrow rows {cls}" id="{bid}" data-label="caption">{st}{ms}</div>'''
def caps(p, rows, start=0):
    # rows: (text, label) or (text, label, class)
    return [(f'{p}-p{k+start}', r[0], r[1], r[2] if len(r) > 2 else '') for k, r in enumerate(rows)]
def cover(i, inner, lab, cls='pcover'):
    return f'    <div class="{cls}" id="{i}" data-label="{lab}">{inner}</div>'
def bigcard(i, text, lab, cls='prompt reg', tag=None, extra=''):
    t = f'<p class="tag">{tag}</p>' if tag else ''
    return f'<div class="card {cls}" id="{i}" data-label="{lab}">{t}<p class="big">{text}</p>{extra}</div>'
def rulecard(i, lines, tag='Rule', cls='', ids=None, lab='rule'):
    # ids: per line None (shown with the card) or (id, label) of a line revealed on a later frame
    ps = ''.join(f'<p class="big"{(" id=" + js(ids[k][0]) + " data-label=" + js(ids[k][1])) if ids and ids[k] else ""}>{t}</p>' for k, t in enumerate(lines))
    return f'<div class="card rule reg{(" " + cls) if cls else ""}" id="{i}" data-label="{lab}"><p class="tag">{tag}</p>' + ps + '</div>'
def stepcard(i, tag, lines, lab, cls='', head=None):
    # a Watch or Finish-it card: an optional heading line, then one line per press (each its own block)
    hd = f'<p class="wq" id="{i}-q" data-label={js(head[1])}>{head[0]}</p>' if head else ''
    ls = ''.join(f'<li id="{i}{k+1}" data-label={js(l)}>{t}</li>' for k, (t, l) in enumerate(lines))
    return f'<div class="card steps4 reg{(" " + cls) if cls else ""}" id="{i}" data-label="{lab}"><p class="tag">{tag}</p>{hd}<ol class="wsteps">{ls}</ol></div>'
GAP = '<span class="gap"></span>'
def chips(xs): return '<p class="chips">' + ''.join(f'<span class="chip"><span>{c}</span></span>' for c in xs) + '</p>'
def bank(xs): return '<p class="bank"><b>Word bank:</b> ' + ' '.join(f'<span>{b}</span>' for b in xs) + '</p>'
# the blueprint's misconceptions and their corrections (lesson sheet; the blueprint's words), for the notes
MIS = {1: ('"Heating a gas makes its particles bigger."', '"The particles keep their size. They move faster, hit the walls harder and more often, and push a free piston or balloon outward."'),
       2: ('"A gas at 20 °C has twice the average kinetic energy it had at 10 °C."', '"In kelvins the temperatures are 293.15 K and 283.15 K, only about 3.5% apart."'),
       3: ('"Celsius temperatures can go into a gas-law ratio."', '"Gas cooled from 22 °C to 0 °C would shrink to 0 × V₁/22, no volume at all, though the flask still holds gas."'),
       4: ('"Gay-Lussac\'s 1802 paper reported the law of pressure and temperature."', '"His 1802 paper was on volume, and it credited Charles\'s unpublished work. Amontons had studied pressure about a century earlier."'),
       5: ('"A blue norther alone can trip the warning on a tire filled to its placard."', '"A 35 psi tire filled at 75 °F reads about 30.8 psi at 30 °F, above the 26.25 psi warning point."')}
def mis(n): return f'Misconception {n} (the blueprint): {MIS[n][0]} Its correction: {MIS[n][1]}'
SAFE1C = '"sealed containers are never heated"'
HOTW = 'hot water is handled by the teacher (the reading: "Hot water scalds. In a real lab the teacher handles the hot bath.")'
JAR = 'never heat a sealed jar or can (the reading: "A school lab uses a bulb made for this, joined to a sensor. Never use a sealed jar or can.")'
# the reading's bath model and tire night (BATHS, V0, P0, T0, NV, NP; NIGHT, FILL, PLACARD, PATM): the tables print these, computed here
# as the reading computes DATA (round to 0.1 of V0 × K ÷ K0 + scatter); chem.js checks every printed value against facts.js
BATHS = [('Ice water', 0), ('Room', 22), ('Warm', 50), ('Hot', 80)]
V0, P0, T0, NV, NP, TK = 300.0, 101.3, 22, [0.8, 0, -0.6, 0.5], [0.3, 0, -0.2, 0.2], 273.15
def r1(v): return f'{round(v * 10) / 10:.1f}'
DV = [r1(V0 * (t + TK) / (T0 + TK) + NV[i]) for i, (n, t) in enumerate(BATHS)]
DP = [r1(P0 * (t + TK) / (T0 + TK) + NP[i]) for i, (n, t) in enumerate(BATHS)]
DPT = [f'{float(DP[i]) / (t + TK):.4f}' for i, (n, t) in enumerate(BATHS)]
ROWS = [1, 0, 2, 3]   # the tables' row order: the room bath first (the model's start), then ice, warm, hot, one press each
def K(t): return f'{t + TK:.2f}'
# the word, legend and mission icons (lesson sprite, new; the four clicker keys and the legend's swatches as 7.1's). Colors as the legend
# and plan section 3: the temperature --temp, the pressure --an, the particle quantities --e, volumes and neutral drawings --ink and
# --card2, the water --water, the species discs in the reading's colors with their --ink outline (ethanol's inner ring too)
DISC = lambda x, y, r, k: (f'<circle cx="{x}" cy="{y}" r="{r}" class="f-{k} k-ink" stroke-width="3"/>' +
                           (f'<circle cx="{x}" cy="{y}" r="{r*0.55:.1f}" fill="none" class="k-ink" stroke-width="2.5"/>' if k == 'etoh' else ''))
SPRITE = '''<svg class="sprite" aria-hidden="true" style="position:absolute;width:0;height:0;overflow:hidden"><defs>
<symbol id="ic-next" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M48 30v40l32-20Z" class="f-acc"/></symbol>
<symbol id="ic-back" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M72 30v40L40 50Z" class="f-acc"/></symbol>
<symbol id="ic-blank" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><rect x="34" y="30" width="52" height="34" rx="4" class="f-ink"/><path d="M52 74h16" class="k-ink" stroke-width="5" stroke-linecap="round"/></symbol>
<symbol id="ic-start" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M30 34v-8h10M90 34v-8H80M30 66v8h10M90 66v8H80" fill="none" class="k-acc" stroke-width="5" stroke-linecap="round"/><path d="M52 38v24l20-12Z" class="f-acc"/></symbol>
<symbol id="ic-az" viewBox="0 0 160 120"><rect x="62" y="8" width="24" height="82" rx="12" class="f-card2 k-ink" stroke-width="3"/><circle cx="74" cy="98" r="15" class="f-temp k-ink" stroke-width="3"/><rect x="69" y="80" width="10" height="12" class="f-temp"/><path d="M20 112h120" class="k-ink" stroke-width="5" stroke-linecap="round"/><path d="M98 24h26M98 44h18M98 64h18M98 84h26" class="k-ink" stroke-width="4" stroke-linecap="round"/><path d="M132 96v-60M124 46l8-10 8 10" fill="none" class="k-temp" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="ic-ks" viewBox="0 0 160 120"><path d="M40 10v100" class="k-ink" stroke-width="5"/><path d="M40 106h82" class="k-temp" stroke-width="6" stroke-linecap="round"/><path d="M40 86h20M40 66h28M40 46h20M40 26h28" class="k-ink" stroke-width="4" stroke-linecap="round"/><path d="M86 66h40M86 26h40" class="k-muted" stroke-width="4" stroke-dasharray="6 5"/><path d="M118 98l8 8-8 8" fill="none" class="k-temp" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="ic-ch" viewBox="0 0 160 120"><path d="M46 60v36a14 14 0 0 0 14 14h24a14 14 0 0 0 14-14V60L86 44V30H58v14Z" class="f-card2 k-ink" stroke-width="3" stroke-linejoin="round"/><ellipse cx="72" cy="18" rx="20" ry="14" class="f-card2 k-ink" stroke-width="3"/><rect x="118" y="14" width="18" height="64" rx="9" class="f-card2 k-ink" stroke-width="3"/><circle cx="127" cy="90" r="13" class="f-temp k-ink" stroke-width="3"/><rect x="123" y="40" width="8" height="44" class="f-temp"/></symbol>
<symbol id="ic-gl" viewBox="0 0 160 120"><rect x="12" y="26" width="86" height="80" rx="6" class="f-card2 k-ink" stroke-width="7"/><circle cx="55" cy="66" r="24" class="f-card k-an" stroke-width="4"/><path d="M55 66l14-14" class="k-an" stroke-width="5" stroke-linecap="round"/><rect x="118" y="14" width="18" height="64" rx="9" class="f-card2 k-ink" stroke-width="3"/><circle cx="127" cy="90" r="13" class="f-temp k-ink" stroke-width="3"/><rect x="123" y="40" width="8" height="44" class="f-temp"/></symbol>
<symbol id="ic-comb" viewBox="0 0 160 120"><rect x="6" y="34" width="44" height="52" rx="10" class="f-card2 k-an" stroke-width="4"/><rect x="58" y="34" width="44" height="52" rx="10" class="f-card2 k-ink" stroke-width="4"/><rect x="110" y="34" width="44" height="52" rx="10" class="f-card2 k-temp" stroke-width="4"/><text x="28" y="72" text-anchor="middle" font-size="32" font-weight="700" class="f-an">P</text><text x="80" y="72" text-anchor="middle" font-size="32" font-weight="700" class="f-ink">V</text><text x="132" y="72" text-anchor="middle" font-size="32" font-weight="700" class="f-temp">T</text></symbol>
<symbol id="ic-ex" viewBox="0 0 160 120"><path d="M16 8v100h136" fill="none" class="k-ink" stroke-width="4"/><path d="M30 92L72 64" class="k-ink" stroke-width="4" stroke-dasharray="7 6"/><path d="M72 64L144 16" class="k-ink" stroke-width="4"/><circle cx="84" cy="56" r="7" class="f-an"/><circle cx="108" cy="40" r="7" class="f-an"/><circle cx="132" cy="24" r="7" class="f-an"/></symbol>
<symbol id="ic-m1" viewBox="0 0 160 120"><rect x="6" y="54" width="32" height="48" rx="6" class="f-wat k-ink" stroke-width="3"/><rect x="44" y="54" width="32" height="48" rx="6" class="f-wat k-ink" stroke-width="3"/><rect x="82" y="54" width="32" height="48" rx="6" class="f-wat k-ink" stroke-width="3"/><rect x="120" y="54" width="32" height="48" rx="6" class="f-wat k-ink" stroke-width="3"/><path d="M14 40h16M52 34h16M90 28h16M128 22h16" class="k-temp" stroke-width="6" stroke-linecap="round"/></symbol>
<symbol id="ic-m2" viewBox="0 0 160 120"><ellipse cx="46" cy="50" rx="30" ry="36" class="f-card2 k-ink" stroke-width="3"/><path d="M46 86l-6 12h12Z" class="f-ink"/><rect x="92" y="30" width="56" height="74" rx="6" class="f-card2 k-ink" stroke-width="7"/><circle cx="120" cy="60" r="14" class="f-card k-an" stroke-width="4"/><path d="M120 60l8-8" class="k-an" stroke-width="4" stroke-linecap="round"/></symbol>
<symbol id="ic-m3" viewBox="0 0 160 120"><circle cx="62" cy="66" r="44" class="k-ink" stroke-width="4" fill="#2b2f33"/><circle cx="62" cy="66" r="22" class="k-ink" stroke-width="3" fill="#8a939b"/><path d="M138 10a24 24 0 1 0 12 40a20 20 0 1 1-12-40Z" class="f-card2 k-ink" stroke-width="3"/></symbol>
</defs></svg>'''
S = []
DQ1, DQ2 = 'Why do tire-pressure warnings come on the morning after a blue norther?', 'And what does the light tell the driver?'
DQ = f'{DQ1} {DQ2}'
DQREAD = '"Why do tire-pressure warnings come on the morning after a blue norther, and what does the light tell the driver?"'
DQSCENE = '"A blue norther can drop the temperature 40 °F in minutes, and the next morning many dashboards show a tire warning, though nobody let air out."'
# ---------- 1 cover
S.append(slide('s01','t-cover',"Temperature: Charles's and Gay-Lussac's laws",'Lesson 7.4','Reading §7.4',f'''    <div class="card dq reg"><p class="tag">Driving question</p><p>{DQ}</p></div>
    <div class="r800">
      <div class="key">{use('ic-next','Next button')}<b>Next</b><span>next step</span></div>
      <div class="key">{use('ic-back','Back button')}<b>Back</b><span>one step back</span></div>
      <div class="key">{use('ic-blank','Blank button')}<b>Blank</b><span>zoom part by part<br>twice fast: blank</span></div>
      <div class="key">{use('ic-start','Start button')}<b>Start</b><span>full screen</span></div>
    </div>''',
 '<b>Driving question.</b> The reading\'s and the blueprint\'s question, ' + DQREAD + ' (20 words), is split on screen into two sentences of 14 words or fewer with its words kept (plan call 3). The blueprint\'s scene: ' + DQSCENE + ' Slide 3 shows the scene as a drawing; slide 17 answers it with the tire; the exit ticket (slide 23) argues it. '
 '<b>Periods.</b> One and a half periods. Period 1 is slides 1 to 14 (about 44 minutes): the hook and the launch, heating a gas two ways, the four baths and the extrapolation, absolute zero and the Kelvin scale, the rigid bulb, the history, Charles\'s and Gay-Lussac\'s laws, and the one-picture summary. '
 'Period 2 starts at slide 15 (about 37.5 minutes): the warm-up, the combined gas law, the tire in the norther, I do, we do, you do, the checkpoints, the predictions and the exit ticket; the missions fill the rest of the period. '
 '<b>Order.</b> Lesson 7.2 built pressure from collisions; 7.3 held the temperature and changed the volume (Boyle\'s law); 7.4 holds the amount of gas and changes the temperature; 7.5 brings all four quantities together; 7.6 mixes gases. '
 '<b>Left out on purpose.</b> The amount of gas is never a variable here, and the gas constant and the ideal gas law wait for 7.5. Heat as a transfer of energy waits for Unit 10: today a temperature only measures the particles\' average kinetic energy. '
 '<b>Safety for the whole deck</b> (the blueprint\'s 1(C)): ' + SAFE1C + '; ' + HOTW + '. The baths, the bulb and the tire are models labeled "Simulation only."; no lab procedure is taught on a slide. '
 '<b>Models.</b> The heat cylinder is a model: flat, slowed about 130 billion times, the molecules drawn 2.5 times their real size and so closer than in air; its caption prints both numbers and ends "Colors are a code." The baths, the plots and the tire are labeled "Simulation only." (the bath readings scatter a little, as the reading\'s model does; the tire\'s night is illustrative, not recorded). The bottle, the norther and the soft bag are drawings. '
 '<b>Sources</b> (the reading\'s list): OpenStax Chemistry 2e, 9.2; Gay-Lussac\'s 1802 paper and Thomson\'s 1848 paper (Le Moyne College classic chemistry texts); Dalton\'s essays (Manchester Memoirs vol. 5, part 2, 1802); the National Weather Service, Amarillo (blue northers; 12 December 1919); 49 CFR 571.138, FMVSS No. 138; the General Motors bulletin 09-03-16-002B posted by NHTSA; the U.S. Tire Manufacturers Association; the U.S. Standard Atmosphere, 1976; the NOAA State Climate Extremes Committee (Texas\'s record low). '
 '<b>Clicker.</b> Logitech R800: Next = PageDown, Back = PageUp (while zoomed: exit the zoom), Start/stop = F5 then Escape, Blank = period. Blank zooms one part of the slide per press, animation first; '
 'the press after the last part exits; two fast presses on an unzoomed slide blank the screen. Mouse: click an option to mark it right or wrong; click the slide number or the section label for the slide list. '
 'Laptop: N notes, O overview, T theme, Ctrl+P run-sheet.',
 [dict(note='One and a half periods. Read the driving question aloud; students copy it. Show the four clicker buttons once, so a zoom or a blank screen is on purpose.')]))
# ---------- 2 hook: a balloon on a bottle (the kitchen version of the four baths; no particles, no numbers)
HL = [("A balloon is stretched over an empty bottle's mouth.", 'the bottle'), ('Stand the bottle in hot tap water. What will the balloon do?', 'predict'),
      ('The balloon stands up.', 'hot water'), ('Now move it to ice water. What will the balloon do?', 'predict'), ('It shrinks and is pulled into the neck.', 'ice water')]
S.append(slide('s02','t-hook','A balloon on a bottle','Hook','Reading §7.4.2 (a kitchen test)',f'''    {sim('s02-sim','bottle','A drawing: an empty bottle with a balloon stretched over its mouth, the balloon limp; then the bottle stands in a bowl of hot tap water and the balloon stands up; then it stands in ice water and the balloon shrinks and is pulled into the neck.')}
    <div class="stack card band">
''' + '\n'.join(f'      <p class="line" id="s02-l{k}" data-label={js(l)}>{t}</p>' for k, (t, l) in enumerate(HL)) + '''
      <div class="anl" id="s02-an" data-label="a kitchen puzzle"><p class="tag">A kitchen puzzle</p><p class="anlt">No air got in or out. Why does the same air fill more room when warm?</p></div>
    </div>''',
 'No particles and no numbers yet: the kitchen version of the reading\'s flask in four baths (§7.4.2). A balloon stretched over an empty bottle stands up in hot tap water and is pulled into the neck in ice water. '
 'Safety: hot tap water, never boiling, and the teacher handles it; the bottle is open to the balloon, never a sealed container heated (' + SAFE1C + '). The deck shows a drawing; if you show it live, you handle the hot water. '
 'The predictions are easy on purpose: an entry for every student. Collect words or sketches; do not judge. Slide 6 answers the puzzle with particles. '
 'Listen for "hot air rises", "the air gets bigger", "the cold sucks it in" (' + mis(1) + ')',
 [dict(show='s02-l0',stage='s02-sim:still',focus='s02-sim',note='A balloon is stretched over an empty bottle\'s mouth. The bottle holds only air. Ask: what is inside the bottle?'),
  dict(hide='s02-l0',show='s02-l1',note='Prediction: stand the bottle in hot tap water. What will the balloon do? Hands up for "grows", "shrinks", "nothing". Count; do not judge. Hot tap water only, never boiling; the teacher handles it.'),
  dict(hide='s02-l1',show='s02-l2',stage='s02-sim:hot',note='The balloon stands up. The prediction\'s answer. Ask: did any air get in? No: the balloon sealed the bottle.'),
  dict(hide='s02-l2',show='s02-l3',note='Prediction: now move it to ice water. What will the balloon do? Hands up. Listen for "the cold sucks it in".'),
  dict(hide='s02-l3',show='s02-l4',stage='s02-sim:ice',note='It shrinks and is pulled into the neck. The prediction\'s answer.'),
  dict(hide='s02-l4',show='s02-an',note='A kitchen puzzle: no air got in or out. Why does the same air fill more room when warm? Leave it open; slide 6 answers it with particles. Listen for "hot air rises" and "the air gets bigger" (misconception 1).')]))
# ---------- 3 launch: a night in a blue norther
LL = [('4 PM: a warm Texas afternoon. The car is parked, and the warning is off.', 'the afternoon'),
      ('A blue norther is a fast cold front. In Amarillo in 1919, the temperature fell 44 °F in one hour.', 'a blue norther'),
      ('The norther arrives. By midnight it is 35 °F.', 'the norther arrives'), ('Nobody touches the car all night. What might change inside its tires?', 'predict'),
      ('6 AM: 30 °F. The tire-pressure warning is on.', 'dawn'), ('Nobody let air out of the tires.', 'nobody let air out')]
S.append(slide('s03','t-launch','A night in a blue norther','Launch','Reading §7.4 opener',f'''    {sim('s03-sim','norther','A drawing of one night: a parked car under a warm afternoon sky at 4 PM, its dashboard lamp off; then a dark band of cloud, the blue norther, sweeps across and the chip reads Midnight, 35 °F; then at 6 AM, 30 °F, frost on the tire and the dashboard\'s tire-pressure lamp lit.')}
    <div class="card band fband" id="s03-band"><div class="stack">
''' + '\n'.join(f'      <p class="line" id="s03-l{k}" data-label={js(l)}>{t}</p>' for k, (t, l) in enumerate(LL)) + f'''
    </div>
    {mcaps('s03-sim', [0], 's03-band')}</div>
    <div class="card dq reg" id="s03-dq" data-label="driving question"><p>{DQ1}</p><p>{DQ2}</p></div>
    <div class="qrow" id="s03-st" data-label="write 60 s"><div><ol class="frames"><li>I think the warning comes on because {GAP}.</li></ol>{bank(["cold","air inside","pressure","slower"])}</div><div class="timer"></div></div>''',
 'The reading\'s opener: "A blue norther is a fast cold front. It sweeps south across Texas in autumn and winter. The weather service in Amarillo describes drops of 40 °F or more in a few minutes. At Amarillo, on one day in 1919, the temperature fell 44 °F in an hour. The morning after a norther, many drivers see a tire-pressure warning. Nobody let air out." '
 'Its fuller form: at Amarillo on 12 December 1919, the temperature fell 44 °F in the hour after noon (the National Weather Service, Amarillo). Say the Spanish: norte (frente frío repentino). '
 'The night is the reading\'s illustrative one (75 °F at 4 PM to 30 °F at 6 AM), a drawing, not a recorded night. The starter and the bank hint without answering; do not resolve the question here. '
 'Collect the ideas: slide 17 revisits them, where this car\'s tire turns out to have been low already. Listen for "the cold lets the air out" and "the cold always turns the light on" (' + mis(5) + ')',
 [dict(show='s03-l0',stage='s03-sim:pm',focus='s03-sim',note='4 PM: a warm Texas afternoon, 75 °F. The car is parked, and the tire-pressure warning on the dashboard is off. The caption says it: a drawing of one night.'),
  dict(hide='s03-l0',show='s03-l1',note='A blue norther is a fast cold front. The weather service in Amarillo describes drops of 40 °F or more in a few minutes; at Amarillo on 12 December 1919 the temperature fell 44 °F in the hour after noon. In Spanish: norte, frente frío repentino.'),
  dict(hide='s03-l1',show='s03-l2',stage='s03-sim:front',note='The norther arrives. By midnight it is 35 °F.'),
  dict(hide='s03-l2',show='s03-l3',note='Prediction: nobody touches the car all night. What might change inside its tires? Students write one idea. Collect three; do not judge.'),
  dict(hide='s03-l3',show='s03-l4',stage='s03-sim:am',note='6 AM: 30 °F. Frost on the tire, and the tire-pressure warning is on.'),
  dict(hide='s03-l4',show='s03-l5',note='Nobody let air out of the tires. Ask: so what changed?'),
  dict(hide=['s03-sim','s03-band'],show='s03-dq',note='Read the driving question. Students copy it at the top of the notebook page.'),
  dict(show='s03-st',timer=60,note='Sixty seconds with the starter and the word bank. Collect two answers; do not correct. Listen for "the cold lets the air out" and "the cold always turns the light on" (misconception 5). Slide 17 answers it; the exit ticket (slide 23) argues it.')]))
# ---------- 4 predict now (the reading's anticipation guide ag1, ag2, ag5 as A, B or C; plan call 13)
def pq(p, n, q, opts, lab, col):
    o = ''.join(f'<li class="opt"><b>{l}</b><span>{t}</span></li>' for l, t in zip('ABC', opts))
    qs = ''.join(f'<p class="q">{x}</p>' for x in q)
    return f'      <div class="card check" id="{p}" data-label="{lab}" data-mode="pick"><p class="tag">Question {n}</p>{qs}<ol class="opts{" col1" if col else ""}" data-lay="{"col" if col else "row"}">{o}</ol></div>'
Q1 = ['Heat a gas. What happens to its particles?']
Q2 = ['Compare the same gas at 20 °C and at 10 °C.', 'How much more average kinetic energy do its particles have at 20 °C?']
Q3 = ['A full tire cools from 75 °F to 30 °F. Does the warning come on?']
QO1 = ['They get bigger.', 'They get heavier.', 'They move faster.']
QO2 = ['About 3.5% more', 'Twice as much', 'The same']
QO3 = ['Yes, the cold turns it on.', 'No, it stays above the warning point.', 'Only if the tire is new.']
PN = [('C', QO1[2]), ('A', QO2[0]), ('B', QO3[1])]
S.append(slide('s04','t-routine pn','Predict now','Predict','Reading §7.4 Before you read',f'''    <div class="scale lbl"><span>A = 1 finger</span><span>B = 2 fingers</span><span>C = 3 fingers</span></div>
    <div class="pnq">
      <div class="stack top">
{pq('s04-q1',1,Q1,QO1,'question 1',False)}
{pq('s04-q2',2,Q2,QO2,'question 2',False)}
{pq('s04-q3',3,Q3,QO3,'question 3',True)}
      </div>
    </div>''',
 'No answers on this slide. Students keep their letters; slide 23 returns all three answers. The questions are the reading\'s anticipation guide statements ag1, ag2 and ag5 as A, B or C, one per objective; the options are the deck\'s own (the guide has statements only). '
 'ag3 ("Followed back on a graph, the volume of a gas at constant pressure reaches zero near −273 °C.") is slide 8\'s prediction; ag4 ("Gay-Lussac\'s 1802 paper reported the law of pressure and temperature.") is slide 11\'s history (plan call 13).',
 [dict(show='s04-q1',note='Hands up: one finger A, two B, three C. Count and write the counts on the board. Do not react. A mouse click on an option only highlights it; there is no grading on this slide. Listen for "they get bigger" (misconception 1).'),
  dict(hide='s04-q1',show='s04-q2',note='Count hands. Listen for "twice as much" (misconception 2).'),
  dict(hide='s04-q2',show='s04-q3',note='Count hands. Listen for "the cold turns it on" (misconception 5). Keep the three counts for slide 23.')]))
# ---------- 5 targets and words
W = [('ic-az','absolute zero','cero absoluto','The lowest possible temperature. Nothing can be colder.'),
     ('ic-ks','Kelvin scale','escala Kelvin','A temperature scale that starts at absolute zero. Its steps match Celsius degrees.'),
     ('ic-ch',"Charles's law",'ley de Charles',"The law for a gas's volume and temperature, at one pressure."),
     ('ic-gl',"Gay-Lussac's law",'ley de Gay-Lussac',"The law for a gas's pressure and temperature, in one volume."),
     ('ic-comb','combined gas law','ley combinada de los gases','One law for a gas whose pressure, volume and temperature all change.'),
     ('ic-ex','extrapolation','extrapolación',"Following a graph's line past the measured data, to estimate a value.")]
WIC = {'ic-az':'a thermometer with an empty column above a floor line','ic-ks':'a scale of steps that starts at a bottom line','ic-ch':'a flask with a balloon, beside a thermometer',
       'ic-gl':'a rigid box with a pressure dial, beside a thermometer','ic-comb':'three boxes: P, V and T','ic-ex':'three data points on a line, the line dashed past them toward the axis'}
wcs = [f'        <div class="wcard" id="s05-w{k+1}">{use(i,"Icon: "+WIC[i],vb="0 0 160 120")}<p class="t">{t}</p><p class="es">{es}</p><p class="m">{m}</p></div>' for k,(i,t,es,m) in enumerate(W)]
ICAN = [('7.4.1','explain with particle hits why warmed gas expands or pushes harder.'),('7.4.2','find absolute zero from data, use kelvins, and tell who found what.'),
        ('7.4.3','use the gas laws to explain a tire warning after a norther.')]
# the legend, four entries word for word as 7.1's (B5), with 7.1's swatches: the pressure arc on its wall line, the temperature and the
# particle pills, the three species discs
SW = '<svg class="sw" viewBox="0 0 {w} 46" aria-hidden="true">{b}</svg>'
LEG = (f'<span>{SW.format(w=40, b="<path d=\"M12 4v38\" class=\"k-ink\" stroke-width=\"4\"/><path d=\"M22.3 7A59.3 59.3 0 0 1 22.3 39\" fill=\"none\" class=\"k-an\" stroke-width=\"6\" stroke-linecap=\"round\"/>")}pressure (P)</span>'
       '<span><i class="i-t">T</i>temperature (T)</span><span><i class="i-n">#</i>particles (number, speed, energy)</span>'
       f'<span>{SW.format(w=132, b=DISC(21, 23, 17, "n2") + DISC(66, 23, 13, "he") + DISC(111, 23, 17, "etoh"))}gas particle (color = which gas)</span>')
S.append(slide('s05','t-words','Targets and words','Targets','Reading §7.4 Vocabulary',f'''    <div class="stack">
      <div class="card" id="s05-ican" data-label="targets"><p class="tag">I can</p><ul class="ican">
''' + '\n'.join(f'        <li><b>{a}</b><span>{b}</span></li>' for a, b in ICAN) + f'''</ul></div>
      <div class="words w3" id="s05-wa" data-label="words 1 to 3">
{chr(10).join(wcs[:3])}
      </div>
      <div class="words w3" id="s05-wb" data-label="words 4 to 6">
{chr(10).join(wcs[3:])}
      </div>
    </div>
    <div class="legend" id="s05-leg" data-label="color code">{LEG}</div>''',
 'The Unit 7 color code, set by Lesson 7.1 (plan section 3), the four legend entries word for word: pressure (P) is blue (the wall-hit marks, an arc just outside the wall line); temperature (T) is a burnt orange of its own (every °C, K and °F that is the subject); particles (number, speed, energy) violet (lilac in the dark theme); gas particles in the reading\'s species colors, each disc with a dark outline. Volume is ink with its unit and an outlined vessel (no legend entry). '
 'The six words are the glossary\'s (part 4), each meaning cut to 14 words or fewer, the laws by their conditions only (plan call 11); the glossary\'s full meanings are said on each law\'s slide. '
 'Said, not shown: directly proportional (directamente proporcional), absolute pressure (presión absoluta), gauge pressure (presión manométrica), Boyle\'s law (ley de Boyle), average kinetic energy (energía cinética promedio), temperature (temperatura), blue norther (norte, frente frío repentino). Gay-Lussac\'s law is also called Amontons\'s law (slide 11).',
 [dict(show='s05-ican',note='Read the three targets. Students copy 7.4.1 to 7.4.3. They rate themselves on slide 24.'),
  dict(hide='s05-ican',show='s05-wa',note='Choral reading: English term, then the Spanish cognate. Absolute zero, cero absoluto: the lowest possible temperature. Kelvin scale, escala Kelvin: it starts at absolute zero, and its steps match Celsius degrees. Charles\'s law, ley de Charles: volume and temperature, at one pressure.'),
  dict(hide='s05-wa',show='s05-wb',note='Gay-Lussac\'s law, ley de Gay-Lussac: pressure and temperature, in one volume. Combined gas law, ley combinada de los gases: pressure, volume and temperature all change. Extrapolation, extrapolación: following a graph\'s line past the data.'),
  dict(show='s05-leg',note='Color code: pressure blue, temperature burnt orange, particles violet, and each gas its own color with a dark outline. Colors are a code: every model says so.')]))
# ---------- 6 heated under a free piston (wide; the cylinder over b12; the check alone; the answer; the rule card covers it; f400 again)
S.append(slide('s06','t-concept wide','Heated under a free piston','Heating a gas','Reading §7.4.1',f'''    {sim('s06-sim','heat','A model cylinder, 12 nanometers long at full volume: ten nitrogen molecules under a free piston, the walls at 200 kelvins, a short blue arc marking each hit on a wall or on the piston\'s face and an arrow for the push of the air outside; then the walls warm to 300 and 400 kelvins, the molecules move faster, and the piston moves out to 75% and then 100% of full.')}
{band('s06-row','b12',caps('s06',[('A model: 10 nitrogen molecules under a free piston, at 200 K.','the model'),('Each mark is one hit. The air outside pushes in on the piston.','the hits'),
  ('Warm the walls to 300 K. What will the particles do? And the piston?','predict'),('The particles speed up. The piston moves out to 75% of full.','300 K'),
  ('400 K: the piston is all the way out, at 100%.','400 K'),('Same size, just faster: harder hits push the piston out.','the answer picture')]),'s06-sim')}
{cover('s06-cq',check('s06','The gas under a free piston is warmed. Why does the piston move out?',['The particles get bigger.','Faster particles hit it harder and more often.','Warm gas is lighter, so it rises.'],True,'B. It moves out until the pressure is back where it started.','B',
  ['Particles keep their size. They move faster.','Right. It moves out until the pressure is back where it started.','Harder, more frequent hits push it out, whichever way the piston faces.']),'check','pcover pchk')}
{cover('s06-cv',rulecard('s06-rule',['Warm a gas, and its particles move faster.','They hit harder and more often, so a free piston moves out.',"Spread out, the gas's hits on each area come less often."]),'rule')}''',
 'The reading\'s §7.4.1: "The kinetic molecular theory says this. A gas\'s kelvin temperature is proportional to the particles\' average kinetic energy. Warm a gas, and its particles move faster. Each one hits a wall harder. It also reaches the walls more often. Both push harder on the walls. The particles do not grow. Only their speeds change." '
 '"A free piston or a thin balloon moves outward. The gas spreads out. Its hits on each area come less often. The wall stops when the pressure is back where it started. So at a constant pressure, a warmer gas fills more space." As Lesson 7.1 taught it: the average kinetic energy is proportional to the kelvin temperature. '
 'The cylinder is the deck\'s model (plan section 4): ten nitrogen molecules, drawn 2.5 times their real size, slowed about 130 billion times; the walls hold the temperature; the piston rests where the air outside balances the gas, at 6, 9 and 12 nm for 200, 300 and 400 K. It prints no pressure (plan call 7). The reading\'s own heat box (40 molecules, the pressure held by feedback) is the Try it. '
 'Ask the bank\'s u74-r1 aloud: a gas under a free piston is warmed from 300 K to 400 K; why does the piston move out? (faster particles hit harder and more often, and it moves out until the pressure is back where it began; not "the particles grow" and not "heat is a gas"). '
 'The check is u74-s1; the bank\'s full feedback for C: "The piston moves out because of harder and more frequent hits, in any direction the piston faces." ' + mis(1),
 [dict(show=['s06-sim','s06-row','s06-p0'],stage='s06-sim:f200/still',focus='s06-sim',note='A model: ten nitrogen molecules under a free piston, the walls at 200 K. The caption says how much it is slowed and how much larger the molecules are drawn. Colors are a code: blue marks are hits, orange is temperature.'),
  dict(show='s06-p1',stage='s06-sim:f200',note='The model moves. Each short blue mark is one hit on a wall or on the piston\'s face. The arrow is the air outside, pushing in on the piston. The piston rests where the pushes balance.'),
  dict(show='s06-p2',note='Prediction: warm the walls to 300 K. What will the particles do? And the piston? Students write both. Collect three answers. Listen for "the particles get bigger" and "hot air rises" (misconception 1).'),
  dict(show='s06-p3',stage='s06-sim:f300',note='The walls warm to 300 K. The particles speed up, and the piston moves out to 75% of full. The prediction\'s answer. Ask: did the particles grow? No: same size, faster.'),
  dict(show='s06-p4',stage='s06-sim:f400',note='400 K: the piston is all the way out, at 100% of full. 200 K to 400 K doubled the temperature in kelvins; the volume went from 50% to 100%.'),
  dict(hide=['s06-sim','s06-row'],show=['s06-cq','s06-check'],note='Hands up for A, B or C. The check stands alone, its subject in its stem. Listen for "they get bigger" and "warm gas rises".'),
  ansframe('s06','B',ans_note('B','faster particles hit it harder and more often. It moves out until the hits on each area are back to the starting pressure.',[('A','the particles get bigger','particles keep their size; they move faster.'),('C','warm gas is lighter, so it rises','the piston moves out because of harder and more frequent hits, in any direction the piston faces.')])),
  dict(hide='s06-cq',show=['s06-cv','s06-rule'],note='Students copy the rule card: warm a gas, and its particles move faster. They hit harder and more often, so a free piston moves out. Spread out, the gas\'s hits on each area come less often, so the piston stops when the pressure is back where it started.'),
  dict(hide='s06-cv',show=['s06-sim','s06-row','s06-p5'],focus='s06-sim',note='The answer\'s picture, live at 400 K: the same molecules, the same size, just faster. Their harder, more frequent hits pushed the piston out. The thread: warmer particles hit harder and more often.')]))
# ---------- 7 heated in a rigid box (wide; the cylinder over b12; the check alone as the prediction; the rule card; r400; the cooling card)
S.append(slide('s07','t-concept wide','Heated in a rigid box','Heating a gas','Reading §7.4.1',f'''    {sim('s07-sim','heat','The same model cylinder with its piston pinned at 75% of full, so the box cannot change size: ten nitrogen molecules, the walls at 300 kelvins, a short blue arc marking each hit; then the walls warm to 400 kelvins and the molecules move faster in the same space.')}
{band('s07-row','b12',caps('s07',[('The same gas at 300 K. The piston is pinned: the box is rigid, fixed in size.','the model','c40'),('The walls hold it at 300 K.','300 K'),
  ('Faster particles, the same space: harder hits, more often.','the answer picture')]),'s07-sim')}
{cover('s07-cq',check('s07','A rigid bulb warms from 300 K to 400 K. What does its pressure do?',['It stays the same: fixed volume.','It falls: the particles spread out.','It rises about a third: harder hits, more often.'],True,'C. 400 K ÷ 300 K = 1.33: about a third more.','C',
  ['The volume is fixed, so the faster particles cannot spread out. The pressure rises.','In a rigid bulb the particles have the same space. They move faster and push harder.','Right. 400 K ÷ 300 K = 1.33: about a third more.']),'check','pcover pchk')}
{cover('s07-cv',rulecard('s07-rule',['A rigid container cannot move.','So the harder, more frequent hits raise the pressure instead.']),'rule')}
{cover('s07-cv2',card('s07-c1','Cooling',"Cooling does the opposite: slower particles, less push. A car's tire is close to rigid.",'cooling'),'card')}''',
 'The reading\'s §7.4.1: "What happens next depends on the container. A rigid container cannot move. So the harder, more frequent hits raise the pressure instead." "Cooling runs both stories backward. The particles slow down. Either the volume shrinks or the pressure falls. A car\'s tires are close to rigid. So a cold night lowers the pressure of their air." '
 'Lesson 7.1\'s warming box (150 K to 300 K) showed the same faster hits; the new idea here is the pressure. The model prints no pressure (plan call 7): count the marks on the face if asked, but the number is the kelvin ratio. '
 'Ask the bank\'s u74-r2 aloud: in the heat box with the volume held, the walls go from 300 K to 400 K; about how does the pressure change? (it rises by about a third, 400 K ÷ 300 K = 1.33; not "the same" and not "it doubles"). The 1.33 is the kelvin ratio, which slide 10 measures in the baths. '
 'The check is u74-s2, its stem and options cut (plan call 6); the bank\'s full stem: "A rigid bulb of gas is warmed from 300 K to 400 K. What happens to the pressure?"; its options: "It rises by about a third: the hits are harder and come more often." / "It stays the same: the volume is fixed." / "It falls: the particles spread out." '
 'The tire sentence points to slide 17. Safety: the model is a drawing; ' + SAFE1C + '. ' + mis(1),
 [dict(show=['s07-sim','s07-row','s07-p0'],stage='s07-sim:r300/still',focus='s07-sim',note='The same gas at 300 K. Now the piston is pinned: the box cannot change size. It is rigid.'),
  dict(show='s07-p1',stage='s07-sim:r300',note='The model moves. The walls hold it at 300 K. Each blue mark is one hit; the pins hold the piston.'),
  dict(hide=['s07-sim','s07-row'],show=['s07-cq','s07-check'],note='The check is the prediction. Hands up for A, B or C. Listen for "it stays the same because the volume is fixed".'),
  ansframe('s07','C',ans_note('C','it rises about a third: harder hits, more often. 400 K ÷ 300 K = 1.33.',[('A','it stays the same','the volume is fixed, so the faster particles cannot spread out; the pressure rises.'),('B','it falls','in a rigid bulb the particles have the same space; they move faster and push harder.')])),
  dict(hide='s07-cq',show=['s07-cv','s07-rule'],note='Students copy the rule card: a rigid container cannot move, so the harder, more frequent hits raise the pressure instead.'),
  dict(hide='s07-cv',show=['s07-sim','s07-row','s07-p2'],stage='s07-sim:r400',focus='s07-sim',note='The answer\'s picture at 400 K: faster particles in the same space. Harder hits, more often, on the same walls: the pressure is about a third higher.'),
  dict(hide=['s07-sim','s07-row'],show=['s07-cv2','s07-c1'],note='Cooling does the opposite: slower particles, softer and fewer hits, less push. A car\'s tire is close to rigid, so a cold night lowers its pressure. Slide 17 comes back to it.')]))
# ---------- 8 a flask in four baths (the bath beside its readings table over b11; the plot on a second host over b11)
def rtable(p, mode):
    # the readings table, laid out from the start: the baths and temperatures stand, each reading fills in on its own press; on slide 10
    # the P/T column stands hidden until its frame, so the table never changes size
    if mode == 'V':
        hd = '<tr><th>Bath</th><th>T (°C)</th><th>V (mL)</th></tr>'
        rows = [f'<tr><td>{BATHS[i][0]}</td><td>{BATHS[i][1]}</td><td class="slot"><span data-b="{p}-v{k+1}" data-label="reading {k+1}">{DV[i]}</span></td></tr>' for k, i in enumerate(ROWS)]
    else:
        hd = f'<tr><th>Bath</th><th>T (K)</th><th>P (kPa)</th><th class="slot"><span data-b="{p}-pt" data-label="the P/T column">P/T (kPa/K)</span></th></tr>'
        rows = [f'<tr><td>{BATHS[i][0]}</td><td>{K(BATHS[i][1])}</td><td class="slot"><span data-b="{p}-v{k+1}" data-label="reading {k+1}">{DP[i]}</span></td><td class="slot"><span data-b="{p}-pt">{DPT[i]}</span></td></tr>' for k, i in enumerate(ROWS)]
    return f'<table class="tbl rd rd{mode}" id="{p}-tbl" data-label="the readings table"><thead>{hd}</thead><tbody>' + ''.join(rows) + '</tbody></table>'
S.append(slide('s08','t-concept wide','A flask in four baths','Four baths','Reading §7.4.2',f'''    {sim('s08-sim','bath','A model of a school lab: a 250 milliliter flask of air with a thin balloon over its mouth stands in a tub of room water at 22 degrees Celsius, a chip reading the bath and a readout of the gas volume, 300.0 milliliters; then the flask moves to ice water, warm water and hot water, and the balloon shrinks or swells.')}
{band('s08-row','b11',caps('s08',[("A thin balloon over a 250 mL flask of air. The gas keeps the air's pressure.",'the flask'),('Into ice water, 22 degrees colder. About how many mL will the gas lose?','predict'),
  ('Ice water: 278.4 mL, about 22 mL less.','ice water'),('Warm water: 327.9 mL.','warm water'),('About 1 mL more for each degree warmer.','hot water')]),'s08-sim')}
    <div class="sidecol col acc up11" id="s08-side">
      {rtable('s08','V')}
      {card('s08-c1','The flask','The amount of gas is fixed. Only the temperature and the volume change.','the amount of gas')}
    </div>
    {sim('s08-sim2','plot','A graph of the four readings, volume in milliliters against temperature in degrees Celsius from minus 300 to 100: four rings close to a straight line; then the line is followed back, dashed, to zero volume near minus 274 degrees Celsius.',' over')}
{band('s08-row2','b11',caps('s08',[('The four readings, graphed against T in °C.','the graph'),('Follow the line back to the left. Where will it reach zero volume?','predict'),
  ('Following a line past the data is extrapolation. This one reaches zero near −274 °C.','extrapolation','c40')],start=5),'s08-sim2')}''',
 'The reading\'s §7.4.2: "In class, a thin balloon is stretched over a flask of air. The flask goes into water baths: ice water, room water, warm water and hot water. The balloon shrinks in the ice water. It swells in the hot water. The rubber is thin, so the gas stays at about the air\'s pressure. The amount of gas is fixed. Only the temperature and the volume change." '
 '"A balloon\'s size is hard to measure. So a real lab often uses a syringe with a free plunger, sealed at the tip. The model reports the gas\'s whole volume: the flask\'s 250 mL plus the balloon. Its readings scatter a little." Safety: ' + HOTW + '. The hook\'s bottle (slide 2) was the same test without numbers. '
 'Ask the bank\'s u74-r3 aloud (why does the gas stay at about the air\'s pressure? the thin balloon stretches until the gas matches the air outside) and u74-r4 (where does the °C line meet zero volume? near −273 °C; the model\'s readings meet it near −274 °C). '
 'The prediction at the plot is the anticipation guide\'s ag3. The fit is the least-squares line of the four readings: about 1.01 mL per degree, zero volume at −274.4 °C. "The next slide explains that temperature."',
 [dict(show=['s08-sim','s08-row','s08-side','s08-tbl','s08-p0','s08-v1'],stage='s08-sim:v22',focus='s08-sim',note='A model of a school lab: a thin balloon over a 250 mL flask of air, in room water at 22 °C. The gas fills 300.0 mL: the flask plus the balloon. The thin rubber lets the gas keep the air\'s pressure. The first reading goes in the table.'),
  dict(show='s08-c1',note='The amount of gas is fixed: the balloon seals the flask. Only the temperature and the volume change.'),
  dict(show='s08-p1',note='Prediction: into ice water, 22 degrees colder. About how many mL will the gas lose? Students write a number. Collect three; do not judge.'),
  dict(show=['s08-p2','s08-v2'],stage='s08-sim:v0',note='Ice water: 278.4 mL, about 22 mL less: about 1 mL for each degree. The prediction\'s answer. The readout dashes while the flask moves, then settles.'),
  dict(show=['s08-p3','s08-v3'],stage='s08-sim:v50',note='Warm water, 50 °C: 327.9 mL. Hot water scalds: in a real lab the teacher handles the hot bath.'),
  dict(show=['s08-p4','s08-v4'],stage='s08-sim:v80',note='Hot water, 80 °C: 359.5 mL. About 1 mL more for each degree warmer. The hot bath is the teacher\'s.'),
  dict(hide=['s08-sim','s08-row','s08-side'],show=['s08-sim2','s08-row2','s08-p5'],stage='s08-sim2:vC',focus='s08-sim2',note='The four readings, graphed against T in °C: they fall close to a straight line. They scatter a little, as real readings do.'),
  dict(show='s08-p6',note='Prediction (the anticipation guide\'s ag3): follow the line back to the left. Where will it reach zero volume? Students write a temperature. Listen for "at 0 °C".'),
  dict(show='s08-p7',stage='s08-sim2:vC/fit',note='Following a line past the data is extrapolation. This one reaches zero near −274 °C (the least-squares line: −274.4 °C). The next slide explains that temperature.')]))
# ---------- 9 where the lines meet zero (wide; the prediction covers the picture; the plot over b11; the check alone; the rule card
# covers it; three/K; the Finish-it card covers it). Nothing names absolute zero or 0 K before the answer frame.
S.append(slide('s09','t-concept wide','Where the lines meet zero','Absolute zero','Reading §7.4.2',f'''{cover('s09-cv0',bigcard('s09-pr','Start with 200 mL or 100 mL instead. Where will those lines reach zero?','predict'),'predict')}
    {sim('s09-sim','plot','A graph of volume against temperature in degrees Celsius: three samples, 300 milliliters at 22 degrees, 200 milliliters and 100 milliliters, three straight lines followed back, dashed, to one meeting point at zero volume; then a Kelvin axis under the Celsius axis, from 0 to 373.15 kelvins.')}
{band('s09-row','b11',caps('s09',[('More gas or less: every line reaches zero at −273.15 °C.','three samples'),('Absolute zero: the lowest possible temperature. Air turns liquid near −190 °C.','the meeting point','c40'),
  ('In kelvins, every line runs back to zero at zero.','in kelvins')]),'s09-sim',grp=True)}
{cover('s09-cq',check('s09','Followed back, the volume line meets zero near −273 °C. What does that temperature mark?',['Absolute zero, 0 K: the zero of the Kelvin scale.','The freezing point of air.',"Texas's coldest day on record."],True,'A. −273.15 °C = 0 K. Real gases turn liquid before they get there.','A',
  ['Right. −273.15 °C = 0 K. Real gases turn liquid before they get there.','Air turns liquid near −190 °C, well above −273 °C. The line is followed past the real gas.',"Texas's coldest is far warmer than that. −273.15 °C is the lowest temperature possible anywhere."]),'check','pcover pchk')}
{cover('s09-cv',rulecard('s09-rule',['In 1848, William Thomson, later Lord Kelvin, called for an absolute scale.','By 1854, with James Joule, he defined one that starts there.','K = °C + 273.15','Kelvins have no degree sign: 295.15 K.'],tag='The Kelvin scale'),'rule')}
{cover('s09-cv2',stepcard('s09-f','Finish it',[('Ask first: is 20 °C twice as hot as 10 °C?','ask first'),(eqline('293.15 K ÷ 283.15 K = 1.035'),'the ratio'),('Only about 3.5% more average kinetic energy, not twice.','the answer')],'finish it'),'finish it')}''',
 'The reading\'s §7.4.2: "Try more gas or less, or a different gas. Every line reaches zero volume at the same temperature: −273.15 °C. This is absolute zero, the lowest possible temperature. No real gas gets there as a gas. Air turns liquid near −190 °C. The ideal model\'s volume would reach zero there. Its particles take up no space and do not attract." '
 '"In 1848 William Thomson, later Lord Kelvin, showed that −273 °C is a cold that can never be reached. By 1854, with James Joule, he defined a scale that starts there. Today\'s Kelvin scale uses steps the size of Celsius degrees. So K = °C + 273.15. Kelvins have no degree sign: 295.15 K." (the standard version: "he called for an absolute temperature scale that does not depend on any one substance"; "295.15 K, not 295.15 °K"). '
 '"In kelvins each line runs back to zero at zero. So volume is directly proportional to kelvin temperature. In Celsius it is not. 20 °C is not twice as hot as 10 °C. Doubling the kelvin temperature doubles the average kinetic energy. So every gas-law calculation uses kelvins." '
 'Nothing on the slide names absolute zero or 0 K before the answer frame. The check is u74-s3, its option C cut; the bank\'s: "The coldest temperature ever recorded in Texas." Ask u74-r5 (22 °C = 295.15 K; not −251.15 K, not 22 K) and u74-r6 (0 °C is not the zero of temperature) aloud. '
 'The Finish it is the reading\'s we2 (its hint: "Average kinetic energy is proportional to the kelvin temperature."). we1 (70 °F = 294.26 K) waits for slide 17. Predict now Q2 is answered here and revisited on slide 23. ' + mis(2),
 [dict(show=['s09-cv0','s09-pr'],stage='s09-sim:three',note='Prediction: slide 8\'s 300 mL line reached zero near −274 °C. Start with 200 mL or 100 mL instead. Where will those lines reach zero? Students write a temperature for each. Collect three.'),
  dict(hide='s09-cv0',show=['s09-sim','s09-row','s09-p0'],focus='s09-sim',note='The reading\'s three samples: 300 mL at 22 °C, 200 mL and 100 mL. More gas or less: every line reaches zero at −273.15 °C. The prediction\'s answer: the same place.'),
  dict(hide=['s09-sim','s09-row'],show=['s09-cq','s09-check'],note='Hands up for A, B or C. The check stands alone. Listen for "air freezes there".'),
  ansframe('s09','A',ans_note('A','absolute zero, 0 K: the zero of the Kelvin scale. −273.15 °C = 0 K; real gases turn liquid before they get there.',[('B','the freezing point of air','air turns liquid near −190 °C, well above −273 °C; the line is followed past the real gas.'),('C','Texas\'s coldest day','Texas\'s coldest is far warmer than that; −273.15 °C is the lowest temperature possible anywhere.')])),
  dict(hide='s09-cq',show=['s09-sim','s09-row','s09-p1'],stage='s09-sim:three/az',focus='s09-sim',note='Absolute zero: the lowest possible temperature, −273.15 °C. No real gas gets there as a gas: air turns liquid near −190 °C. The ideal model\'s particles take up no space and do not attract.'),
  dict(hide=['s09-sim','s09-row'],show=['s09-cv','s09-rule'],note='Students copy the rule card. In 1848 William Thomson, later Lord Kelvin, called for an absolute scale; by 1854, with James Joule, he defined one that starts at absolute zero. K = °C + 273.15. Kelvins have no degree sign: 295.15 K, not 295.15 °K.'),
  dict(hide='s09-cv',show=['s09-sim','s09-row','s09-p2'],stage='s09-sim:three/K',focus='s09-sim',note='The Kelvin axis under the Celsius one: in kelvins, every line runs back to zero at zero. So volume is directly proportional to the kelvin temperature. Every gas-law calculation uses kelvins.'),
  dict(hide=['s09-sim','s09-row'],show=['s09-cv2','s09-f','s09-f1'],note='Finish it (the reading\'s we2). Ask first: is 20 °C twice as hot as 10 °C? Hands up for yes, then no. Listen for "yes, twice" (misconception 2).'),
  dict(show='s09-f2',note='In kelvins: 293.15 K ÷ 283.15 K = 1.035.'),
  dict(show='s09-f3',note='Only about 3.5% more average kinetic energy, not twice. Average kinetic energy is proportional to the kelvin temperature. Predict now Q2 again on slide 23.')]))
# ---------- 10 a rigid bulb in four baths (the bath beside its readings table over b11; the check alone as the prediction; the P/T
# column; the plot on a second host over b11)
S.append(slide('s10','t-concept wide','A rigid bulb in four baths','Four baths','Reading §7.4.2',f'''    {sim('s10-sim','bath','A model of a school lab: a rigid steel bulb of air joined to a pressure sensor stands in room water at 22 degrees Celsius, the sensor reading 101.3 kilopascals; then the bulb moves to ice water, warm water and hot water, and the reading falls or rises.')}
{band('s10-row','b11',caps('s10',[('Now a rigid steel bulb on a pressure sensor. A lab bulb is made for this.','the bulb'),('Into ice water. About what will the sensor read?','predict'),
  ('Ice water: 94.0 kPa.','ice water'),('Warm water: 110.7 kPa.','warm water'),('Hot water: 121.4 kPa.','hot water'),('P/T stays near 0.343 kPa/K in every bath.','P/T')]),'s10-sim',grp=True)}
    <div class="sidecol col acc up11" id="s10-side">
      {rtable('s10','P')}
    </div>
{cover('s10-cq',check('s10',"The bulb's pressure is graphed against T in kelvins. What does the line do?",['It meets zero at 0 °C.','It runs back close to zero at 0 K.','It curves, like P against V.'],True,'B. P doubles when T in kelvins doubles: directly proportional.','B',
  ['At 0 °C the bulb still reads 94 kPa. Zero comes near 0 K.','Right. P doubles when T in kelvins doubles: directly proportional.','P against T is a straight line. Only P against V curves.']),'check','pcover pchk')}
    {sim('s10-sim2','plot','A graph of the bulb\'s four readings, pressure in kilopascals against temperature in kelvins from 0 to 400: four rings close to a straight line, which runs back, dashed, close to zero at 0 kelvins.',' over')}
{band('s10-row2','b11',caps('s10',[('In a fixed volume, the line runs back close to zero at 0 K.','the graph')],start=6),'s10-sim2')}''',
 'The reading\'s §7.4.2: "The same baths can hold a rigid steel bulb on a pressure sensor. Now the volume cannot change. The pressure rises in hot water. It falls in ice water. Graphed against kelvins, the line runs back close to zero at 0 K. In a fixed volume, pressure is directly proportional to kelvin temperature." '
 'Safety: ' + JAR + '; the bulb is a lab bulb made for this, and ' + HOTW + '. The kelvin column uses slide 9\'s rule, K = °C + 273.15. '
 'Why P against T is straight but P against V curves: in Lesson 7.3 P and V were inversely proportional (Boyle\'s law); here P and T in kelvins are directly proportional. '
 'The check is u74-s5, its stem and options cut (plan call 6); the bank\'s full stem: "The steel bulb\'s pressure is graphed against T in kelvins. What does the line show?"; its options: "It runs back close to zero at 0 K, so P is directly proportional to T in kelvins." / "It meets zero at 0 °C." / "It is a curve, like P against V." '
 'The P/T column: 94.0 ÷ 273.15 = 0.3441, 101.3 ÷ 295.15 = 0.3432, 110.7 ÷ 323.15 = 0.3426, 121.4 ÷ 353.15 = 0.3438 kPa/K. The fit of P on T in °C meets zero at −274.3 °C, about −1.2 K: "close to zero at 0 K".',
 [dict(show=['s10-sim','s10-row','s10-side','s10-tbl','s10-p0','s10-v1'],stage=['s10-sim:p22','s10-sim2:pK'],focus='s10-sim',note='Now a rigid steel bulb on a pressure sensor, in room water at 22 °C, 295.15 K: 101.3 kPa. A lab bulb is made for this. Never heat a sealed jar or can.'),
  dict(show='s10-p1',note='Prediction: into ice water. About what will the sensor read? Students write a number in kPa. Collect three.'),
  dict(show=['s10-p2','s10-v2'],stage='s10-sim:p0',note='Ice water, 273.15 K: 94.0 kPa. The prediction\'s answer: lower, by a few kPa.'),
  dict(show=['s10-p3','s10-v3'],stage='s10-sim:p50',note='Warm water, 323.15 K: 110.7 kPa.'),
  dict(show=['s10-p4','s10-v4'],stage='s10-sim:p80',note='Hot water, 353.15 K: 121.4 kPa. The teacher handles the hot bath.'),
  dict(hide=['s10-sim','s10-row','s10-side'],show=['s10-cq','s10-check'],note='The check is the prediction: the four readings will be graphed against T in kelvins. Hands up for A, B or C. Listen for "zero at 0 °C".'),
  ansframe('s10','B',ans_note('B','it runs back close to zero at 0 K, so P is directly proportional to T in kelvins: P doubles when T in kelvins doubles.',[('A','zero at 0 °C','at 0 °C the bulb still reads 94 kPa; zero comes near 0 K.'),('C','a curve, like P against V','P against T is a straight line; only P against V curves.')])),
  dict(hide='s10-cq',show=['s10-sim','s10-row','s10-side','s10-p5','s10-pt'],focus='s10-side',note='The evidence: the P/T column. P/T stays near 0.343 kPa/K in every bath, so P is directly proportional to T in kelvins.'),
  dict(hide=['s10-sim','s10-row','s10-side'],show=['s10-sim2','s10-row2','s10-p6'],focus='s10-sim2',note='The answer\'s picture: in a fixed volume, the line runs back close to zero at 0 K (the fit: about −1.2 K, within the scatter).')]))
# ---------- 11 who found what (wide, no picture: the timeline rows; the check alone; the remaining rows; two cards)
TL = [('about 1700','Guillaume Amontons: air\'s pressure rises about a third, cold water to boiling'),('about 1787','Jacques Charles: gases expand the same amount. He did not publish.'),
      ('1801','John Dalton finds the same in England'),('1802','Joseph Louis Gay-Lussac publishes careful measurements of gases expanding, crediting Charles'),
      ('1848 to 1854','William Thomson, later Lord Kelvin: an absolute scale')]
# the timeline's five row frames stand from its first press; each row's year and line come one per press
tlr = '\n'.join(f'          <tr><td><span class="tv" data-b="s11-t{k+1}" data-label="timeline row {k+1}">{a}</span></td><td><span class="tv" data-b="s11-t{k+1}">{b}</span></td></tr>' for k, (a, b) in enumerate(TL))
S.append(slide('s11','t-concept wide','Who found what','History','Reading §7.4.2',f'''    <div class="tlcol" id="s11-col">
      <table class="tbl tl" id="s11-tl" data-label="timeline">
        <tbody>
{tlr}
        </tbody>
      </table>
    </div>
{cover('s11-cv',card('s11-c1','A correction','His 1802 paper was on volume. Amontons studied pressure a century earlier.','the correction'),'card')}
{cover('s11-cv2',card('s11-c2',"Gay-Lussac's law","Here, Gay-Lussac's law means the pressure law, in one volume. It is also called Amontons's law.",'the name'),'card')}
{cover('s11-cq',check('s11','Charles did not publish. Whose 1802 paper showed gases expand by the same fraction when heated?',['Amontons','Lord Kelvin',"Gay-Lussac, crediting Charles's unpublished work"],True,"C. That is why the volume law carries Charles's name.",'C',
  ["Amontons studied how air's pressure rises with temperature, not its volume.",'William Thomson, later Lord Kelvin, called for an absolute scale much later.',"Right. That is why the volume law carries Charles's name."]),'check','pcover pchk')}''',
 'The reading\'s §7.4.2: "These ideas took over a century to find. Around 1700, Guillaume Amontons found that air\'s pressure rises by about a third from cold water to boiling water. He reasoned that air cooled enough would lose all its pressure. In about 1787, Jacques Charles found that gases expand the same amount when heated. He did not publish it. In 1802, Joseph Louis Gay-Lussac published careful measurements of gases expanding. He credited Charles. So the volume law has Charles\'s name. In England, John Dalton found the same thing in 1801." '
 'Said, not shown: Amontons\'s reasoning was an early idea of absolute zero; Charles is also known for early hydrogen balloon flights; Gay-Lussac published in Annales de Chimie, and Dalton reported his finding in October 1801. '
 '"Gay-Lussac\'s name is on three ideas in this course. One is Unit 6\'s law of combining volumes. One is the volume law of his 1802 paper. One is the pressure law. Here, Gay-Lussac\'s law always means the pressure law for a fixed volume. OpenStax calls it Amontons\'s law or Gay-Lussac\'s law." '
 'The check is u74-s4, its stem cut and the dates cut from the options (plan call 5); the bank\'s full stem: "Whose 1802 paper showed that different gases expand by the same fraction between melting ice and boiling water, and credited Jacques Charles?"; its options: "Gay-Lussac, in 1802, crediting Charles\'s unpublished work of about 1787." / "Amontons, around 1700." / "Lord Kelvin, in 1848." '
 'Ask u74-r7 aloud (Gay-Lussac\'s 1802 paper was on volume and credited Charles; not the pressure law, not the Kelvin scale). The anticipation guide\'s ag4 is this misconception. ' + mis(4),
 [dict(show=['s11-tl','s11-t1'],note='About 1700: Guillaume Amontons found that air\'s pressure rises by about a third from cold water to boiling water. He reasoned that air cooled enough would lose all its pressure: an early idea of absolute zero.'),
  dict(show='s11-t2',note='About 1787: Jacques Charles found that gases expand the same amount when heated. He did not publish. He is also known for early hydrogen balloon flights.'),
  dict(hide='s11-col',show=['s11-cq','s11-check'],note='Hands up for A, B or C. The check stands alone; the timeline steps back. Listen for "Amontons".'),
  ansframe('s11','C',ans_note('C','Gay-Lussac, in 1802, crediting Charles\'s unpublished work of about 1787. That is why the volume law carries Charles\'s name; John Dalton found the same in England in 1801.',[('A','Amontons, around 1700','Amontons studied how air\'s pressure rises with temperature, not its volume.'),('B','Lord Kelvin, in 1848','William Thomson, later Lord Kelvin, called for an absolute temperature scale in 1848, long after the volume law was found.')])),
  dict(hide='s11-cq',show=['s11-col','s11-t3'],note='1801: John Dalton found the same thing in England, independently; he reported it in October 1801.'),
  dict(show='s11-t4',note='1802: Joseph Louis Gay-Lussac published careful measurements of gases expanding, in Annales de Chimie. He credited Charles, so the volume law has Charles\'s name.'),
  dict(show='s11-t5',note='1848 to 1854: William Thomson, later Lord Kelvin, called for an absolute scale and, with James Joule, defined one (slide 9).'),
  dict(hide='s11-col',show=['s11-cv','s11-c1'],note='The correction (the blueprint\'s): his 1802 paper was on volume. Amontons studied pressure a century earlier. Listen for "Gay-Lussac found the pressure law in 1802" (misconception 4).'),
  dict(hide='s11-cv',show=['s11-cv2','s11-c2'],note='The name: here, Gay-Lussac\'s law means the pressure law, in one volume. It is also called Amontons\'s law (OpenStax). Gay-Lussac\'s name is on three ideas: Unit 6\'s combining volumes, the 1802 volume law, and this pressure law.')]))
# ---------- 12 Charles's law (wide; the rule card and the Celsius card cover the picture; the bath beside the Watch over b11; the check alone)
S.append(slide('s12','t-concept wide',"Charles's law",'The laws','Reading §7.4.3',f'''{cover('s12-cv',rulecard('s12-rule',["Charles's law: for a fixed amount of gas at one pressure,",'V₁/T₁ = V₂/T₂','V doubles when T in kelvins doubles (directly proportional).','The temperatures must be in kelvins.'],tag="Charles's law"),'rule')}
{cover('s12-cv2',card('s12-c1','Why kelvins','In Celsius, 22 °C to 0 °C would give 0 × V₁/22: no volume at all. But the flask still holds gas.','why kelvins'),'card')}
    {sim('s12-sim','bath','The flask with its thin balloon in room water at 22 degrees Celsius, 300.0 milliliters; then it moves into ice water and the readout settles at 278.4 milliliters.')}
{band('s12-row','b11',caps('s12',[('The model read 278.4 mL, within its scatter.','the model\'s reading')]),'s12-sim')}
    <div class="sidecol col acc up11" id="s12-side">
      {stepcard('s12-w','Watch',[('Ask first: colder gas at one pressure fills less space.','ask first'),(eqline('V₂ = 300.0 mL × 273.15 K ÷ 295.15 K'),'the working'),(eqline('V₂ = 277.6 mL'),'the answer')],'watch',head=("The flask's 300.0 mL at 22.0 °C goes into ice water.",'the question'))}
    </div>
{cover('s12-cq',check('s12','A balloon holds 2.50 L of air at 22 °C. A San Antonio car warms it to 60 °C, at one pressure. What volume does it fill?',['about 2.82 L','about 6.82 L','about 2.21 L'],False,'A. ' + eqline('2.50 L × 333.15 K ÷ 295.15 K = 2.82 L.'),'A',
  ['Right. 2.50 L × 333.15 K ÷ 295.15 K = 2.82 L.','That uses the Celsius temperatures, 60/22. Change both temperatures to kelvins first.','That turns the temperature ratio upside down. A warmer gas at the same pressure fills more space, not less.']),'check','pcover pchk')}''',
 'The reading\'s §7.4.3: "Charles\'s law says this. For a fixed amount of gas at one pressure, volume is directly proportional to kelvin temperature. V/T stays the same. So the ratio before a change equals the ratio after it." "The volumes can be in any one unit. The temperatures must be in kelvins. A Celsius temperature gives nonsense. Gas cooled from 22 °C to 0 °C would shrink to 0 × V₁/22. That is no volume at all. But the flask still holds gas. Before you calculate, decide the direction. Warmer gas at one pressure fills more space." '
 'The glossary\'s meaning, said now: "For a fixed amount of gas at a constant pressure, the volume is directly proportional to the kelvin temperature: V₁/T₁ = V₂/T₂." '
 'The Watch is the reading\'s we5 (its hint: "Celsius would give 0 mL here. Does the flask really hold no gas?"); its check: "300.0 mL × 0.9255 = 277.6 mL. The model\'s reading in ice water, 278.4 mL, differs by its scatter." The Watch\'s question heads its card in the side column beside the bath. '
 'The check is the bank\'s u74-r8, its stem cut (plan call 6); the bank\'s full stem: "A balloon holds 2.50 L of air at 22 °C. It is left in a car in San Antonio that reaches 60 °C, at the same pressure. What volume does it fill?" Its wrong options: 6.82 L uses 60/22 in Celsius; 2.21 L turns the ratio upside down. The reading\'s we4 check: "Warmer, so larger, but only by 13%: the kelvin temperature rose by a factor of 1.13, not 60/22." '
 'we6 waits for slide 18. ' + mis(3),
 [dict(show=['s12-cv','s12-rule'],stage='s12-sim:v22',note='Students copy the rule card. Charles\'s law: for a fixed amount of gas at one pressure, V₁/T₁ = V₂/T₂. V doubles when T in kelvins doubles: directly proportional. The temperatures must be in kelvins.'),
  dict(hide='s12-cv',show=['s12-cv2','s12-c1'],note='Why kelvins: in Celsius, 22 °C to 0 °C would give 0 × V₁/22, no volume at all. But the flask still holds gas. Listen for "just use the Celsius numbers" (misconception 3).'),
  dict(hide='s12-cv2',show=['s12-w','s12-w-q','s12-sim','s12-row','s12-side'],focus='s12-sim',note='Watch (the reading\'s we5): the flask\'s 300.0 mL at 22.0 °C goes into ice water at 0.0 °C. What volume should it fill?'),
  dict(show='s12-w1',note='Ask first: colder gas at one pressure fills less space. So the answer must be less than 300.0 mL.'),
  dict(show='s12-w2',note='V₂ = V₁T₂/T₁ = 300.0 mL × 273.15 K ÷ 295.15 K. Both temperatures in kelvins.'),
  dict(show='s12-w3',note='V₂ = 277.6 mL. Less, as it should be: 300.0 mL × 0.9255.'),
  dict(show='s12-p0',stage='s12-sim:v0',note='The model read 278.4 mL in ice water, within its scatter of about 1 mL.'),
  dict(hide=['s12-sim','s12-row','s12-side'],show=['s12-cq','s12-check'],note='Hands up for A, B or C. Ask first: warmer gas at one pressure, larger or smaller? Listen for "about 6.82 L" (Celsius).'),
  ansframe('s12','A',ans_note('A','about 2.82 L. V₂ = 2.50 L × 333.15 K ÷ 295.15 K = 2.82 L. Warmer gas at the same pressure fills more space, but only by 13%.',[('B','about 6.82 L','that uses the Celsius temperatures, 60/22; change both temperatures to kelvins first.'),('C','about 2.21 L','that turns the temperature ratio upside down; a warmer gas at the same pressure fills more space, not less.')]))]))
# ---------- 13 Gay-Lussac's law (wide; the rule card covers the picture; the bath beside the Watch and the Finish it over b11; the safety
# card covers it)
S.append(slide('s13','t-concept wide',"Gay-Lussac's law",'The laws','Reading §7.4.3',f'''{cover('s13-cv',rulecard('s13-rule',["Gay-Lussac's law: for a fixed amount of gas in one volume,",'P₁/T₁ = P₂/T₂','The pressures must be absolute.','The temperatures must be in kelvins.'],tag="Gay-Lussac's law"),'rule')}
    {sim('s13-sim','bath','The rigid steel bulb on its pressure sensor in room water at 22 degrees Celsius, 101.3 kilopascals; then it moves into the hot bath at 80 degrees Celsius and the sensor settles at 121.4 kilopascals.')}
{band('s13-row','b11',caps('s13',[('The model read 121.4 kPa, within its scatter.','the model\'s reading')]),'s13-sim')}
    <div class="sidecol col acc up11" id="s13-side">
      {stepcard('s13-w','Watch',[(eqline('P₂ = P₁T₂ ÷ T₁'),'the law'),(eqline('P₂ = 101.3 kPa × 353.15 K ÷ 295.15 K'),'the working'),(eqline('P₂ = 121.2 kPa'),'the answer')],'watch',head=('The steel bulb, from 101.3 kPa at 22.0 °C into the hot bath.','the question'))}
      {stepcard('s13-f','Finish it',[(eqline('P₂ = 101.3 kPa × 373.15 K ÷ 293.15 K'),'the working'),(eqline('P₂ = 128.9 kPa')+': about 28 kPa more on the lid and glass.','the answer')],'finish it',head=('A jar is sealed with air at 101.3 kPa and 20 °C. Heated to 100 °C, about how many kPa more?','predict'))}
    </div>
{cover('s13-cv2',rulecard('s13-safe',['This is why a sealed container must never be heated.','Its walls cannot give, so it can burst.','A school lab uses a bulb made for this.'],tag='Safety',lab='safety'),'safety')}''',
 'The reading\'s §7.4.3: "Gay-Lussac\'s law says this. For a fixed amount of gas in one volume, pressure is directly proportional to kelvin temperature. The pressures must be absolute. The temperatures must be in kelvins." "This law is why a sealed container must never be heated. Its walls cannot give. So the pressure keeps rising until it bursts. A school lab uses a bulb made for this, joined to a sensor. Never use a sealed jar or can." '
 'The glossary\'s meaning, said now: "For a fixed amount of gas in a constant volume, the pressure is directly proportional to the kelvin temperature: P₁/T₁ = P₂/T₂. It is also called Amontons\'s law." '
 'The Watch is the reading\'s we7 ("Hotter in a fixed volume, so higher, by the factor 1.197. The model reads 121.4 kPa, within its scatter."). The Finish it is we9, said in full: "A jar is sealed with air at 101.3 kPa and 20 °C. If it were heated to 100 °C, what would the pressure of the air inside become?" 128.9 kPa, about 28 kPa more push on every part of the lid and glass; "Any liquid inside would add its vapor too, so a real sealed jar is far more dangerous." (said only). '
 'No graded check here (plan call 11): every bulb item, u74-r9 and we8, is answered by slide 10\'s table; ask them aloud (u74-r9: 121.2 kPa; not 368 kPa from 80/22 in Celsius, not 101.3 kPa "because the bulb is sealed"; we8: 93.75 kPa in ice water, below the air outside). '
 'Safety: ' + JAR + '; ' + SAFE1C + '. ' + mis(3),
 [dict(show=['s13-cv','s13-rule'],stage='s13-sim:p22',note='Students copy the rule card. Gay-Lussac\'s law: for a fixed amount of gas in one volume, P₁/T₁ = P₂/T₂. The pressures must be absolute. The temperatures must be in kelvins.'),
  dict(hide='s13-cv',show=['s13-w','s13-w-q','s13-sim','s13-row','s13-side'],focus='s13-sim',note='Watch (the reading\'s we7): the steel bulb\'s air is at 101.3 kPa at 22.0 °C. It goes into the hot bath at 80.0 °C. What should the sensor read? Ask first: hotter in a fixed volume, higher or lower?'),
  dict(show='s13-w1',note='Gay-Lussac\'s law, the amount of gas and the volume held: P₂ = P₁T₂ ÷ T₁.'),
  dict(show='s13-w2',note='P₂ = 101.3 kPa × 353.15 K ÷ 295.15 K. Absolute pressure: the sensor reads the whole pressure.'),
  dict(show='s13-w3',note='P₂ = 121.2 kPa. Higher, by the factor 1.197.'),
  dict(show='s13-p0',stage='s13-sim:p80',note='The model read 121.4 kPa in the hot bath, within its scatter. The teacher handles the hot bath.'),
  dict(hide=['s13-w','s13-p0'],show=['s13-f','s13-f-q'],note='Prediction: a jar is sealed with air at 101.3 kPa and 20 °C. Heated to 100 °C, about how many kPa more? Students write a number. Never heat a sealed jar or can: this is on paper only.'),
  dict(show='s13-f1',note='Finish it (the reading\'s we9): P₂ = 101.3 kPa × 373.15 K ÷ 293.15 K.'),
  dict(show='s13-f2',note='P₂ = 128.9 kPa: about 28 kPa more push on every part of the lid and glass. Any liquid inside would add its vapor too, so a real sealed jar is far more dangerous.'),
  dict(hide=['s13-sim','s13-row','s13-side'],show=['s13-cv2','s13-safe'],cue='slide 14: One picture',note='The safety card: this is why a sealed container must never be heated. Its walls cannot give, so it can burst. A school lab uses a bulb made for this, joined to a sensor. Never use a sealed jar or can. Listen for "just use the Celsius numbers" in the jar question (misconception 3).')]))
# ---------- 14 one picture (t-summary tfill: the cylinder left, the review table right, one row per press; the thread line)
RV = [('Particles','Warmer particles hit harder and more often. A free wall moves out; a rigid one feels more pressure.'),
      ('Kelvins','K = °C + 273.15; absolute zero is 0 K = −273.15 °C'),
      ("Charles's law",'V₁/T₁ = V₂/T₂ at one pressure'),
      ("Gay-Lussac's law",'P₁/T₁ = P₂/T₂ in one volume; absolute pressures')]
rvr = '\n'.join(f'          <tr><td><span class="rv" id="s14-r{k+1}" data-label="row {k+1}"><span class="ro">{a}</span><span class="rx">{b}</span></span></td></tr>' for k, (a, b) in enumerate(RV))
S.append(slide('s14','t-summary tfill','One picture: warmer particles hit harder and more often','Summary','Reading §7.4 Review',f'''    <div class="s14l"><div class="pcol" id="s14-pc">{sim('s14-sim','heat','The summary cylinder: ten nitrogen molecules under a free piston at 400 kelvins, all the way out at 100% of full, a short blue arc marking each hit on a wall or on the piston\'s face.')}{mcaps('s14-sim',[0],'s14-cap')}</div>
      <div class="card" id="s14-th" data-label="the thread"><p>Warmer particles hit harder and more often.</p></div>
    </div>
    <div class="s14r">
      <table class="tbl rvt" id="s14-tbl" data-label="the review table">
        <tbody>
{rvr}
        </tbody>
      </table>
    </div>''',
 'One picture closes period 1: the cylinder at 400 K, and the reading\'s review table (Idea | In short), its first four rows, cut, one per press. The thread: "Warmer particles hit harder and more often." (the reading\'s review: "warmer: faster particles hit harder and more often"). '
 'The reading\'s review lines, said: "7.4.1 Heated, the particles move faster: at constant pressure the gas expands; in a fixed volume its pressure rises." "7.4.2 V and P against T are straight lines that, extrapolated, reach zero at −273.15 °C, the zero of the Kelvin scale. Amontons (about 1700), Charles (about 1787), Dalton (1801), Gay-Lussac (1802) and Thomson (1848 to 1854) built the story." '
 'The table\'s last two rows (the combined gas law; the tire) are period 2. Period 1 ends here; the next period opens with the warm-up, then the combined gas law and the tire.',
 [dict(show='s14-tbl',stage='s14-sim:sum/still',focus='s14-sim',note='The cylinder at 400 K, at rest, and the review table\'s four rows to fill: an idea, then what it says in short.'),
  dict(stage='s14-sim:sum',label='the model moves',note='The model moves: faster particles, harder and more frequent hits, the free piston all the way out. Ask: what do the particles do?'),
  dict(show='s14-r1',note='Row 1, particles: warmer particles hit harder and more often. A free wall moves out; a rigid one feels more pressure (slides 6 and 7).'),
  dict(show='s14-r2',note='Row 2, kelvins: K = °C + 273.15; absolute zero is 0 K = −273.15 °C (slide 9).'),
  dict(show='s14-r3',note='Row 3, Charles\'s law: V₁/T₁ = V₂/T₂ at one pressure (slides 8 and 12).'),
  dict(show='s14-r4',note='Row 4, Gay-Lussac\'s law: P₁/T₁ = P₂/T₂ in one volume, with absolute pressures (slides 10 and 13).'),
  dict(hide='s14-pc',show='s14-th',note='The thread line, said together: warmer particles hit harder and more often. The table stays up. End of period 1.')]))
# ---------- 15 warm-up (period 2 starts; the questions first, then the timer with the frames and the bank, then one answer per press)
S.append(slide('s15','t-turn two','Warm-up','Warm-up','Reading §7.4.1 to §7.4.3',f'''    <div class="qrow" id="s15-q" data-label="answer in your notebook, 90 s">
      <div class="card"><p>Answer in your notebook.</p><ol class="frames"><li>22 °C = {GAP} K.</li><li>From 300 K to 600 K, the pressure {GAP}.</li><li>A fixed volume uses {GAP} law.</li></ol>{bank(["295.15","doubles","Gay-Lussac's","Charles's","halves"])}</div>
      <div class="timer"></div>
    </div>
    <table class="tbl fill wu" id="s15-tbl">
      <thead><tr><th>Question</th><th>Answer</th></tr></thead>
      <tbody>
        <tr><td>What is 22 °C in kelvins?</td><td class="slot"><span data-b="s15-a1" data-label="answer 1">295.15 K: add 273.15.</span></td></tr>
        <tr><td>A rigid tank's gas warms from 300 K to 600 K. What happens to its pressure?</td><td class="slot"><span data-b="s15-a2" data-label="answer 2">It doubles: P is directly proportional to T in kelvins.</span></td></tr>
        <tr><td>Which law fits a fixed amount of gas in one volume?</td><td class="slot"><span data-b="s15-a3" data-label="answer 3">Gay-Lussac's law: P₁/T₁ = P₂/T₂.</span></td></tr>
      </tbody>
    </table>''',
 'Period 2 starts here. The three questions retrieve period 1: the Kelvin scale (slide 9; the bank\'s u74-r5, 295.15 K, not −251.15 K and not 22 K), the rigid box and bulb (slides 7 and 10: P directly proportional to T in kelvins, 600 K ÷ 300 K = 2), and Gay-Lussac\'s law (slide 13). Question 3 leads to the tire, which is close to rigid (slide 7). The frames and the bank are the RULES 7 support for the written answers.',
 [dict(note='Students read the three questions while you take attendance.'),
  dict(show='s15-q',timer=90,note='Ninety seconds. Students answer in the notebook with the three frames; the word bank stays up.'),
  dict(show='s15-a1',note='295.15 K: add 273.15. Kelvins have no degree sign. Listen for "−251.15 K" (subtracting) and "22 K".'),
  dict(show='s15-a2',note='It doubles: P is directly proportional to T in kelvins. 600 K ÷ 300 K = 2. Harder hits, more often, on the same walls.'),
  dict(show='s15-a3',note='Gay-Lussac\'s law: P₁/T₁ = P₂/T₂, with absolute pressures and kelvins. A car\'s tire is close to rigid: keep it in mind for slide 17.')]))
# ---------- 16 everything changes at once (wide; the bag over b11; the check alone as the prediction; the cross-out rule card covers it;
# the prediction; the Watch covers it, one step per press; move)
XO = [('P₁V₁/<s>T₁</s> = P₂V₂/<s>T₂</s>',"Cross out the T's: Boyle's law."),('<s>P₁</s>V₁/T₁ = <s>P₂</s>V₂/T₂',"The P's: Charles's law."),('P₁<s>V₁</s>/T₁ = P₂<s>V₂</s>/T₂',"The V's: Gay-Lussac's law.")]
xo = ''.join(f'<p class="xrow"><span class="xeq">{e}</span><span class="xt">{t}</span></p>' for e, t in XO)
S.append(slide('s16','t-concept wide','Everything changes at once','The laws','Reading §7.4.3',f'''    {sim('s16-sim','soft','A drawing of a soft bag of air beside three chips: 4.00 liters, 100.0 kilopascals and 27 degrees Celsius; then the chips change to 80.0 kilopascals and minus 3 degrees Celsius and the bag swells a little, to 4.50 liters.')}
{band('s16-row','b11',caps('s16',[('A soft bag: 4.00 L of air at 100.0 kPa and 27 °C.','the bag'),('The bag goes to 80.0 kPa and −3 °C. Larger or smaller overall?','predict'),
  ('At 80.0 kPa and −3 °C, the bag fills 4.50 L.','the answer picture')]),'s16-sim')}
{cover('s16-cq',check('s16','A gas changes pressure, volume and temperature at once. Which equation describes it?',['P₁V₁ = P₂V₂','V₁/T₁ = V₂/T₂','P₁V₁/T₁ = P₂V₂/T₂, with absolute pressures and kelvins'],True,'C. The combined gas law, for a fixed amount of gas.','C',
  ["Boyle's law alone needs the temperature to stay the same.","Charles's law alone needs the pressure to stay the same.",'Right. The combined gas law, for a fixed amount of gas.']),'check','pcover pchk')}
{cover('s16-cv',f'<div class="card rule reg xcard" id="s16-rule" data-label="rule"><p class="tag">The combined gas law</p><p class="big xmain">P₁V₁/T₁ = P₂V₂/T₂</p>{xo}</div>','rule')}
{cover('s16-cv2',stepcard('s16-w','Watch',[(eqline('V₂ = V₁ × (P₁/P₂) × (T₂/T₁)'),'the law'),(eqline('V₂ = 4.00 L × (100.0/80.0) × (270.15/300.15)'),'the working'),
  ('Lower pressure: × 1.25, larger. Colder: × 0.90, smaller.','the two ratios'),(eqline('V₂ = 4.50 L')+': a little larger.','the answer')],'watch'),'watch')}''',
 'The reading\'s §7.4.3: "Often all three quantities change at once. For a fixed amount of gas, the combined gas law joins the three laws: P₁V₁/T₁ = P₂V₂/T₂. Cross out any quantity that stays the same. Cross out the T\'s, and Boyle\'s law is left. Cross out the P\'s for Charles\'s law. Cross out the V\'s for Gay-Lussac\'s law." '
 '"Solve it as a starting value times two ratios. Check each ratio\'s direction alone." "A ratio upside down is the commonest error." (checkpoint 3, slide 22, returns to it). The bag is a drawing of the reading\'s we10; its chips print the reading\'s numbers. '
 'The check is u74-s7, asked as the prediction, under a title that does not name the law (plan call 6). Ask we12 aloud: Boyle\'s half volume doubles the pressure, and the warm hand adds almost 6%. The bank\'s u74-r10 (the chip bag) waits for slide 18.',
 [dict(show=['s16-sim','s16-row','s16-p0'],stage='s16-sim:start',focus='s16-sim',note='A drawing: a soft bag holds 4.00 L of air at 100.0 kPa and 27 °C. Its pressure, its volume and its temperature can all change.'),
  dict(hide=['s16-sim','s16-row'],show=['s16-cq','s16-check'],note='The check is the prediction: which equation describes a gas whose pressure, volume and temperature all change at once? Hands up for A, B or C.'),
  ansframe('s16','C',ans_note('C','P₁V₁/T₁ = P₂V₂/T₂, with absolute pressures and kelvins: the combined gas law, for a fixed amount of gas.',[('A','P₁V₁ = P₂V₂','Boyle\'s law alone needs the temperature to stay the same.'),('B','V₁/T₁ = V₂/T₂','Charles\'s law alone needs the pressure to stay the same.')])),
  dict(hide='s16-cq',show=['s16-cv','s16-rule'],note='Students copy the cross-out card. P₁V₁/T₁ = P₂V₂/T₂. Cross out what stays the same: the T\'s leave Boyle\'s law, the P\'s Charles\'s law, the V\'s Gay-Lussac\'s law.'),
  dict(hide='s16-cv',show=['s16-sim','s16-row','s16-p1'],focus='s16-sim',note='Prediction: the bag goes to 80.0 kPa and −3 °C. Larger or smaller overall? Students write one word and a reason. Collect three; some will say smaller because it got colder.'),
  dict(hide=['s16-sim','s16-row'],show=['s16-cv2','s16-w','s16-w1'],note='Watch (the reading\'s we10). Solve it as a starting value times two ratios: V₂ = V₁ × (P₁/P₂) × (T₂/T₁).'),
  dict(show='s16-w2',note='V₂ = 4.00 L × (100.0/80.0) × (270.15/300.15). Both temperatures in kelvins: 27 °C = 300.15 K, −3 °C = 270.15 K.'),
  dict(show='s16-w3',note='Check each ratio\'s direction alone. Lower pressure outside: × 1.25, larger. Colder: × 0.90, smaller. A ratio upside down is the commonest error.'),
  dict(show='s16-w4',note='V₂ = 4.50 L: a little larger. The pressure won over the cold.'),
  dict(hide='s16-cv2',show=['s16-sim','s16-row','s16-p2'],stage='s16-sim:move',focus='s16-sim',note='The answer\'s picture: at 80.0 kPa and −3 °C, the bag fills 4.50 L. The prediction\'s answer: larger overall.')]))
# ---------- 17 tires in a blue norther (wide; two rule cards cover the picture; the tire over b11; the Watch covers it; the check alone;
# low29)
S.append(slide('s17','t-concept wide','Tires in a blue norther','The tire','Reading §7.4.3',f'''{cover('s17-cv',rulecard('s17-rule',['A federal standard, FMVSS No. 138, sets the warning light.',"The placard is the tire pressure on the car's door sticker.",'Below 75% of a 35 psi placard, 26.25 psi, the light must come on.'],tag='The warning light'),'rule')}
{cover('s17-cv1',rulecard('s17-rule2',["A gauge reads the pressure above the air's.",'At sea level, absolute pressure = gauge + 14.7 psi.','K = (°F − 32) × 5/9 + 273.15'],tag='Gauge, absolute and kelvins'),'rule')}
    {sim('s17-sim','tire','An illustrative night, not a recorded one: a car tire beside two chips, the time and temperature and the gauge reading, and a dashboard lamp, off; beside it a graph of the gauge reading in pounds per square inch from 4 PM to 6 AM, with a dashed line at the latest warning point, 26.25 psi. The tire filled to 35 psi at 4 PM cools through the night and reads 30.8 psi at 6 AM, above the line; then a tire filled to 29 psi falls to 25.3 psi, below the line, and the lamp lights.')}
{band('s17-row','b11',caps('s17',[('4 PM, 75 °F: the tire is filled to its 35 psi placard.','the tire'),('Will this full tire reach the dashed line by 6 AM?','predict'),
  ('By 6 AM, at 30 °F, the gauge reads 30.8 psi.','dawn'),('A tire filled to only 29 psi at 4 PM: 25.3 psi at dawn, warning on.','the answer picture')]),'s17-sim')}
{cover('s17-cv2',stepcard('s17-w','Watch',[(eqline('P₁ = 35 + 14.7 = 49.7 psi')+'; '+eqline('T₁ = 297.04 K')+'; '+eqline('T₂ = 272.04 K'),'the givens'),(eqline('P₂ = 49.7 psi × 272.04 K ÷ 297.04 K = 45.52 psi'),'the working'),
  (eqline('Gauge: 45.52 − 14.7 = 30.8 psi.'),'the gauge')],'watch'),'watch')}
{cover('s17-cq',check('s17','A warning light set at 26.25 psi is on after a norther. What does it show?',['The cold alone always lights the warning.','The tire was already low before the cold.','The sensor freezes.'],True,'B. A full tire stays above it, so this tire started low.','B',
  ['A full 35 psi tire reads about 30.8 psi at 30 °F, above the warning point.','Right. A full tire stays above it, so this tire started low.','The warning answers the pressure. The pressure falls with the kelvin temperature.']),'check','pcover pchk')}''',
 'The reading\'s §7.4.3: "Tires are a big part of the story. Since 2007, every new U.S. car has a tire-pressure warning. A federal safety standard, FMVSS No. 138, sets the rule. The warning must come on within 20 minutes of driving. It must come on once a tire falls below 75% of the placard. The placard is the pressure printed on the door sticker. For a 35 psi placard, that is 26.25 psi." The standard\'s table minimum (20 psi) is lower for this tire; a maker may light it sooner, so check the gauge. '
 '"A tire gauge reads gauge pressure, the pressure above the air\'s. Gas laws need absolute pressure: the gauge reading plus the air\'s 14.7 psi at sea level." The reading\'s night uses 14.7 psi. we1 (70 °F = 294.26 K) and we3 (30 °F = 272.04 K) are the conversions: K = (°F − 32) × 5/9 + 273.15. '
 'The Watch is the reading\'s we13. The rule of thumb, about 1 psi for each 10 °F (the GM bulletin; the U.S. Tire Manufacturers Association says 1 to 2 psi): the law gives about 0.9 psi with absolute pressures and 0.7 with the gauge alone (we17, we18; the bank\'s u74-r12). Ask u74-r11 aloud. '
 'The check is u74-s8, its stem and options cut; the bank\'s full stem: "After a norther, a warning light set at 26.25 psi is on at dawn. What does that show?"; its options: "The tire was already low before the cold: a full 35 psi tire stays above 26.25 psi at 30 °F." / "The cold alone always lights the warning." / "The sensor freezes in the cold." Its full feedback for the right option: "A tire filled to 30.0 psi or less at 75 °F reaches the warning point by dawn." (slide 18 works it). '
 'Slide 3\'s car: its tire was already low. A cold tire below its placard needs air either way. ' + mis(5),
 [dict(show=['s17-cv','s17-rule'],stage='s17-sim:pm35',note='Students copy the rule card. A federal standard, FMVSS No. 138, sets the warning light. The placard is the tire pressure printed on the car\'s door sticker. Below 75% of a 35 psi placard, 26.25 psi, the light must come on, within 20 minutes of driving.'),
  dict(hide='s17-cv',show=['s17-cv1','s17-rule2'],note='A tire gauge reads the pressure above the air\'s: gauge pressure. Gas laws need absolute pressure: at sea level, gauge + 14.7 psi. And kelvins from Fahrenheit: K = (°F − 32) × 5/9 + 273.15 (we1: 70 °F = 294.26 K; we3: 30 °F = 272.04 K).'),
  dict(hide='s17-cv1',show=['s17-sim','s17-row','s17-p0'],focus='s17-sim',note='An illustrative night, not a recorded one. 4 PM, 75 °F: the tire is filled to its 35 psi placard. The dashed line is the latest warning point, 26.25 psi.'),
  dict(show='s17-p1',note='Prediction: will this full tire reach the dashed line by 6 AM? Hands up for yes and no. Collect the reasons. Listen for "the cold always turns it on" (misconception 5).'),
  dict(show='s17-p2',stage='s17-sim:night35',note='The norther arrives. By 6 AM, at 30 °F, the gauge reads 30.8 psi: above the line. The prediction\'s answer: no. The warning stays off.'),
  dict(hide=['s17-sim','s17-row'],show=['s17-cv2','s17-w','s17-w1'],note='Watch (the reading\'s we13). The tire is close to rigid: Gay-Lussac\'s law. Absolute pressure: P₁ = 35 + 14.7 = 49.7 psi. Kelvins: T₁ = 297.04 K at 75 °F, T₂ = 272.04 K at 30 °F.'),
  dict(show='s17-w2',note='P₂ = 49.7 psi × 272.04 K ÷ 297.04 K = 45.52 psi, absolute. Colder in a fixed volume, so lower.'),
  dict(show='s17-w3',note='Back to the gauge: 45.52 − 14.7 = 30.8 psi. The rule of thumb, about 1 psi for each 10 °F: the law gives about 0.9 psi with absolute pressures.'),
  dict(hide='s17-cv2',show=['s17-cq','s17-check'],note='Hands up for A, B or C. Listen for "the cold alone lights it".'),
  ansframe('s17','B',ans_note('B','the tire was already low before the cold: a full 35 psi tire stays above 26.25 psi at 30 °F.',[('A','the cold alone always lights the warning','a tire at its 35 psi placard reads about 30.8 psi at 30 °F, above the warning point.'),('C','the sensor freezes','the warning answers the pressure; the pressure falls with the kelvin temperature.')])),
  dict(hide='s17-cq',show=['s17-sim','s17-row','s17-p3'],stage='s17-sim:low29',focus='s17-sim',note='The answer\'s picture: a tire filled to only 29 psi at 4 PM reads 25.3 psi at dawn, below the line: warning on. Slide 3\'s car had a tire like this, already low. A cold tire below its placard needs air either way.')]))
# ---------- 18 I do, we do, you do (t-example w58: the tire left, an accumulating column right; on the you do the picture steps back and
# the table takes the slide)
STEPS4 = ['Change every temperature to kelvins.','Make every pressure absolute.','Decide: should the answer be larger or smaller?','Use the law. Check that the answer moves that way.']
YD = [('1. Gas fills 300.0 mL at 22.0 °C. At what °C does it fill 360.0 mL?', f'T₂ = {GAP} K × {GAP} ÷ {GAP} = {GAP} K = {GAP} °C', '295.15 K × 360.0 ÷ 300.0 = 354.18 K = 81.0 °C'),
      ("2. Lesson 7.3's chip bag: 1.50 L at 101.1 kPa and 25 °C. If its film could stretch freely, what volume at 78.94 kPa and 10 °C?", f'V₂ = {GAP} L × ({GAP}/{GAP}) × ({GAP}/{GAP})', '1.50 L × (101.1/78.94) × (283.15/298.15) = 1.82 L'),
      ('3. A 35 psi tire cools from 70 °F to 60 °F. How far does its gauge fall?', f'Fall = 49.7 psi − {GAP}', '49.7 psi × 288.71 K ÷ 294.26 K = 48.76 psi: a fall of 0.94 psi')]
ydr = '\n'.join(f'        <tr><td><span class="yq">{q}</span><span class="yfa"><span class="yf" id="s18-f{k+1}">{f}</span><span class="slot ya" data-b="s18-a{k+1}" data-label="answer {k+1}">{a}</span></span></td></tr>' for k, (q, f, a) in enumerate(YD))
S.append(slide('s18','t-example w58','Gas laws in the norther: I do, we do, you do','Practice','Reading §7.4.2, §7.4.3',f'''    <div class="leftcol" id="s18-lc"><div class="stack">
      {sim('s18-sim','tire','The illustrative night again: the tire, its chips and the dashboard lamp above a graph of the gauge reading from 4 PM to 6 AM with the dashed warning line at 26.25 psi; then a tire filled to 30.0 psi at 4 PM, which ends at 26.25 psi at 6 AM, on the line, and the lamp lights.')}
    </div>{mcaps('s18-sim',[0],'s18-cap')}</div>
    <div class="col acc" id="s18-col">
      <div class="card stepscard" id="s18-steps" data-label="steps"><p class="tag">Steps</p><ol class="steps">
''' + '\n'.join(f'        <li><span class="k">{k+1}.</span><span>{b}</span></li>' for k, b in enumerate(STEPS4)) + f'''</ol></div>
      <div class="card ido" id="s18-i" data-label="I do"><p class="tag">I do: the warning point</p><ol class="isteps">
        <li id="s18-i1" data-label="I do: question">How low must the gauge read at 4 PM to reach 26.25 psi by 6 AM?</li>
        <li id="s18-i2">{eqline('P₂ = 26.25 + 14.7 = 40.95 psi')} absolute</li>
        <li id="s18-i3">{eqline('P₁ = 40.95 psi × 297.04 K ÷ 272.04 K = 44.71 psi')}</li>
        <li id="s18-i4" data-label="I do: answer">{eqline('Gauge: 44.71 − 14.7 = 30.0 psi.')} A tire 5 psi low reaches it by dawn.</li></ol></div>
      <div class="card ido" id="s18-w" data-label="we do"><p class="tag">We do: how cold?</p><ol class="isteps">
        <li id="s18-w1" data-label="we do: question">A tire at 35 psi and 70 °F: how cold must it get to read 26.25 psi?</li>
        <li id="s18-w2" data-label="ask first">Ask first: a lower pressure needs a colder tire.</li>
        <li id="s18-w3">{eqline('T₂ = 294.26 K × 40.95 psi ÷ 49.7 psi = 242.45 K')}</li>
        <li id="s18-w4" data-label="we do: answer">−23 °F: as cold as Texas's record low.</li></ol></div>
      <div class="ydw" id="s18-yd" data-label="you do">
        <div class="qrow" id="s18-yq"><div class="card" data-zoom="none"><p>Show each step with its units.</p></div><div class="timer"></div></div>
        <table class="tbl compact yd ydstack" id="s18-ydt" data-label="you do table"><tbody>
{ydr}
        </tbody></table>
      </div>
    </div>''',
 'The steps card is the reading\'s check message as steps: "Change every temperature to kelvins first, check that the pressures are absolute, then decide whether the answer should be larger or smaller." '
 'I do: the reading\'s we14 (the latest afternoon fill that still trips the warning): P₂ = 26.25 + 14.7 = 40.95 psi absolute; P₁ = 40.95 psi × 297.04 K ÷ 272.04 K = 44.71 psi; gauge 44.71 − 14.7 = 30.0 psi (30.01). Its check: "a tire already 5 psi under its placard". The picture\'s thr30 night starts at the exact threshold (30.0 psi on its 4 PM chip) and ends at 26.25 psi, at the warning point, and its lamp lights. '
 'We do: the reading\'s we15: T₂ = 294.26 K × 40.95 psi ÷ 49.7 psi = 242.45 K; (242.45 − 273.15) × 9/5 + 32 = −23.3 °F. Its check: "Tulia in 1899 and Seminole in 1933" (Texas\'s record low, −23 °F); "the cold alone does not light the warning for a full tire". '
 'You do: row 1 is the reading\'s we6 ("a volume 20% larger needs a kelvin temperature 20% higher, not a Celsius one"); row 2 is we11, Lesson 7.3\'s chip bag, "if the film could stretch freely" ("still more than the film\'s 1.65 L, so the bag stays taut"; the bank\'s u74-r10 wrong answers: 2.02 L, upside down; 1.92 L, one temperature only); row 3 is we16 ("close to the rule\'s 1 psi"). '
 'On the you do the picture steps back and the table takes the slide. While circulating, check the kelvins and the absolute pressures first.',
 [dict(show='s18-steps',stage='s18-sim:pm35',focus='s18-steps',note='The steps of every task today: kelvins first, absolute pressures, decide larger or smaller, then use the law and check the direction.'),
  dict(hide='s18-steps',show=['s18-i','s18-i1'],stage='s18-sim:pm35',focus='s18-sim',note='I do (the reading\'s we14): how low must the gauge read at 4 PM to reach 26.25 psi by 6 AM? The tire on the left is filled to 35 psi; this one is lower. Think aloud: kelvins first, 297.04 K and 272.04 K.'),
  dict(show='s18-i2',stage='s18-sim:pm35',note='Absolute pressure: the warning point 26.25 psi plus the air\'s 14.7 psi = 40.95 psi absolute.'),
  dict(show='s18-i3',note='Work backward: the 4 PM pressure is larger, so multiply by 297.04 K ÷ 272.04 K. P₁ = 44.71 psi, absolute.'),
  dict(show='s18-i4',note='Gauge: 44.71 − 14.7 = 30.0 psi. A tire 5 psi under its 35 psi placard reaches the warning point by dawn.'),
  dict(stage='s18-sim:thr30',label='the I do night',note='The I do\'s answer picture: a tire filled to 30.0 psi at 4 PM ends at 26.25 psi at 6 AM, on the line, and the lamp lights.'),
  dict(hide='s18-i',show=['s18-w','s18-w1'],note='We do (the reading\'s we15): a tire at 35 psi and 70 °F: how cold must it get to read 26.25 psi? Students say each step before the press.'),
  dict(show='s18-w2',note='Ask first: a lower pressure needs a colder tire. So T₂ is below 294.26 K.'),
  dict(show='s18-w3',note='Absolute pressures: 26.25 + 14.7 = 40.95 psi and 35 + 14.7 = 49.7 psi. T₂ = 294.26 K × 40.95 psi ÷ 49.7 psi = 242.45 K.'),
  dict(show='s18-w4',note='That is −23 °F ((242.45 − 273.15) × 9/5 + 32 = −23.3 °F), as cold as Texas\'s record low: Tulia in 1899 and Seminole in 1933. The cold alone does not light the warning for a full tire.'),
  dict(hide=['s18-lc','s18-steps','s18-i','s18-w'],show=['s18-yd','s18-yq','s18-ydt','s18-f1','s18-f2','s18-f3'],cls={'s18':'yd'},timer=240,label='you do, 4 min',note='You do: three tasks in the notebook, one per row, each with its frame. Four minutes of silent work. Circulate: kelvins first, absolute pressures, then the direction.'),
  dict(show='s18-a1',hide='s18-f1',note='295.15 K × 360.0 ÷ 300.0 = 354.18 K = 81.0 °C. A volume 20% larger needs a kelvin temperature 20% higher, not a Celsius one.'),
  dict(show='s18-a2',hide='s18-f2',note='1.50 L × (101.1/78.94) × (283.15/298.15) = 1.82 L: still more than the film\'s 1.65 L, so the bag stays taut. The bank\'s wrong answers: 2.02 L (a ratio upside down) and 1.92 L (one temperature only).'),
  dict(show='s18-a3',hide='s18-f3',note='70 °F = 294.26 K, 60 °F = 288.71 K. 49.7 psi × 288.71 K ÷ 294.26 K = 48.76 psi: a fall of 0.94 psi, close to the rule\'s 1 psi.')]))
# ---------- 19 checkpoint routine
steps = [('Think · 30 s','alone, no talking'),('Talk · 60 s','tell your partner, then listen'),('Write · 90 s','use the sentence frames'),('Self-check','Did you say what the particles do: harder, more frequent hits?'),('Compare','read the sample and fix one line')]
sr = '\n'.join(f'        <li id="s19-s{k+1}"><b class="lbl">{a}</b><span>{b}</span></li>' for k, (a, b) in enumerate(steps))
S.append(slide('s19','t-routine','Checkpoint routine','Checkpoint','Objectives 7.4.1 to 7.4.3',f'''    <div class="card prompt"><p>Each checkpoint uses five steps.</p></div>
    {rail('s19')}
    <ol class="steprows">
{sr}
    </ol>''',
 'Routine for slides 20 to 22: think 30 s, talk 60 s, write 90 s, self-check, compare, as 7.1. The self-check adds the thread: "Did you say what the particles do: harder, more frequent hits?"',
 [dict(note='Explain that the routine repeats for each question.')]+
 [dict(cls=dict([(f's19-r{j+1}','done') for j in range(k)]+[(f's19-s{j+1}','') for j in range(k)]+[(f's19-r{k+1}','now'),(f's19-s{k+1}','now')]),label=['think','talk','write','self-check','compare'][k],note=n) for k,n in enumerate(['Think: silent, no pencils.','Talk: partner A first, then partner B.','Write: the sentence frames and word bank stay on screen.','Self-check: tick each criterion you met. Did you say what the particles do: harder, more frequent hits?','Compare: read the sample answer and fix one line.'])]))
# ---------- 20 to 22 checkpoints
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
          dict(show=f'{p}-check',cls={f'{p}-r3':'done',f'{p}-r4':'now'},note='Students tick each criterion they met and fix one line. Did they say what the particles do: harder, more frequent hits? ' + notes[2]),
          dict(show=f'{p}-sample',hide=f'{p}-pr',cls={f'{p}-r4':'done',f'{p}-r5':'now'},note='The question steps back for the sample (the 35-word budget). ' + notes[1])]
    return slide(sid,'t-routine',title,'Checkpoint',ref,body,'Routine: think 30 s, talk 60 s, write 90 s, self-check, compare. The question stays on screen until the sample.',fr)
S.append(checkpoint('s20','Checkpoint 1','Objective 7.4.1',
  'A student says a warmed gas expands because its particles get bigger. Explain the error.',
  'Read the question. What do heated particles do?',
  [f'Heated, the particles keep their {GAP}.',f'They move {GAP}, so they hit harder and more often.',f'A free piston moves out until the pressure is {GAP}.'],
  ['size','faster','back where it started','bigger','heavier'],
  ['the particles keep their size?','faster: harder, more frequent hits?','out until the pressure is back?'],
  'Heated, the particles keep their size. They move faster, so they hit harder and more often. A free piston moves out until the pressure is back where it started.',
  ['Read the prompt aloud. Ask: on slide 6, did the particles grow?','Compare with the sample. Reading §7.4.1: "The particles do not grow. Only their speeds change." Warmer particles hit the walls harder and more often; a free piston or balloon moves out until the pressure is back where it began, so the gas fills more space (slide 6).',
   'The criteria in full: the particles keep their size; warmer particles move faster and hit the walls harder and more often; a free piston or balloon moves out until the pressure is back where it began, so the gas fills more space.'],
  '"the gas gets lighter", "heat fills the space" (the bank\'s u74-r1 wrong options; ' + mis(1) + ')'))
S.append(checkpoint('s21','Checkpoint 2','Objective 7.4.2',
  'A student says gas at 20 °C fills twice the volume it filled at 10 °C. Explain the error.',
  'Read the question. Which scale goes in a gas-law ratio?',
  [f'Gas laws need the {GAP} scale, which starts at absolute zero.',f'10 °C is {GAP} K, and 20 °C is {GAP} K.',f'So the volume grows only about {GAP}.'],
  ['Kelvin','283.15','293.15','3.5%','Celsius','twice'],
  ['Celsius values cannot go in a ratio?','in kelvins, 283.15 K and 293.15 K?','a factor of 1.035, about 3.5%?'],
  'Gas laws need the Kelvin scale, which starts at absolute zero. 10 °C is 283.15 K, and 20 °C is 293.15 K. So the volume grows only about 3.5%.',
  ['Read the prompt aloud. Ask: on slide 9, where does the Kelvin scale start?','Compare with the sample. 0 °C is not the zero of temperature, so Celsius values cannot go in a ratio (the bank\'s u74-r6). 293.15 K ÷ 283.15 K = 1.035, about 3.5% (slide 9\'s Finish it).',
   'The criteria in full: 0 °C is not the zero of temperature, so Celsius values cannot go in a ratio; in kelvins the temperatures are 283.15 K and 293.15 K; the volume grows by the factor 1.035, about 3.5%.'],
  '"just double it", "20 is twice 10" (' + mis(2) + ' ' + mis(3) + ')'))
S.append(checkpoint('s22','Checkpoint 3','Objective 7.4.3',
  "A student finds the soft bag's volume: <span class=\"eqz\">4.00 L × (80.0/100.0)&nbsp;× (270.15/300.15) = 2.88 L.</span> Explain the error.",
  'Read the question. Which way should each ratio move the volume?',
  [f'A lower pressure outside lets the gas {GAP}, so that ratio is more than 1.',f'Cooling {GAP} the gas, so the temperature ratio is less than 1.',f'So V₂ = 4.00 L × (100.0/80.0) × (270.15/300.15) = {GAP}.'],
  ['grow','shrinks','4.50 L','2.88 L','kelvins'],
  ['the pressure ratio was upside down?','lower pressure: 100.0/80.0 = 1.25, larger?','colder: × 0.90, smaller; 4.50 L?'],
  'A lower pressure outside lets the gas grow, so that ratio is more than 1. Cooling shrinks the gas, so the temperature ratio is less than 1. So V₂ = 4.00 L × (100.0/80.0) × (270.15/300.15) = 4.50 L.',
  ['Read the prompt aloud. Ask: on slide 16, did the bag get larger or smaller?','Compare with the sample. The reading: "Check each ratio\'s direction alone." "A ratio upside down is the commonest error." The pressure ratio is 100.0/80.0 = 1.25; the temperature ratio 270.15/300.15 = 0.90; the answer 4.50 L (slide 16\'s Watch).',
   'The criteria in full: the pressure ratio is upside down; a lower pressure lets the gas grow, so its ratio is 100.0/80.0 = 1.25; the colder temperature shrinks it, 0.90; the answer is 4.50 L.'],
  '"both ratios go down because it got colder", "put the bigger number on top" (the reading\'s "A ratio upside down is the commonest error").'))
# ---------- 23 predictions and exit ticket
def pa(p, n, q, letter, right, reason, lab, extra=''):
    # the slide-4 stem is said, not shown (q=None): each answer card stays inside the 35-word budget with the hands-up line
    qp = f'<p class="q">{q}</p>' if q else ''
    return f'''      <div class="card check done" id="{p}" data-label="{lab}" data-mode="none"><p class="tag">Question {n}</p>{qp}<ol class="opts" data-lay="row"><li class="opt right"><b>{letter}</b><span>{right}</span></li></ol>{extra}<p class="reason">{reason}</p></div>'''
SELF = ['slower particles, softer and fewer hits',"a near-rigid tire: Gay-Lussac's law",'30.8 psi stays above 26.25 psi','a warning means already low']
BANK23 = ['kelvins','absolute pressure',"Gay-Lussac's law",'average kinetic energy','collisions','placard','26.25 psi','already low']
SAMP = [('Sample: the particles','When the norther cools a tire, its particles slow down. They hit the walls less hard and less often.'),
        ('Sample: the law',"The tire's volume hardly changes, so its pressure falls with the kelvin temperature. Gay-Lussac's law shows a full 35 psi tire still reads 30.8 psi at 30 °F."),
        ('Sample: the light','That is above 26.25 psi. With the light set there, a warning means the tire was already low.')]
S.append(slide('s23','t-routine t-exit','Predictions and exit ticket','Exit ticket','Objectives 7.4.1 to 7.4.3',f'''    <div class="stack">
      <div class="phaseA" id="s23-A" data-label="answers">
        <div class="stack">
{pa('s23-p1',1,None,'C',QO1[2],'The particles stay the same size. They hit harder and more often.','answer 1')}
{pa('s23-p2',2,None,'A',QO2[0],'In kelvins: 293.15 K and 283.15 K, only about 3.5% apart.','answer 2')}
{pa('s23-p3',3,None,'B',QO3[1],'A 35 psi tire at 75 °F reads about 30.8 psi at 30 °F.','answer 3')}
        </div>
        <p class="handsup">Hands up if you predicted this.</p>
      </div>
      <div class="phaseB" id="s23-B" data-label="exit ticket">
        <div class="card prompt reg dq"><p>{DQ}</p></div>
        <ol class="rail"><li id="s23-r1">Read</li><li id="s23-r2">Write</li><li id="s23-r3">Self-check</li><li id="s23-r4">Sample</li></ol>
        <div class="rt-main">
          <div class="acc">
            <div class="card phase" id="s23-fr" data-label="the starters"><p class="tag">Write: claim, evidence, reasoning</p><ol class="frames">
              <li>When the norther cools a tire, its particles {GAP}.</li>
              <li>The tire's volume hardly changes, so its pressure {GAP}.</li>
              <li>Gay-Lussac's law with kelvins and absolute pressure shows {GAP}.</li>
              <li>A warning light at dawn means {GAP}.</li>
            </ol>
            <p class="bank" id="s23-bank"><b>Word bank:</b> ''' + ' '.join(f'<span>{b}</span>' for b in BANK23[:4]) + f'''</p>
            <p class="bank bank2" id="s23-bank2">''' + ' '.join(f'<span>{b}</span>' for b in BANK23[4:]) + f'''</p></div>
            <div class="card" id="s23-check" data-label="self-check"><p class="tag">Self-check: did you write</p><p class="chips">{''.join(f'<span class="chip"><span class="line">{c}</span></span>' for c in SELF)}</p></div>
''' + '\n'.join(f'            <div class="card reg" id="s23-s{k+1}" data-label={js(t.lower())}><p class="tag">{t}</p><p>{x}</p></div>' for k, (t, x) in enumerate(SAMP)) + '''
          </div>
          <div class="timer"></div>
        </div>
      </div>
    </div>''',
 'Predictions from slide 4 come back first; students check their letters. The slide-4 stems are said, not shown (the 35-word budget). Each reason is the anticipation guide\'s own feedback, cut. '
 'Then the CER exit ticket on the driving question, which stays on screen throughout. The four starters and the word bank are the reading\'s (its Summarize; SEP 3(A)). '
 'The criteria: claim, the cold alone does not light the warning for a full tire, so a warning at the standard\'s point means the tire was already low; evidence, 35 psi at 75 °F becomes 30.8 psi at 30 °F, the warning point is 26.25 psi, and a tire at 30.0 psi or less at 4 PM reaches it; reasoning, a near-rigid tire follows Gay-Lussac\'s law, with kelvins and absolute pressures, and slower particles hit less hard and less often. '
 'Some cars warn sooner than the standard requires, so check the gauge. Collect the exit tickets.',
 [dict(show=['s23-A','s23-p1'],note='Question 1 again (said): heat a gas; what happens to its particles? Answer: C, they move faster. The particles stay the same size; they hit harder and more often (slide 6). Hands up if you predicted it. Compare with the counts from slide 4.'),
  dict(hide='s23-p1',show='s23-p2',note='Question 2 again (said): the same gas at 20 °C and at 10 °C; how much more average kinetic energy at 20 °C? Answer: A, about 3.5% more. In kelvins: 293.15 K and 283.15 K, only about 3.5% apart (slide 9).'),
  dict(hide='s23-p2',show='s23-p3',note='Question 3 again (said): a full tire cools from 75 °F to 30 °F; does the warning come on? Answer: B, no, it stays above the warning point. A 35 psi tire at 75 °F reads about 30.8 psi at 30 °F (slide 17).'),
  dict(hide='s23-A',show=['s23-B','s23-fr'],cls={'s23-r1':'now'},note='Exit ticket on the driving question. Read the four starters aloud: the particles, the pressure, the law, the light. The word bank stays up.'),
  dict(cls={'s23-r1':'done','s23-r2':'now'},timer=180,label='write 3 min',note='Three minutes of writing. Circulate: kelvins and absolute pressures in the evidence; what the particles do in the reasoning.'),
  dict(show='s23-check',cls={'s23-r2':'done','s23-r3':'now'},note='Self-check with the four chips: slower particles, softer and fewer hits; a near-rigid tire, Gay-Lussac\'s law; 30.8 psi stays above 26.25 psi; a warning means already low.'),
  dict(hide='s23-check',show='s23-s1',cls={'s23-r3':'done','s23-r4':'now'},note='Compare with the sample, one part per press. The particles: they slow down and hit the walls less hard and less often.'),
  dict(hide='s23-s1',show='s23-s2',note='The law: the volume hardly changes, so the pressure falls with the kelvin temperature. A full 35 psi tire still reads 30.8 psi at 30 °F.'),
  dict(hide='s23-s2',show='s23-s3',note='The light: 30.8 psi is above 26.25 psi, so with the light set there a warning means the tire was already low. Collect the tickets.')]))
# ---------- 24 rate your learning
T = [(a, b, c) for (a, b), c in zip(ICAN, ['slides 6, 7','slides 8 to 11','slides 12, 13, 16, 17'])]
rt = '\n'.join(f'        <li id="s24-t{k+1}"><span><b class="mono lbl">{a}</b> {b}</span><span class="rev small">Review: {c}</span></li>' for k, (a, b, c) in enumerate(T))
S.append(slide('s24','t-routine','Rate your learning','Reflect','All objectives',f'''    <div class="scale lbl"><span>1 finger: not yet</span><span>2 fingers: almost</span><span>3 fingers: I can teach it</span></div>
    <p class="tag">I can</p>
    <ol class="rate">
{rt}
    </ol>''',
 'Fingers 1 to 3 for each target. Students below 3 revisit the review slides named on the right, then the missions.',
 [dict(note='Explain the scale: 1 not yet, 2 almost, 3 I can teach it.')]+
 [dict(cls=dict([(f's24-t{j+1}','') for j in range(k)]+[(f's24-t{k+1}','now')]),label=f'target {k+1}',note=f'Fingers for target 7.4.{k+1}. Note who shows 1 and point to the review slides.') for k in range(3)]))
# ---------- 25 next
S.append(slide('s25','t-summary tnext','Next','Next','Missions 7.4',f'''    <div class="mrow m3">
      <div class="mission card">{use('ic-m1','Icon: four water baths, each warmer than the last','',vb='0 0 160 120')}<b>Four baths</b><span>4 tasks</span></div>
      <div class="mission card">{use('ic-m2','Icon: a balloon and a rigid tank with a pressure dial','',vb='0 0 160 120')}<b>Charles and Gay-Lussac</b><span>4 cases</span></div>
      <div class="mission card">{use('ic-m3','Icon: a car tire under a crescent moon','',vb='0 0 160 120')}<b>A night in a norther</b><span>4 tasks</span></div>
    </div>
    <div class="card"><p class="big">Next: Lesson 7.5 adds the amount of gas, in the ideal gas law.</p></div>''',
 'Missions for Lesson 7.4 (the blueprint): Four baths (4 tasks beside the bath model: V/T, the slope, absolute zero by extrapolation, a prediction for boiling water), Charles and Gay-Lussac (4 cases: A balloon taken outside; A rigid tank in the sun; A bike tire in the sun; Everything changes at once), A night in a norther (4 tasks beside the tire model: two overnight readings, the highest afternoon reading that still trips the warning, how cold a full tire would have to get). '
 'The reading\'s Next: "Missions for Lesson 7.4: Four baths, Charles and Gay-Lussac, and A night in a norther. Lesson 7.5 then adds the amount of gas, in the ideal gas law." (shortened to one line). The missions fill the rest of period 2, about 10 minutes.',
 [dict(note='Point to the three missions. Next: Lesson 7.5 adds the amount of gas, in the ideal gas law.')]))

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
assert len(S) == 25, len(S)
open(OUT, 'w', encoding='utf-8').write(html)
# budget.json: each slide's minutes, the sum of its frames' t (B11)
BUD = {k: round(sum(v), 3) for k, v in TIMES.items()}
open(os.path.join(os.path.dirname(__file__), 'budget.json'), 'w', encoding='utf-8').write(json.dumps(BUD) + '\n')
P1, P2 = sum(BUD[f's{i:02d}'] for i in range(1, 15)), sum(BUD[f's{i:02d}'] for i in range(15, 26))
assert abs(P1 - 43.75) < 1e-9 and abs(P2 - 37.5) < 1e-9, (P1, P2)
# the checks' word counts (for the report), to a path outside the repo when asked
if os.environ.get('CHECKS74'): open(os.environ['CHECKS74'], 'w', encoding='utf-8').write(json.dumps(CHECKS, indent=1) + '\n')
print('slides:', len(S))
