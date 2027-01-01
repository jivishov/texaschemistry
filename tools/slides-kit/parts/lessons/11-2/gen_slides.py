# Generates slides.html: the 25 slides of Lesson 11.2, Alpha, beta and gamma decay (workshop/plan/11-2.md revision 2, section 5; brief
# 01 section B; review 01). Run by build.py 11 2. Helpers copied and adapted from parts/lessons/11-1/gen_slides.py (11.1's, itself 7.4's
# and 7.1's pattern; lessons never import each other).
# Each animation is placed only in the rooms the scratch bench proved for its stage (gen_scratch.py ROOMS): the hook with its band
# (slide 2); the launch with its band (slide 3); a wide concept slide's picture over its band b11 (one caption row and the model caption:
# slides 6, 8, 11) or b21 (two caption rows: slides 7, 9, 10, 14, 16, 17, whose longest captions take two lines); slide 12's summary
# column (the review table's 600 px column right); slide 18's example column (58 : 42, the data line under both columns). A card, a rule
# card, a prediction with no picture or a check covers the picture area (pcover; a check pchk), one at a time, as 11.1 did.
import json, os, re, html as H
OUT = os.path.join(os.path.dirname(__file__), 'slides.html')
def js(v): return json.dumps(v, ensure_ascii=False)
# minutes per frame (RULES 9: about 0.25 per reveal, a check and a rule card about a minute each, timers at least their minutes): the
# frame minutes plan section 5 lists, in order; budget.json holds the sums (period 1 43.25, period 2 45.75)
TIMES = {
 's01':[0.5], 's02':[0.25,0.5,0.25,0.5,0.75], 's03':[0.25,0.5,0.5,0.25,0.75,1.0], 's04':[0.5,0.75,0.75], 's05':[0.5,0.75,0.75,0.75,0.75],
 's06':[0.25,1.0,0.5,1.0,0.25,0.25,0.25,0.5], 's07':[0.25,0.25,0.5,0.25,0.75,1.0], 's08':[0.25,0.5,0.25,1.0,0.5,1.0,0.25,0.5,0.25,1.0],
 's09':[0.25,0.5,1.0,0.5,1.0,0.25,0.25,0.5], 's10':[0.25,0.5,0.25,1.0,0.25,0.25,0.25,1.0,0.5,0.5,0.25,0.5,0.25],
 's11':[1.0,0.5,1.0,0.25,0.25,0.25,0.25,0.5,0.25,0.5,0.25,0.5], 's12':[0.25,0.25,0.25,0.25,0.25,0.5,1.5,0.5],
 's13':[0.25,1.5,0.25,0.25,0.25], 's14':[0.25,1.0,0.5,1.0,0.25,0.5,0.25,0.25,0.25], 's15':[0.25,0.25,0.25,0.25,0.5,0.25,1.0,0.5,0.5,0.25],
 's16':[0.25,1.0,0.5,1.0,0.25,0.25,0.5,0.75], 's17':[0.25,0.5,0.25,1.0,0.5,1.0,0.25,0.5,0.25,0.25,0.5,0.5],
 's18':[0.5,0.25,0.25,0.25,0.25,0.25,0.25,0.25,4.0,0.25,0.25,0.25], 's19':[1.0], 's20':[0.2,0.5,1,1.5,0.025,0.025], 's21':[0.2,0.5,1,1.5,0.025,0.025],
 's22':[0.2,0.5,1,1.5,0.025,0.025], 's23':[0.5,0.25,0.25,0.5,3.0,0.25,0.25,0.25,0.25], 's24':[1.0], 's25':[0.5]}
# ---------- helpers copied from 11.1's gen_slides.py (frames, the no-break rules, slide, checks, cards, bands, captions, isn)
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
# (01b, G2 and G3) a number stays with its label and its noun: "Charge +2", "A 238", "mass number 4", "Pu (94)", "about 4 u", "4.47 billion
# years", "14 steps", "2 fewer" (not with a joining word: "by 4 and", "11.3 asks", "6 to 9")
NUM_STOP = r'and|or|so|but|to|the|a|an|is|are|was|asks|of|in|on|at|by|for|from|with|then'
def nb_text(t):
    t = re.sub(rf'([\d{SUPD}]\.?) ({UNITS}|u)(?![\w/²³-])', r'\1&nbsp;\2', t)
    t = re.sub(r'(\S) ([÷×−=+→]) ([\d(√∛−A-Z])', r'\1&nbsp;\2&nbsp;\3', t)
    t = re.sub(r'\b([Cc]harge|number) ([+−]?\d)', r'\1&nbsp;\2', t)
    t = re.sub(r'(?<![\w-])([AZN]) (\d)', r'\1&nbsp;\2', t)
    t = re.sub(r'\b([A-Z][a-z]?) \((\d+)\)', r'\1&nbsp;(\2)', t)
    t = re.sub(r'\b(billion|million) (years|days)\b', r'\1&nbsp;\2', t)
    t = re.sub(rf'(?<![\w.,/−-])(\d+(?:\.\d+)?) (?!(?:{NUM_STOP})\b)([a-z]+)', r'\1&nbsp;\2', t)
    return t
def sup_text(t):
    return re.sub(f'[{SUPD}]+', lambda m: '<sup>' + m.group(0).translate(str.maketrans('⁰¹²³⁴⁵⁶⁷⁸⁹⁻', '0123456789−')) + '</sup>', t)
# "N = A − Z" never breaks (review 01, F2): in student text a no-wrap span, in a feedback attribute non-breaking spaces
NAZ = re.compile(r'N(?: |&nbsp;)=(?: |&nbsp;)A(?: |&nbsp;)−(?: |&nbsp;)Z')
def naz_span(t):
    return NAZ.sub('<span class="nw">N&nbsp;=&nbsp;A&nbsp;−&nbsp;Z</span>', t)
def naz_nb(t):
    return NAZ.sub('N&nbsp;=&nbsp;A&nbsp;−&nbsp;Z', t)
# (11.2) a nuclide's name never breaks at its hyphen: "americium-241", "technetium-99m" (B2: names held whole)
def name_span(t):
    return re.sub(r'(?<![\w-])([A-Za-z]+-\d+m?)(?![\w-])', r'<span class="nw">\1</span>', t)
# (01a, F1) a stacked symbol or a nuclear equation stays on the line of the punctuation after it: the symbol (or the equation) and its
# comma, full stop or question mark in one no-wrap span (an inline-flex symbol otherwise lets the line break before the comma); an
# equation's mark joins its right-hand half
def hold_punct(h):
    out, i = [], 0
    for m in re.finditer(r'<span class="(?:isn|eqn)"', h):
        if m.start() < i: continue
        d, j = 0, m.start()
        for t in re.finditer(r'<span\b[^>]*>|</span>', h[m.start():]):
            d += 1 if t.group(0).startswith('<span') else -1
            if d == 0: j = m.start() + t.end(); break
        if j < len(h) and h[j] in ',.;:?!' and 'eqn' in m.group(0):
            # an equation keeps its break after the arrow: the mark goes inside its right-hand no-wrap half
            assert h[j - 14:j] == '</span></span>', h[m.start():j]
            out.append(h[i:j - 14] + h[j] + '</span></span>'); i = j + 1
        elif j < len(h) and h[j] in ',.;:?!':
            out.append(h[i:m.start()] + '<span class="nw">' + h[m.start():j + 1] + '</span>'); i = j + 1
        else:
            out.append(h[i:j]); i = j
    return ''.join(out) + h[i:]
def nb_html(h):
    out, skip = [], 0
    for part in re.split(r'(<[^>]+>)', h):
        if part.startswith('<'):
            if re.match(r'<(script|aside|svg|style)\b', part): skip += 1
            elif re.match(r'</(script|aside|svg|style)>', part): skip -= 1
            part = re.sub(r'data-fb="([^"]*)"', lambda m: 'data-fb="' + naz_nb(nb_text(m.group(1))) + '"', part)
            out.append(part)
        else:
            out.append(part if skip else name_span(naz_span(sup_text(nb_text(part)))))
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
    body = hold_punct(gapkeep(nb_html(body)))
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
# (11.2: a model caption of fewer than 30 characters on every stage, "Not to scale." or "A sketch, not to scale.", is read at 34 px and is
# no zoom unit of its own: zoomed alone it would fill a quarter of the screen)
SHORTCAP = {'s07-sim', 's09-sim', 's11-sim'}
def mcaps(host, ks, i):
    z = 'none' if host in SHORTCAP else 'caption'
    return ''.join(f'<p class="simcap lbl" id="{i}-m{k}" data-cap="{host}" data-k="{k}" data-label="model caption" data-zoom="{z}"></p>' for k in ks)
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
def isn(A, Z, s): return f'<span class="isn" role="img" aria-label="{s}, mass number {A}, atomic number {str(Z).replace("−","-")}"><span class="isn-az"><span>{A}</span><span>{Z}</span></span><span class="isn-s">{s}</span></span>'
# ---------- 11.2's own helpers
# a b21 band's caption row may take two lines at 44 px, balanced (the bench's two caption rows)
def caps2(p, rows, start=0):
    return [(f'{p}-p{k+start}', r[0], r[1], 'w2') for k, r in enumerate(rows)]
# a nuclear equation: one unit that breaks, if at all, only after its arrow (8.6's eqline() rule for "→")
def eqn(lhs, rhs):
    return f'<span class="eqn"><span class="nw">{" + ".join(lhs)} →</span> <span class="nw">{" + ".join(rhs)}</span></span>'
U238, TH234, HE4, EL, GAM = isn(238,92,'U'), isn(234,90,'Th'), isn(4,2,'He'), isn(0,'−1','e'), '<span class="gsym">γ</span>'
# the lesson sheet's misconceptions and their corrections (the blueprint's words), for the notes
MIS = {1: ('"Gamma rays are a stream of tiny particles of matter."', '"A gamma ray is a photon of high-energy light: no mass and no charge."'),
       2: ('"Alpha particles cannot pass through skin, so alpha emitters are harmless."', '"Inside the body they strike living cells directly. Radon is a gas, so it is breathed in."'),
       3: ('"In beta decay, one of the atom\'s own electrons is thrown out of the atom."', '"The electron is made in the nucleus, as a neutron becomes a proton."'),
       4: ('"Lead stops every gamma ray."', '"A shield reduces gamma radiation more and more as it gets thicker, but no ordinary thickness stops every last ray."'),
       5: ('"A gamma ray adds 1 to the mass number of an equation."', '"A gamma ray adds 0 to both sums."'),
       6: ('"Uranium-238 decays straight into lead in a single step."', '"It takes 14 steps, 8 alpha and 6 beta decays, to reach lead-206."')}
def mis(n): return f'Misconception {n} (the lesson sheet): {MIS[n][0]} Its correction: {MIS[n][1]}'
# the word, legend and mission icons (lesson sprite, new; the four clicker keys as 11.1's). Colors as the legend and plan section 3:
# protons --prot with "+", neutrons --neut, the electron --beta with "−", the alpha particle's ring --alpha, gamma a --gam wave
def P(x, y, r=13): return f'<circle cx="{x}" cy="{y}" r="{r}" class="f-prot k-ink" stroke-width="3"/><path d="M{x-6} {y}h12M{x} {y-6}v12" class="k-onprot" stroke-width="3"/>'
def N(x, y, r=13): return f'<circle cx="{x}" cy="{y}" r="{r}" class="f-neut k-ink" stroke-width="3"/>'
def E(x, y, r=13): return f'<circle cx="{x}" cy="{y}" r="{r}" class="f-beta k-ink" stroke-width="3"/><path d="M{x-6} {y}h12" class="k-onbeta" stroke-width="3"/>'
def ALPHA(cx, cy, r=13):
    d = r + 1
    return (f'<circle cx="{cx}" cy="{cy}" r="{round(d*1.414+r+5)}" fill="none" class="k-alpha" stroke-width="4"/>' + P(cx-d, cy-d, r) + N(cx+d, cy-d, r) + N(cx-d, cy+d, r) + P(cx+d, cy+d, r))
def WAVE(x0, y, x1, a=10, cls='k-gam', w=5):
    n = 3; L = x1 - x0 - 16; seg = L / (2 * n)
    d = f'M{x0} {y}' + ''.join(f' q{seg/2:.1f} {-a if k % 2 == 0 else a} {seg:.1f} 0' for k in range(2 * n))
    return f'<path d="{d}" fill="none" class="{cls}" stroke-width="{w}" stroke-linecap="round"/><path d="M{x1-18} {y-11}l18 11-18 11Z" class="f-gam"/>'
SPRITE = '''<svg class="sprite" aria-hidden="true" style="position:absolute;width:0;height:0;overflow:hidden"><defs>
<symbol id="ic-next" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M48 30v40l32-20Z" class="f-acc"/></symbol>
<symbol id="ic-back" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M72 30v40L40 50Z" class="f-acc"/></symbol>
<symbol id="ic-blank" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><rect x="34" y="30" width="52" height="34" rx="4" class="f-ink"/><path d="M52 74h16" class="k-ink" stroke-width="5" stroke-linecap="round"/></symbol>
<symbol id="ic-start" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M30 34v-8h10M90 34v-8H80M30 66v8h10M90 66v8H80" fill="none" class="k-acc" stroke-width="5" stroke-linecap="round"/><path d="M52 38v24l20-12Z" class="f-acc"/></symbol>
<symbol id="ic-decay" viewBox="0 0 160 120">''' + P(40,48) + N(66,48) + N(53,70) + P(27,70) + '''<path d="M86 60q8-10 16 0t16 0t16 0" fill="none" class="k-ink" stroke-width="4" stroke-linecap="round"/><path d="M132 50l16 10-16 10Z" class="f-ink"/></symbol>
<symbol id="ic-alpha" viewBox="0 0 160 120">''' + ALPHA(80, 60, 16) + '''</symbol>
<symbol id="ic-beta" viewBox="0 0 160 120"><path d="M16 60h70" class="k-beta" stroke-width="5" stroke-linecap="round"/><path d="M28 44h40M28 76h40" class="k-muted" stroke-width="3" stroke-linecap="round"/>''' + E(112, 60, 22).replace('M106 60h12', 'M100 60h24') + '''</symbol>
<symbol id="ic-gamma" viewBox="0 0 160 120">''' + WAVE(14, 60, 146, 16, 'k-gam', 6) + '''</symbol>
<symbol id="ic-ion" viewBox="0 0 160 120"><circle cx="58" cy="62" r="40" fill="none" class="k-muted" stroke-width="3" stroke-dasharray="7 6"/>''' + P(58,62,12) + E(98,38,12) + '''<path d="M112 30l26-16" class="k-ink" stroke-width="4" stroke-linecap="round"/><path d="M130 10l14 2-8 12Z" class="f-ink"/></symbol>
<symbol id="ic-eq" viewBox="0 0 160 120"><text x="34" y="44" text-anchor="end" font-size="28" font-weight="700" class="f-ink">A</text><text x="34" y="84" text-anchor="end" font-size="28" font-weight="700" class="f-ink">Z</text><text x="58" y="78" text-anchor="middle" font-size="52" font-weight="700" class="f-ink">X</text><path d="M86 62h40" class="k-ink" stroke-width="5"/><path d="M122 50l18 12-18 12Z" class="f-ink"/></symbol>
<symbol id="ic-parent" viewBox="0 0 160 120">''' + P(36,48) + N(62,48) + N(49,70) + P(75,70) + N(23,70) + '''<rect x="10" y="22" width="90" height="74" rx="14" fill="none" class="k-acc" stroke-width="4"/><path d="M108 60h28" class="k-ink" stroke-width="5"/><path d="M132 48l18 12-18 12Z" class="f-ink"/></symbol>
<symbol id="ic-daughter" viewBox="0 0 160 120"><path d="M10 60h28" class="k-ink" stroke-width="5"/><path d="M34 48l18 12-18 12Z" class="f-ink"/>''' + P(86,48) + N(112,48) + N(99,70) + N(125,70) + '''<rect x="62" y="22" width="88" height="74" rx="14" fill="none" class="k-acc" stroke-width="4"/></symbol>
<symbol id="ic-series" viewBox="0 0 160 120"><rect x="112" y="8" width="30" height="30" class="f-card2 k-ink" stroke-width="3"/><rect x="66" y="44" width="30" height="30" class="f-card2 k-ink" stroke-width="3"/><rect x="20" y="80" width="30" height="30" class="f-ink"/><path d="M112 30L98 46M66 66L52 82" class="k-ink" stroke-width="4" stroke-linecap="round"/></symbol>
<symbol id="ic-m1" viewBox="0 0 160 120"><path d="M14 34h132" class="k-alpha" stroke-width="10" stroke-linecap="round"/><path d="M14 64h132" class="k-beta" stroke-width="5" stroke-linecap="round"/>''' + WAVE(14, 96, 146, 9, 'k-gam', 5) + '''</symbol>
<symbol id="ic-m2" viewBox="0 0 160 120"><text x="40" y="54" text-anchor="middle" font-size="30" font-weight="700" class="f-ink">238</text><text x="120" y="54" text-anchor="middle" font-size="30" font-weight="700" class="f-ink">238</text><text x="80" y="54" text-anchor="middle" font-size="34" font-weight="700" class="f-acc">=</text><text x="40" y="100" text-anchor="middle" font-size="30" font-weight="700" class="f-ink">92</text><text x="120" y="100" text-anchor="middle" font-size="30" font-weight="700" class="f-ink">92</text><text x="80" y="100" text-anchor="middle" font-size="34" font-weight="700" class="f-acc">=</text></symbol>
<symbol id="ic-m3" viewBox="0 0 160 120"><path d="M16 8v100h136" fill="none" class="k-ink" stroke-width="4"/><path d="M136 22l-20 20 10 0-20 20 10 0-20 20 10 0-20 20" fill="none" class="k-alpha" stroke-width="6" stroke-linejoin="round"/><rect x="58" y="92" width="16" height="16" class="f-ink"/></symbol>
</defs></svg>'''
S = []
DQ1, DQ2, DQ3 = 'A radioactive nucleus can send out three kinds of radiation.', 'What is each one?', 'How does each change the nucleus that sends it out?'
DQ = f'{DQ1} {DQ2} {DQ3}'
DQREAD = '"A radioactive nucleus can send out three kinds of radiation. What is each one, and how does each change the nucleus that sends it out?"'
CAP_SK = ('"A sketch" captions mean that the sizes, the bends or the amounts are not measured, or that only a few of a nucleus\'s particles are drawn; '
          'the chart\'s caption names its data, the IAEA chart of nuclides (data file 2023-10-18).')
# ---------- 1 cover
S.append(slide('s01','t-cover','Alpha, beta and gamma decay','Lesson 11.2','Reading §11.2',f'''    <div class="card dq"><p class="tag">Driving question</p><p>{DQ1}</p><p>{DQ2}</p><p>{DQ3}</p></div>
    <div class="r800">
      <div class="key">{use('ic-next','Next button')}<b>Next</b><span>next step</span></div>
      <div class="key">{use('ic-back','Back button')}<b>Back</b><span>one step back</span></div>
      <div class="key">{use('ic-blank','Blank button')}<b>Blank</b><span>zoom part by part<br>twice fast: blank</span></div>
      <div class="key">{use('ic-start','Start button')}<b>Start</b><span>full screen</span></div>
    </div>''',
 '<b>Driving question.</b> The page\'s and the blueprint\'s question, ' + DQREAD + ' (23 words), is shown in three sentences (plan call 3). The launch (slide 3) sets it up with one beam split three ways; slides 6 to 18 answer it; the exit ticket (slide 23) argues it. '
 '<b>Periods.</b> Two periods. Period 1 is slides 1 to 12 (about 43 minutes): the smoke detector and the three beams, Predict now, the words, what each kind is and what stops it, where the danger is, alpha decay as a balanced equation, alpha decay at home, and the one-picture summary; then the missions "Name the radiation" (11.2.1) and the first case of "Balance the equation" (11.2.2). '
 'Period 2 is slides 13 to 25 (about 46 minutes): the warm-up, beta decay and its equations, gamma emission, the decay series and counting its steps, the checkpoints, the predictions and the exit ticket, the rating and Next. '
 '<b>Order.</b> 11.1 the nucleus and its stability; 11.2 alpha, beta and gamma decay written as equations; 11.3 half-life, imaging and therapy; 11.4 fission, fusion and nuclear power. '
 '<b>Left out on purpose.</b> No half-life arithmetic and no decay curves (11.3; half-lives appear only as facts the page prints), nothing on how scans work beyond technetium-99m\'s sentence (11.3), nothing on energy from mass (11.4). '
 'Honors only, said and never assessed: positron emission and electron capture (the page\'s Honors box). '
 '<b>Models.</b> ' + CAP_SK + ' Every number on the slides is the page\'s or computed from its data. '
 '<b>Sources</b> (the page\'s list): OpenStax Chemistry 2e, chapter 21 (21.2 and 21.3); the IAEA LiveChart of Nuclides (half-lives and decay modes); the EPA and the NRC on radiation and shielding; the National Cancer Institute on radon. '
 '<b>Safety.</b> No lab in 11.2. Never open a smoke detector: the EPA\'s "no health risk" holds only as long as no one opens it and it is used as directed. '
 '<b>Clicker.</b> Logitech R800: Next = PageDown, Back = PageUp (while zoomed: exit the zoom), Start/stop = F5 then Escape, Blank = period. Blank zooms one part of the slide per press, animation first; '
 'the press after the last part exits; two fast presses on an unzoomed slide blank the screen. Mouse: click an option to mark it right or wrong; click the slide number or the section label for the slide list. '
 'Laptop: N notes, O overview, T theme, Ctrl+P run-sheet.',
 [dict(note='Two periods. Read the driving question aloud; students copy it. Show the four clicker buttons once, so a zoom or a blank screen is on purpose.')]))
# ---------- 2 hook: a smoke detector (kid level, no chemistry yet)
HL = [('Most homes have a smoke detector on the ceiling.', 'the smoke detector'), ('Many of them hold something radioactive. Should we take them down?', 'predict'),
      ('Inside is a tiny speck of americium-241. It gives off radiation.', 'inside'), ('Radiation must get out to harm you. What could stop it?', 'predict')]
S.append(slide('s02','t-hook','A smoke detector','Hook','Reading §11.2 (smoke detector)',f'''    {sim('s02-sim','detector','A drawing of a room\'s corner with a smoke detector on the ceiling, labeled smoke detector; then the detector moves to the left and a cutaway inset opens beside it: the case wall, the inner chamber, and a tiny speck on a holder labeled americium-241: a tiny radioactive speck.')}
    <div class="card band fband" id="s02-band"><div class="stack">
''' + '\n'.join(f'      <p class="line" id="s02-l{k}" data-label={js(l)}>{t}</p>' for k, (t, l) in enumerate(HL)) + f'''
      <div class="anl2" id="s02-an" data-label="today's question"><p class="tag">Today's question</p><p>What is radiation, and what stops it?</p><p>We come back to the smoke detector later.</p></div>
    </div>
    {mcaps('s02-sim', [0], 's02-band')}</div>''',
 'Kid level, no chemistry yet. Many smoke detectors hold a very small amount of americium-241 (the page, the EPA). The predictions are easy on purpose: an entry for every student. Collect ideas (lead, plastic, nothing); do not judge. '
 'The answer waits for slide 11: the detector\'s case stops its alpha particles, and the EPA says there is no health risk as long as no one opens the detector and it is used as directed. Never open one. '
 'Listen for "radiation goes through everything".',
 [dict(show='s02-l0',stage='s02-sim:ceiling',focus='s02-sim',note='Most homes have a smoke detector on the ceiling. Ask: who has one at home?'),
  dict(hide='s02-l0',show='s02-l1',note='Prediction: many of them hold something radioactive. Should we take them down? Hands up for yes and no. Count; do not judge.'),
  dict(hide='s02-l1',show='s02-l2',stage='s02-sim:open',note='Inside is a tiny speck of americium-241. It gives off radiation. The drawing is a sketch, not to scale. Never open a real detector.'),
  dict(hide='s02-l2',show='s02-l3',note='Prediction: radiation must get out to harm you. What could stop it? Collect two or three ideas: lead, plastic, nothing. Listen for "radiation goes through everything".'),
  dict(hide='s02-l3',show='s02-an',note='Today\'s question: what is radiation, and what stops it? We come back to the smoke detector on slide 11.')]))
# ---------- 3 launch: three beams
LL = [('Radiation from one source passes between two plates. They are not charged yet.', 'one beam'),
      ('Charge the plates: negative on top, positive below. What will the beam do?', 'predict'),
      ('The beam splits three ways. One bends a little, one bends a lot, one goes straight.', 'three beams')]
S.append(slide('s03','t-launch','Three beams','Launch','Reading §11.2 opener',f'''    {sim('s03-sim','field','A lead block with a source inside and a slit; one beam passes between two uncharged plates to a screen; then the plates are charged, negative on top and positive below, and the beam splits three ways: one bends a little up, one bends a lot down, one goes straight.')}
    <div class="card band fband" id="s03-band"><div class="stack">
''' + '\n'.join(f'      <p class="line" id="s03-l{k}" data-label={js(l)}>{t}</p>' for k, (t, l) in enumerate(LL)) + f'''
      <div class="anl2" id="s03-an" data-label="three kinds"><p class="tag">Three kinds</p><p>These are alpha, beta and gamma radiation.</p><p>Each changes the nucleus in its own way.</p></div>
    </div>
    {mcaps('s03-sim', [0], 's03-band')}</div>
    <div class="card dq" id="s03-dq" data-label="driving question"><p>{DQ1}</p><p>{DQ2}</p><p>{DQ3}</p></div>
    <div class="qrow" id="s03-st" data-label="write 60 s"><div><ol class="frames"><li>I think the beams split because {GAP}.</li></ol>{bank(["charge","mass","positive","negative","heavy","light"])}</div><div class="timer"></div></div>''',
 'The page\'s opener: "In Lesson 11.1 you saw that a nucleus off the band of stability tends to change on its own. When it does, it sends out radiation. Send that radiation between two charged plates, and it splits into three beams." '
 'The beams are not named one by one here: slide 6\'s check asks which is which, and the tracks stay unlabeled and equal in width (plan call 8). The sizes of the bends are a sketch (the page\'s caption). '
 'Collect the ideas: slide 23 revisits them. The starter and the bank hint without answering.',
 [dict(show='s03-l0',stage='s03-sim:off',focus='s03-sim',note='Radiation from one source passes between two plates. They are not charged yet: one beam goes straight to one spot on the screen.'),
  dict(hide='s03-l0',show='s03-l1',note='Prediction: charge the plates, negative on top and positive below. What will the beam do? Hands up: straight, up, down, or split. Collect reasons.'),
  dict(hide='s03-l1',show='s03-l2',stage='s03-sim:on',note='The beam splits three ways. One bends a little, one bends a lot, one goes straight. Do not name them yet: slide 6 asks which is which.'),
  dict(hide='s03-l2',show='s03-an',note='These are alpha, beta and gamma radiation. Each changes the nucleus in its own way: the thread of the lesson.'),
  dict(hide=['s03-sim','s03-band'],show='s03-dq',note='Read the driving question. Students copy it at the top of the notebook page.'),
  dict(show='s03-st',timer=60,note='Sixty seconds with the starter and the word bank. Collect two answers; do not correct. Slide 6 answers it; the exit ticket (slide 23) argues it.')]))
# ---------- 4 predict now (the page's anticipation guide ag1, ag3, ag5: agree or disagree; plan call 13)
def pq(p, n, q, opts, lab, col):
    o = ''.join(f'<li class="opt"><b>{l}</b><span>{t}</span></li>' for l, t in zip('ABC', opts))
    qs = ''.join(f'<p class="q">{x}</p>' for x in q) + '<p class="ad">Do you agree or disagree?</p>'
    return f'      <div class="card check" id="{p}" data-label="{lab}" data-mode="pick"><p class="tag">Question {n}</p>{qs}<ol class="opts{" col1" if col else ""}" data-lay="{"col" if col else "row"}">{o}</ol></div>'
Q1 = ['Gamma rays are a stream of tiny particles of matter.']
Q2 = ['After a nucleus emits an alpha particle, the atom is a different element.']
Q3 = ['Uranium-238 decays straight into lead in a single step.']
AD = ['Agree', 'Disagree']
S.append(slide('s04','t-routine pn','Predict now','Predict','Reading §11.2 Before you read',f'''    <div class="scale lbl"><span>A = 1 finger</span><span>B = 2 fingers</span></div>
    <div class="pnq">
      <div class="stack top">
{pq('s04-q1',1,Q1,AD,'question 1',False)}
{pq('s04-q2',2,Q2,AD,'question 2',False)}
{pq('s04-q3',3,Q3,AD,'question 3',False)}
      </div>
    </div>''',
 'No answers on this slide. Students keep their letters; slide 23 returns all three answers. The statements are the page\'s anticipation guide ag1, ag3 and ag5, each with the page\'s two choices, agree or disagree. '
 'ag2 ("A sheet of paper can stop alpha particles.") is slide 8\'s prediction; ag4 ("In beta decay, one of the atom\'s own electrons is thrown out of the atom.") is the idea of slide 14\'s check (plan call 13).',
 [dict(show='s04-q1',note='Hands up: one finger A (agree), two B (disagree). Count and write the counts on the board. Do not react. A mouse click on an option only highlights it. Listen for "gamma rays are tiny bullets" (misconception 1).'),
  dict(hide='s04-q1',show='s04-q2',note='Count hands. Slide 11 answers it.'),
  dict(hide='s04-q2',show='s04-q3',note='Count hands. Listen for "uranium turns into lead" (misconception 6). Keep the three counts for slide 23.')]))
# ---------- 5 targets and words
W = [('ic-decay','radioactive decay','desintegración radiactiva','An unstable nucleus changes on its own and sends out radiation.'),
     ('ic-alpha','alpha particle','partícula alfa','A particle of 2 protons and 2 neutrons, sent out by a nucleus.'),
     ('ic-beta','beta particle','partícula beta','A fast electron given off in a decay. Its symbol is β.'),
     ('ic-gamma','gamma ray','rayo gamma','High-energy radiation sent out by a nucleus. Its symbol is γ.'),
     ('ic-ion','ionizing radiation','radiación ionizante','Radiation that can knock electrons out of atoms.'),
     ('ic-eq','nuclear equation','ecuación nuclear','An equation for a nuclear change, written with nuclide symbols.'),
     ('ic-parent','parent nuclide','nucleido padre','The nuclide that decays.'),
     ('ic-daughter','daughter nuclide','nucleido hijo','The nuclide that a decay produces.'),
     ('ic-series','decay series','serie de desintegración','A chain of decays that ends at a stable nuclide.')]
WIC = {'ic-decay':'a small nucleus with a wavy arrow leaving it','ic-alpha':'two protons and two neutrons inside a gold ring','ic-beta':'a blue electron disc with a minus, moving fast',
       'ic-gamma':'a teal wave with an arrowhead','ic-ion':'an atom with an electron knocked out of it','ic-eq':'the letters A over Z beside X, and an arrow',
       'ic-parent':'a boxed nucleus with an arrow leaving it','ic-daughter':'an arrow into a boxed nucleus','ic-series':'three squares joined by steps down to a dark square'}
wcs = [f'        <div class="wcard" id="s05-w{k+1}">{use(i,"Icon: "+WIC[i],vb="0 0 160 120")}<p class="t">{t}</p><p class="es">{es}</p><p class="m">{m}</p></div>' for k,(i,t,es,m) in enumerate(W)]
ICAN = [('11.2.1','describe alpha, beta and gamma radiation, and what stops each.'),('11.2.2','write and balance an alpha decay equation.'),
        ('11.2.3','do the same for beta decay and gamma emission.'),('11.2.4','count the alpha and beta decays in a series.')]
# the legend, eight entries word for word (B5), in two columns of four (row-major: left, right), with plan section 3's swatches
SW = '<svg class="sw{c}" viewBox="0 0 {w} {h}" aria-hidden="true">{b}</svg>'
def SWD(w, b, h=46, c=''): return SW.format(w=w, h=h, b=b, c=c)
LEG = (f'<span>{SWD(46, P(23,23,19).replace("M17 23h12M23 17v12","M14 23h18M23 14v18"))}proton (+)</span>'
       f'<span>{SWD(46, N(23,23,19))}neutron (no charge)</span>'
       f'<span>{SWD(46, E(23,23,19).replace("M17 23h12","M14 23h18"))}electron (−)</span>'
       f'<span>{SWD(96, "<path d=\"M4 23h62\" class=\"k-pull\" stroke-width=\"6\"/><path d=\"M62 9l30 14-30 14Z\" class=\"f-pull\"/>")}pull arrow</span>'
       f'<span>{SWD(96, ALPHA(48,48,18).replace("M24 29h12M30 23v12","M21 29h18M30 20v18").replace("M60 61h12M66 55v12","M57 61h18M66 52v18"), h=96, c=" sw96")}alpha particle</span>'
       f'<span>{SWD(96, "<path d=\"M4 23h62\" class=\"k-prot\" stroke-width=\"6\" stroke-dasharray=\"14 8\"/><path d=\"M62 9l30 14-30 14Z\" class=\"f-prot\"/>")}push arrow</span>'
       f'<span>{SWD(96, WAVE(4, 23, 92, 10, "k-gam", 5))}gamma ray</span>'
       f'<span>{SWD(46, "<rect x=\"6\" y=\"6\" width=\"34\" height=\"34\" class=\"f-ink\"/>")}stable nucleus</span>')
COG = [('photon','fotón'),('electron','electrón'),('X-ray','rayos X'),('positron','positrón'),('electron capture','captura electrónica')]
S.append(slide('s05','t-words','Targets and words','Targets','Reading §11.2 Vocabulary',f'''    <div class="stack">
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
 'The Unit 11 color code, set by Lesson 11.1 and kept here (plan section 3), eight legend entries word for word: proton (+) red-orange with a plus; neutron (no charge) grey, no mark; electron (−) blue with a minus; alpha particle, two protons and two neutrons in a gold ring; '
 'gamma ray, a teal wave; the pull arrow solid green; the push arrow dashed red-orange; a stable nucleus a dark square on the chart. The two new entries name the thing only, so the legend answers no check (plan call 11). '
 'Each kind of radiation has three cues: alpha the gold ring, the thick track and the word; beta the blue disc with a minus, the thin track and the word; gamma the teal wave and the word. '
 'The nine words are the glossary\'s, each meaning cut to 14 words or fewer. The glossary\'s full meanings, said on each idea\'s slide: the beta particle is made "when one of its neutrons changes into a proton" (slide 14); a gamma ray is a photon of light (slide 7). '
 'The strip: five more cognates (positron and electron capture are Honors, said only on slide 14).',
 [dict(show='s05-ican',note='Read the four targets. Students copy 11.2.1 to 11.2.4. They rate themselves on slide 24.'),
  dict(hide='s05-ican',show='s05-wa',note='Choral reading: English term, then the Spanish cognate. Radioactive decay, desintegración radiactiva: an unstable nucleus changes on its own. Alpha particle, partícula alfa: 2 protons and 2 neutrons. Beta particle, partícula beta: a fast electron.'),
  dict(hide='s05-wa',show='s05-wb',note='Gamma ray, rayo gamma: high-energy radiation, symbol γ. Ionizing radiation, radiación ionizante: it can knock electrons out of atoms. Nuclear equation, ecuación nuclear: written with nuclide symbols.'),
  dict(hide='s05-wb',show='s05-wc',note='Parent nuclide, nucleido padre: the nuclide that decays. Daughter nuclide, nucleido hijo: what it becomes. Decay series, serie de desintegración: a chain of decays that ends at a stable nuclide.'),
  dict(hide='s05-wc',show='s05-lc',note='The color code: protons red-orange with a plus, neutrons grey, the electron blue with a minus, the alpha particle in a gold ring, gamma a teal wave, never a ball. The strip: five more cognates.')]))
# ---------- 6 three beams (wide over b11; the check alone as the prediction; the answer; the rule card; the answer pictures)
S.append(slide('s06','t-concept wide','Three beams','Radiation','Reading §11.2.1',f'''    {sim('s06-sim','field','A lead block with a source and a slit; charged plates, negative on top and positive below; three tracks: one bends a little up, one bends a lot down, one goes straight to a screen; then each takes its style and label: alpha, a thick gold track, beta, a fan of thin blue tracks, gamma, a teal wave.')}
{band('s06-row','b11',caps('s06',[('Charged plates split the beam three ways.','three beams'),('Alpha: a little, toward the negative plate.','alpha'),('Beta: a lot, toward the positive plate. It fans out.','beta'),('Gamma: straight through.','gamma'),('Charge sets the direction. Heavy particles bend less.','all three')]),'s06-sim')}
{cover('s06-cq',check('s06','Between charged plates, one beam bends a little toward the negative plate. What does that tell you?',['It is negative and light.','It is positive and heavy.','It has no charge; its speed curves it.'],True,'B. Opposite charges attract. A heavy particle turns slowly.','B',
  ['A negative beam would bend toward the positive plate. A light one bends more.','Right. Opposite charges attract, and a heavy particle turns slowly.','An uncharged beam is pulled by neither plate. Gamma rays go straight.'],'u112-r1'),'check','pcover pchk')}
{cover('s06-cv',rulecard('s06-rule',['Alpha bends a little toward −: positive and heavy.','Beta bends a lot toward +: negative and light.','Gamma goes straight: no charge.']),'rule')}''',
 'The page\'s §11.2.1: "The charged plates sort the three by charge and mass (OpenStax 21.3). Alpha particles move toward the negative plate, so they are positive. They bend only a little, because they are heavy." The figure is the page\'s opener; the sizes of the bends are a sketch. '
 'The check is u112-r1, cut to three options (plan call 5); the bank\'s full stem: "Between two charged plates, one beam bends slightly toward the negative plate. What does that tell you about the radiation?" '
 'Its fourth option, said: "It is positive, and it is light enough to bend sharply." Feedback: "This beam bends only slightly. A light charged particle bends a lot, as beta particles do." '
 'The beta beam fans out because its particles leave at many speeds (said only). Listen for "the heavy one bends more".',
 [dict(show=['s06-sim','s06-row','s06-p0'],stage='s06-sim:on',focus='s06-sim',note='Charged plates split the beam three ways. The tracks are drawn alike on purpose: no names, no colors yet. Ask: which one bends toward the negative plate?'),
  dict(hide=['s06-sim','s06-row'],show=['s06-cq','s06-check'],note='The check is the prediction: one beam bends a little toward the negative plate. What does that tell you? Hands up for A, B or C. Listen for "the heavy one bends more".'),
  ansframe('s06','B',ans_note('B','it is positive and heavy. Opposite charges attract, so it moves toward the negative plate; a heavy particle turns slowly, so it bends only a little. That is the alpha particle, charge +2, mass about 4 u.',[('A','it is negative and light','a negative beam would bend toward the positive plate, and a light one would bend more.'),('C','it has no charge; its speed curves it','an uncharged beam is not pulled by either plate: gamma rays go straight.'),('the cut option D','it is positive, and light enough to bend sharply','this beam bends only slightly; a light charged particle bends a lot, as beta particles do.')])),
  dict(hide='s06-cq',show=['s06-cv','s06-rule'],note='Students copy the rule card: alpha bends a little toward the negative plate, positive and heavy; beta bends a lot toward the positive plate, negative and light; gamma goes straight, no charge.'),
  dict(hide='s06-cv',show=['s06-sim','s06-row','s06-p1'],stage='s06-sim:alpha',focus='s06-sim',note='The answer\'s picture: alpha, a thick gold track, bends a little toward the negative plate.'),
  dict(show='s06-p2',stage='s06-sim:beta',note='Beta, a fan of thin blue tracks, bends a lot toward the positive plate. It fans out because its particles leave at many speeds.'),
  dict(show='s06-p3',stage='s06-sim:gamma',note='Gamma, a teal wave, goes straight through: no charge.'),
  dict(show='s06-p4',stage='s06-sim:all',note='All three with their charges. Charge sets the direction; heavy particles bend less. The sizes of the bends are a sketch.')]))
# ---------- 7 what each one is (wide over b21; the picture accumulates; the prediction and the table cover it; the symbols' rule card)
KT = [('α','helium-4 nucleus','+2','about 4 u'),('β','fast electron','−1','about 1/1,836 of a proton'),('γ','high-energy photon','0','none')]
ktr = ''.join(f'<tr id="s07-t{k+1}" data-label="row {k+1}"><td class="sym">{a}</td><td>{b}</td><td>{c}</td><td>{d}</td></tr>' for k, (a, b, c, d) in enumerate(KT))
S.append(slide('s07','t-concept wide','What each one is','Radiation','Reading §11.2.1',f'''    {sim('s07-sim','kinds','Three panels: an alpha particle, two protons and two neutrons packed inside a gold ring, labeled alpha particle, 2 protons plus 2 neutrons, charge +2, mass about 4 u; a beta particle, one blue electron disc, labeled a fast electron, charge −1; a gamma ray, a teal wave packet, labeled light: a photon, no charge, no mass.')}
{band('s07-row','b21',caps2('s07',[('An alpha particle: 2 protons and 2 neutrons. It is a helium-4 nucleus.','alpha'),('A beta particle: a fast electron. It is very light.','beta'),('A gamma ray is light: a photon. It has no mass and no charge.','gamma')]),'s07-sim')}
{cover('s07-cv0',bigcard('s07-pr',['The legend draws gamma as a wave, not a ball.','What could that mean?'],'predict'),'predict')}
{cover('s07-cv1',card('s07-tb','Three kinds of radiation','<table class="tbl kt" id="s07-kt"><thead><tr><th>Kind</th><th>What it is</th><th>Charge</th><th>Mass</th></tr></thead><tbody>'+ktr+'</tbody></table>','the table').replace(' id="s07-tb"',' id="s07-tb" data-zoom="none"'),'table')}
{cover('s07-cv2',rulecard('s07-rule',[f'Alpha is {HE4} or α.',f'Beta is {EL} or β.','Gamma is γ.'],tag='Symbols in an equation',lab='rule'),'rule')}''',
 'The page\'s §11.2.1: "An alpha particle is 2 protons and 2 neutrons stuck together. It is a helium-4 nucleus. We write it as ⁴₂He or α. Its charge is +2. Its mass is about 4 u." "A beta particle is a fast electron. We write it as ⁰₋₁e or β." "A gamma ray, γ, is not a piece of matter. It is a photon of very high-energy light. It has no mass and no charge." '
 '"u" is the atomic mass unit (Unit 2). Where the beta particle comes from ("the nucleus makes it at the moment of decay") waits for slide 14 (plan call 12). Predict-now Q1 is answered here and revisited on slide 23. ' + mis(1),
 [dict(show=['s07-sim','s07-row','s07-p0'],stage='s07-sim:alpha',focus='s07-sim',note='An alpha particle: 2 protons and 2 neutrons, a helium-4 nucleus. Charge +2, mass about 4 u: heavy for radiation. Not to scale.'),
  dict(show='s07-p1',stage='s07-sim:beta',note='A beta particle: a fast electron. Charge −1; its mass is about 1/1,836 of a proton\'s. Where it comes from is slide 14.'),
  dict(hide=['s07-sim','s07-row'],show=['s07-cv0','s07-pr'],note='Prediction: the legend draws gamma as a wave, not a ball. What could that mean? Collect ideas. Listen for "gamma rays are tiny bullets" (misconception 1).'),
  dict(hide='s07-cv0',show=['s07-sim','s07-row','s07-p2'],stage='s07-sim:gamma',focus='s07-sim',note='A gamma ray is light: a photon. It has no mass and no charge. So it is never drawn as a ball. Predict-now Q1: disagree.'),
  dict(hide=['s07-sim','s07-row'],show=['s07-cv1','s07-tb'],note='The page\'s table: kind, what it is, charge, mass. Alpha a helium-4 nucleus, +2, about 4 u; beta a fast electron, −1, about 1/1,836 of a proton; gamma a high-energy photon, 0, none.'),
  dict(hide='s07-cv1',show=['s07-cv2','s07-rule'],note='Students copy the symbols: alpha is ⁴₂He or α, read "mass number 4, charge 2"; beta is ⁰₋₁e or β, read "mass number 0, charge −1"; gamma is γ.')]))
# ---------- 8 what stops each kind (wide over b11)
S.append(slide('s08','t-concept wide','What stops each kind','Radiation','Reading §11.2.1',f'''    {sim('s08-sim','shields','Three lanes, alpha, beta and gamma, each with five tracks from the left to a detector column at the right; shields drop in across all three lanes: paper stops the alpha tracks; thin aluminum stops the beta tracks; several inches of lead stop three of the five gamma tracks inside it, and two get through.')}
{band('s08-row','b11',caps('s08',[('Three kinds of radiation head for a detector.','three lanes'),('Paper stops alpha. Beta and gamma get through.','paper'),('Thin aluminum stops beta. Gamma still gets through.','aluminum'),('Lead stops many gamma rays. Some still get through.','lead')]),'s08-sim')}
{cover('s08-cv0',bigcard('s08-pr',['A sheet of paper goes in the way.','Which kinds can it stop?'],'predict'),'predict')}
{cover('s08-cq',check('s08','Which shield is the thinnest one that stops beta particles?',['A single sheet of paper','Several inches of lead','A thin sheet of aluminum'],True,'C. A thin sheet of metal or plastic stops beta. So do clothing and wood.','C',
  ['Paper stops alpha particles. Most beta particles get through it.','Lead would stop them, but far thinner shields do too.','Right. A thin sheet of metal or plastic stops beta particles.'],'u112-r2'),'check','pcover pchk')}
{cover('s08-cv',rulecard('s08-rule',['Paper or the outer layer of skin stops alpha.','A thin sheet of metal or plastic stops beta.']),'rule')}
{cover('s08-cv1',bigcard('s08-pr2',['Add several inches of lead.','Will every gamma ray stop?'],'predict'),'predict')}
{cover('s08-cv2',rulecard('s08-rule2',['Gamma rays can pass through the body.','Inches of lead reduce gamma, but no ordinary shield stops every ray.'],lab='rule 2'),'rule 2')}''',
 'The page\'s §11.2.1: "A sheet of paper stops alpha particles. So does the outer layer of skin, or a few inches of air. Beta particles travel a few feet in air and can get into skin. A thin sheet of metal or plastic stops them. So does a layer of clothing or a block of wood (NRC; EPA)." '
 '"Gamma rays can pass all the way through the human body. It may take several inches of a dense material, such as lead, to stop them. A few feet of concrete also works (EPA). A thicker shield lets less gamma radiation through. But no ordinary shield stops every last gamma ray." '
 'The detector sits close to the source: alpha also stops in a few inches of air. The tracks that get through are a sketch (5 a lane, the page\'s shares); the thicknesses are not measured. '
 'The check is u112-r2, cut (plan call 5). Its fourth option, said: "Nothing: beta passes everything." Feedback: "Beta particles travel a few feet in air, and a thin sheet of metal stops them." ' + mis(4),
 [dict(show=['s08-sim','s08-row','s08-p0'],stage='s08-sim:none',focus='s08-sim',note='Three kinds of radiation head for a detector: alpha, thick gold tracks; beta, thin blue tracks; gamma, teal waves. Five tracks a lane.'),
  dict(hide=['s08-sim','s08-row'],show=['s08-cv0','s08-pr'],note='Prediction (the page\'s ag2): a sheet of paper goes in the way. Which kinds can it stop? Hands up for alpha, beta, gamma, none.'),
  dict(hide='s08-cv0',show=['s08-sim','s08-row','s08-p1'],stage='s08-sim:paper',focus='s08-sim',note='Paper stops alpha. Beta and gamma get through. The alpha tracks end at the paper\'s face.'),
  dict(hide=['s08-sim','s08-row'],show=['s08-cq','s08-check'],note='The check: which shield is the thinnest one that stops beta particles? Hands up for A, B or C.'),
  ansframe('s08','C',ans_note('C','a thin sheet of aluminum. A thin sheet of metal or plastic, a layer of clothing or a block of wood stops beta particles (NRC; EPA).',[('A','a single sheet of paper','paper stops alpha particles; most beta particles get through it.'),('B','several inches of lead','lead would stop them, but far thinner shields do too; inches of lead are for gamma rays.'),('the cut option D','nothing: beta passes everything','beta particles travel a few feet in air, and a thin sheet of metal stops them.')])),
  dict(hide='s08-cq',show=['s08-cv','s08-rule'],note='Students copy the rule card: paper or the outer layer of skin stops alpha. A thin sheet of metal or plastic stops beta.'),
  dict(hide='s08-cv',show=['s08-sim','s08-row','s08-p2'],stage='s08-sim:aluminum',focus='s08-sim',note='The answer\'s picture: thin aluminum stops the beta tracks at its face. Gamma still gets through.'),
  dict(hide=['s08-sim','s08-row'],show=['s08-cv1','s08-pr2'],note='Prediction: add several inches of lead. Will every gamma ray stop? Hands up for yes and no. Listen for "lead stops everything" (misconception 4).'),
  dict(hide='s08-cv1',show=['s08-sim','s08-row','s08-p3'],stage='s08-sim:lead',focus='s08-sim',note='Lead stops many gamma rays; three tracks end inside it. Some still get through. A thicker shield lets less through.'),
  dict(hide=['s08-sim','s08-row'],show=['s08-cv2','s08-rule2'],note='Students copy: gamma rays can pass through the body. Inches of lead reduce gamma, but no ordinary shield stops every ray. A few feet of concrete also works (EPA).')]))
# ---------- 9 danger inside the body (wide over b21; the check alone as the prediction; the house only after the answer, plan call 20)
S.append(slide('s09','t-concept wide','Danger inside the body','Radiation','Reading §11.2.1',f'''    {sim('s09-sim','body','A cross-section of skin: an outer layer of dead cells over living cells; an alpha source outside sends four gold tracks that end inside the outer layer; then a house on soil, radon atoms rising from rocks and soil through a crack in the floor; then the lining of an airway, a radon atom in the air, and two alpha tracks into the lining cells.')}
{band('s09-row','b21',caps2('s09',[('Outside the body, the outer layer of skin stops alpha.','the skin'),('Radon is a radioactive gas. It seeps up from rocks and soil.','the house'),('Radon breathed in decays in the lungs. Its alpha particles hit cells.','the lungs')]),'s09-sim')}
{cover('s09-cv0',card('s09-c0','Ionizing radiation',ps(['All three kinds can knock electrons out of atoms.','That can damage living cells.']),'ionizing radiation'),'card')}
{cover('s09-cq',check('s09','Skin stops alpha particles. Why is radon, an alpha emitter, still a risk?',['It is a gas, so it is breathed in.','Its alpha particles become gamma rays.','Its alpha particles cross a whole house.'],True,'A. Breathed in, it decays in the lungs. Alpha hits cells directly.','A',
  ['Right. Inside the body, alpha particles strike living cells directly.','Alpha particles do not turn into gamma rays. The danger is breathing radon in.','Alpha particles stop within a few inches of air. The source must be inside.'],'u112-r3'),'check','pcover pchk')}
{cover('s09-cv',rulecard('s09-rule',['The danger depends on where the source is.','Outside the body, skin stops alpha.','If a source is breathed in or swallowed, alpha hits living cells.']),'rule')}
{cover('s09-cv2',card('s09-c1','The EPA\'s estimate',ps(['Radon is the top cause of lung cancer in people who never smoked.']),'the EPA\'s estimate'),'card')}''',
 'The page\'s §11.2.1: "All three are ionizing radiation. Each one has enough energy to knock electrons out of atoms. That can damage the molecules in living cells (EPA)." "The danger depends on where the source is. Outside the body, alpha particles cannot get past the skin." '
 'Inside the body, alpha particles strike living cells directly (NRC). Radon "decays quickly, giving off tiny radioactive particles" (National Cancer Institute); radon-222 decays by alpha emission (the IAEA; its half-life, 3.82 days, is a fact only). '
 'The house comes after the answer, so "radon is a gas" is not on screen before the check (plan call 20). The check is u112-r3, cut (plan call 5); the bank\'s full stem: "Alpha particles cannot get through skin. Why is radon, an alpha emitter, still a health risk?" '
 'Its fourth option, said: "Radon gives off gamma rays as its main kind of radiation." Feedback: "Radon-222 is an alpha emitter (IAEA). The problem is where the alpha particles are released." ' + mis(2),
 [dict(show=['s09-sim','s09-row','s09-p0'],stage='s09-sim:skin',focus='s09-sim',note='Outside the body, the outer layer of skin stops alpha: its tracks end in the dead outer cells, short of the living cells. A sketch, not to scale.'),
  dict(hide=['s09-sim','s09-row'],show=['s09-cv0','s09-c0'],note='Ionizing radiation: all three kinds can knock electrons out of atoms. That can damage living cells.'),
  dict(hide='s09-cv0',show=['s09-cq','s09-check'],note='The check is the prediction: skin stops alpha particles. Why is radon, an alpha emitter, still a risk? Hands up for A, B or C. Listen for "alpha is weak, so it is safe" (misconception 2).'),
  ansframe('s09','A',ans_note('A','it is a gas, so it is breathed in, and it decays inside the lungs. Inside the body, alpha particles strike living cells directly. The EPA estimates radon is the leading cause of lung cancer among people who never smoked.',[('B','its alpha particles become gamma rays','alpha particles do not turn into gamma rays; the danger is that radon is breathed in.'),('C','its alpha particles cross a whole house','alpha particles stop within a few inches of air; they do harm when the source is inside the body.'),('the cut option D','radon gives off gamma rays as its main kind of radiation','radon-222 is an alpha emitter (IAEA); the problem is where the alpha particles are released.')])),
  dict(hide='s09-cq',show=['s09-cv','s09-rule'],note='Students copy the rule card: the danger depends on where the source is. Outside the body, skin stops alpha. If a source is breathed in or swallowed, alpha hits living cells.'),
  dict(hide='s09-cv',show=['s09-sim','s09-row','s09-p1'],stage='s09-sim:house',focus='s09-sim',note='Radon is a radioactive gas. It seeps up from rocks and soil that hold uranium, through cracks in a floor.'),
  dict(show='s09-p2',stage='s09-sim:lung',note='Radon breathed in decays in the lungs. Its alpha particles hit the cells that line the lung.'),
  dict(hide=['s09-sim','s09-row'],show=['s09-cv2','s09-c1'],note='The EPA\'s estimate: radon is the top cause of lung cancer in people who never smoked. Testing a home for radon is simple.')]))
# ---------- 10 balancing a nuclear equation (wide over b21; the prediction, the rule card, the Watch, the check, Finish it and On your own cover it)
S.append(slide('s10','t-concept wide','Balancing a nuclear equation','Equations','Reading §11.2.2',f'''    {sim('s10-sim','decay','A sketch nucleus of 21 discs, 8 protons and 13 neutrons, with chips uranium-238, 92 protons, 146 neutrons; then two protons and two neutrons at its edge gather in a gold ring and leave along a gold track, labeled alpha particle; the chips read thorium-234, 90 protons, 144 neutrons.')}
{band('s10-row','b21',caps2('s10',[('Uranium-238: 92 protons and 146 neutrons.','uranium-238'),('It lost 2 protons and 2 neutrons. With 90 protons, it is thorium-234.','thorium-234')]),'s10-sim')}
{cover('s10-cv0',bigcard('s10-pr',['It sends out an alpha particle.','What is left behind?'],'predict'),'predict')}
{cover('s10-cv',rulecard('s10-rule',['The nucleus that decays is the parent nuclide. It becomes the daughter nuclide.','Balanced: the top numbers add to the same total on each side.','So do the bottom numbers.']),'rule')}
{cover('s10-cv1',stepcard('s10-w','Watch',[(eqn([U238],[TH234,HE4]),'the equation'),('Top (mass numbers): 238 = 234 + 4','the top'),('Bottom (atomic numbers): 92 = 90 + 2. Balanced.','the bottom')],'watch'),'watch')}
{cover('s10-cq',check('s10',f'Which nuclide balances {eqn([isn(230,90,"Th")],["?",HE4])}?',[isn(228,88,'Ra'),isn(226,92,'U'),isn(226,88,'Ra')],False,'C. 230 − 4 = 226 and 90 − 2 = 88: radium-226.','C',
  ['The mass numbers would add to 232, not 230. The alpha carries away 4.','The atomic numbers would add to 94. Alpha decay lowers Z by 2.','Right. 230 − 4 = 226 and 90 − 2 = 88: radium-226.'],'u112-r4'),'check','pcover pchk')}
{cover('s10-cv2',stepcard('s10-f','Finish it',[('226 − 4 = 222: radon-222. Atomic numbers: 88 = 86 + 2.','the answer')],'finish it',head=(f'Radium-226, {isn(226,88,"Ra")}, gives off an alpha particle and becomes radon. What is the radon\'s mass number?','the question')),'finish it')}
{cover('s10-cv3',stepcard('s10-o','On your own',[('84 − 2 = 82: lead. Lead-206 is stable.','the answer')],'on your own',head=(f'Polonium-210, {isn(210,84,"Po")}, gives off an alpha particle. What is the daughter\'s atomic number?','the question')),'on your own')}''',
 'The page\'s §11.2.2: "A nuclear equation shows a decay with nuclide symbols. The nucleus that decays is the parent nuclide. The nucleus it becomes is the daughter nuclide. A chemical equation is balanced when the same atoms are on both sides. A nuclear equation is balanced in a different way. The mass numbers on the left add up to the same total as the ones on the right. The atomic numbers do too (OpenStax 21.2)." '
 'Read the symbols aloud the first time: "uranium-238: mass number 238, atomic number 92"; "an alpha particle: mass number 4, charge 2". The sketch draws 21 of the 238 nucleons; the counts are on the chips. '
 'The Watch is the page\'s we1; the Finish it is we2 (its slips: 230, the alpha\'s 4 added; 224; 226, unchanged); the On your own is we3 (its slips: 84, Z unchanged; 80; 86). The check comes before the Finish it, so radium-226 is not on screen before it (plan call 14). '
 'The check is u112-r4, cut (plan call 5). Its fourth option, said: ²³⁴₉₂U. Feedback: "That adds the alpha particle instead of subtracting it."',
 [dict(show=['s10-sim','s10-row','s10-p0'],stage='s10-sim:alpha/before',focus='s10-sim',note='Uranium-238: 92 protons and 146 neutrons on the chips; the sketch draws only a few. Read the symbol: mass number 238, atomic number 92.'),
  dict(hide=['s10-sim','s10-row'],show=['s10-cv0','s10-pr'],note='Prediction: it sends out an alpha particle. What is left behind? Collect: how many protons, how many neutrons, which element.'),
  dict(hide='s10-cv0',show=['s10-sim','s10-row','s10-p1'],stage='s10-sim:alpha/after',focus='s10-sim',note='It lost 2 protons and 2 neutrons. With 90 protons, it is thorium-234: 90 protons, 144 neutrons.'),
  dict(hide=['s10-sim','s10-row'],show=['s10-cv','s10-rule'],note='Students copy the rule card: the parent nuclide decays and becomes the daughter nuclide. Balanced: the top numbers add to the same total on each side, and so do the bottom numbers.'),
  dict(hide='s10-cv',show=['s10-cv1','s10-w','s10-w1'],note='Watch (the page\'s we1): uranium-238 gives thorium-234 and an alpha particle. Read it aloud.'),
  dict(show='s10-w2',note='Top, the mass numbers: 238 on the left; 234 + 4 = 238 on the right.'),
  dict(show='s10-w3',note='Bottom, the atomic numbers: 92 on the left; 90 + 2 = 92 on the right. Balanced: both sums match. Element 90 is thorium.'),
  dict(hide='s10-cv1',show=['s10-cq','s10-check'],note='The check: which nuclide balances thorium-230 giving off an alpha particle? Hands up for A, B or C.'),
  ansframe('s10','C',ans_note('C','radium-226: 230 − 4 = 226 and 90 − 2 = 88.',[('A','²²⁸₈₈Ra','the mass numbers would add to 232, not 230; the alpha particle carries away 4 nucleons.'),('B','²²⁶₉₂U','the atomic numbers would add to 94; alpha decay lowers Z by 2.'),('the cut option D','²³⁴₉₂U','that adds the alpha particle instead of subtracting it.')])),
  dict(hide='s10-cq',show=['s10-cv2','s10-f','s10-f-q'],note='Finish it (the page\'s we2): radium-226 gives off an alpha particle and becomes radon. What is the radon\'s mass number? Hint: subtract the alpha particle\'s mass number from the parent\'s.'),
  dict(show='s10-f1',note='226 − 4 = 222: radon-222. Atomic numbers: 88 = 86 + 2. The slip 230 adds the alpha\'s 4 instead of taking it away.'),
  dict(hide='s10-cv2',show=['s10-cv3','s10-o','s10-o-q'],note='On your own (the page\'s we3): polonium-210 gives off an alpha particle. What is the daughter\'s atomic number?'),
  dict(show='s10-o1',note='84 − 2 = 82: lead. The mass number is 210 − 4 = 206, and lead-206 is stable. The slip 84 leaves Z unchanged.')]))
# ---------- 11 alpha decay at home (wide over b11; the check alone first; the detector after the Watch; Finish it, On your own; the hook's answer)
S.append(slide('s11','t-concept wide','Alpha decay at home','Equations','Reading §11.2.2',f'''    {sim('s11-sim','detector','A smoke detector in a corner of a ceiling with a cutaway inset beside it: the case wall, the inner chamber, and a tiny speck of americium-241 on a holder; six short gold tracks leave the speck and end at the chamber\'s inner wall, none in the case.')}
{band('s11-row','b11',caps('s11',[('A smoke detector\'s americium-241 gives off alpha particles.','the smoke detector')]),'s11-sim')}
{cover('s11-cq',check('s11','A nucleus emits an alpha particle. What is true of the daughter?',['The same element, mass number 4 lower.','A new element, two places back.','The next element, one place forward.'],True,'B. It has 2 fewer protons. Z is 2 lower, so the element changes.','B',
  ['The mass number is 4 lower, but losing 2 protons changes the element.','Right. It has 2 fewer protons, so Z is 2 lower and the element changes.','That is beta decay. Alpha decay lowers the atomic number by 2.'],'u112-r5'),'check','pcover pchk')}
{cover('s11-cv',rulecard('s11-rule',['Alpha decay: the mass number drops by 4.','The atomic number drops by 2.','The daughter is two places back in the periodic table.']),'rule')}
{cover('s11-cv1',stepcard('s11-w','Watch',[(f'Radon-222, {isn(222,86,"Rn")}, gives off an alpha particle. Write the equation.','the question'),('222 − 4 = 218. 86 − 2 = 84: polonium.','the numbers'),(eqn([isn(222,86,'Rn')],[isn(218,84,'Po'),HE4]),'the equation')],'watch'),'watch')}
{cover('s11-cv2',stepcard('s11-f','Finish it',[('241 − 4 = 237.','the answer')],'finish it',head=(f'Americium-241, {isn(241,95,"Am")}, gives off an alpha particle. What is the daughter\'s mass number?','the question')),'finish it')}
{cover('s11-cv3',stepcard('s11-o','On your own',[('Neptunium, Np: 95 − 2 = 93.','the answer')],'on your own',head=('Which is the daughter: Pu (94), Np (93) or Cm (96)?','the question')),'on your own')}
{cover('s11-cv4',card('s11-c1','The smoke detector',ps(['Its alpha particles cannot get through the case.','No health risk if no one opens it and it is used as directed.']),'the smoke detector'),'card')}''',
 'The page\'s §11.2.2: "In alpha decay, the nucleus loses an alpha particle. That is 2 protons and 2 neutrons. Its mass number drops by 4. Its atomic number drops by 2. So the daughter is a different element. It is two places back in the periodic table." '
 '"Most alpha emitters are heavy nuclei, beyond lead" (11.1\'s band). "Radon-222 comes from uranium in rocks and soil. It decays by alpha emission to polonium-218" (the IAEA; half-life 3.82 days, a fact only); polonium-218 and the nuclides after it are radioactive too. '
 'Americium-241 "mainly gives off alpha particles" (EPA): "Its alpha particles cannot get through the detector\'s case. The EPA says there is no health risk from it, as long as no one opens the detector and it is used as directed." Never open one. '
 'The check is u112-r5, cut (plan call 5); the bank\'s full stem: "After a nucleus emits an alpha particle, what is true of the daughter?" Its fourth option, said: "It is helium, because an alpha particle is helium." Feedback: "The alpha particle is a helium nucleus. The daughter is the much larger nucleus left behind." '
 'Predict-now Q2 is answered here. The Watch is we4; the Finish it is we5 (its slips: 239, 245, 241); the On your own is we6 (its fourth option, americium, Z = 95, unchanged, said).',
 [dict(show=['s11-cq','s11-check'],note='The check, with no picture: a nucleus emits an alpha particle. What is true of the daughter? Hands up for A, B or C.'),
  ansframe('s11','B',ans_note('B','a new element, two places back in the table. It has 2 fewer protons, so Z is 2 lower and the element changes. Predict-now Q2: agree.',[('A','the same element, mass number 4 lower','the mass number is 4 lower, but losing 2 protons changes the element.'),('C','the next element, one place forward','that is beta decay; alpha decay lowers the atomic number by 2.'),('the cut option D','it is helium, because an alpha particle is helium','the alpha particle is a helium nucleus; the daughter is the much larger nucleus left behind.')])),
  dict(hide='s11-cq',show=['s11-cv','s11-rule'],note='Students copy the rule card: alpha decay, the mass number drops by 4, the atomic number by 2. The daughter is two places back in the periodic table.'),
  dict(hide='s11-cv',show=['s11-cv1','s11-w','s11-w1'],note='Watch (the page\'s we4): radon-222 gives off an alpha particle. Write the equation.'),
  dict(show='s11-w2',note='The mass number: 222 − 4 = 218. The atomic number: 86 − 2 = 84. Element 84 is polonium.'),
  dict(show='s11-w3',note='Radon-222 gives polonium-218 and an alpha particle. Check: 222 = 218 + 4 and 86 = 84 + 2.'),
  dict(hide='s11-cv1',show=['s11-sim','s11-row','s11-p0'],stage='s11-sim:alpha',focus='s11-sim',note='A smoke detector\'s americium-241 gives off alpha particles. They cross the small chamber and stop at its wall. A sketch, not to scale.'),
  dict(hide=['s11-sim','s11-row'],show=['s11-cv2','s11-f','s11-f-q'],note='Finish it (the page\'s we5): americium-241 gives off an alpha particle. What is the daughter\'s mass number?'),
  dict(show='s11-f1',note='241 − 4 = 237, and 95 − 2 = 93. The slips: 239, 245, 241.'),
  dict(hide='s11-cv2',show=['s11-cv3','s11-o','s11-o-q'],note='On your own (the page\'s we6): which element is the daughter? Pu is plutonium (94), Np neptunium (93), Cm curium (96).'),
  dict(show='s11-o1',note='Neptunium, Np: 95 − 2 = 93. Americium-241 gives neptunium-237 and an alpha particle. Americium (95) would mean Z unchanged.'),
  dict(hide='s11-cv3',show=['s11-cv4','s11-c1'],note='The hook\'s answer (the EPA): the alpha particles cannot get through the case. No health risk if no one opens it and it is used as directed. Never open a smoke detector.')]))
# ---------- 12 one picture (t-summary tfill: the shields' lead stage left, the review table right, one row per press; the thread, the write, the sample)
RV = [('Alpha particle','2 protons and 2 neutrons. Charge +2, heavy. Paper stops it.'),
      ('Beta particle','A fast electron. Charge −1, light. Thin metal stops it.'),
      ('Gamma ray','Light: no mass, no charge. Lead only reduces it.'),
      ('Alpha decay','A drops by 4, Z by 2. Both sums stay equal.')]
rvr = '\n'.join(f'          <tr><td><span class="rv" id="s12-r{k+1}" data-label="row {k+1}"><span class="ro">{a}</span><span class="rx">{b}</span></span></td></tr>' for k, (a, b) in enumerate(RV))
S.append(slide('s12','t-summary tfill','One picture: three kinds of radiation','Summary','Reading §11.2 Review',f'''    <div class="s12l"><div class="pcol" id="s12-pc">{sim('s12-sim','shields','Three lanes, alpha, beta and gamma, with paper, thin aluminum and several inches of lead across them: the alpha tracks end at the paper, the beta tracks at the aluminum, three gamma tracks inside the lead, and two get through to the detector.')}{mcaps('s12-sim',[0],'s12-cap')}</div>
      <div class="card" id="s12-th" data-label="the thread"><p>Each kind of radiation changes the nucleus in its own way.</p></div>
      <div class="qrow" id="s12-wr" data-label="write 90 s"><div class="card"><ol class="frames"><li>Alpha decay changes the nucleus by {GAP}.</li></ol>{bank(["2 protons","2 neutrons","mass number","atomic number","new element"])}</div><div class="timer"></div></div>
      <div class="card reg" id="s12-sa" data-label="sample answer"><p class="tag">Sample</p><p>Alpha decay changes the nucleus by taking away 2 protons and 2 neutrons.</p><p>The mass number drops by 4 and the atomic number by 2.</p></div>
    </div>
    <div class="s12r">
      <table class="tbl rvt" id="s12-tbl" data-label="the review table">
        <tbody>
{rvr}
        </tbody>
      </table>
    </div>''',
 'One picture closes period 1: what stops each kind, and the page\'s review lines for 11.2.1 and 11.2.2, cut, one row per press. The page\'s review: "11.2.1 Alpha particles are helium-4 nuclei (+2, heavy); beta particles are electrons made in the nucleus (−1, light); gamma rays are photons (no charge, no mass). Paper stops alpha, thin metal stops beta, and lead only reduces gamma." '
 '"11.2.2 In a balanced nuclear equation the mass numbers add to the same total on both sides, and so do the atomic numbers. Alpha decay lowers A by 4 and Z by 2." The thread: "Each kind of radiation changes the nucleus in its own way." '
 'Period 1 ends here; the missions "Name the radiation" (11.2.1) and "Balance the equation" case 1, uranium-234 (11.2.2), fill the rest of the period. The next period opens with the warm-up and beta decay.',
 [dict(show='s12-tbl',stage='s12-sim:lead',focus='s12-sim',note='One picture: paper stops alpha, thin aluminum stops beta, several inches of lead reduce gamma; two of the five gamma tracks still get through. The amounts are a sketch.'),
  dict(show='s12-r1',note='Row 1, the alpha particle: 2 protons and 2 neutrons, charge +2, heavy; paper stops it (slides 6 to 8).'),
  dict(show='s12-r2',note='Row 2, the beta particle: a fast electron, charge −1, light; thin metal stops it (slides 6 to 8).'),
  dict(show='s12-r3',note='Row 3, the gamma ray: light, no mass, no charge; lead only reduces it (slides 7 and 8).'),
  dict(show='s12-r4',note='Row 4, alpha decay: A drops by 4 and Z by 2; both sums stay equal (slides 10 and 11).'),
  dict(hide='s12-pc',show='s12-th',note='The thread, said together: each kind of radiation changes the nucleus in its own way. Period 2 writes beta decay and gamma emission.'),
  dict(show='s12-wr',timer=90,label='write 90 s',note='Ninety seconds: "Alpha decay changes the nucleus by ____." The word bank stays up. Circulate.'),
  dict(hide='s12-wr',show='s12-sa',note='The sample: alpha decay takes away 2 protons and 2 neutrons; the mass number drops by 4 and the atomic number by 2. End of period 1; the missions next.')]))
# ---------- 13 warm-up (period 2 starts; the questions first, then the timer with the frames and the bank, then one answer per press)
S.append(slide('s13','t-turn two','Warm-up','Warm-up','Reading §11.2.1 to §11.2.2',f'''    <div class="qrow" id="s13-q" data-label="answer in your notebook, 90 s">
      <div class="card"><p>Answer in your notebook.</p><ol class="frames"><li>{GAP} bends a lot toward the positive plate.</li><li>{GAP} stops alpha particles.</li><li>The daughter has A = {GAP} and Z = {GAP}.</li></ol>{bank(["beta","alpha","paper","lead","222","224","86","88"])}</div>
      <div class="timer"></div>
    </div>
    <table class="tbl fill wu" id="s13-tbl">
      <thead><tr><th>Question</th><th>Answer</th></tr></thead>
      <tbody>
        <tr><td>Which kind bends a lot toward the positive plate?</td><td class="slot"><span data-b="s13-a1" data-label="answer 1">Beta: it is negative and light.</span></td></tr>
        <tr><td>What is the thinnest shield that stops alpha?</td><td class="slot"><span data-b="s13-a2" data-label="answer 2">A sheet of paper, or the outer layer of skin.</span></td></tr>
        <tr><td>Radium-226, {isn(226,88,'Ra')}, gives off an alpha particle. What are the daughter's A and Z?</td><td class="slot"><span data-b="s13-a3" data-label="answer 3">A = 222 and Z = 86: radon-222.</span></td></tr>
      </tbody>
    </table>''',
 'Period 2 starts here. The three questions retrieve period 1: the bends (slide 6), the shields (slide 8) and alpha decay (slides 10 and 11). Question 3 is the page\'s we2 again, for the equation habit. The frames and the bank are the RULES 7 support for the written answers.',
 [dict(note='Students read the three questions while you take attendance.'),
  dict(show='s13-q',timer=90,note='Ninety seconds. Students answer in the notebook with the three frames; the word bank stays up.'),
  dict(show='s13-a1',note='Beta: it is negative and light, so it bends a lot toward the positive plate.'),
  dict(show='s13-a2',note='A sheet of paper, or the outer layer of skin. A few inches of air too.'),
  dict(show='s13-a3',note='A = 226 − 4 = 222 and Z = 88 − 2 = 86: radon-222. Listen for 224 (only 2 taken from A) and 88 (Z unchanged).')]))
# ---------- 14 beta decay (wide over b21; the check alone as the prediction; the rule card; the answer picture; the e card; the equation strip)
I131, XE131 = isn(131,53,'I'), isn(131,54,'Xe')
S.append(slide('s14','t-concept wide','Beta decay','Beta and gamma','Reading §11.2.3',f'''    {sim('s14-sim','decay','A sketch nucleus of 19 discs, 8 protons and 11 neutrons, with chips iodine-131, 53 protons, 78 neutrons; then one neutron is ringed, turns into a proton, and a blue electron leaves along a blue arrow, labeled beta particle; the chips read xenon-131, 54 protons, 77 neutrons.')}
{band('s14-row','b21',caps2('s14',[('Iodine-131: 53 protons, 78 neutrons. It decays by beta emission.','iodine-131'),('Now 54 protons, 77 neutrons: xenon-131. The electron leaves.','xenon-131')]),'s14-sim')}
{cover('s14-cq',check('s14','Where does the electron in beta decay come from?',['A neutron becomes a proton and an electron.','One of the atom\'s own electrons, knocked loose.','It was stored in the nucleus.'],True,'A. Made at the moment of decay, it leaves at high speed.','A',
  ['Right. The electron is made at the moment of decay and leaves at high speed.','Beta particles come from the nucleus. Knocking an atom\'s own electron loose is ionization.','A nucleus holds no electrons. The electron is made as a neutron becomes a proton.'],'u112-r6'),'check','pcover pchk')}
{cover('s14-cv',rulecard('s14-rule',['Beta decay: one neutron becomes a proton.','An electron is made and sent out.','A stays the same. Z goes up by 1.']),'rule')}
{cover('s14-cv1',card('s14-c1','Writing the beta particle',ps([f'It is written {EL}.','Top 0: an electron is not a nucleon. Bottom −1: its charge.']),'the beta particle'),'card')}
{cover('s14-cv2',stepcard('s14-e','The equation',[(eqn([I131],[XE131,EL]),'the equation'),('Top: 131 = 131 + 0','the top'),('Bottom: 53 = 54 + (−1).&nbsp;Balanced.','the bottom')],'the equation strip'),'equation')}''',
 'The page\'s §11.2.3: "A nucleus with too many neutrons is above the band. It tends to undergo beta decay. One neutron becomes a proton. An electron is made and sent out. That electron is the beta particle. The number of nucleons stays the same. So the mass number does not change. The atomic number goes up by 1." '
 '"The beta particle is written ⁰₋₁e. Its mass number is 0, because an electron is not a nucleon. Its bottom number is −1, its charge." Lesson 11.1 (slide 7) showed this decay as a picture; now it is an equation. The sketch has no ring before the check (a ringed neutron would point at the answer). '
 'The check is u112-r6, cut (plan call 5). Its fourth option, said: "A proton in the nucleus splits into two electrons." Feedback: "Charge would not balance. A neutron becomes a proton and one electron." ' + mis(3) + ' '
 'Honors (said only, never assessed): a nucleus below the band turns a proton into a neutron, by positron emission (¹⁸₉F → ¹⁸₈O + ⁰₊₁e, the PET tracer) or by electron capture (¹²⁵₅₃I + ⁰₋₁e → ¹²⁵₅₂Te); both keep A and lower Z by 1. '
 'The bank\'s Honors item u112-r9: potassium-40 can decay by electron capture to argon-40 (40 + 0 = 40, 19 + (−1) = 18); the IAEA lists about 11% of its decays this way and about 89% by beta decay to calcium-40.',
 [dict(show=['s14-sim','s14-row','s14-p0'],stage='s14-sim:beta/before',focus='s14-sim',note='Iodine-131: 53 protons, 78 neutrons. It decays by beta emission. The sketch draws only a few particles.'),
  dict(hide=['s14-sim','s14-row'],show=['s14-cq','s14-check'],note='The check is the prediction: where does the electron in beta decay come from? Hands up for A, B or C. Listen for "the atom loses an electron" (misconception 3, the page\'s ag4).'),
  ansframe('s14','A',ans_note('A','a neutron in the nucleus becomes a proton and an electron. The electron is made at the moment of decay and leaves at high speed.',[('B','one of the atom\'s own electrons, knocked loose','beta particles come from the nucleus; knocking an atom\'s own electron loose is ionization, something radiation does to other atoms.'),('C','it was stored in the nucleus','a nucleus holds no electrons; the electron is made as a neutron becomes a proton.'),('the cut option D','a proton splits into two electrons','charge would not balance; a neutron becomes a proton and one electron.')])),
  dict(hide='s14-cq',show=['s14-cv','s14-rule'],note='Students copy the rule card: beta decay, one neutron becomes a proton. An electron is made and sent out. A stays the same; Z goes up by 1.'),
  dict(hide='s14-cv',show=['s14-sim','s14-row','s14-p1'],stage='s14-sim:beta/after',focus='s14-sim',note='The answer\'s picture: the ringed neutron becomes a proton, and the electron leaves. Now 54 protons, 77 neutrons: xenon-131.'),
  dict(hide=['s14-sim','s14-row'],show=['s14-cv1','s14-c1'],note='Writing the beta particle: ⁰₋₁e, read "mass number 0, charge −1". Top 0: an electron is not a nucleon. Bottom −1: its charge.'),
  dict(hide='s14-cv1',show=['s14-cv2','s14-e','s14-e1'],note='The equation: iodine-131 gives xenon-131 and a beta particle.'),
  dict(show='s14-e2',note='Top: 131 = 131 + 0. The mass number does not change.'),
  dict(show='s14-e3',note='Bottom: 53 = 54 + (−1). Balanced. The page checks it the same way (OpenStax 21.3).')]))
# ---------- 15 writing beta equations (wide, no picture: the Watch, Finish-it and On-your-own cards in one column; the check covers it)
S.append(slide('s15','t-concept wide','Writing beta equations','Beta and gamma','Reading §11.2.3',f'''    <div class="ecol" id="s15-col">
      {stepcard('s15-w','Watch',[(f'Carbon-14, {isn(14,6,"C")}, gives off a beta particle. Write the equation.','the question'),('Top: 14 − 0 = 14.','the top'),('Bottom: 6 = ? + (−1), so ? = 7: nitrogen.','the bottom'),(eqn([isn(14,6,'C')],[isn(14,7,'N'),EL]),'the equation')],'watch')}
      {stepcard('s15-f','Finish it',[('38 + 1 = 39: yttrium-90.','the answer')],'finish it',head=(f'Strontium-90, {isn(90,38,"Sr")}, gives off a beta particle. What is the daughter\'s atomic number?','the question'))}
      {stepcard('s15-o','On your own',[('27 + 1 = 28: nickel-60.','the answer')],'on your own',head=(f'Cobalt-60, {isn(60,27,"Co")}, gives off a beta particle. What is the daughter\'s atomic number?','the question'))}
    </div>
{cover('s15-cq',check('s15',f'Phosphorus-32, {isn(32,15,"P")}, decays by beta emission. Which equation is correct?',[eqn([isn(32,15,'P')],[isn(32,14,'Si'),EL]),eqn([isn(32,15,'P')],[isn(28,13,'Al'),HE4]),eqn([isn(32,15,'P')],[isn(32,16,'S'),EL])],True,'C. 32 = 32 + 0 and 15 = 16 + (−1): sulfur-32.','C',
  ['Atomic numbers: 14 + (−1) = 13, not 15. In beta decay Z rises by 1.','That is alpha decay. Phosphorus-32 emits a beta particle.','Right. 32 = 32 + 0 and 15 = 16 + (−1): sulfur-32.'],'u112-r7'),'check','pcover pchk')}''',
 'The page\'s §11.2.3 and its Set 3: the Watch is we7 (its check: "Nitrogen-14 has 7 protons and 7 neutrons: one neutron fewer and one proton more than carbon-14."); the Finish it is we8 (strontium-90 is made in nuclear reactors; "Yttrium-90 is itself a beta emitter" (IAEA); its slips: 37, Z down by 1; 38, Z unchanged); '
 'the On your own is we9 (cobalt-60 is used in cancer treatment; "The nickel-60 nucleus is left with extra energy, which it gives off as gamma rays": slide 16; its slips: 26, 27). '
 'The check is u112-r7, cut (plan call 5). Its fourth option, said: ³²₁₅P → ³¹₁₅P + ⁰₋₁e. Feedback: "The mass number does not change in beta decay, and the element does."',
 [dict(show=['s15-w','s15-w1'],note='Watch (the page\'s we7): carbon-14 gives off a beta particle. Write the equation. Read the symbol: mass number 14, atomic number 6.'),
  dict(show='s15-w2',note='Top: 14 − 0 = 14. A beta particle has mass number 0.'),
  dict(show='s15-w3',note='Bottom: 6 = ? + (−1), so ? = 7. Element 7 is nitrogen.'),
  dict(show='s15-w4',note='Carbon-14 gives nitrogen-14 and a beta particle. Check: nitrogen-14 has one neutron fewer and one proton more than carbon-14.'),
  dict(hide='s15-w',show=['s15-f','s15-f-q'],note='Finish it (the page\'s we8): strontium-90 gives off a beta particle. What is the daughter\'s atomic number? Hint: a neutron became a proton.'),
  dict(show='s15-f1',note='38 + 1 = 39: yttrium-90. The slips: 37 (Z down by 1) and 38 (Z unchanged).'),
  dict(hide='s15-col',show=['s15-cq','s15-check'],note='The check: phosphorus-32 decays by beta emission. Which equation is correct? Hands up for A, B or C.'),
  ansframe('s15','C',ans_note('C','³²₁₅P → ³²₁₆S + ⁰₋₁e: 32 = 32 + 0 and 15 = 16 + (−1), sulfur-32.',[('A','³²₁₅P → ³²₁₄Si + ⁰₋₁e','atomic numbers: 14 + (−1) = 13, not 15; in beta decay Z rises by 1.'),('B','³²₁₅P → ²⁸₁₃Al + ⁴₂He','that is alpha decay; phosphorus-32 emits a beta particle.'),('the cut option D','³²₁₅P → ³¹₁₅P + ⁰₋₁e','the mass number does not change in beta decay, and the element does.')])),
  dict(hide=['s15-cq','s15-f'],show=['s15-col','s15-o','s15-o-q'],note='On your own (the page\'s we9): cobalt-60 gives off a beta particle. What is the daughter\'s atomic number?'),
  dict(show='s15-o1',note='27 + 1 = 28: nickel-60. Cobalt-60 gives nickel-60 and a beta particle. The slips: 26 and 27.')]))
# ---------- 16 gamma emission (wide over b21; the check alone as the prediction; the rule card; the answer picture; the strip; X-rays; the table)
TC99M, TC99 = isn('99m',43,'Tc'), isn(99,43,'Tc')
DT = [('Alpha',HE4,'down 4','down 2'),('Beta',EL,'no change','up 1'),('Gamma','γ','no change','no change')]
dtr = ''.join(f'<tr id="s16-t{k+1}" data-label="row {k+1}"><td>{a}</td><td>{b}</td><td>{c}</td><td>{d}</td></tr>' for k, (a, b, c, d) in enumerate(DT))
S.append(slide('s16','t-concept wide','Gamma emission','Beta and gamma','Reading §11.2.3',f'''    {sim('s16-sim','decay','A sketch nucleus of 19 discs, 8 protons and 11 neutrons, inside a dashed teal halo labeled extra energy, with chips technetium-99m, 43 protons, 56 neutrons; then a teal wave packet leaves along a straight line, labeled gamma ray, the halo fades, and the chips read technetium-99, 43 protons, 56 neutrons.')}
{band('s16-row','b21',caps2('s16',[('After alpha or beta decay, a nucleus often keeps extra energy. Technetium-99m holds it for hours.','technetium-99m'),('Same protons, same neutrons, less energy: technetium-99.','technetium-99')]),'s16-sim')}
{cover('s16-cq',check('s16','A nucleus gives off a gamma ray and nothing else. What changes?',['Its mass number drops by 1.','Its energy drops; A and Z stay the same.','Its atomic number rises by 1.'],True,'B. It carries energy away, with no mass number and no charge.','B',
  ['A gamma ray has no mass number. A stays the same.','Right. A gamma ray carries energy away but has no mass number or charge.','That is beta decay. A gamma ray has no charge, so Z stays the same.'],'u112-r8'),'check','pcover pchk')}
{cover('s16-cv',rulecard('s16-rule',['A gamma ray is written γ. It adds 0 to both sums.','Neither number changes: same element, same isotope.']),'rule')}
{cover('s16-cv1',stepcard('s16-e','The equation',[(eqn([TC99M],[TC99,'γ']),'the equation')],'the equation strip'),'equation')}
{cover('s16-cv2',card('s16-c1','Gamma rays and X-rays',ps(['Both are high-energy light.','Gamma rays come from nuclei. X-rays come from electrons.']),'gamma rays and X-rays'),'card')}
{cover('s16-cv3',card('s16-tb','What each decay does to the nucleus','<table class="tbl dt" id="s16-dt"><thead><tr><th>Decay</th><th>Emitted</th><th>Mass number A</th><th>Atomic number Z</th></tr></thead><tbody>'+dtr+'</tbody></table>','the table').replace(' id="s16-tb"',' id="s16-tb" data-zoom="none"'),'table')}''',
 'The page\'s §11.2.3: "After an alpha or beta decay, the daughter nucleus often has extra energy. An atom can have extra energy too, when an electron is in a higher level. The nucleus drops to a lower energy by giving off a gamma ray. A gamma ray has no mass number and no charge. In an equation it is written γ. Neither number changes." '
 '"Technetium-99m holds its extra energy for hours. Half of a sample gives it off in 6.01 hours (IAEA). The m stands for metastable." Its gamma rays leave the body and reach a camera, so it is used in more nuclear-medicine scans than any other isotope: Lesson 11.3 shows how. '
 '"Gamma rays and X-rays are both high-energy light. Both are ionizing." An X-ray machine makes no radioactive material. '
 'The check is u112-r8, cut (plan call 5). Its fourth option, said: "It becomes the next lighter element." Feedback: "Neither number changes, so it stays the same element." ' + mis(5) + ' (u112-r12 is checkpoint 2\'s source; plan call 16.)',
 [dict(show=['s16-sim','s16-row','s16-p0'],stage='s16-sim:gamma/before',focus='s16-sim',note='After alpha or beta decay, a nucleus often keeps extra energy: the dashed teal halo. Technetium-99m holds it for hours; the m stands for metastable.'),
  dict(hide=['s16-sim','s16-row'],show=['s16-cq','s16-check'],note='The check is the prediction: a nucleus gives off a gamma ray and nothing else. What changes? Hands up for A, B or C.'),
  ansframe('s16','B',ans_note('B','its energy drops; A and Z stay the same. A gamma ray carries energy away but has no mass number and no charge.',[('A','its mass number drops by 1','a gamma ray has no mass number; A stays the same.'),('C','its atomic number rises by 1','that is beta decay; a gamma ray has no charge, so Z stays the same.'),('the cut option D','it becomes the next lighter element','neither number changes, so it stays the same element.')])),
  dict(hide='s16-cq',show=['s16-cv','s16-rule'],note='Students copy the rule card: a gamma ray is written γ and adds 0 to both sums. Neither number changes: same element, same isotope.'),
  dict(hide='s16-cv',show=['s16-sim','s16-row','s16-p1'],stage='s16-sim:gamma/after',focus='s16-sim',note='The answer\'s picture: the wave leaves, the halo fades. Same protons, same neutrons, less energy: technetium-99.'),
  dict(hide=['s16-sim','s16-row'],show=['s16-cv1','s16-e','s16-e1'],note='The equation: technetium-99m gives technetium-99 and a gamma ray. Top: 99 = 99 + 0. Bottom: 43 = 43 + 0.'),
  dict(hide='s16-cv1',show=['s16-cv2','s16-c1'],note='Gamma rays and X-rays: both are high-energy light. Gamma rays come from nuclei; X-rays come from electrons. An X-ray machine makes no radioactive material.'),
  dict(hide='s16-cv2',show=['s16-cv3','s16-tb'],note='The page\'s table, what each decay does to the nucleus: alpha, A down 4, Z down 2; beta, A no change, Z up 1; gamma, neither changes. Students copy it.')]))
# ---------- 17 a chain of decays (wide over b21; the series' close view, then the full view)
S.append(slide('s17','t-concept wide','A chain of decays','Series','Reading §11.2.4',f'''    {sim('s17-sim','series','A chart with protons across and neutrons up, close up around uranium-238, its square gold and ringed; an alpha arrow goes 2 squares left and 2 down to thorium-234; a beta arrow goes 1 right and 1 down to protactinium-234m; then the view zooms out to the whole series, 14 steps to lead-206, with the tallies alpha decays 8 and beta decays 6, a ring on radon-222, and a dashed alpha-only path running off the chart above the band.')}
{band('s17-row','b21',caps2('s17',[('Uranium-238 on the chart: protons across, neutrons up.','uranium-238'),('Alpha: 2 fewer protons, 2 fewer neutrons. 2 left, 2 down.','one alpha step'),('Thorium-234 to protactinium-234m: 1 right, 1 down.','one beta step'),('8 alpha and 6 beta decays. This chain is a decay series.','the series'),('Radon-222 forms in the middle. Uranium-238\'s half-life is 4.47 billion years.','radon-222'),('Too many neutrons: above the band. Beta decays turn neutrons into protons.','alpha only')]),'s17-sim')}
{cover('s17-cv0',bigcard('s17-pr',['Uranium-238 gives off an alpha particle.','Which way does it move?'],'predict'),'predict')}
{cover('s17-cq',check('s17','Protons go across, neutrons go up. Which way does one beta decay move a nuclide?',['2 squares left and 2 down','1 square left and 1 up','1 square right and 1 down'],True,'C. One more proton, one fewer neutron.','C',
  ['That is alpha decay: 2 fewer protons and 2 fewer neutrons.','That is a proton becoming a neutron.','Right. One more proton, one fewer neutron.'],'u112-r10'),'check','pcover pchk')}
{cover('s17-cv',rulecard('s17-rule',['Each alpha decay moves a nuclide 2 squares left and 2 down.','Each beta decay moves it 1 square right and 1 down.','A neutron became a proton.']),'rule')}
{cover('s17-cv1',bigcard('s17-pr2',['A daughter is not always stable.','Uranium-238 takes 14 steps to reach lead-206.','How many are alpha decays?'],'predict'),'predict 2')}
{cover('s17-cv2',bigcard('s17-pr3',['Suppose there were only alpha decays.','Where would the nucleus end up?'],'predict'),'predict 3')}''',
 'The page\'s §11.2.4: "A daughter nuclide is not always stable. Uranium-238 decays to thorium-234. Thorium-234 decays to protactinium-234m, and so on. This chain is a decay series. It has 14 steps and ends at stable lead-206 (OpenStax 21.3). Eight steps are alpha decays. Six are beta decays." '
 '"Each alpha decay moves the nuclide 2 squares left and 2 squares down. Each beta decay moves it 1 square right and 1 square down. With only alpha decays, the nucleus would end up above the band, with too many neutrons." Each alpha decay raises the neutrons per proton (the page\'s standard version). '
 'The chart\'s data: the IAEA chart of nuclides (data file 2023-10-18). The steps\' half-lives run from 163 microseconds to 4.47 billion years (the IAEA; facts only, the arithmetic is Lesson 11.3). Radon keeps forming wherever rocks and soil hold uranium. '
 'The check is u112-r10, cut (plan call 5); the bank\'s full stem: "On a chart with protons across and neutrons up, which way does one beta decay move a nuclide?" Its fourth option, said: "It stays in the same square." Feedback: "That is gamma emission. Beta decay changes a neutron into a proton." '
 'Option B\'s full feedback names positron emission and electron capture: Honors, said only. Predict-now Q3 is answered here. ' + mis(6),
 [dict(show=['s17-sim','s17-row','s17-p0'],stage='s17-sim:start',focus='s17-sim',note='Uranium-238 on the chart: protons across, neutrons up. Its square is gold: it decays by alpha emission.'),
  dict(hide=['s17-sim','s17-row'],show=['s17-cv0','s17-pr'],note='Prediction: uranium-238 gives off an alpha particle. Which way does it move on the chart? Students point.'),
  dict(hide='s17-cv0',show=['s17-sim','s17-row','s17-p1'],stage='s17-sim:step1',focus='s17-sim',note='Alpha: 2 fewer protons, 2 fewer neutrons. 2 squares left, 2 down, to thorium-234. Its square is blue: it decays by beta emission.'),
  dict(hide=['s17-sim','s17-row'],show=['s17-cq','s17-check'],note='The check: which way does one beta decay move a nuclide? Hands up for A, B or C.'),
  ansframe('s17','C',ans_note('C','1 square right and 1 square down: one more proton, one fewer neutron.',[('A','2 squares left and 2 down','that is alpha decay: 2 fewer protons and 2 fewer neutrons.'),('B','1 square left and 1 up','that is a proton becoming a neutron (Honors: positron emission or electron capture).'),('the cut option D','it stays in the same square','that is gamma emission; beta decay changes a neutron into a proton.')])),
  dict(hide='s17-cq',show=['s17-cv','s17-rule'],note='Students copy the rule card: each alpha decay moves a nuclide 2 squares left and 2 down; each beta decay 1 square right and 1 down. A neutron became a proton.'),
  dict(hide='s17-cv',show=['s17-sim','s17-row','s17-p2'],stage='s17-sim:step2',focus='s17-sim',note='The answer\'s picture: thorium-234 to protactinium-234m, 1 right and 1 down.'),
  dict(hide=['s17-sim','s17-row'],show=['s17-cv1','s17-pr2'],note='Prediction: a daughter is not always stable. Uranium-238 takes 14 steps to reach lead-206. How many are alpha decays? Collect numbers.'),
  dict(hide='s17-cv1',show=['s17-sim','s17-row','s17-p3'],stage='s17-sim:path',focus='s17-sim',note='The view zooms out to the page\'s window, then the steps draw: 8 alpha and 6 beta decays, 14 steps to stable lead-206. This chain is a decay series. Predict-now Q3: disagree.'),
  dict(show='s17-p4',stage='s17-sim:radon',note='Radon-222 forms in the middle of the series, so radon is found wherever rocks and soil hold uranium. Uranium-238\'s half-life is 4.47 billion years (IAEA).'),
  dict(hide=['s17-sim','s17-row'],show=['s17-cv2','s17-pr3'],note='Prediction: suppose there were only alpha decays. Where would the nucleus end up? Students point at the chart\'s band.'),
  dict(hide='s17-cv2',show=['s17-sim','s17-row','s17-p5'],stage='s17-sim:alphaonly',focus='s17-sim',note='With alpha decays only, the path runs off the chart above the band: too many neutrons. Beta decays turn neutrons into protons and bring it back toward the band.')]))
# ---------- 18 counting the steps: I do, we do, you do (t-example w58: the series' ends left, an accumulating column right; on the you
# do the picture steps back)
STEPS3 = ['Alpha decays: the drop in mass number ÷ 4.','Each alpha decay takes 2 from Z.','Beta decays: count up from that Z to the final Z.']
YD = [(f'1. Uranium-235, {isn(235,92,"U")}, ends as lead-207, {isn(207,82,"Pb")}. How many beta decays?', '(235 − 207) ÷ 4 = 7 alpha. 92 − 14 = 78. So 4 beta decays.'),
      ('2. A series runs from A = 228 to A = 208. How many alpha decays?', '(228 − 208) ÷ 4 = 5. Only alpha decays change A.'),
      (f'3. Radon-222, {isn(222,86,"Rn")}, ends as lead-206. How many alpha and beta decays?', '(222 − 206) ÷ 4 = 4 alpha. 86 − 8 = 78. So 4 beta.')]
# (01a, F2) row 2 asks only for the alpha decays: its frame is "____ alpha"
YF = [f'{GAP} alpha, {GAP} beta', f'{GAP} alpha', f'{GAP} alpha, {GAP} beta']
ydr = '\n'.join(f'        <tr><td><span class="yq">{q}</span><span class="yfa"><span class="yf" id="s18-f{k+1}">{f}</span><span class="slot ya" data-b="s18-a{k+1}" data-label="answer {k+1}">{a}</span></span></td></tr>' for k, ((q, a), f) in enumerate(zip(YD, YF)))
S.append(slide('s18','t-example w58','Counting the steps: I do, we do, you do','Practice','Reading §11.2.4',f'''    <div class="leftcol" id="s18-lc"><div class="stack">
      {sim('s18-sim','series','The chart of the uranium-238 series from uranium-238 to lead-206, 8 gold alpha steps and 6 blue beta steps, with rings and labels on its two ends: uranium-238, A 238, Z 92, and lead-206, A 206, Z 82.')}
    </div></div>
    <div class="col acc" id="s18-col">
      <div class="card stepscard" id="s18-steps" data-label="steps"><p class="tag">Steps</p><ol class="steps">
''' + '\n'.join(f'        <li><span class="k">{k+1}.</span><span>{b}</span></li>' for k, b in enumerate(STEPS3)) + f'''</ol></div>
      <div class="card ido" id="s18-i" data-label="I do"><p class="tag">I do: uranium-238</p><ol class="isteps">
        <li id="s18-i1" data-label="I do: question">Uranium-238 ends as lead-206. How many alpha and beta decays?</li>
        <li id="s18-i2">Alpha: (238 − 206) ÷ 4 = 8.</li>
        <li id="s18-i3">Z after them: 92 − 8 × 2 = 76.</li>
        <li id="s18-i4" data-label="I do: answer">Beta: 82 − 76 = 6. 14 steps in all.</li></ol></div>
      <div class="card ido" id="s18-w" data-label="we do"><p class="tag">We do: thorium-232</p><ol class="isteps">
        <li id="s18-w1" data-label="we do: question">Thorium-232, {isn(232,90,'Th')}, ends as lead-208, {isn(208,82,'Pb')}. How many alpha decays?</li>
        <li id="s18-w2">(232 − 208) ÷ 4 = 24 ÷ 4 = 6 alpha decays.</li>
        <li id="s18-w3" data-label="we do: answer">Then 90 − 12 = 78, and 4 beta decays reach 82.</li></ol></div>
      <div class="ydw" id="s18-yd" data-label="you do">
        <div class="qrow" id="s18-yq"><div class="card" data-zoom="none"><p>Show each step in your notebook.</p></div><div class="timer"></div></div>
        <table class="tbl compact yd ydstack" id="s18-ydt" data-label="you do table"><tbody>
{ydr}
        </tbody></table>
      </div>
    </div>
    {mcaps('s18-sim',[0],'s18-cap')}''',
 'The steps card is the page\'s method for counting from the two ends (§11.2.4): "Only alpha decays change the mass number. Each one takes away 4. So divide the drop in mass number by 4 to get the number of alpha decays. Each alpha decay also takes 2 from the atomic number. Each beta decay adds 1 back." '
 'I do: the page\'s we10 (its check: "It matches the series in the simulation and in OpenStax 21.3."). We do: we11 (its slips: 24, the drop itself; 12, divided by 2; 4, the beta count). '
 'You do: row 1 is we12 (its slips: 10, Z only; 7, the alpha count); row 2 is the bank\'s u112-r11 (its wrong answers: 20, the drop; 10, divided by 2; 4); row 3 follows radon-222 down the uranium-238 series, computed from the page\'s series (plan call 15): radon-222, polonium-218, polonium-214 and polonium-210 decay by alpha, lead-214, bismuth-214, lead-210 and bismuth-210 by beta, 4 and 4. '
 'On the you do the picture steps back and the table takes the slide. While circulating, check the subtraction first.',
 [dict(show='s18-steps',stage='s18-sim:ends',focus='s18-steps',note='The steps of every count today: alpha decays are the drop in mass number divided by 4; each takes 2 from Z; then count the beta decays up to the final Z.'),
  dict(hide='s18-steps',show=['s18-i','s18-i1'],stage='s18-sim:ends',focus='s18-sim',note='I do (the page\'s we10): uranium-238 ends as lead-206. How many alpha and beta decays? Think aloud: the drop in mass number first.'),
  dict(show='s18-i2',stage='s18-sim:ends',note='Alpha: (238 − 206) ÷ 4 = 32 ÷ 4 = 8 alpha decays.'),
  dict(show='s18-i3',stage='s18-sim:ends',note='Z after the alpha decays: 92 − 8 × 2 = 76.'),
  dict(show='s18-i4',stage='s18-sim:ends',note='Beta: from 76 up to 82 takes 82 − 76 = 6 beta decays. 14 steps in all, as on the chart.'),
  dict(hide='s18-i',show=['s18-w','s18-w1'],stage='s18-sim:ends',note='We do (the page\'s we11): thorium-232 ends as lead-208. How many alpha decays? Students say each step before the press.'),
  dict(show='s18-w2',stage='s18-sim:ends',note='(232 − 208) ÷ 4 = 24 ÷ 4 = 6 alpha decays. The slip 24 is the drop itself; 12 divides by 2.'),
  dict(show='s18-w3',stage='s18-sim:ends',note='Then 90 − 12 = 78, and 4 beta decays bring it to 82. The slip 4 swaps the two counts.'),
  dict(hide=['s18-lc','s18-steps','s18-w'],show=['s18-yd','s18-yq','s18-ydt','s18-f1','s18-f2','s18-f3'],cls={'s18':'yd'},timer=240,label='you do, 4 min',note='You do: three counts in the notebook, one per row. Four minutes of silent work. Circulate: the drop in mass number first, then Z.'),
  dict(show='s18-a1',hide='s18-f1',note='Uranium-235: (235 − 207) ÷ 4 = 7 alpha decays; 92 − 14 = 78; from 78 to 82 takes 4 beta decays. The slips: 10 (Z only) and 7 (the alpha count).'),
  dict(show='s18-a2',hide='s18-f2',note='(228 − 208) ÷ 4 = 5 alpha decays. Only alpha decays change the mass number. The slips: 20 (the drop) and 10 (divided by 2).'),
  dict(show='s18-a3',hide='s18-f3',note='Radon-222: (222 − 206) ÷ 4 = 4 alpha decays; 86 − 8 = 78; 4 beta decays reach 82. It follows the second half of the uranium-238 series.')]))
# ---------- 19 checkpoint routine
steps = [('Think · 30 s','alone, no talking'),('Talk · 60 s','tell your partner, listen'),('Write · 90 s','use the frames'),('Self-check','Did you say what leaves the nucleus? Did you check both sums?'),('Compare','read the sample, fix one line')]
sr = '\n'.join(f'        <li id="s19-s{k+1}"><b class="lbl">{a}</b><span>{b}</span></li>' for k, (a, b) in enumerate(steps))
S.append(slide('s19','t-routine','Checkpoint routine','Checkpoint','Objectives 11.2.1 to 11.2.4',f'''    <div class="card prompt"><p>Five steps per checkpoint.</p></div>
    {rail('s19')}
    <ol class="steprows">
{sr}
    </ol>''',
 'Routine for slides 20 to 22: think 30 s, talk 60 s, write 90 s, self-check, compare, as 7.1 and 11.1. The self-check adds the thread: "Did you say what leaves the nucleus? Did you check both sums?"',
 [dict(note='Explain that the routine repeats for each question: think alone, talk with a partner, write with the frames, self-check, compare with the sample. The self-check asks what leaves the nucleus, and whether both sums were checked.')]))
# ---------- 20 to 22 checkpoints
def checkpoint(sid, title, ref, prompt, read, fr_lines, bank_w, crit, sample, notes, listen):
    p = sid
    fl = ''.join(f'<li>{x}</li>' for x in fr_lines); cr = ''.join(f'<li>{c}</li>' for c in crit)
    pr = ''.join(f'<p>{x}</p>' for x in prompt)
    body = f'''    <div class="card prompt reg" id="{p}-pr">{pr}</div>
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
          dict(show=f'{p}-check',cls={f'{p}-r3':'done',f'{p}-r4':'now'},note='Students tick each criterion they met and fix one line. Did they say what leaves the nucleus, and check both sums? ' + notes[2]),
          dict(show=f'{p}-sample',hide=f'{p}-pr',cls={f'{p}-r4':'done',f'{p}-r5':'now'},note='The question steps back for the sample (the 35-word budget). ' + notes[1])]
    return slide(sid,'t-routine',title,'Checkpoint',ref,body,'Routine: think 30 s, talk 60 s, write 90 s, self-check, compare. The question stays on screen until the sample.',fr)
S.append(checkpoint('s20','Checkpoint 1','Objective 11.2.1',
  ['A student says alpha emitters are harmless. Alpha cannot pass through skin. Explain the error.'],
  'Read the question. Where can a source of alpha particles be?',
  [f'Outside the body, the skin stops {GAP}.',f'Radon is a gas, so people {GAP}.',f'Inside the lungs, alpha particles hit {GAP} directly.'],
  ['alpha particles','breathe it in','living cells','gamma rays','lead'],
  ['skin stops alpha only outside the body?','radon is breathed in?','alpha hits living cells inside?'],
  'Outside the body, the skin stops alpha particles. Radon is a gas, so people breathe it in. Inside the lungs, alpha particles hit living cells directly.',
  ['Read the prompt aloud. Ask: on slide 9, where did the radon decay?','Compare with the sample. The page\'s §11.2.1: "The danger depends on where the source is." Inside the body, alpha particles strike living cells directly (NRC). (slide 9)',
   'The criteria in full: skin stops alpha only outside the body; radon is a gas and is breathed in, or a source is swallowed; inside, alpha particles strike living cells directly.'],
  '"alpha is the weakest, so it is safe" (' + mis(2) + ')'))
S.append(checkpoint('s21','Checkpoint 2','Objective 11.2.2',
  [f'A student says this does not balance: {eqn([isn(222,86,"Rn")],[isn(218,84,"Po"),HE4,"γ"])}.','They say γ adds 1 to the mass number. Explain the error.'],
  'Read the question. What is a gamma ray?',
  [f'A gamma ray is a {GAP} of light.',f'It has no mass number and no {GAP}.',f'So it adds {GAP} to both sums.'],
  ['photon','charge','0','1','particle'],
  ['a gamma ray is a photon?','no mass number and no charge?','both sums match?'],
  'A gamma ray is a photon of light. It has no mass number and no charge. So it adds 0 to both sums: 222 = 218 + 4 + 0.',
  ['Read the prompt aloud. Ask: on slide 16, what did the gamma ray do to A and Z?','Compare with the sample. The bank\'s u112-r12, this checkpoint\'s source: "222 = 218 + 4 + 0 and 86 = 84 + 2 + 0. Gamma rays often go with alpha and beta decays." (slide 16)',
   'The criteria in full: a gamma ray is a photon; it has no mass number and no charge; both sums still match, 222 = 218 + 4 + 0 and 86 = 84 + 2 + 0.'],
  '"γ counts as one particle" (' + mis(5) + '; u112-r12, plan call 16)'))
S.append(checkpoint('s22','Checkpoint 3','Objective 11.2.4',
  ['A student says uranium-238 decays straight into lead in a single step. Explain the error.'],
  'Read the question. How many steps did the chart show?',
  [f'Uranium-238 reaches lead-206 in {GAP} steps.',f'{GAP} are alpha decays and {GAP} are beta decays.',f'Each daughter before lead-206 is {GAP}.'],
  ['14','8','6','radioactive','stable','1'],
  ['14 steps?','8 alpha and 6 beta?','each daughter before lead-206 is radioactive?'],
  'Uranium-238 reaches lead-206 in 14 steps. 8 are alpha decays and 6 are beta decays. Each daughter before lead-206 is radioactive.',
  ['Read the prompt aloud. Ask: on slide 17, how many steps did the series take?','Compare with the sample. The page\'s §11.2.4: "This chain is a decay series. It has 14 steps and ends at stable lead-206. Eight steps are alpha decays. Six are beta decays." (slides 17 and 18)',
   'The criteria in full: 14 steps; 8 alpha and 6 beta; every daughter before lead-206 is radioactive, so the chain goes on (thorium-234, protactinium-234m and radon-222 among them).'],
  '"uranium turns into lead" (' + mis(6) + ')'))
# ---------- 23 predictions and exit ticket
def pa(p, n, q, letter, right, reason, lab):
    # 11.1 slide 24's form: the slide-4 statement word for word under "Question k", above the picked chip
    qs = ''.join(f'<p class="q">{x}</p>' for x in q)
    return f'''      <div class="card check done" id="{p}" data-label="{lab}" data-mode="none"><p class="tag">Question {n}</p>{qs}<ol class="opts" data-lay="row"><li class="opt right"><b>{letter}</b><span>{right}</span></li></ol><p class="reason">{reason}</p></div>'''
BANK23 = ['alpha particle','beta particle','gamma ray','mass number','atomic number','parent nuclide','daughter nuclide','nuclear equation','balanced','decay series']
SAMP = [('Sample: alpha',['An alpha particle is 2 protons and 2 neutrons.','So alpha decay lowers A by 4 and Z by 2.']),
        ('Sample: beta',['In beta decay, a neutron becomes a proton, and a fast electron leaves.']),
        ('Sample: gamma',['A gamma ray changes neither number, because it has no mass and no charge.']),
        ('Sample: checking',['To check a nuclear equation, I add the top numbers on each side.','Then I add the bottom numbers.'])]
S.append(slide('s23','t-routine t-exit','Predictions and exit ticket','Exit ticket','Objectives 11.2.1 to 11.2.4',f'''    <div class="stack">
      <div class="phaseA" id="s23-A" data-label="answers">
        <div class="stack">
{pa('s23-p1',1,Q1,'B','Disagree.','A gamma ray is a photon of light: no mass and no charge.','answer 1')}
{pa('s23-p2',2,Q2,'A','Agree.','It loses 2 protons, so its atomic number drops by 2.','answer 2')}
{pa('s23-p3',3,Q3,'B','Disagree.','It takes 14 steps, 8 alpha and 6 beta decays, to reach lead-206.','answer 3')}
        </div>
        <p class="handsup">Hands up if you predicted this.</p>
      </div>
      <div class="phaseB" id="s23-B" data-label="exit ticket">
        <div class="card prompt dq"><p>{DQ}</p></div>
        <ol class="rail" data-zoom="none"><li id="s23-r1">Read</li><li id="s23-r2">Write</li><li id="s23-r3">Sample</li></ol>
        <div class="rt-main">
          <div class="acc">
            <div class="card phase" id="s23-fr" data-label="the starters"><p class="tag">Write: claim, evidence, reasoning</p><ol class="frames">
              <li>An alpha particle is {GAP}, so alpha decay changes the nucleus by {GAP}.</li>
              <li>In beta decay, a neutron {GAP}.</li>
              <li>A gamma ray changes neither number, because {GAP}.</li>
              <li>To check a nuclear equation, I add {GAP}.</li>
            </ol>
            <p class="bank" id="s23-bank"><b>Word bank:</b> ''' + ' '.join(f'<span>{b}</span>' for b in BANK23[:5]) + f'''</p>
            <p class="bank bank2" id="s23-bank2">''' + ' '.join(f'<span>{b}</span>' for b in BANK23[5:]) + f'''</p></div>
''' + '\n'.join(f'            <div class="card reg" id="s23-s{k+1}" data-label={js(t.lower())}><p class="tag">{t}</p>{ps(x)}</div>' for k, (t, x) in enumerate(SAMP)) + '''
          </div>
          <div class="timer"></div>
        </div>
      </div>
    </div>''',
 'Predictions from slide 4 come back first; students check their letters. Each answer shows its slide-4 statement word for word above the picked chip, as in Lesson 11.1. Each reason is the page\'s own feedback for its anticipation guide, cut. '
 'Then the CER exit ticket on the driving question, which stays on screen throughout. The four starters and the word bank are the page\'s (its summary; SEP 3(A)); the page ends each starter with a gap, written here as a blank. '
 'The criteria: claim, alpha decay takes 2 protons and 2 neutrons, beta decay turns a neutron into a proton, gamma emission carries off energy only; evidence, the plates (+2 and heavy, −1 and light, no charge), the shields, ²³⁸₉₂U → ²³⁴₉₀Th + ⁴₂He, ¹³¹₅₃I → ¹³¹₅₄Xe + ⁰₋₁e, ⁹⁹ᵐ₄₃Tc → ⁹⁹₄₃Tc + γ; '
 'reasoning, both sums stay equal, so Z tells the new element. Collect the exit tickets.',
 [dict(show=['s23-A','s23-p1'],note='Question 1 again, on screen: "Gamma rays are a stream of tiny particles of matter." Answer: B, disagree. A gamma ray is a photon of high-energy light: no mass and no charge (slide 7). Hands up if you predicted it. Compare with the counts from slide 4.'),
  dict(hide='s23-p1',show='s23-p2',note='Question 2 again, on screen: "After a nucleus emits an alpha particle, the atom is a different element." Answer: A, agree. It loses 2 protons, so its atomic number drops by 2 (slide 11).'),
  dict(hide='s23-p2',show='s23-p3',note='Question 3 again, on screen: "Uranium-238 decays straight into lead in a single step." Answer: B, disagree. It takes 14 steps, 8 alpha and 6 beta decays, to reach lead-206 (slide 17).'),
  dict(hide='s23-A',show=['s23-B','s23-fr'],cls={'s23-r1':'now'},note='Exit ticket on the driving question. Read the four starters aloud: the alpha particle, beta decay, the gamma ray, checking an equation. The word bank stays up.'),
  dict(cls={'s23-r1':'done','s23-r2':'now'},timer=180,label='write 3 min',note='Three minutes of writing. Circulate: what leaves the nucleus in each decay; both sums in the evidence.'),
  dict(hide='s23-fr',show='s23-s1',cls={'s23-r2':'done','s23-r3':'now'},note='Compare with the sample, one part per press. Alpha: 2 protons and 2 neutrons, so A drops by 4 and Z by 2.'),
  dict(hide='s23-s1',show='s23-s2',note='Beta: a neutron becomes a proton, and a fast electron leaves.'),
  dict(hide='s23-s2',show='s23-s3',note='Gamma: neither number changes, because a gamma ray has no mass and no charge.'),
  dict(hide='s23-s3',show='s23-s4',note='Checking: add the top numbers on each side, then the bottom numbers. Collect the tickets.')]))
# ---------- 24 rate your learning
T = [(a, b, c) for (a, b), c in zip(ICAN, ['slides 6 to 9','slides 10, 11','slides 14 to 16','slides 17, 18'])]
rt = '\n'.join(f'        <li id="s24-t{k+1}"><span><b class="mono lbl">{a}</b> {b}</span><span class="rev small">Review: {c}</span></li>' for k, (a, b, c) in enumerate(T))
S.append(slide('s24','t-routine','Rate your learning','Reflect','All objectives',f'''    <div class="scale lbl"><span>1 finger: not yet</span><span>2 fingers: almost</span><span>3 fingers: I can teach it</span></div>
    <p class="tag">I can</p>
    <ol class="rate">
{rt}
    </ol>''',
 'Fingers 1 to 3 for each target. Students below 3 revisit the review slides named on the right, then the missions.',
 [dict(note='Fingers 1 to 3 for each target in turn: 1 not yet, 2 almost, 3 I can teach it. Note who shows 1 and point to the review slides on the right.')]))
# ---------- 25 next
S.append(slide('s25','t-summary tnext','Next','Next','Missions 11.2',f'''    <div class="mrow m3">
      <div class="mission card">{use('ic-m1','Icon: a thick gold track, a thin blue track and a teal wave','',vb='0 0 160 120')}<b>Name the radiation</b><span>4 cases</span></div>
      <div class="mission card">{use('ic-m2','Icon: 238 equals 238 over 92 equals 92','',vb='0 0 160 120')}<b>Balance the equation</b><span>4 cases</span></div>
      <div class="mission card">{use('ic-m3','Icon: a staircase of steps down a chart to a dark square','',vb='0 0 160 120')}<b>Follow the chain</b><span>4 cases</span></div>
    </div>
    <div class="card"><p class="big">Next: Lesson 11.3 asks how fast nuclei decay, and how medicine uses them.</p></div>''',
 'Missions for Lesson 11.2 (the page): Name the radiation (4 cases, 11.2.1), Balance the equation (4 cases, 11.2.2 and 11.2.3), Follow the chain (4 cases, 11.2.4). Period 1 already started Name the radiation and the first case of Balance the equation. '
 'The page\'s Next: "Missions for Lesson 11.2: Name the radiation, Balance the equation, and Follow the chain. Lesson 11.3 then asks how fast nuclei decay, and how medicine uses them." (shortened to one line).',
 [dict(note='Point to the three missions. Next: Lesson 11.3 asks how fast nuclei decay, and how medicine uses them.')]))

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
# budget.json: each slide's minutes, the sum of its frames' t
BUD = {k: round(sum(v), 3) for k, v in TIMES.items()}
open(os.path.join(os.path.dirname(__file__), 'budget.json'), 'w', encoding='utf-8').write(json.dumps(BUD) + '\n')
P1, P2 = sum(BUD[f's{i:02d}'] for i in range(1, 13)), sum(BUD[f's{i:02d}'] for i in range(13, 26))
assert abs(P1 - 43.25) < 1e-9 and abs(P2 - 45.75) < 1e-9, (P1, P2)
# every "slide N" mention in the notes and the slides' text (the cross-check's regex and ranges): "<slide id>:<N>" -> the title of slide N
def rng(t):
    out = []
    for p in t.replace(' and ', ', ').split(','):
        m = re.fullmatch(r'\s*(\d+)(?: to (\d+))?\s*', p)
        a = int(m.group(1)); b = int(m.group(2)) if m.group(2) else a
        out += list(range(a, b + 1))
    return out
MENT = {}
for k in range(1, 26):
    sid = f's{k:02d}'
    if TITLE[sid] == 'Rate your learning': continue
    text = ' '.join(NOTES_ALL[sid]) + ' ' + re.sub(r'<[^>]+>', ' ', BODY[sid])
    for m in re.finditer(r'\b[Ss]lides?\s+(\d+(?:\s*(?:to|and|,)\s*\d+)*)', H.unescape(text)):
        for n in rng(m.group(1)):
            MENT[f'{sid}:{n}'] = TITLE[f's{n:02d}']
open(os.path.join(os.path.dirname(__file__), 'mentions.json'), 'w', encoding='utf-8').write(json.dumps(MENT, ensure_ascii=False) + '\n')
# the checks' word counts (for the report), to a path outside the repo when asked
if os.environ.get('CHECKS112'): open(os.environ['CHECKS112'], 'w', encoding='utf-8').write(json.dumps(CHECKS, indent=1, ensure_ascii=False) + '\n')
print('slides:', len(S), 'mentions:', len(MENT))
