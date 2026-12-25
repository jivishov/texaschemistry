# Generates slides.html: the 26 slides of Lesson 1.2, Matter and its properties (workshop/plan/1-2.md revision 2, section 5; brief 01
# P2.3). Run by build.py 1 2. Helpers copied and adapted from parts/lessons/1-1/gen_slides.py (1.1's pattern; lessons never import each
# other).
# Each animation is placed only in the rooms the scratch bench proved for its stage (gen_scratch.py ROOMS): the hook over its band; the
# launch over its band; a wide concept slide's picture beside its 500 px side column (n500), one card at a time; slide 17's two boxes over
# the whole width above a one-line band (the side column gone: .gone), its first two cards and its check on a cover over the body (the
# two boxes at the deck's scale leave no room for a check beside or under them); slide 19's left column, full height ("ex") or over the
# you do's block ("exy").
import json, os, re, html as H
OUT = os.path.join(os.path.dirname(__file__), 'slides.html')
def js(v): return json.dumps(v, ensure_ascii=False)
# minutes per frame (RULES 9: about 0.25 per reveal, a check and a rule card about a minute each, timers at least their minutes); each
# slide sums to the plan's target minutes; budget.json holds the sums (period 1 46.5, period 2 46)
TIMES = {
 's01':[0.5], 's02':[0.25,0.25,0.25,0.25,0.25,0.25,0.5,0.5], 's03':[0.5,0.5,0.75,0.5,1.0], 's04':[0.5,0.75,0.75], 's05':[0.5,0.5,0.75,0.75,0.75,0.75],
 's06':[0.25,0.25,0.5,1.0,0.5,0.75,0.25,0.75,0.25], 's07':[0.25,0.5,0.75,0.25,0.75,0.5,0.75,0.25],
 's08':[0.25,0.5,0.25,1.0,0.25,0.25,0.25,0.75,0.25], 's09':[0.25,0.5,0.75,0.75,0.75,0.25,0.25,0.25,0.25,0.25,0.25,0.25,0.25,0.25],
 's10':[0.25,0.5,0.25,0.25,0.25,0.5,1.0,0.25,0.25,0.75,0.25], 's11':[0.25,0.25,0.25,0.25,0.25,0.25,0.5,1.0,0.25,0.25,0.75,0.25],
 's12':[0.5,0.25,0.25,0.25,0.25,0.25,1.0,0.75,0.25], 's13':[0.25,0.25,0.25,0.25,0.25,0.25,0.25,0.25,0.25,1.75],
 's14':[0.25,1.5,0.25,0.25,0.25], 's15':[0.25,0.5,0.25,1.0,0.5,0.25,1.0,0.25,0.75,0.25],
 's16':[0.5,0.5,0.25,1.0,0.5,0.25,1.0,0.25,0.75,0.25], 's17':[0.5,1.0,0.5,0.25,0.5,0.25,0.75,0.25],
 's18':[0.5,1.0,0.5,0.5,0.5,0.5,0.75,0.25], 's19':[0.25,0.5,0.5,0.5,0.25,0.5,0.75,3.0,0.25],
 's20':[0.5,0.1,0.1,0.1,0.1,0.1], 's21':[0.2,0.5,1,1.5,0.025,0.025], 's22':[0.2,0.5,1,1.5,0.025,0.025], 's23':[0.2,0.5,1,1.5,0.025,0.025],
 's24':[0.5,0.25,0.25,0.5,0.25,3.0,0.5,0.25], 's25':[0.3,0.3,0.3,0.3,0.3], 's26':[0.5]}
def frames(sid, fr):
    assert len(TIMES[sid]) == len(fr), (sid, len(TIMES[sid]), len(fr))
    for f, t in zip(fr, TIMES[sid]): f['t'] = t
    # the runtime's cue names the next frame by its first shown block's data-label: containers (hosts, bands, covers, the side column)
    # go after the block the frame is about
    for f in fr:
        if isinstance(f.get('show'), list):
            f['show'] = sorted(f['show'], key=lambda i: bool(re.search(r'-(sim|side|cv\d?|band|tbody|A|B|yb|yd)$', i)))
    rows = ['{' + ','.join(f"{k}:{js(f[k])}" for k in ['show','hide','stage','cls','timer','focus','label','cue','t','note'] if k in f) + '}' for f in fr]
    return f"<script>Deck.frames('{sid}',[\n    " + ',\n    '.join(rows) + "\n  ]);</script>"
# a quantity never breaks across lines on screen: a number and its unit joined with a non-breaking space (1.1's; 1.2 adds g, mm, %)
def nb_text(t):
    t = re.sub(r'(\d\.?) (°C|mL|L|cm|mm|g|minutes|seconds|s|min)(?![\w/])', r'\1&nbsp;\2', t)
    t = re.sub(r'\b(Day|day|Dish|dish|Lesson|slide|slides|Unit) (\d|A\b|B\b)', r'\1&nbsp;\2', t)
    for x in TAILS: t = re.sub(x, lambda m: m.group(0).replace(' ', '&nbsp;', 1), t)
    return t
# no last line of one word (8.4's lesson 9): the last two words of the blocks that the balanced wrap still leaves with one word alone
TAILS = [r'chemical change$', r'physical change$']
def nb_html(h):
    out, skip = [], 0
    for part in re.split(r'(<[^>]+>)', h):
        if part.startswith('<'):
            if re.match(r'<(script|aside|svg|style)\b', part): skip += 1
            elif re.match(r'</(script|aside|svg|style)>', part): skip -= 1
            part = re.sub(r'data-fb="([^"]*)"', lambda m: 'data-fb="' + nb_text(m.group(1)) + '"', part)
            out.append(part)
        else:
            out.append(part if skip else nb_text(part))
    return ''.join(out)
# a write-frame blank keeps its punctuation
def gapkeep(h):
    return re.sub(r'<span class="gap"></span>([.,;:?!)”])', r'<span class="gapk"><span class="gap"></span>\1</span>', h)
def slide(sid, cls, title, sec, ref, body, notes, fr):
    per = '1' if int(sid[1:]) <= 13 else '2'
    body = gapkeep(nb_html(body))
    return f'''<section class="slide {cls}" id="{sid}" data-period="{per}" data-title="{H.escape(title, quote=True)}" data-sec="{sec}" data-ref="{ref}">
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
        out += f'<li class="opt" id="{p}-{l.lower()}"{g}><b>{l}</b><span id="{p}-{l.lower()}t">{t}</span></li>'
    return out
def check(p, q, opts, col, ans, right, fb):
    # every option list of 1.2 is stacked in the side column (plan section 5); fb: one feedback line per option (the right one is the
    # bank's "Correct." and its reason); ans: the letter and the reason line, revealed on the answer frame
    L = 'col' if col else 'row'
    return f'''      <div class="card check" id="{p}-check" data-label="check">
        <p class="tag">Check</p>
        <p class="q" id="{p}-q">{q}</p>
        <ol class="opts{' col1' if col else ''}" id="{p}-opts" data-lay="{L}">{optli(p, opts, right, fb)}</ol>
        <div class="af"><p class="ans" id="{p}-ans" data-label="answer">{ans}</p><p class="fb" aria-live="polite"></p></div>
      </div>'''
def use(i, label, cls='', vb='0 0 120 100'):
    return f'<svg class="{cls}" viewBox="{vb}" role="img" aria-label="{label}"><use href="#{i}"/></svg>'
def card(i, tag, lines, lab, cls='', extra=''):
    ps = ''.join(f'<p>{t}</p>' for t in ([lines] if isinstance(lines, str) else lines))
    t = f'<p class="tag">{tag}</p>' if tag else ''
    return f'      <div class="card{(" " + cls) if cls else ""}" id="{i}" data-label="{lab}">{t}{ps}{extra}</div>'
def predict(i, text, lab='predict', cls=''):
    return f'      <div class="card prompt reg pred{(" " + cls) if cls else ""}" id="{i}" data-label="{lab}"><p class="tag">Predict</p><p class="big">{text}</p></div>'
def rulecard(i, lines, tag='Rule', cls=''):
    return f'      <div class="card rule reg{(" " + cls) if cls else ""}" id="{i}" data-label="rule"><p class="tag">{tag}</p>' + ''.join(f'<p class="big">{t}</p>' for t in lines) + '</div>'
def rail(p, names=('Think','Talk','Write','Self-check','Compare')):
    return '<ol class="rail">' + ''.join(f'<li id="{p}-r{k+1}">{t}</li>' for k, t in enumerate(names)) + '</ol>'
def sim(sid, name, label, extra=''):
    return f'<div class="sim{extra}" id="{sid}" data-sim="{name}" aria-label="{label}"></div>'
def side(sid, inner, cls='n500'):
    return f'    <div class="sidecol col acc{(" " + cls) if cls else ""}" id="{sid}-side">\n{inner}\n    </div>'
def cover(i, inner, lab, cls='pcover'):
    return f'    <div class="{cls}" id="{i}" data-label="{lab}">{inner}</div>'
def ans_note(right, reason, wrong):
    return f'{right} is right: {reason} ' + ' '.join(f'{l} ({o}): {f}' for l, o, f in wrong)
GAP = '<span class="gap"></span>'
def chips(xs): return '<p class="chips">' + ''.join(f'<span class="chip"><span>{c}</span></span>' for c in xs) + '</p>'
def bank(xs): return '<p class="bank"><b>Word bank:</b> ' + ' '.join(f'<span>{b}</span>' for b in xs) + '</p>'
def q(t): return f'“{t}”'
def thread(i, lab='the thread'):
    return f'<p class="lbl thr" id="{i}" data-label="{lab}">{THREAD}</p>'
def A_(l, reason): return f'<b class="k">{l}.</b> {reason}'
def CK(p, right): return {f'{p}-{right.lower()}': 'right', f'{p}-check': 'done'}
# the misconceptions of the lesson sheet, in the blueprint's words (notes only)
MIS = {1: 'Misconception 1: "A clear liquid that looks the same all through is a pure substance." Seawater looks uniform, but it is a homogeneous mixture: water with dissolved salts, which evaporation separates.',
       2: 'Misconception 2: "The salt left after seawater dries is a new substance." The salt was dissolved in the water all along; evaporation is a physical change.',
       3: 'Misconception 3: "Bubbles or a color change always mean a chemical change." One clue alone is not proof: boiling makes bubbles of water vapor. The sign is a new substance with new properties.',
       4: 'Misconception 4: "A particle model shows atoms at their real size and color." Atoms are far too small to see, and the colors are a code; a model is useful and has limits.'}
# the captions the animations draw on the canvas (sims-12; plan section 3), quoted in the notes
CAPQ = {'part': 'A particle model. Real particles are far smaller and far more numerous. The colors are a code.',
        'two': 'A particle model. Real particles are far smaller and far more numerous. The two colors are two kinds of atom.',
        'dish': 'Fictional classroom data. Seawater is about 3.5% salt by mass.', 'look': 'A drawing of a test. Nothing is tasted.',
        'lab': 'A drawing of a lab setup.', 'dist': 'A diagram of distillation.'}
THREAD = 'Same stuff, or new stuff?'
# the clicker icons (1.1's), the twelve word icons, the legend's atom dot and the three mission icons (lesson sprite, new): shapes in the
# lesson tints and the atoms' COL, an --ink edge on each; no role color on an icon
ATOM = lambda x, y, r, e, t=None: f'<circle cx="{x}" cy="{y}" r="{r}" class="f-a{e} k-ink" stroke-width="3"/>' + (f'<text x="{x}" y="{y + r * .38:.0f}" text-anchor="middle" font-size="{r * 1.05:.0f}" font-weight="700" fill="{t or "#10201c"}">{e}</text>' if t is not None and r >= 16 else '')
def water_icon(x, y, s=1):
    return ATOM(x, y, 18 * s, 'O', '#10201c') + ATOM(x - 19 * s, y + 14 * s, 11 * s, 'H', None) + ATOM(x + 19 * s, y + 14 * s, 11 * s, 'H', None)
SPRITE = '''<svg class="sprite" aria-hidden="true" style="position:absolute;width:0;height:0;overflow:hidden"><defs>
<symbol id="ic-next" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M48 30v40l32-20Z" class="f-acc"/></symbol>
<symbol id="ic-back" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M72 30v40L40 50Z" class="f-acc"/></symbol>
<symbol id="ic-blank" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><rect x="34" y="30" width="52" height="34" rx="4" class="f-ink"/><path d="M52 74h16" class="k-ink" stroke-width="5" stroke-linecap="round"/></symbol>
<symbol id="ic-start" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M30 34v-8h10M90 34v-8H80M30 66v8h10M90 66v8H80" fill="none" class="k-acc" stroke-width="5" stroke-linecap="round"/><path d="M52 38v24l20-12Z" class="f-acc"/></symbol>
<symbol id="ic-pure" viewBox="0 0 160 120"><rect x="14" y="12" width="132" height="96" rx="8" class="f-card2 k-ink" stroke-width="4"/>''' + water_icon(52, 42, .9) + water_icon(108, 42, .9) + water_icon(80, 80, .9) + '''</symbol>
<symbol id="ic-elem" viewBox="0 0 160 120"><rect x="14" y="12" width="132" height="96" rx="8" class="f-card2 k-ink" stroke-width="4"/>''' + ATOM(58, 42, 22, 'Cu') + ATOM(102, 42, 22, 'Cu') + ATOM(58, 86, 22, 'Cu') + ATOM(102, 86, 22, 'Cu') + '''</symbol>
<symbol id="ic-comp" viewBox="0 0 160 120">''' + ATOM(80, 50, 32, 'O') + ATOM(44, 80, 20, 'H') + ATOM(116, 80, 20, 'H') + '''</symbol>
<symbol id="ic-mix" viewBox="0 0 160 120"><rect x="14" y="12" width="132" height="96" rx="8" class="f-card2 k-ink" stroke-width="4"/>''' + water_icon(50, 44, .9) + ATOM(110, 40, 18, 'Na') + water_icon(104, 82, .9) + ATOM(46, 88, 16, 'Cl') + '''</symbol>
<symbol id="ic-homo" viewBox="0 0 160 120"><path d="M36 14v90a6 6 0 0 0 6 6h76a6 6 0 0 0 6-6V14" class="f-lglass k-ink" stroke-width="4" stroke-linejoin="round"/><path d="M39 40h82v62a4 4 0 0 1-4 4H43a4 4 0 0 1-4-4Z" class="f-lsea"/><path d="M39 40h82" class="k-ink" stroke-width="3"/><g class="f-ink"><circle cx="54" cy="58" r="3"/><circle cx="80" cy="62" r="3"/><circle cx="106" cy="56" r="3"/><circle cx="66" cy="80" r="3"/><circle cx="94" cy="84" r="3"/><circle cx="52" cy="96" r="3"/><circle cx="108" cy="96" r="3"/><circle cx="80" cy="98" r="3"/></g></symbol>
<symbol id="ic-hetero" viewBox="0 0 160 120"><path d="M36 14v90a6 6 0 0 0 6 6h76a6 6 0 0 0 6-6V14" class="f-lglass k-ink" stroke-width="4" stroke-linejoin="round"/><path d="M39 40h82v62a4 4 0 0 1-4 4H43a4 4 0 0 1-4-4Z" class="f-lsea"/><path d="M39 40h82" class="k-ink" stroke-width="3"/><path d="M39 86q20-8 41 0t41 0v16a4 4 0 0 1-4 4H43a4 4 0 0 1-4-4Z" class="f-lsand k-ink" stroke-width="3"/></symbol>
<symbol id="ic-pprop" viewBox="0 0 160 120"><rect x="68" y="8" width="24" height="80" rx="12" class="f-card2 k-ink" stroke-width="4"/><circle cx="80" cy="96" r="18" class="f-lflame k-ink" stroke-width="4"/><rect x="75" y="44" width="10" height="44" class="f-lflame"/><path d="M96 24h14M96 40h14M96 56h14M96 72h14" class="k-ink" stroke-width="4" stroke-linecap="round"/></symbol>
<symbol id="ic-cprop" viewBox="0 0 160 120"><path d="M20 52h20v-12h8v40h-8v-12H20Z" class="f-lsteel k-ink" stroke-width="3" stroke-linejoin="round"/><path d="M48 52h76l20 8-20 8H48Z" class="f-lsteel k-ink" stroke-width="3" stroke-linejoin="round"/><g class="f-lrust"><circle cx="62" cy="60" r="6"/><circle cx="82" cy="58" r="7"/><circle cx="104" cy="61" r="6"/><circle cx="118" cy="59" r="4"/></g><path d="M52 92h12l4 6H50Z M86 94h14l3 5H84Z" class="f-lrust k-ink" stroke-width="2"/></symbol>
<symbol id="ic-pchg" viewBox="0 0 160 120"><rect x="12" y="34" width="46" height="46" rx="8" class="f-lglass k-ink" stroke-width="4"/><path d="M68 58h26" class="k-ink" stroke-width="6" stroke-linecap="round"/><path d="M90 46l14 12-14 12Z" class="f-ink"/><path d="M132 26c-14 22-22 34-22 46a22 22 0 0 0 44 0c0-12-8-24-22-46Z" class="f-lsea k-ink" stroke-width="4" stroke-linejoin="round"/></symbol>
<symbol id="ic-cchg" viewBox="0 0 160 120">''' + ATOM(22, 60, 18, 'Fe') + ATOM(62, 60, 13, 'O') + '<path d="M80 60h14" class="k-ink" stroke-width="5" stroke-linecap="round"/><path d="M92 50l12 10-12 10Z" class="f-ink"/>' + ATOM(120, 50, 18, 'Fe') + ATOM(144, 70, 13, 'O') + '''</symbol>
<symbol id="ic-dist" viewBox="0 0 160 120"><circle cx="40" cy="70" r="26" class="f-lglass k-ink" stroke-width="4"/><path d="M16 78a26 26 0 0 0 48 0Z" class="f-lsea"/><path d="M34 46V22h12v24" class="f-lglass k-ink" stroke-width="4"/><path d="M46 30l84 40" class="k-ink" stroke-width="12" stroke-linecap="round"/><path d="M46 30l84 40" class="k-lglass" stroke-width="5" stroke-linecap="round"/><path d="M136 80c-5 8-8 12-8 16a8 8 0 0 0 16 0c0-4-3-8-8-16Z" class="f-lsea k-ink" stroke-width="3"/></symbol>
<symbol id="ic-model" viewBox="0 0 160 120"><path d="M20 34h96v76H20Z M20 34l24-20h96l-24 20 M116 110l24-20V14" fill="none" class="k-ink" stroke-width="4" stroke-linejoin="round"/>''' + water_icon(52, 66, .9) + ATOM(90, 86, 14, 'Na', None) + '''</symbol>
<symbol id="ic-atomdot" viewBox="0 0 40 40">''' + ATOM(20, 20, 17, 'O', '') + '''</symbol>
<symbol id="ic-mclass" viewBox="0 0 160 120"><rect x="8" y="30" width="44" height="60" rx="6" class="f-card2 k-ink" stroke-width="4"/><rect x="58" y="30" width="44" height="60" rx="6" class="f-card2 k-ink" stroke-width="4"/><rect x="108" y="30" width="44" height="60" rx="6" class="f-card2 k-ink" stroke-width="4"/>''' + ATOM(30, 60, 12, 'Cu', None) + ATOM(74, 60, 10, 'O', None) + ATOM(88, 60, 7, 'H', None) + ATOM(122, 52, 9, 'Na', None) + ATOM(138, 72, 10, 'Cl', None) + '''</symbol>
<symbol id="ic-mpc" viewBox="0 0 160 120"><path d="M12 56h24v-14h8v44h-8V72H12Z" class="f-lsteel k-ink" stroke-width="3" stroke-linejoin="round"/><path d="M44 56h80l24 8-24 8H44Z" class="f-lsteel k-ink" stroke-width="3" stroke-linejoin="round"/><g class="f-lrust"><circle cx="64" cy="64" r="7"/><circle cx="92" cy="62" r="8"/><circle cx="116" cy="65" r="5"/></g><path d="M80 20c-7 11-11 17-11 23a11 11 0 0 0 22 0c0-6-4-12-11-23Z" class="f-lsea k-ink" stroke-width="3"/></symbol>
<symbol id="ic-msep" viewBox="0 0 160 120"><path d="M40 14h80L88 58v20H72V58Z" class="f-lglass k-ink" stroke-width="4" stroke-linejoin="round"/><path d="M52 22h56L84 50h-8Z" class="f-lpaper"/><path d="M66 40h28l-10 10h-8Z" class="f-lsand"/><path d="M58 112l14-26h16l14 26Z" class="f-lsea k-ink" stroke-width="4" stroke-linejoin="round"/></symbol>
</defs></svg>'''

S = []
DQ = 'Seawater left in a dish gives back its salt. A nail left in seawater rusts. How are these two changes different?'
CLICKER = ('<b>Clicker.</b> Logitech R800: Next = PageDown, Back = PageUp (while zoomed: exit the zoom), Start/stop = F5 then Escape, Blank = period. '
           'Blank zooms one part of the slide per press, animation first; the press after the last part exits; two fast presses on an unzoomed slide blank the screen. '
           'Mouse: click an option to mark it right or wrong; click the slide number or the section label for the slide list. Laptop: N notes, O overview, T theme, Ctrl+P run-sheet.')
# ---------- 1 cover
S.append(slide('s01','t-cover','Matter and its properties','Lesson 1.2','Reading §1.2',f'''    <div class="card dq reg"><p class="tag">Driving question</p><p>{DQ}</p></div>
    <div class="r800">
      <div class="key">{use('ic-next','Next button')}<b>Next</b><span>next step</span></div>
      <div class="key">{use('ic-back','Back button')}<b>Back</b><span>one step back</span></div>
      <div class="key">{use('ic-blank','Blank button')}<b>Blank</b><span>zoom part by part<br>twice fast: blank</span></div>
      <div class="key">{use('ic-start','Start button')}<b>Start</b><span>full screen</span></div>
    </div>''',
 '<b>Driving question</b> (the blueprint\'s, verbatim): "' + DQ + '" Slides 3, 10 and 11 follow the two dishes; the exit ticket (slide 24) argues the question. '
 '<b>Order.</b> Lesson 1.2 follows 1.1 and reuses its observation and inference (the hook and slide 8 tag what is seen, then what is thought). The blueprint\'s map says 1.2 "can be taught in one period if the class has met the vocabulary in earlier grades"; this deck runs two. Lesson 1.3 measures matter in SI units. '
 '<b>Periods.</b> Period 1 (slides 1 to 13): kinds of matter, properties, the two changes and their evidence (objectives 1.2.1 and 1.2.2). Period 2 (slides 14 to 26): separating mixtures, what a model shows and leaves out, I do, we do, you do, the checkpoints and the exit ticket (1.2.3 and 1.2.4). '
 '<b>The dishes</b> are fictional classroom data computed from NOAA\'s 3.5% salt in seawater; every picture of them says so ("' + CAPQ['dish'] + '"). Distillation is a diagram, not a class activity ("' + CAPQ['dist'] + '"). Nothing in a lab is ever tasted. No Honors box in this lesson; no status badges (no lab activity runs). '
 '<b>Sources.</b> OpenStax Chemistry 2e, 1.2 and 1.3 (classifying matter, physical and chemical properties); NOAA (salt in seawater, about 3.5% by mass); the particle colors are the reading\'s code. ' + CLICKER,
 [dict(note='Two periods. Read the driving question aloud; students copy it. Show the four clicker buttons once, so a zoom or a blank screen is on purpose.')]))
# ---------- 2 hook: same stuff, or new stuff? (the snack: a chocolate bar in a hot car, a marshmallow over a campfire)
HL = [('A chocolate bar sits in a hot car. A marshmallow goes over a campfire.', None), ('What will each one look like soon?', 'predict'),
      ('The chocolate melted, and the marshmallow turned black.', 'hot'), ('Later, the chocolate is hard again, in a flat new shape.', 'later')]
S.append(slide('s02','t-hook','Same stuff, or new stuff?','Hook','Reading §1.2 opener',f'''    {sim('s02-sim','snack','A chocolate bar on the dashboard of a hot car under the sun, and a marshmallow on a stick over a campfire; then the bar slumps into a flat puddle inside its wrapper and the marshmallow turns brown, then black; then the fire is out and the flat chocolate has set.')}
    <div class="stack card band">
''' + '\n'.join(f'      <p class="line" id="s02-l{k}"{(" data-label=" + js(l)) if l else ""}>{t}</p>' for k, (t, l) in enumerate(HL)) + '''
      <div class="anl" id="s02-saw" data-label="what you see"><p class="tag r-obs">What you see</p><p class="anlt">The chocolate is flat, and the marshmallow is black.</p></div>
      <div class="anl" id="s02-think" data-label="what you might think"><p class="tag r-inf">What you might think</p><p class="anlt">Maybe the heat made new stuff.</p></div>
      <p class="line" id="s02-l4" data-label="talk">Tell a partner: same stuff, or new stuff?</p>
      <p class="line" id="s02-l5" data-label="two kinds of change">Some changes keep the same stuff, and some make new stuff.</p>
    </div>''',
 '1.1\'s hook pattern: what is seen, then what is thought (observation in the accent color, inference in violet, 1.1\'s code). No terms yet: slides 10 and 11 name the two kinds of change. '
 'Collect reasons and write two on the board. Listen for "melted chocolate is ruined, so it is new stuff" (it is still chocolate, in a new shape) and "black is only a color" (the black crust tastes and crunches differently: new stuff). Nothing in a lab is ever tasted.',
 [dict(show='s02-l0',stage='s02-sim:start',focus='s02-sim',note='A chocolate bar sits in a hot car; a marshmallow goes over a campfire. Point to each.'),
  dict(hide='s02-l0',show='s02-l1',note='Prediction: what will each one look like soon? Hands up with an idea for each. Count; do not judge.'),
  dict(hide='s02-l1',show='s02-l2',stage='s02-sim:hot',note='The chocolate melts into a flat puddle inside its wrapper; the marshmallow turns brown, then black. Compare with the predictions.'),
  dict(hide='s02-l2',show='s02-l3',stage='s02-sim:cool',note='Later the fire is out and the car cools: the chocolate is hard again, in a flat new shape.'),
  dict(hide='s02-l3',show='s02-saw',note='What you see: the chocolate is flat, and the marshmallow is black. Anyone could check these.'),
  dict(hide='s02-saw',show='s02-think',note='What you might think: maybe the heat made new stuff. That is a possible reason, and it could be wrong.'),
  dict(hide='s02-think',show='s02-l4',note='Talk for half a minute: same stuff, or new stuff? Collect reasons; write two on the board. Listen for "melted chocolate is new stuff" and "black is only a color".'),
  dict(hide='s02-l4',show='s02-l5',note='Some changes keep the same stuff, and some make new stuff. Slides 10 and 11 give the two kinds their names.')]))
# ---------- 3 launch: two dishes of seawater
LL = [(['A class put seawater in two dishes. Dish B also holds an iron nail.', 'Dish B is topped up with seawater every day.'], None), (['What will each dish look like after eight days?'], 'predict'),
      (['Day 8: dish A is dry, with white salt on the bottom.', 'The nail is covered in flaky orange-brown rust.'], 'day 8')]
S.append(slide('s03','t-launch','Two dishes of seawater','Launch','Reading §1.2 opener',f'''    {sim('s03-sim','dishes','Two shallow glass dishes of seawater on a bench, dish B with an iron nail lying under its water; then eight days pass: dish A dries to a white crust of salt and the nail in dish B gets a flaky orange-brown coat, with flakes on the dish floor.')}
    <div class="card band lband" id="s03-band"><div class="stack">
''' + '\n'.join(f'      <div class="ll" id="s03-l{k}"{(" data-label=" + js(l)) if l else ""}>' + ''.join(f'<p class="line">{x}</p>' for x in t) + '</div>' for k, (t, l) in enumerate(LL)) + f'''
    </div></div>
    <div class="card dq reg" id="s03-dq" data-label="driving question"><p>{DQ}</p></div>
    <div class="qrow" id="s03-st" data-label="write 60 s"><ol class="frames"><li>I think the two changes are different because {GAP}.</li></ol><div class="timer"></div></div>''',
 'The reading\'s opener: two dishes of seawater, dish B with an iron nail and topped up every day so the nail stays under water. The dishes are fictional classroom data ("' + CAPQ['dish'] + '"); no masses yet (slide 10). '
 'Listen for "the salt is new" (misconception 2) and "the water is gone forever" (it left as a gas). ' + MIS[2],
 [dict(show='s03-l0',stage='s03-sim:bare1',focus='s03-sim',note='A class put seawater in two dishes. Dish B also holds an iron nail, and it is topped up with seawater every day, so the nail stays under water.'),
  dict(hide='s03-l0',show='s03-l1',note='Prediction: what will each dish look like after eight days? Students tell a partner. Collect two ideas for each dish.'),
  dict(hide='s03-l1',show='s03-l2',stage='s03-sim:bare8',note='Eight days pass. Dish A dries; white salt is left on the bottom. The nail is covered in flaky orange-brown rust, and flakes lie on the dish floor. Compare with the predictions.'),
  dict(hide=['s03-sim','s03-band'],show='s03-dq',note='Read the driving question aloud. Students copy it at the top of the notebook page.'),
  dict(show='s03-st',timer=60,note='Sixty seconds with the starter: I think the two changes are different because ____. Collect answers; do not resolve them. The exit ticket (slide 24) returns to the question.')]))
# ---------- 4 predict now (the anticipation guide's ag1, ag2 and ag5 as questions)
def pq(p, n, qt, opts, lab, row=False):
    o = ''.join(f'<li class="opt"><b>{l}</b><span>{t}</span></li>' for l, t in zip('ABC', opts))
    return f'      <div class="card check" id="{p}" data-label="{lab}" data-mode="pick"><p class="tag">Question {n}</p><p class="q">{qt}</p><ol class="opts{"" if row else " col1"}" data-lay="{"row" if row else "col"}">{o}</ol></div>'
Q1 = 'Clear seawater looks the same all the way through. Is it a pure substance?'
Q2 = 'Seawater dries and leaves white salt. Is the salt a new substance?'
Q3 = 'Does a particle model show atoms at their real size and color?'
QO1 = ['Yes. It looks the same everywhere.', 'No. It is water with salts mixed in.']
QO2 = ['Yes. It formed as the water dried.', 'Yes. A white solid is always new.', 'No. It was in the water all along.']
QO3 = ['No. Atoms are tiny, and the colors are a code.', 'Yes. Real size and real color.', 'Real color, but not real size.']
S.append(slide('s04','t-routine pn','Predict now','Predict','Reading §1.2 Before you read',f'''    <div class="scale lbl" id="s04-sc"><span>A: 1 finger</span><span>B: 2 fingers</span><span>C: 3 fingers</span></div>
    <div class="pnq">
      <div class="stack top">
{pq('s04-q1',1,Q1,QO1,'question 1',row=True)}
{pq('s04-q2',2,Q2,QO2,'question 2')}
{pq('s04-q3',3,Q3,QO3,'question 3')}
      </div>
    </div>''',
 'No answers on this slide. Students keep their letters; slide 24 returns all three answers (B, C, A). A mouse click on an option only highlights it; there is no grading here. '
 'The questions are the reading\'s anticipation guide statements ag1, ag2 and ag5 turned into questions, one each for misconceptions 1, 2 and 4.',
 [dict(show='s04-q1',note='Hands up: one finger A, two B. Count and write the counts on the board. Do not react. Listen for "it looks the same, so it is pure" (misconception 1).'),
  dict(hide='s04-q1',show='s04-q2',note='Count hands. Listen for "the salt formed as it dried" (misconception 2).'),
  dict(hide='s04-q2',show='s04-q3',note='Count hands. Listen for "it shows their real color" (misconception 4). Keep the counts for slide 24.')]))
# ---------- 5 targets and words
W = [('ic-pure','pure substance','sustancia pura','Matter with a fixed makeup: every sample is the same.'),
     ('ic-elem','element','elemento','A pure substance of one kind of atom, like copper.'),
     ('ic-comp','compound','compuesto','Two or more elements joined in a fixed ratio, like water.'),
     ('ic-mix','mixture','mezcla','Substances mixed but not joined, in amounts that can vary.'),
     ('ic-homo','homogeneous mixture','mezcla homogénea','A mixture that is the same everywhere, like seawater.'),
     ('ic-hetero','heterogeneous mixture','mezcla heterogénea','Its parts differ from place to place, like sand in water.'),
     ('ic-pprop','physical property','propiedad física','Seen or measured without making a new substance, like color.'),
     ('ic-cprop','chemical property','propiedad química','How a substance reacts to make new substances, like rusting.'),
     ('ic-pchg','physical change','cambio físico','A change of form or state. No new substance forms.'),
     ('ic-cchg','chemical change','cambio químico','A change that makes new substances with new properties.'),
     ('ic-dist','distillation','destilación','Boiling off a liquid, then cooling its vapor back to liquid.'),
     ('ic-model','model','modelo','A simple picture that explains and predicts what we see.')]
WIC = {'ic-pure':'a box of identical water particles','ic-elem':'a box of four copper atoms, all alike','ic-comp':'one water particle: an oxygen atom joined to two hydrogen atoms',
       'ic-mix':'a box of water particles with a sodium and a chlorine particle, not joined','ic-homo':'a beaker of liquid with dots spread evenly',
       'ic-hetero':'a beaker of water with sand settled on the bottom','ic-pprop':'a thermometer','ic-cprop':'an iron nail with rust spots and flakes',
       'ic-pchg':'an ice cube, an arrow and a drop of water','ic-cchg':'an iron atom and an oxygen atom, then the two joined',
       'ic-dist':'a round flask with a tube sloping down to a drop','ic-model':'a box drawn in 3D with a water particle and a sodium particle'}
wcs = [f'        <div class="wcard" id="s05-w{k+1}">{use(i,"Icon: "+WIC[i],vb="0 0 160 120")}<p class="t">{t} <span class="es">({es})</span></p><p class="m">{m}</p></div>' for k,(i,t,es,m) in enumerate(W)]
ICAN = [('1.2.1','classify a sample as an element, a compound or a kind of mixture.'),
        ('1.2.2','tell physical properties and changes from chemical ones.'),
        ('1.2.3','choose a method to separate a mixture.'),
        ('1.2.4','say what a particle model shows and what it leaves out.')]
# the legend: 1.1's four entries word for word, then 1.2's two (plan section 3), in two columns
LEG = [('obs','observation','seen or measured'),('inf','inference','a possible reason'),('iv','independent variable','changed'),('dv','dependent variable','measured'),('mass','mass','grams')]
OTHER10 = [('matter','materia'),('mass','masa'),('volume','volumen'),('atom','átomo'),('melting point','punto de fusión'),('boiling point','punto de ebullición'),
           ('filtration','filtración'),('evaporation','evaporación'),('diatomic molecule','molécula diatómica'),('particle diagram','diagrama de partículas')]
S.append(slide('s05','t-words','Targets and words','Targets','Reading §1.2 Vocabulary',f'''    <div class="stack">
      <div class="card" id="s05-ican" data-label="targets"><p class="tag">I can</p><ul class="ican">
''' + '\n'.join(f'        <li id="s05-t{k+1}"{(" data-label=" + js("targets 1.2.3 and 1.2.4")) if k == 2 else ""}><b>{a}</b><span id="s05-ts{k+1}">{b}</span></li>' for k, (a, b) in enumerate(ICAN)) + f'''</ul><p class="icnote">Write each one in your notebook.</p></div>
      <div class="words" id="s05-wa" data-label="kinds of matter">
{chr(10).join(wcs[:4])}
      </div>
      <div class="words" id="s05-wb" data-label="mixtures and properties">
{chr(10).join(wcs[4:8])}
      </div>
      <div class="words" id="s05-wc" data-label="changes and models">
{chr(10).join(wcs[8:])}
      </div>
      <div class="legend lg2 card" id="s05-leg" data-zoom="legend" data-label="color code">''' + ''.join(f'<span><i class="lg lg-{c}"></i><b class="r-{c}">{a}</b> ({b})</span>' for c, a, b in LEG) + f'''<span>{use('ic-atomdot','an oxygen atom: a red disc with its symbol O','lgatom',vb='0 0 40 40')}<b>atom</b> (color and symbol = element)</span></div>
    </div>''',
 'The Unit 1 color code: 1.1\'s four legend entries word for word (observation in the accent color, inference violet, the independent variable orange, the dependent variable blue; the two variable colors come back in later Unit 1 lessons), then 1.2\'s two: mass in its own color, and an atom (its color and symbol name the element). Values never get a role color: a mass stays ink. '
 'Spanish cognates from the reading\'s glossary. "Homogeneous" is said "ho-mo-JEE-nee-us". The ten other terms of the glossary appear on their slides without Spanish; their Spanish, to say aloud: '
 + '; '.join(f'{a} ({b})' for a, b in OTHER10) + '.',
 [dict(show=['s05-ican','s05-t1','s05-t2'],note='Read the first two targets. Students copy 1.2.1 and 1.2.2. They rate themselves on slide 25.'),
  dict(hide=['s05-t1','s05-t2'],show=['s05-t3','s05-t4'],note='Read 1.2.3 and 1.2.4; students copy them.'),
  dict(hide='s05-ican',show='s05-wa',note='Choral reading: the English term, then the Spanish cognate. Kinds of matter: pure substance, element, compound, mixture.'),
  dict(hide='s05-wa',show='s05-wb',note='Mixtures and properties: homogeneous mixture (ho-mo-JEE-nee-us), heterogeneous mixture, physical property, chemical property.'),
  dict(hide='s05-wb',show='s05-wc',note='Changes and models: physical change, chemical change, distillation, model.'),
  dict(hide='s05-wc',show='s05-leg',note='The color code: observation and inference as in Lesson 1.1, the two variable colors, mass in its own color, and the atoms: each color and symbol names one element. The colors are a code, not the atoms\' real colors.')]))
# ---------- 6 elements and compounds (wide; boxes beside the 500 px column)
S.append(slide('s06','t-concept wide','Elements and compounds','Kinds of matter','Reading §1.2.1',f'''    {sim('s06-sim','boxes','A particle box of copper: copper atoms on a grid, all alike; then the readouts kinds of particle 1 and same all through yes; then a box of identical water particles, each one red oxygen atom joined to two white hydrogen atoms; then table salt, purple sodium and green chlorine atoms alternating in one joined pattern.')}
''' + side('s06', '\n'.join([card('s06-c1', 'Matter', ['Matter is anything that has mass and takes up space.', 'It is made of tiny particles called atoms.'], 'matter'),
  card('s06-c2', 'Particle diagrams', ['A particle diagram draws a sample as particles.', 'Each kind of atom gets its own color.'], 'particle diagrams'),
  predict('s06-pr1', 'Every atom in this box is alike. Is it one substance, or more than one?'),
  rulecard('s06-rule1', ['A pure substance is the same in every sample.', 'An element has only one kind of atom, like copper.', 'A chemical change cannot break an element down.']),
  predict('s06-pr2', 'Every particle in this box is alike. What is inside each of these particles?', 'predict 2'),
  rulecard('s06-rule2', ['A compound joins two or more elements in a fixed ratio.', 'Each water particle has one oxygen atom and two hydrogen atoms.']),
  card('s06-c3', 'Table salt', ['Table salt is a compound too.', 'Its sodium and chlorine join in one repeating pattern.'], 'table salt'),
  check('s06', 'Water can be broken down into hydrogen and oxygen by a chemical change. What does that show?', ['Water is an element.', 'Water is a compound.', 'Water is a mixture.'], True,
        A_('B','A chemical change can break down a compound, never an element.'), 'B',
        ['An element cannot be broken down by a chemical change. Water can, so it is a compound.', 'Correct. An element cannot be broken down into simpler substances by a chemical change. A compound can.', 'A mixture is separated by physical changes. Splitting water needs a chemical change.'])])),
 'The reading\'s §1.2.1: "Matter is anything that has mass and takes up space." Every kind of matter is made of atoms. A pure substance has a fixed makeup; an element has one kind of atom; a compound joins two or more elements in a fixed ratio. '
 'The readouts are the reading\'s sample table (copper: 1 kind of particle, the same all through). The box\'s caption: "' + CAPQ['part'] + '" No kind word is printed on the canvas: the kinds are the rule cards\' words. '
 'Teacher talk only: Unit 4 writes water as H2O; Unit 2 shows what is inside an atom. The bank\'s u12-r2 is said, not asked: identical particles, each one large red atom joined to two small white atoms, show a compound. '
 'Listen for "water is an element because it is one thing". Table salt\'s pattern is a crystal, not separate particles (no "ion" in Unit 1). The thread: a pure substance is one stuff, the same in every sample.',
 [dict(show=['s06-c1','s06-side'],stage='s06-sim:copper',focus='s06-sim',note='Matter is anything that has mass and takes up space. It is made of tiny particles called atoms. The box shows copper.'),
  dict(hide='s06-c1',show='s06-c2',note='A particle diagram draws a sample as particles; each kind of atom gets its own color. The key under the box names each color. The colors are a code.'),
  dict(hide='s06-c2',show='s06-pr1',note='Prediction: every atom in this box is alike. Is it one substance, or more than one? Hands up for one, then more than one.'),
  dict(hide='s06-pr1',show='s06-rule1',stage='s06-sim:copperR',note='Students copy the rule card: a pure substance is the same in every sample; an element has only one kind of atom, like copper; a chemical change cannot break an element down. The readouts: one kind of particle, the same all through.'),
  dict(hide='s06-rule1',show='s06-pr2',stage='s06-sim:water',note='Water: every particle in this box is alike. Prediction: what is inside each of these particles? Students point at one particle and count its atoms.'),
  dict(hide='s06-pr2',show='s06-rule2',stage='s06-sim:waterR',note='Students copy the rule card: a compound joins two or more elements in a fixed ratio. Each water particle has one oxygen atom and two hydrogen atoms. The readouts: one kind of particle, the same all through.'),
  dict(hide='s06-rule2',show='s06-c3',stage='s06-sim:salt',note='Table salt is a compound too: its sodium and chlorine join in one repeating pattern, every atom touching its neighbours.'),
  dict(hide='s06-c3',show='s06-check',cls={'s06-side':'wcb'},stage='s06-sim:water',note='Hands up for A, B or C. The check stands alone: the cards step back; the box shows water with no readout.'),
  dict(hide='s06-q',show='s06-ans',cls=CK('s06','B'),note='The stem steps back for the answer. ' + ans_note('B','water is a compound. A chemical change can break down a compound, never an element.',[('A','an element','an element cannot be broken down by a chemical change. Water can, so it is a compound.'),('C','a mixture','a mixture is separated by physical changes. Splitting water needs a chemical change.')]))]))
# ---------- 7 mixtures (wide; salt water and sand; the check on two unnamed kinds of atom)
S.append(slide('s07','t-concept wide','Mixtures','Kinds of matter','Reading §1.2.1',f'''    {sim('s07-sim','boxes','A particle box of salt water: water particles with one sodium and one chlorine particle spread apart; then the readouts kinds of particle 3 and same all through yes; then sand in water, the sand grain in one region and water particles in the rest; then the readouts 2 and no; for the check, a box of two unnamed kinds of atom, not joined, spread evenly.')}
''' + cover('s07-cv', card('s07-c1', 'Mixtures', ['A mixture has two or more substances, mixed but not joined.', 'The amounts can change: one cup of seawater can be saltier than another.'], 'mixtures'), 'mixtures') + '\n' + side('s07', '\n'.join([predict('s07-pr', 'Seawater is water with salt in it. Is every part of it the same?'),
  rulecard('s07-rule1', ['A homogeneous mixture is the same everywhere.', 'Seawater is about 3.5% salt by mass. The salt is spread out evenly.']),
  card('s07-c2', 'Sand in water', 'In sand and water, the sand sits in one place.', 'sand in water'),
  rulecard('s07-rule2', ['A heterogeneous mixture is not the same everywhere.', 'You can often see its parts, like sand in water.']),
  card('s07-c3', 'Parts keep their properties', 'Each part of a mixture keeps its own properties.', 'parts keep their properties'),
  check('s07', 'A model shows two kinds of atom, not joined, spread evenly with no pattern. What is it?', ['A compound', 'An element', 'A homogeneous mixture of two elements'], True,
        A_('C','Two substances, not joined, spread evenly.'), 'C',
        ['The atoms are not joined, so they are not one compound.', 'There are two kinds of atom, so it is not one element.', 'Correct. Two substances, not joined, spread evenly.'])])),
 'The reading\'s §1.2.1: a mixture has two or more substances, mixed but not joined, in amounts that can vary. Homogeneous mixtures are also called solutions (the glossary; Unit 8); air is a homogeneous mixture too. '
 'The readouts are the reading\'s sample table (salt water: 3 kinds of particle, the same all through; sand in water: 2, not the same all through). The box\'s salt is far more than real seawater holds (a limit, slide 18). '
 'The check\'s picture draws two unnamed kinds of atom ("' + CAPQ['two'] + '"). Listen for "seawater looks the same, so it is pure" (misconception 1).',
 [dict(show=['s07-c1','s07-cv'],note='A mixture has two or more substances, mixed but not joined. The amounts can change: one cup of seawater can be saltier than another.'),
  dict(hide='s07-cv',show=['s07-side','s07-pr','s07-sim'],stage='s07-sim:saltwater',focus='s07-sim',note='Salt water as particles: water particles, one sodium and one chlorine particle. Prediction: is every part of it the same? Hands up for yes, then no.'),
  dict(hide='s07-pr',show='s07-rule1',stage='s07-sim:saltwaterR',note='Students copy the rule card: a homogeneous mixture is the same everywhere. Seawater is about 3.5% salt by mass; the salt is spread out evenly. The readouts: 3 kinds of particle, the same all through.'),
  dict(hide='s07-rule1',show='s07-c2',stage='s07-sim:sand',note='Sand in water: the sand sits in one place, and water particles fill the rest of the box.'),
  dict(hide='s07-c2',show='s07-rule2',stage='s07-sim:sandR',note='Students copy the rule card: a heterogeneous mixture is not the same everywhere. You can often see its parts, like sand in water. The readouts: 2 kinds of particle, not the same all through.'),
  dict(hide='s07-rule2',show='s07-c3',note='Each part of a mixture keeps its own properties: the sand is still sand, and the salt is still salt. Slides 15 and 16 use that to separate them.'),
  dict(hide='s07-c3',show='s07-check',stage='s07-sim:mixAB',note='Hands up for A, B or C. The check stands alone: the box shows two unnamed kinds of atom, no key and no readout.'),
  dict(show='s07-ans',cls=CK('s07','C'),note=ans_note('C','a homogeneous mixture of two elements. Two substances, not joined, spread evenly.',[('A','a compound','the atoms are not joined, so they are not one compound.'),('B','an element','there are two kinds of atom, so it is not one element.')]))]))
# ---------- 8 two clear liquids (wide; look; the classify questions one per press, the rule card compacting to its title)
S.append(slide('s08','t-concept wide','Two clear liquids','Kinds of matter','Reading §1.2.1',f'''    {sim('s08-sim','look','Two dishes of clear liquid side by side, the tag seen: clear and the same all through; then the chip a guess: both are pure water; then both dry: dish 1 leaves a white crust of salt and dish 2 leaves nothing.')}
''' + side('s08', '\n'.join([card('s08-c1', 'Two dishes', 'Salt water and pure water look the same.', 'two dishes'),
  predict('s08-pr', 'One of these dishes holds a mixture. How could a test tell which?'),
  rulecard('s08-rule', ['Looks can fool you, but a test can tell them apart.', 'Dry salt water, and salt is left. Dry pure water, and nothing is left.']),
  '      <div class="card steps" id="s08-how" data-label="how to classify"><p class="tag">How to classify a sample</p><ol class="steps">'
  + '<li id="s08-h1" data-label="question 1"><span class="k">1.</span><span>Is every particle the same, or one repeating pattern? If not: mixture.</span></li>'
  + '<li id="s08-h2" data-label="question 2"><span class="k">2.</span><span>Mixture: is every part the same? Yes: homogeneous. No: heterogeneous.</span></li>'
  + '<li id="s08-h3" data-label="question 3"><span class="k">3.</span><span>Pure substance: are different kinds of atom joined? Yes: compound. No: element.</span></li></ol></div>',
  check('s08', 'Clear seawater looks the same all the way through. It is about 96.5% water and 3.5% dissolved salts by mass. How is it classified?', ['A homogeneous mixture', 'A compound', 'A heterogeneous mixture'], True,
        A_('A','Water and salts are mixed so evenly that every part is the same.'), 'A',
        ['Correct. It holds more than one substance. They are mixed so evenly that every part looks and tests the same.', 'The amount of salt in water can vary, and evaporation separates the salt. A compound has a fixed ratio and is not separated by a physical change.', 'A heterogeneous mixture\'s parts differ from place to place. You can often see them, but dissolved salt cannot be seen.'])])),
 'The reading\'s heading "Looks can fool you": salt water and pure water look alike; drying them tells them apart. The tags are 1.1\'s code: what is seen (accent), then a guess (violet). The picture\'s caption: "' + CAPQ['look'] + '" Nothing in a lab is tasted, even salt water. '
 'The classify questions are the reading\'s box, made simpler. ' + MIS[1],
 [dict(show=['s08-c1','s08-sim','s08-side'],stage='s08-sim:clear',focus='s08-sim',note='Two dishes of clear liquid. Salt water and pure water look the same: clear and the same all through.'),
  dict(hide='s08-c1',show='s08-pr',stage='s08-sim:guess',note='A guess: both are pure water. Prediction: one of these dishes holds a mixture. How could a test tell which? Collect two tests. Nobody tastes anything in a lab.'),
  dict(stage='s08-sim:dried',label='both dry',note='Both dishes dry. Dish 1 leaves a white crust of salt; dish 2 leaves nothing.'),
  dict(hide='s08-pr',show='s08-rule',note='Students copy the rule card: looks can fool you, but a test can tell them apart. Dry salt water, and salt is left; dry pure water, and nothing is left.'),
  dict(show=['s08-h1','s08-how'],hide='s08-sim',cls={'s08-side':'full'},note='The picture steps aside and the column spans the slide. How to classify a sample, question 1: is every particle the same, or one repeating pattern? If not, it is a mixture.'),
  dict(show='s08-h2',note='Question 2: a mixture. Is every part the same? Yes: homogeneous. No: heterogeneous.'),
  dict(show='s08-h3',note='Question 3: a pure substance. Are two or more kinds of atom joined? Yes: compound. No: element.'),
  dict(hide=['s08-rule','s08-how'],show=['s08-check','s08-sim'],cls={'s08-side':'wck'},stage='s08-sim:clear',note='Hands up for A, B or C. The check stands alone: the cards step back; the picture is back to the two clear dishes with their tag and no guess.'),
  dict(hide='s08-q',show='s08-ans',cls=CK('s08','A'),note='The stem steps back for the answer. ' + ans_note('A','a homogeneous mixture. Water and salts are mixed so evenly that every part is the same.',[('B','a compound','the amount of salt in water can vary, and evaporation separates the salt. A compound has a fixed ratio and is not separated by a physical change.'),('C','a heterogeneous mixture','its parts differ from place to place, but dissolved salt cannot be seen.')]) + ' ' + MIS[1])]))
# ---------- 9 physical and chemical properties (the sort board left, 58/42; the column right; the sort after the check)
# the reading's sorter SORTS.prop with each card's why line (lesson sheet); 1.1's bins (slide 6), with --ink borders and no role color
SORT = [('Water boils at 100 °C at sea level.','P','Boiling point is measured without making a new substance.'),('Iron rusts in moist air.','C','It describes how iron forms a new substance.'),
        ('Copper is reddish and shiny.','P','Color and shine are observed without changing the copper.'),('Salt dissolves in water.','P','Dissolving makes no new substance; the salt can be recovered.'),
        ('Wood burns in air.','C','It describes how wood forms new substances, ash and gases.'),('A magnet attracts iron filings.','P','Being magnetic is observed without making a new substance.')]
pend9 = ''.join(f'<p class="ent" id="s09-n{k+1}" data-label="the next property">{t}</p>' for k, (t, b, w) in enumerate(SORT))
def ents9(b): return ''.join(f'<p class="ent" id="s09-e{k+1}" data-label="sort the next property">{t}</p>' for k, (t, bb, w) in enumerate(SORT) if bb == b)
S.append(slide('s09','t-concept wide','Physical and chemical properties','Properties','Reading §1.2.2',f'''    <div class="card bins" id="s09-bins" data-label="sort the properties" data-zoom="none"><p class="tag">Sort the properties</p><div class="pend" data-zoom="entry" data-label="the property to sort">{pend9}</div><div class="bcols"><div class="bin" data-zoom="bin" data-label="the Physical bin"><p class="binh">Physical</p><div class="acc nolone bents">{ents9("P")}</div></div><div class="bin" data-zoom="bin" data-label="the Chemical bin"><p class="binh">Chemical</p><div class="acc nolone bents">{ents9("C")}</div></div></div></div>
    <div class="col acc s09c" id="s09-side">
''' + '\n'.join([predict('s09-pr', 'Water boils at 100 °C at sea level. Does measuring that make a new substance?'),
  rulecard('s09-rule1', ['A physical property can be seen or measured without making a new substance.', 'Color, shine and hardness are examples. So are magnetism, melting point and boiling point.']),
  rulecard('s09-rule2', ['A chemical property tells how a substance reacts to make new substances.', 'You only see it when the change happens.']),
  check('s09', 'Which is a chemical property of iron?', ['It melts at about 1538 °C.', 'It is gray and shiny.', 'It combines with oxygen in the presence of water to form rust.'], True,
        A_('C','It describes how iron reacts to form a new substance.'), 'C',
        ['A melting point can be measured without making a new substance. So it is a physical property.', 'Color and shine are observed without changing the substance, so they are physical properties.', 'Correct. It describes how iron reacts to form a new substance.']),
  card('s09-c1', 'The question to ask', 'Ask: does observing it make a new substance?', 'the question to ask')]) + '''
    </div>''',
 'The reading\'s §1.2.2: a physical property can be seen or measured without making a new substance; a chemical property tells how a substance reacts to make new substances, and you only see it when the change happens. '
 'The sort is the reading\'s sorter (SORTS.prop); ask "Physical or chemical?" before each press. Each card\'s why: ' + ' '.join(f'"{t}" {"physical" if b == "P" else "chemical"}: {w}' for t, b, w in SORT) + ' '
 'Listen for "dissolving is chemical" (the salt can be recovered: slide 16). The bins have no role color.',
 [dict(show='s09-bins',cls={'s09-bins':'full'},note='The board: two bins, physical and chemical, empty for now. The sort comes after the check.'),
  dict(show='s09-pr',cls={'s09-bins':''},note='Prediction: water boils at 100 °C at sea level. Does measuring that make a new substance? Hands up for yes, then no.'),
  dict(hide='s09-pr',show='s09-rule1',note='Students copy the rule card: a physical property can be seen or measured without making a new substance. Color, shine and hardness are examples; so are magnetism, melting point and boiling point. The prediction\'s answer: no new substance.'),
  dict(hide='s09-rule1',show='s09-rule2',note='Students copy the second rule card: a chemical property tells how a substance reacts to make new substances. You only see it when the change happens.'),
  dict(hide='s09-rule2',show='s09-check',note='Hands up for A, B or C. The check stands alone: the rule cards step back; the board\'s bins are still empty.'),
  dict(hide='s09-q',show='s09-ans',cls=CK('s09','C'),note='The stem steps back for the answer (the 35-word budget). ' + ans_note('C','it combines with oxygen in the presence of water to form rust. It describes how iron reacts to form a new substance.',[('A','it melts at about 1538 °C','a melting point can be measured without making a new substance, so it is a physical property.'),('B','it is gray and shiny','color and shine are observed without changing the substance, so they are physical properties.')])),
  dict(hide='s09-check',show='s09-n1',cls={'s09-bins':'full'},note=f'The sort. Read the card aloud, then ask: physical or chemical? Hands up, then press. "{SORT[0][0]}"'),
  ] + [dict(hide=f's09-n{k+1}',show=[f's09-e{k+1}']+([f's09-n{k+2}'] if k < 5 else []),note=f'"{SORT[k][0]}" {"Physical" if SORT[k][1] == "P" else "Chemical"}: {SORT[k][2]}' + (f' Ask about the next card before the press: "{SORT[k+1][0]}"' if k < 5 else '')) for k in range(6)]
  + [dict(show='s09-c1',cls={'s09-bins':''},note='Ask: does observing it make a new substance? That one question sorts every property. The reading\'s done line: "Every property is sorted: a chemical property is about forming new substances."')]))
# ---------- 10 dish A, day by day (wide; the bench days, then dish A's particles)
S.append(slide('s10','t-concept wide','Dish A, day by day','Changes','Reading §1.2.2',f'''    {sim('s10-sim','dishes','The two dishes on day 1 with the readouts mass in dish A 50.0 g and seen in dish B gray and shiny; day 4: dish A half dry with a white ring, 26.0 g, orange-brown spots on the nail; day 8: dish A dry with a white crust, 1.8 g; then dish A as particles: water particles with two sodium and two chlorine particles; on day 4 a water particle rises out of the box, tagged water leaves as a gas; on day 8 no water is left and the salt packs into a crystal.')}
''' + side('s10', '\n'.join([card('s10-c1', 'Dish A', 'Dish A holds 50.0 g of seawater.', 'dish A'),
  predict('s10-pr1', 'As dish A dries, what happens to its mass?'),
  card('s10-c2', 'Day 4', 'Day 4: about half the water is gone. White crust starts at the edge.', 'day 4'),
  card('s10-c3', 'Day 8', 'Day 8: dish A is dry, and 1.8 g of white salt is left.', 'day 8'),
  card('s10-c4', 'Seawater', 'Seawater is about 3.5% salt, so 50.0 g leaves about 1.8 g.', 'seawater'),
  predict('s10-pr2', 'Is the salt new, or was it there all along?', 'predict 2'),
  '      <div class="card rule reg" id="s10-rule" data-label="rule"><p class="tag">Rule</p><p class="big">In a physical change, the form or state changes, but no new substance forms.</p><p class="big">When seawater dries, the water leaves as a gas (evaporation).</p>' + thread('s10-th') + '</div>',
  card('s10-c5', 'Dish A, day 8', ['The salt was in the water all along.', 'It stays behind in the dish as crystals.'], 'the salt'),
  check('s10', 'Seawater dries in a dish and leaves white salt. What kind of change is it?', ['Chemical: a new white solid appeared.', 'Physical: the water left, and the salt was already there.', 'Chemical: the water disappeared.'], True,
        A_('B','No new substance formed. Only the water left, as a gas.'), 'B',
        ['The solid is not new: it is the dissolved salt. Evaporation changes only the state of the water, so it is a physical change.', 'Correct. No new substance formed. The salt was in the water all along. Only the water left, as a gas.', 'The water did not stop existing. It turned into water vapor, the same substance as a gas.'])])),
 'The reading\'s §1.2.2 and its dishes: dish A held 50.0 g of seawater; on day 4, 26.0 g; on day 8, 1.8 g of white salt (3.5% of 50.0 g is 1.75 g, recorded as 1.8 g). The data are fictional ("' + CAPQ['dish'] + '"). '
 'The particle pictures: the same 2 sodium and 2 chlorine particles on every day; the water leaves as a gas; on day 8 the salt packs into a crystal ("' + CAPQ['part'] + '"). '
 'The check is u12-r6, its stem and options cut. Listen for "the water disappeared" (it became water vapor). ' + MIS[2],
 [dict(show=['s10-c1','s10-side'],stage='s10-sim:day1',focus='s10-sim',note='Day 1. Dish A holds 50.0 g of seawater. Read the readouts aloud: mass in dish A, 50.0 grams; seen in dish B, gray and shiny.'),
  dict(hide='s10-c1',show='s10-pr1',note='Prediction: as dish A dries, what happens to its mass? Hands up for more, less or the same.'),
  dict(hide='s10-pr1',show='s10-c2',stage='s10-sim:day4',note='Day 4: about half the water is gone, 26.0 grams. White crust starts at the edge.'),
  dict(hide='s10-c2',show='s10-c3',stage='s10-sim:day8',note='Day 8: dish A is dry, and 1.8 grams of white salt is left. Compare with the predictions.'),
  dict(hide='s10-c3',show='s10-c4',note='Seawater is about 3.5% salt, so 50.0 grams leaves about 1.8 grams (1.75, rounded).'),
  dict(hide='s10-c4',show='s10-pr2',stage='s10-sim:pA1',note='Dish A as particles on day 1: water particles with two sodium and two chlorine particles. Prediction: is the salt new, or was it there all along?'),
  dict(hide='s10-pr2',show='s10-rule',note='Students copy the rule card: in a physical change, the form or state changes, but no new substance forms. When seawater dries, the water leaves as a gas (evaporation). The thread: same stuff, or new stuff?'),
  dict(stage='s10-sim:pA4',label='day 4',note='Day 4: one water particle leaves the box as a gas. The salt particles stay.'),
  dict(hide='s10-rule',show='s10-c5',stage='s10-sim:pA8',note='Day 8: no water is left. The salt was in the water all along; it stays behind in the dish as crystals. The same salt particles are there on every day.'),
  dict(hide='s10-c5',show='s10-check',cls={'s10-side':'wck'},stage='s10-sim:day8',note='Hands up for A, B or C. The check stands alone: the cards step back; the picture is back to the dishes on day 8.'),
  dict(hide='s10-q',show='s10-ans',cls=CK('s10','B'),note='The stem steps back for the answer. ' + ans_note('B','physical: the water left, and the salt was already there. No new substance formed; only the water left, as a gas.',[('A','chemical: a new white solid appeared','the solid is not new: it is the dissolved salt. Evaporation changes only the state of the water, so it is a physical change.'),('C','chemical: the water disappeared','the water did not stop existing. It turned into water vapor, the same substance as a gas.')]))]))
# ---------- 11 dish B, day by day (wide; the bench days, then the nail's surface as particles)
S.append(slide('s11','t-concept wide','Dish B, day by day','Changes','Reading §1.2.2',f'''    {sim('s11-sim','dishes','The two dishes on day 1, the nail in dish B gray and shiny under its water; day 4: orange-brown spots form on the nail; day 8: a flaky orange-brown coat covers it and flakes lie on the dish floor; then the nail\'s surface as particles: two gray iron atoms, two pairs of joined red oxygen atoms beside them and one water particle at the top right, which stays in its place; on day 4 one iron atom joins both atoms of one pair; on day 8 the iron atoms and all four oxygen atoms are joined as rust.')}
''' + side('s11', '\n'.join([card('s11-c1', 'Iron', 'Iron is gray, shiny and strong.', 'iron'),
  predict('s11-pr1', 'The nail turns orange-brown. Is the rust still iron?'),
  card('s11-c2', 'Day 4', 'Day 4: orange-brown spots form on the nail.', 'day 4'),
  card('s11-c3', 'Day 8', ['Day 8: a flaky orange-brown coat covers the nail.', 'Flakes of it lie on the dish floor.'], 'day 8'),
  card('s11-c4', 'Rust', ['Rust is a new substance, not iron.', 'Rust is orange-brown and flaky, but iron is gray and strong.'], 'rust'),
  card('s11-c5', 'Oxygen', ['Some air dissolves in the water.', 'Its oxygen comes as pairs of joined atoms.'], 'oxygen'),
  predict('s11-pr2', 'As the nail rusts, what happens to its iron atoms?', 'predict 2'),
  '      <div class="card rule reg" id="s11-rule" data-label="rule"><p class="tag">Rule</p><p class="big">In a chemical change, new substances form with different properties.</p><p class="big">Unit 6 calls this a chemical reaction.</p>' + thread('s11-th') + '</div>',
  card('s11-c6', 'Dish B, day 8', 'Iron atoms join with oxygen atoms, and together they make rust.', 'the rust'),
  check('s11', 'A nail in seawater gets a flaky, orange-brown coat. Which is the best evidence of a chemical change?', ['A new solid with different properties formed.', 'The nail is wet.', 'The nail keeps its length.'], True,
        A_('A','Rust is orange-brown and flaky. Iron is gray and hard.'), 'A',
        ['Correct. A new substance with new properties is the evidence. Unit 6 calls this a chemical reaction.', 'Being wet is not a change in the nail\'s substance. The evidence is the new solid with different properties.', 'A change in size or shape would be physical. The evidence for a chemical change is a new substance.'])])),
 'The reading\'s §1.2.2 and its dish B: the nail is gray and shiny on day 1, has orange-brown spots on day 4 and a flaky orange-brown coat on day 8. Dish B is topped up so the nail stays under water. '
 'The particle pictures: 2 iron atoms on every day and one water particle that stays in its place (the nail is under seawater); the oxygen comes as pairs of joined atoms (a pair is a diatomic molecule: teacher talk, the glossary); a pair stays whole or goes wholly into the rust, so no atom appears from nowhere and none is lost ("' + CAPQ['part'] + '"). No equation (Unit 6). Rusting is iron\'s chemical property from slide 9. '
 'The check is u12-r7, its stem and option C cut.',
 [dict(show=['s11-c1','s11-side'],stage='s11-sim:day1',focus='s11-sim',note='Day 1 again, now dish B. Iron is gray, shiny and strong.'),
  dict(hide='s11-c1',show='s11-pr1',note='Prediction: the nail turns orange-brown. Is the rust still iron? Hands up for yes, then no.'),
  dict(hide='s11-pr1',show='s11-c2',stage='s11-sim:day4',note='Day 4: orange-brown spots form on the nail.'),
  dict(hide='s11-c2',show='s11-c3',stage='s11-sim:day8',note='Day 8: a flaky orange-brown coat covers the nail, and flakes of it lie on the dish floor.'),
  dict(hide='s11-c3',show='s11-c4',note='Rust is a new substance, not iron: it is orange-brown and flaky, but iron is gray and strong.'),
  dict(hide='s11-c4',show='s11-c5',stage='s11-sim:pB1',note='The nail\'s surface as particles: two iron atoms under the seawater, a water particle, and oxygen from the air dissolved in the water. Its oxygen comes as pairs of joined atoms.'),
  dict(hide='s11-c5',show='s11-pr2',note='Prediction: as the nail rusts, what happens to its iron atoms? Students tell a partner.'),
  dict(hide='s11-pr2',show='s11-rule',note='Students copy the rule card: in a chemical change, new substances form with different properties. Unit 6 calls this a chemical reaction. The thread: same stuff, or new stuff?'),
  dict(stage='s11-sim:pB4',label='day 4',note='Day 4: one iron atom joins both atoms of one oxygen pair. That is new stuff.'),
  dict(hide='s11-rule',show='s11-c6',stage='s11-sim:pB8',note='Day 8: iron atoms join with oxygen atoms, and together they make rust. The same iron atoms are there; none is made or lost.'),
  dict(hide='s11-c6',show='s11-check',cls={'s11-side':'wck'},stage='s11-sim:day8',note='Hands up for A, B or C. The check stands alone: the cards step back; the picture is back to the dishes on day 8.'),
  dict(hide='s11-q',show='s11-ans',cls=CK('s11','A'),note='The stem steps back for the answer. ' + ans_note('A','a new solid with different properties formed. Rust is orange-brown and flaky; iron is gray and hard.',[('B','the nail is wet','being wet is not a change in the nail\'s substance.'),('C','the nail keeps its length','a change in size or shape would be physical. The evidence for a chemical change is a new substance.')]))]))
# ---------- 12 clues of a change (the clue table left, 58/42; one row per press; the check with the table's heading only)
CLUES = [('Bubbles of gas','Baking soda in vinegar','Water boiling'),('Color change','Iron rusting','A drop of food coloring in water'),
         ('Heat or light','Wood burning','A light bulb glowing'),('A solid appears','Rust forming on a nail','Salt left as seawater dries')]
S.append(slide('s12','t-concept wide','Clues of a change','Changes','Reading §1.2.2',f'''    <div class="card cluec" id="s12-clues" data-label="clues" data-zoom="none"><p class="tag">Clues</p>
      <table class="tbl clue" id="s12-tbl"><thead><tr><th>Clue</th><th>Can come from a chemical change</th><th>Can also come from a physical change</th></tr></thead><tbody id="s12-tbody">
''' + '\n'.join(f'        <tr id="s12-r{k+1}" data-label="{a}">' + ''.join(f'<td>{c}</td>' for c in (a, b, c)) + '</tr>' for k, (a, b, c) in enumerate(CLUES)) + '''
      </tbody></table></div>
    <div class="col acc s12c" id="s12-side">
''' + '\n'.join([predict('s12-pr', 'A student sees bubbles in heated water. Is that a chemical change?'),
  card('s12-c1', 'Boiling', 'Boiling makes bubbles of water vapor, and that vapor is still water.', 'boiling'),
  rulecard('s12-rule', ['One clue alone does not prove a chemical change.', 'The real sign is a new substance with new properties.', 'Many clues together make a stronger case.']),
  check('s12', 'Burning wood gives heat, light and ash. Which reason shows a chemical change?', ['Heat or light alone proves it.', 'The wood gets smaller.', 'Several clues agree, and new substances form.'], True,
        A_('C','Heat, light and new ash together make a strong case.'), 'C',
        ['Heat and light are only clues. A light bulb glows, and no new substance forms.', 'A change in size alone can be physical. The proof is the new substances, like ash.', 'Correct. Heat, light and new ash together make a strong case.'])]) + '''
    </div>''',
 'The reading\'s clue table, one row per press. Each clue can come from either kind of change; the real sign is a new substance with new properties. The standard\'s line "a product that cannot be turned back by a physical change" is teacher talk. The check is this slide\'s own item (plan revision 3), on its own rule: one clue alone proves nothing; several clues and a new substance do. ' + MIS[3],
 [dict(show=['s12-pr','s12-clues'],note='Prediction: a student sees bubbles in heated water. Is that a chemical change? Hands up for yes, then no.'),
  dict(show='s12-r1',note='Bubbles of gas: baking soda in vinegar makes a new gas, but boiling water makes bubbles too.'),
  dict(show='s12-r2',note='A color change: iron rusting, but also a drop of food coloring spreading in water.'),
  dict(show='s12-r3',note='Heat or light: wood burning, but also a light bulb glowing.'),
  dict(show='s12-r4',note='A solid appears: rust forming on a nail, but also salt left as seawater dries (slide 10).'),
  dict(hide='s12-pr',show='s12-c1',note='The prediction\'s answer: boiling makes bubbles of water vapor, and that vapor is still water. No new substance: a physical change.'),
  dict(hide='s12-c1',show='s12-rule',note='Students copy the rule card: one clue alone does not prove a chemical change. The real sign is a new substance with new properties. Many clues together make a stronger case.'),
  dict(hide=['s12-rule','s12-tbody'],show='s12-check',cls={'s12-side':'wck'},note='Hands up for A, B or C. The check stands alone: the rule card and the table\'s rows step back; the heading stays.'),
  dict(hide='s12-q',show=['s12-ans','s12-tbody'],cls=dict(CK('s12','C'),**{'s12-side':''}),note='The stem steps back for the answer (the 35-word budget). ' + ans_note('C','several clues agree, and new substances form. Heat, light and new ash together make a strong case.',[('A','heat or light alone proves it','heat and light are only clues. A light bulb glows, and no new substance forms.'),('B','the wood gets smaller','a change in size alone can be physical. The proof is the new substances, like ash.')]) + ' The table\'s rows come back. Teacher talk, if a student says warming proves it: warming happens in physical changes too; steam that condenses on a cold window warms the glass, and the water is still water.')]))
# ---------- 13 one picture: matter and its changes (t-summary tfill: the tree and the two change cards, one part per press; the band)
S.append(slide('s13','t-summary tfill','One picture: matter and its changes','Summary','Reading Review',f'''    <div class="card tree" id="s13-pic" data-label="matter and its changes" data-zoom="none">
      <div class="tgrid">
        <div class="tn t0" id="s13-n0" data-label="matter" data-zoom="step"><b class="k">Matter</b></div>
        <div class="tn t1" id="s13-n1" data-label="pure substance" data-zoom="step"><b class="k">Pure substance</b></div>
        <div class="tn t2" id="s13-n2" data-label="mixture" data-zoom="step"><b class="k">Mixture</b></div>
        <div class="tn t3" id="s13-n3" data-label="element" data-zoom="step"><b class="k">Element</b><span class="lbl"><span class="tdef">one kind of atom. </span>Copper, iron.</span></div>
        <div class="tn t4" id="s13-n4" data-label="compound" data-zoom="step"><b class="k">Compound</b><span class="lbl"><span class="tdef">kinds of atom joined. </span>Water, table salt.</span></div>
        <div class="tn t5" id="s13-n5" data-label="homogeneous" data-zoom="step"><b class="k">Homogeneous</b><span class="lbl"><span class="tdef">the same everywhere. </span>Seawater, air.</span></div>
        <div class="tn t6" id="s13-n6" data-label="heterogeneous" data-zoom="step"><b class="k">Heterogeneous</b><span class="lbl"><span class="tdef">parts differ. </span>Sand in water.</span></div>
        <div class="tchg" id="s13-chg" data-label="the two changes" data-zoom="step"><div class="tc"><b class="k">Physical change</b><span class="lbl">no new substance. Dish A dries.</span></div><div class="tc"><b class="k">Chemical change</b><span class="lbl">a new substance. The nail rusts.</span></div></div>
      </div>
    </div>
    <div class="s13b">
      <p class="line" id="s13-thread" data-label="the thread">{THREAD}</p>
      <div class="qrow" id="s13-w" data-label="write 90 s"><div><ol class="frames"><li>Dish A dries. It is a {GAP} change, because {GAP}.</li><li>The nail rusts. It is a {GAP} change, because {GAP}.</li></ol>{bank(["physical","chemical","new substance","the same salt","evaporation"])}</div><div class="timer"></div></div>
    </div>''',
 'One picture closes period 1: the reading\'s tables "Kind of matter" and "Matter and its changes". The tree: matter is a pure substance (an element: one kind of atom, like copper or iron; a compound: kinds of atom joined, like water or table salt) or a mixture (homogeneous: the same everywhere, like seawater or air; heterogeneous: parts differ, like sand in water). '
 'The two changes: a physical change makes no new substance (dish A dries); a chemical change makes a new substance (the nail rusts). On the write frame the definitions step back and the two change cards are hidden, since they would answer the frames. Period 1 ends here: collect two answers.',
 [dict(show=['s13-n0','s13-pic'],note='One picture of today. Matter: anything that has mass and takes up space.'),
  dict(show='s13-n1',note='Matter is a pure substance or a mixture. A pure substance is the same in every sample.'),
  dict(show='s13-n3',note='A pure substance can be an element: one kind of atom, like copper or iron.'),
  dict(show='s13-n4',note='Or a compound: kinds of atom joined, like water or table salt.'),
  dict(show='s13-n2',note='A mixture: substances mixed but not joined.'),
  dict(show='s13-n5',note='A mixture can be homogeneous: the same everywhere, like seawater or air.'),
  dict(show='s13-n6',note='Or heterogeneous: its parts differ, like sand in water.'),
  dict(show='s13-chg',note='The two changes: a physical change makes no new substance (dish A dries); a chemical change makes a new substance (the nail rusts).'),
  dict(show='s13-thread',note='The thread of today, said together: same stuff, or new stuff?'),
  dict(hide=['s13-thread','s13-chg'],show='s13-w',cls={'s13-pic':'wr'},timer=90,note='The write step: the definitions step back and the two change cards hide, since they would answer the frames. Ninety seconds of writing with the frames and the word bank. Collect two answers. End of period 1.')]))
# ---------- 14 warm-up (period 2 starts)
WU = [('Ice melts into liquid water. What kind of change is it?', 'Physical. It is still water, only in a new state.'),
      ('Which is a heterogeneous mixture: salt water, sand in water or copper?', 'Sand in water. Its parts differ from place to place.'),
      ('A diagram shows one kind of atom, all alike, packed together. What does it show?', 'An element. Every particle is the same.')]
S.append(slide('s14','t-turn two','Warm-up','Warm-up','Reading §1.2.1 and §1.2.2',f'''    <div class="qrow" id="s14-q" data-label="answer in your notebook, 90 s">
      <div class="card"><p>Answer in your notebook.</p><ol class="frames"><li>Melting ice is a {GAP} change. It is still {GAP}.</li><li>Sand in water is a {GAP} mixture.</li><li>One kind of atom, all alike, is called {GAP}.</li></ol>{bank(["physical","water","heterogeneous","an element","a compound"])}</div>
      <div class="timer"></div>
    </div>
    <table class="tbl fill wu" id="s14-tbl">
      <thead><tr><th>Question</th><th>Answer</th></tr></thead>
      <tbody>
''' + '\n'.join(f'        <tr><td>{a}</td><td class="slot"><span id="s14-a{k+1}" data-label="answer {k+1}">{b}</span></td></tr>' for k, (a, b) in enumerate(WU)) + '''
      </tbody>
    </table>''',
 'Period 2 starts here. The three questions retrieve period 1: a physical change (u12-s3), a heterogeneous mixture (u12-r4) and an element (u12-r1). The frames and the bank support the written answers.',
 [dict(note='Students read the three questions while you take attendance.'),
  dict(show='s14-q',timer=90,note='Ninety seconds. Students answer in the notebook with the three frames; the word bank stays up.'),
  dict(show='s14-a1',note='Physical: it is still water, only in a new state (u12-s3). No new substance forms.'),
  dict(show='s14-a2',note='Sand in water: its parts differ from place to place, and the grains settle (u12-r4). Salt water is homogeneous; copper is an element.'),
  dict(show='s14-a3',note='An element: every particle is the same, one kind of atom (u12-r1).')]))
# ---------- 15 magnet and filtration (wide; separate mix, magnet, pour, filter)
S.append(slide('s15','t-concept wide','Magnet and filtration','Separating','Reading §1.2.3',f'''    {sim('s15-sim','separate','A beaker on a bench holding salt water over a layer of iron filings and a layer of sand; then a magnet dips into the beaker and lifts out the filings on its poles, tagged magnet: iron is magnetic; then the salt water and sand beside a funnel lined with filter paper in a conical flask; then the beaker pours, the sand stays on the paper and the salt water drips into the flask, tagged on the paper: sand and through the paper: salt water.')}
''' + side('s15', '\n'.join([card('s15-c1', 'Separating', ['The parts of a mixture keep their own properties.', 'So you can use a difference to separate them.'], 'separating'),
  predict('s15-pr1', 'A magnet dips into the beaker. Which part will it pull out?'),
  rulecard('s15-rule1', ['A magnet pulls out iron, because iron is magnetic.', 'Sand, salt and water are not magnetic.']),
  predict('s15-pr2', 'Will the filter paper catch the salt too?', 'predict 2'),
  rulecard('s15-rule2', ['Filtration separates by size: sand stays on the filter paper.', 'Water and dissolved salt pass through it.'], 'Rule', ''),
  '      <div class="card" id="s15-c2" data-label="dissolved salt"><p class="tag">Dissolved salt</p><p>Dissolved salt particles are far smaller than the holes in the paper.</p>' + thread('s15-th') + '</div>',
  check('s15', 'Which physical property does filtration use?', ['Particle size', 'Boiling point', 'Color'], True,
        A_('A','Large grains stay on the paper. The liquid and what is dissolved pass through.'), 'A',
        ['Correct. Large solid grains stay on the paper; the liquid and anything dissolved pass through.', 'Distillation uses boiling point. Filtration uses size.', 'Color does not separate anything here. Filtration sorts by size.'])])),
 'The reading\'s §1.2.3 and its separator (the yard mixture: iron filings, sand, salt and water): the magnet first, then filtration. The separator\'s lines: "The magnet pulls out the iron filings. Iron is magnetic; sand, salt and water are not." and, once the sand is gone, "Everything passes through the paper." The pictures are drawings ("' + CAPQ['lab'] + '"). '
 'u12-r9 as teacher talk: "You need to remove sand from salty water. Which method works, and why?" (filtration: the grains are too large to pass through the paper; the salt water passes through). In a school lab the magnet is often wrapped in plastic so the filings wipe off.',
 [dict(show=['s15-c1','s15-side'],stage='s15-sim:mix',focus='s15-sim',note='A beaker of iron filings, sand, salt and water. The parts of a mixture keep their own properties, so you can use a difference to separate them.'),
  dict(hide='s15-c1',show='s15-pr1',note='Prediction: a magnet dips into the beaker. Which part will it pull out? Hands up for the iron, the sand, the salt or the water.'),
  dict(stage='s15-sim:magnet',label='the magnet',note='The magnet dips in and lifts out the iron filings on its poles.'),
  dict(hide='s15-pr1',show='s15-rule1',note='Students copy the rule card: a magnet pulls out iron, because iron is magnetic. Sand, salt and water are not magnetic.'),
  dict(hide='s15-rule1',show='s15-pr2',stage='s15-sim:pour',note='Sand and salt water are left, beside a funnel lined with filter paper. Prediction: will the filter paper catch the salt too? Hands up for yes, then no.'),
  dict(stage='s15-sim:filter',label='the pour',note='The beaker pours. The sand stays on the paper; the salt water drips through into the flask.'),
  dict(hide='s15-pr2',show='s15-rule2',note='Students copy the rule card: filtration separates by size. Sand stays on the filter paper; water and dissolved salt pass through it.'),
  dict(hide='s15-rule2',show='s15-c2',note='Dissolved salt particles are far smaller than the holes in the paper, so the salt goes through with the water. The thread: same stuff, or new stuff? Each part is still the same stuff.'),
  dict(hide='s15-c2',show='s15-check',cls={'s15-side':'wck'},note='Hands up for A, B or C. The check stands alone: the cards step back; the picture keeps the filter and its tags.'),
  dict(show='s15-ans',cls=CK('s15','A'),note=ans_note('A','particle size. Large grains stay on the paper; the liquid and anything dissolved pass through.',[('B','boiling point','distillation uses boiling point. Filtration uses size.'),('C','color','color does not separate anything here. Filtration sorts by size.')]))]))
# ---------- 16 evaporation and distillation (wide; separate evap, evapDone, distill, distilled)
S.append(slide('s16','t-concept wide','Evaporation and distillation','Separating','Reading §1.2.3',f'''    {sim('s16-sim','separate','An evaporating dish of salt water on gauze over a tripod and a burner; then the water leaves as vapor and white salt is left in the dish, tagged stays: salt and lost to the air: water; then a distillation setup: salt water in a flask over a burner, a tube through a condenser with cold water in at the low end and out at the high end, down into a second flask; then water drips into the second flask and the salt stays in the first, tagged stays: salt and collected: water.')}
''' + side('s16', '\n'.join([card('s16-c1', 'Boiling points', ['Water turns into a gas far more easily than salt.', 'Water boils at 100 °C, but salt does not boil until about 1465 °C.'], 'boiling points'),
  predict('s16-pr1', 'We heat the dish over a burner. What stays, and what is lost?'),
  rulecard('s16-rule1', ['Evaporation: heat salt water in a dish until the water leaves.', 'The salt stays, but the water is lost to the air.']),
  predict('s16-pr2', 'How could we keep the water too?', 'predict 2'),
  card('s16-c2', 'Distillation', 'Distillation keeps both the salt and the water.', 'distillation'),
  rulecard('s16-rule2', ['The water boils in the first flask.', 'A tube called a condenser cools the vapor back to liquid.', 'It drips into a second flask, and the salt stays behind.']),
  check('s16', 'Which method gives back both the salt and the water from salt water?', ['Filtration', 'Distillation: the water boils off and is cooled back to liquid.', 'Evaporation in an open dish'], True,
        A_('B','Only the water boils off. The condenser turns it back to liquid.'), 'B',
        ['Dissolved salt passes through a filter. Filtration cannot separate a homogeneous mixture.', 'Correct. Water boils at 100 °C, but salt does not boil until about 1465 °C. So only the water leaves the flask as a gas.', 'This keeps the salt, but the water escapes into the air. Distillation collects the water as well.'])])),
 'The reading\'s §1.2.3: evaporation keeps the salt and loses the water; distillation keeps both. Water boils at 100 °C; salt does not boil until about 1465 °C. Distillation is a diagram, not a class activity (the blueprint; "' + CAPQ['dist'] + '"). '
 'The cold water enters the condenser at its low end so the condenser stays full; the burner, tripod and gauze are the reading\'s. The check is u12-r10, its right option cut. The slide says "the first flask" (plan section 6).',
 [dict(show=['s16-c1','s16-side'],stage='s16-sim:evap',focus='s16-sim',note='Salt water in an evaporating dish on gauze over a burner. Water turns into a gas far more easily than salt: water boils at 100 °C, but salt does not boil until about 1465 °C.'),
  dict(hide='s16-c1',show='s16-pr1',note='Prediction: we heat the dish over a burner. What stays, and what is lost? Students tell a partner.'),
  dict(stage='s16-sim:evapDone',label='the water leaves',note='The water leaves as vapor; white salt is left in the dish.'),
  dict(hide='s16-pr1',show='s16-rule1',note='Students copy the rule card: evaporation, heat salt water in a dish until the water leaves. The salt stays, but the water is lost to the air.'),
  dict(hide='s16-rule1',show='s16-pr2',note='Prediction: how could we keep the water too? Collect two ideas.'),
  dict(hide='s16-pr2',show='s16-c2',stage='s16-sim:distill',note='Distillation keeps both the salt and the water. Point to the first flask, the condenser and the second flask.'),
  dict(hide='s16-c2',show='s16-rule2',note='Students copy the rule card: the water boils in the first flask. A tube called a condenser cools the vapor back to liquid. It drips into a second flask, and the salt stays behind. Cold water enters the condenser at the low end.'),
  dict(stage='s16-sim:distilled',label='the water drips',note='The water boils, condenses and drips into the second flask; the salt stays in the first flask.'),
  dict(hide='s16-rule2',show='s16-check',cls={'s16-side':'wck'},stage='s16-sim:evap',note='Hands up for A, B or C. The check stands alone: the rule card steps back, and the picture is back to the dish before heating, with no distillation.'),
  dict(hide='s16-q',show='s16-ans',cls=CK('s16','B'),note='The stem steps back for the answer. ' + ans_note('B','distillation. Only the water boils off, at 100 °C, and the condenser turns it back to liquid; salt does not boil until about 1465 °C.',[('A','filtration','dissolved salt passes through a filter. Filtration cannot separate a homogeneous mixture.'),('C','evaporation in an open dish','this keeps the salt, but the water escapes into the air.')]))]))
# ---------- 17 what a model shows (the two dish boxes over the whole width above a one-line band; the cards and the check on a cover)
S.append(slide('s17','t-concept wide','What a model shows','Models','Reading §1.2.4',f'''{cover('s17-cv', card('s17-c1', 'A model', ['The particle pictures are a model.', 'A model is a simple picture that explains what we see.', 'It also predicts what comes next.'], 'a model', 'big3') + rulecard('s17-rule', ['A model shows which atoms are joined and which are only mixed.', 'A photo could never show that.']) + check('s17', 'Which is an advantage of the 3D particle model?', ['It shows the true size of atoms.', 'It shows the real number of particles.', 'It shows which atoms are joined and which are only mixed.'], True,
        A_('C','That is the arrangement a photo could never show.'), 'C',
        ['The atoms are drawn millions of times larger than they are.', 'A real sample holds far more particles than any model shows.', 'Correct. That is the arrangement a photo could never show.']), 'a model')}
    {sim('s17-sim','dishes','Dish A as particles on day 1 and day 8 side by side: the same two sodium and two chlorine particles in both boxes, ringed, with the chip the same salt particles; then dish B\'s nail surface on day 1 and day 8: the same two iron atoms and four oxygen atoms, the rust ringed and the water particle outside the ring with the chip iron and oxygen, joined.')}
    <div class="ptrow ln1" id="s17-band"><div class="stack">
      <p class="line" id="s17-l1" data-label="the same salt">The same salt particles are there before and after drying.</p>
      <p class="line" id="s17-l2" data-label="salt back">So dried seawater gives back its salt.</p>
      <p class="line" id="s17-pr" data-label="predict"><b class="ptag">Predict:</b> Could drying the rust turn it back into iron?</p>
      <p class="line" id="s17-l3" data-label="rust">Rust is iron and oxygen joined. Drying cannot pull them apart.</p>
    </div></div>
    <div class="sidecol col acc gone" id="s17-side"></div>''',
 'The reading\'s §1.2.4: a model is a simple picture that explains what we see and predicts what comes next; the particle model shows which atoms are joined and which are only mixed, which no photo could show. '
 'The two boxes are the dish boxes of slides 10 and 11, atom for atom ("' + CAPQ['part'] + '"). The reading\'s own model draws atoms smaller than they should be next to each other, so the arrangement shows; this deck draws joined atoms touching so "joined" reads at 10 m. '
 'The check stands alone on a cover: the two boxes at the deck\'s scale fill the slide\'s width, so no check fits beside or under them. Its stem is the bank\'s whole (the deck\'s boxes are 3D).',
 [dict(show=['s17-c1','s17-cv'],note='The particle pictures are a model. A model is a simple picture that explains what we see; it also predicts what comes next.'),
  dict(hide='s17-c1',show='s17-rule',note='Students copy the rule card: a model shows which atoms are joined and which are only mixed. A photo could never show that.'),
  dict(hide='s17-cv',show=['s17-l1','s17-sim','s17-band'],stage='s17-sim:modelA',focus='s17-sim',note='Dish A on day 1 and day 8, side by side. The same salt particles are there before and after drying: the rings mark them.'),
  dict(hide='s17-l1',show='s17-l2',note='So dried seawater gives back its salt. The model explains slide 10 and predicts what drying any salt water does.'),
  dict(hide='s17-l2',show='s17-pr',note='Prediction: could drying the rust turn it back into iron? Students tell a partner.'),
  dict(hide='s17-pr',show='s17-l3',stage='s17-sim:modelB',note='The nail\'s surface on day 1 and day 8. Rust is iron and oxygen joined. Drying cannot pull them apart, so drying cannot give back the iron.'),
  dict(hide=['s17-l3','s17-band','s17-sim','s17-rule'],show=['s17-check','s17-cv'],note='Hands up for A, B or C. The check stands alone on the cover: the boxes and the rule card are gone, and the stem is the bank\'s whole.'),
  dict(hide='s17-q',show='s17-ans',cls=CK('s17','C'),note='The stem steps back for the answer. ' + ans_note('C','it shows which atoms are joined and which are only mixed. That is the arrangement a photo could never show.',[('A','the true size of atoms','the atoms are drawn millions of times larger than they are.'),('B','the real number of particles','a real sample holds far more particles than any model shows.')]))]))
# ---------- 18 what a model leaves out (wide; boxes saltwater and the four limits)
S.append(slide('s18','t-concept wide','What a model leaves out','Models','Reading §1.2.4',f'''    {sim('s18-sim','boxes','The particle box of salt water; then one water particle ringed with the chip drawn far too big; then the box\'s front frame thickened with the chip far too few; then one red oxygen atom ringed with the chip the colors are a code; then the chip held still.')}
''' + side('s18', '\n'.join([predict('s18-pr', 'Are real oxygen atoms red, and are they this big?'),
  rulecard('s18-rule', ['A model is useful, but every model leaves some things out.']),
  card('s18-c1', 'Size', 'The atoms are drawn millions of times larger than they are.', 'size'),
  card('s18-c2', 'Number', ['One drop of water has more than a billion trillion particles.', 'This box shows only 6 particles.'], 'number'),
  card('s18-c3', 'Color', ['Atoms have no color of their own.', 'The colors are only a code.'], 'color'),
  card('s18-c4', 'Motion', ['Real particles in a liquid always move.', 'This picture holds them still.'], 'motion'),
  check('s18', 'Particles in the model sit still. How is a real liquid different?', ['Its particles are always moving.', 'Its particles are also still.', 'It has no particles.'], True,
        A_('A','A still picture cannot show that motion.'), 'A',
        ['Correct. A still picture cannot show that motion, which is one of its limitations.', 'Particles in a liquid move all the time; the still model leaves this out.', 'A liquid is made of particles, like all matter.'])])),
 'The reading\'s §1.2.4 and its table of the particle model\'s advantages and limits, read aloud. The box shows 6 particles (one sodium and one chlorine particle among four water particles; the count from the picture), far saltier than seawater. The colors are chosen, not observed (u12-r12\'s feedback). '
 'u12-r11 and u12-r12 as teacher talk: a real drop holds far more particles than anyone could draw, and the red of oxygen is a code chosen so the atoms can be told apart. ' + MIS[4],
 [dict(show=['s18-pr','s18-side'],stage='s18-sim:saltwater',focus='s18-sim',note='Salt water as particles again. Prediction: are real oxygen atoms red, and are they this big? Hands up for yes, then no.'),
  dict(hide='s18-pr',show='s18-rule',note='Students copy the rule card: a model is useful, but every model leaves some things out.'),
  dict(hide='s18-rule',show='s18-c1',stage='s18-sim:lSize',note='Size: the atoms are drawn millions of times larger than they are. The ring marks one water particle.'),
  dict(hide='s18-c1',show='s18-c2',stage='s18-sim:lNumber',note='Number: one drop of water has more than a billion trillion particles. This box shows only 6.'),
  dict(hide='s18-c2',show='s18-c3',stage='s18-sim:lColor',note='Color: atoms have no color of their own. The colors are only a code, chosen so the atoms can be told apart.'),
  dict(hide='s18-c3',show='s18-c4',stage='s18-sim:lMotion',note='Motion: real particles in a liquid always move. This picture holds them still.'),
  dict(hide='s18-c4',show='s18-check',stage='s18-sim:saltwater',note='Hands up for A, B or C. The check stands alone: the cards step back, and the box is back to plain salt water with no chips.'),
  dict(show='s18-ans',cls=CK('s18','A'),note=ans_note('A','its particles are always moving. A still picture cannot show that motion, which is one of its limitations.',[('B','its particles are also still','particles in a liquid move all the time; the still model leaves this out.'),('C','it has no particles','a liquid is made of particles, like all matter.')]))]))
# ---------- 19 take a mixture apart: I do, we do, you do (t-example w58: the picture left, the cards right)
STEPS4 = ['List the parts.','Find a property they differ in.','Pick a method for each difference.','Put the methods in order.']
S.append(slide('s19','t-example w58','Take a mixture apart: I do, we do, you do','Practice','Reading §1.2.3',f'''    <div class="leftcol">
      {sim('s19-sim','plan','I do: a beaker of sand, salt and water; then a funnel and filter paper with a jar of sand; then a distillation setup with jars of water and salt. We do: a beaker of iron filings, sand, salt and water; then a magnet, a filter and a distillation setup with jars of iron filings, sand, water and salt. You do: the mixture with the goal only the salt and two empty steps; then a filter and an evaporating dish with jars of sand and salt, and the water is lost.')}
      <div class="card yblk" id="s19-yb" data-label="you do: answer in your notebook" data-zoom="none"><p data-zoom="line">First {GAP} to remove the sand. Then {GAP} to get the salt.</p>{bank(['filter','evaporate','distill','magnet'])}<div class="timer"></div></div>
    </div>
    <div class="col acc">
      <div class="card stepscard" id="s19-steps" data-label="steps"><p class="tag">Steps</p><ol class="steps">
''' + '\n'.join(f'        <li><span class="k">{k+1}.</span><span>{b}</span></li>' for k, b in enumerate(STEPS4)) + '</ol></div>\n' + '\n'.join([
  card('s19-i1', 'I do: the mixture', ['Sand, salt and water.', 'Get back all three, each on its own.'], 'I do: the mixture', 'ido'),
  card('s19-i2', 'I do: the sand', ['Sand is a solid in a liquid.', 'Filter it out first.'], 'I do: the sand', 'ido'),
  card('s19-i3', 'I do: the salt water', ['Distill the salt water.', 'That keeps the water and the salt.'], 'I do: the salt water', 'ido'),
  card('s19-i4', 'I do: the order', 'Order: filter, then distill.', 'I do: the order', 'ido'),
  '      <div class="card ido" id="s19-w" data-label="we do"><p class="tag">We do</p><p id="s19-wq">Iron filings, sand, salt and water. Which method goes first?</p>'
  + '<p id="s19-w1" data-label="we do: answer">Magnet, then filter, then distill.</p><p id="s19-w2">Filter first, and the iron stays on the paper with the sand.</p><p id="s19-w3">That works, but it adds a step.</p></div>',
  '      <div class="card ido" id="s19-y" data-label="you do"><p class="tag">You do</p><p id="s19-yq">Sand, salt and water. You need only the salt.</p>'
  + '<p id="s19-ya" data-label="you do: answer">Filter, then evaporate. Evaporation gets the salt most simply.</p></div>']) + '''
    </div>''',
 'The steps card turns the reading\'s method into four steps for any mixture. I do: the reading\'s sea mixture (sand, salt and water), all three parts back: filter the sand, then distill the salt water. "The order of the methods matters." '
 'We do: the reading\'s yard mixture (iron filings, sand, salt and water): the magnet first, "used first, the magnet takes the iron out while everything is still in the beaker"; filtering first leaves the iron on the paper with the sand ("That works, but it adds a step."). '
 'You do: only the salt is needed: filter, then evaporate (u12-s6: evaporation recovers the salt most simply). Distillation also works, but keeps water nobody needs. This is 1.2.3\'s written practice.',
 [dict(show='s19-steps',stage='s19-sim:ido',focus='s19-sim',note='The steps for any mixture: list the parts; find a property they differ in; pick a method for each difference; put the methods in order.'),
  dict(hide='s19-steps',show='s19-i1',stage='s19-sim:ido',note='I do. Think aloud: sand, salt and water. I want all three back, each on its own. Step 1: the parts are sand, salt and water.'),
  dict(hide='s19-i1',show='s19-i2',stage='s19-sim:ido1',note='Steps 2 and 3: sand is a solid in a liquid; its grains are too big for the paper. Filter it out first. The sand goes in its jar.'),
  dict(hide='s19-i2',show='s19-i3',stage='s19-sim:ido2',note='The salt is dissolved, so the paper cannot catch it. Distill the salt water: that keeps the water and the salt.'),
  dict(hide='s19-i3',show='s19-i4',note='Step 4, the order: filter, then distill. The order of the methods matters.'),
  dict(hide='s19-i4',show=['s19-wq','s19-w'],stage='s19-sim:wedo',note='We do: iron filings, sand, salt and water. Which method goes first? Think, then tell a partner.'),
  dict(hide='s19-wq',show=['s19-w1','s19-w2','s19-w3'],stage='s19-sim:wedo1',note='Magnet, then filter, then distill. Used first, the magnet takes the iron out while everything is still in the beaker. Filter first, and the iron stays on the paper with the sand: that works, but it adds a step.'),
  dict(hide='s19-w',show=['s19-yq','s19-y','s19-yb'],stage='s19-sim:youdo',timer=180,label='timer 3 min',note='You do: sand, salt and water, and you need only the salt. Fill in the frame in your notebook; the bank has four methods. Three minutes of silent work. Circulate and read the frames.'),
  dict(hide='s19-yq',show='s19-ya',stage='s19-sim:youdo1',note='Filter, then evaporate: evaporation gets the salt most simply, and the water is lost. Distillation also works, but keeps water nobody needs.')]))
# ---------- 20 checkpoint routine
steps = [('Think · 30 s','alone, no talking'),('Talk · 60 s','tell your partner, then listen'),('Write · 90 s','use the sentence frames'),('Self-check','tick each criterion; did you use a word from the bank?'),('Compare','read the sample and fix one line')]
sr = '\n'.join(f'        <li id="s20-s{k+1}"><b class="lbl">{a}</b><span>{b}</span></li>' for k,(a,b) in enumerate(steps))
S.append(slide('s20','t-routine','Checkpoint routine','Checkpoint','Objectives 1.2.1, 1.2.2, 1.2.4',f'''    <div class="card prompt"><p>Each checkpoint uses five steps.</p></div>
    {rail('s20')}
    <ol class="steprows">
{sr}
    </ol>''',
 'Routine for slides 21 to 23: think 30 s, talk 60 s, write 90 s, self-check, compare, as 1.1. The self-check adds: "Did you use a word from the bank?"',
 [dict(note='Explain that the routine repeats for each question.')]+
 [dict(cls=dict([(f's20-r{j+1}','done') for j in range(k)]+[(f's20-s{j+1}','') for j in range(k)]+[(f's20-r{k+1}','now'),(f's20-s{k+1}','now')]),label=['think','talk','write','self-check','compare'][k],note=n) for k,n in enumerate(['Think: silent, no pencils.','Talk: partner A first, then partner B.','Write: the sentence frames and word bank stay on screen.','Self-check: tick each criterion you met. Did you use a word from the bank?','Compare: read the sample answer and fix one line.'])]))
# ---------- 21 to 23 checkpoints (1.1's checkpoint())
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
          dict(show=f'{p}-check',cls={f'{p}-r3':'done',f'{p}-r4':'now'},note='Students tick each criterion they met and fix one line. Did they use a word from the bank?'),
          dict(show=f'{p}-sample',hide=f'{p}-pr',cls={f'{p}-r4':'done',f'{p}-r5':'now'},note='The question steps back for the sample (the 35-word budget). ' + notes[1])]
    return slide(sid,'t-routine',title,'Checkpoint',ref,body,'Routine: think 30 s, talk 60 s, write 90 s, self-check, compare. The question stays on screen until the sample.',fr)
READ = 'Read the question. Find the error.'
S.append(checkpoint('s21','Checkpoint 1','Objective 1.2.1',
  'A student says: ' + q('Seawater looks the same all through, so it is pure.') + ' Explain the error.', READ,
  [f'Seawater holds water and {GAP} mixed together.', f'It looks the same because the salt is spread {GAP}.', f'So it is a {GAP} mixture.'],
  ['salts','evenly','homogeneous','heterogeneous','compound'],
  ['water and salts?','spread evenly?','a homogeneous mixture?'],
  'Seawater holds water and salts mixed together. It looks the same because the salt is spread evenly. So it is a homogeneous mixture.',
  ['Read the prompt aloud. Ask: what is in seawater besides water?','Compare with the sample. Reading §1.2.1: a homogeneous mixture is the same everywhere; seawater is water with dissolved salts (slides 7 and 8). ' + MIS[1]],
  '"homogeneous means pure" (misconception 1).'))
S.append(checkpoint('s22','Checkpoint 2','Objective 1.2.2',
  'A student sees bubbles in heated water and writes ' + q('a chemical change happened.') + ' Explain the error.', READ,
  [f'Boiling makes bubbles of water {GAP}.', f'That vapor is still {GAP}, so no new substance formed.', f'Only a new {GAP} shows a chemical change.'],
  ['vapor','water','substance','gas','clue'],
  ['water vapor?','still water?','a new substance?'],
  'Boiling makes bubbles of water vapor. That vapor is still water, so no new substance formed. Only a new substance shows a chemical change.',
  ['Read the prompt aloud (u12-r8\'s case). Ask: what are the bubbles made of?','Compare with the sample. Reading §1.2.2: one clue alone does not prove a chemical change; the real sign is a new substance (slide 12). ' + MIS[3]],
  '"bubbles always mean a reaction" (misconception 3).'))
S.append(checkpoint('s23','Checkpoint 3','Objective 1.2.4',
  'A classmate says: ' + q('Oxygen atoms are red, and as big as in the model.') + ' Explain the error.', READ,
  [f'The colors in a model are only a {GAP}.', f'Real atoms are far too {GAP} to see.', f'The model is useful, but it has {GAP}.'],
  ['code','small','limits','big','color'],
  ['a code?','far too small?','useful, with limits?'],
  'The colors in a model are only a code. Real atoms are far too small to see. The model is useful, but it has limits.',
  ['Read the prompt aloud (u12-r12 and ag5). Ask: who chose the color red?','Compare with the sample. Reading §1.2.4: the colors are a code, the atoms are drawn far too big, and every model leaves some things out (slide 18). ' + MIS[4]],
  '"the model is wrong, so it is useless" (a model is useful and has limits).'))
# ---------- 24 predictions and exit ticket
def pa(p, n, q_, letter, right, reason, lab):
    qp = f'<p class="q">{q_}</p>' if q_ else ''
    return f'''      <div class="card check done" id="{p}" data-label="{lab}" data-mode="none"><p class="tag">Question {n}</p>{qp}<ol class="opts" data-lay="row"><li class="opt right"><b>{letter}</b><span>{right}</span></li></ol><p class="reason">{reason}</p></div>'''
BANK24 = ['homogeneous mixture','evaporation','physical change','chemical change','new substance','particle diagram','model']
S.append(slide('s24','t-routine t-exit','Predictions and exit ticket','Exit ticket','Objectives 1.2.1 to 1.2.4',f'''    <div class="stack">
      <div class="phaseA" id="s24-A" data-label="answers">
        <div class="stack">
{pa('s24-p1',1,Q1,'B','No. It is water with salts mixed in.','The salt is spread evenly. It is a homogeneous mixture.','answer 1')}
{pa('s24-p2',2,Q2,'C','No. It was in the water all along.','Evaporation is a physical change.','answer 2')}
{pa('s24-p3',3,Q3,'A','No. Atoms are tiny, and the colors are a code.','A model is useful, and it has limits.','answer 3')}
        </div>
        <p class="handsup lbl">Hands up if you predicted this.</p>
      </div>
      <div class="phaseB" id="s24-B" data-label="exit ticket">
        <div class="card prompt reg dq"><p>{DQ}</p></div>
        <ol class="rail"><li id="s24-r1">Claim</li><li id="s24-r2">Evidence</li><li id="s24-r3">Reasoning</li><li id="s24-r4">Sample</li></ol>
        <div class="rt-main">
          <div class="acc">
            <div class="card phase" id="s24-fr" data-label="claim"><p class="tag">Write</p><ol class="frames">
              <li id="s24-f1">When seawater dries, the salt {GAP}.</li>
              <li id="s24-f2" data-label="evidence">This is a physical change because {GAP}. <br>When the nail rusts, a new substance {GAP}.</li>
              <li id="s24-f3" data-label="reasoning">The particle model shows {GAP}.</li>
            </ol>
            {bank(BANK24)}</div>
            <div class="card reg" id="s24-sample" data-label="claim and evidence"><p class="tag">Claim and evidence</p><p>When seawater dries, the salt stays behind. It was in the water all along. This is a physical change because no new substance forms. When the nail rusts, a new substance forms: rust.</p></div>
            <div class="card reg" id="s24-sample2" data-label="reasoning"><p class="tag">Reasoning</p><p>The particle model shows the same salt, but iron joined to oxygen.</p></div>
          </div>
          <div class="timer"></div>
        </div>
      </div>
    </div>''',
 'Predictions from slide 4 come back first; students check their letters. Each reason is the anticipation guide\'s own feedback, cut. Then the CER exit ticket on the driving question, which stays on screen throughout. '
 'The frames are the reading\'s four starters: the claim ("When seawater dries, the salt ____."), the evidence ("This is a physical change because ____." and "When the nail rusts, a new substance ____."), the reasoning ("The particle model shows ____."). The bank is the reading\'s. Collect the exit tickets.',
 [dict(show=['s24-p1','s24-A'],note='Read question 1 again: clear seawater looks the same all the way through; is it a pure substance? Answer 1: B, no, it is water with salts mixed in. The salt is spread evenly: a homogeneous mixture (slides 7 and 8). Hands up if you predicted it.'),
  dict(hide='s24-p1',show='s24-p2',note='Question 2: seawater dries and leaves white salt; is the salt a new substance? Answer 2: C, no, it was in the water all along. Evaporation is a physical change (slide 10).'),
  dict(hide='s24-p2',show='s24-p3',note='Question 3: does a particle model show atoms at their real size and color? Answer 3: A, no: atoms are tiny, far too small to see, and the colors are a code. A model is useful, and it has limits (slide 18).'),
  dict(hide='s24-A',show=['s24-f1','s24-B','s24-fr'],cls={'s24-r1':'now'},note='Exit ticket on the driving question. Claim first: when seawater dries, what happens to the salt?'),
  dict(show='s24-f2',cls={'s24-r1':'done','s24-r2':'now'},note='Evidence: why drying is a physical change (slide 10), and what forms when the nail rusts (slide 11).'),
  dict(show='s24-f3',cls={'s24-r2':'done','s24-r3':'now'},timer=180,label='write 3 min',note='Reasoning: what the particle model shows (slides 10, 11 and 17). Three minutes of writing.'),
  dict(hide='s24-fr',show='s24-sample',cls={'s24-r3':'done','s24-r4':'now'},note='Students check their own claim and evidence against the sample: the salt stays behind, it was there all along, a physical change; the nail makes a new substance, rust.'),
  dict(show='s24-sample2',cls={'s24-sample':'adone'},note='Compare with the reasoning: the particle model shows the same salt, but iron joined to oxygen. Collect the tickets.')]))
# ---------- 25 rate your learning
TOP = ['elements, compounds and mixtures','physical and chemical properties and changes','filtration, evaporation and distillation','what a particle model shows and leaves out']
T = [(a, t, c) for (a, b), t, c in zip(ICAN, TOP, ['slides 6 to 8','slides 9 to 12','slides 15 and 16','slides 17 and 18'])]
rt = '\n'.join(f'        <li id="s25-t{k+1}"><span><b class="mono lbl">{a}</b> {b}</span><span class="rev small">Review: {c}</span></li>' for k,(a,b,c) in enumerate(T))
S.append(slide('s25','t-routine','Rate your learning','Reflect','All objectives',f'''    <div class="scale lbl"><span>1 finger: not yet</span><span>2 fingers: almost</span><span>3 fingers: I can teach it</span></div>
    <p class="tag">Targets</p>
    <ol class="rate">
{rt}
    </ol>''',
 'Fingers 1 to 3 for each target. Students below 3 revisit the review slides named on the right, then the missions.',
 [dict(note='Explain the scale: 1 not yet, 2 almost, 3 I can teach it.')]+
 [dict(cls=dict([(f's25-t{j+1}','') for j in range(k)]+[(f's25-t{k+1}','now')]),label=f'target {k+1}',note=f'Fingers for target 1.2.{k+1}. Note who shows 1 and point to the review slides.') for k in range(4)]))
# ---------- 26 next
S.append(slide('s26','t-summary tnext','Next','Next','Missions 1.2',f'''    <div class="mrow m3">
      <div class="mission card">{use('ic-mclass','Icon: three boxes of particles: copper atoms, a water particle, a sodium and a chlorine particle','',vb='0 0 160 120')}<b>Classify matter</b><span>5 cases</span></div>
      <div class="mission card">{use('ic-mpc','Icon: a rusting nail beside a drop of water','',vb='0 0 160 120')}<b>Physical or chemical</b><span>5 cases</span></div>
      <div class="mission card">{use('ic-msep','Icon: a funnel with filter paper over a flask','',vb='0 0 160 120')}<b>Separation lab</b><span>choose and order the methods</span></div>
    </div>
    <div class="card"><p class="big">Next: Lesson 1.3 measures matter in SI units. It converts between them.</p></div>''',
 'Missions for Lesson 1.2 (the missions page, missions-1-2.html): Classify matter (5 cases), Physical or chemical (5 cases), Separation lab (choose and order the methods). '
 'The reading\'s Next: "Lesson 1.3 measures matter in SI units and converts between them." (split in two sentences on the slide).',
 [dict(note='Point to the three missions. Next: Lesson 1.3 measures matter in SI units and converts between them.')]))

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
open(OUT, 'w', encoding='utf-8').write(html)
print('slides:', len(S))
