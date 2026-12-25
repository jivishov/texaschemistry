# Generates slides.html: the 26 slides of Lesson 11.1, The nucleus and its stability (workshop/plan/11-1.md revision 2 as amended at review
# 01 part A, section 5; brief 01 section B). Run by build.py 11 1. Helpers copied and adapted from parts/lessons/7-4/gen_slides.py (7.4's
# pattern, itself 7.1's; lessons never import each other).
# Each animation is placed only in the rooms the scratch bench proved for its stage (gen_scratch.py ROOMS): the hook (slide 2); the launch
# with its band (slide 3); a wide concept slide's picture over its band b11 (one caption row and the model caption: slides 6, 7, 10, 11,
# 14 to 18; slide 11's second host the same); the nucleus beside slide 9's 600 px side column, which stops above the band b11 (its first
# frame in the full room); slide 12's summary column (the review table's 600 px column right); slide 19's example column (58 : 42). A
# card, a rule card, a prediction with no picture or a check covers the picture area (pcover; a check pchk), one at a time, as 7.4 covered
# its pictures; beside the nucleus a card stands in the side column.
import json, os, re, html as H
OUT = os.path.join(os.path.dirname(__file__), 'slides.html')
def js(v): return json.dumps(v, ensure_ascii=False)
# minutes per frame (RULES 9: about 0.25 per reveal, a check and a rule card about a minute each, timers at least their minutes): the
# frame minutes plan section 5 lists, in order; budget.json holds the sums (period 1 40, period 2 46)
TIMES = {
 's01':[0.5], 's02':[0.25,0.5,0.25,0.5,0.25,0.5], 's03':[0.25,0.5,0.25,0.5,0.25,0.5,1.0], 's04':[0.5,0.75,0.75], 's05':[0.5,0.75,0.75,0.75,0.5],
 's06':[0.25,1.0,0.5,1.0,0.25,0.25], 's07':[0.25,1.0,0.5,1.0,0.25,0.25], 's08':[0.5,0.25,0.25,0.25,0.25,0.5,0.25,0.5,1.0,0.5],
 's09':[0.25,1.0,0.25,0.25,0.25,0.25,0.5,0.25,1.0,0.5,0.5,0.5,0.25], 's10':[0.25,0.5,0.25,1.0,0.5,1.0,0.25],
 's11':[0.25,0.25,0.5,0.25,1.0,0.5,1.0,0.25,0.25,0.5], 's12':[0.25,0.25,0.25,0.25,0.25,0.5,1.5,0.5],
 's13':[0.25,1.5,0.25,0.25,0.25], 's14':[0.25,0.5,0.25,0.25,1.0,0.5,1.0,0.25], 's15':[1.0,0.25,0.25,0.25,0.5,0.25,0.5,0.25,0.25,0.25],
 's16':[0.5,1.0,0.25,1.0,0.5,0.25,0.5], 's17':[1.0,0.5,0.25,0.25,0.5,0.5], 's18':[0.25,0.5,0.25,0.25,1.0,0.5,1.0],
 's19':[0.5]+[0.25]*8+[4.0]+[0.25]*3, 's20':[1.0], 's21':[0.2,0.5,1,1.5,0.025,0.025], 's22':[0.2,0.5,1,1.5,0.025,0.025], 's23':[0.2,0.5,1,1.5,0.025,0.025],
 's24':[0.5,0.25,0.25,0.5,3,0.25,0.25,0.25,0.25], 's25':[1.0], 's26':[0.5]}
NOTES_ALL = {}
def frames(sid, fr):
    assert len(TIMES[sid]) == len(fr), (sid, len(TIMES[sid]), len(fr))
    for f, t in zip(fr, TIMES[sid]): f['t'] = t
    # the runtime's cue names the next frame by its first shown block's data-label: containers (hosts, bands, covers, the side column)
    # go after the block the frame is about
    for f in fr:
        if isinstance(f.get('show'), list):
            f['show'] = sorted(f['show'], key=lambda i: bool(re.search(r'-(sim\d?|row\w?|side|cv\d?|cq|col)$', i)))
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
# number after it; then the exponents as <sup> (7.4's nb_text and sup_text)
SUPD = '⁰¹²³⁴⁵⁶⁷⁸⁹⁻'
UNITS = r'kJ|MeV|fm|m|days|years|hours|minutes|billion|times|protons|neutrons|nucleons|pairs|stable|of'
def nb_text(t):
    t = re.sub(rf'([\d{SUPD}]\.?) ({UNITS})(?![\w/²³-])', r'\1&nbsp;\2', t)
    t = re.sub(r'(\S) ([÷×−=+→]) ([\d(√∛−A-Z])', r'\1&nbsp;\2&nbsp;\3', t)
    return t
def sup_text(t):
    return re.sub(f'[{SUPD}]+', lambda m: '<sup>' + m.group(0).translate(str.maketrans('⁰¹²³⁴⁵⁶⁷⁸⁹⁻', '0123456789−')) + '</sup>', t)
# "N = A − Z" never breaks (review 01, F2): in student text a no-wrap span, in a feedback attribute non-breaking spaces
NAZ = re.compile(r'N(?: |&nbsp;)=(?: |&nbsp;)A(?: |&nbsp;)−(?: |&nbsp;)Z')
def naz_span(t):
    return NAZ.sub('<span class="nw">N&nbsp;=&nbsp;A&nbsp;−&nbsp;Z</span>', t)
def naz_nb(t):
    return NAZ.sub('N&nbsp;=&nbsp;A&nbsp;−&nbsp;Z', t)
def nb_html(h):
    out, skip = [], 0
    for part in re.split(r'(<[^>]+>)', h):
        if part.startswith('<'):
            if re.match(r'<(script|aside|svg|style)\b', part): skip += 1
            elif re.match(r'</(script|aside|svg|style)>', part): skip -= 1
            part = re.sub(r'data-fb="([^"]*)"', lambda m: 'data-fb="' + naz_nb(nb_text(m.group(1))) + '"', part)
            out.append(part)
        else:
            out.append(part if skip else naz_span(sup_text(nb_text(part))))
    return ''.join(out)
# a write-frame blank keeps its punctuation (6.1)
def gapkeep(h):
    return re.sub(r'<span class="gap"></span>([.,;:?!)])', r'<span class="gapk"><span class="gap"></span>\1</span>', h)
# a working on screen breaks only right after its "=" (the teacher's equation rule): each piece up to and with its "=" a no-wrap span
def eqline(s):
    parts = s.replace('N = A − Z', 'N\x01A − Z').split(' = ')
    return ' '.join(f'<span class="nw">{p}{" =" if k < len(parts) - 1 else ""}</span>'.replace('\x01', ' = ') for k, p in enumerate(parts))
def slide(sid, cls, title, sec, ref, body, notes, fr):
    per = '1' if int(sid[1:]) <= 12 else '2'
    body = gapkeep(nb_html(body))
    NOTES_ALL.setdefault(sid, []).append(notes)
    BODY[sid] = body; TITLE[sid] = title
    return f'''<section class="slide {cls}" id="{sid}" data-period="{per}" data-title="{title}" data-sec="{sec}" data-ref="{ref}">
  <h2>{title}</h2>
  <div class="body">
{body}
  </div>
  <aside class="notes">{notes}</aside>
  {frames(sid, fr)}
</section>
'''
BODY, TITLE = {}, {}
# as the readability audit counts: tokens with a letter
def words(t): return len([w for w in re.sub(r'<[^>]+>', ' ', t).split() if re.search(r'[A-Za-z]', w)])
def optli(p, opts, right, fb):
    out = ''
    for l, t, f in zip('ABCD', opts, fb or [None] * 4):
        g = f' data-ok="{1 if l == right else 0}" data-fb="{H.escape(f, quote=True)}"' if f is not None else ''
        out += f'<li class="opt" id="{p}-{l.lower()}"{g}><b>{l}</b><span>{t}</span></li>'
    return out
CHECKS = {}
def check(p, q, opts, col, ans, right, fb, src):
    # the plan marks every option list "one row" (col False) or "stacked" (col True); fb: one feedback line per option (the bank's, cut;
    # the right one is its reason, "Right." first). The check frame stays inside the 35-word budget; the answer frame too, the stem
    # stepping back (7.4's)
    L = 'col' if col else 'row'
    nq, no, na = words(q), sum(words(o) for o in opts), words(ans)
    assert nq + no <= 35, (p, nq + no)
    assert no + na <= 35, (p, no + na)
    CHECKS[p] = dict(src=src, right=right, col=col, q=q, opts=opts, ans=ans, fb=fb, check_words=nq + no, answer_words=no + na)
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
    # the answer frame (7.4's): the question steps back, the marked option and the reason line stay
    return dict(show=f'{p}-ans', hide=f'{p}-q', cls={f'{p}-{right.lower()}': 'right', f'{p}-check': 'done'}, note=note)
def use(i, label, cls='', vb='0 0 120 100'):
    return f'<svg class="{cls}" viewBox="{vb}" role="img" aria-label="{label}"><use href="#{i}"/></svg>'
def card(i, tag, text, lab, cls='', extra=''):
    return f'      <div class="card{(" " + cls) if cls else ""}" id="{i}" data-label="{lab}"><p class="tag">{tag}</p>{text}{extra}</div>'
def ps(lines): return ''.join(f'<p>{t}</p>' for t in lines)
def rail(p, names=('Think','Talk','Write','Self-check','Compare')):
    return '<ol class="rail">' + ''.join(f'<li id="{p}-r{k+1}">{t}</li>' for k, t in enumerate(names)) + '</ol>'
def sim(sid, name, label, extra=''):
    return f'<div class="sim{extra}" id="{sid}" data-sim="{name}" aria-label="{label}"></div>'
def ans_note(right, reason, wrong):
    # the answer frame's note: the right option and its reason, then each wrong option with its feedback (the cut fourth option last)
    return f'{right} is right: {reason} ' + ' '.join(f'{l} ({o}): {f}' for l, o, f in wrong)
# the model captions (B6): labels in the band (34 px, --muted, .lbl: outside the prose budget), filled by the animation itself
# (sims-111 captions(): p.simcap[data-cap][data-k]); a zoom unit of its own
def mcaps(host, ks, i):
    return ''.join(f'<p class="simcap lbl" id="{i}-m{k}" data-cap="{host}" data-k="{k}" data-label="model caption" data-zoom="caption"></p>' for k in ks)
def band(bid, cls, caps=(), host=None, ks=(0,)):
    # a band under a wide slide's picture, as the bench built it (gen_scratch.py): the frame's caption row (44 px, or 40 px with c40),
    # then the model caption (34 px)
    cs = ''.join(f'\n      <p class="caprow{(" " + c) if c else ""}" id="{i}" data-label={js(lab)}>{t}</p>' for i, t, lab, c in caps)
    st = f'<div class="stack">{cs}\n    </div>' if caps else '<div class="stack"></div>'
    ms = mcaps(host, ks, bid) if host else ''
    return f'''    <div class="ptrow rows {cls}" id="{bid}" data-label="caption">{st}{ms}</div>'''
def caps(p, rows, start=0):
    # rows: (text, label) or (text, label, class); a row longer than 60 characters is set at 40 px (c40) so it keeps one line
    out = []
    for k, r in enumerate(rows):
        c = r[2] if len(r) > 2 else ('c40' if len(re.sub(r'<[^>]+>', '', r[0])) > 60 else '')
        out.append((f'{p}-p{k+start}', r[0], r[1], c))
    return out
def cover(i, inner, lab, cls='pcover'):
    return f'    <div class="{cls}" id="{i}" data-label="{lab}">{inner}</div>'
def bigcard(i, lines, lab, cls='prompt reg', tag=None):
    t = f'<p class="tag">{tag}</p>' if tag else ''
    return f'<div class="card {cls}" id="{i}" data-label="{lab}">{t}' + ''.join(f'<p class="big">{x}</p>' for x in lines) + '</div>'
def rulecard(i, lines, tag='Rule', cls='', lab='rule'):
    return f'<div class="card rule reg{(" " + cls) if cls else ""}" id="{i}" data-label="{lab}"><p class="tag">{tag}</p>' + ''.join(f'<p class="big">{t}</p>' for t in lines) + '</div>'
def stepcard(i, tag, lines, lab, cls='', head=None):
    # a Watch, Finish-it or On-your-own card: an optional heading line, then one line per press (each its own block)
    hd = f'<p class="wq" id="{i}-q" data-label={js(head[1])}>{head[0]}</p>' if head else ''
    ls = ''.join(f'<li id="{i}{k+1}" data-label={js(l)}>{t}</li>' for k, (t, l) in enumerate(lines))
    return f'<div class="card steps4 reg{(" " + cls) if cls else ""}" id="{i}" data-label="{lab}"><p class="tag">{tag}</p>{hd}<ol class="wsteps">{ls}</ol></div>'
GAP = '<span class="gap"></span>'
def bank(xs): return '<p class="bank"><b>Word bank:</b> ' + ' '.join(f'<span>{b}</span>' for b in xs) + '</p>'
# a nuclide symbol in text, the page's own markup (U2.nuc.isoHTML): mass number over atomic number, left of the symbol
def isn(A, Z, s): return f'<span class="isn" role="img" aria-label="{s}, mass number {A}, atomic number {Z}"><span class="isn-az"><span>{A}</span><span>{Z}</span></span><span class="isn-s">{s}</span></span>'
# the lesson sheet's misconceptions and their corrections (the blueprint's words), for the notes
MIS = {1: ('"When a radioactive atom decays, it is still the same element afterward."', '"A decay can change the number of protons. Iodine-131 becomes xenon-131 when a neutron in its nucleus turns into a proton."'),
       2: ('"Heating a radioactive sample makes its nuclei decay much faster."', '"Heating, cooling, squeezing or bonding the atom changes a decay rate very little."'),
       3: ('"A stable nucleus always has equal numbers of protons and neutrons."', '"Light stable nuclei do, but heavier ones have more neutrons: lead-208 has 82 protons and 126 neutrons."'),
       4: ('"Neutrons cancel the charge of the protons."', '"Neutrons have no charge. They help because they add the strong force\'s attraction without adding any push."'),
       5: ('"Every unstable nucleus becomes stable by sending out an electron."', '"Below the band, beta decay would add yet another proton and move the nuclide farther from the band."'),
       6: ('"Every element has at least one stable isotope."', '"No element beyond lead has one, and neither do technetium and promethium."')}
def mis(n): return f'Misconception {n} (the lesson sheet): {MIS[n][0]} Its correction: {MIS[n][1]}'
# the word, legend and mission icons (lesson sprite, new; the four clicker keys as 7.4's). Colors as the legend and plan section 3:
# protons --prot with "+", neutrons --neut, the pull --pull (solid), the push --prot (dashed), stable cells --ink; every disc outlined --ink
def P(x, y, r=13): return f'<circle cx="{x}" cy="{y}" r="{r}" class="f-prot k-ink" stroke-width="3"/><path d="M{x-6} {y}h12M{x} {y-6}v12" class="k-onprot" stroke-width="3"/>'
def N(x, y, r=13): return f'<circle cx="{x}" cy="{y}" r="{r}" class="f-neut k-ink" stroke-width="3"/>'
SPRITE = '''<svg class="sprite" aria-hidden="true" style="position:absolute;width:0;height:0;overflow:hidden"><defs>
<symbol id="ic-next" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M48 30v40l32-20Z" class="f-acc"/></symbol>
<symbol id="ic-back" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M72 30v40L40 50Z" class="f-acc"/></symbol>
<symbol id="ic-blank" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><rect x="34" y="30" width="52" height="34" rx="4" class="f-ink"/><path d="M52 74h16" class="k-ink" stroke-width="5" stroke-linecap="round"/></symbol>
<symbol id="ic-start" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M30 34v-8h10M90 34v-8H80M30 66v8h10M90 66v8H80" fill="none" class="k-acc" stroke-width="5" stroke-linecap="round"/><path d="M52 38v24l20-12Z" class="f-acc"/></symbol>
<symbol id="ic-nr" viewBox="0 0 160 120">''' + N(26,50) + P(52,50) + N(39,72) + P(26,94-0) .replace('cy="94"','cy="94"') + '''<path d="M70 72h28" class="k-ink" stroke-width="5" stroke-linecap="round"/><path d="M96 62l14 10-14 10Z" class="f-ink"/><circle cx="134" cy="72" r="22" fill="none" class="k-ink" stroke-width="4" stroke-dasharray="7 6"/></symbol>
<symbol id="ic-nucleon" viewBox="0 0 160 120">''' + P(56,60,26) .replace('M50 60h12M56 54v12','M44 60h24M56 48v24') + N(110,60,26) + '''</symbol>
<symbol id="ic-mass" viewBox="0 0 160 120"><rect x="10" y="8" width="62" height="50" rx="10" class="f-card2 k-acc" stroke-width="4"/><text x="41" y="48" text-anchor="middle" font-size="40" font-weight="700" class="f-ink">A</text><text x="41" y="104" text-anchor="middle" font-size="36" font-weight="700" class="f-muted">Z</text><text x="112" y="88" text-anchor="middle" font-size="76" font-weight="700" class="f-ink">X</text></symbol>
<symbol id="ic-atomic" viewBox="0 0 160 120"><text x="41" y="44" text-anchor="middle" font-size="36" font-weight="700" class="f-muted">A</text><rect x="10" y="62" width="62" height="50" rx="10" class="f-card2 k-acc" stroke-width="4"/><text x="41" y="102" text-anchor="middle" font-size="40" font-weight="700" class="f-prot">Z</text><text x="112" y="88" text-anchor="middle" font-size="76" font-weight="700" class="f-ink">X</text></symbol>
<symbol id="ic-iso" viewBox="0 0 160 120">''' + P(28,50) + N(54,50) + N(41,72) + P(108,50) + N(134,50) + N(121,72) + N(147,72) + '''<path d="M80 20v84" class="k-muted" stroke-width="3" stroke-dasharray="6 6"/></symbol>
<symbol id="ic-nuclide" viewBox="0 0 160 120">''' + P(46,48) + N(72,48) + N(59,70) + P(85,70) + N(33,70) + '''<rect x="104" y="40" width="48" height="36" rx="8" class="f-card2 k-ink" stroke-width="3"/><path d="M92 58h12" class="k-ink" stroke-width="3"/></symbol>
<symbol id="ic-strong" viewBox="0 0 160 120">''' + P(48,60,24).replace('M42 60h12M48 54v12','M37 60h22M48 49v22') + N(112,60,24) + '''<path d="M72 60h16" class="k-pull" stroke-width="10" stroke-linecap="round"/></symbol>
<symbol id="ic-band" viewBox="0 0 160 120"><path d="M16 8v100h136" fill="none" class="k-ink" stroke-width="4"/><path d="M52 84h10v-10h10v-10h10v-10h10v-10h10v10h-10v10h-10v10h-10v10h-10v10h-10Z" class="f-ink"/></symbol>
<symbol id="ic-radio" viewBox="0 0 160 120">''' + P(66,54) + N(92,54) + N(79,76) + '''<path d="M112 30q8-8 16 0t16 0M114 90q8 8 16 0t16 0M30 30q-8-8-16 0" fill="none" class="k-ink" stroke-width="4" stroke-linecap="round"/></symbol>
<symbol id="ic-m1" viewBox="0 0 160 120"><rect x="8" y="10" width="144" height="100" rx="14" class="f-card2 k-ink" stroke-width="3"/><text x="58" y="52" text-anchor="end" font-size="34" font-weight="700" class="f-ink">131</text><text x="58" y="92" text-anchor="end" font-size="34" font-weight="700" class="f-ink">53</text><text x="100" y="86" text-anchor="middle" font-size="70" font-weight="700" class="f-ink">I</text></symbol>
<symbol id="ic-m2" viewBox="0 0 160 120"><path d="M16 8v100h136" fill="none" class="k-ink" stroke-width="4"/><path d="M40 92h12v-12h12v-12h12v-12h12v-12h12v12h-12v12h-12v12h-12v12h-12v12h-12Z" class="f-ink"/><path d="M104 88l12 12 24-28" fill="none" class="k-pull" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="ic-m3" viewBox="0 0 160 120"><path d="M42 106c-22 0-30-20-22-38 4 10 10 12 12 6-4-16 6-34 18-40-2 14 14 22 14 42 0 18-10 30-22 30Z" class="f-prot k-ink" stroke-width="3"/>''' + P(112,48) + N(136,48) + N(124,70) + N(100,70) + '''</symbol>
</defs></svg>'''
S = []
DQ1, DQ2 = 'Iodine-127 and iodine-131 differ by four neutrons.', 'Why does one nucleus last indefinitely, while the other falls apart within days?'
DQ = f'{DQ1} {DQ2}'
DQREAD = '"Iodine-127 and iodine-131 differ by four neutrons. Why does one nucleus last indefinitely while the other falls apart within days?"'
CAP_SK = '"A sketch" captions mean that only a few of a nucleus\'s particles are drawn, or that the arrows are not measured; the chart\'s caption names its data, the IAEA chart of nuclides (data file 2023-10-18).'
# ---------- 1 cover
S.append(slide('s01','t-cover','The nucleus and its stability','Lesson 11.1','Reading §11.1',f'''    <p class="sub" id="s01-sub">Two nuclei of the same element. Only the number of neutrons differs.</p>
    <div class="card dq"><p class="tag">Driving question</p><p>{DQ1}</p><p>{DQ2}</p></div>
    <div class="r800">
      <div class="key">{use('ic-next','Next button')}<b>Next</b><span>next step</span></div>
      <div class="key">{use('ic-back','Back button')}<b>Back</b><span>one step back</span></div>
      <div class="key">{use('ic-blank','Blank button')}<b>Blank</b><span>zoom part by part<br>twice fast: blank</span></div>
      <div class="key">{use('ic-start','Start button')}<b>Start</b><span>full screen</span></div>
    </div>''',
 '<b>Driving question.</b> The page\'s and the blueprint\'s question, ' + DQREAD + ' (21 words), is shown in its two sentences (plan call 3). Slide 3 sets it up with the two iodines; slides 14 to 16 answer it; the exit ticket (slide 24) argues it. '
 '<b>Periods.</b> Two periods. Period 1 is slides 1 to 12 (about 40 minutes): the hook and the launch, chemical and nuclear change, energy on two scales, counting nucleons, the strong pull against the push, and the one-picture summary; then the missions "Nuclear or chemical" (11.1.1) and "Read the nucleus" (11.1.2). '
 'Period 2 is slides 13 to 26 (about 46 minutes): the warm-up, the band of stability, neutrons per proton, which way to decay, past lead, even numbers, I do, we do, you do, the checkpoints, the predictions and the exit ticket, the rating and Next. '
 '<b>Order.</b> 11.1 the nucleus and its stability; 11.2 alpha, beta and gamma decay written as equations; 11.3 how fast a sample decays, imaging and therapy; 11.4 fission, fusion and nuclear power. '
 '<b>Left out on purpose.</b> No nuclear equations (11.2 writes them), no arithmetic of how fast a sample decays (11.3), and nothing on where the energy comes from (11.4, mass into energy). '
 '<b>Models.</b> ' + CAP_SK + ' Every number on the slides is the page\'s or computed from its data. '
 '<b>Sources</b> (the page\'s list): the IAEA LiveChart of Nuclides (ENSDF half-lives and decay modes, AME2020); OpenStax Chemistry 2e, chapter 21; the methane value 890.8 kJ per mole (OpenStax); van der Waals radii for the atom balls (Alvarez 2013); de Marcillac and others (2003) for bismuth-209. '
 '<b>Clicker.</b> Logitech R800: Next = PageDown, Back = PageUp (while zoomed: exit the zoom), Start/stop = F5 then Escape, Blank = period. Blank zooms one part of the slide per press, animation first; '
 'the press after the last part exits; two fast presses on an unzoomed slide blank the screen. Mouse: click an option to mark it right or wrong; click the slide number or the section label for the slide list. '
 'Laptop: N notes, O overview, T theme, Ctrl+P run-sheet.',
 [dict(note='Two periods. Read the driving question aloud; students copy it. Show the four clicker buttons once, so a zoom or a blank screen is on purpose.')]))
# ---------- 2 hook: two eggs (no chemistry, no numbers)
HL = [('Two eggs look the same from outside.', 'the eggs'), ('Spin both. Will they spin the same way?', 'predict'),
      ('Egg 1 spins smoothly. Egg 2 wobbles, then stops.', 'the spin'), ('The shells match. What could be different inside?', 'predict'),
      ('Egg 1 is hard-boiled: solid inside. Egg 2 is raw: liquid inside.', 'inside')]
S.append(slide('s02','t-hook','Two eggs','Hook','Reading §11.1 opener (a kitchen test)',f'''    {sim('s02-sim','eggs','A drawing of two eggs on a table, seen from above, labeled egg 1 and egg 2; then both are spun: egg 1 spins smoothly and slows to rest, egg 2 wobbles and stops; then each is drawn cut in half: egg 1 a firm white with a round yolk, egg 2 a runny inside.')}
    <div class="stack card band">
''' + '\n'.join(f'      <p class="line" id="s02-l{k}" data-label={js(l)}>{t}</p>' for k, (t, l) in enumerate(HL)) + '''
      <div class="anl2" id="s02-an" data-label="same outside"><p class="tag">Same outside, different inside</p><p>You cannot see the difference from outside.</p><p>Today: two atoms that look alike outside, but differ inside.</p></div>
    </div>''',
 'No chemistry and no numbers yet: a kitchen test. A raw egg and a hard-boiled egg look the same; spun on a table, the hard-boiled one spins smoothly and the raw one wobbles and stops, because its liquid inside lags behind the shell. '
 'The predictions are easy on purpose: an entry for every student. Collect words; do not judge. The bridge to the lesson: iodine-127 and iodine-131 have the same electrons, which is what chemistry sees, and different nuclei. '
 'Listen for "the heavy one" and "the cracked one".',
 [dict(show='s02-l0',stage='s02-sim:still',focus='s02-sim',note='Two eggs look the same from outside. Ask: can you tell them apart by looking?'),
  dict(hide='s02-l0',show='s02-l1',note='Prediction: spin both on the table. Will they spin the same way? Hands up for "the same" and "different". Count; do not judge.'),
  dict(hide='s02-l1',show='s02-l2',stage='s02-sim:spin',note='Egg 1 spins smoothly and slows to rest. Egg 2 wobbles, then stops. The prediction\'s answer: different.'),
  dict(hide='s02-l2',show='s02-l3',note='Prediction: the shells match. What could be different inside? Collect two or three ideas. Listen for "the heavy one" and "the cracked one".'),
  dict(hide='s02-l3',show='s02-l4',stage='s02-sim:open',note='Egg 1 is hard-boiled: solid inside. Egg 2 is raw: liquid inside. The liquid lags behind the shell as it turns, so the raw egg wobbles.'),
  dict(hide='s02-l4',show='s02-an',note='Same outside, different inside. You cannot see the difference from outside. Today: two atoms that look alike outside but differ inside, in the nucleus.')]))
# ---------- 3 launch: two iodines
LL = [('Iodized salt holds iodine-127. A treatment capsule holds iodine-131.', 'the two iodines'),
      ('Both act almost the same in chemistry. So the thyroid gland takes up both.', 'in chemistry'),
      ('Same 53 protons. Iodine-131 has 4 more neutrons.', 'the nuclei'), ('Four extra neutrons. Which iodine do you think falls apart?', 'predict'),
      ('Iodine-127 lasts indefinitely. Half of any iodine-131 sample decays in 8.02 days.', 'what happens')]
S.append(slide('s03','t-launch','Two iodines','Launch','Reading §11.1 opener',f'''    {sim('s03-sim','iodine','A drawing of a salt shaker labeled iodized salt and a treatment capsule; then both move to the top corners and under them two sketch nuclei appear: iodine-127, 8 protons and 11 neutrons drawn, with chips 53 protons and 74 neutrons, and iodine-131, 8 protons and 13 neutrons drawn, with chips 53 protons and 78 neutrons, and the chip plus 4 neutrons; then iodine-127 lasts indefinitely and half of any iodine-131 sample decays in 8.02 days.')}
    <div class="card band fband" id="s03-band"><div class="stack">
''' + '\n'.join(f'      <p class="line" id="s03-l{k}" data-label={js(l)}>{t}</p>' for k, (t, l) in enumerate(LL)) + f'''
    </div>
    {mcaps('s03-sim', [0], 's03-band')}</div>
    <div class="card dq" id="s03-dq" data-label="driving question"><p>{DQ1}</p><p>{DQ2}</p></div>
    <div class="qrow" id="s03-st" data-label="write 60 s"><div><ol class="frames"><li>I think iodine-131 falls apart because {GAP}.</li></ol>{bank(["neutrons","protons","nucleus","too many"])}</div><div class="timer"></div></div>''',
 'The page\'s opener: "Iodine-127 is the iodine in iodized salt. It has 53 protons and 74 neutrons. Its nucleus lasts indefinitely. Iodine-131 treats thyroid cancer. It has the same 53 protons, but 78 neutrons. Its nucleus does not last. Half of any sample decays in 8.02 days." '
 '"In chemistry the two act almost the same, so the thyroid takes up both." Unit 2 named isotopes; today looks inside the nucleus. The sketches draw only a few particles (the page\'s figure: "Each nucleus is a sketch with only a few of its particles drawn"), with two more neutron discs for iodine-131. '
 'Half of a sample decaying in 8.02 days is this iodine\'s half-life (the IAEA); 11.3 works with half-lives. What a decay does to the atom is slide 7\'s answer: do not say it here. '
 'Collect the ideas: slide 24 revisits them. The starter and the bank hint without answering.',
 [dict(show='s03-l0',stage='s03-sim:salt',focus='s03-sim',note='Iodized salt holds iodine-127. A treatment capsule holds iodine-131, used against thyroid cancer.'),
  dict(hide='s03-l0',show='s03-l1',note='Both act almost the same in chemistry, so the thyroid gland takes up both. Ask: if they react alike, how can one be a treatment?'),
  dict(hide='s03-l1',show='s03-l2',stage='s03-sim:nuclei',note='Inside: the same 53 protons. Iodine-131 has 4 more neutrons, 78 against 74. The sketches draw only a few particles; iodine-131\'s has two more neutron discs.'),
  dict(hide='s03-l2',show='s03-l3',note='Prediction: four extra neutrons. Which iodine do you think falls apart? Hands up for iodine-127 and iodine-131. Collect the reasons; do not judge.'),
  dict(hide='s03-l3',show='s03-l4',stage='s03-sim:fate',note='Iodine-127 lasts indefinitely. Half of any iodine-131 sample decays in 8.02 days. The prediction\'s answer: iodine-131.'),
  dict(hide=['s03-sim','s03-band'],show='s03-dq',note='Read the driving question. Students copy it at the top of the notebook page.'),
  dict(show='s03-st',timer=60,note='Sixty seconds with the starter and the word bank. Collect two answers; do not correct. Slides 14 to 16 answer it; the exit ticket (slide 24) argues it.')]))
# ---------- 4 predict now (the page's anticipation guide ag1, ag3, ag5: agree or disagree; plan call 13)
def pq(p, n, q, opts, lab, col):
    o = ''.join(f'<li class="opt"><b>{l}</b><span>{t}</span></li>' for l, t in zip('ABC', opts))
    qs = ''.join(f'<p class="q">{x}</p>' for x in q)
    return f'      <div class="card check" id="{p}" data-label="{lab}" data-mode="pick"><p class="tag">Question {n}</p>{qs}<ol class="opts{" col1" if col else ""}" data-lay="{"col" if col else "row"}">{o}</ol></div>'
Q1 = ['A radioactive atom decays.', 'Afterward, it is still the same element.']
Q2 = ['Protons in a nucleus push each other apart.']
Q3 = ['Every element has at least one stable isotope.']
AD = ['Agree', 'Disagree']
S.append(slide('s04','t-routine pn','Predict now','Predict','Reading §11.1 Before you read',f'''    <div class="scale lbl"><span>A = 1 finger</span><span>B = 2 fingers</span></div>
    <div class="pnq">
      <div class="stack top">
{pq('s04-q1',1,Q1,AD,'question 1',False)}
{pq('s04-q2',2,Q2,AD,'question 2',False)}
{pq('s04-q3',3,Q3,AD,'question 3',False)}
      </div>
    </div>''',
 'No answers on this slide. Students keep their letters; slide 24 returns all three answers. The statements are the page\'s anticipation guide ag1, ag3 and ag5, each with the page\'s two choices, agree or disagree. '
 'ag2 ("Heating a radioactive sample makes its nuclei decay much faster.") is slide 8\'s prediction; ag4 ("A stable nucleus always has equal numbers of protons and neutrons.") is the idea of slide 14\'s check (plan call 13).',
 [dict(show='s04-q1',note='Hands up: one finger A (agree), two B (disagree). Count and write the counts on the board. Do not react. A mouse click on an option only highlights it. Listen for "it is still iodine" (misconception 1).'),
  dict(hide='s04-q1',show='s04-q2',note='Count hands. Slide 10 answers it.'),
  dict(hide='s04-q2',show='s04-q3',note='Count hands. Listen for "every element has a stable form" (misconception 6). Keep the three counts for slide 24.')]))
# ---------- 5 targets and words
W = [('ic-nr','nuclear reaction','reacción nuclear','A change in the nucleus of an atom.'),
     ('ic-nucleon','nucleon','nucleón','A proton or a neutron: either particle in a nucleus.'),
     ('ic-mass','mass number','número másico','The number of protons plus neutrons in a nucleus (A).'),
     ('ic-atomic','atomic number','número atómico','The number of protons in a nucleus (Z). It names the element.'),
     ('ic-iso','isotope','isótopo','Atoms of one element with different numbers of neutrons.'),
     ('ic-nuclide','nuclide','nucleido','One kind of nucleus, set by its protons and its neutrons.'),
     ('ic-strong','strong nuclear force','fuerza nuclear fuerte','The pull that holds a nucleus together.'),
     ('ic-band','band of stability','banda de estabilidad','The part of a graph of neutrons against protons where stable nuclei lie.'),
     ('ic-radio','radioactive','radiactivo','Unstable: the nucleus gives off radiation on its own.')]
WIC = {'ic-nr':'a small nucleus, an arrow, and a dashed outline where it changed','ic-nucleon':'a proton disc with a plus and a neutron disc','ic-mass':'the letter A boxed above Z, left of a symbol X',
       'ic-atomic':'the letter Z boxed below A, left of a symbol X','ic-iso':'two small nuclei, the second with one more neutron','ic-nuclide':'a small nucleus with a name tag',
       'ic-strong':'a proton and a neutron joined by a green link','ic-band':'a graph with a short strip of squares','ic-radio':'a small nucleus with wavy lines leaving it'}
wcs = [f'        <div class="wcard" id="s05-w{k+1}">{use(i,"Icon: "+WIC[i],vb="0 0 160 120")}<p class="t">{t}</p><p class="es">{es}</p><p class="m">{m}</p></div>' for k,(i,t,es,m) in enumerate(W)]
ICAN = [('11.1.1','tell a nuclear change from a chemical change.'),('11.1.2','count a nucleus\'s protons and neutrons, and explain what holds it together.'),
        ('11.1.3','use the band of stability to predict a decay.'),('11.1.4','describe the patterns among stable nuclei.')]
# the legend, six entries word for word (B5), with plan section 3's swatches
SW = '<svg class="sw" viewBox="0 0 {w} 46" aria-hidden="true">{b}</svg>'
LEG = (f'<span>{SW.format(w=46, b=P(23,23,19).replace("M17 23h12M23 17v12","M14 23h18M23 14v18"))}proton (+)</span>'
       f'<span>{SW.format(w=46, b=N(23,23,19))}neutron (no charge)</span>'
       f'<span>{SW.format(w=46, b="<circle cx=\"23\" cy=\"23\" r=\"19\" class=\"f-beta k-ink\" stroke-width=\"3\"/><path d=\"M14 23h18\" class=\"k-onbeta\" stroke-width=\"3\"/>")}electron (−)</span>'
       f'<span>{SW.format(w=96, b="<path d=\"M4 23h62\" class=\"k-pull\" stroke-width=\"6\"/><path d=\"M62 9l30 14-30 14Z\" class=\"f-pull\"/>")}pull arrow</span>'
       f'<span>{SW.format(w=96, b="<path d=\"M4 23h62\" class=\"k-prot\" stroke-width=\"6\" stroke-dasharray=\"14 8\"/><path d=\"M62 9l30 14-30 14Z\" class=\"f-prot\"/>")}push arrow</span>'
       f'<span>{SW.format(w=46, b="<rect x=\"6\" y=\"6\" width=\"34\" height=\"34\" class=\"f-ink\"/>")}stable nucleus</span>')
COG = [('chemical reaction','reacción química'),('isotope notation','notación isotópica'),('nucleus','núcleo'),('proton','protón'),('neutron','neutrón'),('positron','positrón')]
S.append(slide('s05','t-words','Targets and words','Targets','Reading §11.1 Vocabulary',f'''    <div class="stack">
      <div class="card" id="s05-ican" data-label="targets"><p class="tag">I can</p><ul class="ican">
''' + '\n'.join(f'        <li><b>{a}</b><span>{b}</span></li>' for a, b in ICAN) + f'''</ul></div>
      <div class="words w3" id="s05-wa" data-label="words 1 to 3">
{chr(10).join(wcs[:3])}
      </div>
      <div class="words w3" id="s05-wb" data-label="words 4 to 6">
{chr(10).join(wcs[3:6])}
      </div>
      <div class="words w3" id="s05-wc" data-label="words 7 to 9">
{chr(10).join(wcs[6:])}
      </div>
      <div class="legcol" id="s05-lc" data-label="color code">
        <div class="legend card" id="s05-leg" data-label="the legend">{LEG}</div>
        <div class="words cog card" id="s05-cog" data-label="more cognates"><p class="tag">More cognates</p><ul class="cogs">''' + ''.join(f'<li><b>{a}</b> <i>{b}</i></li>' for a, b in COG) + '''</ul></div>
      </div>
    </div>''',
 'The Unit 11 color code, set by this lesson (plan section 3), the six legend entries word for word: proton (+) red-orange with a plus; neutron (no charge) grey, no mark; electron (−) blue with a minus; the pull arrow solid green; the push arrow dashed red-orange; a stable nucleus a dark square on the chart. '
 'The colors are the page\'s own, so the reading\'s models and the projector match. The arrows carry a second cue, solid or dashed, with the words "pull" and "push"; what pushes and what pulls is slide 10\'s. '
 'The nine words are the glossary\'s, each meaning cut to 14 words or fewer and none answering a check (plan call 11). The glossary\'s full meanings, said on each idea\'s slide: a nuclear reaction "can turn atoms of one element into atoms of another, which a chemical reaction never does" (slide 7); '
 'the strong nuclear force: "over distances of about 10⁻¹⁵ m it is much stronger than the electric push between protons; a little farther away it is essentially zero" (slide 10); the band of stability: "nuclei outside it are radioactive" (slide 14). '
 'The other six cognates are on the strip; positron is slide 16\'s.',
 [dict(show='s05-ican',note='Read the four targets. Students copy 11.1.1 to 11.1.4. They rate themselves on slide 25.'),
  dict(hide='s05-ican',show='s05-wa',note='Choral reading: English term, then the Spanish cognate. Nuclear reaction, reacción nuclear: a change in the nucleus of an atom. Nucleon, nucleón: a proton or a neutron. Mass number, número másico: protons plus neutrons, A.'),
  dict(hide='s05-wa',show='s05-wb',note='Atomic number, número atómico: the protons, Z; it names the element. Isotope, isótopo: one element, different numbers of neutrons. Nuclide, nucleido: one kind of nucleus.'),
  dict(hide='s05-wb',show='s05-wc',note='Strong nuclear force, fuerza nuclear fuerte: the pull that holds a nucleus together. Band of stability, banda de estabilidad: where stable nuclei lie on a graph. Radioactive, radiactivo: unstable; it gives off radiation on its own.'),
  dict(hide='s05-wc',show='s05-lc',note='The color code: protons red-orange with a plus, neutrons grey, the electron blue with a minus, the pull a solid green arrow, the push a dashed red-orange arrow, stable nuclei dark squares. The strip: six more cognates.')]))
# ---------- 6 methane burns (wide; the check alone as the prediction; the answer; the rule card covers it; chem/after; the card)
S.append(slide('s06','t-concept wide','Methane burns','Two kinds of change','Reading §11.1.1',f'''    {sim('s06-sim','change','Before: one methane molecule, a carbon with four hydrogens, and two oxygen molecules, drawn as colored balls with their symbols, CH4 + 2O2; after: the same nine atoms as one carbon dioxide and two waters, CO2 + 2H2O, and the chip same atoms: C, H, O.')}
{band('s06-row','b11',caps('s06',[('Methane burns: CH₄ + 2O₂ → CO₂ + 2H₂O.','methane burns'),('The atoms trade partners. The same C, H and O are there.','the answer picture')]),'s06-sim')}
{cover('s06-cq',check('s06','Methane burns. What happens to the nuclei of its atoms?',['They break apart into new oxygen nuclei.','Nothing: only the bonds change.','They lose neutrons, which carry the heat.'],True,'B. Every nucleus comes through unchanged.','B',
  ['The oxygen in the products was oxygen to begin with. Burning never makes new nuclei.','Right. Every nucleus comes through unchanged.','No neutrons leave. The energy comes from bonds between atoms, not from the nuclei.'],'u111-r1'),'check','pcover pchk')}
{cover('s06-cv',rulecard('s06-rule',['A chemical reaction rearranges atoms.','Electrons are shared in new ways.','Every nucleus stays the same.']),'rule')}
{cover('s06-cv2',card('s06-c1','Chemical change',ps(['So a balanced equation has the same atoms on both sides.']),'the card'),'card')}''',
 'The page\'s §11.1.1: "When methane burns, its atoms trade partners. The bonds change, because the electrons are shared in new ways. But every carbon, hydrogen and oxygen nucleus stays the same. The same elements are there before and after, in the same numbers." '
 'Every reaction of Units 6 to 10 was chemical. The atoms are drawn as the page\'s figure draws them, space-filling, sized from van der Waals radii (Alvarez 2013); the caption says the colors show the element and that electrons are not drawn. '
 'The check is u111-r1, cut to three options (plan call 5); the bank\'s full stem: "When methane burns, what happens to the nuclei of its carbon and hydrogen atoms?" Its fourth option, said: "They join with oxygen nuclei to make heavier ones." Feedback (cut): "Joining nuclei needs millions of degrees. A flame only rearranges atoms." '
 'Listen for "the atoms are used up".',
 [dict(show=['s06-sim','s06-row','s06-p0'],stage='s06-sim:chem/before',focus='s06-sim',note='Methane burns: one methane and two oxygen molecules. Count the atoms: 1 carbon, 4 hydrogen, 4 oxygen. Atom colors show the element; electrons are not drawn.'),
  dict(hide=['s06-sim','s06-row'],show=['s06-cq','s06-check'],note='The check is the prediction: methane burns; what happens to the nuclei of its atoms? Hands up for A, B or C. Listen for "the atoms are used up".'),
  ansframe('s06','B',ans_note('B','nothing: only the bonds change. A chemical reaction rearranges atoms by sharing electrons in new ways; every nucleus comes through unchanged.',[('A','they break apart into new oxygen nuclei','the oxygen in the products was oxygen to begin with; burning never makes new nuclei.'),('C','they lose neutrons, which carry the heat','no neutrons leave; the energy comes from bonds between atoms, not from the nuclei.'),('the cut option D','they join with oxygen nuclei to make heavier ones','joining nuclei needs millions of degrees; a flame only rearranges atoms.')])),
  dict(hide='s06-cq',show=['s06-cv','s06-rule'],note='Students copy the rule card: a chemical reaction rearranges atoms. Electrons are shared in new ways. Every nucleus stays the same.'),
  dict(hide='s06-cv',show=['s06-sim','s06-row','s06-p1'],stage='s06-sim:chem/after',focus='s06-sim',note='The answer\'s picture: the same nine atoms move to new partners, one carbon dioxide and two waters. The same C, H and O are there.'),
  dict(hide=['s06-sim','s06-row'],show=['s06-cv2','s06-c1'],note='So a balanced equation has the same atoms on both sides: Units 6 to 10 counted on it. Next: a change where that is not true.')]))
# ---------- 7 a nuclear change
S.append(slide('s07','t-concept wide','A nuclear change','Two kinds of change','Reading §11.1.1',f'''    {sim('s07-sim','change','A sketch nucleus of 19 discs, 8 protons and 11 neutrons, with chips iodine-131, 53 protons, 78 neutrons; one neutron is ringed; then it turns into a proton and a fast electron leaves along an arrow, and the chips read xenon-131, 54 protons, 77 neutrons.')}
{band('s07-row','b11',caps('s07',[('Iodine-131: 53 protons, 78 neutrons. One neutron is ringed.','the nucleus'),('Now 54 protons: xenon-131. A fast electron leaves.','the answer picture')]),'s07-sim')}
{cover('s07-cq',check('s07','An iodine-131 nucleus decays, and the atom becomes xenon-131. Why is this a nuclear change?',['It bonded to xenon.','It gained an electron: an ion.','The number of protons changed, so the element changed.'],True,'C. A neutron became a proton. Chemical reactions never change the proton count.','C',
  ['No bond formed. The iodine atom itself became xenon, because its nucleus changed.','Gaining an electron makes an ion of the same element. Here the nucleus changed.','Right. A neutron became a proton. Chemical reactions never change the proton count.'],'u111-r2'),'check','pcover pchk')}
{cover('s07-cv',rulecard('s07-rule',['A nuclear reaction changes the nucleus itself.','It can turn one element into another.','A chemical reaction never does.']),'rule')}
{cover('s07-cv2',card('s07-c1','No longer iodine',ps(['Each iodine-131 nucleus that decays is no longer iodine.']),'the card'),'card')}''',
 'The page\'s §11.1.1: "A nuclear reaction changes the nucleus itself. An iodine-131 nucleus decays like this: one of its neutrons becomes a proton, and a fast electron leaves. Now it has 54 protons, not 53. So it is no longer iodine. It is xenon-131. A nuclear reaction can turn one element into another. A chemical reaction never does." '
 'The sketch draws 19 of the 131 nucleons (the caption says so); the counts are on the chips. Ask "Is it still iodine?" aloud before the check. '
 'The check is u111-r2, cut (plan call 5); the bank\'s full stem: "When the nucleus of an iodine-131 atom decays, the atom becomes xenon-131. Why is this a nuclear change and not a chemical one?"; its options in full: "The iodine formed a new bond with a nearby xenon atom." / "The atom gained an electron and became a negative ion." '
 'Its fourth option, said: "The atom released energy, which only nuclear changes do." Feedback: "Chemical reactions release energy too: burning methane does. The difference is that the nucleus changed." '
 'Predict-now Q1 is answered here and revisited on slide 24. ' + mis(1),
 [dict(show=['s07-sim','s07-row','s07-p0'],stage='s07-sim:nuc/before',focus='s07-sim',note='An iodine-131 nucleus: 53 protons and 78 neutrons on the chips; the sketch draws only a few. One neutron is ringed: watch it. Ask: is this still iodine if a neutron changes?'),
  dict(hide=['s07-sim','s07-row'],show=['s07-cq','s07-check'],note='The check is the prediction. Hands up for A, B or C. Listen for "it is still iodine, just different" (misconception 1).'),
  ansframe('s07','C',ans_note('C','the number of protons changed, so the element changed. A neutron became a proton: 54 protons make xenon. Chemical reactions never change the number of protons.',[('A','it bonded to xenon','no bond formed; the iodine atom itself became xenon, because its nucleus changed.'),('B','it gained an electron: an ion','gaining an electron makes an ion of the same element; here the nucleus changed, so the element did.'),('the cut option D','it released energy, which only nuclear changes do','chemical reactions release energy too: burning methane does; the difference is that the nucleus changed.')])),
  dict(hide='s07-cq',show=['s07-cv','s07-rule'],note='Students copy the rule card: a nuclear reaction changes the nucleus itself. It can turn one element into another. A chemical reaction never does.'),
  dict(hide='s07-cv',show=['s07-sim','s07-row','s07-p1'],stage='s07-sim:nuc/after',focus='s07-sim',note='The answer\'s picture: the ringed neutron becomes a proton, and a fast electron leaves. Now 54 protons: xenon-131, with 77 neutrons.'),
  dict(hide=['s07-sim','s07-row'],show=['s07-cv2','s07-c1'],note='Each iodine-131 nucleus that decays is no longer iodine. Predict-now Q1 comes back on slide 24.')]))
# ---------- 8 energy on two scales (wide, no picture: the energy strip with the Watch and Finish-it cards; predictions and cards cover it)
EN = [('Burning 1 mole of methane','890.8 kJ'),('Decay of 1 mole of iodine-131 nuclei','93,700,000 kJ (9.37 × 10⁷ kJ)')]
estrip = ''.join(f'<div class="erow"><p class="el lbl">{a}</p><p class="ev lbl"><span class="chip"><span>{b}</span></span></p></div>' for a, b in EN)
S.append(slide('s08','t-concept wide','Energy on two scales','Two kinds of change','Reading §11.1.1',f'''{cover('s08-cv0',bigcard('s08-pr',['Which gives more energy per mole?','Burning methane, or iodine-131 decaying?'],'predict'),'predict')}
    <div class="ecol" id="s08-col">
      <div class="card estrip" id="s08-en" data-label="the energy strip"><p class="tag">Energy released per mole</p>{estrip}</div>
      {stepcard('s08-w','Watch',[('Ask first: how many times as much? Divide the larger by the smaller.','ask first'),(eqline('9.37 × 10⁷ kJ ÷ 890.8 kJ'),'the working'),('1.05 × 10⁵: about 105,000 times as much','the answer')],'watch')}
      {stepcard('s08-f','Finish it',[(eqline('4.12 × 10⁸ ÷ 890.8 = 4.63 × 10⁵')+': about 460,000 times.','the answer')],'finish it',head=("One mole of uranium-238 decaying releases 4.12 × 10⁸ kJ. How many times methane's 890.8 kJ?",'the question'))}
    </div>
{cover('s08-cv1',bigcard('s08-pr2',['Heat a sample of iodine-131. Will its nuclei decay much faster?'],'predict'),'predict')}
{cover('s08-cv2',rulecard('s08-rule',['Heat speeds a chemical reaction, often many times over.','A decay rate barely changes: about 1% at most.']),'rule')}
{cover('s08-cv3',card('s08-c1','Isotopes',ps(['Isotopes have the same electrons, so they react almost alike.','But their nuclei can act very differently.']),'the card'),'card')}''',
 'The page\'s §11.1.1, energy on two scales: "Burning one mole of methane releases 890.8 kJ. One mole of iodine-131 nuclei decaying releases about 9.4 × 10⁷ kJ. That is about 100,000 times as much. It is computed from the energy of one decay, 0.971 MeV. An MeV (million electron volts) is a small unit, sized for one nucleus." '
 'The strip writes the number out once, 93,700,000 kJ, so its length shows the scale (plan call 12); 0.9708 MeV × 1.602 × 10⁻¹³ J × 6.022 × 10²³ = 9.37 × 10⁷ kJ. Lesson 11.4 shows where the energy comes from. '
 'The Watch is the page\'s we1 (its check: "The units cancel, as they must in a ratio, and the answer is larger than 1."); the Finish it is we2 (the slip: the ratio upside down, 2.16 × 10⁻⁶). we3 waits for slide 19. '
 'The page on heat: "Heat speeds up a chemical reaction. Its rate can change many times over. A radioactive nucleus decays on its own. Heating, cooling, squeezing or bonding its atom changes that rate very little: about 1% in the most sensitive cases measured." The 1% is for beryllium-7, the page\'s source. '
 'Honors (said only): only an atom stripped of all its electrons, as can happen inside stars, decays very differently. ' + mis(2),
 [dict(show=['s08-cv0','s08-pr'],note='Prediction: which gives more energy per mole, burning methane or iodine-131 decaying? Hands up for each. Ask for a guess of how many times more.'),
  dict(hide='s08-cv0',show=['s08-col','s08-en'],note='Energy released per mole: burning 1 mole of methane, 890.8 kJ; the decay of 1 mole of iodine-131 nuclei, 93,700,000 kJ. The prediction\'s answer: the decay, by far. Compare the lengths of the two numbers.'),
  dict(show=['s08-w','s08-w1'],note='Watch (the page\'s we1). Ask first: how many times as much? Divide the larger by the smaller.'),
  dict(show='s08-w2',note='9.37 × 10⁷ kJ ÷ 890.8 kJ. The kilojoules cancel.'),
  dict(show='s08-w3',note='1.05 × 10⁵: about 105,000 times as much. Check: the units cancel, and the answer is larger than 1.'),
  dict(hide='s08-w',show=['s08-f','s08-f-q'],note='Finish it (the page\'s we2): one mole of uranium-238 decaying releases 4.12 × 10⁸ kJ. How many times methane\'s 890.8 kJ? Students work it on the calculator.'),
  dict(show='s08-f1',note='4.12 × 10⁸ ÷ 890.8 = 4.63 × 10⁵: about 460,000 times. The slip: the ratio upside down, 2.16 × 10⁻⁶.'),
  dict(hide='s08-col',show=['s08-cv1','s08-pr2'],note='Prediction (the page\'s ag2): heat a sample of iodine-131. Will its nuclei decay much faster? Hands up for yes and no. Listen for "hot things react faster, so they decay faster" (misconception 2).'),
  dict(hide='s08-cv1',show=['s08-cv2','s08-rule'],note='Students copy the rule card: heat speeds a chemical reaction, often many times over. A decay rate barely changes: about 1% at most, in the most sensitive cases measured.'),
  dict(hide='s08-cv2',show=['s08-cv3','s08-c1'],note='Isotopes have the same electrons, so they react almost alike in chemistry. But their nuclei can act very differently: the two iodines of slide 3.')]))
# ---------- 9 counting nucleons (wide; the nucleus full width, then beside the 600 px side column over b11; the check alone; the cards)
S.append(slide('s09','t-concept wide','Counting nucleons','Counting nucleons','Reading §11.1.2',f'''    {sim('s09-sim','nucleus','The nuclide symbol of iodine-131 drawn large, mass number 131 over atomic number 53, left of the symbol I, beside a sketch nucleus with its name; then callouts: mass number A, protons plus neutrons, to the 131; atomic number Z, protons, to the 53; neutrons: N = A − Z; then uranium-238, mass number 238, atomic number 92; then technetium-99m, mass number 99m, atomic number 43, with a callout to the m: extra energy, not an extra particle.')}
{band('s09-row','b11',caps('s09',[('Iodine-131 written as a nuclide symbol.','the symbol'),('Top: 131 nucleons. Bottom: 53 protons.','the callouts'),('Uranium-238: mass number 238, atomic number 92.','uranium-238'),('Technetium-99m: mass number 99, atomic number 43.','technetium-99m')]),'s09-sim')}
    <div class="sidecol col acc up11 w600" id="s09-side">
      {rulecard('s09-rule',['A nucleus holds protons and neutrons: nucleons.','Mass number A, top left: the number of nucleons.','Atomic number Z, bottom left: the number of protons.','Neutrons: N = A − Z.'])}
      {stepcard('s09-w','Watch',[('Z = 53 protons','the protons'),(eqline('N = 131 − 53 = 78')+' neutrons','the neutrons'),(eqline('Check: 53 + 78 = 131')+' nucleons','the check')],'watch',head=('Iodine-131: how many of each?','the question'))}
      {stepcard('s09-f','Finish it',[(eqline('N = 238 − 92 = 146')+' neutrons','the answer')],'finish it',head=('How many neutrons in uranium-238?','the question'))}
      {stepcard('s09-o','On your own',[(eqline('99 − 43 = 56')+'. The m means extra energy, not an extra particle.','the answer')],'on your own',head=('Technetium-99m: how many neutrons?','the question'))}
    </div>
{cover('s09-cq',check('s09',f'How many neutrons are in potassium-40, {isn(40,19,"K")}?',['21','19','40'],False,eqline('A. N = A − Z = 40 − 19 = 21.'),'A',
  ['Right. N = A − Z = 40 − 19 = 21.','19 is the atomic number: the number of protons.','40 is the mass number: protons and neutrons together.'],'u111-r3'),'check','pcover pchk')}
{cover('s09-cv',card('s09-c1','Nuclides',ps(['Each kind of nucleus is a nuclide.','Iodine-127 and iodine-131 are two isotopes of iodine.']),'the card'),'card')}''',
 'The page\'s §11.1.2: "A nucleus is made of protons and neutrons. Together they are called nucleons. The mass number A sits at the upper left. It counts the nucleons. The atomic number Z sits at the lower left. It counts the protons. The number of neutrons is N = A − Z. Iodine-131 is ¹³¹₅₃I. It has 53 protons and 131 − 53 = 78 neutrons." '
 'Unit 2\'s isotope notation, read aloud: "iodine-131: mass number 131, atomic number 53". The sketch has no count chips: the Watch, Finish-it and On-your-own cards reveal the counts (plan call 22). '
 'The Watch is the page\'s we4; the Finish it is we5 (its hint: "The bottom number counts protons only."; the slips 238, 92 and 330); the On your own is we6 (the slips 99, 43, 142). '
 'The check is u111-r3; its fourth option, said: "59": "That adds the two numbers. Subtract instead: N = 40 − 19." The slips: the mass number given as the neutrons (40), the protons given as the neutrons (19). '
 'The m in technetium-99m is for metastable: "That nucleus holds extra energy that it gives off later. Its numbers of protons and neutrons stay the same."',
 [dict(show=['s09-sim','s09-row','s09-p0'],stage='s09-sim:i131',focus='s09-sim',note='Iodine-131 written as a nuclide symbol. Read it aloud: iodine-131, mass number 131, atomic number 53. Unit 2 wrote isotopes this way.'),
  dict(hide='s09-p0',show=['s09-side','s09-rule'],note='Students copy the rule card: a nucleus holds protons and neutrons, together called nucleons. Mass number A, top left: the number of nucleons. Atomic number Z, bottom left: the number of protons. Neutrons: N = A − Z.'),
  dict(show='s09-p1',stage='s09-sim:i131/AZ',note='The callouts on the symbol: the top number, 131, counts the nucleons; the bottom number, 53, counts the protons. Neutrons: N = A − Z.'),
  dict(hide='s09-rule',show=['s09-w','s09-w-q','s09-w1'],note='Watch (the page\'s we4): iodine-131, how many protons and how many neutrons? Z = 53 protons, the bottom number.'),
  dict(show='s09-w2',note='N = 131 − 53 = 78 neutrons.'),
  dict(show='s09-w3',note='Check: 53 + 78 = 131 nucleons, the top number.'),
  dict(hide='s09-w',show=['s09-p2','s09-f','s09-f-q'],stage='s09-sim:u238',note='Finish it (the page\'s we5): uranium-238, mass number 238, atomic number 92. How many neutrons? Hint: the bottom number counts protons only. Listen for 238, 92 and 330.'),
  dict(show='s09-f1',note='N = 238 − 92 = 146 neutrons. Check: 92 + 146 = 238.'),
  dict(hide=['s09-sim','s09-row','s09-side'],show=['s09-cq','s09-check'],note='The check stands alone, its subject in its stem: potassium-40. Hands up for A, B or C.'),
  ansframe('s09','A',ans_note('A','21. N = A − Z = 40 − 19 = 21.',[('B','19','19 is the atomic number: the number of protons.'),('C','40','40 is the mass number: protons and neutrons together.'),('the cut option D','59','that adds the two numbers; subtract instead: N = 40 − 19.')])),
  dict(hide='s09-cq',show=['s09-cv','s09-c1'],note='Each kind of nucleus is a nuclide. Iodine-127 and iodine-131 are two nuclides of one element: two isotopes of iodine.'),
  dict(hide=['s09-cv','s09-f'],show=['s09-sim','s09-row','s09-side','s09-p3','s09-o','s09-o-q'],stage='s09-sim:tc99m',focus='s09-sim',note='On your own (the page\'s we6): technetium-99m. How many neutrons? Students work alone. Listen for 99, 43 and 142.'),
  dict(show='s09-o1',note='99 − 43 = 56 neutrons. The m means extra energy, not an extra particle: the nucleus gives off its extra energy later, with the same numbers of protons and neutrons.')]))
# ---------- 10 what holds a nucleus together (wide; the tug over b11; the prediction covers it; the check alone as the prediction)
S.append(slide('s10','t-concept wide','What holds a nucleus together','The forces','Reading §11.1.2',f'''    {sim('s10-sim','tug','A sketch at 200 pixels per femtometer: two proton discs 1 femtometer apart with dashed push arrows pointing out from each, the word push, and a scale bar, 1 fm = 10 to the minus 15 m; then solid pull arrows pointing in at each, longer than the push, the word pull; then the right proton moves out to 3 femtometers, the pull arrows shrink to nothing, the push arrows shrink, and the label beyond its reach: no pull.')}
{band('s10-row','b11',caps('s10',[('Two protons, about 10⁻¹⁵ m apart. Like charges push apart.','two protons'),('The strong nuclear force pulls them together. Up close, it is stronger.','the pull'),('A little farther, the pull is gone. The push is still there.','the answer picture')]),'s10-sim')}
{cover('s10-cv0',bigcard('s10-pr',['Something pulls them together.','Up close, is it stronger or weaker than the push?'],'predict'),'predict')}
{cover('s10-cq',check('s10','Which statement describes the strong nuclear force?',['It pushes protons apart across the atom.','It acts only between protons, growing with distance.','It attracts any two nucleons, but only when very close.'],True,'C. Within about 10⁻¹⁵ m it wins. Farther, it is zero.','C',
  ['That describes the electric push between protons. The strong force attracts, and only up close.','It acts between any two nucleons, neutrons included. It fades just beyond 10⁻¹⁵ m.','Right. Within about 10⁻¹⁵ m it wins. Farther, it is zero.'],'u111-r4'),'check','pcover pchk')}
{cover('s10-cv',rulecard('s10-rule',['The strong force has a very short reach.','Each nucleon is held only by its nearest neighbors.','The push reaches across the whole nucleus.']),'rule')}''',
 'The page\'s §11.1.2: "Protons are all positive, so they push each other apart. In a nucleus they are packed about 10⁻¹⁵ m apart. That is a hundred thousand times closer than atoms in a molecule. Something stronger must hold them in. It is the strong nuclear force. It attracts any two nucleons: two protons, a proton and a neutron, or two neutrons. Within about 10⁻¹⁵ m it is much stronger than the push between protons." '
 '"The strong force has a very short reach. A little beyond 10⁻¹⁵ m it is essentially zero. So each nucleon is held only by its nearest neighbors. The electric push reaches much farther." Read 10⁻¹⁵ m as "a millionth of a billionth of a meter". '
 'The sketch follows the page\'s own rule (its forceTug): the push between two protons grows as 1/d² closer; the strong pull is full to about 2 fm and gone at 3 fm. The arrows are a sketch, not measured; push is dashed and pull is solid, each with its word. '
 'The check is u111-r4, cut (plan call 5); the bank\'s options in full: "It pushes protons apart, and it reaches across the whole atom." / "It acts only between protons, and it grows with distance."; its fourth option, said: "It attracts electrons to the nucleus and holds the atom together." Feedback: "Electrons are held by the electric attraction to the protons. The strong force acts only between nucleons." '
 'Magnets and tape are an analogy for the teacher\'s words, not the slide. Predict-now Q2 is answered here.',
 [dict(show=['s10-sim','s10-row','s10-p0'],stage='s10-sim:push',focus='s10-sim',note='Two protons, about 10⁻¹⁵ m apart: a millionth of a billionth of a meter. Like charges push apart: the dashed arrows. The scale bar is 1 femtometer.'),
  dict(hide=['s10-sim','s10-row'],show=['s10-cv0','s10-pr'],note='Prediction: something pulls them together, or the nucleus would fly apart. Up close, is it stronger or weaker than the push? Hands up for stronger and weaker.'),
  dict(hide='s10-cv0',show=['s10-sim','s10-row','s10-p1'],stage='s10-sim:pull',focus='s10-sim',note='The strong nuclear force pulls them together: the solid arrows. Up close, it is stronger than the push. The prediction\'s answer. Predict-now Q2: protons do push each other apart.'),
  dict(hide=['s10-sim','s10-row'],show=['s10-cq','s10-check'],note='The check is the prediction for the next picture: which statement describes the strong nuclear force? Hands up for A, B or C.'),
  ansframe('s10','C',ans_note('C','it attracts any two nucleons, but only when very close. Within about 10⁻¹⁵ m it is much stronger than the push between protons; a little farther away it is essentially zero.',[('A','it pushes protons apart across the atom','that describes the electric push between protons; the strong force attracts, and only at very short range.'),('B','it acts only between protons, growing with distance','it acts between any two nucleons, neutrons included, and it fades to nothing just beyond 10⁻¹⁵ m.'),('the cut option D','it attracts electrons to the nucleus','electrons are held by the electric attraction to the protons; the strong force acts only between nucleons.')])),
  dict(hide='s10-cq',show=['s10-cv','s10-rule'],note='Students copy the rule card: the strong force has a very short reach. Each nucleon is held only by its nearest neighbors. The push reaches across the whole nucleus.'),
  dict(hide='s10-cv',show=['s10-sim','s10-row','s10-p2'],stage='s10-sim:far',focus='s10-sim',note='The answer\'s picture: the right proton moves out to 3 femtometers. The pull shrinks and is gone; the push is weaker but still there. The arrows are a sketch.')]))
# ---------- 11 every proton pushes (wide; pairs over b11; the check alone; the rule card; the tug pn on a second host; neutrons; the card)
S.append(slide('s11','t-concept wide','Every proton pushes','The forces','Reading §11.1.2',f'''    {sim('s11-sim','pairs','The six protons of carbon-12 on a hexagon; then 15 dashed push lines appear one by one, one for each pair, and the chip 15 pairs push apart; then the hexagon moves left and four bars grow, one per nucleus: carbon-12, 6 protons, 15 pairs; iron-56, 26 protons, 325 pairs; tin-120, 50 protons, 1,225 pairs; lead-208, 82 protons, 3,321 pairs; then chips with each nucleus\'s neutrons, 6, 30, 70 and 126, and 44 more neutrons than protons under lead-208.')}
{band('s11-row','b11',caps('s11',[('Carbon-12 has 6 protons.','carbon-12'),('6 protons make 15 pairs that push apart.','the pairs'),('Lead-208 has 82 protons. About how many pairs push apart?','predict'),
  ('Lead-208: 3,321 pairs. The pairs grow much faster than the protons.','the bars'),('Lead-208: 82 protons, 126 neutrons.','the neutrons')]),'s11-sim')}
{cover('s11-cq',check('s11','Why do heavy stable nuclei, like lead-208, have more neutrons than protons?',['Neutrons are negative and cancel the protons\' charge.','Neutrons add pull without adding any push.','Neutrons are lighter, so the nucleus stays small.'],True,'B. Every proton pushes on every other. A neutron only adds pull.','B',
  ['Neutrons have no charge at all. They help because they attract without pushing.','Right. Every proton pushes on every other. A neutron only adds pull.','A neutron\'s mass is about equal to a proton\'s. Mass is not the reason.'],'u111-r5'),'check','pcover pchk')}
{cover('s11-cv',rulecard('s11-rule',['A neutron has no charge, so it adds pull without push.','That is why heavier stable nuclei have more neutrons.']),'rule')}
    {sim('s11-sim2','tug','A sketch: a proton and a neutron 1 femtometer apart with solid pull arrows pointing in at each and no push arrows, the label no charge: no push, and the scale bar.',' over')}
{band('s11-row2','b11',caps('s11',[('A proton and a neutron: pull, but no push.','the answer picture')],start=5),'s11-sim2')}
{cover('s11-cv2',card('s11-c1','A limit',ps(['But too many neutrons is unstable too.','Period 2 shows the limit.']),'the card'),'card')}''',
 'The page\'s §11.1.2: "So every proton pushes on every other proton. In carbon-12, the 6 protons make 15 pairs that push apart. In lead-208, the 82 protons make 3,321." "Neutrons help. The strong force attracts a neutron, and a neutron has no charge. So it adds pull without adding push. That is why heavier stable nuclei have more neutrons than protons. But adding neutrons has a limit. A nucleus with too many of them is also unstable." '
 'The pairs are Z(Z − 1)/2, said: "each proton with each other proton, counted once": 6 × 5 ÷ 2 = 15; 82 × 81 ÷ 2 = 3,321. Iron-56 (325) and tin-120 (1,225) are from the page\'s model. The bars are in proportion; carbon-12\'s is a stub, which is the point. Only the protons are drawn. '
 'The check is u111-r5, cut (plan call 5); the bank\'s options in full: "Neutrons add strong-force attraction without adding any push." / "Neutrons carry a negative charge that cancels the protons\' charge." / "Neutrons are much lighter, so they keep the nucleus small."; its fourth option, said: "Neutrons push the protons apart so that more of them fit in." Feedback: "Neutrons do not push. They are attracted to the other nucleons by the strong force, and they have no charge." ' + mis(4),
 [dict(show=['s11-sim','s11-row','s11-p0'],stage='s11-sim:c12/still',focus='s11-sim',note='Carbon-12 has 6 protons, drawn on a hexagon. Only the protons are drawn. Ask: how many pairs of protons push on each other?'),
  dict(show='s11-p1',stage='s11-sim:c12',note='The lines appear one by one: each proton with each other proton, counted once. 6 protons make 15 pairs that push apart.'),
  dict(show='s11-p2',note='Prediction: lead-208 has 82 protons. About how many pairs push apart? Students write a number. Collect three; most will guess a few hundred.'),
  dict(show='s11-p3',stage='s11-sim:bars',note='Lead-208: 3,321 pairs. The pairs grow much faster than the protons: 82 × 81 ÷ 2. Iron-56 has 325 and tin-120 1,225. The prediction\'s answer.'),
  dict(hide=['s11-sim','s11-row'],show=['s11-cq','s11-check'],note='The check stands alone, its subject in its stem. Hands up for A, B or C. Listen for "neutrons cancel the charge" (misconception 4).'),
  ansframe('s11','B',ans_note('B','neutrons add pull without adding any push. Every proton pushes on every other proton; a neutron only adds attraction.',[('A','neutrons are negative and cancel the protons\' charge','neutrons have no charge at all; they help because they attract without pushing.'),('C','neutrons are lighter, so the nucleus stays small','a neutron\'s mass is about equal to a proton\'s; mass is not the reason.'),('the cut option D','neutrons push the protons apart so more fit in','neutrons do not push; they are attracted to the other nucleons by the strong force, and they have no charge.')])),
  dict(hide='s11-cq',show=['s11-cv','s11-rule'],note='Students copy the rule card: a neutron has no charge, so it adds pull without push. That is why heavier stable nuclei have more neutrons.'),
  dict(hide='s11-cv',show=['s11-sim2','s11-row2','s11-p5'],stage='s11-sim2:pn',focus='s11-sim2',note='The answer\'s picture: a proton and a neutron, 1 femtometer apart. Pull, but no push: the neutron has no charge.'),
  dict(hide=['s11-sim2','s11-row2'],show=['s11-sim','s11-row','s11-p4'],stage='s11-sim:neutrons',focus='s11-sim',note='Lead-208: 82 protons, 126 neutrons: 44 more neutrons than protons. Carbon-12 has 6 and 6; the heavier the nucleus, the more extra neutrons.'),
  dict(hide=['s11-sim','s11-row'],show=['s11-cv2','s11-c1'],note='But too many neutrons is unstable too. Period 2 shows the limit, on the chart of every known nucleus.')]))
# ---------- 12 one picture (t-summary tfill: the tug sum left, the review table right, one row per press; the thread, the write, the sample)
RV = [('Chemical change','Atoms trade partners. Every nucleus stays the same.'),
      ('Nuclear change','A nucleus changes, so the element can change. Far more energy per mole.'),
      ('A nuclide','Z protons and N = A − Z neutrons.'),
      ('Forces','A short-range pull holds nucleons. The push between protons reaches across.')]
rvr = '\n'.join(f'          <tr><td><span class="rv" id="s12-r{k+1}" data-label="row {k+1}"><span class="ro">{a}</span><span class="rx">{b}</span></span></td></tr>' for k, (a, b) in enumerate(RV))
S.append(slide('s12','t-summary tfill','One picture: a short pull against a long push','Summary','Reading §11.1 Review',f'''    <div class="s12l"><div class="pcol" id="s12-pc">{sim('s12-sim','tug','A sketch nucleus of 19 discs, 8 protons and 11 neutrons; one proton at its left edge is ringed; short solid green links join it to its touching neighbors, labeled pull: only near neighbors; long dashed lines join it to every other proton, labeled push: every other proton.')}{mcaps('s12-sim',[0],'s12-cap')}</div>
      <div class="card" id="s12-th" data-label="the thread"><p>A stable nucleus has the right mix of neutrons and protons.</p></div>
      <div class="qrow" id="s12-wr" data-label="write 90 s"><div class="card"><ol class="frames"><li>A nucleus holds together because {GAP}.</li></ol>{bank(["strong nuclear force","near neighbors","push","neutrons","no charge"])}</div><div class="timer"></div></div>
      <div class="card reg" id="s12-sa" data-label="sample answer"><p class="tag">Sample</p><p>A nucleus holds together because the strong nuclear force pulls near neighbors.</p><p>Neutrons add pull with no push.</p></div>
    </div>
    <div class="s12r">
      <table class="tbl rvt" id="s12-tbl" data-label="the review table">
        <tbody>
{rvr}
        </tbody>
      </table>
    </div>''',
 'One picture closes period 1: the short pull against the long push, and the page\'s review lines for 11.1.1 and 11.1.2, cut, one row per press. The page\'s review: "11.1.1 Chemical reactions rearrange atoms through their electrons; nuclear reactions change nuclei, can change one element into another, and release thousands to millions of times more energy per mole." '
 '"11.1.2 A nuclide is set by Z protons and N = A − Z neutrons. The short-range strong force holds nucleons together against the long-range push between protons." The thread: "A stable nucleus has the right mix of neutrons and protons." '
 'Period 1 ends here; the missions "Nuclear or chemical" (11.1.1) and "Read the nucleus" (11.1.2) fill the rest of the period. The next period opens with the warm-up and the band.',
 [dict(show='s12-tbl',stage='s12-sim:sum',focus='s12-sim',note='One picture: a sketch nucleus. The ringed proton is pulled only by its touching neighbors (the solid links) and pushed by every other proton (the dashed lines). The arrows are a sketch.'),
  dict(show='s12-r1',note='Row 1, chemical change: atoms trade partners; every nucleus stays the same (slide 6).'),
  dict(show='s12-r2',note='Row 2, nuclear change: a nucleus changes, so the element can change, with far more energy per mole (slides 7 and 8).'),
  dict(show='s12-r3',note='Row 3, a nuclide: Z protons and N = A − Z neutrons (slide 9).'),
  dict(show='s12-r4',note='Row 4, forces: a short-range pull holds nucleons; the push between protons reaches across (slides 10 and 11).'),
  dict(hide='s12-pc',show='s12-th',note='The thread, said together: a stable nucleus has the right mix of neutrons and protons. Period 2 finds that mix on a chart.'),
  dict(show='s12-wr',timer=90,label='write 90 s',note='Ninety seconds: "A nucleus holds together because ____." The word bank stays up. Circulate.'),
  dict(hide='s12-wr',show='s12-sa',note='The sample: the strong nuclear force pulls near neighbors; neutrons add pull with no push. End of period 1; the missions next.')]))
# ---------- 13 warm-up (period 2 starts; the questions first, then the timer with the frames and the bank, then one answer per press)
S.append(slide('s13','t-turn two','Warm-up','Warm-up','Reading §11.1.1 to §11.1.2',f'''    <div class="qrow" id="s13-q" data-label="answer in your notebook, 90 s">
      <div class="card"><p>Answer in your notebook.</p><ol class="frames"><li>Carbon-14 has {GAP} neutrons.</li><li>A change of element is a {GAP} change.</li><li>Across the whole nucleus, protons {GAP}.</li></ol>{bank(["8","6","nuclear","chemical","push","pull"])}</div>
      <div class="timer"></div>
    </div>
    <table class="tbl fill wu" id="s13-tbl">
      <thead><tr><th>Question</th><th>Answer</th></tr></thead>
      <tbody>
        <tr><td>How many neutrons are in <span class="nw">carbon-14, {isn(14,6,'C')}?</span></td><td class="slot"><span data-b="s13-a1" data-label="answer 1">{eqline('8: N = 14 − 6.')}</span></td></tr>
        <tr><td>An atom becomes a new element. Chemical or nuclear change?</td><td class="slot"><span data-b="s13-a2" data-label="answer 2">Nuclear: its nucleus changed.</span></td></tr>
        <tr><td>Which reaches across the whole nucleus: the pull or the push?</td><td class="slot"><span data-b="s13-a3" data-label="answer 3">The push between protons. The pull reaches only near neighbors.</span></td></tr>
      </tbody>
    </table>''',
 'Period 2 starts here. The three questions retrieve period 1: counting nucleons (slide 9), nuclear against chemical change (slides 6 and 7), and the reach of the two forces (slides 10 and 11). Question 1 leads to carbon-14 on slide 15. The frames and the bank are the RULES 7 support for the written answers.',
 [dict(note='Students read the three questions while you take attendance.'),
  dict(show='s13-q',timer=90,note='Ninety seconds. Students answer in the notebook with the three frames; the word bank stays up.'),
  dict(show='s13-a1',note='8: N = 14 − 6. Listen for 14 (the mass number) and 6 (the protons).'),
  dict(show='s13-a2',note='Nuclear: its nucleus changed. A chemical reaction never changes the element.'),
  dict(show='s13-a3',note='The push between protons reaches across the whole nucleus. The pull reaches only near neighbors.')]))
# ---------- 14 which nuclei are stable? (wide; the chart over b11; the check alone as the prediction; the rule card; all/stable)
S.append(slide('s14','t-concept wide','Which nuclei are stable?','The band of stability','Reading §11.1.3',f'''    {sim('s14-sim','chart','A chart of nuclides, protons across and neutrons up, for the light nuclei, protons 1 to 20 and neutrons 0 to 30: every known nuclide one square, the stable ones dark; then the others fade and only the stable ones stay, in one narrow strip; then a dashed line N = Z and a ring on calcium-40, 20 protons and 20 neutrons; then the view zooms out to every stable nucleus up to lead-208, the strip bending toward more neutrons, rings on iron-56 and lead-208.')}
{band('s14-row','b11',caps('s14',[('Known light nuclei: protons across, neutrons up.','the chart'),('Keep only the stable ones. Where on the graph will they be?','predict'),('The stable ones gather in one narrow strip: the band of stability.','stable only'),
  ('Light stable nuclei sit near the line N = Z. Calcium-40 has 20 of each.','the line'),('Every stable nucleus to lead-208. The band bends toward more neutrons.','the answer picture')]),'s14-sim')}
{cover('s14-cq',check('s14','Calcium-40: 20 protons, 20 neutrons. Lead-208: 82 protons, 126 neutrons. Both are stable. What does the band do?',['Follows N = Z, then bends toward more neutrons.','Follows N = Z for every element.','Bends toward more protons in heavy nuclei.'],True,'A. Calcium-40: 1.00 neutron per proton. Lead-208: 1.54.','A',
  ['Right. Calcium-40: 1.00 neutron per proton. Lead-208: 1.54.','Lead-208 has 126 neutrons and 82 protons. Heavy stable nuclei need extra neutrons.','Lead-208 has more neutrons than protons, not fewer.'],'u111-r6'),'check','pcover pchk')}
{cover('s14-cv',rulecard('s14-rule',['More than 3,000 nuclides are known. Only about 250 are stable.','Every nuclide outside the band is radioactive.','Sooner or later it decays toward the band.']),'rule')}''',
 'The page\'s §11.1.3: "More than 3,000 nuclides are known. Only about 250 of them are stable. Graph every known nuclide by its protons and its neutrons. The stable ones fall in a narrow strip. It is called the band of stability. Every nuclide outside it is radioactive. Sooner or later it decays toward the band." '
 '"For light elements, the band follows the line N = Z. Carbon-12 has 6 protons and 6 neutrons. Calcium-40 has 20 of each. It is the heaviest stable nuclide with equal numbers. Then the band bends toward more neutrons. Iron-56 has 1.15 neutrons per proton. Lead-208 has 1.54." '
 'The chart is the IAEA\'s (its LiveChart, data file 2023-10-18), drawn from the page\'s own data: 3,215 known nuclides, 244 stable (the IAEA\'s count; "about 250" in prose). Before slide 16 the known cells are one neutral color and the stable ones dark (plan call 9). '
 'Ask the page\'s ag4 aloud: "A stable nucleus always has equal numbers of protons and neutrons." The check is u111-r6, cut; its fourth option, said: "It contains only nuclei with as many neutrons as protons." Feedback: "Lead-208 is stable with 44 more neutrons than protons." ' + mis(3),
 [dict(show=['s14-sim','s14-row','s14-p0'],stage='s14-sim:light/all',focus='s14-sim',note='Known light nuclei: protons across, neutrons up. Each square is one nuclide; the dark ones are stable. The data are the IAEA\'s.'),
  dict(show='s14-p1',note='Prediction: keep only the stable ones. Where on the graph will they be? Students point or sketch. Collect three ideas.'),
  dict(show='s14-p2',stage='s14-sim:light/stable',note='The others fade. The stable ones gather in one narrow strip: the band of stability. The prediction\'s answer.'),
  dict(show='s14-p3',stage='s14-sim:light/line',note='Light stable nuclei sit near the dashed line N = Z: as many neutrons as protons. Calcium-40 has 20 of each, the heaviest stable nuclide with equal numbers.'),
  dict(hide=['s14-sim','s14-row'],show=['s14-cq','s14-check'],note='The check is the prediction for the whole chart. Hands up for A, B or C. Listen for "stable means equal" (misconception 3).'),
  ansframe('s14','A',ans_note('A','it follows N = Z for light nuclei, then bends toward more neutrons. Lead-208 has 1.54 neutrons per proton; calcium-40 has 1.00.',[('B','follows N = Z for every element','lead-208 has 126 neutrons and 82 protons; heavy stable nuclei need extra neutrons.'),('C','bends toward more protons in heavy nuclei','lead-208 has more neutrons than protons, not fewer.'),('the cut option D','only nuclei with as many neutrons as protons','lead-208 is stable with 44 more neutrons than protons.')])),
  dict(hide='s14-cq',show=['s14-cv','s14-rule'],note='Students copy the rule card: more than 3,000 nuclides are known; only about 250 are stable (the IAEA lists 244). Every nuclide outside the band is radioactive. Sooner or later it decays toward the band.'),
  dict(hide='s14-cv',show=['s14-sim','s14-row','s14-p4'],stage='s14-sim:all/stable',focus='s14-sim',note='The answer\'s picture: the view zooms out to every stable nucleus, up to lead-208. The band bends toward more neutrons: iron-56 has 1.15 neutrons per proton, lead-208 1.54.')]))
# ---------- 15 neutrons per proton (wide; the rule card, the Watch, Finish-it and On-your-own cards cover the picture; carbon)
S.append(slide('s15','t-concept wide','Neutrons per proton','The band of stability','Reading §11.1.3',f'''{cover('s15-cv',rulecard('s15-rule',['Neutrons for each proton (N/Z) tells where a nuclide sits.','Compare it with the stable isotopes of the same element.']),'rule')}
{cover('s15-cv1',stepcard('s15-w','Watch',[(eqline('Iron-56: N = 56 − 26 = 30'),'the neutrons'),(eqline('N/Z = 30 ÷ 26 = 1.15')+' neutrons per proton','the ratio'),("Check: more than 1.00, the light nuclei's value.",'the check')],'watch'),'watch')}
{cover('s15-cv2',stepcard('s15-f','Finish it',[(eqline('126 ÷ 82 = 1.54')+': about three neutrons for every two protons.','the answer')],'finish it',head=(eqline('Lead-208: N = 208 − 82 = 126')+'. What is N/Z?','the question')),'finish it')}
{cover('s15-cv3',stepcard('s15-o','On your own',[(eqline('8 ÷ 6 = 1.33')+': above both. Too many neutrons to be stable.','the answer')],'on your own',head=(f"Carbon-14, {isn(14,6,'C')}: find N/Z. Above or below carbon's stable 1.00 and 1.17?",'the question')),'on your own')}
    {sim('s15-sim','chart','The light chart of stable nuclei with carbon\'s column framed: carbon-12, N/Z 1.00, and carbon-13, N/Z 1.17, at their stable squares, and a ring at carbon-14, N/Z 1.33, outlined; then its label adds radioactive.')}
{band('s15-row','b11',caps('s15',[("Carbon's stable isotopes, and carbon-14.",'the answer picture'),('Carbon-14 is radioactive.','carbon-14')]),'s15-sim')}''',
 'The page\'s §11.1.3: "The neutron-to-proton ratio, N/Z, places a nuclide against the band. Compare it with the stable isotopes of the same element. Carbon\'s stable isotopes are carbon-12 and carbon-13. Their ratios are 1.00 and 1.17. Carbon-14 is 1.33. It has more neutrons than any stable carbon nucleus. It is radioactive." '
 'Plain words first: neutrons for each proton, the neutron-to-proton ratio. The Watch is the page\'s we7; the Finish it is we8 (its hint: "Neutrons on top, protons below."; the slips 0.651, the ratio turned upside down, and 2.537, A over Z); the On your own is we9 (the slips 0.75 and 2.333). '
 'The page\'s ratios are rounded to two decimals. Iron-56\'s 1.15 lies between the light nuclei\'s 1.00 and lead-208\'s 1.54 (said after the Finish it).',
 [dict(show=['s15-cv','s15-rule'],stage='s15-sim:carbon',note='Students copy the rule card: neutrons for each proton, N/Z, tells where a nuclide sits. Compare it with the stable isotopes of the same element.'),
  dict(hide='s15-cv',show=['s15-cv1','s15-w','s15-w1'],note='Watch (the page\'s we7): iron-56. N = 56 − 26 = 30 neutrons.'),
  dict(show='s15-w2',note='N/Z = 30 ÷ 26 = 1.15 neutrons per proton. Neutrons on top, protons below.'),
  dict(show='s15-w3',note='Check: more than 1.00, the light nuclei\'s value. The band has started to bend.'),
  dict(hide='s15-cv1',show=['s15-cv2','s15-f','s15-f-q'],note='Finish it (the page\'s we8): lead-208, N = 208 − 82 = 126. What is N/Z? Listen for 0.651 (upside down) and 2.537 (A over Z).'),
  dict(show='s15-f1',note='126 ÷ 82 = 1.54: about three neutrons for every two protons. Iron-56\'s 1.15 lies between the light nuclei\'s 1.00 and lead-208\'s 1.54.'),
  dict(hide='s15-cv2',show=['s15-cv3','s15-o','s15-o-q'],note='On your own (the page\'s we9): carbon-14. Find N/Z. Above or below carbon\'s stable 1.00 and 1.17? Students work alone.'),
  dict(show='s15-o1',note='8 ÷ 6 = 1.33: above both. Too many neutrons to be stable.'),
  dict(hide='s15-cv3',show=['s15-sim','s15-row','s15-p0'],focus='s15-sim',note='The answer\'s picture: carbon\'s stable isotopes, carbon-12 and carbon-13, in the band, and carbon-14 above them, ringed.'),
  dict(show='s15-p1',stage='s15-sim:carbon/14',note='Carbon-14 is radioactive. Slide 16 asks which way it decays.')]))
# ---------- 16 off the band: which way to decay (wide; the prediction and the rule card cover the chart; regions; the check; arrows; the card)
S.append(slide('s16','t-concept wide','Off the band: which way to decay','Which way to decay','Reading §11.1.3',f'''{cover('s16-cv0',bigcard('s16-pr',['Carbon-14 has too many neutrons.','How could its nucleus fix that?'],'predict'),'predict')}
{cover('s16-cv',rulecard('s16-rule',['Above the band: too many neutrons. A neutron becomes a proton (beta decay).','Below the band: too many protons. A proton becomes a neutron.','Beyond lead: mainly alpha decay, losing 2 protons and 2 neutrons.'],tag='How it tends to decay'),'rule')}
    {sim('s16-sim','chart','The whole chart of known nuclides, each square in the color of how it decays, with a key: stable dark, beta decay blue, a proton becomes a neutron red-orange, alpha decay gold, other neutral; the notes too many neutrons above the band, too many protons below it, beyond lead past lead; then three arrows from beside each region toward the band along each decay\'s true step: beta: n to p, p to n, alpha: loses 2 p, 2 n.')}
{band('s16-row','b11',caps('s16',[('Every known nuclide, colored by how it decays.','the regions'),('Each decay moves a nuclide toward the band.','the answer picture')]),'s16-sim')}
{cover('s16-cq',check('s16','Phosphorus-32 has 17 neutrons. Its only stable isotope, phosphorus-31, has 16 neutrons. How will it decay?',['Alpha decay: it loses 2 protons and 2 neutrons.','A proton becomes a neutron.','Beta decay: a neutron becomes a proton.'],True,'C. More neutrons than the stable isotope: above the band.','C',
  ['Alpha decay is mainly for heavy nuclei beyond lead. Phosphorus is light.','That fixes too many protons. Phosphorus-32 has too many neutrons.','Right. More neutrons than the stable isotope: above the band.'],'u111-r7'),'check','pcover pchk')}
{cover('s16-cv2',card('s16-c1','A proton becomes a neutron',ps(['The nucleus gives off a positron, or captures one of its own electrons.','A positron is like an electron, with charge +1.']),'the card'),'card')}''',
 'The page\'s §11.1.3: "Above the band, a nuclide has too many neutrons for its protons. It tends to undergo beta decay. A neutron becomes a proton, and a fast electron leaves. Carbon-14 and iodine-131 decay this way. Below the band, a nuclide has too many protons. It tends to turn a proton into a neutron. It gives off a positron, or it captures one of its own electrons. A positron is like an electron, but its charge is +1. Fluorine-18 decays this way." '
 '"Beyond lead, no nuclide is stable at all. These heavy nuclei mainly give off an alpha particle. That is two protons and two neutrons together. It makes the nucleus smaller. Uranium-238 and radium-226 decay this way." The equations are Lesson 11.2\'s. '
 'From here on the chart colors each cell by how it decays (the IAEA\'s modes); neutron and proton emission, the rarer modes and the unknown ones share one neutral "other". The arrows show each decay\'s true step: beta one right and one down, a proton to a neutron one left and one up, alpha two left and two down. '
 'The check is u111-r7, cut; the bank\'s full right option: "By beta decay, turning a neutron into a proton"; its fourth option, said: "It does not decay: one extra neutron keeps it stable." Feedback: "Phosphorus has only one stable isotope, phosphorus-31. Phosphorus-32 is radioactive." The IAEA lists phosphorus-32 as a beta emitter, half-life 14.3 days. '
 'Honors (said only): positron emission and electron capture written as equations are Lesson 11.2\'s Honors box.',
 [dict(show=['s16-cv0','s16-pr'],note='Prediction: carbon-14 has too many neutrons (slide 15). How could its nucleus fix that? Collect ideas: lose a neutron? turn a neutron into something?'),
  dict(hide='s16-cv0',show=['s16-cv','s16-rule'],note='Students copy the rule card. Above the band: too many neutrons; a neutron becomes a proton, beta decay. Below the band: too many protons; a proton becomes a neutron. Beyond lead: mainly alpha decay, losing 2 protons and 2 neutrons. The prediction\'s answer for carbon-14: beta decay.'),
  dict(hide='s16-cv',show=['s16-sim','s16-row','s16-p0'],stage='s16-sim:regions',focus='s16-sim',note='Every known nuclide, colored by how it decays: blue above the band, red-orange below it, gold beyond lead. The key is on the chart.'),
  dict(hide=['s16-sim','s16-row'],show=['s16-cq','s16-check'],note='The check stands alone, its subject in its stem: phosphorus-32. Hands up for A, B or C.'),
  ansframe('s16','C',ans_note('C','beta decay: a neutron becomes a proton. It has more neutrons than the stable isotope, so it sits above the band; the IAEA lists it as a beta emitter.',[('A','alpha decay','alpha decay is mainly for heavy nuclei beyond lead; phosphorus is light.'),('B','a proton becomes a neutron','that fixes too many protons; phosphorus-32 has too many neutrons.'),('the cut option D','it does not decay','phosphorus has only one stable isotope, phosphorus-31; phosphorus-32 is radioactive.')])),
  dict(hide='s16-cq',show=['s16-sim','s16-row','s16-p1'],stage='s16-sim:arrows',focus='s16-sim',note='The answer\'s picture: each decay moves a nuclide toward the band. Beta: a neutron becomes a proton. Below: a proton becomes a neutron. Alpha: loses 2 protons and 2 neutrons. Carbon-14 and iodine-131 beta decay; fluorine-18 turns a proton into a neutron; uranium-238 and radium-226 mainly give off alpha particles.'),
  dict(hide=['s16-sim','s16-row'],show=['s16-cv2','s16-c1'],note='How a proton becomes a neutron: the nucleus gives off a positron, or captures one of its own electrons. A positron is like an electron, with charge +1.')]))
# ---------- 17 past lead (wide; the check alone as the prediction; lead; gaps; two cards)
S.append(slide('s17','t-concept wide','Past lead','Patterns among stable nuclei','Reading §11.1.4',f'''{cover('s17-cq',check('s17','Bismuth-209 was thought stable until 2003. Then its alpha decay was detected. Which is correct?',['It decays so fast none is in nature.','Every element beyond lead is radioactive, bismuth too.','Bismuth has a stable isotope.'],True,'B. Half of any sample takes about 2 × 10¹⁹ years to decay (its half-life).','B',
  ['It decays so slowly that nearly all bismuth in nature is still bismuth-209.','Right. No element beyond lead, Z = 82, has a stable isotope. Bismuth-209 decays very slowly.','That was the old view. Since 2003, the heaviest element with a stable isotope is lead.'],'u111-r11'),'check','pcover pchk')}
    {sim('s17-sim','chart','The whole chart of stable nuclei with the column of lead, Z = 82, marked by a line, everything right of it shaded, no stable nuclei, and a ring on bismuth-209; then the columns of technetium, 43, and promethium, 61, framed: no stable isotope.')}
{band('s17-row','b11',caps('s17',[('No element beyond lead has a stable isotope.','the answer picture'),('Technetium (43) and promethium (61) have none either.','the gaps')]),'s17-sim')}
{cover('s17-cv',card('s17-c1','Technetium',ps(['So all technetium is made, not mined.','Hospitals use technetium-99m soon after it is made.']),'the card'),'card')}
{cover('s17-cv2',card('s17-c2','Stability',ps(['Stability is a matter of degree.',"Uranium-238's half-life is 4.47 billion years, about Earth's age."]),'the stability card'),'card')}''',
 'The page\'s §11.1.4: "The band ends at lead. No element beyond lead, atomic number 82, has a stable isotope. Bismuth-209 has 83 protons. It was counted as stable until 2003, when its alpha decay was detected. Its half-life is about 2 × 10¹⁹ years. Two lighter elements also have no stable isotope: technetium (43) and promethium (61). So all technetium is made, not mined. Hospitals use technetium-99m soon after it is made, because its half-life is only 6 hours." '
 '"Stability is a matter of degree. Some radioactive nuclides last a fraction of a second. Uranium-238 has a half-life of 4.47 billion years, about the age of Earth. So it is still found in rocks." The half-life is said in plain words first: the time for half of any sample to decay (Lesson 11.3 works with it). '
 'Bismuth-209 was counted as stable until 2003 (de Marcillac and others); it becomes thallium-205. Ask the bank\'s u111-r9 aloud: which element has no stable isotope at all? (technetium, Z = 43; not magnesium, which has three stable isotopes; not lead, whose lead-208 is the heaviest stable nuclide; not strontium, which has four). '
 'The check is u111-r11, cut; its fourth option, said: "Alpha decay turns bismuth-209 into a heavier nucleus." Feedback: "An alpha particle carries off 4 nucleons. Bismuth-209 becomes thallium-205, a lighter nucleus." Predict-now Q3 is answered here. ' + mis(6),
 [dict(show=['s17-cq','s17-check'],note='The check is the prediction: bismuth-209 was thought stable until 2003, then its alpha decay was detected. Which is correct? Hands up for A, B or C.'),
  ansframe('s17','B',ans_note('B','every element beyond lead is radioactive, bismuth included. No element beyond lead, Z = 82, has a stable isotope; bismuth-209 just decays very slowly: half of any sample takes about 2 × 10¹⁹ years.',[('A','it decays so fast none is in nature','it decays so slowly that nearly all of the bismuth in nature is still bismuth-209.'),('C','bismuth has a stable isotope','that was the old view; since 2003, the heaviest element with a stable isotope is lead.'),('the cut option D','alpha decay makes it heavier','an alpha particle carries off 4 nucleons; bismuth-209 becomes thallium-205, a lighter nucleus.')])),
  dict(hide='s17-cq',show=['s17-sim','s17-row','s17-p0'],stage='s17-sim:lead',focus='s17-sim',note='The answer\'s picture: lead, Z = 82. Right of it, no stable nuclei. Bismuth-209 is ringed: no longer counted as stable.'),
  dict(show='s17-p1',stage='s17-sim:gaps',note='Technetium (43) and promethium (61) have no stable isotope either: their columns are framed, empty of stable squares. Ask u111-r9 aloud.'),
  dict(hide=['s17-sim','s17-row'],show=['s17-cv','s17-c1'],note='So all technetium is made, not mined. Hospitals use technetium-99m soon after it is made: its half-life is only 6 hours (Lesson 11.3).'),
  dict(hide='s17-cv',show=['s17-cv2','s17-c2'],note='Stability is a matter of degree: some radioactive nuclides last a fraction of a second; uranium-238\'s half-life is 4.47 billion years, about Earth\'s age, so it is still found in rocks. Predict-now Q3 comes back on slide 24.')]))
# ---------- 18 even or odd? (wide; evens over b11; the check alone; the rule card)
S.append(slide('s18','t-concept wide','Even or odd?','Patterns among stable nuclei','Reading §11.1.4',f'''    {sim('s18-sim','evens','One bar, 244 stable nuclides (IAEA); then it divides into three bars in proportion: even-even, even protons and even neutrons, 140; one even, one odd, 100; odd-odd, odd protons and odd neutrons, 4; then the four odd-odd nuclei with every nucleon drawn: hydrogen-2, lithium-6, boron-10 and nitrogen-14.')}
{band('s18-row','b11',caps('s18',[('The IAEA lists 244 stable nuclides.','the bar'),("Count each one's protons and neutrons. Mostly even, or mostly odd?",'predict'),('140 are even-even. Only 4 are odd-odd.','the split'),('The four odd-odd nuclides. All are light.','the four')]),'s18-sim')}
{cover('s18-cq',check('s18','Stable nuclides: 140 even-even, only 4 odd-odd. What does this suggest?',['Paired nucleons tend to make a nucleus stable.','Odd numbers make a nucleus too heavy.','An odd proton count makes a nucleus radioactive.'],True,'A. Paired nucleons tend to be held more tightly.','A',
  ['Right. Paired nucleons tend to be held more tightly.','Mass depends on how many nucleons there are, not on odd or even.',"Nitrogen-14 has 7 protons and is stable. By the IAEA's list, so are 51 other nuclides with odd numbers of protons."],'u111-r10'),'check','pcover pchk')}
{cover('s18-cv',rulecard('s18-rule',['Inside a nucleus, protons pair with protons, neutrons with neutrons.','Paired nucleons tend to be held more tightly.']),'rule')}''',
 'The page\'s §11.1.4: "Stable nuclei also favor even numbers. The IAEA lists 244 nuclides as stable. Of these, 140 have even numbers of both protons and neutrons. Only four have odd numbers of both. All four are light: hydrogen-2, lithium-6, boron-10 and nitrogen-14. Inside a nucleus, protons pair with protons and neutrons with neutrons. Paired nucleons tend to be held more tightly." '
 'The 100 "one even, one odd" is 244 − 140 − 4, counted from the page\'s chart. Every nucleon of the four is drawn; not to scale. '
 'The check is u111-r10, cut; its fourth option, said: "Even numbers are found mainly among the light stable nuclei." Feedback: "Lead-208, with 82 protons and 126 neutrons, is even-even and stable." '
 'Honors (said only, never assessed): the magic numbers 2, 8, 20, 28, 50, 82 and 126 make complete shells in the nucleus (OpenStax); tin, with 50 protons, has 10 stable isotopes; helium-4, oxygen-16, calcium-40 and lead-208 are doubly magic.',
 [dict(show=['s18-sim','s18-row','s18-p0'],stage='s18-sim:all',focus='s18-sim',note='The IAEA lists 244 stable nuclides: one bar.'),
  dict(show='s18-p1',note='Prediction: count each one\'s protons and neutrons. Mostly even, or mostly odd? Hands up for each.'),
  dict(show='s18-p2',stage='s18-sim:split',note='The bar splits: 140 are even-even, even protons and even neutrons; 100 have one even and one odd; only 4 are odd-odd. The prediction\'s answer: mostly even.'),
  dict(show='s18-p3',stage='s18-sim:oo',note='The four odd-odd nuclides, every nucleon drawn: hydrogen-2, lithium-6, boron-10 and nitrogen-14. All are light.'),
  dict(hide=['s18-sim','s18-row'],show=['s18-cq','s18-check'],note='The check stands alone, its numbers in its stem. Hands up for A, B or C.'),
  ansframe('s18','A',ans_note('A','paired protons and paired neutrons tend to make a nucleus stable: nucleons pair up inside a nucleus, and paired nucleons tend to be held more tightly.',[('B','odd numbers make a nucleus too heavy','mass depends on how many nucleons there are, not on whether the counts are odd; four odd-odd nuclides are stable.'),('C','an odd proton count makes a nucleus radioactive','nitrogen-14 has 7 protons and is stable; by the IAEA\'s list, so are 51 other nuclides with odd numbers of protons.'),('the cut option D','even numbers mainly among light nuclei','lead-208, with 82 protons and 126 neutrons, is even-even and stable.')])),
  dict(hide='s18-cq',show=['s18-cv','s18-rule'],note='Students copy the rule card: inside a nucleus, protons pair with protons, neutrons with neutrons. Paired nucleons tend to be held more tightly.')]))
# ---------- 19 I do, we do, you do (t-example w58: the chart left, an accumulating column right; on the you do the picture steps back)
STEPS4 = ['Count Z protons and N = A − Z neutrons.','Compare with a stable isotope, or find N/Z.','Place it: in the band, above, below, or beyond lead.','Choose the decay that moves it toward the band.']
YD = [('1. Radium-226: 88 protons, 138 neutrons. How is it likely to decay?', '', 'Beyond lead: alpha decay. The IAEA lists its half-life as 1,600 years.'),
      ('2. Nitrogen-13: 7 protons, 6 neutrons. Stable nitrogen-14 has 7 of each. How will it decay?', '', 'Too few neutrons: a proton becomes a neutron. It becomes carbon-13.'),
      ("3. Carbon-14's decay releases 1.51 × 10⁷ kJ per mole. How many times methane's 890.8 kJ?", f'{GAP} ÷ {GAP} = {GAP}', eqline('1.51 × 10⁷ ÷ 890.8 = 1.70 × 10⁴')+': about 17,000 times.')]
ydr = '\n'.join(f'        <tr><td><span class="yq">{q}</span><span class="yfa"><span class="yf" id="s19-f{k+1}">{f}</span><span class="slot ya" data-b="s19-a{k+1}" data-label="answer {k+1}">{a}</span></span></td></tr>' for k, (q, f, a) in enumerate(YD))
S.append(slide('s19','t-example w58','Predict a decay: I do, we do, you do','Practice','Reading §11.1.3',f'''    <div class="leftcol" id="s19-lc"><div class="stack">
      {sim('s19-sim','chart','The light chart, known nuclei neutral and stable ones dark, with rings on sodium-24, 13 neutrons, and sodium-23, 12 neutrons, stable; then sodium-24\'s square turns blue with the label beta decay; then rings on fluorine-18, 9 neutrons, and fluorine-19, 10 neutrons, stable; then fluorine-18\'s square turns red-orange with the label p to n.')}
    </div></div>
    <div class="col acc" id="s19-col">
      <div class="card stepscard" id="s19-steps" data-label="steps"><p class="tag">Steps</p><ol class="steps">
''' + '\n'.join(f'        <li><span class="k">{k+1}.</span><span>{b}</span></li>' for k, b in enumerate(STEPS4)) + f'''</ol></div>
      <div class="card ido" id="s19-i" data-label="I do"><p class="tag">I do: sodium-24</p><ol class="isteps">
        <li id="s19-i1" data-label="I do: question">Sodium-24: 11 protons, 13 neutrons. Its only stable isotope, sodium-23, has 12 neutrons. How will sodium-24 decay?</li>
        <li id="s19-i2">{eqline('N/Z = 13 ÷ 11 = 1.18')}; sodium-23: {eqline('12 ÷ 11 = 1.09')}</li>
        <li id="s19-i3">More neutrons than the stable isotope: above the band</li>
        <li id="s19-i4" data-label="I do: answer">Beta decay: a neutron becomes a proton.</li></ol></div>
      <div class="card ido" id="s19-w" data-label="we do"><p class="tag">We do: fluorine-18</p><ol class="isteps">
        <li id="s19-w1" data-label="we do: question">Fluorine-18: 9 protons, 9 neutrons. Stable fluorine-19 has 10 neutrons. Which way will it decay?</li>
        <li id="s19-w2" data-label="ask first">Ask first: too few neutrons means too many protons.</li>
        <li id="s19-w3">Below the band: a proton becomes a neutron.</li>
        <li id="s19-w4" data-label="we do: answer">Fluorine-18 becomes oxygen-18.</li></ol></div>
      <div class="ydw" id="s19-yd" data-label="you do">
        <div class="qrow" id="s19-yq"><div class="card" data-zoom="none"><p>Show each step in your notebook.</p></div><div class="timer"></div></div>
        <table class="tbl compact yd ydstack" id="s19-ydt" data-label="you do table"><tbody>
{ydr}
        </tbody></table>
      </div>
    </div>
    {mcaps('s19-sim',[0],'s19-cap')}''',
 'The steps card is the page\'s method for predicting a decay: count, compare, place, choose. '
 'I do: the page\'s we10 (its check: "the IAEA chart lists sodium-24 as a beta emitter, half-life 15.0 hours"). We do: we11 (its explanation: "Too few neutrons, so too many protons: below the band. Fluorine-18 turns a proton into a neutron and becomes oxygen-18. Its positrons make PET scans possible (Lesson 11.3)."). '
 'Fluorine-18 has N = Z = 9 yet is unstable: N = Z is not enough; compare with the stable isotope. '
 'You do: row 1 is the page\'s we12 ("Radium is beyond lead, where no nuclide is stable, so it mainly sheds alpha particles."); row 2 is the bank\'s u111-r8 ("The IAEA lists nitrogen-13 as decaying this way, half-life 9.96 minutes"; its wrong answers: oxygen-13, a neutron becoming a proton; boron-9, alpha decay; capturing a neutron); row 3 is we3 ("Even a weak nuclear change outweighs a chemical one by thousands of times."; the slip 5.9 × 10⁻⁵, upside down). '
 'On the you do the picture steps back and the table takes the slide. While circulating, check the counts first.',
 [dict(show='s19-steps',stage='s19-sim:na24',focus='s19-steps',note='The steps of every task today: count the protons and neutrons, compare with a stable isotope or find N/Z, place it against the band, choose the decay that moves it toward the band.'),
  dict(hide='s19-steps',show=['s19-i','s19-i1'],stage='s19-sim:na24',focus='s19-sim',note='I do (the page\'s we10): sodium-24, 11 protons and 13 neutrons. Its only stable isotope, sodium-23, has 12. How will sodium-24 decay? Think aloud: count first.'),
  dict(show='s19-i2',stage='s19-sim:na24',note='N/Z = 13 ÷ 11 = 1.18; sodium-23: 12 ÷ 11 = 1.09.'),
  dict(show='s19-i3',note='More neutrons than the stable isotope: above the band.'),
  dict(show='s19-i4',stage='s19-sim:na24/mode',note='Beta decay: a neutron becomes a proton. Sodium-24\'s square turns blue: the IAEA lists it as a beta emitter, half-life 15.0 hours.'),
  dict(hide='s19-i',show=['s19-w','s19-w1'],stage='s19-sim:f18',note='We do (the page\'s we11): fluorine-18, 9 protons and 9 neutrons. Stable fluorine-19 has 10 neutrons. Which way will it decay? Students say each step before the press.'),
  dict(show='s19-w2',note='Ask first: too few neutrons means too many protons. N = Z is not enough here: compare with the stable isotope.'),
  dict(show='s19-w3',stage='s19-sim:f18/mode',note='Below the band: a proton becomes a neutron. Fluorine-18\'s square turns red-orange.'),
  dict(show='s19-w4',note='Fluorine-18 becomes oxygen-18. Its positrons make PET scans possible (Lesson 11.3).'),
  dict(hide=['s19-lc','s19-steps','s19-i','s19-w'],show=['s19-yd','s19-yq','s19-ydt','s19-f1','s19-f2','s19-f3'],cls={'s19':'yd'},timer=240,label='you do, 4 min',note='You do: three tasks in the notebook, one per row. Four minutes of silent work. Circulate: counts first, then compare, place and choose.'),
  dict(show='s19-a1',hide='s19-f1',note='Radium-226: beyond lead, so alpha decay. The IAEA lists it as an alpha emitter with a half-life of 1,600 years.'),
  dict(show='s19-a2',hide='s19-f2',note='Nitrogen-13: too few neutrons, so a proton becomes a neutron; it becomes carbon-13, which is stable. The IAEA lists nitrogen-13 as decaying this way, half-life 9.96 minutes.'),
  dict(show='s19-a3',hide='s19-f3',note='1.51 × 10⁷ ÷ 890.8 = 1.70 × 10⁴: about 17,000 times. Even a weak nuclear change outweighs a chemical one by thousands of times.')]))
# ---------- 20 checkpoint routine
steps = [('Think · 30 s','alone, no talking'),('Talk · 60 s','tell your partner, listen'),('Write · 90 s','use the frames'),('Self-check','Did you say what changed in the nucleus? Or what it has too many of?'),('Compare','read the sample, fix one line')]
sr = '\n'.join(f'        <li id="s20-s{k+1}"><b class="lbl">{a}</b><span>{b}</span></li>' for k, (a, b) in enumerate(steps))
S.append(slide('s20','t-routine','Checkpoint routine','Checkpoint','Objectives 11.1.1 to 11.1.3',f'''    <div class="card prompt"><p>Five steps per checkpoint.</p></div>
    {rail('s20')}
    <ol class="steprows">
{sr}
    </ol>''',
 'Routine for slides 21 to 23: think 30 s, talk 60 s, write 90 s, self-check, compare, as 7.1 and 7.4. The self-check adds the thread: "Did you say what changed in the nucleus? Or what it has too many of?"',
 [dict(note='Explain that the routine repeats for each question: think alone, talk with a partner, write with the frames, self-check, compare with the sample. The self-check asks what changed in the nucleus, or what it has too many of.')]))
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
          dict(show=f'{p}-check',cls={f'{p}-r3':'done',f'{p}-r4':'now'},note='Students tick each criterion they met and fix one line. Did they say what changed in the nucleus, or what it has too many of? ' + notes[2]),
          dict(show=f'{p}-sample',hide=f'{p}-pr',cls={f'{p}-r4':'done',f'{p}-r5':'now'},note='The question steps back for the sample (the 35-word budget). ' + notes[1])]
    return slide(sid,'t-routine',title,'Checkpoint',ref,body,'Routine: think 30 s, talk 60 s, write 90 s, self-check, compare. The question stays on screen until the sample.',fr)
S.append(checkpoint('s21','Checkpoint 1','Objective 11.1.1',
  'A student says iodine-131 is still iodine after it decays. Explain the error.',
  'Read the question. What changes in the nucleus?',
  [f'In the decay, a neutron becomes a {GAP}.',f'The atom now has {GAP} protons.',f'So it is a new element: {GAP}.'],
  ['proton','54','xenon-131','electron','53','iodine-127'],
  ['a neutron becomes a proton?','53 protons become 54?','the protons name the element: xenon-131?'],
  'In the decay, a neutron becomes a proton. The atom now has 54 protons. So it is a new element: xenon-131.',
  ['Read the prompt aloud. Ask: on slide 7, how many protons did the nucleus have after the decay?','Compare with the sample. The page\'s §11.1.1: "Now it has 54 protons, not 53. So it is no longer iodine. It is xenon-131." (slide 7)',
   'The criteria in full: a neutron becomes a proton and a fast electron leaves; the proton count goes from 53 to 54; the number of protons names the element, so it is xenon-131.'],
  '"it is still iodine, just lighter" (' + mis(1) + ')'))
S.append(checkpoint('s22','Checkpoint 2','Objective 11.1.2',
  'A student says neutrons hold a nucleus together by canceling the protons\' charge. Explain the error.',
  'Read the question. What charge does a neutron have?',
  [f'Neutrons have {GAP} charge.',f'The strong force pulls each nucleon to its {GAP}.',f'So a neutron adds {GAP} without adding any push.'],
  ['no','nearest neighbors','pull','negative','push'],
  ['neutrons have no charge?','the strong force pulls near neighbors?','a neutron adds pull, no push?'],
  'Neutrons have no charge. The strong force pulls each nucleon to its nearest neighbors. So a neutron adds pull without adding any push.',
  ['Read the prompt aloud. Ask: on slide 11, what did the proton and the neutron do to each other?','Compare with the sample. The page\'s §11.1.2: "The strong force attracts a neutron, and a neutron has no charge. So it adds pull without adding push." (slides 10 and 11)',
   'The criteria in full: neutrons have no charge, so they cancel nothing; the strong nuclear force attracts any two close nucleons; a neutron adds pull and no push.'],
  '"neutrons are negative" (' + mis(4) + '; u111-r5\'s wrong option)'))
S.append(checkpoint('s23','Checkpoint 3','Objective 11.1.3',
  'A student says a nuclide below the band becomes stable by beta decay. Explain the error.',
  'Read the question. What does a nuclide below the band have too many of?',
  [f'Below the band, a nuclide has too many {GAP}.',f'Beta decay turns a neutron into a {GAP}, so that gets worse.',f'Instead, a proton becomes a {GAP}.'],
  ['protons','proton','neutron','neutrons','electron'],
  ['below the band: too many protons?','beta decay adds a proton?','a proton must become a neutron?'],
  'Below the band, a nuclide has too many protons. Beta decay turns a neutron into a proton, so that gets worse. Instead, a proton becomes a neutron.',
  ['Read the prompt aloud. Ask: on slide 16, what does a nuclide below the band have too many of?','Compare with the sample. The bank\'s u111-r12, this checkpoint\'s source: "Below the band means too many protons. Beta decay turns a neutron into a proton, which makes that worse; the nuclide needs a proton to become a neutron." (slide 16)',
   'The criteria in full: below the band means too many protons; beta decay adds a proton and moves it farther from the band; a proton must become a neutron, by giving off a positron or capturing one of its own electrons.'],
  '"every unstable nucleus sends out an electron" (' + mis(5) + ')'))
# ---------- 24 predictions and exit ticket
def pa(p, n, q, letter, right, reason, lab):
    # 7.1 slide 24's form (plan slide 24 as amended at review 01, F1): the slide-4 statement word for word under "Question k", above the
    # picked chip; each answer frame stays inside the 35-word budget with the hands-up line
    qs = ''.join(f'<p class="q">{x}</p>' for x in q)
    return f'''      <div class="card check done" id="{p}" data-label="{lab}" data-mode="none"><p class="tag">Question {n}</p>{qs}<ol class="opts" data-lay="row"><li class="opt right"><b>{letter}</b><span>{right}</span></li></ol><p class="reason">{reason}</p></div>'''
SELF = ['too many neutrons for 53 protons','78 neutrons against 74','a short-range pull holds near neighbors','beta decay: a neutron becomes a proton']
BANK24 = ['nucleon','nuclide','strong nuclear force','proton','neutron','band of stability','neutron-to-proton ratio','radioactive','beta decay','nuclear reaction']
SAMP = [('Sample: what holds it',['A nucleus is held together by the strong nuclear force, a short-range pull.']),
        ('Sample: the band',['Iodine-127 lies in the band of stability, while iodine-131 has four extra neutrons.','That is too many neutrons for 53 protons.']),
        ('Sample: the decay',['A nucleus with too many neutrons tends to undergo beta decay.','When iodine-131 decays, it is no longer iodine, because it now has 54 protons.'])]
S.append(slide('s24','t-routine t-exit','Predictions and exit ticket','Exit ticket','Objectives 11.1.1 to 11.1.4',f'''    <div class="stack">
      <div class="phaseA" id="s24-A" data-label="answers">
        <div class="stack">
{pa('s24-p1',1,Q1,'B','Disagree.','A decay can change the proton count. Iodine-131 becomes xenon-131.','answer 1')}
{pa('s24-p2',2,Q2,'A','Agree.','Like charges repel. The strong force holds the nucleus together anyway.','answer 2')}
{pa('s24-p3',3,Q3,'B','Disagree.','No element beyond lead has one. Neither do technetium and promethium.','answer 3')}
        </div>
        <p class="handsup">Hands up if you predicted this.</p>
      </div>
      <div class="phaseB" id="s24-B" data-label="exit ticket">
        <div class="card prompt dq"><p>{DQ}</p></div>
        <ol class="rail"><li id="s24-r1">Read</li><li id="s24-r2">Write</li><li id="s24-r3">Self-check</li><li id="s24-r4">Sample</li></ol>
        <div class="rt-main">
          <div class="acc">
            <div class="card phase" id="s24-fr" data-label="the starters"><p class="tag">Write: claim, evidence, reasoning</p><ol class="frames">
              <li>A nucleus is held together by {GAP}.</li>
              <li>Iodine-127 lies in the band of stability, while iodine-131 {GAP}.</li>
              <li>A nucleus with too many neutrons tends to {GAP}.</li>
              <li>When iodine-131 decays, it is no longer iodine, because {GAP}.</li>
            </ol>
            <p class="bank" id="s24-bank"><b>Word bank:</b> ''' + ' '.join(f'<span>{b}</span>' for b in BANK24[:5]) + f'''</p>
            <p class="bank bank2" id="s24-bank2">''' + ' '.join(f'<span>{b}</span>' for b in BANK24[5:]) + f'''</p></div>
            <div class="card" id="s24-check" data-label="self-check"><p class="tag">Self-check: did you write</p><p class="chips">{''.join(f'<span class="chip"><span class="line">{c}</span></span>' for c in SELF)}</p></div>
''' + '\n'.join(f'            <div class="card reg" id="s24-s{k+1}" data-label={js(t.lower())}><p class="tag">{t}</p>{ps(x)}</div>' for k, (t, x) in enumerate(SAMP)) + '''
          </div>
          <div class="timer"></div>
        </div>
      </div>
    </div>''',
 'Predictions from slide 4 come back first; students check their letters. Each answer shows its slide-4 statement word for word above the picked chip, as in Lesson 7.1. Each reason is the page\'s own feedback for its anticipation guide, cut. '
 'Then the CER exit ticket on the driving question, which stays on screen throughout. The four starters and the word bank are the page\'s (its summary; SEP 3(A)); the page ends each starter with a gap, written here as a blank. '
 'The criteria: claim, iodine-131 has too many neutrons for its 53 protons, so it lies above the band and decays; evidence, 74 against 78 neutrons, carbon-14\'s 1.33 against carbon\'s stable 1.00 and 1.17, and half of an iodine-131 sample decays in 8.02 days; '
 'reasoning, the strong pull holds near neighbors, neutrons add pull but too many is unstable, and beta decay turns a neutron into a proton and moves the nuclide toward the band. Collect the exit tickets.',
 [dict(show=['s24-A','s24-p1'],note='Question 1 again, on screen: "A radioactive atom decays. Afterward, it is still the same element." Answer: B, disagree. A decay can change the proton count: iodine-131 becomes xenon-131 (slide 7). Hands up if you predicted it. Compare with the counts from slide 4.'),
  dict(hide='s24-p1',show='s24-p2',note='Question 2 again, on screen: "Protons in a nucleus push each other apart." Answer: A, agree. Like charges repel; the strong force holds the nucleus together anyway (slide 10).'),
  dict(hide='s24-p2',show='s24-p3',note='Question 3 again, on screen: "Every element has at least one stable isotope." Answer: B, disagree. No element beyond lead has one; neither do technetium and promethium (slide 17).'),
  dict(hide='s24-A',show=['s24-B','s24-fr'],cls={'s24-r1':'now'},note='Exit ticket on the driving question. Read the four starters aloud: what holds a nucleus, the band, too many neutrons, no longer iodine. The word bank stays up.'),
  dict(cls={'s24-r1':'done','s24-r2':'now'},timer=180,label='write 3 min',note='Three minutes of writing. Circulate: numbers in the evidence (74 and 78 neutrons, 53 and 54 protons); the pull and the push in the reasoning.'),
  dict(show='s24-check',cls={'s24-r2':'done','s24-r3':'now'},note='Self-check with the four chips: too many neutrons for 53 protons; 78 neutrons against 74; a short-range pull holds near neighbors; beta decay turns a neutron into a proton.'),
  dict(hide='s24-check',show='s24-s1',cls={'s24-r3':'done','s24-r4':'now'},note='Compare with the sample, one part per press. What holds it: the strong nuclear force, a short-range pull.'),
  dict(hide='s24-s1',show='s24-s2',note='The band: iodine-127 lies in the band; iodine-131 has four extra neutrons, too many for 53 protons.'),
  dict(hide='s24-s2',show='s24-s3',note='The decay: too many neutrons tends to mean beta decay; afterward it has 54 protons, so it is xenon, no longer iodine. Collect the tickets.')]))
# ---------- 25 rate your learning
T = [(a, b, c) for (a, b), c in zip(ICAN, ['slides 6 to 8','slides 9 to 11','slides 14 to 16','slides 17, 18'])]
rt = '\n'.join(f'        <li id="s25-t{k+1}"><span><b class="mono lbl">{a}</b> {b}</span><span class="rev small">Review: {c}</span></li>' for k, (a, b, c) in enumerate(T))
S.append(slide('s25','t-routine','Rate your learning','Reflect','All objectives',f'''    <div class="scale lbl"><span>1 finger: not yet</span><span>2 fingers: almost</span><span>3 fingers: I can teach it</span></div>
    <p class="tag">I can</p>
    <ol class="rate">
{rt}
    </ol>''',
 'Fingers 1 to 3 for each target. Students below 3 revisit the review slides named on the right, then the missions. Slide 19 practises several objectives and is not listed, as 7.4\'s I-do slide was not.',
 [dict(note='Fingers 1 to 3 for each target in turn: 1 not yet, 2 almost, 3 I can teach it. Note who shows 1 and point to the review slides on the right.')]))
# ---------- 26 next
S.append(slide('s26','t-summary tnext','Next','Next','Missions 11.1',f'''    <div class="mrow m3">
      <div class="mission card">{use('ic-m1','Icon: a nuclide symbol, 131 over 53, beside the symbol I','',vb='0 0 160 120')}<b>Read the nucleus</b><span>4 cases</span></div>
      <div class="mission card">{use('ic-m2','Icon: a graph with a strip of squares and a check mark','',vb='0 0 160 120')}<b>Stable or not</b><span>4 cases</span></div>
      <div class="mission card">{use('ic-m3','Icon: a flame beside a small nucleus','',vb='0 0 160 120')}<b>Nuclear or chemical</b><span>4 cases</span></div>
    </div>
    <div class="card"><p class="big">Next: Lesson 11.2 writes the decays as balanced nuclear equations.</p></div>''',
 'Missions for Lesson 11.1 (the page): Read the nucleus (4 cases, 11.1.2: count the particles and choose the symbol), Stable or not (4 cases, 11.1.3 and 11.1.4), Nuclear or chemical (4 cases, 11.1.1). Period 1 already started Nuclear or chemical and Read the nucleus. '
 'The page\'s Next: "Missions for Lesson 11.1: Read the nucleus, Stable or not, and Nuclear or chemical. Lesson 11.2 then writes the decays as balanced nuclear equations." (shortened to one line).',
 [dict(note='Point to the three missions. Next: Lesson 11.2 writes the decays as balanced nuclear equations.')]))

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
assert len(S) == 26, len(S)
open(OUT, 'w', encoding='utf-8').write(html)
# budget.json: each slide's minutes, the sum of its frames' t
BUD = {k: round(sum(v), 3) for k, v in TIMES.items()}
open(os.path.join(os.path.dirname(__file__), 'budget.json'), 'w', encoding='utf-8').write(json.dumps(BUD) + '\n')
P1, P2 = sum(BUD[f's{i:02d}'] for i in range(1, 13)), sum(BUD[f's{i:02d}'] for i in range(13, 27))
assert abs(P1 - 40) < 1e-9 and abs(P2 - 46) < 1e-9, (P1, P2)
# every "slide N" mention in the notes and the slides' text (the cross-check's regex and ranges): "<slide id>:<N>" -> the title of slide N
def rng(t):
    out = []
    for p in t.replace(' and ', ', ').split(','):
        m = re.fullmatch(r'\s*(\d+)(?: to (\d+))?\s*', p)
        a = int(m.group(1)); b = int(m.group(2)) if m.group(2) else a
        out += list(range(a, b + 1))
    return out
MENT = {}
for k in range(1, 27):
    sid = f's{k:02d}'
    if TITLE[sid] == 'Rate your learning': continue
    text = ' '.join(NOTES_ALL[sid]) + ' ' + re.sub(r'<[^>]+>', ' ', BODY[sid])
    for m in re.finditer(r'\b[Ss]lides?\s+(\d+(?:\s*(?:to|and|,)\s*\d+)*)', H.unescape(text)):
        for n in rng(m.group(1)):
            MENT[f'{sid}:{n}'] = TITLE[f's{n:02d}']
open(os.path.join(os.path.dirname(__file__), 'mentions.json'), 'w', encoding='utf-8').write(json.dumps(MENT, ensure_ascii=False) + '\n')
# the checks' word counts (for the report), to a path outside the repo when asked
if os.environ.get('CHECKS111'): open(os.environ['CHECKS111'], 'w', encoding='utf-8').write(json.dumps(CHECKS, indent=1, ensure_ascii=False) + '\n')
print('slides:', len(S), 'mentions:', len(MENT))
