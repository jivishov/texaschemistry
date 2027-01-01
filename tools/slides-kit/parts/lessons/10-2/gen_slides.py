# Generates slides.html: the 25 slides of Lesson 10.2, Specific heat (workshop/plan/10-2.md revision 2, section 5; brief 01 section B).
# Run by build.py 10 2. Helpers copied and adapted from parts/lessons/10-1/gen_slides.py (itself from 7.4's and 7.1's; lessons never
# import each other).
# Each animation is placed only in the rooms the scratch bench proved for its stage (gen_scratch.py ROOMS): the hook with its two-line
# band (slide 2); the launch with its two-line band (slide 3); a wide concept slide's picture over its band b<C>0 (C caption-row lines
# at 44 px): b10 on slides 6, 8, 9, 14 and 15, b20 on slides 7, 11, 17 and 18; slide 15's side column (640 px, the Watch) beside the
# picture over its band b10; slide 12's summary column; the example column of slides 10 and 16 (58 : 42). A card, a rule card, a Watch
# or a check covers the picture area (pcover; a check pchk), one at a time, as 10.1 covered its pictures; slide 15's Watch stands in
# the side column, because its last step and the picture's `three` come on the same press.
import json, os, re, html as H
HERE = os.path.dirname(__file__)
OUT = os.path.join(HERE, 'slides.html')
def js(v): return json.dumps(v, ensure_ascii=False)
# minutes per frame: plan section 5's frame minutes, in order (slides 1, 19 to 22, 24 and 25 take 10.1's frame minutes for the same
# slides, 26, 20 to 23, 25 and 26). Slide 23's sample is two presses of 0.25 (the plan's one 0.5 frame; the 35-word budget, as 10.1's).
TIMES = {
 's01':[0.5], 's02':[0.25,0.5,0.25,0.25,0.5], 's03':[0.25,0.5,0.25,0.5,0.25,1.0,0.25], 's04':[0.5,0.75,0.75], 's05':[0.5,1.0,0.75],
 's06':[0.25,1.0,0.5,1.0,0.25,0.25,0.5,0.5,0.5], 's07':[0.25,1.0,0.5,1.0,0.25,0.5], 's08':[0.25,0.5,1.0,0.25,0.5,0.25,1.0,0.5,0.25,0.5],
 's09':[0.25,1.0,0.5,1.0,0.25,0.5,0.25,1.0,0.5,0.25], 's10':[0.25,0.25,0.25,0.25,0.25,0.25,0.25,0.5,0.5,0.25,3.0,0.5],
 's11':[1.0,0.25,0.25,0.25,0.25,0.25,0.25,0.25,0.25,1.0,0.5,0.25], 's12':[0.25,0.25,0.25,0.25,0.25,0.25,0.5],
 's13':[0.25,1.5,0.25,0.25,0.25], 's14':[0.25,1.0,0.5,1.0,0.25,0.25], 's15':[1.0,0.25,0.25,0.25,0.25,1.0,0.5,1.0,0.5],
 's16':[0.25,0.25,0.25,0.25,0.25,0.25,0.5,0.25,0.25,3.0,0.5], 's17':[0.5,0.25,1.0,0.5,0.5,0.25,1.0,0.5,1.0], 's18':[0.25,0.5,0.25,0.5,0.25,1.0,0.25,0.5],
 's19':[0.5,0.1,0.1,0.1,0.1,0.1], 's20':[0.2,0.5,1,1.5,0.025,0.025], 's21':[0.2,0.5,1,1.5,0.025,0.025], 's22':[0.2,0.5,1,1.5,0.025,0.025],
 's23':[0.5,0.5,0.5,0.5,3.0,0.25,0.25], 's24':[0.2,0.2,0.2,0.2,0.2], 's25':[0.5]}
PLAN_MIN = [0.5,1.75,3.0,2.0,2.25,4.75,3.5,5.0,5.5,6.5,4.75,2.0, 2.5,3.25,5.0,6.0,5.5,3.5,1.0,3.25,3.25,3.25,5.5,1.0,0.5]
NOTES_ALL = {}
def frames(sid, fr):
    assert len(TIMES[sid]) == len(fr), (sid, len(TIMES[sid]), len(fr))
    for f, t in zip(fr, TIMES[sid]): f['t'] = t
    # the runtime's cue names the next frame by its first shown block's data-label: containers (hosts, bands, covers) go after the
    # block the frame is about
    for f in fr:
        if isinstance(f.get('show'), list):
            f['show'] = sorted(f['show'], key=lambda i: bool(re.search(r'-(sim\d?|row\w?|side|cv\d?|cq\d?|tl|col|band)$', i)))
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
# number after it (7.4's nb_text, the units this lesson prints; J/(g·°C) added)
UNITS = r'kJ|J|°C|°F|g|kg|m|s|min'
def nb_text(t):
    t = t.replace('final − initial', 'final&nbsp;−&nbsp;initial')
    t = re.sub(r'(\d\.?) (J/\(g·°C\))', r'\1&nbsp;\2', t)
    t = re.sub(rf'(\d\.?) ({UNITS})(?![\w/²³])', r'\1&nbsp;\2', t)
    t = re.sub(r'(\S) ([÷×−=+≈→]) ([\d(−+])', r'\1&nbsp;\2&nbsp;\3', t)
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
# fix round 01a (review 01, finding 2): a worked equation with more than one "=" breaks only before an "=", and the next line starts
# with "=": the first piece keeps its left side with its first right side, each later piece is "= ..." (nowrap each)
def eqlead(s):
    parts = s.split(' = ')
    if len(parts) < 3:
        return eqline(s)
    spans = [parts[0] + ' = ' + parts[1]] + ['= ' + p for p in parts[2:]]
    return ' '.join(f'<span class="nw">{x}</span>' for x in spans)
# fix round 01b (Z2): an answer line keeps its letter with the words after it, and an answer that opens with an equation breaks only
# before an "=" (01a's eqlead rule): the letter, the left side and (with two "=") the first right side stay together, each later "= ..."
# piece keeps its value and unit, the rest of the sentence wraps freely
def ansline(right, ans):
    m = re.match(r'(.*?\.)(?:\s+(.*))?$', ans)
    first, rest = (m.group(1), m.group(2) or '') if m and ' = ' in m.group(1) else (ans, '')
    if ' = ' not in first:
        return f'{right}.&nbsp;{ans}'
    parts = first.split(' = ')
    head, tail = (parts[0] + ' = ' + parts[1], parts[2:]) if len(parts) >= 3 else (parts[0], parts[1:])
    toks = tail[-1].split(' ')
    spans = [f'{right}. {head}'] + ['= ' + p for p in tail[:-1]] + ['= ' + ' '.join(toks[:2])]
    more = ' '.join(toks[2:])
    return ' '.join(f'<span class="nw">{x}</span>' for x in spans) + (' ' + more if more else '') + (' ' + rest if rest else '')
# a sentence that is a chain of equations (it opens with a symbol and an "=", and has two "=" or more) breaks only before an "="
def eqtext(t):
    out = []
    for x in re.split(r'(?<=\.)\s+', t):
        out.append(eqlead(x) if re.match(r'^[A-Za-zΔ]{1,3} = ', x) and x.count(' = ') >= 2 else x)
    return ' '.join(out)
def slide(sid, cls, title, sec, ref, body, notes, fr):
    per = '1' if int(sid[1:]) <= 12 else '2'
    body = gapkeep(nb_html(body))
    NOTES_ALL.setdefault(sid, []).append(notes)
    BODIES[sid] = (title, body)
    return f'''<section class="slide {cls}" id="{sid}" data-period="{per}" data-title="{H.escape(title, quote=True)}" data-sec="{sec}" data-ref="{ref}">
  <h2>{title}</h2>
  <div class="body">
{body}
  </div>
  <aside class="notes">{notes}</aside>
  {frames(sid, fr)}
</section>
'''
BODIES = {}
# as the readability audit counts: tokens with a letter
def words(t): return len([w for w in re.sub(r'<[^>]+>', ' ', t).replace('&nbsp;', ' ').split() if re.search(r'[A-Za-z]', w)])
# the stricter count (plan section 10 item 6): every token, numbers and symbols included
def tokens(t): return len(re.sub(r'<[^>]+>', ' ', t).replace('&nbsp;', ' ').split())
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
LAY = {'col': (' col1', 'col'), 'row': ('', 'row'), 'r4': (' r4', 'row'), 'g2': (' g2', '2x2')}
def check(p, q, opts, lay, ans, right, fb):
    # q: the stem's sentences; opts: three options (conceptual) or four (numeric); lay: col (stacked), row, r4 (four in one row), g2
    # (2 x 2); ans: the answer line; fb: one feedback line per option (the plan's, from the bank, cut: the right one "Correct." first).
    # The check frame stays inside the 35-word budget, the answer frame too (the stem steps back, as 7.1's); CHECKS records the counts
    qs = ' '.join(q)
    nq, no, na = words(qs), sum(words(o) for o in opts), words(ans)
    assert nq + no <= 35, (p, nq + no)
    assert no + na <= 35, (p, no + na)
    for f in fb + q + opts + [ans]:
        for s in re.split(r'(?<=[.?!])\s+', f):
            assert tokens(s) <= 14, (p, s)
    c, L = LAY[lay]
    CHECKS[p] = dict(right=right, lay=L, check_words=nq + no, answer_words=no + na, q=qs, opts=opts, ans=ans, fb=fb)
    return f'''      <div class="card check" id="{p}-check" data-label="check">
        <p class="tag">Check</p>
        <p class="q" id="{p}-q">{qs}</p>
        <ol class="opts{c}" id="{p}-opts" data-lay="{L}">{optli(p, opts, right, fb)}</ol>
        <div class="af"><p class="ans" id="{p}-ans" data-label="answer">{ansline(right, ans)}</p><p class="fb" aria-live="polite"></p></div>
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
CAPS = []
def caps(p, rows, stages, start=0):
    # the caption rows; stages: the stage each row shows (None: a prediction row over the stage before it), for the report's table
    for (t, lab), st in zip(rows, stages): CAPS.append((p, t, st))
    return [(f'{p}-p{k+start}', r[0], r[1]) for k, r in enumerate(rows)]
def cover(i, inner, lab, cls='pcover'):
    return f'    <div class="{cls}" id="{i}" data-label="{lab}">{inner}</div>'
def rulecard(i, lines, tag='Rule', lab='rule'):
    reg(' '.join(lines), i)
    return f'<div class="card rule reg" id="{i}" data-label="{lab}"><p class="tag">{tag}</p>' + ''.join(f'<p class="big">{t}</p>' for t in lines) + '</div>'
def stepcard(i, tag, lines, lab, head=None):
    # a Watch card: an optional heading line, then one line per press (each its own block)
    hd = f'<p class="wq" id="{i}-q" data-label={js(head[1])}>{head[0]}</p>' if head else ''
    ls = ''.join(f'<li id="{i}{k+1}" data-label={js(l)}>{t}</li>' for k, (t, l) in enumerate(lines))
    return f'<div class="card steps4 reg" id="{i}" data-label="{lab}"><p class="tag">{tag}</p>{hd}<ol class="wsteps">{ls}</ol></div>'
GAP = '<span class="gap"></span>'
# a word bank: the label and its pills; split=k: two lines, the label and the first k pills, then the rest (no pill alone on a line)
def bank(xs, cls='', split=None):
    c = f'bank{(" " + cls) if cls else ""}'
    if not split: return f'<p class="{c}"><b>Word bank:</b> ' + ' '.join(f'<span>{b}</span>' for b in xs) + '</p>'
    return (f'<p class="{c}"><b>Word bank:</b> ' + ' '.join(f'<span>{b}</span>' for b in xs[:split]) + '</p>'
            f'<p class="{c} bank2">' + ' '.join(f'<span>{b}</span>' for b in xs[split:]) + '</p>')
# the lesson sheet's misconceptions and their corrections (the blueprint's words, numbered as the lesson sheet numbers them), for the notes
MIS = {1: ('"The same heat raises every substance\'s temperature by the same amount."', '"1,000 J warms 100 g of water by 2.39 °C but 100 g of copper by 26.0 °C (§10.2.1)."'),
       2: ('"A substance with a high specific heat is hotter."', '"Specific heat says how much energy each degree costs, not how hot a thing is (§10.2.1)."'),
       3: ('"A metal bench feels colder than a wooden one because it is colder."', '"Both are at the air\'s temperature. The metal carries heat away from your hand faster (§10.2.1; u102-r2)."'),
       4: ('"The final temperature is the temperature change."', '"Find ΔT first, as final minus initial, and keep its sign (§10.2.2)."'),
       5: ('"El Paso\'s nights are cool only because it is far from the ocean."', '"Dry, clear air, elevation and the mixing of the Gulf matter too, and the data alone cannot say how much each contributes (§10.2.4; u102-r11)."')}
def mis(n): return f'Misconception {n} (the lesson sheet): {MIS[n][0]} Its correction: {MIS[n][1]}'
# the word, legend and mission icons (lesson sprite, new; the four clicker keys as 10.1's). Colors as the legend and plan section 3:
# heat an --heat arrow, temperature the --temp thermometer, objects --card2 with --ink outlines, m and c --ink
SPRITE = '''<svg class="sprite" aria-hidden="true" style="position:absolute;width:0;height:0;overflow:hidden"><defs>
<symbol id="ic-next" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M48 30v40l32-20Z" class="f-acc"/></symbol>
<symbol id="ic-back" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M72 30v40L40 50Z" class="f-acc"/></symbol>
<symbol id="ic-blank" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><rect x="34" y="30" width="52" height="34" rx="4" class="f-ink"/><path d="M52 74h16" class="k-ink" stroke-width="5" stroke-linecap="round"/></symbol>
<symbol id="ic-start" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M30 34v-8h10M90 34v-8H80M30 66v8h10M90 66v8H80" fill="none" class="k-acc" stroke-width="5" stroke-linecap="round"/><path d="M52 38v24l20-12Z" class="f-acc"/></symbol>
<symbol id="ic-sh" viewBox="0 0 160 120"><path d="M4 50h34V38l22 20-22 20V66H4Z" class="f-heat"/><rect x="66" y="30" width="56" height="56" rx="6" class="f-card2 k-ink" stroke-width="3"/><text x="94" y="66" text-anchor="middle" font-size="24" font-weight="700" class="f-ink">1 g</text><rect x="132" y="12" width="16" height="70" rx="8" class="f-card2 k-ink" stroke-width="3"/><rect x="137" y="40" width="6" height="44" class="f-temp"/><circle cx="140" cy="92" r="13" class="f-temp k-ink" stroke-width="3"/></symbol>
<symbol id="ic-hc" viewBox="0 0 160 120"><path d="M22 34h96l-10 46H32Z" class="f-card2 k-ink" stroke-width="3" stroke-linejoin="round"/><rect x="118" y="38" width="38" height="12" rx="6" class="f-card2 k-ink" stroke-width="3"/><path d="M58 118V100H46l24-18 24 18H82v18Z" class="f-heat"/><rect x="40" y="6" width="14" height="52" rx="7" class="f-card2 k-ink" stroke-width="3"/><rect x="44" y="26" width="6" height="30" class="f-temp"/></symbol>
<symbol id="ic-q" viewBox="0 0 160 120"><rect x="6" y="30" width="44" height="60" rx="6" class="f-card2 k-ink" stroke-width="3"/><rect x="110" y="30" width="44" height="60" rx="6" class="f-card2 k-ink" stroke-width="3"/><path d="M54 50h30V36l22 24-22 24V70H54Z" class="f-heat"/></symbol>
<symbol id="ic-m" viewBox="0 0 160 120"><path d="M80 18v74M36 30h88" class="k-ink" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M20 62l16-32 16 32Z M108 62l16-32 16 32Z" class="f-card2 k-ink" stroke-width="3" stroke-linejoin="round"/><rect x="48" y="92" width="64" height="14" rx="6" class="f-card2 k-ink" stroke-width="3"/><text x="124" y="58" text-anchor="middle" font-size="22" font-weight="700" class="f-ink">g</text></symbol>
<symbol id="ic-c" viewBox="0 0 160 120"><rect x="34" y="10" width="92" height="100" rx="18" class="f-card2 k-ink" stroke-width="3"/><text x="80" y="84" text-anchor="middle" font-size="70" font-weight="700" font-style="italic" class="f-ink">c</text></symbol>
<symbol id="ic-dt" viewBox="0 0 160 120"><rect x="40" y="6" width="28" height="84" rx="14" class="f-card2 k-ink" stroke-width="3"/><rect x="48" y="30" width="12" height="68" class="f-temp"/><circle cx="54" cy="98" r="17" class="f-temp k-ink" stroke-width="3"/><path d="M84 30h10v44H84" fill="none" class="k-temp" stroke-width="5"/><text x="126" y="64" text-anchor="middle" font-size="40" font-weight="700" class="f-temp">Δ</text></symbol>
<symbol id="ic-m1" viewBox="0 0 160 120"><path d="M30 20h100l-10 50H40Z" class="f-card2 k-ink" stroke-width="3" stroke-linejoin="round"/><path d="M70 118V98H56l24-22 24 22H90v20Z" class="f-heat"/><rect x="118" y="2" width="16" height="56" rx="8" class="f-card2 k-ink" stroke-width="3"/><rect x="123" y="20" width="6" height="36" class="f-temp"/></symbol>
<symbol id="ic-m2" viewBox="0 0 160 120"><rect x="28" y="22" width="104" height="80" rx="10" class="f-card2 k-ink" stroke-width="3"/><text x="80" y="86" text-anchor="middle" font-size="64" font-weight="700" class="f-ink">?</text></symbol>
<symbol id="ic-m3" viewBox="0 0 160 120"><circle cx="80" cy="22" r="14" fill="none" class="k-ink" stroke-width="4"/><rect x="6" y="62" width="68" height="50" rx="6" class="f-card2 k-ink" stroke-width="3"/><path d="M14 80q8-8 16 0t16 0t16 0" fill="none" class="k-ink" stroke-width="3"/><rect x="86" y="62" width="68" height="50" rx="6" class="f-card2 k-ink" stroke-width="3"/><circle cx="102" cy="80" r="3" class="f-ink"/><circle cx="122" cy="92" r="3" class="f-ink"/><circle cx="140" cy="78" r="3" class="f-ink"/></symbol>
</defs></svg>'''
S = []
DQ1, DQ2 = 'Galveston and El Paso have almost the same average afternoon high.', 'Why does the coast cool off so much less at night?'
DQ = [DQ1, DQ2]
reg(' '.join(DQ), 'the driving question')
OPENER = ('"Galveston and El Paso have almost the same average daily high, 78.8 °F and 78.6 °F. Yet El Paso\'s nights are far cooler. On an average '
          'day its temperature swings 24.8 °F between afternoon and dawn, while Galveston\'s swings only 13.0 °F. One reason is the Gulf of America '
          '(formerly Gulf of Mexico). Water takes a great deal of energy to warm, and the Gulf spreads the Sun\'s energy through a deep layer of water, '
          'so it warms and cools slowly. This chapter puts a number on that difference."')
# ---------- 1 cover
S.append(slide('s01','t-cover','Specific heat','Lesson 10.2','Reading §10.2',f'''    <div class="card dq reg"><p class="tag">Driving question</p>{''.join(f'<p>{x}</p>' for x in DQ)}</div>
    <div class="r800">
      <div class="key">{use('ic-next','Next button',vb='0 0 120 100')}<b>Next</b><span>next step</span></div>
      <div class="key">{use('ic-back','Back button',vb='0 0 120 100')}<b>Back</b><span>one step back</span></div>
      <div class="key">{use('ic-blank','Blank button',vb='0 0 120 100')}<b>Blank</b><span>zoom part by part<br>twice fast: blank</span></div>
      <div class="key">{use('ic-start','Start button',vb='0 0 120 100')}<b>Start</b><span>full screen</span></div>
    </div>''',
 '<b>Driving question</b> (the page\'s and the blueprint\'s, two sentences): "Galveston and El Paso have almost the same average afternoon high. Why does the coast cool off so much less at night?" Slide 3 shows the data; slides 17 and 18 answer it; the exit ticket (slide 23) argues it. The thread, "Each degree costs water more energy.", closes slide 12 and is slide 17\'s rule card. '
 '<b>Periods.</b> Two periods. Period 1 is slides 1 to 12 (about 41.5 minutes by the frame minutes): the hook and the launch, what specific heat measures and what it is not, q = mcΔT, the sign of q, I do, we do, you do, finding c and naming the metal, and the one-picture summary; then the mission set Heat it up. '
 'Period 2 is slides 13 to 25 (about 43.5 minutes): the warm-up, a close match, finding ΔT or m, I do, we do, you do, coast and desert, day and night, the checkpoints, the predictions and the exit ticket, the rating and Next; then the missions Find the unknown and Coast and desert. '
 '<b>Order.</b> Unit 10: 10.1 heat and the four laws; 10.2 specific heat; 10.3 calorimetry; 10.4 exothermic and endothermic; 10.5 thermochemical equations. '
 '<b>Left out on purpose.</b> The calorimeter is Lesson 10.3; changes of state (heat that boils instead of warms) are Lesson 10.4; molar heat capacity is Honors (notes of slides 5 and 6 only). Thermal conductivity is named once (slide 7), not taught. '
 '<b>No lab in 10.2</b>, so no safety card. '
 '<b>Color code</b> (10.1\'s, on slide 5): heat is a red-orange arrow, into a sample when q is positive and out of it when q is negative; temperature is teal (every temperature and ΔT chip, the thermometers, the columns and range bars). Mass, specific heat and the amount of heat are dark chips with no color. Sunlight is a thin dark ray: light on its way is not heat. Hot and cold are words and numbers, never a fill color. '
 '<b>Numbers.</b> Every number is the page\'s or computed from its data: the specific heats (OpenStax Chemistry 2e, section 5.1), the bench\'s q values and the same-heat columns (the page\'s models\' readouts), NOAA\'s 1991–2020 normals for Galveston, Houston, El Paso and Amarillo, and NOAA station 8771450 at Galveston Pier 21 for August 5 to 11, 2024. '
 '<b>Clicker.</b> Logitech R800: Next = PageDown, Back = PageUp (while zoomed: exit the zoom), Start/stop = F5 then Escape, Blank = period. Blank zooms one part of the slide per press, the picture first; '
 'the press after the last part exits; two fast presses on an unzoomed slide blank the screen. Mouse: click an option to mark it right or wrong; click the slide number or the section label for the slide list. '
 'Laptop: N notes, O overview, T theme, Ctrl+P run-sheet.',
 [dict(note='Two periods. Read the driving question aloud; students copy it. Show the four clicker buttons once, so a zoom or a blank screen is on purpose.')]))
# ---------- 2 hook: two pans on the stove (the reading's scene, §10.2.1; no numbers but the masses)
HL = [('100 g of water and 100 g of iron nails. Same pans, same burners.', 'the two pans'), ('Both burners are set the same way. Which pan gets hot first?', 'predict'),
      ('Each pan gets the same heat.', 'the same heat'), ('The iron gets hot first.', 'later')]
S.append(slide('s02','t-hook','Two pans on the stove','Hook','Reading §10.2.1',f'''    {sim('s02-sim','pans','A drawing of two identical pans on two identical burners: on the left 100 grams of water, on the right 100 grams of iron nails, a small thermometer in each, both reading low; then two equal heat arrows rise from the flames into the pans, labeled the same heat; then the thermometer in the nails reads high, with the chip hot first, and the one in the water a little higher, with the chip warming slowly.')}
    <div class="stack card band hb" id="s02-band">
''' + '\n'.join(f'      <p class="line" id="s02-l{k}" data-label={js(l)}>{t}</p>' for k, (t, l) in enumerate(HL)) + '''
      <div class="anl" id="s02-an" data-label="a kitchen puzzle"><p class="tag">A kitchen puzzle</p><p class="anlt">The same heat went into each pan. Why did the iron warm so much faster?</p></div>
    </div>''',
 'The reading\'s scene, §10.2.1 (L1078): "Put 100 g of water in one pan and 100 g of iron nails in an identical pan, on two burners set the same way, and the iron gets hot first. The same heat does not raise every substance\'s temperature by the same amount." '
 'No numbers but the masses: the page gives no temperatures or times for this scene (plan call 8), so the chips are words ("hot first", "warming slowly"). The predictions are easy on purpose: an entry for every student. Slide 6 answers the puzzle. '
 'Listen for "metal is always hotter" and "water has to boil first"; keep both for slide 6 (' + mis(1) + ')',
 [dict(show='s02-l0',stage='s02-sim:still',focus='s02-sim',note='100 g of water and 100 g of iron nails, in two identical pans on two identical burners. Each pan has a small thermometer, no numbers.'),
  dict(hide='s02-l0',show='s02-l1',note='Prediction: both burners are set the same way. Which pan gets hot first? Hands up for the water, then the nails. Collect two reasons; do not judge.'),
  dict(hide='s02-l1',show='s02-l2',stage='s02-sim:heat',note='Each pan gets the same heat: two equal red-orange arrows. Heat is always this arrow in Unit 10.'),
  dict(hide='s02-l2',show='s02-l3',stage='s02-sim:later',note='The iron gets hot first: its thermometer reads high. The water is warming slowly. The prediction\'s answer.'),
  dict(hide='s02-l3',show='s02-an',note='A kitchen puzzle: the same heat went into each pan. Why did the iron warm so much faster? Leave it open; slide 6 answers it. Listen for "metal is always hotter" (misconception 1).')]))
# ---------- 3 launch: Galveston and El Paso
LL = [('Average afternoon highs: Galveston 78.8 °F, El Paso 78.6 °F.', 'the highs'), ('Almost the same afternoons. Are their nights the same too?', 'predict'),
      ("El Paso's day swings 24.8 °F. Galveston's swings only 13.0 °F.", 'the ranges')]
S.append(slide('s03','t-launch','Galveston and El Paso','Launch','Reading §10.2 opener',f'''    {sim('s03-sim','cities','A chart of average daily temperatures, NOAA 1991 to 2020 normals: Galveston, on the Gulf, and El Paso, a dry, high desert. First only the average highs, 78.8 and 78.6 degrees Fahrenheit, as marks with chips; then the lows join, 65.8 and 53.8, with a bar from each low to each high and the ranges, 13.0 and 24.8 degrees.')}
    <div class="card band fband hb" id="s03-band"><div class="stack">
''' + '\n'.join(f'      <p class="line" id="s03-l{k}" data-label={js(l)}>{t}</p>' for k, (t, l) in enumerate(LL)) + f'''
    </div></div>
    <div class="card reg" id="s03-card" data-label="one reason"><p>One reason is the Gulf.</p><p>Water takes a great deal of energy to warm.</p><p>The Gulf spreads the Sun's energy through a deep layer.</p></div>
    <div class="card dq reg" id="s03-dq" data-label="driving question">{''.join(f'<p>{x}</p>' for x in DQ)}</div>
    <div class="qrow" id="s03-st" data-label="write 60 s"><div><ol class="frames"><li>I think the coast cools off less at night because {GAP}.</li></ol>{bank(["water","Gulf","energy","warm","cool"])}</div><div class="timer"></div></div>
    <div class="card" id="s03-hold" data-label="keep your idea"><p class="big">Keep your idea: we test it on slides 17 and 18.</p></div>''',
 'The page\'s opener (L1069): ' + OPENER + ' Its illustration\'s caption: "Average daily high and low, NOAA 1991–2020 normals. Almost the same afternoon; very different nights." '
 'Say the Gulf\'s name once: the Gulf of America (formerly Gulf of Mexico); on screen it is "the Gulf". The bars are temperature spans, teal (the color code\'s temperature). '
 'The card carries the opener\'s two reasons, so slide 17\'s check on mixing is met here first. The starter and the bank hint without answering; do not resolve the question here. Collect the ideas: slides 17, 18 and 23 revisit them.',
 [dict(show=['s03-sim','s03-band','s03-l0'],stage='s03-sim:highs',focus='s03-sim',note='Average afternoon highs, NOAA 1991–2020 normals: Galveston 78.8 °F, El Paso 78.6 °F. Almost the same. The teal chips are temperatures.'),
  dict(hide='s03-l0',show='s03-l1',note='Prediction: almost the same afternoons. Are their nights the same too? Hands up for yes, then no. Collect a reason.'),
  dict(hide='s03-l1',show='s03-l2',stage='s03-sim:ranges',note='The lows: Galveston 65.8 °F, El Paso 53.8 °F. El Paso\'s day swings 24.8 °F between afternoon and dawn; Galveston\'s only 13.0 °F. The prediction\'s answer: very different nights.'),
  dict(hide=['s03-sim','s03-band'],show='s03-card',note='One reason is the Gulf. Water takes a great deal of energy to warm, and the Gulf spreads the Sun\'s energy through a deep layer of water, so it warms and cools slowly. Say it once: the Gulf of America (formerly Gulf of Mexico).'),
  dict(hide='s03-card',show='s03-dq',note='Read the driving question. Students copy it at the top of the notebook page.'),
  dict(show='s03-st',timer=60,note='Sixty seconds with the starter and the word bank. Collect two answers; do not correct. Listen for "water is cold" and "the desert is far from the ocean" (misconception 5).'),
  dict(show='s03-hold',note='The timer\'s end. Keep your idea: we test it on slides 17 and 18. The exit ticket on slide 23 returns to it.')]))
# ---------- 4 predict now (the anticipation guide ag1, ag4, ag5 as A, B or C; the deck's options)
def pq(p, n, q, opts, lab, col):
    o = ''.join(f'<li class="opt"><b>{l}</b><span>{t}</span></li>' for l, t in zip('ABC', opts))
    qs = ''.join(f'<p class="q">{x}</p>' for x in q)
    return f'      <div class="card check" id="{p}" data-label="{lab}" data-mode="pick"><p class="tag">Question {n}</p>{qs}<ol class="opts{" col1" if col else ""}" data-lay="{"col" if col else "row"}">{o}</ol></div>'
Q1 = ['The same heat goes into 100 g of water and 100 g of copper.', 'Which warms more?']
Q2 = ['An object cools down.', 'What is true of q, the heat, for the object?']
Q3 = ['Why do coastal nights stay warmer than desert nights?']
QO1 = ['Both warm the same.', 'The water.', 'The copper.']
QO2 = ['It is negative: the object released heat.', 'It is positive: its temperature changed.', 'It is zero: nothing was added.']
QO3 = ["Water's specific heat alone.", "Water's specific heat, plus dry air, clear skies and height.", 'Desert ground has a larger specific heat.']
S.append(slide('s04','t-routine pn','Predict now','Predict','Reading §10.2 Before you read',f'''    <div class="scale lbl"><span>A = 1 finger</span><span>B = 2 fingers</span><span>C = 3 fingers</span></div>
    <div class="pnq">
      <div class="stack top">
{pq('s04-q1',1,Q1,QO1,'question 1',False)}
{pq('s04-q2',2,Q2,QO2,'question 2',True)}
{pq('s04-q3',3,Q3,QO3,'question 3',True)}
      </div>
    </div>''',
 'No answers on this slide. Students keep their letters; slide 23 returns all three answers (C, A, B). The questions are the anticipation guide\'s ag1 ("The same heat raises every substance\'s temperature by the same amount."), ag4 ("When an object cools, q for the object is negative.") and ag5 ("Water\'s specific heat alone explains why coastal nights are warmer than desert nights.") as A, B or C, one per big idea; the options are the deck\'s own (the guide has statements only). Question 3\'s option C is the bank\'s u102-r11 wrong option. '
 'ag2 ("A substance with a high specific heat is hotter.") is slide 7\'s rule card; ag3 ("A metal bench feels colder than a wooden one because the metal really is colder.") is slide 7\'s check.',
 [dict(show='s04-q1',note='Hands up: one finger A, two B, three C. Count and write the counts on the board. Do not react. A mouse click on an option only highlights it; there is no grading on this slide. Listen for "both warm the same" (misconception 1).'),
  dict(hide='s04-q1',show='s04-q2',note='Count hands. Listen for "positive, because it changed" (misconception 4: a change taken as a size, not a sign).'),
  dict(hide='s04-q2',show='s04-q3',note='Count hands. Listen for "only because of the ocean" (misconception 5). Keep the three counts for slide 23.')]))
# ---------- 5 targets and words
W1 = [('ic-sh','specific heat','calor específico','The heat needed to warm 1 g of a substance by 1 °C.','a heat arrow into a 1 gram cube beside a thermometer'),
      ('ic-hc','heat capacity','capacidad calorífica','The heat needed to warm a whole object by 1 °C.','a whole pan with a thermometer and a heat arrow under it'),
      ('ic-q','q','','heat, in joules (J)','two blocks with a heat arrow from one to the other'),
      ('ic-m','m','','mass, in grams (g)','a balance')]
W2 = [('ic-c','c','','specific heat, in J/(g·°C)','the letter c in a box'),
      ('ic-dt','ΔT','','temperature change: final − initial, in °C','a thermometer with a bracket and a delta')]
def wc(k, i, t, es, m, d):
    e = f'<p class="es">{es}</p>' if es else ''
    return f'        <div class="wcard" id="s05-w{k+1}">{use(i,"Icon: "+d)}<p class="t">{t}</p>{e}<p class="m">{m}</p></div>'
wcs = [wc(k, *w) for k, w in enumerate(W1 + W2)]
# the I-can lines (plan section 5, cut to the 35-word budget: 42 words as printed; see the report)
ICAN = [('10.2.1','define specific heat; compare substances from a table.'),('10.2.2','calculate q = mcΔT and read its sign.'),
        ('10.2.3','solve for m, c or ΔT; name a metal from c.'),('10.2.4','explain Texas data: water\'s specific heat and other factors.')]
assert sum(words(b) for a, b in ICAN) <= 35, sum(words(b) for a, b in ICAN)
# the legend, five entries word for word (10.1's; plan section 3; B5), with their swatches: a --heat arrow, a --temp thermometer chip, an
# --e bar with three dots, an --elec arrow, a --chem bar
SW = '<svg class="sw" viewBox="0 0 {w} 46" aria-hidden="true">{b}</svg>'
LEGEND = [('heat (q): energy on the move', SW.format(w=96, b='<path d="M4 15h60V3l28 20-28 20V31H4Z" class="f-heat"/>')),
          ('temperature (T)', SW.format(w=96, b='<rect x="2" y="3" width="92" height="40" rx="12" class="f-card2 k-temp" stroke-width="3"/><rect x="40" y="9" width="12" height="24" rx="6" class="f-card k-ink" stroke-width="2"/><circle cx="46" cy="34" r="7" class="f-temp k-ink" stroke-width="2"/><rect x="43.5" y="18" width="5" height="12" class="f-temp"/>')),
          ('thermal energy (particle motion)', SW.format(w=96, b='<circle cx="18" cy="11" r="8" class="f-e"/><circle cx="48" cy="9" r="8" class="f-e"/><circle cx="78" cy="12" r="8" class="f-e"/><rect x="2" y="26" width="92" height="18" rx="4" class="f-e"/>')),
          ('electrical energy', SW.format(w=96, b='<path d="M4 15h60V3l28 20-28 20V31H4Z" class="f-elec"/>')),
          ('chemical energy (fuel, food)', SW.format(w=96, b='<rect x="2" y="9" width="92" height="28" rx="4" class="f-chem"/>'))]
S.append(slide('s05','t-words','Targets and words','Targets','Reading §10.2 Vocabulary',f'''    <div class="stack">
      <div class="card" id="s05-ican" data-label="targets"><p class="tag">I can</p><ul class="ican">
''' + '\n'.join(f'        <li><b>{a}</b><span>{b}</span></li>' for a, b in ICAN) + f'''</ul></div>
      <div class="words w4" id="s05-wa" data-label="words 1 to 4">
{chr(10).join(wcs[:4])}
      </div>
      <div class="words w2" id="s05-wb" data-label="words 5 and 6">
{chr(10).join(wcs[4:])}
      </div>
    </div>
    <div class="legend" id="s05-leg" data-label="color code">''' + ''.join(f'<span>{s}{t}</span>' for t, s in LEGEND) + '''</div>''',
 'The four targets are the objectives 10.2.1 to 10.2.4, cut to the 35-word budget (the report lists the cuts). The words are the glossary\'s specific heat (calor específico) and heat capacity (capacidad calorífica), each meaning cut to 14 words or fewer, and the four symbols of q = mcΔT with their units (the reading\'s key box: "q in J, m in g, c in J/(g·°C), ΔT in °C (or K: the same number)"). '
 'The Unit 10 color code, set by Lesson 10.1, the five legend entries word for word: heat (q), energy on the move, is always a red-orange arrow; temperature (T) is teal, the thermometer and every temperature chip; thermal energy, electrical energy and chemical energy are not drawn in 10.2 but the legend keeps them. 10.2 adds no color: mass, specific heat and the amount of heat are dark chips, and sunlight is a thin dark ray. '
 '<b>Honors (notes only; never on a slide or assessed):</b> molar heat capacity (capacidad calorífica molar), the heat needed to raise the temperature of 1 mol of a substance by 1 °C, in J/(mol·°C): its specific heat times its molar mass. Thermal conductivity is named on slide 7, not taught.',
 [dict(show='s05-ican',note='Read the four targets. Students copy 10.2.1 to 10.2.4. They rate themselves on slide 24.'),
  dict(hide='s05-ican',show='s05-wa',note='Choral reading: English term, then the Spanish cognate. Specific heat, calor específico: the heat needed to warm 1 g of a substance by 1 °C. Heat capacity, capacidad calorífica: the heat needed to warm a whole object by 1 °C. q is heat, in joules; m is mass, in grams.'),
  dict(hide='s05-wa',show=['s05-wb','s05-leg'],note='c is specific heat, in joules per gram per degree Celsius. ΔT, "delta T", is the temperature change: final minus initial, in °C. Then the color code: heat a red-orange arrow, temperature teal. Hot and cold are never a color.')]))
# ---------- 6 same heat, different substances (wide b10; still; the check alone as the prediction; the answer; the rule card; rise; rank;
# three cards)
S.append(slide('s06','t-concept wide','Same heat, different substances','Specific heat','Reading §10.2.1',f'''    {sim('s06-sim','sameheat','A column chart over six sample tiles of 100.0 grams each: water, ethanol, aluminum, iron, copper and gold, all starting at 20.0 degrees Celsius, with six equal heat arrows labeled 1,000 joules into each; then each tile\'s temperature change grows as a teal column on one axis: water 2.39, ethanol 4.21, aluminum 11.1, iron 22.3, copper 26.0 and gold 77.5 degrees; then the specific heats appear under the tiles, 4.184, 2.376, 0.897, 0.449, 0.385 and 0.129, with the caption smaller c, larger rise.')}
{band('s06-row','b10',caps('s06',[('1,000 J goes into 100.0 g of each substance.','the six samples'),('Water rises 2.39 °C. Gold rises 77.5 °C.','the rise'),
  ('The smaller the specific heat, the larger the temperature change.','the specific heats')],['still','rise','rank']))}
{cover('s06-cq',check('s06',['Same heat goes into 100 g each of water, iron and gold.','Which warms the most?'],['Water: its specific heat is largest.','Gold: its specific heat is smallest.','Iron: it conducts heat well.'],'col',
  'Each degree costs gold the least energy.','B',['A large specific heat makes each degree cost more. Water warms least.',"Correct. Gold's 0.129 J/(g·°C) is smallest, so each degree costs it least.",'Conducting heat is a different property. The smaller c gives the larger ΔT.']),'check','pcover pchk')}
{cover('s06-cv',rulecard('s06-rule',['Specific heat (c): heat that warms 1 g of a substance by 1 °C.',"Water's is 4.184 J/(g·°C). Most metals' are below 1."],tag='Specific heat'),'rule')}
{cover('s06-cv2',card('s06-c1','Back to the pans','Each degree costs iron far less energy than water.','the pans'),'card')}
{cover('s06-cv3',card('s06-c2','The substance',['Specific heat belongs to the substance, not the sample.','A nail and an iron bridge share one value.'],'the substance'),'card')}
{cover('s06-cv4',card('s06-c3','Heat capacity',['Heat capacity: the heat a whole object needs per degree.',"It is the object's mass times its specific heat."],'heat capacity'),'card')}''',
 '§10.2.1, What specific heat measures. The reading: "The specific heat of a substance, symbol c, is the heat needed to raise the temperature of 1 g of it by 1 °C. Its unit is J/(g·°C). Liquid water\'s is 4.184 J/(g·°C), the number in the definition of the calorie from Lesson 10.1. Copper\'s is 0.385 J/(g·°C): a gram of copper warms by a degree on less than a tenth of the energy a gram of water needs. Specific heat belongs to the substance, not to the sample, so a nail and an iron bridge share one value." '
 '"A whole object has a heat capacity, the heat it needs per degree: its mass times its specific heat. A large iron pan has a larger heat capacity than a small one, though both have the specific heat of iron." '
 'The picture is the page\'s model (U2.u10SameHeat at 1,000 J): 100.0 g each from 20.0 °C, ΔT = 1,000 J ÷ (100.0 g × c). The columns are drawn to one scale: water\'s is 3% of gold\'s (plan call 9). The page prints 2.39, 11.1, 26.0 and 77.5; 4.21 and 22.3 are the model\'s readouts. '
 'The check is the bank\'s u102-r1, cut to three options and to the 35-word budget; the bank\'s full stem: "The same heat goes into 100 g of water, 100 g of iron and 100 g of gold. Which warms the most?"; its options: "The gold, because its specific heat is the smallest" (right) / "The water, because its specific heat is the largest" / "The iron, because it is a good conductor" / "All three warm the same, because the masses match" (left out; its feedback: "Equal masses do not mean equal temperature changes. Each substance has its own specific heat."). '
 '<b>Honors (notes only; never on a slide or assessed):</b> molar heat capacity, specific heat × molar mass, the heat per mole per degree; for many solid metals near 25 J/(mol·°C): aluminum 0.897 × 26.98 = 24.2, iron 0.449 × 55.85 = 25.1, copper 0.385 × 63.55 = 24.5, gold 0.129 × 196.97 = 25.4; water 4.184 × 18.02 = 75.4 J/(mol·°C). ' + mis(1),
 [dict(show=['s06-sim','s06-row','s06-p0'],stage='s06-sim:still',focus='s06-sim',note='§10.2.1, What specific heat measures. 1,000 J goes into 100.0 g of each substance, all starting at 20.0 °C. The six red-orange arrows are equal: the same heat.'),
  dict(hide=['s06-sim','s06-row'],show=['s06-cq','s06-check'],note='The check is the prediction: same heat into 100 g each of water, iron and gold. Which warms the most? Hands up for A, B or C. Listen for "they all warm the same" (misconception 1).'),
  ansframe('s06','B',ans_note('B','gold, because its specific heat is the smallest. Gold\'s 0.129 J/(g·°C) is the smallest of the three, so each degree costs it the least energy.',[('A','water, its specific heat is largest','a large specific heat means each degree costs more energy, so water warms the least.'),('C','iron, it conducts heat well','conducting heat well is a different property. For the same heat and mass, the smaller c gives the larger ΔT.')])),
  dict(hide='s06-cq',show=['s06-cv','s06-rule'],note='Students copy the rule card. Specific heat, c: the heat that warms 1 g of a substance by 1 °C. Water\'s is 4.184 J/(g·°C), the calorie\'s number from Lesson 10.1. Most metals\' are below 1. Calor específico.'),
  dict(hide='s06-cv',show=['s06-sim','s06-row','s06-p1'],stage='s06-sim:rise',focus='s06-sim',note='The columns grow, one scale for all six: water rises 2.39 °C, gold 77.5 °C. The teal columns are temperature changes.'),
  dict(show='s06-p2',stage='s06-sim:rank',note='The specific heats appear under the tiles. The smaller the specific heat, the larger the temperature change: gold\'s 0.129 gives the tallest column, water\'s 4.184 the shortest.'),
  dict(hide=['s06-sim','s06-row'],show=['s06-cv2','s06-c1'],note='Back to the pans (slide 2): iron\'s specific heat is 0.449, water\'s 4.184. Each degree costs iron far less energy than water, so the same heat warms the nails far more.'),
  dict(hide='s06-cv2',show=['s06-cv3','s06-c2'],note='Specific heat belongs to the substance, not the sample. A nail and an iron bridge share one value: 0.449 J/(g·°C).'),
  dict(hide='s06-cv3',show=['s06-cv4','s06-c3'],note='Heat capacity (capacidad calorífica): the heat a whole object needs per degree, its mass times its specific heat. A large iron pan has a larger heat capacity than a small one; both have iron\'s specific heat.')]))
# ---------- 7 a metal bench and a wooden bench (wide b20; still; the check alone as the prediction; the answer; the rule card; hands; card)
S.append(slide('s07','t-concept wide','A metal bench and a wooden bench','Specific heat','Reading §10.2.1',f'''    {sim('s07-sim','benches','A drawing of a metal bench and a wooden bench side by side in the shade on a cool morning; then a hand lies flat on each seat, each bench carries the chip air temperature, and a heat arrow runs from each hand down into its bench, the metal one wider, labeled fast and slow, with the captions metal carries heat from your hand faster and not to scale.')}
{band('s07-row','b20',caps('s07',[('A cool morning. A metal bench and a wooden bench sit in the shade.','the benches'),('Metal carries heat away from your hand faster.','the answer picture')],['still','hands']))}
{cover('s07-cq',check('s07',['In the shade, a metal bench feels colder than a wooden one.','Why?'],['Metal is colder: small specific heat.','Metal is colder: it holds cold better.','Both match the air; metal draws heat faster.'],'col',
  'Both match the air. Metal takes heat from your hand faster.','C',['Specific heat tells how much energy a degree costs, not how hot.','Cold is not a substance that can be held. Both match the air.','Correct. Both sat in the same air. Metal draws heat from your skin faster.']),'check','pcover pchk')}
{cover('s07-cv',rulecard('s07-rule',['Specific heat says how much energy a degree costs.','It does not say how hot a thing is.']),'rule')}
{cover('s07-cv2',card('s07-c1','A different property','That is a different property: thermal conductivity.','thermal conductivity'),'card')}''',
 '§10.2.1, What specific heat measures. The reading: "Specific heat says how much energy a degree costs, not how hot a thing is. A metal bench in the shade feels colder than a wooden one beside it, yet both are at the air\'s temperature. The metal feels colder because it carries heat away from your hand faster, a different property called thermal conductivity." '
 'The picture gives no temperature until the answer (plan revision 2, item 1): the chips "air temperature" come with the hands. The arrows\' widths are qualitative, captioned "not to scale" (the page gives no amounts). '
 'The check is the bank\'s u102-r2, cut to three options and to the 35-word budget; the bank\'s full stem: "On a cool morning, a metal bench in the shade feels colder than a wooden one beside it. Which statement is correct?"; its options: "Both match the air; metal draws heat from your hand faster" (right) / "The metal is colder, because metals have small specific heats" / "The metal is colder, because it holds cold better than wood" (a wrong idea, quoted) / "The wood is warmer, because it absorbs heat from the air faster" (left out; its feedback: "Both have long since reached the air temperature. The difference is in how fast each takes heat from your hand."). '
 'The anticipation guide\'s ag2 ("A substance with a high specific heat is hotter.") is the rule card; ag3 ("A metal bench feels colder than a wooden one because the metal really is colder.") is the check. ' + mis(2) + ' ' + mis(3),
 [dict(show=['s07-sim','s07-row','s07-p0'],stage='s07-sim:still',focus='s07-sim',note='§10.2.1. A cool morning. A metal bench and a wooden bench sit in the shade, side by side. No temperatures yet.'),
  dict(hide=['s07-sim','s07-row'],show=['s07-cq','s07-check'],note='The check is the prediction: in the shade, a metal bench feels colder than a wooden one. Why? Hands up for A, B or C. Listen for "the metal is colder" (misconception 3) and "it holds cold" (a wrong idea: cold is not a substance).'),
  ansframe('s07','C',ans_note('C','both match the air; metal draws heat faster. Both have been sitting in the same air. Metal conducts heat away from your skin faster, so it feels colder.',[('A','the metal is colder: small specific heat','specific heat tells how much energy a degree costs, not how hot something is. Both benches are at the air temperature.'),('B','the metal is colder: it holds cold better','cold is not a substance that can be held. Both benches are at the same temperature.')])),
  dict(hide='s07-cq',show=['s07-cv','s07-rule'],note='Students copy the rule card. Specific heat says how much energy a degree costs. It does not say how hot a thing is (misconception 2; the anticipation guide\'s ag2).'),
  dict(hide='s07-cv',show=['s07-sim','s07-row','s07-p1'],stage='s07-sim:hands',focus='s07-sim',note='The answer\'s picture: both benches are at the air temperature (the teal chips). A hand on each: heat flows from the hand into the bench, faster into the metal (the wider arrow). Not to scale.'),
  dict(hide=['s07-sim','s07-row'],show=['s07-cv2','s07-c1'],note='That is a different property: thermal conductivity. Name it; it is not taught in this lesson. A metal\'s large conductivity, not its specific heat, makes it feel cold.')]))
# ---------- 8 heat, mass and temperature change (wide b10; still; predict; the rule card; warm; predict; mass; the check alone; the answer;
# al; the card)
S.append(slide('s08','t-concept wide','Heat, mass and temperature change','q = mcΔT','Reading §10.2.2',f'''    {sim('s08-sim','bench','A heat bench: a beaker of 200 grams of water at 20 degrees Celsius on a hot plate, a thermometer in it, and a column of chips: 200 grams of water, c equals 4.184 joules per gram per degree Celsius, 20 to a final temperature still unknown; then it warms to 40 degrees, a heat arrow rises from the hot plate into the water, and the chips read delta T plus 20 degrees and q plus 16,736 joules; then 400 grams, twice as deep, q plus 33,472 joules and an arrow twice as wide; then 200 grams of aluminum, a block, c 0.897, q plus 3,588 joules, about a fifth.')}
{band('s08-row','b10',caps('s08',[('200 g of water sits on a hot plate at 20 °C.','the beaker'),('It warms to 40 °C. What sets how much heat it absorbs?','predict'),
  (eqlead('q = 200 g × 4.184 J/(g·°C) × 20 °C = 16,736 J'),'warming'),('Double the mass to 400 g. What happens to q?','predict'),
  ('Twice the mass takes twice the heat: 33,472 J.','twice the mass'),('Aluminum absorbs 3,588 J: about a fifth as much.','the answer picture')],['still',None,'warm',None,'mass','al']))}
{cover('s08-cv',rulecard('s08-rule',['Heat depends on the mass, the substance and the temperature change.','q = m × c × ΔT, with ΔT = final − initial.','q in J, m in g, c in J/(g·°C), ΔT in °C.'],tag='Heat and temperature change'),'rule')}
{cover('s08-cq',check('s08',['200 g of water warms from 20 °C to 40 °C.','What happens to q if 200 g of aluminum does the same?'],['It stays the same.','About a fifth as large.','About five times as large.'],'col',
  '0.897 ÷ 4.184 is about 0.21: about a fifth.','B',["q depends on the substance too. Aluminum's c is about a fifth of water's.",'Correct. q is proportional to c, and 0.897 ÷ 4.184 is about 0.21.',"That has the ratio upside down. Aluminum's c is smaller, so q is smaller."]),'check','pcover pchk')}
{cover('s08-cv2',card('s08-c1','Twice',['Twice the mass takes twice the heat.','Twice the temperature change takes twice the heat.'],'twice'),'card')}''',
 '§10.2.2, Heat, mass and temperature change. The reading: "The heat a sample absorbs or releases depends on three things: how much there is, what it is and how far its temperature changes. Twice the mass takes twice the heat; twice the temperature change takes twice the heat." Its key box: "q = m × c × ΔT, with ΔT = T_final − T_initial; q in J, m in g, c in J/(g·°C), ΔT in °C (or K: the same number)." '
 'The bench is the page\'s model (U2.u10Bench) at its defaults, u102-r5\'s stem: 200 g water, 20 → 40 °C: 200 × 4.184 × 20 = 16,736 J; 400 g: 33,472 J; 200 g aluminum: 200 × 0.897 × 20 = 3,588 J (0.214 of water\'s, "about a fifth"; plan call 6: the page shows these only as model readouts). The arrows\' widths are in proportion to q on this slide: 16,736 : 33,472 : 3,588. '
 '"§10.2.2 Warming and cooling on the bench": "Change one quantity at a time on the bench and watch q respond: doubling the mass doubles q; switching from water to aluminum, at the same mass and temperatures, cuts q to about a fifth; reversing the temperatures flips its sign." '
 'The check is the bank\'s u102-r5, cut to three options; the bank\'s full stem: "On the bench, 200 g of water warms from 20 °C to 40 °C. What happens to q if 200 g of aluminum makes the same change instead?"; its options: "It becomes about a fifth as large" (right) / "It stays the same, since the mass and ΔT are the same" / "It becomes about five times as large" / "It becomes negative, since a metal releases heat" (left out; its feedback: "The aluminum warms, so it absorbs heat and q is positive.").',
 [dict(show=['s08-sim','s08-row','s08-p0'],stage='s08-sim:still',focus='s08-sim',note='§10.2.2, Heat, mass and temperature change. 200 g of water sits on a hot plate at 20 °C. The chips: the mass, water\'s specific heat, the temperatures; the final temperature is dashed, not given yet.'),
  dict(show='s08-p1',note='Prediction: it warms to 40 °C. What sets how much heat it absorbs? Students list as many things as they can in 30 seconds. Collect: the amount of water, what it is, how far it warms.'),
  dict(hide=['s08-sim','s08-row'],show=['s08-cv','s08-rule'],note='Students copy the rule card. Heat depends on the mass, the substance and the temperature change: q = m × c × ΔT, with ΔT = final − initial. q in J, m in g, c in J/(g·°C), ΔT in °C, or K: the same number.'),
  dict(hide='s08-cv',show=['s08-sim','s08-row','s08-p2'],stage='s08-sim:warm',focus='s08-sim',note='q = 200 g × 4.184 J/(g·°C) × 20 °C = 16,736 J, about 16.7 kJ. Grams cancel grams, degrees cancel degrees: joules are left. The red-orange arrow goes into the water: heat absorbed.'),
  dict(show='s08-p3',note='Prediction: double the mass to 400 g. What happens to q? Students write a number.'),
  dict(show='s08-p4',stage='s08-sim:mass',note='Twice the mass takes twice the heat: 33,472 J. The water is twice as deep, and the arrow twice as wide.'),
  dict(hide=['s08-sim','s08-row'],show=['s08-cq','s08-check'],note='The check is the prediction: the same change with 200 g of aluminum. Hands up for A, B or C. Listen for "the same, the mass and ΔT match" and "a metal releases heat".'),
  ansframe('s08','B',ans_note('B','about a fifth as large. q is proportional to c, and 0.897 ÷ 4.184 is about 0.21.',[('A','it stays the same','q depends on the substance too. Aluminum\'s c is about a fifth of water\'s.'),('C','about five times as large','that has the ratio upside down. Aluminum\'s c is smaller than water\'s, so q is smaller.')])),
  dict(hide='s08-cq',show=['s08-sim','s08-row','s08-p5'],stage='s08-sim:al',focus='s08-sim',note='The answer\'s picture: 200 g of aluminum from 20 °C to 40 °C absorbs 200 × 0.897 × 20 = 3,588 J, about a fifth as much. The arrow is about a fifth as wide.'),
  dict(hide=['s08-sim','s08-row'],show=['s08-cv2','s08-c1'],note='Twice the mass takes twice the heat. Twice the temperature change takes twice the heat. ΔT in °C or K is the same number: a change of 1 °C is a change of 1 K.')]))
# ---------- 9 the sign of q (wide b10; soup/still; the check alone as the prediction; the answer; the rule card; soup; the habits card;
# r4; the check alone; the answer; r4/ans)
S.append(slide('s09','t-concept wide','The sign of q','Sign of q','Reading §10.2.2',f'''    {sim('s09-sim','bench','The heat bench: a pot of soup on a trivet, its thermometer, the chip 90 to 30 degrees Celsius, no arrow; then three heat arrows rise from the soup into the air, and the chips read delta T equals 30 minus 90 equals minus 60 degrees and q is negative: heat released; then 50.0 grams of water on the hot plate, c 4.184, 20.0 to 30.0 degrees, q unknown; then a heat arrow into the water, delta T plus 10.0 degrees, q plus 2,092 joules.')}
{band('s09-row','b10',caps('s09',[('A pot of soup cools from 90 °C to 30 °C.','the soup'),('Heat leaves the soup. ΔT is −60 °C, so q is negative.','the answer picture'),
  ('50.0 g of water warms from 20.0 °C to 30.0 °C.','the water'),('ΔT = +10.0 °C, so q = +2,092 J: heat absorbed.','the answer picture')],['soup/still','soup','r4','r4/ans']))}
{cover('s09-cq',check('s09a',['A pot of soup cools from 90 °C to 30 °C.','What is true of q for the soup?'],['Negative: the soup released heat.','Positive: it changed by 60 degrees.','Zero: the soup is still liquid.'],'col',
  'ΔT = 30 − 90 = −60 °C, so q is negative.','A',['Correct. ΔT = 30 − 90 = −60 °C. So q is negative: heat left the soup.','ΔT is final minus initial, −60 °C here. Falling temperature gives negative q.','The temperature changed, so heat flowed. q is zero only if ΔT is zero.']),'check','pcover pchk')}
{cover('s09-cv',rulecard('s09-rule',['Warming: ΔT is positive, so q is positive. Heat is absorbed.','Cooling: ΔT is negative, so q is negative. Heat is released.'],tag='The sign of q'),'rule')}
{cover('s09-cv2',card('s09-c1','Two habits',['Find ΔT first: final − initial. Keep its sign.','A final temperature is not a temperature change.','Carry units: grams cancel grams, degrees cancel degrees.'],'two habits','reg'),'card')}
{cover('s09-cq2',check('s09b',['How much heat does 50.0 g of water absorb?','It warms from 20.0 °C to 30.0 °C.'],['6,276 J','−2,092 J','2,092 J','119.5 J'],'r4',
  '50.0 × 4.184 × 10.0 = 2,092 J.','C',['That uses the final temperature, 30.0 °C, as ΔT. ΔT = 10.0 °C.','The water warmed, so it absorbed heat and q is positive.','Correct. 50.0 × 4.184 × 10.0 = 2,092 J, or 2.09 kJ.','That divides by the specific heat. q = m × c × ΔT: multiply.']),'check','pcover pchk')}''',
 '§10.2.2, Heat, mass and temperature change. The reading: "The sign of q tells the direction. When an object warms, ΔT is positive, so q is positive: the object absorbed heat. When it cools, ΔT is negative and so is q: the object released heat. A cup of coffee that cools from 85 °C to 45 °C has a negative q, and the air and the mug around it gain that same amount." '
 'The habits are the reading\'s (§10.2.2 Warming and cooling on the bench): "Two habits prevent most mistakes. First, find ΔT before anything else, as final minus initial, and keep its sign. A final temperature is not a temperature change. Second, carry units through the setup: grams cancel grams and degrees cancel degrees, leaving joules." '
 'The soup has no mass or specific heat on screen: u102-r3 gives none. The bench draws heat out as three short arrows rising from the soup into the air; heat in is one arrow from the hot plate. Each stage has its own arrow scale. '
 'The first check is the bank\'s u102-r3, cut to three options; the bank\'s full stem as on screen; its options: "It is negative, because the soup released heat" (right) / "It is positive, because the soup changed by 60 degrees" / "It is zero, because the soup is still liquid" / "It is negative, because soup has a negative specific heat" (left out; its feedback: "Specific heats are always positive. The sign of q comes from the sign of ΔT."). '
 'The second check is the bank\'s u102-r4 with all four options (each wrong number names a slip): the bank\'s stem "How much heat does 50.0 g of water absorb as it warms from 20.0 °C to 30.0 °C?". ' + mis(4),
 [dict(show=['s09-sim','s09-row','s09-p0'],stage='s09-sim:soup/still',focus='s09-sim',note='§10.2.2. A pot of soup cools from 90 °C to 30 °C. No mass or specific heat is given: the sign does not need them.'),
  dict(hide=['s09-sim','s09-row'],show=['s09-cq','s09a-check'],note='The check is the prediction: what is true of q for the soup? Hands up for A, B or C. Listen for "positive, it changed by 60" (misconception 4).'),
  ansframe('s09a','A',ans_note('A','negative: the soup released heat. ΔT = 30 − 90 = −60 °C, so q = mcΔT is negative: heat left the soup.',[('B','positive: it changed by 60 degrees','ΔT is final minus initial, −60 °C here. A falling temperature gives a negative q.'),('C','zero: the soup is still liquid','the soup\'s temperature changed, so heat flowed. q is zero only if ΔT is zero.')])),
  dict(hide='s09-cq',show=['s09-cv','s09-rule'],note='Students copy the rule card. Warming: ΔT is positive, so q is positive; heat is absorbed. Cooling: ΔT is negative, so q is negative; heat is released. The anticipation guide\'s ag4.'),
  dict(hide='s09-cv',show=['s09-sim','s09-row','s09-p1'],stage='s09-sim:soup',focus='s09-sim',note='The answer\'s picture: heat leaves the soup, three arrows rising into the air. ΔT = 30 − 90 = −60 °C, so q is negative. The air around it gains that same amount.'),
  dict(hide=['s09-sim','s09-row'],show=['s09-cv2','s09-c1'],note='Two habits. Find ΔT first, final − initial, and keep its sign. A final temperature is not a temperature change (misconception 4). Carry units: grams cancel grams, degrees cancel degrees, leaving joules.'),
  dict(hide='s09-cv2',show=['s09-sim','s09-row','s09-p2'],stage='s09-sim:r4',focus='s09-sim',note='50.0 g of water warms from 20.0 °C to 30.0 °C. q is dashed: the unknown. No arrow yet: its size and direction are the answer.'),
  dict(hide=['s09-sim','s09-row'],show=['s09-cq2','s09b-check'],note='Hands up for A, B, C or D. Listen for 6,276 J (the final temperature used as ΔT), −2,092 J (the sign) and 119.5 J (divided).'),
  ansframe('s09b','C',ans_note('C','2,092 J. ΔT = 30.0 − 20.0 = 10.0 °C; 50.0 × 4.184 × 10.0 = 2,092 J, or 2.09 kJ.',[('A','6,276 J','that uses the final temperature, 30.0 °C, as ΔT. ΔT = 30.0 − 20.0 = 10.0 °C.'),('B','−2,092 J','the water warmed, so it absorbed heat and q is positive.'),('D','119.5 J','that divides by the specific heat. q = m × c × ΔT: multiply.')])),
  dict(hide='s09-cq2',show=['s09-sim','s09-row','s09-p3'],stage='s09-sim:r4/ans',focus='s09-sim',note='The answer\'s picture: ΔT = +10.0 °C, so q = +2,092 J. The arrow goes into the water: heat absorbed.')]))
# ---------- 10 q = mcΔT: I do, we do, you do (t-example w58: the bench left, an accumulating column right)
STEPS10 = ['Find ΔT: final − initial, with its sign.', eqline('q = m × c × ΔT,') + ' carrying the units.', 'Check the sign: warming +, cooling −.']
S.append(slide('s10','t-example w58','q = mcΔT: I do, we do, you do','Practice','Reading §10.2.2',f'''    <div class="leftcol" id="s10-lc"><div class="stack">
      {sim('s10-sim','bench','The heat bench for three problems: a beaker of 800 grams of water, 21 to 85 degrees Celsius, q unknown, then a heat arrow into it and q plus 214,221 joules; then a mug of 250.0 grams of coffee, 85.0 to 45.0 degrees, then three arrows out of it and q minus 41.8 kilojoules; then a 502 gram iron skillet on a burner, 25.0 to 250.0 degrees, then a heat arrow into it and q plus 50.7 kilojoules.')}
    </div></div>
    <div class="col acc" id="s10-col">
      <div class="card stepscard" id="s10-steps" data-label="steps"><p class="tag">Steps</p><ol class="steps">
''' + '\n'.join(f'        <li><span class="k">{k+1}.</span><span>{b}</span></li>' for k, b in enumerate(STEPS10)) + f'''</ol></div>
      <div class="card ido" id="s10-i" data-label="I do"><p class="tag">I do</p><ol class="isteps">
        <li id="s10-i1" data-label="I do: question">800 g of water warms from 21 °C to 85 °C. How much heat does it absorb?</li>
        <li id="s10-i2" data-label="I do: step 1">{eqlead('ΔT = 85 − 21 = 64 °C')}</li>
        <li id="s10-i3" data-label="I do: step 2">{eqline('q = 800 g × 4.184 J/(g·°C) × 64 °C')}</li>
        <li id="s10-i4" data-label="I do: step 3"><span class="nw">= +214,221 J,</span> about 214 kJ</li>
        <li id="s10-i5" data-label="I do: check">Check: the water warmed, so q is positive.</li></ol></div>
      <div class="card ido" id="s10-w" data-label="we do"><p class="tag">We do</p><ol class="isteps">
        <li id="s10-w1" data-label="we do: question">250.0 g of coffee (mostly water) cools from 85.0 °C to 45.0 °C. Find q for the coffee, in kJ.</li>
        <li id="s10-w2" data-label="we do: step 1">{eqlead('ΔT = 45.0 − 85.0 = −40.0 °C')}</li>
        <li id="s10-w3" data-label="we do: step 2"><span class="nw">q = 250.0 × 4.184 × (−40.0)</span> <br><span class="nw">= −41,840 J = −41.8 kJ:</span> <br>the coffee released heat.</li></ol></div>
      <div class="ydo" id="s10-yd" data-label="you do">
        <div class="card ido" id="s10-y" data-label="you do"><p class="tag">You do</p><ol class="isteps">
          <li id="s10-y1" data-label="you do: question">A 502 g iron skillet is heated from 25.0 °C to 250.0 °C. How much heat does it absorb, in kJ?</li></ol></div>
        <div class="qrow" id="s10-yq" data-label="you do, 3 min"><div class="card" data-zoom="none"><ol class="frames"><li>{eqline(f'ΔT = {GAP} − {GAP} = {GAP} °C')}</li><li>{eqline(f'q = 502 g × {GAP} J/(g·°C) × {GAP} °C')}</li><li>{eqline(f'q = {GAP} J = {GAP} kJ')}</li></ol></div><div class="timer"></div></div>
        <div class="card reg" id="s10-ya" data-label="you do: answer"><p class="tag">Answer</p><p>{eqlead('ΔT = 250.0 − 25.0 = 225.0 °C')}</p><p><span class="nw">q = 502 × 0.449 × 225.0</span> <br><span class="nw">= 50,715 J = 50.7 kJ</span></p></div>
      </div>
    </div>''',
 'The steps card is the reading\'s method (§10.2.2): find ΔT, final − initial, with its sign; q = m × c × ΔT, carrying the units; check the sign: warming +, cooling −. It steps back when the I-do question appears. '
 'I do: the reading\'s we1 (Watch): "How much heat does 8.0 × 10² g of water absorb as it warms from 21 °C to 85 °C?" ΔT = 85 − 21 = 64 °C; q = 800 g × 4.184 J/(g·°C) × 64 °C = 214,220.8 J, shown as "+214,221 J, about 214 kJ" (both the page\'s words). The page\'s rounded result is +2.1 × 10⁵ J, to the 2 significant figures of 8.0 × 10² g (plan call 7: significant figures are not this lesson\'s objective). OpenStax works this example in 5.1. '
 'We do: the reading\'s we2 (Finish it): 250.0 × 4.184 × (−40.0) = −41,840 J = −41.8 kJ: the coffee released 41.8 kJ to the mug and the air. Its stored slips: 41.84 ("sign"), −41,840 ("kJ": left in joules), 47.07 ("dTfinal": the final temperature used as ΔT); its hint: "Keep the minus sign of ΔT, then divide joules by 1,000." '
 'You do: the reading\'s we3 (On your own): ΔT = 250.0 − 25.0 = 225.0 °C; 502 × 0.449 × 225.0 = 50,715 J = 50.7 kJ (5.07 × 10⁴ J; OpenStax 5.1). Its stored slips: 50,715 ("kJ"), 56.35 ("dTfinal"), 472.6 ("waterC": water\'s specific heat used), −50.71 ("sign"); its message: "Use iron\'s specific heat, 0.449 J/(g·°C), and ΔT = final − initial." '
 'The bench draws each problem: the heat arrow and the ΔT chip appear only when q is found (their direction and size are the answer); the dashed "?" chip is the unknown.',
 [dict(show='s10-steps',stage='s10-sim:ido',focus='s10-steps',note='The steps of every q problem today: find ΔT, final − initial, with its sign; q = m × c × ΔT, carrying the units; check the sign: warming +, cooling −.'),
  dict(hide='s10-steps',show=['s10-i','s10-i1'],stage='s10-sim:ido',focus='s10-sim',note='I do (the reading\'s we1): 800 g of water warms from 21 °C to 85 °C. How much heat does it absorb? The q chip is dashed: the unknown.'),
  dict(show='s10-i2',stage='s10-sim:ido',focus='s10-sim',note='Step 1, ΔT first: 85 − 21 = 64 °C. Think aloud: final minus initial, and it is positive because the water warms.'),
  dict(show='s10-i3',stage='s10-sim:ido',focus='s10-sim',note='Step 2: q = 800 g × 4.184 J/(g·°C) × 64 °C. Grams cancel grams, degrees cancel degrees.'),
  dict(show='s10-i4',stage='s10-sim:ido/ans',note='= +214,221 J, about 214 kJ. The heat arrow appears, into the water, with ΔT = +64 °C. (The page rounds to +2.1 × 10⁵ J, two significant figures.)'),
  dict(show='s10-i5',note='Check: the water warmed, so q is positive: it absorbed heat.'),
  dict(hide='s10-i',show=['s10-w','s10-w1'],stage='s10-sim:wedo',note='We do (the reading\'s we2): 250.0 g of coffee, mostly water, cools from 85.0 °C to 45.0 °C. Find q for the coffee, in kJ. Students say the first step before the press.'),
  dict(show='s10-w2',note='ΔT = 45.0 − 85.0 = −40.0 °C: the class says it first. Keep the minus sign. Listen for +40.0 (misconception 4) and 45.0 (the final temperature as ΔT).'),
  dict(show='s10-w3',stage='s10-sim:wedo/ans',note='q = 250.0 × 4.184 × (−40.0) = −41,840 J = −41.8 kJ: the coffee released heat. The arrows go out of the mug into the air. Listen for 41.84 (the sign) and −41,840 kJ (not divided by 1,000).'),
  dict(hide='s10-w',show=['s10-yd','s10-y','s10-y1'],stage='s10-sim:youdo',note='You do (the reading\'s we3): a 502 g iron skillet is heated from 25.0 °C to 250.0 °C. How much heat does it absorb, in kJ? Iron\'s specific heat is 0.449 J/(g·°C).'),
  dict(show='s10-yq',timer=180,label='you do, 3 min',note='Three minutes of silent work with the three frames. Circulate. Listen for 472.6 kJ (water\'s specific heat), 56.35 (the final temperature as ΔT) and 50,715 kJ (joules not divided).'),
  dict(hide='s10-yq',show='s10-ya',stage='s10-sim:youdo/ans',note='ΔT = 250.0 − 25.0 = 225.0 °C; q = 502 × 0.449 × 225.0 = 50,715 J = 50.7 kJ. The arrow goes into the skillet: heat absorbed, q positive.')]))
# ---------- 11 finding c, and naming the metal (wide b20; the rule card first; we4/still; the Watch covers the picture, one step per press;
# we4; the check card; r6; the check alone; the answer; r6/ans)
W11 = 'A 348 g piece of metal absorbs 6.64 kJ. It warms from 22.4 °C to 43.6 °C.'
S.append(slide('s11','t-concept wide','Finding c, and naming the metal','Finding c','Reading §10.2.3',f'''{cover('s11-cv',rulecard('s11-rule',['Solve q = mcΔT for c: c = q ÷ (m × ΔT).','Each pure metal has its own c, so c points to the metal.'],tag='Finding c'),'rule')}
    {sim('s11-sim','cline','A number line of specific heat from 0.1 to 1.0 joules per gram per degree Celsius, the four metals marked under it: gold 0.129, copper 0.385, iron 0.449 and aluminum 0.897; then a 348 gram metal block absorbs 6.64 kilojoules and warms from 22.4 to 43.6 degrees, c unknown; then delta T plus 21.2 degrees, a pin at 0.900 beside aluminum, closest: aluminum, 0.897; then a 100.0 gram sample absorbs 897 joules and warms by 10.0 degrees; then a pin on aluminum\'s mark, c equals 0.897.')}
{band('s11-row','b20',caps('s11',[(W11,'the metal'),('0.900 lies closest to aluminum, 0.897.','closest'),('A 100.0 g sample absorbs 897 J and warms by 10.0 °C.','the sample'),
  ("0.897 is aluminum's value.",'the answer picture')],['we4/still','we4','r6','r6/ans']))}
{cover('s11-cv2',stepcard('s11-w','Watch',[(eqlead('q = 6.64 kJ = 6,640 J'),'step 1'),(eqlead('ΔT = 43.6 − 22.4 = 21.2 °C'),'step 2'),(eqline('c = 6,640 J ÷ (348 g × 21.2 °C)'),'step 3'),(eqline('c = 0.900 J/(g·°C)'),'step 4')],'watch',head=(W11,'the question')),'watch')}
{cover('s11-cv3',card('s11-c1','Check','Change kJ to J first, or c is a thousand times too small.','the check'),'card')}
{cover('s11-cq',check('s11',['A 100.0 g metal sample absorbs 897 J as it warms by 10.0 °C.','Which metal is it most likely to be?'],['Aluminum (0.897)','Iron (0.449)','Copper (0.385)','Gold (0.129)'],'g2',
  'c = 897 ÷ (100.0 × 10.0) = 0.897 J/(g·°C).','A',["Correct. c = 897 ÷ (100.0 × 10.0) = 0.897 J/(g·°C), aluminum's value.","Iron's c is 0.449. This sample's c is 897 ÷ 1,000 = 0.897.","Copper's c is 0.385. This sample's c is 0.897.","Gold's c is 0.129. This sample's c is 0.897."]),'check','pcover pchk')}''',
 '§10.2.3, Finding c, and naming the metal. The reading: "The same equation, solved for c, identifies a substance. Measure the heat a sample absorbs, its mass and its temperature change; then c = q ÷ (m × ΔT). Because each pure metal has its own specific heat, the value points to the metal, much as a density does in Unit 1." '
 'The Watch is the reading\'s we4: "A 348 g piece of metal absorbs 6.64 kJ as it warms from 22.4 °C to 43.6 °C. Find its specific heat and name the metal." q = 6.64 kJ = 6,640 J; ΔT = 43.6 − 22.4 = 21.2 °C; c = 6,640 J ÷ (348 g × 21.2 °C) = 0.900 J/(g·°C) (0.90002), closest to aluminum, 0.897; its check: "Change kJ to J first, or the answer is a thousand times too small." OpenStax works this example in 5.1. '
 'The number line holds the four metals of the find-the-unknown table, marked below the line; the measured value is the dark pin above it. '
 'The check is the bank\'s u102-r6 with all four options (each wrong metal names its own c); the bank\'s stem as on screen. Slide 14 asks what a near match means.',
 [dict(show=['s11-cv','s11-rule'],stage='s11-sim:table',note='§10.2.3, Finding c, and naming the metal. Students copy the rule card: solve q = mcΔT for c, c = q ÷ (m × ΔT). Each pure metal has its own c, so c points to the metal, as a density does in Unit 1.'),
  dict(hide='s11-cv',show=['s11-sim','s11-row','s11-p0'],stage='s11-sim:we4/still',focus='s11-sim',note='The reading\'s we4: a 348 g piece of metal absorbs 6.64 kJ and warms from 22.4 °C to 43.6 °C. The number line shows the four metals; c is dashed: the unknown.'),
  dict(hide=['s11-sim','s11-row'],show=['s11-cv2','s11-w','s11-w-q','s11-w1'],note='Watch. Step 1: change kJ to J first. q = 6.64 kJ = 6,640 J.'),
  dict(show='s11-w2',note='Step 2, ΔT: 43.6 − 22.4 = 21.2 °C.'),
  dict(show='s11-w3',note='Step 3: c = 6,640 J ÷ (348 g × 21.2 °C). Solve for c before putting in numbers.'),
  dict(show='s11-w4',note='Step 4: c = 0.900 J/(g·°C). The units: joules per gram per degree, as a specific heat should be.'),
  dict(hide='s11-cv2',show=['s11-sim','s11-row','s11-p1'],stage='s11-sim:we4',focus='s11-sim',note='The pin lands at 0.900, beside aluminum\'s 0.897: the closest metal. A strong match.'),
  dict(hide=['s11-sim','s11-row'],show=['s11-cv3','s11-c1'],note='The reading\'s check: change kJ to J first, or c is a thousand times too small. 0.000900 would match no metal.'),
  dict(hide='s11-cv3',show=['s11-sim','s11-row','s11-p2'],stage='s11-sim:r6',focus='s11-sim',note='A 100.0 g sample absorbs 897 J and warms by 10.0 °C. No pin yet: the measured c is the answer.'),
  dict(hide=['s11-sim','s11-row'],show=['s11-cq','s11-check'],note='Hands up for A, B, C or D. Listen for a metal named without computing c.'),
  ansframe('s11','A',ans_note('A','aluminum (0.897). c = 897 ÷ (100.0 × 10.0) = 0.897 J/(g·°C), aluminum\'s value.',[('B','iron (0.449)','iron\'s c is 0.449. This sample\'s c is 897 ÷ 1,000 = 0.897.'),('C','copper (0.385)','copper\'s c is 0.385. This sample\'s c is 0.897.'),('D','gold (0.129)','gold\'s c is 0.129. This sample\'s c is 0.897.')])),
  dict(hide='s11-cq',show=['s11-sim','s11-row','s11-p3'],stage='s11-sim:r6/ans',focus='s11-sim',note='The answer\'s picture: the pin lands on aluminum\'s mark, 0.897.')]))
# ---------- 12 one picture (t-summary tfill: sameheat three left, the review table right, one row per press; the thread line)
RV = [('Specific heat',"The heat per gram per degree. Water's 4.184 is large."),('Same heat','The smaller c, the larger the temperature change.'),
      ('Heat, q','q = m × c × ΔT, with ΔT = final − initial.'),('Sign of q','Positive: heat absorbed. Negative: heat released.'),('Finding c','c = q ÷ (m × ΔT). The closest c names the metal.')]
rvr = '\n'.join(f'          <tr><td><span class="rv" id="s12-r{k+1}" data-label="row {k+1}"><span class="ro">{a}</span><span class="rx">{b}</span></span></td></tr>' for k, (a, b) in enumerate(RV))
S.append(slide('s12','t-summary tfill','One picture: specific heat and q = mcΔT','Summary','Reading §10.2 Review',f'''    <div class="s12l">
      <div class="pcol" id="s12-pc">{sim('s12-sim','sameheat','The summary picture: 1,000 joules into 100.0 grams each of water, aluminum and copper; their temperature changes as teal columns, 2.39, 11.1 and 26.0 degrees Celsius, and their specific heats under them, 4.184, 0.897 and 0.385.')}</div>
      <div class="card" id="s12-th" data-label="the thread"><p>Each degree costs water more energy.</p></div>
    </div>
    <div class="s12r">
      <table class="tbl rvt" id="s12-tbl" data-label="the review table">
        <tbody>
{rvr}
        </tbody>
      </table>
    </div>''',
 'One picture closes period 1: the same heat into water, aluminum and copper (the reading\'s we7, from slide 6\'s model). The summary shows three samples, never the six tiles (plan revision 2, item 21). '
 'The review table is the reading\'s "Review by objective" for 10.2.1 to 10.2.3\'s first half, cut, one row per press: "10.2.1 Specific heat is the heat per gram per degree. Water\'s, 4.184 J/(g·°C), is large; most metals\' are below 1. 10.2.2 q = mcΔT. Positive q: heat absorbed. Negative q: heat released. 10.2.3 Solve for the unknown first. A measured c points to the metal with the closest value." '
 'The thread: "Each degree costs water more energy." <b>Period 1 ends here.</b> The rest of the period goes to the mission set Heat it up (q = mcΔT, five cases: water for pasta, a car hood, a cast-iron skillet, an aluminum pan, ethanol on your hands; objective 10.2.2). The next period opens with the warm-up.',
 [dict(show='s12-tbl',stage='s12-sim:three',focus='s12-sim',note='1,000 J into 100.0 g each of water, aluminum and copper: water rises 2.39 °C, aluminum 11.1 °C, copper 26.0 °C. The review table\'s five rows fill one per press.'),
  dict(show='s12-r1',note='Row 1, specific heat: the heat per gram per degree. Water\'s 4.184 J/(g·°C) is large (slide 6).'),
  dict(show='s12-r2',note='Row 2, same heat: the smaller c, the larger the temperature change (slide 6).'),
  dict(show='s12-r3',note='Row 3, heat: q = m × c × ΔT, with ΔT = final − initial (slides 8 and 10).'),
  dict(show='s12-r4',note='Row 4, the sign of q: positive, heat absorbed; negative, heat released (slide 9).'),
  dict(show='s12-r5',note='Row 5, finding c: c = q ÷ (m × ΔT). The closest c names the metal (slide 11).'),
  dict(hide='s12-pc',show='s12-th',note='The thread line, said together: each degree costs water more energy. End of period 1; then the mission set Heat it up.')]))
# ---------- 13 warm-up (period 2 starts; the questions first, then the timer with the frames and the bank, then one answer per press)
S.append(slide('s13','t-turn two','Warm-up','Warm-up','Reading §10.2.1 to §10.2.3',f'''    <div class="qrow" id="s13-q" data-label="answer in your notebook, 90 s">
      <div class="card"><p>Answer in your notebook.</p><ol class="frames"><li>Specific heat is the heat that warms 1 g by 1 {GAP}.</li><li>ΔT = final − {GAP}.</li><li>A measured c points to the metal with the {GAP} value.</li></ol>{bank(["°C","initial","closest","largest","joule"])}</div>
      <div class="timer"></div>
    </div>
    <table class="tbl fill wu" id="s13-tbl">
      <thead><tr><th>Question</th><th>Answer</th></tr></thead>
      <tbody>
        <tr><td>What does a specific heat tell you?</td><td class="slot"><span data-b="s13-a1" data-label="answer 1">The heat that warms 1 g of a substance by 1 °C.</span></td></tr>
        <tr><td>Soup cools from 90 °C to 30 °C. What is ΔT?</td><td class="slot"><span data-b="s13-a2" data-label="answer 2">{eqlead('ΔT = 30 − 90 = −60 °C,')} so q is negative.</span></td></tr>
        <tr><td>A metal's measured c is 0.900. Which metal is it?</td><td class="slot"><span data-b="s13-a3" data-label="answer 3">Aluminum, 0.897: the closest value.</span></td></tr>
      </tbody>
    </table>''',
 'Period 2 starts here. The three questions retrieve period 1: what a specific heat measures (slide 6), ΔT as final minus initial with its sign (slide 9; misconception 4), and naming a metal from its c (slide 11). Question 3 leads to slide 14. The frames and the bank are the support for the written answers.',
 [dict(note='Students read the three questions while you take attendance.'),
  dict(show='s13-q',timer=90,note='Ninety seconds. Students answer in the notebook with the three frames; the word bank stays up.'),
  dict(show='s13-a1',note='The heat that warms 1 g of a substance by 1 °C (slide 6). Listen for "how hot it is" (misconception 2).'),
  dict(show='s13-a2',note='ΔT = 30 − 90 = −60 °C, so q is negative: the soup released heat (slide 9). Listen for +60 (misconception 4).'),
  dict(show='s13-a3',note='Aluminum, 0.897: the closest value (slide 11). Slide 14 asks what to do when the match is not so close.')]))
# ---------- 14 a close match (wide b10; r7; the check alone as the prediction; the answer; the rule card; r7/ans; half)
S.append(slide('s14','t-concept wide','A close match','Finding c','Reading §10.2.3',f'''    {sim('s14-sim','cline','The number line of specific heat from 0.1 to 1.0, the four metals marked under it, and the chip measured: c equals 0.44; then a pin at 0.44, just below iron\'s 0.449, with the chip probably iron; then the pin moves midway between copper and iron, with the chip halfway: no strong match.')}
{band('s14-row','b10',caps('s14',[('A student measures c = 0.44 J/(g·°C) for a metal.','the measurement'),("0.44 lands just below iron's 0.449.",'the answer picture'),('A value halfway between two metals is no strong match.','halfway')],['r7','r7/ans','half']))}
{cover('s14-cq',check('s14',['A student measures c = 0.44 J/(g·°C) for a metal.','What is the best conclusion?'],['A new metal: no value matches.','Probably iron, with some heat lost or an alloy.','Copper: 0.44 rounds to 0.4, like 0.385.'],'col',
  "0.44 is nearest iron's 0.449.",'B',['Measured values rarely match a table exactly. Name the closest metal.',"Correct. 0.44 is nearest iron's 0.449. Lost heat or an alloy can explain the gap.","0.44 is much closer to iron's 0.449 than to copper's 0.385."]),'check','pcover pchk')}
{cover('s14-cv',rulecard('s14-rule',['A measured value rarely matches the table exactly.','The sample may be an alloy. Some heat always escapes.','Name the closest metal, and say how close.'],tag='A close match'),'rule')}''',
 '§10.2.3, Finding c, and naming the metal. The reading: "A measured value rarely matches the table exactly. The sample may be an alloy, and some heat always escapes to the air. So name the metal whose value is closest, and say how close: 0.900 against aluminum\'s 0.897 is a strong match; a value halfway between two metals is not." '
 'The check is the bank\'s u102-r7, cut to three options and to the 35-word budget; the bank\'s full stem as on screen; its options: "Probably iron (0.449), with some heat lost or an alloy" (right) / "It must be a new metal, since no value in the table matches" / "It is copper, because 0.44 rounds to 0.4, like 0.385" / "It cannot be identified until c is measured exactly" (left out; its feedback: "Every measurement has some error. The closest value points to the metal."). The halfway pin sits at (0.385 + 0.449) ÷ 2 = 0.417, with no number on screen.',
 [dict(show=['s14-sim','s14-row','s14-p0'],stage='s14-sim:r7',focus='s14-sim',note='§10.2.3. A student measures c = 0.44 J/(g·°C) for a metal. The four metals are marked on the line. No pin yet.'),
  dict(hide=['s14-sim','s14-row'],show=['s14-cq','s14-check'],note='The check is the prediction: what is the best conclusion? Hands up for A, B or C. Listen for "it must be a new metal".'),
  ansframe('s14','B',ans_note('B','probably iron, with some heat lost or an alloy. 0.44 is nearest iron\'s 0.449; heat escaping to the air or a mix of metals can explain the gap.',[('A','a new metal: no value matches','measured values rarely match a table exactly. Name the closest metal and say how close.'),('C','copper: 0.44 rounds to 0.4','0.44 is much closer to iron\'s 0.449 than to copper\'s 0.385.')])),
  dict(hide='s14-cq',show=['s14-cv','s14-rule'],note='Students copy the rule card. A measured value rarely matches the table exactly. The sample may be an alloy; some heat always escapes. Name the closest metal, and say how close.'),
  dict(hide='s14-cv',show=['s14-sim','s14-row','s14-p1'],stage='s14-sim:r7/ans',focus='s14-sim',note='The answer\'s picture: the pin at 0.44 lands just below iron\'s 0.449. Probably iron: a close match.'),
  dict(show='s14-p2',stage='s14-sim:half',note='A value halfway between two metals, here between copper and iron, is no strong match: say so, and measure again.')]))
# ---------- 15 finding a temperature change or a mass (wide b10; the rule card first; three/still; the Watch in the side column, one step
# per press, three on its last step; the two checks alone, each with its answer)
S.append(slide('s15','t-concept wide','Finding a temperature change or a mass','Finding ΔT or m','Reading §10.2.3',f'''{cover('s15-cv',rulecard('s15-rule',['Solved for ΔT: ΔT = q ÷ (m × c).','Solved for m: m = q ÷ (c × ΔT).','Solve for the unknown before putting in numbers.'],tag='Finding ΔT or m'),'rule')}
    {sim('s15-sim','sameheat','Three sample tiles of 100.0 grams each, water, aluminum and copper, with three equal heat arrows labeled 1,000 joules into each; then their temperature changes grow as teal columns, 2.39, 11.1 and 26.0 degrees Celsius, with their specific heats under them, 4.184, 0.897 and 0.385.')}
{band('s15-row','b10',caps('s15',[('1,000 J goes into 100.0 g each of water, aluminum and copper.','the three samples'),('The smaller the specific heat, the larger the temperature change.','the answer picture')],['three/still','three']))}
    <div class="sidecol col acc up10" id="s15-side" data-label="watch">{stepcard('s15-w','Watch',[(eqline('ΔT = 1,000 J ÷ (100.0 g × c)'),'step 1'),('water: ' + eqline('1,000 ÷ 418.4 = 2.39 °C'),'water'),('<span class="wl">aluminum: ' + eqline('1,000 ÷ 89.7 = 11.1 °C') + '</span><span class="wl">copper: ' + eqline('1,000 ÷ 38.5 = 26.0 °C') + '</span>','aluminum and copper')],'watch')}</div>
{cover('s15-cq',check('s15a',['A 20.0 g aluminum spoon at 25.0 °C absorbs 359 J.','What is its final temperature?'],['20.0 °C','29.3 °C','45.0 °C','5.0 °C'],'r4',
  'ΔT = 359 ÷ (20.0 × 0.897) = 20.0 °C. Final: 45.0 °C.','C',['That is the temperature change. Add it to the starting 25.0 °C.',"That uses water's specific heat. Use aluminum's, 0.897 J/(g·°C).",'Correct. ΔT = 359 ÷ (20.0 × 0.897) = 20.0 °C. 25.0 + 20.0 = 45.0 °C.','That subtracts the change. The spoon absorbed heat, so it warmed.']),'check','pcover pchk')}
{cover('s15-cq2',check('s15b',['What mass of copper warms by 10.0 °C when it absorbs 770 J?'],['2,965 g','200 g','18.4 g','0.200 g'],'r4',
  'm = 770 ÷ (0.385 × 10.0) = 200 g.','B',['That multiplies. m = q ÷ (c × ΔT): divide.','Correct. m = 770 ÷ (0.385 × 10.0) = 200 g.',"That uses water's specific heat. Use copper's, 0.385 J/(g·°C).",'That is a thousand times too small. With q in joules, m is in grams.']),'check','pcover pchk')}''',
 '§10.2.3, Finding a temperature change or a mass. The reading: "Solved for ΔT, the equation predicts how far a temperature will move: ΔT = q ÷ (m × c). Solved for m, it tells how much of a substance a given heat can warm: m = q ÷ (c × ΔT). In each case, solve for the unknown before putting in numbers." '
 'The Watch is the reading\'s we7: "1,000 J goes into 100.0 g each of water, aluminum and copper. How much does each warm?" ΔT = 1,000 J ÷ (100.0 g × c): water 1,000 ÷ 418.4 = 2.39 °C; aluminum 1,000 ÷ 89.7 = 11.1 °C; copper 1,000 ÷ 38.5 = 26.0 °C; its check: "The smaller the specific heat, the larger the temperature change for the same heat." The Watch stands in the side column, so its last step and the columns come on the same press. '
 'The first check is the bank\'s u102-r12 with all four options; the bank\'s stem as on screen. The second is the bank\'s u102-r8 with all four options (objective 10.2.3\'s "find a mass"; plan revision 2, item 9); its D feedback in full: "That is a thousand times too small: it divides by 1,000 somewhere. With q in joules, m comes out in grams." ' + mis(4),
 [dict(show=['s15-cv','s15-rule'],stage='s15-sim:three/still',note='§10.2.3, Finding a temperature change or a mass. Students copy the rule card: solved for ΔT, ΔT = q ÷ (m × c); solved for m, m = q ÷ (c × ΔT). Solve for the unknown before putting in numbers.'),
  dict(hide='s15-cv',show=['s15-sim','s15-row','s15-p0'],focus='s15-sim',note='The reading\'s we7: 1,000 J goes into 100.0 g each of water, aluminum and copper. How much does each warm? Three equal arrows: the same heat.'),
  dict(show=['s15-side','s15-w','s15-w1'],focus='s15-sim',note='Watch. ΔT = 1,000 J ÷ (100.0 g × c): the heat divided by the heat per degree of each sample.'),
  dict(show='s15-w2',note='Water: 100.0 g × 4.184 = 418.4 J per degree, so 1,000 ÷ 418.4 = 2.39 °C.'),
  dict(show=['s15-w3','s15-p1'],stage='s15-sim:three',note='Aluminum: 1,000 ÷ 89.7 = 11.1 °C. Copper: 1,000 ÷ 38.5 = 26.0 °C. The columns grow on one scale: the smaller the specific heat, the larger the temperature change.'),
  dict(hide=['s15-sim','s15-row','s15-side'],show=['s15-cq','s15a-check'],note='Hands up for A, B, C or D. Listen for 20.0 °C (the change given as the final temperature), 29.3 °C (water\'s c) and 5.0 °C (the change subtracted).'),
  ansframe('s15a','C',ans_note('C','45.0 °C. ΔT = 359 ÷ (20.0 × 0.897) = 20.0 °C, so the final temperature is 25.0 + 20.0 = 45.0 °C.',[('A','20.0 °C','that is the temperature change. Add it to the starting temperature, 25.0 °C.'),('B','29.3 °C','that uses water\'s specific heat. Use aluminum\'s, 0.897 J/(g·°C).'),('D','5.0 °C','that subtracts the change from the starting temperature. The spoon absorbed heat, so it warmed.')])),
  dict(hide='s15-cq',show=['s15-cq2','s15b-check'],note='Hands up for A, B, C or D. Listen for 2,965 g (multiplied), 18.4 g (water\'s c) and 0.200 g (a factor of 1,000).'),
  ansframe('s15b','B',ans_note('B','200 g. m = q ÷ (c × ΔT) = 770 ÷ (0.385 × 10.0) = 200 g.',[('A','2,965 g','that multiplies. m = q ÷ (c × ΔT): divide.'),('C','18.4 g','that uses water\'s specific heat. Use copper\'s, 0.385 J/(g·°C).'),('D','0.200 g','that is a thousand times too small: it divides by 1,000 somewhere. With q in joules, m comes out in grams.')]))]))
# ---------- 16 solving for c, ΔT or m: I do, we do, you do (t-example w58)
STEPS16 = ['Write what is given and what is asked.', 'Solve q = mcΔT for the unknown.', 'Put in the numbers, with q in joules.']
S.append(slide('s16','t-example w58','Solving for c, ΔT or m: I do, we do, you do','Practice','Reading §10.2.3',f'''    <div class="leftcol" id="s16-lc"><div class="stack">
      {sim('s16-sim','solve','The heat bench for three problems, the heat given in each: a 217 gram metal block absorbs 1.43 kilojoules and warms from 24.5 to 39.1 degrees Celsius, c unknown, then delta T plus 14.6 and c 0.451, closest to iron; then a 50.0 gram gold bar absorbs 250.0 joules, delta T unknown, then plus 38.8 degrees; then water in a beaker absorbs 10.0 kilojoules and warms by 5.0 degrees, the mass unknown, then 478 grams.')}
    </div></div>
    <div class="col acc" id="s16-col">
      <div class="card stepscard" id="s16-steps" data-label="steps"><p class="tag">Steps</p><ol class="steps">
''' + '\n'.join(f'        <li><span class="k">{k+1}.</span><span>{b}</span></li>' for k, b in enumerate(STEPS16)) + f'''</ol></div>
      <div class="card ido" id="s16-i" data-label="I do"><p class="tag">I do</p><ol class="isteps">
        <li id="s16-i1" data-label="I do: question">A 217 g piece of metal absorbs 1.43 kJ. It warms from 24.5 °C to 39.1 °C. Find c.</li>
        <li id="s16-i2" data-label="I do: step 1"><span class="nw">q = 1,430 J;</span> <br>{eqlead('ΔT = 39.1 − 24.5 = 14.6 °C')}</li>
        <li id="s16-i3" data-label="I do: step 2">{eqline('c = 1,430 J ÷ (217 g × 14.6 °C)')}</li>
        <li id="s16-i4" data-label="I do: step 3">{eqline('c = 0.451 J/(g·°C):')} closest to iron, 0.449</li></ol></div>
      <div class="card ido" id="s16-w" data-label="we do"><p class="tag">We do</p><ol class="isteps">
        <li id="s16-w1" data-label="we do: question">A 50.0 g gold bar absorbs 250.0 J. By how much does its temperature rise?</li>
        <li id="s16-w2" data-label="we do: step 1">{eqline('ΔT = 250.0 J ÷ (50.0 g × 0.129 J/(g·°C))')}</li>
        <li id="s16-w3" data-label="we do: step 2">{eqlead('ΔT = 250.0 ÷ 6.45 = 38.8 °C')}</li></ol></div>
      <div class="ydo" id="s16-yd" data-label="you do">
        <div class="card ido" id="s16-y" data-label="you do"><p class="tag">You do</p><ol class="isteps">
          <li id="s16-y1" data-label="you do: question">What mass of water does 10.0 kJ warm by 5.0 °C?</li></ol></div>
        <div class="qrow" id="s16-yq" data-label="you do, 3 min"><div class="card" data-zoom="none"><ol class="frames"><li>{eqline('m = q ÷ (c × ΔT)')}</li><li>{eqline(f'm = {GAP} J ÷ ({GAP} J/(g·°C) × {GAP} °C)')}</li><li>{eqline(f'm = {GAP} g')}</li></ol></div><div class="timer"></div></div>
        <div class="card reg" id="s16-ya" data-label="you do: answer"><p class="tag">Answer</p><p><span class="nw">m = 10,000 ÷ (4.184 × 5.0)</span> <br><span class="nw">= 478 g</span></p><p>About half a liter of water.</p></div>
      </div>
    </div>''',
 'The steps card is the reading\'s method (§10.2.3): write what is given and what is asked; solve q = mcΔT for the unknown; put in the numbers, with q in joules. One unknown of each kind: c (I do), ΔT (we do), m (you do). '
 'I do: the reading\'s we5 (Finish it): "A 217 g piece of metal absorbs 1.43 kJ as it warms from 24.5 °C to 39.1 °C. Find c." ΔT = 14.6 °C; c = 1,430 J ÷ (217 g × 14.6 °C) = 1,430 ÷ 3,168.2 = 0.451 J/(g·°C), closest to iron, 0.449. Its stored slips: 0.0004514 ("kJ": q left in kJ), 2.215 ("ratio": upside down), 0.1685 ("dTfinal": the final temperature used as ΔT); its hint: "q goes on top: c = q ÷ (m × ΔT)." '
 'We do: the reading\'s we8 (Finish it): ΔT = 250.0 J ÷ (50.0 g × 0.129 J/(g·°C)) = 250.0 ÷ 6.45 = 38.8 °C (38.76). "Gold\'s small specific heat makes a little heat go a long way." Its stored slips: 1,612.5 ("multiply"), 1.195 ("wrongC": water\'s specific heat used); its hint: "Divide the heat by the heat capacity, m × c." '
 'You do: the reading\'s we9 (On your own): m = 10,000 ÷ (4.184 × 5.0) = 478 g (478.01), or 4.8 × 10² g to two significant figures: about half a liter. Its stored slips: 0.478 ("kJ"), 209,200 ("multiply"); its message: "m = q ÷ (c × ΔT), with q in joules." '
 'For students who finish early: the reading\'s we6 (On your own): "A 125 g metal block absorbs 1.20 kJ as it warms from 20.0 °C to 45.0 °C. Find c. Which metal in the table is it?" 1,200 ÷ (125 × 25.0) = 0.384 J/(g·°C), closest to copper, 0.385. The heat is given in each problem, so the bench\'s arrow shows from the start.',
 [dict(show='s16-steps',stage='s16-sim:ido',focus='s16-steps',note='The steps for any unknown: write what is given and what is asked; solve q = mcΔT for the unknown; put in the numbers, with q in joules.'),
  dict(hide='s16-steps',show=['s16-i','s16-i1'],stage='s16-sim:ido',focus='s16-sim',note='I do (the reading\'s we5): a 217 g piece of metal absorbs 1.43 kJ and warms from 24.5 °C to 39.1 °C. Find c. The heat is given, so the arrow shows; c is dashed.'),
  dict(show='s16-i2',stage='s16-sim:ido',focus='s16-sim',note='Step 1: q = 1.43 kJ = 1,430 J; ΔT = 39.1 − 24.5 = 14.6 °C. Joules first.'),
  dict(show='s16-i3',stage='s16-sim:ido',focus='s16-sim',note='Step 2: c = q ÷ (m × ΔT) = 1,430 J ÷ (217 g × 14.6 °C). q goes on top.'),
  dict(show='s16-i4',stage='s16-sim:ido/ans',note='c = 0.451 J/(g·°C), closest to iron, 0.449. The chips fill in: ΔT = +14.6 °C and c.'),
  dict(hide='s16-i',show=['s16-w','s16-w1'],stage='s16-sim:wedo',note='We do (the reading\'s we8): a 50.0 g gold bar absorbs 250.0 J. By how much does its temperature rise? Students say the setup before the press.'),
  dict(show='s16-w2',note='ΔT = q ÷ (m × c) = 250.0 J ÷ (50.0 g × 0.129 J/(g·°C)): the class says it first. Listen for 1,612.5 (multiplied) and 1.195 (water\'s specific heat).'),
  dict(show='s16-w3',stage='s16-sim:wedo/ans',note='ΔT = 250.0 ÷ 6.45 = 38.8 °C. Gold\'s small specific heat makes a little heat go a long way.'),
  dict(hide='s16-w',show=['s16-yd','s16-y','s16-y1'],stage='s16-sim:youdo',note='You do (the reading\'s we9): what mass of water does 10.0 kJ warm by 5.0 °C? This time m is the dashed chip.'),
  dict(show='s16-yq',timer=180,label='you do, 3 min',note='Three minutes of silent work with the three frames. Circulate. Listen for 0.478 (q left in kJ) and 209,200 (multiplied). Early finishers: the reading\'s we6 (in the notes).'),
  dict(hide='s16-yq',show='s16-ya',stage='s16-sim:youdo/ans',note='m = 10,000 ÷ (4.184 × 5.0) = 478 g, about half a liter of water. (The page rounds to 4.8 × 10² g, two significant figures.)')]))
# ---------- 17 coast and desert: the data (wide b20; predict over ranges; four; the check alone; the answer; predict; pier; the check
# alone; the answer; the rule card)
S.append(slide('s17','t-concept wide','Coast and desert: the data','Coast and desert','Reading §10.2.4',f'''    {sim('s17-sim','cities','A chart of average daily temperatures, NOAA 1991 to 2020 normals, as bars from each low to each high: Galveston 65.8 to 78.8 degrees Fahrenheit, a range of 13.0, and El Paso 53.8 to 78.6, 24.8; then Houston, inland, 60.5 to 80.4, 19.9, and Amarillo, high plains, 44.9 to 72.5, 27.6, join in the page\'s order; then the scale turns to degrees Celsius for Galveston Pier 21, August 5 to 11, 2024: each day a filled water bar beside an outlined air bar, the water changing 0.8 to 1.9 degrees a day and the air 3.1 to 6.0.')}
{band('s17-row','b20',caps('s17',[('Houston is inland. Amarillo is high and dry. Bigger swings or smaller?','predict'),('Average daily ranges, NOAA 1991–2020 normals, for four Texas cities.','four cities'),
  ('At Pier 21, which changes more in a day: the water or the air?','predict'),('August 5 to 11, 2024: the water changed far less than the air.','Pier 21')],['ranges','four',None,'pier']))}
{cover('s17-cq',check('s17a',["Which data best show that the Gulf steadies Galveston's temperature?"],["Galveston's daily range, 13.0 °F, is the smallest.","Galveston's high, 78.8 °F, almost equals El Paso's.","Amarillo's high, 72.5 °F, is the lowest."],'col',
  'Galveston swings far less from day to night.','A',["Correct. Its high nearly equals El Paso's, yet it swings far less.",'Equal highs say nothing about steadiness. The nights differ, so the ranges do.',"That compares highs, not ranges. Amarillo's range, 27.6 °F, is the largest."]),'check','pcover pchk')}
{cover('s17-cq2',check('s17b',['At Pier 21, the water changed 0.8 to 1.9 °C a day.','The air changed 3.1 to 6.0 °C.','Why the difference?'],['Water gets less sunlight.',"Water's specific heat is smaller than air's.","Water's large specific heat, and mixing."],'col',
  'Each degree costs water more energy, and the water mixes.','C',['Sunlight passes through the air and is mostly absorbed by the water.',"Water's 4.184 J/(g·°C) is about four times air's 1.007.",'Correct. Each degree costs water more energy, and moving water spreads it deep.']),'check','pcover pchk')}
{cover('s17-cv',rulecard('s17-rule',['Water has the largest specific heat of the liquids and solids we compared.',"It is more than four times air's, 1.007 J/(g·°C).",'Each degree costs water more energy.'],tag="Water's specific heat"),'rule')}''',
 '§10.2.4, Coast and desert. The reading: "The data show the pattern. NOAA\'s 1991–2020 normals give Galveston, on the Gulf, an average daily range of 13.0 °F. Houston\'s main airport, well inland, has 19.9 °F; El Paso, 24.8 °F; Amarillo, 27.6 °F. In one August week of 2024, the water at Galveston\'s Pier 21 changed by only 0.8 to 1.9 °C a day, while the air above it changed by 3.1 to 6.0 °C." '
 'The bars are NOAA\'s normals (average daily low to high): Galveston 65.8 to 78.8 °F (on the Gulf, 1.5 m up); Houston (airport) 60.5 to 80.4 °F (inland, 29 m up); El Paso 53.8 to 78.6 °F (dry, high desert, 1,194 m up); Amarillo 44.9 to 72.5 °F (high plains, 1,093 m up). Pier 21 (NOAA station 8771450), August 5 to 11, 2024, the lowest and highest hourly reading each day: the water\'s bars are filled, the air\'s outlined, each labeled in words. '
 'The rule card says "of the liquids and solids we compared" (slide 6\'s six), not the page\'s table name (plan call 13: air is a gas), and prints air\'s 1.007 J/(g·°C): 4.184 ÷ 1.007 = 4.15, "more than four times". '
 'The first check is the bank\'s u102-r9, cut to three options; its full options: "Galveston\'s daily range, 13.0 °F, is the smallest of the four" (right) / "Galveston\'s average high, 78.8 °F, is almost the same as El Paso\'s" / "Amarillo\'s average high, 72.5 °F, is the lowest of the four cities" / "Houston\'s average high, 80.4 °F, is the highest of the four" (left out; its feedback: "That compares highs. Houston\'s range, 19.9 °F, is between Galveston\'s and El Paso\'s."). '
 'The second check is the bank\'s u102-r10, cut to three options; the bank\'s full stem: "In one August week at Pier 21, the water changed by 0.8 to 1.9 °C a day, the air above it by 3.1 to 6.0 °C. What explains most of the difference?"; its options: "Water\'s large specific heat, and mixing in the water" (right) / "Water receives far less sunlight than the air above it" / "Water\'s specific heat is smaller than air\'s" / "The air is measured in °F and the water in °C" (left out; its feedback: "Both ranges are in °C here. The water really does change less."). The plan\'s one-sentence stem is two sentences on screen (14 words a sentence, numbers counted).',
 [dict(show=['s17-sim','s17-row','s17-p0'],stage='s17-sim:ranges',focus='s17-sim',note='§10.2.4, Coast and desert. Slide 3\'s Galveston and El Paso again. Prediction: Houston is inland; Amarillo is high and dry. Bigger swings or smaller? Hands up for each city.'),
  dict(show='s17-p1',stage='s17-sim:four',note='Average daily ranges, NOAA 1991–2020 normals, in the page\'s order: Galveston 13.0 °F, Houston 19.9 °F, El Paso 24.8 °F, Amarillo 27.6 °F. The prediction\'s answer: the ranges grow inland.'),
  dict(hide=['s17-sim','s17-row'],show=['s17-cq','s17a-check'],note='Hands up for A, B or C. Listen for "the highs are equal, so the Gulf steadies it".'),
  ansframe('s17a','A',ans_note('A','Galveston\'s daily range, 13.0 °F, is the smallest. With almost the same average high as El Paso, Galveston swings far less from day to night.',[('B','Galveston\'s high almost equals El Paso\'s','equal highs alone say nothing about steadiness. The difference is in the nights, and so in the daily range.'),('C','Amarillo\'s high is the lowest','that compares highs, not ranges. Amarillo\'s range, 27.6 °F, is the largest.')])),
  dict(hide='s17-cq',show=['s17-sim','s17-row','s17-p2'],focus='s17-sim',note='Prediction: at Galveston\'s Pier 21, which changes more in a day, the water or the air? Students write one word.'),
  dict(show='s17-p3',stage='s17-sim:pier',note='August 5 to 11, 2024, NOAA station 8771450: the water (filled bars) changed 0.8 to 1.9 °C a day; the air (outlined bars) 3.1 to 6.0 °C. The scale is now °C. The prediction\'s answer: the water changed far less.'),
  dict(hide=['s17-sim','s17-row'],show=['s17-cq2','s17b-check'],note='Hands up for A, B or C. Listen for "the water gets less sun" and "water\'s specific heat is small".'),
  ansframe('s17b','C',ans_note('C','water\'s large specific heat, and mixing. Each degree costs water much more energy than air, and the moving water spreads the day\'s energy through a deep layer.',[('A','water gets less sunlight','sunlight passes through the air and is mostly absorbed by the water. The water simply needs more energy per degree.'),('B','water\'s specific heat is smaller than air\'s','water\'s, 4.184 J/(g·°C), is about four times air\'s, 1.007. A larger c means a smaller ΔT.')])),
  dict(hide='s17-cq2',show=['s17-cv','s17-rule'],note='Students copy the rule card. Water has the largest specific heat of the liquids and solids we compared (slide 6). It is more than four times air\'s, 1.007 J/(g·°C). The thread: each degree costs water more energy.')]))
# ---------- 18 day and night at the coast (wide b20; day/still; predict; day; predict; night; the rule card; factors; the card)
S.append(slide('s18','t-concept wide','Day and night at the coast','Coast and desert','Reading §10.2.4',f'''    {sim('s18-sim','sun','Two cross-sections side by side, the Gulf and desert ground, under the sun, with six thin rays labeled sunlight; then in the Gulf the rays run on below the surface and curved arrows show waves mixing a deep layer, while in the ground only the top few inches warm, with the chips warms far less and warms far more; then night: the sun gone, a moon, equal heat arrows rising from both, with the chips cools slowly and cools quickly; then the ground\'s arrow widens under dry, clear air and over 1,000 meters high, the Gulf\'s thins under a cloud labeled humid air, clouds, and an arrow inland labeled sea breeze, by day; not to scale.')}
{band('s18-row','b20',caps('s18',[('The same sunlight falls on the Gulf and on desert ground.','the sunlight'),('Which one warms more by afternoon?','predict'),
  ('Sunlight reaches deep into the Gulf, and waves mix it.<br>In dry ground, it heats only the top few inches.','by day'),('After sunset, which one cools faster?','predict'),
  ('The ground cools quickly. The Gulf cools slowly.','at night'),("Dry, clear air speeds the ground's heat loss. Clouds slow the coast's.",'the other factors')],['day/still',None,'day',None,'night','factors']))}
{cover('s18-cv',rulecard('s18-rule',['At night, the Gulf has more energy to give back for each degree.','So a large body of water keeps the day-night swing small.'],tag='Day and night'),'rule')}
{cover('s18-cv2',card('s18-c1','More than one reason',['Specific heat is one reason, not the only one.','The normals alone cannot say how much each one contributes.'],'more than one reason','reg'),'card')}''',
 '§10.2.4, Coast and desert. The reading: "A second difference adds to it. Sunlight reaches well below the surface of water, and wind and waves mix that energy through a deep layer, while in dry ground it heats only the top few inches (NOAA, National Weather Service). So on a sunny afternoon the Gulf warms far less than desert ground, and at night it has more energy to give back for each degree it cools. A large body of water therefore damps the swing between day and night." '
 '"Specific heat is one reason, not the only one. El Paso and Amarillo are dry, and dry, clear air lets the ground lose heat quickly to the night sky; humid air and clouds slow that loss. They are also over 1,000 m high, where the air is thinner. The Gulf also mixes, spreading the day\'s energy through meters of water, while desert ground warms only near its surface. Sea breezes carry the Gulf\'s air inland. These factors all point the same way, so the normals alone cannot say how much each one contributes." '
 'The drawing: sunlight on its way is a thin dark ray, not a heat arrow (light is not heat until it is absorbed); the night\'s losses to the sky are heat, red-orange arrows, equal at night (the Gulf has more energy to give back for each degree), the ground\'s wider only under dry, clear air. The sea breeze blows onshore by day, so its arrow is labeled "(by day)" (plan call 14). No depths or amounts: the page gives none, so "not to scale". '
 'No check on this slide (plan call 12): it explains slide 17\'s checks; checkpoint 3 and Predict-now question 3 assess it. ' + mis(5),
 [dict(show=['s18-sim','s18-row','s18-p0'],stage='s18-sim:day/still',focus='s18-sim',note='§10.2.4. The same sunlight falls on the Gulf and on desert ground. The rays are thin and dark: light on its way, not yet heat.'),
  dict(show='s18-p1',note='Prediction: which one warms more by afternoon, the Gulf or the ground? Hands up for each.'),
  dict(show='s18-p2',stage='s18-sim:day',note='Sunlight reaches deep into the Gulf, and waves mix that energy through a deep layer. In dry ground it heats only the top few inches. So the ground warms far more. The prediction\'s answer.'),
  dict(show='s18-p3',note='Prediction: after sunset, which one cools faster? Students write one word and a reason.'),
  dict(show='s18-p4',stage='s18-sim:night',note='The ground cools quickly; the Gulf cools slowly. The heat arrows to the night sky are drawn equal: the difference is in how much energy each has to give per degree.'),
  dict(hide=['s18-sim','s18-row'],show=['s18-cv','s18-rule'],note='Students copy the rule card. At night, the Gulf has more energy to give back for each degree. So a large body of water keeps the day-night swing small.'),
  dict(hide='s18-cv',show=['s18-sim','s18-row','s18-p5'],stage='s18-sim:factors',focus='s18-sim',note='Other factors: dry, clear air speeds the ground\'s heat loss (the wider arrow); humid air and clouds slow the coast\'s (the thinner one). El Paso and Amarillo are over 1,000 m high, where the air is thinner. Sea breezes carry the Gulf\'s air inland, by day.'),
  dict(hide=['s18-sim','s18-row'],show=['s18-cv2','s18-c1'],note='Specific heat is one reason, not the only one. The factors all point the same way, so the normals alone cannot say how much each one contributes (misconception 5).')]))
# ---------- 19 checkpoint routine
steps = [('Think · 30 s','alone, no talking'),('Talk · 60 s','tell your partner, then listen'),('Write · 90 s','use the sentence frames'),('Self-check','Did you use the numbers, with their units and signs?'),('Compare','read the sample and fix one line')]
sr = '\n'.join(f'        <li id="s19-s{k+1}"><b class="lbl">{a}</b><span>{b}</span></li>' for k, (a, b) in enumerate(steps))
S.append(slide('s19','t-routine','Checkpoint routine','Checkpoint','Objectives 10.2.2 to 10.2.4',f'''    <div class="card prompt"><p>Each checkpoint uses five steps.</p></div>
    {rail('s19')}
    <ol class="steprows">
{sr}
    </ol>''',
 'Routine for slides 20 to 22: think 30 s, talk 60 s, write 90 s, self-check, compare, as 10.1. The self-check line fits all three checkpoints: "Did you use the numbers, with their units and signs?" The lead-in, "tick each criterion", is said.',
 [dict(note='Explain that the routine repeats for each question.')]+
 [dict(cls=dict([(f's19-r{j+1}','done') for j in range(k)]+[(f's19-s{j+1}','') for j in range(k)]+[(f's19-r{k+1}','now'),(f's19-s{k+1}','now')]),label=['think','talk','write','self-check','compare'][k],note=n) for k,n in enumerate(['Think: silent, no pencils.','Talk: partner A first, then partner B.','Write: the sentence frames and word bank stay on screen.','Self-check: tick each criterion you met. Did you use the numbers, with their units and signs?','Compare: read the sample answer and fix one line.'])]))
# ---------- 20 to 22 checkpoints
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
        <div class="card phase reg" id="{p}-sample" data-label="sample answer"><p class="tag">Sample answer</p><p>{eqtext(sample)}</p></div>
      </div>
      <div class="timer"></div>
    </div>'''
    fr = [dict(show=f'{p}-read',note=notes[0]),
          dict(hide=f'{p}-read',show=f'{p}-think',cls={f'{p}-r1':'now'},timer=30,note='Silent thinking. No pencils yet.'),
          dict(hide=f'{p}-think',show=f'{p}-talk',cls={f'{p}-r1':'done',f'{p}-r2':'now'},timer=60,note='Partner A speaks first, then B. Listen for: '+listen),
          dict(hide=f'{p}-talk',show=f'{p}-write',cls={f'{p}-r2':'done',f'{p}-r3':'now'},timer=90,note='Students write in notebooks with the frames; the word bank stays up.'),
          dict(show=f'{p}-check',cls={f'{p}-r3':'done',f'{p}-r4':'now'},note='Students tick each criterion they met and fix one line. Did they use the numbers, with their units and signs? ' + notes[2]),
          dict(show=f'{p}-sample',hide=f'{p}-pr',cls={f'{p}-r4':'done',f'{p}-r5':'now'},note='The question steps back for the sample (the 35-word budget). ' + notes[1])]
    return slide(sid,'t-routine',title,'Checkpoint',ref,body,'Routine: think 30 s, talk 60 s, write 90 s, self-check, compare. The question stays on screen until the sample.',fr)
S.append(checkpoint('s20','Checkpoint 1','Objective 10.2.2',
  "A hot-water bottle's water cools from 60.0 °C to 35.0 °C. A student writes ΔT = +25.0 °C. Explain the error.",
  'Read the question. How do you find ΔT?',
  [eqline(f'ΔT = final − initial = 35.0 − 60.0 = {GAP} °C.'),f'A negative ΔT makes q {GAP}.',f'The water {GAP} heat into the bed.'],
  ['−25.0','negative','released','absorbed','+25.0'],
  ['ΔT = final − initial = −25.0 °C?','a negative ΔT gives a negative q?','the water released heat into the bed?'],
  'ΔT = final − initial = 35.0 − 60.0 = −25.0 °C. A negative ΔT makes q negative. The water released heat into the bed.',
  ['Read the prompt aloud (the case fu-4\'s bottle). Ask: on slide 9, how did we find the soup\'s ΔT?','Compare with the sample. On the page (case fu-4) the bottle releases 125 kJ: for the water, q = −125 kJ.',
   'The criteria in full: ΔT is final minus initial, 35.0 − 60.0 = −25.0 °C; a negative ΔT gives a negative q; the water released heat into the bed (q = −125 kJ on the page).'],
  '"ΔT is always the bigger minus the smaller" (' + mis(4) + ') and "a temperature change is the final temperature".', bank_split=3))
S.append(checkpoint('s21','Checkpoint 2','Objective 10.2.3',
  'A 1.20 kg pan absorbs 64.6 kJ as it warms by 60.0 °C. A student finds c = 0.000897 and calls it a new metal. Explain the error.',
  'Read the question. What units must q and m have?',
  [f'The student left q in {GAP}, not joules.',f'With q = 64,600 J and m = 1,200 g, c = {GAP} J/(g·°C).',f'That matches {GAP}, 0.897.'],
  ['kJ','0.897','aluminum','iron','grams'],
  ['joules and grams?','c = 0.897 J/(g·°C)?','a units slip, not a new metal?'],
  'The student left q in kJ, not joules. With q = 64,600 J and m = 1,200 g, c = 0.897 J/(g·°C). That matches aluminum, 0.897.',
  ['Read the prompt aloud (the case fu-2). Ask: on slide 11, what did we do with the 6.64 kJ first?','Compare with the sample. The case fu-2\'s follow-up: "A value a thousand times too small is a units slip, not a new metal."',
   'The criteria in full: q must be in joules (and m in grams); c = 64,600 J ÷ (1,200 g × 60.0 °C) = 0.897 J/(g·°C); a value a thousand times too small is a units slip, not a new metal; it matches aluminum.'],
  '"it is a new metal" (the bank\'s u102-r7 wrong option) and "kJ and J cancel" (the case fu-2\'s wrong option).'))
S.append(checkpoint('s22','Checkpoint 3','Objective 10.2.4',
  "A student says water's specific heat alone keeps Galveston's nights warm. Explain the error.",
  "Read the question. What else steadies Galveston's nights?",
  [f"Water's large specific heat and the Gulf's {GAP} steady Galveston.",f"El Paso's dry, clear air and its {GAP} let it cool fast.",f'The normals alone cannot say how much each one {GAP}.'],
  ['mixing','elevation','contributes','salt','sunlight'],
  ["water's specific heat is one reason?",'mixing, dry clear air and elevation act too?','the normals cannot separate them?'],
  "Water's large specific heat and the Gulf's mixing steady Galveston. El Paso's dry, clear air and its elevation let it cool fast. The normals alone cannot say how much each one contributes.",
  ['Read the prompt aloud. Ask: on slide 18, which factors did the picture add at night?','Compare with the sample. The reading: "These factors all point the same way, so the normals alone cannot say how much each one contributes." (slides 17 and 18).',
   'The criteria in full: water\'s specific heat is one reason; the Gulf\'s mixing, dry clear air, elevation and sea breezes act too; they all point the same way, so the normals cannot separate them.'],
  '"the desert is just far from the ocean" (' + mis(5) + ')'))
# ---------- 23 predictions and exit ticket
def pa(p, n, letter, right, reason, lab):
    # the slide-4 stem is said, not shown: each answer card stays inside the 35-word budget with the hands-up line
    return f'''      <div class="card check done" id="{p}" data-label="{lab}" data-mode="none"><p class="tag">Question {n}</p><ol class="opts" data-lay="row"><li class="opt right"><b>{letter}</b><span>{right}</span></li></ol><p class="reason">{reason}</p></div>'''
BANK23 = ['specific heat','heat','temperature change','absorb','release','4.184 J/(g·°C)','humidity','elevation','daily range']
SAMP = ["Water's specific heat is large: 4.184 J/(g·°C).",'For the same sunlight, the Gulf warms less, because each degree costs more energy.',
        'Its waves also mix the energy through a deep layer.','At night, the water releases that energy and cools slowly.','Other reasons El Paso cools more are dry, clear air and its elevation.']
reg(' '.join(SAMP), 's23-sample')
S.append(slide('s23','t-routine t-exit','Predictions and exit ticket','Exit ticket','Objectives 10.2.1 to 10.2.4',f'''    <div class="stack">
      <div class="phaseA" id="s23-A" data-label="answers">
        <div class="stack">
{pa('s23-p1',1,'C',QO1[2],'1,000 J warms 100 g of water by 2.39 °C, copper by 26.0 °C.','answer 1')}
{pa('s23-p2',2,'A',QO2[0],'ΔT is negative when the temperature falls, so q is negative.','answer 2')}
{pa('s23-p3',3,'B',QO3[1],'It is one reason. The normals cannot separate the reasons.','answer 3')}
        </div>
        <p class="handsup">Hands up if you predicted this.</p>
      </div>
      <div class="phaseB" id="s23-B" data-label="exit ticket">
        <div class="card prompt reg dq">{''.join(f'<p>{x}</p>' for x in DQ)}</div>
        <ol class="rail"><li id="s23-r1">Read the starters</li><li id="s23-r2">Write · 3 min</li><li id="s23-r3">Compare with the sample</li></ol>
        <div class="rt-main">
          <div class="acc">
            <div class="card phase" id="s23-fr" data-label="the starters"><p class="tag">Write: claim, evidence, reasoning</p><ol class="frames">
              <li>Water's specific heat is {GAP}.</li>
              <li>For the same sunlight, the Gulf warms less than desert ground because {GAP}.</li>
              <li>At night, the water {GAP}.</li>
              <li>Other reasons El Paso cools more at night are {GAP}.</li>
            </ol>
            <p class="bank" id="s23-bank"><b>Word bank:</b> ''' + ' '.join(f'<span>{b}</span>' for b in BANK23[:5]) + f'''</p>
            <p class="bank bank2" id="s23-bank2">''' + ' '.join(f'<span>{b}</span>' for b in BANK23[5:]) + f'''</p></div>
            <div class="card reg" id="s23-sm" data-label="sample"><p class="tag">Sample</p><div class="stack"><div id="s23-s1" data-label="sample: claim and evidence"><p>{SAMP[0]}</p><p>{SAMP[1]}</p></div><div id="s23-s2" data-label="sample: reasoning"><p>{SAMP[2]}</p><p>{SAMP[3]}</p><p>{SAMP[4]}</p></div></div></div>
          </div>
          <div class="timer"></div>
        </div>
      </div>
    </div>''',
 'Predictions from slide 4 come back first; students check their letters. The slide-4 stems are said, not shown (the 35-word budget). Each reason is the anticipation guide\'s own feedback, cut: ag1 "Disagree. 1,000 J warms 100 g of water by 2.39 °C but 100 g of copper by 26.0 °C. Each substance has its own specific heat."; ag4 "Agree. ΔT is negative when the temperature falls, so q = mcΔT is negative: the object released heat."; ag5 "Disagree. It is one reason. Dry air, clear skies, elevation and mixing in the Gulf matter too, and the normals cannot separate them." '
 'Then the CER exit ticket on the driving question, which stays on screen throughout. The four starters and the word bank are the reading\'s ("Summarize in your notebook"; SEP 3(A)), each starter ending in a blank. The sample (the plan\'s five sentences) is one card in two presses, claim and evidence, then reasoning, the second half replacing the first (the 35-word budget, as 10.1\'s); the question stays visible. '
 'The criteria: claim, water\'s specific heat is large (4.184 J/(g·°C)); evidence, the ranges and Pier 21 (slide 17); reasoning, each degree costs water more energy, the waves mix it deep, and at night the water releases that energy slowly; other reasons, dry, clear air and elevation (slide 18). Collect the exit tickets.',
 [dict(show=['s23-A','s23-p1'],note='Question 1 again (said): the same heat goes into 100 g of water and 100 g of copper; which warms more? Answer: C, the copper. 1,000 J warms 100 g of water by 2.39 °C, copper by 26.0 °C (slides 6 and 15). Hands up if you predicted it. Compare with the counts from slide 4.'),
  dict(hide='s23-p1',show='s23-p2',note='Question 2 again (said): an object cools down; what is true of q for the object? Answer: A, it is negative: the object released heat. ΔT is negative when the temperature falls (slide 9).'),
  dict(hide='s23-p2',show='s23-p3',note='Question 3 again (said): why do coastal nights stay warmer than desert nights? Answer: B, water\'s specific heat, plus dry air, clear skies and height. It is one reason; the normals cannot separate the reasons (slides 17 and 18).'),
  dict(hide='s23-A',show=['s23-B','s23-fr'],cls={'s23-r1':'now'},label='the starters',note='Exit ticket on the driving question. Read the four starters aloud and the word bank. Ask: which slide gives the evidence? (Slide 17.)'),
  dict(cls={'s23-r1':'done','s23-r2':'now'},timer=180,label='exit ticket, 3 min',note='Three minutes of writing; the word bank stays up. Circulate: a number in the claim, the mixing in the reasoning, the other factors in the last line.'),
  dict(show=['s23-s1','s23-sm'],cls={'s23-r2':'done','s23-r3':'now'},note='Compare with the sample, two sentences at a time. Claim and evidence: water\'s specific heat is large, 4.184 J/(g·°C). For the same sunlight, the Gulf warms less, because each degree costs more energy.'),
  dict(hide='s23-s1',show='s23-s2',note='Reasoning: its waves also mix the energy through a deep layer. At night, the water releases that energy and cools slowly. Other reasons El Paso cools more are dry, clear air and its elevation. Collect the tickets.')]))
# ---------- 24 rate your learning
T = [(a, b, c) for (a, b), c in zip(ICAN, ['slides 6 and 7','slides 8 to 10','slides 11 and 14 to 16','slides 17 and 18'])]
rt = '\n'.join(f'        <li id="s24-t{k+1}"><span><b class="mono lbl">{a}</b> {b}</span><span class="rev small">Review: {c}</span></li>' for k, (a, b, c) in enumerate(T))
S.append(slide('s24','t-routine','Rate your learning','Reflect','All objectives',f'''    <div class="scale lbl"><span>1 finger: not yet</span><span>2 fingers: almost</span><span>3 fingers: I can teach it</span></div>
    <p class="tag">I can</p>
    <ol class="rate">
{rt}
    </ol>''',
 'Fingers 1 to 3 for each target. Students below 3 revisit the review slides named on the right, then the missions. The worked-example slides are on the list (plan call 5).',
 [dict(note='Explain the scale: 1 not yet, 2 almost, 3 I can teach it.')]+
 [dict(cls=dict([(f's24-t{j+1}','') for j in range(k)]+[(f's24-t{k+1}','now')]),label=f'target {k+1}',note=f'Fingers for target 10.2.{k+1}. Note who shows 1 and point to the review slides.') for k in range(4)]))
# ---------- 25 next
S.append(slide('s25','t-summary tnext','Next','Next','Missions 10.2',f'''    <div class="mrow m3">
      <div class="mission card">{use('ic-m1','Icon: a pot with a heat arrow under it and a thermometer')}<b>Heat it up</b><span>5 cases</span></div>
      <div class="mission card">{use('ic-m2','Icon: a block with a question mark')}<b>Find the unknown</b><span>4 cases</span></div>
      <div class="mission card">{use('ic-m3','Icon: water with waves and dry ground under the sun')}<b>Coast and desert</b><span>4 cases</span></div>
    </div>
    <div class="card"><p class="big">Next: Lesson 10.3 measures heat in a foam cup, a calorimeter.</p></div>''',
 'Missions for Lesson 10.2 (the page): Heat it up (5 cases: q = mcΔT with its sign; begun at the end of period 1), Find the unknown (4 cases: solve for c, ΔT or m and name the metal), Coast and desert (4 cases: NOAA normals and Pier 21). Find the unknown and Coast and desert fill the rest of period 2 and the homework the teacher sets. '
 'The page\'s Next: "Missions for Lesson 10.2: Heat it up, Find the unknown and Coast and desert. Lesson 10.3 then measures heat in a calorimeter." The line adds the blueprint\'s "foam cup" (plan section 5).',
 [dict(note='Point to the three missions. Next: Lesson 10.3 measures heat in a foam cup, a calorimeter.')]))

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
# budget.json: each slide's minutes, the sum of its frames' t (B8)
BUD = {k: round(sum(v), 3) for k, v in TIMES.items()}
open(os.path.join(HERE, 'budget.json'), 'w', encoding='utf-8').write(json.dumps(BUD) + '\n')
P1, P2 = sum(BUD[f's{i:02d}'] for i in range(1, 13)), sum(BUD[f's{i:02d}'] for i in range(13, 26))
assert all(abs(BUD[f's{i+1:02d}'] - m) < 1e-9 for i, m in enumerate(PLAN_MIN)), [(f's{i+1:02d}', BUD[f's{i+1:02d}'], m) for i, m in enumerate(PLAN_MIN) if abs(BUD[f's{i+1:02d}'] - m) > 1e-9]
assert abs(P1 - 41.5) < 1e-9 and abs(P2 - 43.5) < 1e-9, (P1, P2)
# the mentions of "slide N" in notes and text (xcheck.js's regex and range rule), for the registry: slide id and number -> its title
TITLES = {f's{i:02d}': BODIES[f's{i:02d}'][0] for i in range(1, 26)}
MRE = re.compile(r'\b[Ss]lides?\s+(\d+(?:\s*(?:to|and|,)\s*\d+)*)')
def rng(t):
    out = []
    for p in t.replace(' and ', ', ').split(','):
        m = re.match(r'^\s*(\d+)(?: to (\d+))?\s*$', p)
        a = int(m.group(1)); b = int(m.group(2)) if m.group(2) else a
        out += list(range(a, b + 1))
    return out
MENT = {}
for sid in TITLES:
    if sid == 's24': continue
    txt = ' '.join(NOTES_ALL[sid]) + ' ' + re.sub(r'<(script|aside)\b.*?</\1>', ' ', BODIES[sid][1], flags=re.S)
    txt = H.unescape(re.sub(r'<[^>]+>', ' ', txt))
    for m in MRE.finditer(txt):
        for k in rng(m.group(1)): MENT[f'{sid}:{k}'] = TITLES[f's{k:02d}']
hi = [r for r in REG if r[1] > 8]
if os.environ.get('CHECKS102'): open(os.environ['CHECKS102'], 'w', encoding='utf-8').write(json.dumps({'checks': CHECKS, 'register': REG, 'captions': CAPS, 'mentions': MENT}, indent=1, ensure_ascii=False) + '\n')
if os.environ.get('MENTIONS102'): open(os.environ['MENTIONS102'], 'w', encoding='utf-8').write(json.dumps(MENT, ensure_ascii=False) + '\n')
print('slides:', len(S), '; mentions:', len(MENT), '; register blocks over grade 8:', hi or 'none')
