# Generates slides.html: the 26 slides of Lesson 10.1, Energy, heat and the four laws (workshop/plan/10-1.md revision 2, section 5;
# brief 01 section B). Run by build.py 10 1. Helpers copied and adapted from parts/lessons/7-4/gen_slides.py (itself from 7.1's;
# lessons never import each other).
# Each animation is placed only in the rooms the scratch bench proved for its stage (gen_scratch.py ROOMS): the hook with its two-line
# band (slide 2); the launch with its two-line band (slide 3); a wide concept slide's picture over its band b<C>0 (C caption-row lines
# at 44 px): b10 on slides 6, 9, 12, 15, 16 and 17, b20 on slides 7, 8, 10, 11 and 19; slide 13's summary column; slide 18's example
# column (58 : 42). A card, a rule card, a Watch or a check covers the picture area (pcover; a check pchk), one at a time, as 7.1 and
# 7.4 covered their pictures (slide 9's Watch included: no side column in this deck).
import json, os, re, html as H
OUT = os.path.join(os.path.dirname(__file__), 'slides.html')
def js(v): return json.dumps(v, ensure_ascii=False)
# minutes per frame (RULES 9: about 0.25 per reveal, a check and a rule card about a minute each, timers at least their minutes): the
# frame minutes plan section 5 lists, in order; budget.json holds the sums (period 1 42.0, period 2 42.25). Three lists differ from the
# plan's to meet its own totals: slide 9's nine frames list 4.0 against its 4.25 min (the Watch's question and first step get 0.5);
# slide 13's eight frames list 2.25 against its 2.5 min (the `sum` play gets 0.5); slide 24's exit ticket (4.0) is the 3 min writing
# frame (3.5) and the sample in two presses (0.25 each; the 35-word budget).
TIMES = {
 's01':[0.5], 's02':[0.25,0.5,0.25,0.5,0.25,0.5], 's03':[0.25,0.5,0.25,0.5,0.25,0.25,0.25,1.0,0.25], 's04':[0.5,0.75,0.75], 's05':[0.5,0.75,0.75,0.75],
 's06':[0.25,1.0,0.5,1.0,0.25,0.25,0.25], 's07':[0.25,0.25,1.0,0.5,1.0,0.5,0.25,0.25], 's08':[0.25,1.0,0.5,1.0,0.25,0.25,0.25],
 's09':[1.0,0.25,0.5,0.25,0.25,0.25,0.25,1.0,0.5], 's10':[0.25,0.5,0.25,1.0,0.25,0.5,0.25,1.0,0.5,1.0,0.25,0.25],
 's11':[1.0,0.25,0.5,0.25,0.25,0.25,1.0,0.5], 's12':[0.25,0.25,0.5,0.25,0.25,1.0,0.5,0.25], 's13':[0.25,0.5,0.25,0.25,0.25,0.25,0.25,0.5],
 's14':[0.25,1.5,0.25,0.25,0.25], 's15':[0.25,1.0,0.5,1.0,0.25,0.25,0.25], 's16':[0.25,0.5,0.25,1.0,0.25,0.25,1.0,0.5],
 's17':[0.25,1.0,0.5,1.0,0.25,0.25], 's18':[0.25,0.25,0.25,0.25,0.25,0.25,0.5,0.5,0.25,4.0,0.5], 's19':[0.25,0.25,0.5,0.25,1.0,0.5,1.0,0.25],
 's20':[0.5,0.1,0.1,0.1,0.1,0.1], 's21':[0.2,0.5,1,1.5,0.025,0.025], 's22':[0.2,0.5,1,1.5,0.025,0.025], 's23':[0.2,0.5,1,1.5,0.025,0.025],
 's24':[0.5,0.5,0.5,3.5,0.25,0.25], 's25':[0.2,0.2,0.2,0.2,0.2], 's26':[0.5]}
PLAN_MIN = [0.5,2.25,3.5,2.0,2.75,3.5,4.0,3.5,4.25,6.0,4.0,3.25,2.5, 2.5,3.5,4.0,3.25,7.25,4.0,1.0,3.25,3.25,3.25,5.5,1.0,0.5]
NOTES_ALL = {}
def frames(sid, fr):
    assert len(TIMES[sid]) == len(fr), (sid, len(TIMES[sid]), len(fr))
    for f, t in zip(fr, TIMES[sid]): f['t'] = t
    # the runtime's cue names the next frame by its first shown block's data-label: containers (hosts, bands, covers) go after the
    # block the frame is about
    for f in fr:
        if isinstance(f.get('show'), list):
            f['show'] = sorted(f['show'], key=lambda i: bool(re.search(r'-(sim\d?|row\w?|side|cv\d?|cq|tl|col|band)$', i)))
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
# number after it (7.4's nb_text, the units this lesson prints)
UNITS = r'kJ|J|Cal|cal|K|pK|°C|°F|g|L|s|min|trillionths'
def nb_text(t):
    t = re.sub(rf'(\d\.?) ({UNITS})(?![\w/²³])', r'\1&nbsp;\2', t)
    t = re.sub(r'(\S) ([÷×−=+≈]) ([\d(−])', r'\1&nbsp;\2&nbsp;\3', t)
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
            out.append(part if skip else nb_text(part))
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
    return f'''<section class="slide {cls}" id="{sid}" data-period="{per}" data-title="{H.escape(title, quote=True)}" data-sec="{sec}" data-ref="{ref}">
  <h2>{title}</h2>
  <div class="body">
{body}
  </div>
  <aside class="notes">{notes}</aside>
  {frames(sid, fr)}
</section>
'''
# as the readability audit counts: tokens with a letter
def words(t): return len([w for w in re.sub(r'<[^>]+>', ' ', t).split() if re.search(r'[A-Za-z]', w)])
# the readability audit's grade (audits/readability.js syl() and its Flesch-Kincaid), for the register blocks: checked here so a cut
# is made before the build
def syl(w):
    w = re.sub('[^a-z]', '', w.lower())
    if not w: return 0
    if len(w) <= 3: return 1
    w = re.sub(r'(?:[^laeiouy]es|ed|[^laeiouy]e)$', '', w); w = re.sub(r'^y', '', w)
    return max(1, len(re.findall(r'[aeiouy]{1,2}', w)))
def grade(t):
    t = re.sub(r'<[^>]+>', ' ', t).replace('&nbsp;', ' ')
    se = [s for s in re.split(r'(?<=[.?!])\s+|(?<=[.?!][”"’)])\s+', t) if re.search('[A-Za-z]', s)]
    W = Y = 0
    for s in se:
        ws = [x for x in s.split() if re.search('[A-Za-z]', x)]; W += len(ws); Y += sum(syl(x) for x in ws)
    return 0.39 * W / len(se) + 11.8 * Y / W - 15.59
REG = []
def reg(t, at):
    REG.append((at, round(grade(t), 1), t)); return t
def optli(p, opts, right, fb):
    out = ''
    for l, t, f in zip('ABCD', opts, fb or [None] * 4):
        g = f' data-ok="{1 if l == right else 0}" data-fb="{H.escape(f, quote=True)}"' if f is not None else ''
        out += f'<li class="opt" id="{p}-{l.lower()}"{g}><b>{l}</b><span>{t}</span></li>'
    return out
CHECKS = {}
def check(p, q, opts, col, ans, right, fb):
    # q: the stem's sentences; opts: three options; col: stacked (True) or one row; ans: the answer line; fb: one feedback line per
    # option (the plan's, from the bank, cut: the right one "Correct." first). The check frame stays inside the 35-word budget, the
    # answer frame too (the stem steps back, as 7.1's); CHECKS records the counts for the report
    L = 'col' if col else 'row'
    qs = ' '.join(q)
    nq, no, na = words(qs), sum(words(o) for o in opts), words(ans)
    assert nq + no <= 35, (p, nq + no)
    assert no + na <= 35, (p, no + na)
    for f in fb + q + opts + [ans]:
        for s in re.split(r'(?<=[.?!])\s+', f):
            assert words(s) <= 14, (p, s)
    CHECKS[p] = dict(right=right, col=col, check_words=nq + no, answer_words=no + na, q=qs, opts=opts, ans=ans, fb=fb)
    return f'''      <div class="card check" id="{p}-check" data-label="check">
        <p class="tag">Check</p>
        <p class="q" id="{p}-q">{qs}</p>
        <ol class="opts{' col1' if col else ''}" id="{p}-opts" data-lay="{L}">{optli(p, opts, right, fb)}</ol>
        <div class="af"><p class="ans" id="{p}-ans" data-label="answer">{right}. {ans}</p><p class="fb" aria-live="polite"></p></div>
      </div>'''
def ansframe(p, right, note):
    # the answer frame (7.1's): the question steps back, the marked option and the reason line stay
    return dict(show=f'{p}-ans', hide=f'{p}-q', cls={f'{p}-{right.lower()}': 'right', f'{p}-check': 'done'}, note=note)
def use(i, label, cls='', vb='0 0 160 120'):
    return f'<svg class="{cls}" viewBox="{vb}" role="img" aria-label="{label}"><use href="#{i}"/></svg>'
def card(i, tag, text, lab, cls='', extra=''):
    ps = ''.join(f'<p>{t}</p>' for t in ([text] if isinstance(text, str) else text))
    return f'      <div class="card{(" " + cls) if cls else ""}" id="{i}" data-label="{lab}"><p class="tag">{tag}</p>{ps}{extra}</div>'
def rail(p, names=('Think','Talk','Write','Self-check','Compare')):
    return '<ol class="rail">' + ''.join(f'<li id="{p}-r{k+1}">{t}</li>' for k, t in enumerate(names)) + '</ol>'
def sim(sid, name, label, extra=''):
    return f'<div class="sim{extra}" id="{sid}" data-sim="{name}" aria-label="{label}"></div>'
def ans_note(right, reason, wrong):
    # the answer frame's note: the right option and its reason, then each wrong option with its feedback
    return f'{right} is right: {reason} ' + ' '.join(f'{l} ({o}): {f}' for l, o, f in wrong)
def band(bid, cls, rows):
    # the band under a wide slide's picture, as the bench built it (gen_scratch.py band()): the frame's caption row, 44 px
    cs = ''.join(f'\n      <p class="caprow" id="{i}" data-label={js(lab)}>{t}</p>' for i, t, lab in rows)
    return f'''    <div class="ptrow rows {cls}" id="{bid}" data-label="caption"><div class="stack">{cs}\n    </div></div>'''
def caps(p, rows, start=0):
    return [(f'{p}-p{k+start}', r[0], r[1]) for k, r in enumerate(rows)]
def cover(i, inner, lab, cls='pcover'):
    return f'    <div class="{cls}" id="{i}" data-label="{lab}">{inner}</div>'
def rulecard(i, lines, tag='Rule', lab='rule'):
    reg(' '.join(lines), i)
    return f'<div class="card rule reg" id="{i}" data-label="{lab}"><p class="tag">{tag}</p>' + ''.join(f'<p class="big">{t}</p>' for t in lines) + '</div>'
def bigcard(i, lines, lab, tag=None, cls=''):
    t = f'<p class="tag">{tag}</p>' if tag else ''
    return f'<div class="card{(" " + cls) if cls else ""}" id="{i}" data-label="{lab}">{t}' + ''.join(f'<p class="big">{x}</p>' for x in lines) + '</div>'
def stepcard(i, tag, lines, lab, head=None):
    # a Watch card: an optional heading line, then one line per press (each its own block)
    hd = f'<p class="wq" id="{i}-q" data-label={js(head[1])}>{head[0]}</p>' if head else ''
    ls = ''.join(f'<li id="{i}{k+1}" data-label={js(l)}>{t}</li>' for k, (t, l) in enumerate(lines))
    return f'<div class="card steps4 reg" id="{i}" data-label="{lab}"><p class="tag">{tag}</p>{hd}<ol class="wsteps">{ls}</ol></div>'
GAP = '<span class="gap"></span>'
# a word bank: the label and its pills; split=k: two lines, the label and the first k pills, then the rest (no pill alone on a line;
# review 01 finding 7)
def bank(xs, cls='', split=None):
    c = f'bank{(" " + cls) if cls else ""}'
    if not split: return f'<p class="{c}"><b>Word bank:</b> ' + ' '.join(f'<span>{b}</span>' for b in xs) + '</p>'
    return (f'<p class="{c}"><b>Word bank:</b> ' + ' '.join(f'<span>{b}</span>' for b in xs[:split]) + '</p>'
            f'<p class="{c} bank2">' + ' '.join(f'<span>{b}</span>' for b in xs[split:]) + '</p>')
# the lesson sheet's misconceptions and their corrections (the blueprint's words, numbered as the lesson sheet numbers them), for the notes
MIS = {1: ('"Heat and temperature are two words for the same thing."', '"Temperature measures how hot something is. Heat is energy that moves because two temperatures differ (§10.1.1)."'),
       2: ('"An ice cube cools a drink by giving its cold to the drink."', '"Nothing called cold flows. Heat flows out of the warmer drink into the ice (§10.1.1)."'),
       3: ('"A hotter object always holds more thermal energy."', '"A bathtub of water at 40 °C holds far more than a mug of coffee at 80 °C, because it holds hundreds of times as much water (§10.1.1; u101-r1)."'),
       4: ('"A car engine uses up most of the energy in its fuel."', '"Energy is never used up. Most of it ends as thermal energy in the engine, the exhaust and the air (§10.1.3)."'),
       5: ('"A refrigerator with its door open cools the kitchen."', '"Its coils release the heat it removed plus the electrical energy it used into the same kitchen (§10.1.4; u101-r10)."'),
       6: ('"With good enough equipment, matter could be cooled to exactly 0 K."', '"Each cooling step removes only part of the energy that is left. 0 K can be approached and never reached in a finite number of steps (§10.1.4)."')}
def mis(n): return f'Misconception {n} (the lesson sheet): {MIS[n][0]} Its correction: {MIS[n][1]}'
# the word, legend and mission icons (lesson sprite, new; the four clicker keys as 7.4's). Colors as the legend and plan section 3:
# heat an --heat arrow, temperature the --temp thermometer, thermal energy --e (a bar and dots), electrical energy --elec, chemical
# energy --chem; objects --card2 with --ink outlines; the system's boundary a dashed --ink line; the surroundings --muted
SPRITE = '''<svg class="sprite" aria-hidden="true" style="position:absolute;width:0;height:0;overflow:hidden"><defs>
<symbol id="ic-next" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M48 30v40l32-20Z" class="f-acc"/></symbol>
<symbol id="ic-back" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M72 30v40L40 50Z" class="f-acc"/></symbol>
<symbol id="ic-blank" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><rect x="34" y="30" width="52" height="34" rx="4" class="f-ink"/><path d="M52 74h16" class="k-ink" stroke-width="5" stroke-linecap="round"/></symbol>
<symbol id="ic-start" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M30 34v-8h10M90 34v-8H80M30 66v8h10M90 66v8H80" fill="none" class="k-acc" stroke-width="5" stroke-linecap="round"/><path d="M52 38v24l20-12Z" class="f-acc"/></symbol>
<symbol id="ic-heat" viewBox="0 0 160 120"><rect x="6" y="30" width="44" height="60" rx="6" class="f-card2 k-ink" stroke-width="3"/><rect x="110" y="30" width="44" height="60" rx="6" class="f-card2 k-ink" stroke-width="3"/><path d="M54 50h30V36l22 24-22 24V70H54Z" class="f-heat"/></symbol>
<symbol id="ic-temp" viewBox="0 0 160 120"><rect x="66" y="6" width="28" height="84" rx="14" class="f-card2 k-ink" stroke-width="3"/><rect x="74" y="36" width="12" height="62" class="f-temp"/><circle cx="80" cy="98" r="17" class="f-temp k-ink" stroke-width="3"/><path d="M100 26h18M100 46h12M100 66h18" class="k-ink" stroke-width="4" stroke-linecap="round"/></symbol>
<symbol id="ic-te" viewBox="0 0 160 120"><circle cx="36" cy="40" r="13" class="f-e"/><circle cx="80" cy="24" r="13" class="f-e"/><circle cx="124" cy="44" r="13" class="f-e"/><path d="M14 46h-10M58 30h-12M102 50h-12" class="k-e" stroke-width="5" stroke-linecap="round"/><rect x="8" y="78" width="144" height="30" rx="6" class="f-e"/></symbol>
<symbol id="ic-sys" viewBox="0 0 160 120"><rect x="28" y="16" width="104" height="88" rx="16" fill="none" class="k-ink" stroke-width="4" stroke-dasharray="11 8"/><rect x="52" y="54" width="24" height="24" class="f-card2 k-ink" stroke-width="3"/><rect x="82" y="62" width="24" height="24" class="f-card2 k-ink" stroke-width="3"/><rect x="66" y="34" width="22" height="22" class="f-card2 k-ink" stroke-width="3"/></symbol>
<symbol id="ic-surr" viewBox="0 0 160 120"><path d="M44 22h72l-10 88H54Z" class="f-card2 k-ink" stroke-width="3" stroke-linejoin="round"/><rect x="62" y="72" width="36" height="28" rx="6" fill="none" class="k-ink" stroke-width="3" stroke-dasharray="7 5"/><path d="M8 40q8-8 16 0t16 0M120 40q8-8 16 0t16 0M8 80q8-8 16 0t16 0M120 80q8-8 16 0t16 0" fill="none" class="k-muted" stroke-width="4" stroke-linecap="round"/></symbol>
<symbol id="ic-eq" viewBox="0 0 160 120"><rect x="14" y="30" width="66" height="64" rx="6" class="f-card2 k-ink" stroke-width="3"/><rect x="80" y="30" width="66" height="64" rx="6" class="f-card2 k-ink" stroke-width="3"/><path d="M60 46h28v-8l14 12-14 12v-8H60ZM100 78H72v8L58 74l14-12v8h28Z" class="f-e"/><path d="M60 10h40M60 20h40" class="k-ink" stroke-width="5" stroke-linecap="round"/></symbol>
<symbol id="ic-joule" viewBox="0 0 160 120"><rect x="34" y="10" width="92" height="100" rx="18" class="f-card2 k-ink" stroke-width="3"/><text x="80" y="84" text-anchor="middle" font-size="70" font-weight="700" class="f-ink">J</text></symbol>
<symbol id="ic-cal" viewBox="0 0 160 120"><path d="M8 30l12 10-12 10 12 10-12 10 12 10-12 10h144l-12-10 12-10-12-10 12-10-12-10 12-10-12-10Z" class="f-card2 k-ink" stroke-width="3" stroke-linejoin="round"/><rect x="40" y="38" width="80" height="44" rx="8" class="f-card k-chem" stroke-width="4"/><text x="80" y="70" text-anchor="middle" font-size="28" font-weight="700" class="f-chem">Cal</text></symbol>
<symbol id="ic-m1" viewBox="0 0 160 120"><rect x="20" y="8" width="24" height="76" rx="12" class="f-card2 k-ink" stroke-width="3"/><rect x="27" y="34" width="10" height="56" class="f-temp"/><circle cx="32" cy="96" r="15" class="f-temp k-ink" stroke-width="3"/><path d="M62 50h50V34l30 28-30 28V74H62Z" class="f-heat"/></symbol>
<symbol id="ic-m2" viewBox="0 0 160 120"><rect x="6" y="34" width="34" height="52" rx="8" class="f-card2 k-ink" stroke-width="3"/><rect x="44" y="34" width="34" height="52" rx="8" class="f-card2 k-ink" stroke-width="3"/><rect x="82" y="34" width="34" height="52" rx="8" class="f-card2 k-ink" stroke-width="3"/><rect x="120" y="34" width="34" height="52" rx="8" class="f-card2 k-ink" stroke-width="3"/><text x="23" y="71" text-anchor="middle" font-size="30" font-weight="700" class="f-ink">0</text><text x="61" y="71" text-anchor="middle" font-size="30" font-weight="700" class="f-ink">1</text><text x="99" y="71" text-anchor="middle" font-size="30" font-weight="700" class="f-ink">2</text><text x="137" y="71" text-anchor="middle" font-size="30" font-weight="700" class="f-ink">3</text></symbol>
<symbol id="ic-m3" viewBox="0 0 160 120"><rect x="6" y="40" width="56" height="40" class="f-chem"/><path d="M62 40h44v-12l26 22-26 22V60H62Z" class="f-heat"/><path d="M62 60h30v10l20 18-20 18v-8H62Z" class="f-heat"/><rect x="108" y="6" width="44" height="26" rx="6" class="f-elec"/></symbol>
</defs></svg>'''
S = []
DQ1, DQ2, DQ3 = 'Heat flows on its own from hot to cold.', 'How does an air conditioner push heat from a cool house into hotter air?', 'And what does it cost?'
DQ = [DQ1, DQ2, DQ3]
reg(' '.join(DQ), 'the driving question')
DQREAD = '"Heat flows on its own from hot to cold. How does an air conditioner push heat out of a cool house into the hotter air outside, and what does it cost?"'
OPENER = '"On a 100 °F Texas afternoon, an air conditioner keeps a house at 75 °F. Leave a window open and the room warms, because heat flows on its own from the hot outdoors to the cooler room. The air conditioner does the opposite: it moves heat out of the cool house and releases it into the hotter air outside. It only does this while it runs on electricity."'
# ---------- 1 cover
S.append(slide('s01','t-cover','Energy, heat and the four laws','Lesson 10.1','Reading §10.1',f'''    <div class="card dq reg"><p class="tag">Driving question</p>{''.join(f'<p>{x}</p>' for x in DQ)}</div>
    <div class="r800">
      <div class="key">{use('ic-next','Next button',vb='0 0 120 100')}<b>Next</b><span>next step</span></div>
      <div class="key">{use('ic-back','Back button',vb='0 0 120 100')}<b>Back</b><span>one step back</span></div>
      <div class="key">{use('ic-blank','Blank button',vb='0 0 120 100')}<b>Blank</b><span>zoom part by part<br>twice fast: blank</span></div>
      <div class="key">{use('ic-start','Start button',vb='0 0 120 100')}<b>Start</b><span>full screen</span></div>
    </div>''',
 '<b>Driving question.</b> The page\'s and the blueprint\'s question, ' + DQREAD + ' (two sentences, the second 25 words), is shown in three sentences of 14 words or fewer (plan section 5). The thread "Heat flows on its own from hot to cold." is its first sentence, slide 7\'s answer line, slide 13\'s closing line and the exit ticket\'s first starter. Slide 3 shows the scene; slides 17 and 18 answer it; the exit ticket (slide 24) argues it. '
 '<b>Periods.</b> Two periods. Period 1 is slides 1 to 13 (about 42 minutes by the frame minutes): the hook and the launch, heat, temperature and thermal energy, heat flowing from hot to cold, system and surroundings, joules and Calories, thermal equilibrium and the zeroth law, the first law, and the one-picture summary. '
 'Period 2 is slides 14 to 26 (about 42 minutes): the warm-up, the second law, engines, the air conditioner\'s account, I do, we do, you do, the third law, the checkpoints, the predictions and the exit ticket, the rating and Next; then the missions. '
 '<b>Order.</b> Unit 10: 10.1 heat and the four laws; 10.2 specific heat; 10.3 calorimetry; 10.4 exothermic and endothermic; 10.5 thermochemical equations. '
 '<b>Left out on purpose.</b> q = mcΔT is Lesson 10.2 (the blocks\' joules are the model\'s, not computed on screen); exothermic and endothermic are Lesson 10.4. The Kelvin scale and absolute zero are Unit 7\'s words, recalled on slide 19. '
 '<b>No lab in 10.1</b>, so no safety card; the hand warmer is an iron hand warmer, shown, not handled. '
 '<b>Color code</b> (set by this deck, slide 5): heat is a red-orange arrow, temperature a teal thermometer or chip, thermal energy violet bars and dots, electrical energy a brown-gold arrow, chemical energy a green bar. Hot and cold are words and numbers, never a fill color. '
 '<b>Models.</b> The blocks\' 1,347 J and the 3 : 1 air conditioner are the page\'s models, captioned as models ("A model unit, not a rating"); the engine\'s and the accounts\' arrow widths are schematic. '
 '<b>Sources</b> (the page\'s): OpenStax Chemistry 2e (5.1, 16.3); the U.S. Department of Energy, Fact of the Week #1044 (car fuel energy); Deppner and others, 2021 (the 38 pK record, a drop tower in Bremen, Germany); the Texas state climate records (Seymour 1936, Monahans 1994, Tulia 1899, Seminole 1933); IAU 2015 Resolution B3 (the Sun\'s 5,772 K). '
 '<b>Clicker.</b> Logitech R800: Next = PageDown, Back = PageUp (while zoomed: exit the zoom), Start/stop = F5 then Escape, Blank = period. Blank zooms one part of the slide per press, the picture first; '
 'the press after the last part exits; two fast presses on an unzoomed slide blank the screen. Mouse: click an option to mark it right or wrong; click the slide number or the section label for the slide list. '
 'Laptop: N notes, O overview, T theme, Ctrl+P run-sheet.',
 [dict(note='Two periods. Read the driving question aloud; students copy it. Show the four clicker buttons once, so a zoom or a blank screen is on purpose.')]))
# ---------- 2 hook: a hot pan and iced tea (the reading's own pair, §10.1.4; no numbers)
HL = [('A hot pan cools on the counter. Iced tea sits out in August.', 'the pan and the tea'), ('Wait an hour. What happens to each one?', 'predict'),
      ('Both end at the temperature of the air around them.', 'an hour later'), ('Will the tea ever turn icy again on its own?', 'predict'),
      ('No one has ever seen that happen.', 'the answer')]
S.append(slide('s02','t-hook','A hot pan and iced tea','Hook','Reading §10.1.4 (everyday examples)',f'''    {sim('s02-sim','counter','A drawing of two scenes side by side: a hot pan with steam on a kitchen counter, its chip reading hot, and a glass of iced tea with ice cubes on a picnic table in August, its chip reading icy; then heat arrows from the pan into the kitchen air and from the August air into the glass, and both chips read air temperature; then a dashed arrow from the glass back to icy, crossed out.')}
    <div class="stack card band hb" id="s02-band">
''' + '\n'.join(f'      <p class="line" id="s02-l{k}" data-label={js(l)}>{t}</p>' for k, (t, l) in enumerate(HL)) + '''
      <div class="anl" id="s02-an" data-label="a kitchen puzzle"><p class="tag">A kitchen puzzle</p><p class="anlt">Something moves between them, one way only. What moves? And why only one way?</p></div>
    </div>''',
 'No numbers: the reading gives none for this scene (plan call 5). The reading\'s own pair, §10.1.4: "A glass of iced tea on a picnic table in August warms up, and a hot pan on the counter cools down. No one has ever seen heat flow on its own from a cooler object into a hotter one." '
 'The predictions are easy on purpose: an entry for every student. Collect words or sketches; do not judge. Slides 7 and 15 answer the puzzle. '
 'Listen for "the cold goes into the air" and "the tea gets the air\'s heat"; keep both for slide 7 (' + mis(2) + ')',
 [dict(show='s02-l0',stage='s02-sim:still',focus='s02-sim',note='A hot pan cools on the counter. Iced tea sits out on a picnic table in August. Ask: which one is hot, which one is cold?'),
  dict(hide='s02-l0',show='s02-l1',note='Prediction: wait an hour. What happens to each one? Students say or sketch it. Collect three answers; do not judge.'),
  dict(hide='s02-l1',show='s02-l2',stage='s02-sim:later',note='An hour later both end at the temperature of the air around them: the chips read air temperature. The arrows are heat, the code\'s red-orange arrow. The prediction\'s answer.'),
  dict(hide='s02-l2',show='s02-l3',note='Prediction: will the tea ever turn icy again on its own? Hands up for yes, then no.'),
  dict(hide='s02-l3',show='s02-l4',stage='s02-sim:never',note='No one has ever seen that happen: the dashed arrow back to icy is crossed out. Heat flows on its own only one way.'),
  dict(hide='s02-l4',show='s02-an',note='A kitchen puzzle: something moves between them, one way only. What moves? And why only one way? Leave it open; slide 7 answers what moves, slide 15 why only one way. Listen for "the cold goes into the air" (misconception 2).')]))
# ---------- 3 launch: a cool house on a 100 °F day
LL = [('A Texas afternoon: 100 °F outside, 75 °F inside.', 'the afternoon'), ('Open a window. Which way will heat flow?', 'predict'),
      ('Leave a window open: heat flows in on its own. The room warms.', 'the window open'), ('Close it and switch the air conditioner on. Where does the heat go?', 'predict'),
      ('It moves heat out of the cool house, into hotter air.', 'the unit on'), ('It does this only while it runs on electricity.', 'the cost')]
S.append(slide('s03','t-launch','A cool house on a 100 °F day','Launch','Reading §10.1 opener',f'''    {sim('s03-sim','house','A drawing of a house on a Texas afternoon, its chip reading 75 degrees Fahrenheit inside, the outdoors shaded with its chip reading 100 degrees Fahrenheit, an air conditioner\'s outdoor unit on a pad with a power line; then the window opens and three heat arrows flow in; then the window shuts, the unit runs, a heat arrow carries heat removed from the house to the unit, an electrical arrow runs along the power line, and a wider heat arrow carries heat released into the outdoor air.')}
    <div class="card band fband hb" id="s03-band"><div class="stack">
''' + '\n'.join(f'      <p class="line" id="s03-l{k}" data-label={js(l)}>{t}</p>' for k, (t, l) in enumerate(LL)) + f'''
    </div></div>
    <div class="card dq reg" id="s03-dq" data-label="driving question">{''.join(f'<p>{x}</p>' for x in DQ)}</div>
    <div class="qrow" id="s03-st" data-label="write 60 s"><div><ol class="frames"><li>I think the air conditioner can push heat out because {GAP}.</li></ol>{bank(["electricity","heat","hot","cool","outside"])}</div><div class="timer"></div></div>
    <div class="card" id="s03-hold" data-label="keep your idea"><p class="big">Keep your idea: we answer it on slide 18.</p></div>''',
 'The page\'s opener (L1113): ' + OPENER + ' Its illustration\'s caption: "Heat flows on its own from hot to cold. The outdoor unit moves heat the other way, out of the cool house into hotter air, and it runs on electricity." '
 'The house is the deck\'s drawing; the arrows follow the color code: every heat arrow red-orange (heat removed and heat released are the same color), the electrical arrow brown-gold along the power line. The 3 : 1 model comes on slide 17. '
 'The starter and the bank hint without answering; do not resolve the question here. Collect the ideas: slides 17, 18 and 24 revisit them.',
 [dict(show=['s03-sim','s03-band','s03-l0'],stage='s03-sim:day',focus='s03-sim',note='A Texas afternoon: 100 °F outside, 75 °F inside. The teal chips are temperatures. The outdoor unit sits on its pad; the power line runs to it.'),
  dict(hide='s03-l0',show='s03-l1',note='Prediction: open a window. Which way will heat flow? Hands up for in, out, neither. Collect three answers.'),
  dict(hide='s03-l1',show='s03-l2',stage='s03-sim:open',note='Leave a window open: heat flows in on its own, from the hot outdoors to the cooler room. The room warms. The prediction\'s answer.'),
  dict(hide='s03-l2',show='s03-l3',note='Prediction: close it and switch the air conditioner on. Where does the heat go? Students write one idea.'),
  dict(hide='s03-l3',show='s03-l4',stage='s03-sim:on',note='It moves heat out of the cool house, into hotter air: heat removed from inside, heat released outdoors, the "wrong" way. Ask: is that allowed?'),
  dict(hide='s03-l4',show='s03-l5',note='It does this only while it runs on electricity: the brown-gold arrow along the power line. That is the cost in the driving question.'),
  dict(hide=['s03-sim','s03-band'],show='s03-dq',note='Read the driving question. Students copy it at the top of the notebook page.'),
  dict(show='s03-st',timer=60,note='Sixty seconds with the starter and the word bank. Collect two answers; do not correct. Listen for "it makes cold" and "it pumps cold air in" (misconception 2).'),
  dict(show='s03-hold',note='The timer\'s end. Keep your idea: we answer it on slide 18 (and slide 17 builds the account first). The exit ticket on slide 24 returns to it.')]))
# ---------- 4 predict now (the anticipation guide ag1, ag4, ag5 as A, B or C; the deck's options)
def pq(p, n, q, opts, lab, col):
    o = ''.join(f'<li class="opt"><b>{l}</b><span>{t}</span></li>' for l, t in zip('ABC', opts))
    qs = ''.join(f'<p class="q">{x}</p>' for x in q)
    return f'      <div class="card check" id="{p}" data-label="{lab}" data-mode="pick"><p class="tag">Question {n}</p>{qs}<ol class="opts{" col1" if col else ""}" data-lay="{"col" if col else "row"}">{o}</ol></div>'
Q1 = ['Heat and temperature: are they two words for the same thing?']
Q2 = ['A car burns fuel. Where does most of the fuel\'s energy end up?']
Q3 = ['Could good enough equipment cool matter to exactly 0 K?']
QO1 = ['Yes, they mean the same.', 'No: temperature is how hot; heat is energy moving.', 'No: heat is how hot; temperature is energy.']
QO2 = ['It is used up.', 'It moves the car.', 'It warms the engine, exhaust and air.']
QO3 = ['No: only closer and closer.', 'Yes, with good enough equipment.', 'It already has, in a lab.']
S.append(slide('s04','t-routine pn','Predict now','Predict','Reading §10.1 Before you read',f'''    <div class="scale lbl"><span>A = 1 finger</span><span>B = 2 fingers</span><span>C = 3 fingers</span></div>
    <div class="pnq">
      <div class="stack top">
{pq('s04-q1',1,Q1,QO1,'question 1',True)}
{pq('s04-q2',2,Q2,QO2,'question 2',True)}
{pq('s04-q3',3,Q3,QO3,'question 3',True)}
      </div>
    </div>''',
 'No answers on this slide. Students keep their letters; slide 24 returns all three answers. The questions are the anticipation guide\'s ag1 ("Heat and temperature are two words for the same thing."), ag4 ("A car engine uses up most of the energy in its fuel.") and ag5 ("With good enough equipment, matter could be cooled to exactly 0 K.") as A, B or C, one per period\'s big idea; the options are the deck\'s own (the guide has statements only). '
 'ag2 ("An ice cube cools a drink by giving its cold to the drink.") is slide 7\'s subject; ag3 ("A thermometer reads its own temperature.") is slide 10\'s prediction.',
 [dict(show='s04-q1',note='Hands up: one finger A, two B, three C. Count and write the counts on the board. Do not react. A mouse click on an option only highlights it; there is no grading on this slide. Listen for "they mean the same" (misconception 1).'),
  dict(hide='s04-q1',show='s04-q2',note='Count hands. Option A is a wrong idea on purpose: listen for "it burns up" (misconception 4).'),
  dict(hide='s04-q2',show='s04-q3',note='Count hands. Listen for "with good enough equipment" (misconception 6). Keep the three counts for slide 24.')]))
# ---------- 5 targets and words
W = [('ic-heat','heat','calor','Energy that moves because two temperatures differ.','two blocks with a heat arrow from one to the other'),
     ('ic-temp','temperature','temperatura','How hot or cold a sample is.','a thermometer'),
     ('ic-te','thermal energy','energía térmica',"The energy of the particles' random motion.",'three moving particles over a thermal-energy bar'),
     ('ic-sys','system','sistema','The part being studied.','a dashed boundary around three salt crystals'),
     ('ic-surr','surroundings','alrededores','Everything else that can exchange energy with the system.','a cup with a dashed boundary inside it and air around it'),
     ('ic-eq','thermal equilibrium','equilibrio térmico','One temperature, so no net heat flows.','two blocks in contact with equal arrows each way'),
     ('ic-joule','joule','julio','The SI unit of energy, J.','the letter J in a box'),
     ('ic-cal','calorie','caloría','Exactly 4.184 J. A food Calorie is 1,000 calories.','a food wrapper with a Calorie label')]
wcs = [f'        <div class="wcard" id="s05-w{k+1}">{use(i,"Icon: "+d)}<p class="t">{t}</p><p class="es">{es}</p><p class="m">{m}</p></div>' for k,(i,t,es,m,d) in enumerate(W)]
# the I-can lines (plan section 5, cut to the 35-word budget: 39 words as printed; see the report)
ICAN = [('10.1.1','tell heat, temperature and thermal energy apart. Name the system; change units.'),('10.1.2','explain thermal equilibrium and why thermometers work.'),
        ('10.1.3','account for every joule a system releases.'),('10.1.4','explain the second and third laws: heat, engines, 0 K.')]
assert sum(words(b) for a, b in ICAN) <= 35
LAWS = [('zeroth law','ley cero'),('first law','primera ley'),('second law','segunda ley'),('third law','tercera ley')]
# the legend, five entries word for word (plan section 3; B5), with their swatches: a --heat arrow, a --temp thermometer chip, an --e bar
# with three dots, an --elec arrow, a --chem bar
SW = '<svg class="sw" viewBox="0 0 {w} 46" aria-hidden="true">{b}</svg>'
LEGEND = [('heat (q): energy on the move', SW.format(w=96, b='<path d="M4 15h60V3l28 20-28 20V31H4Z" class="f-heat"/>')),
          ('temperature (T)', SW.format(w=96, b='<rect x="2" y="3" width="92" height="40" rx="12" class="f-card2 k-temp" stroke-width="3"/><rect x="40" y="9" width="12" height="24" rx="6" class="f-card k-ink" stroke-width="2"/><circle cx="46" cy="34" r="7" class="f-temp k-ink" stroke-width="2"/><rect x="43.5" y="18" width="5" height="12" class="f-temp"/>')),
          ('thermal energy (particle motion)', SW.format(w=96, b='<circle cx="18" cy="11" r="8" class="f-e"/><circle cx="48" cy="9" r="8" class="f-e"/><circle cx="78" cy="12" r="8" class="f-e"/><rect x="2" y="26" width="92" height="18" rx="4" class="f-e"/>')),
          ('electrical energy', SW.format(w=96, b='<path d="M4 15h60V3l28 20-28 20V31H4Z" class="f-elec"/>')),
          ('chemical energy (fuel, food)', SW.format(w=96, b='<rect x="2" y="9" width="92" height="28" rx="4" class="f-chem"/>'))]
S.append(slide('s05','t-words','Targets and words','Targets','Reading §10.1 Vocabulary',f'''    <div class="stack">
      <div class="card" id="s05-ican" data-label="targets"><p class="tag">I can</p><ul class="ican">
''' + '\n'.join(f'        <li><b>{a}</b><span>{b}</span></li>' for a, b in ICAN) + f'''</ul></div>
      <div class="words w4" id="s05-wa" data-label="words 1 to 4">
{chr(10).join(wcs[:4])}
      </div>
      <div class="words w4" id="s05-wb" data-label="words 5 to 8">
{chr(10).join(wcs[4:])}
      </div>
      <div class="card laws" id="s05-laws" data-label="the four laws"><p class="tag">The four laws of thermodynamics</p><ul class="lawl">''' + ''.join(f'<li><span class="ln">{a}</span><span class="es">{b}</span></li>' for a, b in LAWS) + f'''</ul><p class="es lawf">de la termodinámica</p></div>
    </div>
    <div class="legend" id="s05-leg" data-label="color code">''' + ''.join(f'<span>{s}{t}</span>' for t, s in LEGEND) + '''</div>''',
 'The Unit 10 color code, set by this lesson (plan section 3; recorded in docs/handoff-10-1.md for 10.2 to 10.5), the five legend entries word for word: heat (q), energy on the move, is always an arrow, red-orange, its width in proportion to the amount; temperature (T) is teal, the thermometer and every temperature chip; thermal energy, the particles\' motion, is violet (lilac in the dark theme), the bars, the dots and their trails; electrical energy is brown-gold, the arrow along a power line; chemical energy, in fuel and food, is green. Three different shapes for heat, temperature and thermal energy, because the lesson\'s first misconception is that heat and temperature are the same. No object is ever tinted hot or cold. '
 'Neutral, with no legend entry: motion and work are dark arrows; the system\'s boundary is a dashed dark line; the surroundings are named in gray. '
 'The eight words are the glossary\'s, each meaning cut to 14 words or fewer; the four laws\' Spanish names are the glossary\'s too. '
 'The Kelvin scale (escala Kelvin) and absolute zero (cero absoluto) are Unit 7\'s words: slide 19 recalls them. The Honors vocabulary waits for the notes of slides 15 and 19.',
 [dict(show='s05-ican',note='Read the four targets. Students copy 10.1.1 to 10.1.4. They rate themselves on slide 25.'),
  dict(hide='s05-ican',show='s05-wa',note='Choral reading: English term, then the Spanish cognate. Heat, calor: energy that moves because two temperatures differ. Temperature, temperatura: how hot or cold a sample is. Thermal energy, energía térmica: the energy of the particles\' random motion. System, sistema: the part being studied.'),
  dict(hide='s05-wa',show='s05-wb',note='Surroundings, alrededores: everything else that can exchange energy with the system. Thermal equilibrium, equilibrio térmico: one temperature, so no net heat flows. Joule, julio: the SI unit of energy. Calorie, caloría: exactly 4.184 J; a food Calorie is 1,000 calories.'),
  dict(hide='s05-wb',show=['s05-laws','s05-leg'],note='The four laws of thermodynamics, in Spanish: ley cero, primera ley, segunda ley, tercera ley de la termodinámica. Then the color code: heat an arrow, temperature teal, thermal energy violet, electrical energy brown-gold, chemical energy green. Hot and cold are never a color.')]))
# ---------- 6 a mug and a bathtub (wide; the check alone as the prediction; the answer; the rule card covers it; inside, count, energy)
S.append(slide('s06','t-concept wide','A mug and a bathtub','Thermal energy','Reading §10.1.1',f'''    {sim('s06-sim','tubmug','A drawing of a mug of coffee, its chip reading 80 degrees Celsius, and a bathtub of water, its chip reading 40 degrees Celsius, drawn to one scale; then a round close-up above each shows twelve moving particles, the coffee\'s a little faster on average; then a ghost of the mug inside the tub; then a short thermal-energy bar under the mug and a long one under the tub, marked far more.')}
{band('s06-row','b10',caps('s06',[('A mug of coffee at 80 °C. A bathtub of water at 40 °C.','the mug and the tub'),("Close up: the coffee's particles move a little faster on average.",'close up'),
  ('But the tub holds hundreds of times as much water.','how much water'),('So the cooler tub holds far more thermal energy.','the answer picture')]))}
{cover('s06-cq',check('s06',['A bathtub at 40 °C, a mug of coffee at 80 °C.','Which holds more thermal energy?'],['The mug, because it is hotter.','The bathtub, though it is cooler.','Both hold the same heat: both are water.'],True,
  'Thermal energy also counts how many particles there are.','B',["The mug's particles move faster, but there are far fewer of them.",'Correct. Thermal energy counts every particle, and the tub holds far more water.','Objects do not hold heat. Heat is energy moving between objects.']),'check','pcover pchk')}
{cover('s06-cv',rulecard('s06-rule',['Temperature: how hot or cold a thing is.','It tracks the average kinetic energy of the particles.','Thermal energy: the energy of all their random motion.']),'rule')}''',
 '§10.1.1, Heat, temperature and thermal energy. The reading: "The particles of every sample are always moving at random, and the kinetic energy of that motion is its thermal energy. Temperature measures how hot or cold the sample is; as Unit 7 showed for gases, it tracks the average kinetic energy of the particles. Thermal energy also depends on how many particles there are. A bathtub of water at 40 °C is cooler than a mug of coffee at 80 °C, yet it holds far more thermal energy, because it holds hundreds of times as much water." '
 'The check is the bank\'s u101-r1, cut to three options and to the 35-word budget; the bank\'s full stem: "A bathtub of water at 40 °C and a mug of coffee at 80 °C sit in the same room. Which statement is correct?"; its options: "The bathtub holds more thermal energy, though it is cooler." (right) / "The mug holds more thermal energy, because it is hotter." / "Both hold the same heat, because both are water." / "The bathtub holds more cold, so it is cooler." (left out: it says cold is held). '
 'The plan\'s stem and options: "A bathtub at 40 °C and a mug of coffee at 80 °C share a room." "Which is correct?" (A The mug holds more thermal energy, because it is hotter. / B The bathtub holds more thermal energy, though it is cooler. / C Both hold the same heat, because both are water.). '
 'The picture is the deck\'s: the mug and the tub at one scale; the close-ups\' trails differ by √(353.15 K ÷ 313.15 K) = 1.062 (the average speed goes as the square root of the kelvin temperature); no count of water is drawn: the reading says only "hundreds of times". ' + mis(3),
 [dict(show=['s06-sim','s06-row','s06-p0'],stage='s06-sim:still',focus='s06-sim',note='§10.1.1, Heat, temperature and thermal energy. A mug of coffee at 80 °C and a bathtub of water at 40 °C, drawn to one scale. The chips are temperatures (teal).'),
  dict(hide=['s06-sim','s06-row'],show=['s06-cq','s06-check'],note='The check is the prediction: which holds more thermal energy? Hands up for A, B or C. Listen for "the mug, it is hotter" (misconception 3).'),
  ansframe('s06','B',ans_note('B','the bathtub holds more thermal energy, though it is cooler. Thermal energy also counts how many particles there are, and the tub holds far more water.',[('A','the mug, because it is hotter',"the mug's particles move faster on average, but there are far fewer of them; thermal energy depends on both."),('C','both hold the same heat','objects do not hold heat; heat is energy moving between objects at different temperatures.')])),
  dict(hide='s06-cq',show=['s06-cv','s06-rule'],note='Students copy the rule card. Temperature: how hot or cold a thing is; it tracks the average kinetic energy of the particles. Thermal energy: the energy of all their random motion. Unit 7 met the second sentence for gases.'),
  dict(hide='s06-cv',show=['s06-sim','s06-row','s06-p1'],stage='s06-sim:inside',focus='s06-sim',note='Close up: the coffee\'s particles move a little faster on average: their trails are about 6% longer (the square root of 353.15 K ÷ 313.15 K). Higher temperature, faster particles on average.'),
  dict(show='s06-p2',stage='s06-sim:count',note='But the tub holds hundreds of times as much water: the ghost mug inside the tub. The reading gives no exact number, so the picture gives none.'),
  dict(show='s06-p3',stage='s06-sim:energy',note='So the cooler tub holds far more thermal energy: the violet bars. The bars are not to scale. The answer\'s picture.')]))
# ---------- 7 two blocks in contact (wide b20; apart, touch; the check alone; the answer; the rule card; flow; two cards)
S.append(slide('s07','t-concept wide','Two blocks in contact','Heat','Reading §10.1.1',f'''    {sim('s07-sim','blocks','A drawing of two 100 gram iron blocks on a bench, A with its chip reading 80 degrees Celsius and B with its chip reading 20 degrees Celsius, apart; then they slide together; then a heat arrow from A to B that thins as the chips count to 50 and 50 degrees Celsius.')}
{band('s07-row','b20',caps('s07',[('Two iron blocks: A at 80 °C, B at 20 °C.','the blocks'),('Now they touch. Nothing else is added.','they touch'),
  ('Heat flows from A to B until both reach 50 °C.','the answer picture')]))}
{cover('s07-cq',check('s07',['Block A is at 80 °C and block B at 20 °C. They touch.','What moves, and which way?'],['Cold moves from B into A.','Heat moves from B into A.','Heat moves from A into B.'],True,
  'Heat flows on its own from hot to cold.','C',['Nothing called cold ever flows. Only energy moves, as heat.','On its own, heat flows from hotter to cooler. A is hotter.','Correct. Heat flows on its own from the hotter block to the cooler one.']),'check','pcover pchk')}
{cover('s07-cv',rulecard('s07-rule',['Heat (q): energy moving because two temperatures differ.','On its own, it flows only from hotter to cooler.','Nothing called cold ever flows.']),'rule')}
{cover('s07-cv2',card('s07-c1','An ice cube','An ice cube cools a drink: heat flows from the drink into the ice.','the ice cube'),'card')}
{cover('s07-cv3',card('s07-c2','Thermal energy and heat','An object holds thermal energy. Heat is thermal energy on the move.','thermal energy and heat'),'card')}''',
 '§10.1.1, Heat, temperature and thermal energy. The reading: "Heat, symbol q, is energy transferred because two objects are at different temperatures. On its own, heat flows only from the hotter object to the cooler one, and it keeps flowing until their temperatures are equal. An object does not contain heat; it contains thermal energy, and heat is thermal energy on the move. Nothing called "cold" ever flows: an ice cube cools a drink because heat flows out of the drink into the ice." '
 'The blocks are the page\'s model (U2.u10Blocks, "Equal blocks"): 100 g of iron each, A at 80 °C and B at 20 °C; they settle at 50 °C. The arrow\'s width is in proportion to the temperature difference; time is not to scale. The thread, "Heat flows on its own from hot to cold.", is the answer line. '
 'The check is the deck\'s own (plan call 3), from §10.1.1 and the anticipation guide\'s ag2 ("An ice cube cools a drink by giving its cold to the drink."), asked as the prediction. Slide 2\'s puzzle (what moves?) is answered here. ' + mis(1) + ' ' + mis(2),
 [dict(show=['s07-sim','s07-row','s07-p0'],stage='s07-sim:apart',focus='s07-sim',note='§10.1.1. Two iron blocks, 100 g each: A at 80 °C, B at 20 °C. The page\'s model. The chips are temperatures.'),
  dict(show='s07-p1',stage='s07-sim:touch',note='Now they touch. Nothing else is added: no flame, no ice. Ask: will anything change?'),
  dict(hide=['s07-sim','s07-row'],show=['s07-cq','s07-check'],note='The check is the prediction: what moves, and which way? Hands up for A, B or C. Listen for "the cold moves into A" (misconception 2).'),
  ansframe('s07','C',ans_note('C','heat moves from A into B. Heat flows on its own from hot to cold: from the hotter block to the cooler one.',[('A','cold moves from B into A','nothing called cold ever flows; only energy moves, as heat.'),('B','heat moves from B into A','on its own, heat flows from hotter to cooler, and A is hotter.')])),
  dict(hide='s07-cq',show=['s07-cv','s07-rule'],note='Students copy the rule card. Heat, symbol q: energy moving because two temperatures differ. On its own it flows only from hotter to cooler. Nothing called cold ever flows.'),
  dict(hide='s07-cv',show=['s07-sim','s07-row','s07-p2'],stage='s07-sim:flow',focus='s07-sim',note='The answer\'s picture: heat flows from A to B until both reach 50 °C. As it plays, the arrow thins while A cools and B warms; at rest no arrow is left. Time is not to scale.'),
  dict(hide=['s07-sim','s07-row'],show=['s07-cv2','s07-c1'],note='An ice cube cools a drink: heat flows out of the drink into the ice. The ice gives nothing called cold (misconception 2; the anticipation guide\'s ag2).'),
  dict(hide='s07-cv2',show=['s07-cv3','s07-c2'],note='An object holds thermal energy. Heat is thermal energy on the move. So we never say an object holds heat (misconception 1).')]))
# ---------- 8 system and surroundings (wide b20; the check alone as the prediction; the rule card; system, surr, heat)
S.append(slide('s08','t-concept wide','System and surroundings','System','Reading §10.1.1',f'''    {sim('s08-sim','cup','A drawing of a foam cup of water with salt crystals dissolving at the bottom, the water\'s chip reading slightly colder; then a dashed boundary around the dissolving salt with the chip system, the dissolving salt; then the labels water, cup and air with the chip surroundings; then two heat arrows from the water into the salt.')}
{band('s08-row','b20',caps('s08',[('Salt dissolves in a cup of water. The water gets slightly colder.','the cup'),('The system: the dissolving salt.','the system'),
  ('The surroundings: the water, the cup and the air.','the surroundings'),("Heat flows from the water into the system. The water's temperature drop shows it.",'the heat')]))}
{cover('s08-cq',check('s08',['Salt dissolves in a cup of water. The water gets slightly colder.','What is the system?'],['The dissolving salt','The water in the cup','The cup and the air around it'],True,
  'The system is the part being studied.','A',['Correct. The system is the part being studied: the substance that changes.',"The water is part of the surroundings. Its temperature change is the evidence.",'Those are part of the surroundings, with the water.']),'check','pcover pchk')}
{cover('s08-cv',rulecard('s08-rule',['System: the part being studied. It is usually what is changing.','Surroundings: everything else that can exchange energy with it.']),'rule')}''',
 '§10.1.1, System, surroundings and units. The reading: "To follow energy, chemists split the world in two. The system is the part being studied, usually the substances that are changing. The surroundings are everything else that can exchange energy with it: the water around a reaction, the cup, the air. When salt dissolves in a cup of water, the dissolving salt is the system and the water is part of the surroundings." '
 'The check is the bank\'s u101-r2, cut to three options; the bank\'s full stem: "A spoonful of salt dissolves in a cup of water, and the water gets slightly colder. What is the system?"; its options: "The dissolving salt" (right) / "The water in the cup" / "The cup and the air around it" / "Everything in the kitchen". '
 'The boundary is a dashed dark line (the code\'s neutral); the surroundings are named in gray. Lesson 10.4 names this kind of change; today only the system and the direction of the heat matter.',
 [dict(show=['s08-sim','s08-row','s08-p0'],stage='s08-sim:still',focus='s08-sim',note='§10.1.1, System, surroundings and units. Salt dissolves in a cup of water. The water gets slightly colder: the teal chip.'),
  dict(hide=['s08-sim','s08-row'],show=['s08-cq','s08-check'],note='The check is the prediction: what is the system? Hands up for A, B or C. Listen for "the water, because it changed temperature".'),
  ansframe('s08','A',ans_note('A','the dissolving salt. The system is the part being studied: the substance that changes. The water, the cup and the air are the surroundings.',[('B','the water in the cup','the water is part of the surroundings; its temperature change is how we detect the energy the system took in.'),('C','the cup and the air around it','those are part of the surroundings, with the water.')])),
  dict(hide='s08-cq',show=['s08-cv','s08-rule'],note='Students copy the rule card. System: the part being studied, usually what is changing. Surroundings: everything else that can exchange energy with it.'),
  dict(hide='s08-cv',show=['s08-sim','s08-row','s08-p1'],stage='s08-sim:system',focus='s08-sim',note='The system: the dissolving salt, inside the dashed boundary.'),
  dict(show='s08-p2',stage='s08-sim:surr',note='The surroundings: the water, the cup and the air, named in gray.'),
  dict(show='s08-p3',stage='s08-sim:heat',note='Heat flows from the water into the system, across the boundary. The water\'s temperature drop shows the energy the system took in.')]))
# ---------- 9 joules and Calories (wide b10; the rule card first; label; the Watch covers the picture, one step per press; kJ; drink;
# the check alone)
S.append(slide('s09','t-concept wide','Joules and Calories','Units','Reading §10.1.1',f'''{cover('s09-cv',rulecard('s09-rule',['The SI unit of energy is the joule, J. 1 kJ = 1,000 J.','1 calorie (cal) = 4.184 J, exactly.','A food Calorie: 1 Cal = 1,000 cal = 4.184 kJ.'],tag='Units of energy'),'rule')}
    {sim('s09-sim','wrapper','A drawing of a granola bar in its wrapper with a label box reading Calories 190; then beside it the unit ladder: 1 Calorie equals 1,000 calories, 1 calorie equals 4.184 joules, and 190 Calories is about 795 kilojoules; then the bar steps aside and a sports-drink bottle with a label reading Calories 80 appears.')}
{band('s09-row','b10',caps('s09',[("A granola bar's label lists 190 Calories.",'the label'),('190 Calories is about 795 kJ of food energy.','the energy'),('A sports drink label lists 80 Calories.','a sports drink')]))}
{cover('s09-cv2',stepcard('s09-w','Watch',[(eqline('190 Cal × 1,000 cal per Cal × 4.184 J per cal'),'step 1'),(eqline('× 1 kJ per 1,000 J = 795 kJ'),'step 2'),('Check: the two 1,000s cancel, so 1 Cal = 4.184 kJ.','the check')],'watch',head=("A granola bar's label lists 190 Calories. How many kJ?",'the question')),'watch')}
{cover('s09-cq',check('s09',['A sports drink label lists 80 Calories.','About how much energy is that?'],['About 335 J','About 19 kJ','About 335 kJ'],False,
  '80 × 4.184 = 334.7 kJ, about 335 kJ.','C',['That treats a food Calorie as a calorie. 1 Cal is 1,000 cal.','That divides by 4.184. Joules outnumber calories, so multiply.','Correct. 1 Cal = 4.184 kJ, so 80 × 4.184 = 334.7 kJ.']),'check','pcover pchk')}''',
 '§10.1.1, System, surroundings and units. The reading: "The SI unit of energy is the joule, J; 1 kJ = 1,000 J. The older calorie, cal, was first defined as the heat that warms 1 g of water by 1 °C, and it is now set at exactly 4.184 J. A food Calorie, with a capital C, is 1,000 calories, a kilocalorie. So a granola bar labeled 190 Calories holds about 795 kJ of food energy." '
 'The Watch is the reading\'s we1: "190 Cal × 1,000 cal per Cal × 4.184 J per cal × 1 kJ per 1,000 J" = 795 kJ (794.96); its check: "The two factors of 1,000 cancel, so 1 Cal = 4.184 kJ: 190 × 4.184 = 795." we2 (12.0 kJ = 2,868 cal) and we3 (650 Cal = 2,720 kJ) are the reading\'s Finish it and On your own. '
 'The check is the bank\'s u101-r3, cut to three options; the bank\'s full stem as on screen; its options: "About 335 kJ" (right) / "About 335 J" / "About 19 kJ" / "About 80 kJ" (A food Calorie is not a kilojoule). The label boxes are green: food energy is chemical energy.',
 [dict(show=['s09-cv','s09-rule'],stage='s09-sim:label',note='§10.1.1, System, surroundings and units. Students copy the rule card: the joule, J, and 1 kJ = 1,000 J; 1 calorie = 4.184 J exactly; a food Calorie, capital C, is 1,000 calories = 4.184 kJ. Say the Spanish: julio, caloría.'),
  dict(hide='s09-cv',show=['s09-sim','s09-row','s09-p0'],focus='s09-sim',note='A granola bar\'s label lists 190 Calories: food Calories, capital C. The green label box is chemical energy, the code\'s color for food.'),
  dict(hide=['s09-sim','s09-row'],show=['s09-cv2','s09-w','s09-w-q','s09-w1'],note='Watch (the reading\'s we1): how many kJ in 190 Calories? Step 1: 190 Cal × 1,000 cal per Cal × 4.184 J per cal. Each factor is a fraction equal to 1, so the energy does not change.'),
  dict(show='s09-w2',note='Step 2: × 1 kJ per 1,000 J = 795 kJ (794.96 kJ). The units cancel to kJ.'),
  dict(show='s09-w3',note='Check: the two factors of 1,000 cancel, so 1 Cal = 4.184 kJ, and 190 × 4.184 = 795.'),
  dict(hide='s09-cv2',show=['s09-sim','s09-row','s09-p1'],stage='s09-sim:kJ',focus='s09-sim',note='190 Calories is about 795 kJ of food energy: the ladder, one rung per line.'),
  dict(show='s09-p2',stage='s09-sim:drink',note='A sports drink label lists 80 Calories. The last rung steps back: students find it next.'),
  dict(hide=['s09-sim','s09-row'],show=['s09-cq','s09-check'],note='Hands up for A, B or C. Listen for "335 J" (a Calorie taken as a calorie) and "19 kJ" (divided instead of multiplied).'),
  ansframe('s09','C',ans_note('C','about 335 kJ: 1 Cal = 1,000 cal = 4,184 J = 4.184 kJ, so 80 × 4.184 = 334.7 kJ, about 335 kJ.',[('A','about 335 J','that treats a food Calorie as a calorie; a food Calorie is 1,000 calories, so the answer is in kilojoules.'),('B','about 19 kJ','that divides by 4.184; one calorie is 4.184 J, so there are more joules than calories: multiply.')]))]))
# ---------- 10 thermal equilibrium: the zeroth law (wide b20; equal; predict; both; rule; probe/still; predict; probe; the check alone;
# the zeroth-law rule card; probeA; the Fowler card)
S.append(slide('s10','t-concept wide','Thermal equilibrium: the zeroth law','Equilibrium','Reading §10.1.2',f'''    {sim('s10-sim','blocks','The two iron blocks on the bench, touching, both chips reading 50 degrees Celsius; then two thin equal arrows, one each way across the contact face; then a small thermometer reading 25 degrees Celsius touches block B; its reading climbs to 50 degrees Celsius and holds; then it moves to block A and still reads 50 degrees Celsius.')}
{band('s10-row','b20',caps('s10',[('A and B reach one temperature: 50 °C.','one temperature'),('Particles still collide where the blocks touch. Does energy still pass?','predict'),
  ('Yes, both ways, equally. No net heat flows.','the answer'),('A small thermometer at room temperature touches B.','the thermometer'),
  ('What will it read once its reading stops changing? On B, then on A?','predict'),('Its reading climbs, then holds at 50 °C.','the reading'),
  ('Moved to A, it reads 50 °C too: A and B are in equilibrium.','the answer picture')]))}
{cover('s10-cv',rulecard('s10-rule',['Thermal equilibrium: the two are at one temperature, so no net heat flows.'],tag='Thermal equilibrium'),'rule')}
{cover('s10-cq',check('s10',['A thermometer touches B. Its reading climbs, then holds at 50 °C.','What does that show?'],['It and B are at one temperature.','B stopped giving heat and cooled to match.','It is hotter than B.'],True,
  'A thermometer reads its own temperature. Steady means it matches B.','A',["Correct. Once no net heat flows, it reads B's temperature.",'B did not cool to match. The small thermometer warmed to match B.','If it were hotter, heat would flow out and its reading would fall.']),'check','pcover pchk')}
{cover('s10-cv2',rulecard('s10-rule2',['Zeroth law: A and B are each in thermal equilibrium with C.','Then A and B are in thermal equilibrium with each other.','C can be a thermometer.'],tag='The zeroth law'),'rule')}
{cover('s10-cv3',card('s10-c1','The zeroth law',['Named last, in the 1930s, by Ralph Fowler.','It comes before the other laws, so it is the zeroth.'],'the name'),'card')}''',
 '§10.1.2, Thermal equilibrium: the zeroth law. The reading: "Put a hot block against a cold one and heat flows from hot to cold. The hot block cools, the cold block warms, and the flow slows as their temperatures draw together. When the temperatures are equal, no net heat flows and the blocks are in thermal equilibrium. Particles still collide and pass energy back and forth at the boundary, but as much passes one way as the other." '
 '"The zeroth law of thermodynamics says: if two objects are each in thermal equilibrium with a third, they are in thermal equilibrium with each other. The third object can be a thermometer. A thermometer reads its own temperature, but once its reading stops changing it is in equilibrium with what it touches, so it reads that temperature too." '
 'The thermometer is the page\'s probe, "taken to be so small that the heat it takes from B does not change B\'s temperature"; it starts at room air, 25 °C. The second prediction is the anticipation guide\'s ag3 ("A thermometer reads its own temperature.": agree). '
 'The check is the deck\'s own (plan call 3), from the bank\'s u101-r4 (a roast), set on block B and cut to the 35-word budget; the plan\'s stem and options: "A thermometer touches block B. Its reading climbs, then holds at 50 °C." "What does the steady reading tell you?" (A The thermometer and B are now at the same temperature. / B B stopped giving heat, so it cooled to match. / C The thermometer is now hotter than B.). '
 'The bank\'s u101-r4: "A cooking thermometer is pushed into a roast. Its reading climbs, then holds steady at 63 °C. What does the steady reading tell you?" (the thermometer and the meat around its tip are now at the same temperature; not "the meat cooled to 63 °C", not "all the particles move at the same speed", not "the thermometer is hotter"). Misconception (u101-r4): "the meat cools to the thermometer". '
 'The equilibrium rule card is the plan\'s with "the two are" added (the readability grade: 8.9 as printed). Slide 10 is the longest concept slide (6 min, plan call 12).',
 [dict(show=['s10-sim','s10-row','s10-p0'],stage='s10-sim:equal',focus='s10-sim',note='§10.1.2, Thermal equilibrium: the zeroth law. Slide 7\'s blocks, later: A and B reach one temperature, 50 °C. No arrow: no net heat flows.'),
  dict(show='s10-p1',note='Prediction: particles still collide where the blocks touch. Does energy still pass? Hands up for yes, then no. Collect a reason.'),
  dict(show='s10-p2',stage='s10-sim:both',note='Yes, both ways, equally: the two thin violet arrows are energy passing each way at the contact face. No net heat flows. The prediction\'s answer.'),
  dict(hide=['s10-sim','s10-row'],show=['s10-cv','s10-rule'],note='Students copy the rule card: thermal equilibrium, the two at one temperature, so no net heat flows. Equilibrio térmico.'),
  dict(hide='s10-cv',show=['s10-sim','s10-row','s10-p3'],stage='s10-sim:probe/still',focus='s10-sim',note='A small thermometer at room temperature, 25 °C, touches B. It is so small that the heat it takes does not change B (the page\'s model).'),
  dict(show='s10-p4',note='Prediction (the anticipation guide\'s ag3): what will it read once its reading stops changing? On B, then on A? Students write two numbers.'),
  dict(show='s10-p5',stage='s10-sim:probe',note='Its reading climbs, then holds at 50 °C. Heat flows from B into the thermometer until they are at one temperature.'),
  dict(hide=['s10-sim','s10-row'],show=['s10-cq','s10-check'],note='Hands up for A, B or C. Listen for "B cooled down to the thermometer" (the bank\'s u101-r4 wrong idea).'),
  ansframe('s10','A',ans_note('A','the thermometer and B are at one temperature. A thermometer reads its own temperature; once no net heat flows, it is in thermal equilibrium with B, so it reads B\'s temperature too.',[('B','B stopped giving heat and cooled to match','no net heat flows once the two are at one temperature; B did not cool to match: the small thermometer warmed to match B.'),('C','it is hotter than B','if the thermometer were hotter, heat would flow out of it and its reading would fall; a steady reading means equal temperatures.')])),
  dict(hide='s10-cq',show=['s10-cv2','s10-rule2'],note='Students copy the zeroth law: if A and B are each in thermal equilibrium with C, then A and B are in thermal equilibrium with each other. C can be a thermometer. Ley cero de la termodinámica.'),
  dict(hide='s10-cv2',show=['s10-sim','s10-row','s10-p6'],stage='s10-sim:probeA',focus='s10-sim',note='The answer\'s picture: moved to A, it reads 50 °C too. A and B are each in equilibrium with the thermometer, so A and B are in equilibrium with each other.'),
  dict(hide=['s10-sim','s10-row'],show=['s10-cv3','s10-c1'],note='The reading: "The law was named last. The first, second and third laws were already numbered when the British physicist Ralph Fowler pointed out, in the 1930s, that this one is needed before the others, so he gave it a smaller number." So the zeroth.')]))
# ---------- 11 the first law: a car's fuel (wide b20; the rule card first; car/still; predict; car/split; car/sum; the DOE card; the check alone)
S.append(slide('s11','t-concept wide',"The first law: a car's fuel",'First law','Reading §10.1.3',f'''{cover('s11-cv',rulecard('s11-rule',['First law: energy is neither created nor destroyed.','It only changes form or moves.','What a system loses, its surroundings gain.'],tag='The first law'),'rule')}
    {sim('s11-sim','account','A drawing of a car with a fuel tank and a green input bar for the fuel\'s 500 kilojoules; then the bar splits: a dark arrow of 100 kilojoules to the wheels, marked motion, and red-orange heat arrows of 400 kilojoules in all to the engine, the exhaust and the air; then the line 100 plus 400 equals 500 kilojoules.')}
{band('s11-row','b20',caps('s11',[("On a short drive, a car's fuel releases 500 kJ.",'the fuel'),('20% reaches the wheels. Where does the rest go?','predict'),
  ('100 kJ reaches the wheels. 400 kJ warms the engine, exhaust and air.','the split'),('100 kJ + 400 kJ = 500 kJ: nothing lost, nothing made.','the sum')]))}
{cover('s11-cv2',card('s11-c1','Real cars',["Only about 12 to 30% of a car's fuel energy moves it.",'(U.S. Department of Energy)'],'the real car'),'card')}
{cover('s11-cq',check('s11',["A car's fuel releases 800 kJ; 25% moves the car.",'Which agrees with the first law?'],['Friction destroys the other 600 kJ.','600 kJ warms the engine, exhaust and air.','Only 200 kJ was released; the fuel kept the rest.'],True,
  '0.25 × 800 = 200 kJ moves the car. 600 kJ warms the surroundings.','B',['Friction turns energy into thermal energy. It does not destroy it.','Correct. 200 kJ moves the car; 600 kJ warms the surroundings.','The fuel released 800 kJ. The first law tracks where all of it went.']),'check','pcover pchk')}''',
 '§10.1.3, Energy is conserved: the first law. The reading: "The first law of thermodynamics is the law of conservation of energy: energy can be neither created nor destroyed, only changed in form or transferred. Whatever energy a system loses, its surroundings gain, and the other way around. It is the energy version of the law of conservation of mass from Unit 1." '
 '"A car shows the law at work. Its fuel holds chemical energy. When the fuel burns, some of that energy pushes the pistons and moves the car, and the rest becomes thermal energy in the engine, the exhaust and the air. The U.S. Department of Energy reports that only about 12 to 30% of the fuel energy put into a conventional car is used to move it, depending on how it is driven. None of the energy is used up; most of it ends as thermal energy that warms the surroundings." '
 'The account is the reading\'s we4 (Watch): "On a short drive, a car\'s fuel releases 500 kJ, and 20% of it reaches the wheels." 0.20 × 500 kJ = 100 kJ; 500 kJ − 100 kJ = 400 kJ; check "100 + 400 = 500 kJ: nothing is lost or made." The bars\' widths are in proportion to the kJ. we5 and we6 are the reading\'s Finish it and On your own. '
 'The check is the bank\'s u101-r6, cut to three options and to the 35-word budget; the bank\'s full stem: "A car\'s fuel releases 800 kJ, and 25% of it moves the car. Which statement agrees with the first law?"; its options: "The other 600 kJ warms the engine, exhaust and air" (right) / "The other 600 kJ is destroyed by friction in the engine" / "Only 200 kJ was ever released; the rest stayed in the fuel" / "The car gains 800 kJ of motion, then loses most of it". The plan\'s options: A The other 600 kJ is destroyed by friction. / B The other 600 kJ warms the engine, exhaust and air. / C Only 200 kJ was released; the rest stayed in the fuel. ' + mis(4),
 [dict(show=['s11-cv','s11-rule'],stage='s11-sim:car/still',note='§10.1.3, Energy is conserved: the first law. Students copy the rule card: energy is neither created nor destroyed; it only changes form or moves; what a system loses, its surroundings gain. Primera ley de la termodinámica. Unit 1\'s conservation of mass, for energy.'),
  dict(hide='s11-cv',show=['s11-sim','s11-row','s11-p0'],focus='s11-sim',note='On a short drive, a car\'s fuel releases 500 kJ (the reading\'s we4). The green bar is chemical energy, the code\'s color for fuel.'),
  dict(show='s11-p1',note='Prediction: 20% reaches the wheels. Where does the rest go? Students write a number and a place. Listen for "it is burned up" (misconception 4).'),
  dict(show='s11-p2',stage='s11-sim:car/split',note='100 kJ reaches the wheels (0.20 × 500 kJ): the dark arrow is motion. 400 kJ warms the engine, the exhaust and the air: the red-orange arrows are heat. The prediction\'s answer.'),
  dict(show='s11-p3',stage='s11-sim:car/sum',note='100 kJ + 400 kJ = 500 kJ: nothing lost, nothing made. The first law is an account that balances.'),
  dict(hide=['s11-sim','s11-row'],show=['s11-cv2','s11-c1'],note='The real numbers (the reading): only about 12 to 30% of a conventional car\'s fuel energy moves it, depending on how it is driven (U.S. Department of Energy). None of it is used up.'),
  dict(hide='s11-cv2',show=['s11-cq','s11-check'],note='Hands up for A, B or C. Listen for "friction destroys it" (misconception 4).'),
  ansframe('s11','B',ans_note('B','the other 600 kJ warms the engine, exhaust and air. 0.25 × 800 = 200 kJ moves the car, and 800 − 200 = 600 kJ warms the surroundings. None is destroyed.',[('A','friction destroys the other 600 kJ','friction turns energy into thermal energy; it does not destroy it. Energy is conserved.'),('C','only 200 kJ was released','the question says 800 kJ was released; the first law tracks where all 800 kJ went.')]))]))
# ---------- 12 every joule accounted for (wide b10; hw/still; hw/hands; predict; hw/rest; the balance card; the check alone; the used-up card)
S.append(slide('s12','t-concept wide','Every joule accounted for','First law','Reading §10.1.3',f'''    {sim('s12-sim','account','A drawing of an iron hand warmer in a jacket pocket with a green input bar for the 6.0 kilojoules it releases, turning into a heat arrow; then a heat arrow of 3.8 kilojoules into a hand; then a heat arrow of 2.2 kilojoules into the pocket and the air.')}
{band('s12-row','b10',caps('s12',[('A hand warmer in a pocket releases 6.0 kJ.','the hand warmer'),('Your hands take in 3.8 kJ.','your hands'),('Where did the rest go? How much?','predict'),
  ('2.2 kJ went into the pocket and the air.','the rest')]))}
{cover('s12-cv',card('s12-c1','An energy account','An energy account must balance: 6.0 kJ = 3.8 kJ + 2.2 kJ.','the balance'),'card')}
{cover('s12-cq',check('s12',['"A hand warmer makes heat from nothing."','Which reply uses the first law?'],["It trades your hands' cold for heat.",'It makes new energy from air.','Iron reacting with oxygen releases chemical energy as heat.'],True,
  'Energy changes form. Chemical energy becomes thermal energy.','C',['Cold does not flow. Heat flows from the warmer into your cooler hands.','Air supplies oxygen for the reaction, not new energy.','Correct. Stored chemical energy becomes thermal energy. None is made.']),'check','pcover pchk')}
{cover('s12-cv2',card('s12-c2','Never used up','Energy is never used up. It ends as thermal energy in the surroundings.','never used up'),'card')}''',
 '§10.1.3, Energy is conserved: the first law. The reading: "So an energy account must balance. Add up what the system releases and it equals what every part of the surroundings gains. When a hand warmer releases 6.0 kJ and your hands take in 3.8 kJ, the other 2.2 kJ went somewhere else, into the pocket and the air." '
 'The hand warmer is an iron hand warmer (the bank\'s u101-r7: iron reacting with oxygen); nothing is handled in class. The input bar is green (chemical energy) and turns red-orange as it leaves (heat). we5 (7.5 kJ = 4.6 kJ + 2.9 kJ) is the reading\'s Finish it. '
 'The check is the bank\'s u101-r7, cut to three options and to the 35-word budget; the bank\'s full stem: "A student says, "A hand warmer makes heat out of nothing." Which reply uses the first law correctly?"; its options: "Iron reacting with oxygen releases chemical energy as heat" (right) / "It takes in cold from your hands and gives back heat" / "It makes new energy from air, which is why it needs to be opened" / "It is correct: heat is made fresh whenever iron rusts". '
 'The plan\'s stem and options: "A student says, "A hand warmer makes heat out of nothing."" "Which reply uses the first law?" (A It takes in cold from your hands and gives back heat. / B It makes new energy from the air. / C Iron reacting with oxygen releases chemical energy as heat.). ' + mis(4),
 [dict(show=['s12-sim','s12-row','s12-p0'],stage='s12-sim:hw/still',focus='s12-sim',note='§10.1.3. A hand warmer in a pocket releases 6.0 kJ. Its energy was chemical (green); it leaves as heat (red-orange).'),
  dict(show='s12-p1',stage='s12-sim:hw/hands',note='Your hands take in 3.8 kJ: the heat arrow into the hand.'),
  dict(show='s12-p2',note='Prediction: where did the rest go? How much? Students write a place and a number.'),
  dict(show='s12-p3',stage='s12-sim:hw/rest',note='2.2 kJ went into the pocket and the air: 6.0 kJ − 3.8 kJ. The prediction\'s answer.'),
  dict(hide=['s12-sim','s12-row'],show=['s12-cv','s12-c1'],note='An energy account must balance: 6.0 kJ = 3.8 kJ + 2.2 kJ. What the system releases equals what every part of the surroundings gains.'),
  dict(hide='s12-cv',show=['s12-cq','s12-check'],note='A student says a hand warmer makes heat from nothing. Hands up for A, B or C. Listen for "it takes the cold out of your hands" (misconception 2).'),
  ansframe('s12','C',ans_note('C','iron reacting with oxygen releases chemical energy as heat. Energy is changed in form, not created: chemical energy stored in the iron and oxygen becomes thermal energy.',[('A','it trades your hands\' cold for heat','cold does not flow; heat flows from the hand warmer into your cooler hands.'),('B','it makes new energy from air','air supplies the oxygen for the reaction, not new energy; energy cannot be created.')])),
  dict(hide='s12-cq',show=['s12-cv2','s12-c2'],note='Energy is never used up. It ends as thermal energy in the surroundings: the pocket, the air, your hands (misconception 4).')]))
# ---------- 13 one picture (t-summary tfill: the blocks left, the review table right, one row per press; the thread line)
RV = [('Thermal energy','The energy of particle motion. Temperature tracks its average.'),('Heat','Thermal energy on the move, because temperatures differ.'),
      ('Units','1 cal = 4.184 J. 1 Cal = 1,000 cal.'),('Equilibrium','Heat flows until temperatures are equal.'),('First law','What a system loses, its surroundings gain.')]
rvr = '\n'.join(f'          <tr><td><span class="rv" id="s13-r{k+1}" data-label="row {k+1}"><span class="ro">{a}</span><span class="rx">{b}</span></span></td></tr>' for k, (a, b) in enumerate(RV))
S.append(slide('s13','t-summary tfill','One picture: heat flows from hot to cold, and energy is kept','Summary','Reading §10.1 Review',f'''    <div class="s13l">
      <div class="pcol" id="s13-pc">{sim('s13-sim','blocks','The summary picture: the two iron blocks on the bench, touching, A at 80 and B at 20 degrees Celsius; then a heat arrow from A to B that thins as both reach 50 degrees Celsius, and the chips A lost 1,347 joules and B gained 1,347 joules.')}</div>
      <div class="card" id="s13-th" data-label="the thread"><p>Heat flows on its own from hot to cold.</p></div>
    </div>
    <div class="s13r">
      <table class="tbl rvt" id="s13-tbl" data-label="the review table">
        <tbody>
{rvr}
        </tbody>
      </table>
    </div>''',
 'One picture closes period 1: slide 7\'s blocks once more, now with the account. The joules are the page\'s model (100 g × 0.449 J/(g·°C) × 30 °C = 1,347 J; plan call 7): every joule A lost, B gained. Lesson 10.2 shows how to find them; no q = mcΔT on screen. '
 'The review table is the reading\'s "Review by objective" for 10.1.1 to 10.1.3, cut, one row per press (Idea | In short). The reading\'s review table (Zeroth | First | Second | Third) is period 2\'s. '
 'The thread: "Heat flows on its own from hot to cold." Period 1 ends here; the next period opens with the warm-up, then the second law.',
 [dict(show='s13-tbl',stage='s13-sim:sum/still',focus='s13-sim',note='Slide 7\'s blocks once more, touching: A at 80 °C, B at 20 °C. The review table\'s five rows fill one per press.'),
  dict(stage='s13-sim:sum',label='the account',note='Heat flows from A to B until both are at 50 °C. Then the account: A lost 1,347 J, B gained 1,347 J. Every joule A lost, B gained: the first law. The joules are the page\'s model; Lesson 10.2 shows how to find them.'),
  dict(show='s13-r1',note='Row 1, thermal energy: the energy of particle motion. Temperature tracks its average (slide 6).'),
  dict(show='s13-r2',note='Row 2, heat: thermal energy on the move, because temperatures differ (slide 7).'),
  dict(show='s13-r3',note='Row 3, units: 1 cal = 4.184 J; 1 Cal = 1,000 cal (slide 9).'),
  dict(show='s13-r4',note='Row 4, equilibrium: heat flows until temperatures are equal (slide 10).'),
  dict(show='s13-r5',note='Row 5, the first law: what a system loses, its surroundings gain (slides 11 and 12).'),
  dict(hide='s13-pc',show='s13-th',note='The thread line, said together: heat flows on its own from hot to cold. The table stays up. End of period 1.')]))
# ---------- 14 warm-up (period 2 starts; the questions first, then the timer with the frames and the bank, then one answer per press)
S.append(slide('s14','t-turn two','Warm-up','Warm-up','Reading §10.1.1 to §10.1.3',f'''    <div class="qrow" id="s14-q" data-label="answer in your notebook, 90 s">
      <div class="card"><p>Answer in your notebook.</p><ol class="frames"><li>{GAP} is energy on the move.</li><li>A steady reading means the two are at one {GAP}.</li><li>1 Cal = {GAP} kJ.</li></ol>{bank(["heat","temperature","4.184","1,000","thermal energy"])}</div>
      <div class="timer"></div>
    </div>
    <table class="tbl fill wu" id="s14-tbl">
      <thead><tr><th>Question</th><th>Answer</th></tr></thead>
      <tbody>
        <tr><td>Heat or temperature: which is energy on the move?</td><td class="slot"><span data-b="s14-a1" data-label="answer 1">Heat: energy moving because two temperatures differ.</span></td></tr>
        <tr><td>A thermometer's reading holds steady. What does that tell you?</td><td class="slot"><span data-b="s14-a2" data-label="answer 2">It is at the temperature of what it touches.</span></td></tr>
        <tr><td>1 Cal = how many kJ?</td><td class="slot"><span data-b="s14-a3" data-label="answer 3">4.184 kJ: 1,000 cal × 4.184 J per cal<br>= 4,184 J.</span></td></tr>
      </tbody>
    </table>''',
 'Period 2 starts here. The three questions retrieve period 1: heat and temperature (slides 6 and 7; misconception 1), the thermometer\'s steady reading (slide 10: thermal equilibrium, the zeroth law\'s use), and the food Calorie (slide 9: 1 Cal = 1,000 cal = 4,184 J = 4.184 kJ). Question 1 leads to slide 15; question 2 to the zeroth law\'s use. The frames and the bank are the RULES 7 support for the written answers.',
 [dict(note='Students read the three questions while you take attendance.'),
  dict(show='s14-q',timer=90,note='Ninety seconds. Students answer in the notebook with the three frames; the word bank stays up.'),
  dict(show='s14-a1',note='Heat: energy moving because two temperatures differ. Temperature is how hot. Listen for "they are the same" (misconception 1).'),
  dict(show='s14-a2',note='It is at the temperature of what it touches: thermal equilibrium. A thermometer reads its own temperature; steady means it matches (slide 10).'),
  dict(show='s14-a3',note='4.184 kJ: 1,000 cal × 4.184 J per cal = 4,184 J = 4.184 kJ (slide 9).')]))
# ---------- 15 heat flows downhill: the second law (wide b10; off/still; the check alone as the prediction; the rule card; off; two cards)
S.append(slide('s15','t-concept wide','Heat flows downhill: the second law','Second law','Reading §10.1.4',f'''    {sim('s15-sim','house','Slide 3\'s house with its outdoor unit off: the chips read 75 degrees Fahrenheit inside and 100 degrees Fahrenheit outside, no arrows; then three heat arrows grow in through the walls and the window.')}
{band('s15-row','b10',caps('s15',[('The air conditioner is off. 100 °F outside, 75 °F inside.','the unit off'),('Heat leaks in through the walls and windows. The house warms.','the answer picture')]))}
{cover('s15-cq',check('s15',['A hot afternoon: the air conditioner is off.','Which way does heat flow through the walls?'],['From outdoors into the cooler house','From the cool house to the outdoors','Cold flows out of the house'],True,
  'On its own, heat flows only from hotter to cooler.','A',['Correct. On its own, heat flows only from hotter to cooler.','The unit does that while it uses electricity. Never on its own.','Nothing called cold flows. Heat flows in from the hotter air.']),'check','pcover pchk')}
{cover('s15-cv',rulecard('s15-rule',['Second law: in every change on its own, energy spreads out.','Heat flows on its own only from hotter to cooler.'],tag='The second law'),'rule')}
{cover('s15-cv2',card('s15-c1','The hook again','Iced tea warms. A hot pan cools. Never the other way on its own.','the hook again'),'card')}
{cover('s15-cv3',card('s15-c2','Two laws','The first law allows either way. The second law picks one.','two laws'),'card')}''',
 '§10.1.4, Heat flows downhill: the second law. The reading: "The first law allows heat to flow either way; experience does not. A glass of iced tea on a picnic table in August warms up, and a hot pan on the counter cools down. No one has ever seen heat flow on its own from a cooler object into a hotter one. The second law of thermodynamics states the rule behind this: in every change that happens on its own, energy spreads out, and heat flows only from hotter to cooler." '
 '"Unplug the unit and heat flows back in through the walls and windows, from hot to cold, as the second law says." The house\'s chip keeps 75 °F: the reading gives no later indoor value, so the caption says only "the house warms". '
 'The check is the bank\'s u101-r8, cut to three options and to the 35-word budget; the bank\'s full stem: "On a hot afternoon, an air conditioner is switched off. Which way does heat flow through the walls of the house?"; its options: "From the hot outdoors into the cooler house" (right) / "From the cool house out to the hot outdoors" / "Cold flows out of the house until it is gone" / "Neither way, because walls stop heat". The plan\'s: A From the hot outdoors into the cooler house / B From the cool house out to the hot outdoors / C Cold flows out of the house until it is gone. '
 '<b>Honors (notes only; never on a slide or assessed):</b> the second law\'s full form. Entropy (entropía) measures how spread out a system\'s energy is among the possible arrangements of its particles. It rises when a solid melts, when a liquid evaporates and when heat spreads from a hot object into a cooler one. Every change that happens on its own increases the entropy of the universe, the system and its surroundings together (OpenStax, 16.3). Ice melts on its own at 10 °C but not at −10 °C. ' + mis(2),
 [dict(show=['s15-sim','s15-row','s15-p0'],stage='s15-sim:off/still',focus='s15-sim',note='§10.1.4, Heat flows downhill: the second law. Slide 3\'s house, the air conditioner off: 100 °F outside, 75 °F inside.'),
  dict(hide=['s15-sim','s15-row'],show=['s15-cq','s15-check'],note='The check is the prediction: which way does heat flow through the walls? Hands up for A, B or C. Listen for "the cold leaks out" (misconception 2).'),
  ansframe('s15','A',ans_note('A','from the hot outdoors into the cooler house. On its own, heat flows only from hotter to cooler: the second law.',[('B','from the cool house to the outdoors','that is what the air conditioner does while it runs on electricity; heat never flows that way on its own.'),('C','cold flows out of the house','nothing called cold flows; heat flows in from the hotter air outside.')])),
  dict(hide='s15-cq',show=['s15-cv','s15-rule'],note='Students copy the rule card. Second law: in every change on its own, energy spreads out. Heat flows on its own only from hotter to cooler. Segunda ley de la termodinámica.'),
  dict(hide='s15-cv',show=['s15-sim','s15-row','s15-p1'],stage='s15-sim:off',focus='s15-sim',note='The answer\'s picture: heat leaks in through the walls and windows. The house warms. Heat flows downhill, from hot to cold.'),
  dict(hide=['s15-sim','s15-row'],show=['s15-cv2','s15-c1'],note='Slide 2\'s answer: iced tea warms, a hot pan cools, never the other way on its own. Why only one way: the second law.'),
  dict(hide='s15-cv2',show=['s15-cv3','s15-c2'],note='The first law allows either way: energy would be conserved either way. The second law picks one: hot to cold.')]))
# ---------- 16 no engine turns all its heat into work (wide b10; still; predict; run; the rule card; better; the DOE card; the check alone)
S.append(slide('s16','t-concept wide','No engine turns all its heat into work','Engines','Reading §10.1.4',f'''    {sim('s16-sim','engine','A schematic engine block between burning fuel, hot, and the cooler air; then a wide heat arrow from the fuel into the engine, a dark arrow out of it marked work, moves the car, a heat arrow to the cooler air marked must leave, a thinner heat arrow marked friction and waste, and the chip engine\'s own losses, about 68 to 72 percent; then the friction and waste arrow fades to a hairline.')}
{band('s16-row','b10',caps('s16',[('An engine burns fuel to move a car.','the engine'),("Could a perfect engine turn all the fuel's energy into motion?",'predict'),
  ('Some heat becomes work. The rest must flow on to the cooler air.','the engine running'),('Better design cuts friction and waste. Some heat must still leave.','a better engine')]))}
{cover('s16-cv',rulecard('s16-rule',['An engine turns heat into work only by letting some heat flow on.',"So no engine turns all its fuel's energy into motion."],tag='Engines'),'rule')}
{cover('s16-cv2',card('s16-c1','Real engines',["In a car, the engine's own losses are about 68 to 72%.",'(U.S. Department of Energy)'],'the real engine'),'card')}
{cover('s16-cq',check('s16',["An inventor's engine turns all its fuel's heat into motion.",'It releases no heat at all. Which law rules it out?'],['The first law','The second law','The third law'],False,
  'Some heat must always flow out of any engine.','B',['The claim conserves energy. It breaks the second law: some heat must leave.','Correct. An engine turns heat into work only by letting some flow on.','The third law is about absolute zero, not engines.']),'check','pcover pchk')}''',
 '§10.1.4, Heat flows downhill: the second law. The reading: "The second law also limits engines. An engine turns some of the heat from burning fuel into work only by letting the rest flow on to cooler surroundings, so no engine can turn all of its fuel\'s energy into motion. Better design can cut friction and waste, but some heat must always leave. In a car, the engine\'s own losses are about 68 to 72% of the fuel energy in combined city and highway driving (U.S. Department of Energy)." '
 'The engine is a schematic: the arrows\' widths are not to scale, and no percentage is drawn but the Department of Energy\'s 68 to 72%. Heat arrows red-orange; the work arrow dark (neutral: motion and work). '
 'The check is the bank\'s u101-r12, cut to three options; the bank\'s full stem: "An inventor claims an engine that turns all the heat from its fuel into motion, releasing no heat at all. Which law rules it out?"; its options: "The second law" (right) / "The first law" / "The zeroth law" / "The third law".',
 [dict(show=['s16-sim','s16-row','s16-p0'],stage='s16-sim:still',focus='s16-sim',note='§10.1.4. An engine burns fuel to move a car: the burning fuel (hot), the engine, the cooler air. A schematic.'),
  dict(show='s16-p1',note='Prediction: could a perfect engine turn all the fuel\'s energy into motion? Hands up for yes, then no. Collect a reason.'),
  dict(show='s16-p2',stage='s16-sim:run',note='Some heat becomes work: the dark arrow, it moves the car. The rest must flow on to the cooler air: the red-orange arrow, must leave. Friction and waste take more. The prediction\'s answer: no.'),
  dict(hide=['s16-sim','s16-row'],show=['s16-cv','s16-rule'],note='Students copy the rule card. An engine turns heat into work only by letting some heat flow on. So no engine turns all its fuel\'s energy into motion.'),
  dict(hide='s16-cv',show=['s16-sim','s16-row','s16-p3'],stage='s16-sim:better',focus='s16-sim',note='Better design cuts friction and waste: that arrow fades to a hairline. Some heat must still leave: the must-leave arrow stays. Less waste, never zero.'),
  dict(hide=['s16-sim','s16-row'],show=['s16-cv2','s16-c1'],note='The real engine (the reading): in a car, the engine\'s own losses are about 68 to 72% of the fuel energy in combined city and highway driving (U.S. Department of Energy). Slide 11\'s 12 to 30% is what reaches the wheels.'),
  dict(hide='s16-cv2',show=['s16-cq','s16-check'],note='Hands up for A, B or C. Listen for "the first law: it makes energy".'),
  ansframe('s16','B',ans_note('B','the second law. An engine turns heat into work only by letting some heat flow on to cooler surroundings; none can turn all of it into work.',[('A','the first law','the claim conserves energy: all of it would become motion. It breaks the second law, which says some heat must always leave.'),('C','the third law','the third law is about absolute zero; the limit on engines comes from the second law.')]))]))
# ---------- 17 the air conditioner's account (wide b10; on; the check alone as the prediction; the rule card; acct; the band)
S.append(slide('s17','t-concept wide',"The air conditioner's account",'Air conditioner','Reading §10.1.4',f'''    {sim('s17-sim','house','Slide 3\'s house with the air conditioner running: a heat arrow carries heat removed from the house to the outdoor unit, the electrical arrow runs along the power line, and a wider heat arrow carries heat released outdoors; then an account under the scene: removed 3 joules plus electrical 1 joule equals released 4 joules, with bars in proportion and the caption a model unit, not a rating.')}
{band('s17-row','b10',caps('s17',[('The unit moves heat from the cool house to the hot outdoors.','the unit on'),('A model unit: 3 J removed for each 1 J of electrical energy.','the account'),
  ('Real units differ. The first law holds for all of them.','real units')]))}
{cover('s17-cq',check('s17',['The unit removes heat, using electrical energy.','Why does more heat leave outdoors than it removes?'],['The electrical energy ends as heat too.',"It makes heat from the house's cold.",'Hot outdoor air adds heat.'],True,
  'Every joule of electrical energy also ends up as heat.','A',['Correct. Released outdoors = removed indoors + electrical energy.','Energy is never made, and cold never flows.','The extra heat is the electrical energy. The first law sets the bill.']),'check','pcover pchk')}
{cover('s17-cv',rulecard('s17-rule',['An air conditioner moves heat from cool to hot.','It pays with electrical energy, and that ends as heat too.','Heat released outdoors = heat removed indoors + electrical energy.'],tag="The air conditioner's account"),'rule')}''',
 '§10.1.4, Heat flows downhill: the second law; The air conditioner\'s account. The reading: "An air conditioner moves heat the "wrong" way, from the cool house to the hot outdoors, but it does not break the law: it pays for the move with electrical energy. The first law then sets the bill. Every joule of electrical energy also ends up as heat, so the outdoor unit releases the heat removed from the house plus the electrical energy used." '
 '"The examples below use a model air conditioner that removes 3 J of heat from the house for every 1 J of electrical energy it uses. Real units differ with their design and the weather; the model only makes the arithmetic easy to follow. Whatever the numbers, the first law holds: heat released outdoors = heat removed indoors + electrical energy." '
 'The 3 : 1 unit is the page\'s stated model (plan call 6), captioned "A model unit, not a rating" wherever its bars show. All heat is one color: heat removed and heat released are both red-orange (the page draws them blue and red; the deck does not). '
 'The check is the deck\'s own (plan call 3), from the reading\'s §10.1.4, asked as the prediction, cut to the 35-word budget; the plan\'s: "The unit removes heat from the house and uses electrical energy." "Why does more heat leave outdoors than it removes?" (A The electrical energy ends as heat too. / B It makes new heat from the house\'s cold. / C The hot outdoor air adds its heat.). Slide 3\'s ideas come back here and on slide 18.',
 [dict(show=['s17-sim','s17-row','s17-p0'],stage='s17-sim:on',focus='s17-sim',note='§10.1.4, The air conditioner\'s account. Slide 3\'s house, the unit running: it moves heat from the cool house to the hot outdoors. Heat removed (in), electrical energy (along the power line), heat released (out, wider).'),
  dict(hide=['s17-sim','s17-row'],show=['s17-cq','s17-check'],note='The check is the prediction: why does more heat leave outdoors than the unit removes? Hands up for A, B or C. Listen for "it makes heat from the cold".'),
  ansframe('s17','A',ans_note('A','the electrical energy ends as heat too. Released outdoors = removed indoors + electrical energy.',[('B','it makes heat from the house\'s cold','energy is never made, and cold never flows.'),('C','hot outdoor air adds heat','the extra heat is the electrical energy; the first law sets the bill.')])),
  dict(hide='s17-cq',show=['s17-cv','s17-rule'],note='Students copy the rule card: an air conditioner moves heat from cool to hot; it pays with electrical energy, and that ends as heat too; heat released outdoors = heat removed indoors + electrical energy.'),
  dict(hide='s17-cv',show=['s17-sim','s17-row','s17-p1'],stage='s17-sim:acct',focus='s17-sim',note='A model unit: 3 J removed for each 1 J of electrical energy, so 4 J released. The bars are in proportion, 3 : 1 : 4. A model unit, not a rating.'),
  dict(show='s17-p2',note='Real units differ with their design and the weather. The first law holds for all of them. Slide 18 works three accounts.')]))
# ---------- 18 I do, we do, you do (t-example w58: the house left, an accumulating column right)
STEPS = ['Find the heat removed and the electrical energy.','Released outdoors = removed indoors + electrical energy.','Check: more heat leaves than was removed.']
S.append(slide('s18','t-example w58',"The air conditioner's account: I do, we do, you do",'Practice','Reading §10.1.4',f'''    <div class="leftcol" id="s18-lc"><div class="stack">
      {sim('s18-sim','house','Slide 17\'s house with the unit running and the account under it: 9.0 kilojoules removed plus 3.0 kilojoules electrical equals a dashed released bar with a question mark, then 12.0 kilojoules; then 36,000 plus 12,000 kilojoules equals 48,000 kilojoules; then a dashed removed bar plus 5.0 kilojoules equals 20.0 kilojoules, then 15.0 kilojoules removed.')}
    </div></div>
    <div class="col acc" id="s18-col">
      <div class="card stepscard" id="s18-steps" data-label="steps"><p class="tag">Steps</p><ol class="steps">
''' + '\n'.join(f'        <li><span class="k">{k+1}.</span><span>{b}</span></li>' for k, b in enumerate(STEPS)) + f'''</ol></div>
      <div class="card ido" id="s18-i" data-label="I do"><p class="tag">I do</p><ol class="isteps">
        <li id="s18-i1" data-label="I do: question">The model unit removes 9.0 kJ and uses 3.0 kJ. How much heat leaves outdoors?</li>
        <li id="s18-i2" data-label="I do: step 1">{eqline('Released = 9.0 kJ + 3.0 kJ')}</li>
        <li id="s18-i3" data-label="I do: step 2">= 12.0 kJ released outdoors</li>
        <li id="s18-i4" data-label="I do: check">Check: more leaves than was removed: the electrical energy too.</li></ol></div>
      <div class="card ido" id="s18-w" data-label="we do"><p class="tag">We do</p><ol class="isteps">
        <li id="s18-w1" data-label="we do: question">In one hour, a unit removes 36,000 kJ and uses 12,000 kJ. How much heat does it release outdoors?</li>
        <li id="s18-w2" data-label="we do: step 1">{eqline('Released = 36,000 kJ + 12,000 kJ')}</li>
        <li id="s18-w3" data-label="we do: step 2">= 48,000 kJ released outdoors</li></ol></div>
      <div class="ydo" id="s18-yd" data-label="you do">
        <div class="card ido" id="s18-y" data-label="you do"><p class="tag">You do</p><ol class="isteps">
          <li id="s18-y1" data-label="you do: question">A unit releases 20.0 kJ outdoors and uses 5.0 kJ. How much heat did it remove from the house?</li></ol></div>
        <div class="qrow" id="s18-yq" data-label="you do, 4 min"><div class="card" data-zoom="none"><ol class="frames"><li>Removed = released − {GAP}.</li><li>Removed = 20.0 kJ − {GAP}<br>= {GAP} kJ.</li></ol></div><div class="timer"></div></div>
        <div class="card reg" id="s18-ya" data-label="you do: answer"><p class="tag">Answer</p><p>Removed = 20.0 kJ − 5.0 kJ</p><p>= 15.0 kJ.</p><p>Check: 15.0 kJ + 5.0 kJ</p><p>= 20.0 kJ.</p></div>
      </div>
    </div>''',
 'The steps card is the reading\'s method (§10.1.4): find the heat removed and the electrical energy; released outdoors = removed indoors + electrical energy; check that more heat leaves than was removed. It steps back when the I-do question appears. '
 'I do: the reading\'s we7 (Watch): "The model unit removes 9.0 kJ of heat from the house while using 3.0 kJ of electrical energy. How much heat does it release outdoors?" 9.0 kJ + 3.0 kJ = 12.0 kJ released outdoors; its check: "More heat leaves the outdoor unit than was taken from the house: the electrical energy leaves as heat too." The released bar fills on the step that says it. '
 'We do: the reading\'s we8 (Finish it): 36,000 kJ + 12,000 kJ = 48,000 kJ; the class says each step before the press. Its slips: 36,000 kJ (the electrical energy left out) and 24,000 kJ (the electrical energy subtracted) ("elec"); its hint: "Electrical energy is not destroyed: it leaves as heat too." '
 'You do: the reading\'s we9 (On your own): 20.0 kJ − 5.0 kJ = 15.0 kJ removed; 15.0 + 5.0 = 20.0 kJ released. Its slips: 25.0 kJ (the electrical energy added, "elec") and 4.0 (a ratio, "share"); its message: "Released = removed + electrical, so removed = released − electrical." '
 'The model is the page\'s 3 : 1 unit (we7, the acct stage) and two real-sized accounts (we8, we9); every bar is in proportion within its stage, and a dashed bar with "?" is the one to find. Slide 3\'s ideas are answered here: the unit pushes heat out by paying with electrical energy, and that energy leaves as heat too.',
 [dict(show='s18-steps',stage='s18-sim:ido',focus='s18-steps',note='The steps of every account today: find the heat removed and the electrical energy; released outdoors = removed indoors + electrical energy; check that more heat leaves than was removed.'),
  dict(hide='s18-steps',show=['s18-i','s18-i1'],stage='s18-sim:ido',focus='s18-sim',note='I do (the reading\'s we7): the model unit removes 9.0 kJ and uses 3.0 kJ. How much heat leaves outdoors? The picture\'s released bar is dashed: that is the unknown.'),
  dict(show='s18-i2',stage='s18-sim:ido',note='Released = removed + electrical = 9.0 kJ + 3.0 kJ. Think aloud: the electrical energy is not destroyed; it leaves as heat too.'),
  dict(show='s18-i3',stage='s18-sim:ido/ans',note='= 12.0 kJ released outdoors. The dashed bar fills: 9.0 : 3.0 : 12.0, the bars in proportion.'),
  dict(show='s18-i4',note='Check: more leaves than was removed, because the electrical energy leaves too. 12.0 kJ is more than 9.0 kJ.'),
  dict(hide='s18-i',show=['s18-w','s18-w1'],stage='s18-sim:wedo',note='We do (the reading\'s we8): in one hour, a unit removes 36,000 kJ and uses 12,000 kJ. How much heat does it release outdoors? Students say the first step before the press.'),
  dict(show='s18-w2',note='Released = 36,000 kJ + 12,000 kJ (the class says it first). Listen for 36,000 kJ (the electrical energy left out) and 24,000 kJ (subtracted).'),
  dict(show='s18-w3',stage='s18-sim:wedo/ans',note='= 48,000 kJ released outdoors. The released bar fills.'),
  dict(hide='s18-w',show=['s18-yd','s18-y','s18-y1'],stage='s18-sim:youdo',note='You do (the reading\'s we9): a unit releases 20.0 kJ outdoors and uses 5.0 kJ. How much heat did it remove from the house? This time the removed bar is the dashed one.'),
  dict(show='s18-yq',timer=240,label='you do, 4 min',note='Four minutes of silent work with the two frames. Circulate: released = removed + electrical, so removed = released − electrical. Listen for 25.0 kJ (added) and 4.0 (a ratio).'),
  dict(hide='s18-yq',show='s18-ya',stage='s18-sim:youdo/ans',note='Removed = 20.0 kJ − 5.0 kJ = 15.0 kJ. Check: 15.0 kJ + 5.0 kJ = 20.0 kJ released. The dashed bar fills. Slide 3\'s question is answered: the unit pays with electrical energy, and that leaves as heat too.')]))
# ---------- 19 no one reaches absolute zero: the third law (wide b20; top; cold; predict; record; the check alone; the rule card; never)
S.append(slide('s19','t-concept wide','No one reaches absolute zero: the third law','Third law','Reading §10.1.4',f'''    {sim('s19-sim','ladder','A vertical scale of temperatures in kelvins, each gridline one tenth of the one above: the surface of the Sun 5,772 kelvins, water boils 373.15, the Texas record high 322, ice melts 273.15, the Texas record low 243; then dry ice 194.65 and liquid nitrogen about 77 kelvins; then the scale extends down to atoms cooled in 2021 to 38 picokelvins; then an arrow down off the scale, 0 kelvins, infinitely far down.')}
{band('s19-row','b20',caps('s19',[('Temperatures in kelvins. Each gridline is one tenth of the one above.','the scale'),('Dry ice and liquid nitrogen: colder, and still far from zero.','colder'),
  ('In 2021, a lab set a cooling record. How close to 0 K?','predict'),('An effective 38 pK: 38 trillionths of a kelvin.','the record'),('0 K would lie infinitely far down this scale.','the answer picture')]))}
{cover('s19-cq',check('s19',['Atoms are cooled to an effective 38 pK.','What does the third law say?'],['A strong enough method can reach 0 K.','They are already at 0 K.','They can get closer, but never reach 0 K.'],True,
  'Absolute zero can be approached, never reached.','C',['No method of cooling reaches 0 K, however good.','38 pK is close to zero, but it is not zero.','Correct. Absolute zero can be approached, ever more closely, but not reached.']),'check','pcover pchk')}
{cover('s19-cv',rulecard('s19-rule',['Third law: absolute zero can be approached, but never reached.','Each cooling step removes only part of the energy left.'],tag='The third law'),'rule')}''',
 '§10.1.4, No one reaches absolute zero: the third law. The reading: "Unit 7 met absolute zero, 0 K, the zero of the Kelvin scale. The third law of thermodynamics describes matter there, and it comes with a finding that holds for every method of cooling: absolute zero can be approached, ever more closely, but never reached in a finite number of steps (Masanes and Oppenheim, 2017). Cooling works by letting heat flow out of a sample into something colder, and each step removes only part of the energy that is left." '
 'Unit 7\'s kelvins: K = °C + 273.15; 0 K = −273.15 °C (escala Kelvin; cero absoluto). The Texas records: 120 °F at Seymour in 1936 and at Monahans in 1994, 322 K; −23 °F at Tulia in 1899 and at Seminole in 1933, 243 K. Liquid nitrogen boils at about 77 K (77.34 K). The 2021 record: a team of physicists using a drop tower in Bremen, Germany, reported rubidium atoms at an effective 38 picokelvins, found from how slowly the atoms moved (Deppner and others, 2021). The page\'s "A room" rung (298.15 K) is left out (plan call 11). '
 'The check is the bank\'s u101-r11, cut to three options and to the 35-word budget; the bank\'s full stem: "A lab cools a gas of atoms to an effective 38 trillionths of a kelvin. What does the third law say about cooling it further?"; its options: "It can be cooled closer to 0 K, but never all the way" (right) / "It can reach 0 K with a strong enough method" / "It is already at 0 K, since the difference is too small to matter" / "It can be cooled below 0 K, to negative kelvins". '
 'The plan\'s: "A lab cools atoms to an effective 38 trillionths of a kelvin." "What does the third law say about cooling further?" (A It can reach 0 K with a strong enough method. / B It is already at 0 K: the difference is too small. / C It can get closer to 0 K, but never all the way.). '
 '<b>Honors (notes only; never on a slide or assessed):</b> the third law itself, in terms of entropy: the entropy of a pure, perfect crystal at absolute zero, 0 K, is zero; at 0 K a perfect crystal has only one possible arrangement. ' + mis(6),
 [dict(show=['s19-sim','s19-row','s19-p0'],stage='s19-sim:top',focus='s19-sim',note='§10.1.4, No one reaches absolute zero: the third law. Temperatures in kelvins (Unit 7: K = °C + 273.15). Each gridline is one tenth of the one above: a log scale. The Sun, boiling water, Texas\'s record high and low, melting ice.'),
  dict(show='s19-p1',stage='s19-sim:cold',note='Dry ice, 194.65 K, and liquid nitrogen, about 77 K: colder, and still far from zero.'),
  dict(show='s19-p2',note='Prediction: in 2021, a lab set a cooling record. How close to 0 K? Students write a number in kelvins.'),
  dict(show='s19-p3',stage='s19-sim:record',note='An effective 38 pK: 38 trillionths of a kelvin, rubidium atoms in a drop tower in Bremen, Germany, found from how slowly they moved. Close to zero, but not zero. The prediction\'s answer.'),
  dict(hide=['s19-sim','s19-row'],show=['s19-cq','s19-check'],note='Hands up for A, B or C. Listen for "a strong enough method gets there" (misconception 6).'),
  ansframe('s19','C',ans_note('C','they can get closer, but never reach 0 K. Absolute zero can be approached, ever more closely, but not reached.',[('A','a strong enough method can reach 0 K','no method of cooling reaches 0 K; that holds for every method, however good.'),('B','they are already at 0 K','38 pK is close to zero, but it is not zero; the third law says 0 K is never reached.')])),
  dict(hide='s19-cq',show=['s19-cv','s19-rule'],note='Students copy the rule card. Third law: absolute zero can be approached, but never reached. Each cooling step removes only part of the energy left. Tercera ley de la termodinámica.'),
  dict(hide='s19-cv',show=['s19-sim','s19-row','s19-p4'],stage='s19-sim:never',focus='s19-sim',note='The answer\'s picture: 0 K would lie infinitely far down this scale. Approached, never reached.')]))
# ---------- 20 checkpoint routine
steps = [('Think · 30 s','alone, no talking'),('Talk · 60 s','tell your partner, then listen'),('Write · 90 s','use the sentence frames'),('Self-check','Did you say which way energy moves, and where it ends?'),('Compare','read the sample and fix one line')]
sr = '\n'.join(f'        <li id="s20-s{k+1}"><b class="lbl">{a}</b><span>{b}</span></li>' for k, (a, b) in enumerate(steps))
S.append(slide('s20','t-routine','Checkpoint routine','Checkpoint','Objectives 10.1.2 to 10.1.4',f'''    <div class="card prompt"><p>Each checkpoint uses five steps.</p></div>
    {rail('s20')}
    <ol class="steprows">
{sr}
    </ol>''',
 'Routine for slides 21 to 23: think 30 s, talk 60 s, write 90 s, self-check, compare, as 7.1. The self-check adds the thread: "Did you say which way energy moves, and where it ends?" (the plan\'s "the energy" cut for the 35-word budget) 7.1\'s lead-in, "tick each criterion", is said.',
 [dict(note='Explain that the routine repeats for each question.')]+
 [dict(cls=dict([(f's20-r{j+1}','done') for j in range(k)]+[(f's20-s{j+1}','') for j in range(k)]+[(f's20-r{k+1}','now'),(f's20-s{k+1}','now')]),label=['think','talk','write','self-check','compare'][k],note=n) for k,n in enumerate(['Think: silent, no pencils.','Talk: partner A first, then partner B.','Write: the sentence frames and word bank stay on screen.','Self-check: tick each criterion you met. Did you say which way energy moves, and where it ends?','Compare: read the sample answer and fix one line.'])]))
# ---------- 21 to 23 checkpoints
def checkpoint(sid, title, ref, prompt, read, fr_lines, bank_w, crit, sample, notes, listen, bank_split=None):
    p = sid
    reg(prompt, p + '-pr'); reg(sample, p + '-sample')
    fl = ''.join(f'<li>{x}</li>' for x in fr_lines); cr = ''.join(f'<li>{c}</li>' for c in crit)
    body = f'''    <div class="card prompt reg" id="{p}-pr"><p>{prompt}</p></div>
    {rail(p)}
    <div class="rt-main">
      <div class="acc">
        <div class="card phase" id="{p}-read" data-label="read"><p class="big">{read}</p></div>
        <div class="card phase" id="{p}-think" data-label="think 30 s"><p class="big">Think alone. Do not talk yet.</p></div>
        <div class="card phase" id="{p}-talk" data-label="talk 60 s"><p class="big">Tell your partner your answer. Then listen.</p></div>
        <div class="card phase" id="{p}-write" data-label="write 90 s"><p class="tag">Write</p><ol class="frames">{fl}</ol>{bank(bank_w, split=bank_split)}</div>
        <div class="card phase" id="{p}-check" data-label="self-check"><p class="tag">Self-check: did you write</p><ul class="crit">{cr}</ul></div>
        <div class="card phase reg" id="{p}-sample" data-label="sample answer"><p class="tag">Sample answer</p><p>{sample}</p></div>
      </div>
      <div class="timer"></div>
    </div>'''
    fr = [dict(show=f'{p}-read',note=notes[0]),
          dict(hide=f'{p}-read',show=f'{p}-think',cls={f'{p}-r1':'now'},timer=30,note='Silent thinking. No pencils yet.'),
          dict(hide=f'{p}-think',show=f'{p}-talk',cls={f'{p}-r1':'done',f'{p}-r2':'now'},timer=60,note='Partner A speaks first, then B. Listen for: '+listen),
          dict(hide=f'{p}-talk',show=f'{p}-write',cls={f'{p}-r2':'done',f'{p}-r3':'now'},timer=90,note='Students write in notebooks with the frames; the word bank stays up.'),
          dict(show=f'{p}-check',cls={f'{p}-r3':'done',f'{p}-r4':'now'},note='Students tick each criterion they met and fix one line. Did they say which way the energy moves, and where it ends? ' + notes[2]),
          dict(show=f'{p}-sample',hide=f'{p}-pr',cls={f'{p}-r4':'done',f'{p}-r5':'now'},note='The question steps back for the sample (the 35-word budget). ' + notes[1])]
    return slide(sid,'t-routine',title,'Checkpoint',ref,body,'Routine: think 30 s, talk 60 s, write 90 s, self-check, compare. The question stays on screen until the sample.',fr)
S.append(checkpoint('s21','Checkpoint 1','Objective 10.1.2',
  'A cook reads a thermometer the moment it touches the soup. Explain the error.',
  'Read the question. What does a thermometer read?',
  [f'A thermometer reads its own {GAP}.',f'Heat flows into it until the two reach {GAP}.',f'So the cook waits until the reading is {GAP}.'],
  ['temperature','thermal equilibrium','steady','cold','hotter'],
  ['it reads its own temperature?','heat flows until one temperature?','wait for a steady reading?'],
  'A thermometer reads its own temperature. Heat flows into it until the two reach thermal equilibrium. So the cook waits until the reading is steady.',
  ['Read the prompt aloud. Ask: on slide 10, when did the thermometer\'s reading match B?','Compare with the sample. The reading: "A thermometer reports its own temperature, so a cooking thermometer must stay in the food until its reading holds steady. Then no net heat flows between them, and the two are at the same temperature." (slide 10).',
   'The criteria in full: a thermometer shows its own temperature; heat flows between the soup and the thermometer until they are at one temperature (thermal equilibrium); only the steady reading is the soup\'s temperature (the zeroth law).'],
  '"the thermometer makes its own heat", "the soup cools down to the thermometer" (the bank\'s u101-r4 wrong options).', bank_split=2))
S.append(checkpoint('s22','Checkpoint 2','Objective 10.1.3',
  'A student says a car engine uses up most of its fuel\'s energy. Explain the error.',
  'Read the question. Can energy be used up?',
  [f'Energy is never {GAP} or destroyed.',f'About 12 to 30% of the fuel energy {GAP} the car.',f'The rest becomes {GAP} energy in the engine, exhaust and air.'],
  ['created','moves','thermal','used up','electrical'],
  ['energy is conserved?','a part moves the car?','the rest is thermal energy?'],
  'Energy is never created or destroyed. About 12 to 30% of the fuel energy moves the car. The rest becomes thermal energy in the engine, exhaust and air.',
  ['Read the prompt aloud. Ask: on slide 11, where did the other 400 kJ go?','Compare with the sample. The reading: "None of the energy is used up; most of it ends as thermal energy that warms the surroundings." (slides 11 and 12).',
   'The criteria in full: energy is conserved (the first law); a part moves the car; the rest is thermal energy that warms the engine, the exhaust and the air; none is used up.'],
  '"the engine burns the energy away", "friction destroys it" (' + mis(4) + ' The bank\'s u101-r6 wrong options.)'))
S.append(checkpoint('s23','Checkpoint 3','Objective 10.1.4',
  'A student leaves the fridge door open to cool the kitchen. Explain the error.',
  'Read the question. Where does a fridge put the heat it removes?',
  [f'The fridge removes heat from the kitchen air in {GAP}.',f'Its coils release that heat into the same {GAP}.',f'They add the {GAP} energy too, so the kitchen warms.'],
  ['front','kitchen','electrical','outdoors','cold'],
  ['the heat comes back at the coils?','the electrical energy ends as heat?','so the kitchen warms?'],
  'The fridge removes heat from the kitchen air in front. Its coils release that heat into the same kitchen. They add the electrical energy too, so the kitchen warms.',
  ['Read the prompt aloud. Ask: on slide 17, where did the air conditioner release its heat?','Compare with the sample. The bank\'s u101-r10: "The fridge only moves heat from one part of the kitchen to another, and its electrical energy also ends as heat there." An air conditioner cools a room because its hot side is outdoors (slides 17 and 18).',
   'The criteria in full: the heat removed returns to the kitchen at the coils; the electrical energy also ends as heat there; so the kitchen warms; an air conditioner cools a room because its hot side is outdoors.'],
  '"cold air pours out", "it cools if it runs long enough" (' + mis(5) + ' The bank\'s u101-r10 wrong options.)'))
# ---------- 24 predictions and exit ticket
def pa(p, n, letter, right, reason, lab):
    # the slide-4 stem is said, not shown: each answer card stays inside the 35-word budget with the hands-up line
    return f'''      <div class="card check done" id="{p}" data-label="{lab}" data-mode="none"><p class="tag">Question {n}</p><ol class="opts" data-lay="row"><li class="opt right"><b>{letter}</b><span>{right}</span></li></ol><p class="reason">{reason}</p></div>'''
BANK24 = ['heat','temperature','thermal energy','system','surroundings','electrical energy','first law','second law','conserved','joule']
SAMP = ['On its own, heat flows from hot to cold.','An air conditioner moves heat out because it uses electrical energy.',
        'Its outdoor unit releases more heat, because the electrical energy ends as heat too.','No air conditioner or engine can work without releasing heat.']
reg(' '.join(SAMP), 's24-sample')
S.append(slide('s24','t-routine t-exit','Predictions and exit ticket','Exit ticket','Objectives 10.1.1 to 10.1.4',f'''    <div class="stack">
      <div class="phaseA" id="s24-A" data-label="answers">
        <div class="stack">
{pa('s24-p1',1,'B',QO1[1],'Heat is energy that moves because two temperatures differ.','answer 1')}
{pa('s24-p2',2,'C',QO2[2],'Energy is never used up. Most ends as thermal energy.','answer 2')}
{pa('s24-p3',3,'A',QO3[0],'Absolute zero can be approached, but no method reaches it.','answer 3')}
        </div>
        <p class="handsup">Hands up if you predicted this.</p>
      </div>
      <div class="phaseB" id="s24-B" data-label="exit ticket">
        <div class="card prompt reg dq">{''.join(f'<p>{x}</p>' for x in DQ)}</div>
        <ol class="rail"><li id="s24-r1">Read the starters</li><li id="s24-r2">Write · 3 min</li><li id="s24-r3">Compare with the sample</li></ol>
        <div class="rt-main">
          <div class="acc">
            <div class="card phase" id="s24-fr" data-label="the starters"><p class="tag">Write: claim, evidence, reasoning</p><ol class="frames">
              <li>On its own, heat flows {GAP}.</li>
              <li>An air conditioner can move heat out of a cool house because {GAP}.</li>
              <li>The heat its outdoor unit releases is more than the heat it removes, because {GAP}.</li>
              <li>No air conditioner or engine can {GAP}.</li>
            </ol>
            <p class="bank" id="s24-bank"><b>Word bank:</b> ''' + ' '.join(f'<span>{b}</span>' for b in BANK24[:5]) + f'''</p>
            <p class="bank bank2" id="s24-bank2">''' + ' '.join(f'<span>{b}</span>' for b in BANK24[5:]) + f'''</p></div>
            <div class="card reg" id="s24-sm" data-label="sample"><p class="tag">Sample</p><div class="stack"><div id="s24-s1" data-label="sample: claim and evidence"><p>{SAMP[0]}</p><p>{SAMP[1]}</p></div><div id="s24-s2" data-label="sample: reasoning"><p>{SAMP[2]}</p><p>{SAMP[3]}</p></div></div></div>
          </div>
          <div class="timer"></div>
        </div>
      </div>
    </div>''',
 'Predictions from slide 4 come back first; students check their letters. The slide-4 stems are said, not shown (the 35-word budget). Each reason is the anticipation guide\'s own feedback, cut: ag1 "Disagree. Temperature measures how hot something is and tracks the average kinetic energy of its particles. Heat is energy that moves because two temperatures differ."; ag4 "Disagree. Energy is never used up. Most of the fuel\'s energy ends as thermal energy in the engine, the exhaust and the air."; ag5 "Disagree. Absolute zero can be approached ever more closely, but no method of cooling reaches it." '
 'Then the CER exit ticket on the driving question, which stays on screen throughout. The four starters and the word bank are the reading\'s ("Summarize in your notebook"; SEP 3(A)). The sample (the plan\'s four sentences) is one card in two presses, claim and evidence, then reasoning, the second half replacing the first (the 35-word budget; as one card it reads at grade 7.2, the second half alone at 8.8); the question stays visible. '
 'The criteria: claim, heat flows on its own from hot to cold, and the air conditioner moves it the other way only by using electrical energy; evidence, released outdoors = removed indoors + electrical energy (slides 17 and 18); reasoning, the first law (the electrical energy ends as heat too) and the second law (no engine or air conditioner works without releasing heat). Collect the exit tickets.',
 [dict(show=['s24-A','s24-p1'],note='Question 1 again (said): heat and temperature, are they two words for the same thing? Answer: B, no: temperature is how hot; heat is energy moving. Heat is energy that moves because two temperatures differ (slides 6 and 7). Hands up if you predicted it. Compare with the counts from slide 4.'),
  dict(hide='s24-p1',show='s24-p2',note='Question 2 again (said): a car burns fuel; where does most of the fuel\'s energy end up? Answer: C, it warms the engine, exhaust and air. Energy is never used up; most ends as thermal energy (slide 11).'),
  dict(hide='s24-p2',show='s24-p3',note='Question 3 again (said): could good enough equipment cool matter to exactly 0 K? Answer: A, no: only closer and closer. Absolute zero can be approached, but no method reaches it (slide 19).'),
  dict(hide='s24-A',show=['s24-B','s24-fr'],cls={'s24-r1':'done','s24-r2':'now'},timer=180,label='exit ticket, 3 min',note='Exit ticket on the driving question. Read the four starters aloud, then three minutes of writing; the word bank stays up. Circulate: the electrical energy in the evidence, both laws in the reasoning.'),
  dict(show=['s24-s1','s24-sm'],cls={'s24-r2':'done','s24-r3':'now'},note='Compare with the sample, two sentences at a time. Claim and evidence: on its own, heat flows from hot to cold. An air conditioner moves heat out because it uses electrical energy.'),
  dict(hide='s24-s1',show='s24-s2',note='Reasoning: its outdoor unit releases more heat, because the electrical energy ends as heat too. No air conditioner or engine can work without releasing heat. Collect the tickets.')]))
# ---------- 25 rate your learning
T = [(a, b, c) for (a, b), c in zip(ICAN, ['slides 6 to 9','slide 10','slides 11 and 12','slides 15 to 19'])]
rt = '\n'.join(f'        <li id="s25-t{k+1}"><span><b class="mono lbl">{a}</b> {b}</span><span class="rev small">Review: {c}</span></li>' for k, (a, b, c) in enumerate(T))
S.append(slide('s25','t-routine','Rate your learning','Reflect','All objectives',f'''    <div class="scale lbl"><span>1 finger: not yet</span><span>2 fingers: almost</span><span>3 fingers: I can teach it</span></div>
    <p class="tag">I can</p>
    <ol class="rate">
{rt}
    </ol>''',
 'Fingers 1 to 3 for each target. Students below 3 revisit the review slides named on the right, then the missions.',
 [dict(note='Explain the scale: 1 not yet, 2 almost, 3 I can teach it.')]+
 [dict(cls=dict([(f's25-t{j+1}','') for j in range(k)]+[(f's25-t{k+1}','now')]),label=f'target {k+1}',note=f'Fingers for target 10.1.{k+1}. Note who shows 1 and point to the review slides.') for k in range(4)]))
# ---------- 26 next
S.append(slide('s26','t-summary tnext','Next','Next','Missions 10.1',f'''    <div class="mrow m3">
      <div class="mission card">{use('ic-m1','Icon: a thermometer beside a heat arrow')}<b>Heat or temperature?</b><span>5 cases</span></div>
      <div class="mission card">{use('ic-m2','Icon: four boxes numbered 0 to 3')}<b>Which law?</b><span>5 cases</span></div>
      <div class="mission card">{use('ic-m3','Icon: an energy account: a chemical bar splitting into heat arrows, and an electrical bar')}<b>Follow the energy</b><span>5 cases</span></div>
    </div>
    <div class="card"><p class="big">Next: Lesson 10.2 asks why the same heat warms some substances more than others.</p></div>''',
 'Missions for Lesson 10.1 (the page): Heat or temperature? (5 cases: heat, temperature, thermal energy and their units), Which law? (5 cases: the zeroth, first, second and third laws in everyday life), Follow the energy (5 cases: energy accounts for air conditioners, cars and stoves). '
 'The page\'s Next: "Missions for Lesson 10.1: Heat or temperature?, Which law? and Follow the energy. Lesson 10.2 then asks why the same heat warms some substances more than others." (the second sentence, as one line). The missions fill the rest of period 2, about 5 minutes.',
 [dict(note='Point to the three missions. Next: Lesson 10.2 asks why the same heat warms some substances more than others.')]))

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
# budget.json: each slide's minutes, the sum of its frames' t (B8)
BUD = {k: round(sum(v), 3) for k, v in TIMES.items()}
open(os.path.join(os.path.dirname(__file__), 'budget.json'), 'w', encoding='utf-8').write(json.dumps(BUD) + '\n')
P1, P2 = sum(BUD[f's{i:02d}'] for i in range(1, 14)), sum(BUD[f's{i:02d}'] for i in range(14, 27))
assert all(abs(BUD[f's{i+1:02d}'] - m) < 1e-9 for i, m in enumerate(PLAN_MIN)), [(f's{i+1:02d}', BUD[f's{i+1:02d}'], m) for i, m in enumerate(PLAN_MIN) if abs(BUD[f's{i+1:02d}'] - m) > 1e-9]
assert abs(P1 - 42.0) < 1e-9 and abs(P2 - 42.25) < 1e-9, (P1, P2)
# the register blocks above grade 8 (the readability audit's rule), the checks' word counts: printed, and to a path outside the repo
# when asked
hi = [r for r in REG if r[1] > 8]
if os.environ.get('CHECKS101'): open(os.environ['CHECKS101'], 'w', encoding='utf-8').write(json.dumps({'checks': CHECKS, 'register': REG}, indent=1, ensure_ascii=False) + '\n')
print('slides:', len(S), '; register blocks over grade 8:', hi or 'none')
