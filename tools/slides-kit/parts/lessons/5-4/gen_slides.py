# Generates slides.html: the 27 slides of Lesson 5.4, Percent composition (workshop/plan/5-4.md revision 2, section 5). Run by build.py 5 4.
import json, os, re, html as H
OUT = os.path.join(os.path.dirname(__file__), 'slides.html')
def js(v): return json.dumps(v, ensure_ascii=False)
# minutes per frame (RULES 9: 0.25 per reveal, 1 per check with its answer, 1 per rule card, timers at least their minutes); budget.json holds the sums
TIMES = {
 's01':[0.5], 's02':[0.5,0.5,0.5,0.5,0.25,0.25], 's03':[0.5,0.5,0.5,0.5,1], 's04':[0.75,0.5,0.75], 's05':[0.75,0.75,0.5,0.5],
 's06':[0.25,0.5,0.25,0.25,0.25,0.25,0.25,1,1,0.5], 's07':[0.25,0.5,0.25,0.25,0.25,1,1,0.5], 's08':[0.25,0.25,0.25,0.25,0.25,1,1,0.25],
 's09':[0.25,0.25,0.25,0.5,0.25,0.25,1,1,0.75], 's10':[0.25,0.25,0.25,0.25,1,0.75,0.25], 's11':[0.25,0.25,0.25,0.25,0.25,0.25,1,1,0.75],
 's12':[0.25,0.25,0.25,0.25,0.25,0.25,1,0.75,0.25], 's13':[0.25,0.5,0.25,0.25,0.5,0.25,0.25,0.25,1,0.75,0.25],
 's14':[0.25,0.25,0.25,0.25,0.25,0.25,0.25,0.25,1.5],
 's15':[0.1,1.5,0.1,0.15,0.15], 's16':[0.25,0.25,0.5,0.5,0.25,0.25,0.25,1,1,0.25], 's17':[0.25,0.5,0.25,0.25,1,1,0.25],
 's18':[0.25,0.5,0.25,0.5,0.25,1,1,0.25], 's19':[0.25,0.5,0.25,0.25,1,1,0.75], 's20':[0.5,0.25,0.25,0.25,0.25,0.25,3,0.25,0.25,0.25],
 's21':[0.5,0.1,0.1,0.1,0.1,0.1], 's22':[0.2,0.5,1,1.5,0.15,0.15], 's23':[0.2,0.5,1,1.5,0.15,0.15], 's24':[0.2,0.5,1,1.5,0.15,0.15],
 's25':[0.5,0.25,0.25,0.5,0.25,3,0.25,0.5], 's26':[0.3,0.4,0.4,0.4], 's27':[0.5]}
def frames(sid, fr):
    assert len(TIMES[sid]) == len(fr), (sid, len(TIMES[sid]), len(fr))
    for f, t in zip(fr, TIMES[sid]): f['t'] = t
    rows = ['{' + ','.join(f"{k}:{js(f[k])}" for k in ['show','hide','stage','cls','timer','focus','label','cue','t','note'] if k in f) + '}' for f in fr]
    return f"<script>Deck.frames('{sid}',[\n    " + ',\n    '.join(rows) + "\n  ]);</script>"
# Review 01 F2: a quantity or an expression never breaks across lines on screen. In every text node of a slide body (not notes, scripts
# or icons) and every feedback line (data-fb), a number and its unit, "÷ 100" and "× 100" with the word before them, "molar mass",
# "÷ molar", "1.5 times" and the ratio "1 C : 2 H : 1 O" are joined with non-breaking spaces.
import re as _re
def nb_text(t):
    t = _re.sub(r'(\d\.?) (g/mol|kg|mg|g|mol|u|tonnes?|min|s)(?![\w/])', r'\1&nbsp;\2', t)
    t = _re.sub(r'(\S) ([÷×]) (100)(?!\d)', r'\1&nbsp;\2&nbsp;\3', t)
    t = t.replace('molar mass', 'molar&nbsp;mass').replace('÷ molar', '÷&nbsp;molar').replace('1.5 times', '1.5&nbsp;times')
    return t.replace('1 C : 2 H : 1 O', '1&nbsp;C&nbsp;:&nbsp;2&nbsp;H&nbsp;:&nbsp;1&nbsp;O')
def nb_html(h):
    out, skip = [], 0
    for part in _re.split(r'(<[^>]+>)', h):
        if part.startswith('<'):
            if _re.match(r'<(script|aside|svg|style)\b', part): skip += 1
            elif _re.match(r'</(script|aside|svg|style)>', part): skip -= 1
            part = _re.sub(r'data-fb="([^"]*)"', lambda m: 'data-fb="' + nb_text(m.group(1)) + '"', part)
            out.append(part)
        else:
            out.append(part if skip else nb_text(part))
    return ''.join(out)
def slide(sid, cls, title, sec, ref, body, notes, fr):
    per = '1' if int(sid[1:]) <= 14 else '2'
    body = nb_html(body)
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
    for l, t, f in zip('ABC', opts, fb or [None] * 3):
        g = f' data-ok="{1 if l == right else 0}" data-fb="{H.escape(f, quote=True)}"' if f is not None else ''
        out += f'<li class="opt" id="{p}-{l.lower()}"{g}><b>{l}</b><span>{t}</span></li>'
    return out
def check(p, q, opts, col, ans, right, fb):
    # the plan marks every option list "one row" (col False) or "stacked" (col True); fb: one feedback line per option (the right one is its reason)
    L = 'col' if col else 'row'
    return f'''      <div class="card check" id="{p}-check" data-label="check">
        <p class="tag">Check</p>
        <p class="q">{q}</p>
        <ol class="opts{' col1' if col else ''}" data-lay="{L}">{optli(p, opts, right, fb)}</ol>
        <div class="af"><p class="ans" id="{p}-ans" data-label="answer">{ans}</p><p class="fb" aria-live="polite"></p></div>
      </div>'''
def chips(label, items):
    # a value list with its meaning: a label line, then one chip per value (class g: grams and percent by mass, the --warm color)
    return f'<span class="enrow"><span class="enl lbl">{label}</span><span class="chips">' + ''.join(f'<span class="chip {c}">{x}</span>' for x, c in items) + '</span></span>'
def use(i, label, cls='', vb='0 0 100 100'):
    return f'<svg class="{cls}" viewBox="{vb}" role="img" aria-label="{label}"><use href="#{i}"/></svg>'
def card(i, tag, text, lab, cls=''):
    return f'      <div class="card{(" " + cls) if cls else ""}" id="{i}" data-label="{lab}"><p class="tag">{tag}</p><p>{text}</p></div>'
def rail(p, names=('Think','Talk','Write','Self-check','Compare')):
    return '<ol class="rail">' + ''.join(f'<li id="{p}-r{k+1}">{t}</li>' for k, t in enumerate(names)) + '</ol>'
def sim(sid, name, label, extra=''):
    return f'<div class="sim{extra}" id="{sid}" data-sim="{name}" aria-label="{label}"></div>'
def ans_note(right, reason, wrong):
    # the answer frame's note: the right option and its reason, then each wrong option with its feedback
    return f'{right} is right: {reason} ' + ' '.join(f'{l} ({o}): {f}' for l, o, f in wrong)
CAP = 'Atom colors show the element, not the charge.'
F = lambda s: s.replace('_2', '<sub>2</sub>').replace('_3', '<sub>3</sub>').replace('_4', '<sub>4</sub>').replace('_6', '<sub>6</sub>').replace('_12', '<sub>12</sub>')
H2O, CO2, NH3, CaCO3, UREA, NAHCO3, H2O2, CH2O, GLU = F('H_2O'), F('CO_2'), F('NH_3'), F('CaCO_3'), F('CH_4N_2O'), F('NaHCO_3'), F('H_2O_2'), F('CH_2O'), F('C_6H_12O_6')
FE2O3, FE3O4, MG3N2, C2H6O, KNO3 = F('Fe_2O_3'), F('Fe_3O_4'), F('Mg_3N_2'), F('C_2H_6O'), F('KNO_3')
G = lambda s: s.replace(' g', '&nbsp;g').replace(' mg', '&nbsp;mg')

SPRITE = '''<svg class="sprite" aria-hidden="true" style="position:absolute;width:0;height:0;overflow:hidden"><defs>
<symbol id="ic-next" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M48 30v40l32-20Z" class="f-acc"/></symbol>
<symbol id="ic-back" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M72 30v40L40 50Z" class="f-acc"/></symbol>
<symbol id="ic-blank" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><rect x="34" y="30" width="52" height="34" rx="4" class="f-ink"/><path d="M52 74h16" class="k-ink" stroke-width="5" stroke-linecap="round"/></symbol>
<symbol id="ic-start" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M30 34v-8h10M90 34v-8H80M30 66v8h10M90 66v8H80" fill="none" class="k-acc" stroke-width="5" stroke-linecap="round"/><path d="M52 38v24l20-12Z" class="f-acc"/></symbol>
<symbol id="ic-hematite" viewBox="0 0 100 100"><path d="M6 60 18 28 44 12 70 18 92 38 90 72 62 90 26 86Z" fill="#8a3a28" class="k-ink" stroke-width="4" stroke-linejoin="round"/><path d="M44 12 50 44 92 38M50 44 26 86" fill="none" stroke="#b2604a" stroke-width="3"/><path d="M8 92h84" class="k-ink" stroke-width="5" stroke-linecap="round"/></symbol>
<symbol id="ic-magnetite" viewBox="0 0 100 100"><path d="M8 54 22 22 50 10 78 22 94 48 84 80 52 92 20 84Z" fill="#2a2a2c" class="k-ink" stroke-width="4" stroke-linejoin="round"/><path d="M50 10 54 46 94 48M54 46 20 84" fill="none" stroke="#6b6b70" stroke-width="3"/><path d="M8 94h84" class="k-ink" stroke-width="5" stroke-linecap="round"/></symbol>
<symbol id="ic-ironbar" viewBox="0 0 100 100"><path d="M8 76 22 36h56l14 40Z" class="f-metal k-ink" stroke-width="4" stroke-linejoin="round"/><path d="M22 36 30 24h40l8 12" fill="none" class="k-ink" stroke-width="4" stroke-linejoin="round"/><path d="M8 88h84" class="k-ink" stroke-width="5" stroke-linecap="round"/></symbol>
<symbol id="ic-pctcomp" viewBox="0 0 100 100"><rect x="6" y="34" width="40" height="32" fill="#50565c"/><rect x="46" y="34" width="10" height="32" fill="#f4f4f4"/><rect x="56" y="34" width="38" height="32" fill="#e3332a"/><rect x="6" y="34" width="88" height="32" rx="6" fill="none" class="k-ink" stroke-width="4"/></symbol>
<symbol id="ic-ldp" viewBox="0 0 100 100"><g><rect x="6" y="16" width="60" height="26" fill="#e3332a"/><rect x="66" y="16" width="28" height="26" fill="#f4f4f4"/><rect x="6" y="16" width="88" height="26" rx="6" fill="none" class="k-ink" stroke-width="4"/></g><g><rect x="6" y="58" width="60" height="26" fill="#e3332a"/><rect x="66" y="58" width="28" height="26" fill="#f4f4f4"/><rect x="6" y="58" width="88" height="26" rx="6" fill="none" class="k-ink" stroke-width="4"/></g></symbol>
<symbol id="ic-molarmass" viewBox="0 0 100 100"><path d="M10 48h80l-10 16H20Z" class="f-metal k-ink" stroke-width="3" stroke-linejoin="round"/><path d="M50 64v12M28 80h44" class="k-ink" stroke-width="5" stroke-linecap="round"/><text x="50" y="36" text-anchor="middle" font-size="34" textLength="92" lengthAdjust="spacingAndGlyphs" class="f-warm">g/mol</text></symbol>
<symbol id="ic-avgcell" viewBox="0 0 100 100"><rect x="4" y="4" width="92" height="92" rx="10" class="f-card2 k-ink" stroke-width="4"/><text x="50" y="50" text-anchor="middle" font-size="44" class="f-ink">C</text><text x="50" y="86" text-anchor="middle" font-size="34" textLength="86" lengthAdjust="spacingAndGlyphs" class="f-warm">12.011</text></symbol>
<symbol id="ic-formula" viewBox="0 0 100 100"><text x="2" y="62" font-size="40" class="f-ink">H</text><circle cx="48" cy="66" r="16" fill="none" class="k-ink" stroke-width="4"/><text x="48" y="78" text-anchor="middle" font-size="34" class="f-ink">2</text><text x="66" y="62" font-size="40" class="f-ink">O</text></symbol>
<symbol id="ic-subscript" viewBox="0 0 100 100"><text x="4" y="66" font-size="62" class="f-ink">O</text><circle cx="72" cy="70" r="20" fill="none" class="k-ink" stroke-width="5"/><text x="72" y="82" text-anchor="middle" font-size="34" class="f-ink">2</text></symbol>
<symbol id="ic-compound" viewBox="0 0 100 100"><path d="M34 50h32" class="k-ink" stroke-width="10" stroke-linecap="round"/><circle cx="28" cy="50" r="22" fill="#3fa34d" class="k-ink" stroke-width="3"/><circle cx="72" cy="50" r="22" fill="#e3332a" class="k-ink" stroke-width="3"/></symbol>
<symbol id="ic-funit" viewBox="0 0 100 100"><circle cx="30" cy="52" r="22" class="f-cat"/><circle cx="68" cy="52" r="30" class="f-an"/><path d="M20 52h20M30 42v20M56 52h24" class="k-on" stroke-width="6" stroke-linecap="round"/></symbol>
<symbol id="ic-tray" viewBox="0 0 100 100"><rect x="4" y="22" width="92" height="56" rx="12" class="f-card2 k-ink" stroke-width="3"/><circle cx="24" cy="50" r="15" fill="#f4f4f4" class="k-ink" stroke-width="3"/><circle cx="52" cy="50" r="15" fill="#f4f4f4" class="k-ink" stroke-width="3"/><circle cx="78" cy="50" r="15" fill="#e3332a" class="k-ink" stroke-width="3"/></symbol>
<symbol id="ic-sample" viewBox="0 0 100 100"><path d="M10 52C20 18 80 18 90 52Z" fill="#8a3a28" class="k-ink" stroke-width="3"/><rect x="6" y="64" width="88" height="24" rx="6" class="f-card2"/><rect x="6" y="64" width="62" height="24" fill="#a8692b"/><rect x="6" y="64" width="88" height="24" rx="6" fill="none" class="k-ink" stroke-width="3"/></symbol>
<symbol id="ic-twin" viewBox="0 0 100 100"><rect x="6" y="18" width="10" height="24" fill="#f4f4f4"/><rect x="16" y="18" width="78" height="24" fill="#e3332a"/><rect x="6" y="18" width="88" height="24" rx="6" fill="none" class="k-warm" stroke-width="5"/><rect x="6" y="58" width="58" height="24" fill="#f4f4f4"/><rect x="64" y="58" width="30" height="24" fill="#e3332a"/><rect x="6" y="58" width="88" height="24" rx="6" fill="none" class="k-e" stroke-width="5"/></symbol>
<symbol id="ic-crucible" viewBox="0 0 100 100"><path d="M20 30h60L70 86H30Z" fill="#f5f2ea" class="k-ink" stroke-width="4" stroke-linejoin="round"/><ellipse cx="50" cy="24" rx="36" ry="8" fill="#f5f2ea" class="k-ink" stroke-width="4"/><ellipse cx="50" cy="76" rx="16" ry="6" fill="#ffffff" class="k-ink" stroke-width="2"/></symbol>
</defs></svg>'''

S = []
DQ1 = 'Which pure mineral holds more iron per kilogram: hematite, Fe₂O₃, or magnetite, Fe₃O₄?'  # Unicode subscripts: each formula is one word
DQ2 = "How can you find each element's share of a compound's mass?"
# ---------- 1 cover
S.append(slide('s01','t-cover','Percent composition','Lesson 5.4','Reading §5.4',f'''    <div class="card dq reg"><p class="tag">Driving question</p><p>{DQ1} {DQ2}</p></div>
    <div class="r800">
      <div class="key">{use('ic-next','Next button','','0 0 120 100')}<b>Next</b><span>next step</span></div>
      <div class="key">{use('ic-back','Back button','','0 0 120 100')}<b>Back</b><span>one step back</span></div>
      <div class="key">{use('ic-blank','Blank button','','0 0 120 100')}<b>Blank</b><span>zoom part by part<br>twice fast: blank</span></div>
      <div class="key">{use('ic-start','Start button','','0 0 120 100')}<b>Start</b><span>full screen</span></div>
    </div>''',
 '<b>Periods.</b> Two periods in the deck. The lesson map\'s third period is optional: students burn magnesium in the lab (the crucible of slides 16 and 17). '
 '<b>Safety for that lab</b> (the reading\'s line): burning magnesium emits ultraviolet light; hold the ribbon with tongs, do not look straight at it, and wear eye protection. '
 '<b>Simulated runs.</b> The crucible runs on slides 18 and 19 are simulated (the reading\'s model and data notes): 0.243 g of magnesium, each product rounded to the balance\'s 0.001 g. '
 '<b>Data and sources.</b> OpenStax Chemistry 2e, section 3.2; IUPAC CIAAW abridged atomic masses (H 1.008, C 12.011, N 14.007, O 15.999, Na 22.990, Mg 24.305, K 39.098, Ca 40.078, Fe 55.845, Cu 63.546, Cl 35.45, S 32.06); '
 'Royal Society of Chemistry, the change in mass when magnesium burns, and finding the formula of hydrated copper(II) sulfate; USGS iron ore statistics; Dietary Guidelines for Americans, 2025–2030; '
 'U.S. Food and Drug Administration (FDA), Sodium in Your Diet. Every percent and molar mass is computed from its formula with these masses. '
 '<b>Clicker.</b> Logitech R800: Next = PageDown, Back = PageUp (while zoomed: exit the zoom), Start/stop = F5 then Escape, Blank = period. Blank zooms one part of the slide per press, animation first; '
 'the press after the last part exits; two fast presses on an unzoomed slide blank the screen. Mouse: click an option to mark it right or wrong; click the slide number or the section label for the slide list. '
 'Laptop: N notes, O overview, T theme, Ctrl+P run-sheet.',
 [dict(note='Two periods. Read the driving question aloud; students copy it. Show the four clicker buttons once, so a zoom or a blank screen is on purpose.')]))
# ---------- 2 hook
S.append(slide('s02','t-hook','Count them, or weigh them?','Hook','Reading §5.4 opener',f'''    {sim('s02-sim','ballBag','A mesh bag with two ping-pong balls and one golf ball; the share of the balls; the share of the mass on a pan balance.')}
    <div class="stack card band">
      <p class="line" id="s02-l0">A bag of balls: two ping-pong balls and one golf ball.</p>
      <p class="line" id="s02-l1" data-label="the count">Two of the three balls are ping-pong balls.</p>
      <p class="line" id="s02-l2" data-label="predict">Predict: are the ping-pong balls two thirds of the mass?</p>
      <p class="line" id="s02-l3" data-label="the balance">On a balance, one golf ball is heavier than both.</p>
      <p class="line" id="s02-l4" data-label="the share of the mass">Most of the balls. Little of the mass.</p>
      <p class="line" id="s02-l5" data-label="the thread">Don't count the pieces. Ask for the share of the mass.</p>
    </div>''',
 'Narrative thread for 5.4: don\'t count the pieces, ask for the share of the mass. No chemistry yet and no numbers: the bar slice is an illustration. Slide 9 returns to the same picture with water: two light atoms and one heavy one.',
 [dict(show='s02-l0',stage='s02-sim:bag',note='A mesh bag with two ping-pong balls and one golf ball. If real balls are at hand, pass them around now.'),
  dict(hide='s02-l0',show='s02-l1',stage='s02-sim:count',note='Count together: two of the three balls are ping-pong balls, two of three.'),
  dict(hide='s02-l1',show='s02-l2',stage='s02-sim:guess',note='Prediction: are the ping-pong balls two thirds of the mass? Hands up for yes, then for no. Count the hands; do not judge. Listen for "two of three, so two thirds".'),
  dict(hide='s02-l2',show='s02-l3',stage='s02-sim:balance',note='The pan balance: the one golf ball is heavier than both ping-pong balls; the beam tips toward it.'),
  dict(hide='s02-l3',show='s02-l4',stage='s02-sim:share',note='The share of the mass: the ping-pong balls are a thin slice. The slice is drawn, not measured ("illustration"). Compare with the hands raised.'),
  dict(hide='s02-l4',show='s02-l5',note='The thread line. Students write it at the top of the page: don\'t count the pieces, ask for the share of the mass.')]))
# ---------- 3 launch
S.append(slide('s03','t-launch','Two iron rocks','Launch','Reading §5.4 opener',f'''    <div class="trio" id="s03-trio">
      <div class="card pcard slot"><div data-b="s03-hem" data-label="hematite">{use('ic-hematite','Icon: a red-brown rock of hematite')}<p class="nm lbl">hematite</p><p class="cap">Hematite, {FE2O3}: only iron and oxygen.</p></div></div>
      <div class="card pcard slot"><div data-b="s03-mag" data-label="magnetite">{use('ic-magnetite','Icon: a black rock of magnetite')}<p class="nm lbl">magnetite</p><p class="cap">Magnetite, {FE3O4}: more of each atom.</p></div></div>
      <div class="card pcard slot"><div data-b="s03-bar" data-label="iron">{use('ic-ironbar','Icon: a bar of iron')}<p class="nm lbl">iron</p><p class="cap">Iron is made from ores like these. Most U.S. ore comes from Minnesota and Michigan.</p></div></div>
    </div>
    <div class="card dq reg" id="s03-dq" data-label="driving question"><p>{DQ1} {DQ2}</p></div>
    <div class="qrow" id="s03-st" data-label="write 60 s"><ol class="frames"><li>I think <span class="gap"></span> holds more iron, because <span class="gap"></span>.</li></ol><div class="timer"></div></div>''',
 'The reading\'s opener: hematite, Fe₂O₃, and magnetite, Fe₃O₄, are most of the iron ore mined in the United States; both contain only iron and oxygen; magnetite has more of each atom in its formula. The answer comes on slide 13 and again in the exit ticket.',
 [dict(show='s03-hem',note='Hematite, Fe₂O₃: a red-brown rock, only iron and oxygen.'),
  dict(show='s03-mag',note='Magnetite, Fe₃O₄: black, also only iron and oxygen, and more of each atom in its formula.'),
  dict(show='s03-bar',note='Iron is made from ores like these. Most U.S. iron ore comes from Minnesota and Michigan.'),
  dict(show='s03-dq',cls={'s03-trio':'small'},note='Read the driving question. Students copy it at the top of the notebook page.'),
  dict(show='s03-st',timer=60,note='Sixty seconds with the starter. Collect two answers; do not correct yet. Listen for "magnetite, it has more iron atoms" (a count, not a share) and "hematite, it has less oxygen".')]))
# ---------- 4 predict now
def pq(p, n, q, opts, lab, row=False):
    o = ''.join(f'<li class="opt"><b>{l}</b><span>{t}</span></li>' for l, t in zip('ABC', opts))
    return f'      <div class="card check" id="{p}" data-label="{lab}" data-mode="pick"><p class="tag">Question {n}</p><p class="q">{q}</p><ol class="opts{"" if row else " col1"}" data-lay="{"row" if row else "col"}">{o}</ol></div>'
Q1 = "Two of water's three atoms are hydrogen. What share of its mass is hydrogen?"
Q2 = G('How do you find the iron in 250. g of hematite (69.94% iron)?')
Q3 = 'Smoke escapes while magnesium burns. What happens to the percent of magnesium?'
S.append(slide('s04','t-routine pn','Predict now','Predict','Reading §5.4 Before you read',f'''    <div class="card prompt"><p>One finger for A, two for B, three for C.</p></div>
    <div class="stack top">
{pq('s04-q1',1,Q1,['about two thirds','much less than two thirds','exactly one half'],'question 1')}
{pq('s04-q2',2,Q2,[G('multiply 250. g by 0.6994'),G('divide 250. g by 0.6994'),G('multiply 250. g by 69.94')],'question 2')}
{pq('s04-q3',3,Q3,['too high','too low','no change'],'question 3',True)}
    </div>''',
 'No answers on this slide. Students keep their letters; slide 25 returns all three answers. The questions come from the reading\'s "Before you read" statements.',
 [dict(show='s04-q1',note='Count hands for A, B, C and write the counts on the board. Do not react. A mouse click on an option only highlights it; there is no grading on this slide. Many choose A: two of three atoms.'),
  dict(hide='s04-q1',show='s04-q2',note='Count hands. Listen for "divide": the decimal is a part of the whole, so it multiplies.'),
  dict(hide='s04-q2',show='s04-q3',note='Count hands. The common idea is "too low", because something was lost. Keep the counts for slide 25.')]))
# ---------- 5 targets and words
W = [('ic-pctcomp','percent composition','composición porcentual',"each element's percent of a compound's mass"),
     ('ic-ldp','law of definite proportions','ley de las proporciones definidas','a compound always has the same percents by mass'),
     ('ic-molarmass','molar mass','masa molar','the mass of one mole, in g/mol'),
     ('ic-avgcell','average atomic mass','masa atómica promedio',"the table's mass of an element"),
     ('ic-formula','chemical formula','fórmula química','which atoms, and how many of each'),
     ('ic-subscript','subscript','subíndice','the small number after a symbol'),
     ('ic-compound','compound','compuesto','elements joined in a fixed ratio'),
     ('ic-funit','formula unit','unidad fórmula','one set of ions, such as one Na<sup>+</sup> and one Cl<sup>−</sup>')]
wcs = [f'        <div class="wcard" id="s05-w{k+1}">{use(i,"Icon: "+t)}<p class="t">{t} <span class="es">({es})</span></p><p class="m">{m}</p></div>' for k,(i,t,es,m) in enumerate(W)]
WA, WB = '\n'.join(wcs[:4]), '\n'.join(wcs[4:])
ICAN = [('5.4.1','find the percent of each element from a formula.'),('5.4.2',"find an element's mass in a sample; tell mass percents from atom percents."),
        ('5.4.3','find percent composition from lab masses; judge errors as too high or low.')]
S.append(slide('s05','t-words','Targets and words','Targets','Reading §5.4 Vocabulary',f'''    <div class="stack">
      <div class="card" id="s05-ican" data-label="targets"><p class="tag">I can</p><ul class="ican">
''' + '\n'.join(f'        <li><b>{a}</b>{b}</li>' for a, b in ICAN) + f'''</ul></div>
      <div class="words" id="s05-wa" data-label="words 1 to 4">
{WA}
      </div>
      <div class="words" id="s05-wb" data-label="words 5 to 8">
{WB}
      </div>
    </div>
    <div class="legend" id="s05-leg" data-label="color code"><span><i class="i-g">g</i>grams (mass)</span><span><i class="i-mol">mol</i>moles (amount)</span><span><i class="i-n">#</i>particles (number)</span><span><i class="i-cat">+</i>cation</span><span><i class="i-an">−</i>anion</span><span><i class="i-atom">O</i>atom (CPK color = element)</span></div>''',
 'Unit 5 color code (plan section 3), the same in every Unit 5 deck: grams amber, moles teal, particles violet; cation red with +, anion blue with −; atoms in CPK colors with the symbol on every sphere. In this lesson a percent by mass is a share of mass, so it is amber; a percent of atoms is a share of a count, so it is violet; "1 mol of the compound" is teal. Spanish cognates from the unit glossary. The glossary\'s "hydrate" is Honors only and is not on this slide.',
 [dict(show='s05-ican',note='Read the three targets. Students copy 5.4.1 to 5.4.3; they rate themselves on slide 26.'),
  dict(hide='s05-ican',show='s05-wa',note='Choral reading: English term, then the Spanish cognate. Students add the words to the glossary with the icon. Stress: percent composition is always percent by mass; the law of definite proportions is from Unit 2; molar mass is Lesson 5.2\'s word.'),
  dict(hide='s05-wa',show='s05-wb',note='The next four words, the same way: English, then Spanish. The subscript counts atoms; a formula unit is one set of ions.'),
  dict(show='s05-leg',note='Color code: grams amber, moles teal, particles violet; cation red with +, anion blue with −; atoms in CPK colors. Here amber also marks a percent by mass, violet a percent of atoms.')]))
# ---------- 6 percent from a formula
S.append(slide('s06','t-concept cw','Percent from a formula','Percent from a formula','Reading §5.4.1',f'''    {sim('s06-sim','pctBuilder','A water molecule; its atoms in a tray, one sphere per atom; the mass in 1 mol of water of each element, the molar mass, the division.')}
    <div class="col acc">
{card('s06-c0','Water',f'One water molecule: two H atoms, one O atom.','water')}
{card('s06-pred','Predict','Hydrogen is 2 of the 3 atoms. Is it more or less than half the mass?','predict')}
{card('s06-c1','Mass in 1 mol',G('In 1 mol of water: 2 × 1.008 = 2.016 g of H, 15.999 g of O.'),'mass in 1 mol')}
{card('s06-c2','Add',G('Add them: the mass of 1 mol, 18.015 g.'),'add')}
{card('s06-c3','Divide',G('2.016 g ÷ 18.015 g × 100 = 11.19% hydrogen.'),'divide')}
{card('s06-c4','Percent composition',"Oxygen is the other 88.81%. These shares are water's percent composition.",'percent composition')}
{card('s06-c5','Do not round first',G('Divide by the full sum, 18.015 g. Rounding first can change the last digit.'),'do not round first')}
{card('s06-rule','Rule','Percent of an element = its mass in 1 mol of compound ÷ molar mass × 100.','rule','rule reg')}
{check('s06',f'Ammonia, {NH3}, is 17.031 g/mol. What percent of its mass is nitrogen?',['82.24%','25.00%','17.76%'],False,
  'A. 14.007 ÷ 17.031 × 100 = 82.24%. Nitrogen outweighs three H atoms.','A',
  ['Nitrogen is 14.007 g of the 17.031 g: 82.24%.','One atom of four is a percent of atoms. Use masses.','17.76% is hydrogen\'s share: 3.024 ÷ 17.031 × 100.'])}
    </div>''',
 'The reading\'s Watch (water) and Finish it (ammonia, NH₃, most of the world\'s nitrogen fertilizers). Each percent uses the unrounded molar mass, the plain sum of the atom masses: 15.999 ÷ 18.02 would give 88.79%. The tray draws every atom the same size: it is a count, not a size model ("atoms, counted (not to scale)").',
 [dict(show='s06-c0',stage='s06-sim:H2O/atoms',focus='s06-sim',note='One water molecule in ball and stick (CPK colors, the shared geometry): two H atoms, one O atom.'),
  dict(show='s06-pred',stage='s06-sim:H2O/atoms',note='Prediction: hydrogen is 2 of the 3 atoms. More or less than half the mass? Hands up for "more", then "less". The answer, much less than half (11.19%), comes in three presses; slide 9 explains why.'),
  dict(hide=['s06-c0','s06-pred'],show='s06-c1',stage='s06-sim:H2O/masses',note='The atoms slide into the tray: one row per element. In 1 mol of water: 2 × 1.008 = 2.016 g of H and 15.999 g of O. Say "1 mol of compound", the whole water, not one mole of hydrogen.'),
  dict(show='s06-c2',stage='s06-sim:H2O/sum',note='Add them: 18.015 g, the mass of 1 mol of water, its molar mass (Lesson 5.2). Ask for the units written.'),
  dict(show='s06-c3',stage='s06-sim:H2O/divide',note='2.016 g ÷ 18.015 g × 100 = 11.19%. Read ÷ as "divided by". Misconception: "divide by the number of atoms" (2 of 3 gives 66.67%, a percent of atoms).'),
  dict(hide=['s06-c1','s06-c2'],show='s06-c4',stage='s06-sim:H2O/all',note='Oxygen is the other 88.81%; 11.19 + 88.81 = 100.00%. Name the term once: these shares are water\'s percent composition.'),
  dict(hide='s06-c3',show='s06-c5',note='Divide by the full sum, 18.015 g, not a rounded 18.02 g: rounding first can change the last digit (15.999 ÷ 18.02 gives 88.79%).'),
  dict(hide='s06-c4',show='s06-rule',note='Students copy the rule card (reading §5.4.1). Misconception "divide by the sum of every atomic mass" (s1): use only the atoms in the formula, each times its subscript. The r2 error counts one hydrogen atom: 1.008 ÷ 18.015 = 5.60%.'),
  dict(hide=['s06-c5','s06-rule'],show='s06-check',stage='s06-sim:NH3/masses',note='Hands up for A, B or C. The animation shows ammonia\'s tray, its masses and its molar mass, 17.031 g; no percent is drawn.'),
  dict(show='s06-ans',stage='s06-sim:NH3/result',cls={'s06-a':'right','s06-check':'done'},note=ans_note('A','14.007 ÷ 17.031 × 100 = 82.24%; nitrogen is far heavier than three hydrogen atoms.',[('B','25.00%','one atom of four is a percent of atoms; use masses.'),('C','17.76%','that is hydrogen\'s share, 3.024 ÷ 17.031 × 100.')]))]))
# ---------- 7 count every atom
S.append(slide('s07','t-concept cw','Count every atom','Percent from a formula','Reading §5.4.1',f'''    <div class="leftcol">{sim('s07-sim','pctBuilder','The atom tray of calcium carbonate: one Ca, one C, three O; the subscript multiplies; each element\'s share.')}<p class="simcap blk" id="s07-cap" data-zoom="caption">{CAP}</p></div>
    <div class="col acc">
{card('s07-c0','Calcium carbonate',f'Calcium carbonate, {CaCO3}: one Ca, one C and three O.','calcium carbonate')}
{card('s07-pred','Predict','Calcium is the heaviest atom. Does it have the largest share?','predict')}
{card('s07-c1','The subscript',G('The subscript multiplies: 3 × 15.999 = 47.997 g of O.'),'the subscript')}
{card('s07-c2','Divide',G('Divide each mass by the molar mass, 100.086 g.'),'divide')}
{card('s07-c3','The shares','Ca 40.04%, C 12.00%, O 47.96%. Three O atoms win.','the shares')}
{card('s07-rule','Rule','Multiply each atomic mass by its subscript. Then divide by the molar mass.','rule','rule reg')}
{check('s07',f'Urea, {UREA} (60.06 g/mol), is a fertilizer. What percent of its mass is nitrogen?',['46.65%','23.32%','25.00%'],False,
  G('A. Two N atoms: 28.014 g. 28.014 ÷ 60.056 × 100 = 46.65%.'),'A',
  ['Two nitrogen atoms make 28.014 g of the 60.056 g.','That counts one nitrogen atom. Urea has two.','Two atoms of eight is a percent of atoms. Use masses.'])}
    </div>''',
 'The reading\'s table carries calcium carbonate (CaCO₃, 100.09 g/mol: Ca 40.04%, C 12.00%, O 47.96%). Its formula unit is drawn as atoms in a tray, so the caption says that atom colors show the element. Urea is also written CO(NH₂)₂ (the blueprint\'s form; the parenthesis multiplies, Lesson 5.2). Slide 11 weighs the nitrogen in a bag of it.',
 [dict(show=['s07-c0','s07-cap'],stage='s07-sim:CaCO3/atoms',focus='s07-sim',note='Calcium carbonate, CaCO₃: one Ca, one C and three O. Read the caption: atom colors show the element, not the charge. The tray is a count, so every atom is one size.'),
  dict(show='s07-pred',stage='s07-sim:CaCO3/atoms',note='Prediction: calcium is the heaviest atom. Does it have the largest share? Hands up. Listen for "yes, the heaviest atom wins".'),
  dict(hide=['s07-c0','s07-pred'],show='s07-c1',stage='s07-sim:CaCO3/masses',note='The subscript multiplies: 3 × 15.999 = 47.997 g of O in 1 mol of CaCO₃. Misconception: "count each element once, whatever its subscript".'),
  dict(show='s07-c2',stage='s07-sim:CaCO3/divide',note='Divide each mass by the molar mass, 100.086 g: 40.04% Ca, 12.00% C, 47.96% O.'),
  dict(hide='s07-c1',show='s07-c3',stage='s07-sim:CaCO3/all',note='Three O atoms win: 47.96% O against 40.04% Ca. The answer to the prediction is no.'),
  dict(hide='s07-c2',show='s07-rule',note='Students copy the rule card (reading §5.4.1: count the atoms with the subscripts, just as for molar mass).'),
  dict(hide=['s07-c3','s07-rule'],show='s07-check',stage='s07-sim:urea/atoms',note='Hands up for A, B or C. The tray shows urea with the N row ringed 2 and its molar mass, 60.056 g; no percent is drawn.'),
  dict(show='s07-ans',stage='s07-sim:urea/result',cls={'s07-a':'right','s07-check':'done'},note=ans_note('A','two N atoms make 28.014 g; 28.014 ÷ 60.056 × 100 = 46.65%.',[('B','23.32%','that counts one nitrogen atom; urea has two.'),('C','25.00%','two atoms of eight is a percent of atoms; use masses.')]))]))
# ---------- 8 adding up to 100 percent
S.append(slide('s08','t-concept cw','Adding up to 100 percent','Percent from a formula','Reading §5.4.1',f'''    {sim('s08-sim','pctBar','The mass-share bar of water from a glacier and of water made in a lab; then four compounds, each adding up to 100%.')}
    <div class="col acc">
{card('s08-c0','A glacier','Water from a glacier is 11.19% hydrogen by mass.','a glacier')}
{card('s08-pred','Predict','Water made in a lab: the same percent, or different?','predict')}
{card('s08-c1','A lab','Lab water is 11.19% hydrogen too. Every pure sample matches.','a lab')}
{card('s08-c2','The law','Law of definite proportions (Unit 2): one compound, the same percents by mass.','the law')}
{card('s08-c3','Totals','Four compounds. Each total is 100%, apart from rounding.','totals')}
{card('s08-rule','Rule','The percents of all the elements add up to 100%, apart from rounding.','rule','rule reg')}
{check('s08',"One compound's percents add up to 112%. What does that show?",['A mistake: the total must be 100%, apart from rounding.','The compound is impure.','Some elements count twice.'],True,
  'A. A total far from 100% means a mistake.','A',
  ["Right. Divide each element by the whole compound's molar mass.",'A formula describes the pure compound. 112% is a math error.','Each element appears once, with its total mass. 112% is a math error.'])}
    </div>''',
 'The reading\'s table: water 11.19% H, 88.81% O; carbon dioxide 27.29% C, 72.71% O; calcium carbonate 40.04% Ca, 12.00% C, 47.96% O; baking soda 27.37% Na, 1.20% H, 14.30% C, 57.14% O, a total of 100.01%. A total of 99.99% or 100.01% is fine: each value was rounded. <b>Honors:</b> the hydrate is in the notes of slide 16.',
 [dict(show='s08-c0',stage='s08-sim:H2O/glacier',focus='s08-sim',note='Water from a glacier: 11.19% hydrogen by mass, 88.81% oxygen.'),
  dict(show='s08-pred',stage='s08-sim:H2O/glacier',note='Prediction: water made in a lab, the same percent or different? Hands up. Listen for "lab water is purer, so different".'),
  dict(hide=['s08-c0','s08-pred'],show='s08-c1',stage='s08-sim:H2O/lab',note='Lab water: the same bar, aligned under the first. Every pure sample of a compound has the same percent composition.'),
  dict(show='s08-c2',note='The law of definite proportions from Unit 2: one compound, the same percents by mass, whatever its source.'),
  dict(hide='s08-c1',show='s08-c3',stage='s08-sim:sums',note='Four compounds from the reading\'s table. Each total is 100%, apart from rounding: baking soda adds up to 100.01%.'),
  dict(hide='s08-c2',show='s08-rule',note='Students copy the rule card. Misconception: "percentages that do not add to exactly 100 show a mistake"; 99.99% and 100.01% are rounding.'),
  dict(hide=['s08-c3','s08-rule'],show='s08-check',stage='s08-sim:sums',note='Hands up for A, B or C. The four bars and their totals stay on screen.'),
  dict(show='s08-ans',cls={'s08-a':'right','s08-check':'done'},note=ans_note('A','a total far from 100% means a mistake, most often an element divided by the wrong molar mass or a subscript left out; check the molar mass.',[('B','impure','a formula describes the pure compound; 112% is a math error.'),('C','some elements count twice','each element appears once, with its total mass; 112% is a math error.')]))]))
# ---------- 9 mass, not atoms
S.append(slide('s09','t-concept cw','Mass, not atoms','Mass and atoms','Reading §5.4.2',f'''    {sim('s09-sim','pctBar','Water\'s percent of atoms and percent by mass as two bars; an oxygen atom and a hydrogen atom; then carbon dioxide and hydrogen peroxide.')}
    <div class="col acc">
{card('s09-c0','Count the atoms','Count the atoms: hydrogen is 2 of 3, or 66.67%.','count the atoms')}
{card('s09-c1','By mass','By mass, hydrogen is only 11.19%, as slide 6 found.','by mass')}
{card('s09-c2','Why','An oxygen atom has nearly 16 times the mass of a hydrogen atom.','why')}
{card('s09-pred','Predict',f'Carbon dioxide, {CO2}: carbon is 1 of 3 atoms. Is it a third of the mass?','predict')}
{card('s09-c3','Carbon dioxide','By mass, carbon is 27.29%. C and O atoms are closer in mass.','carbon dioxide')}
{card('s09-c4','Equal masses','The two percents agree only when the atoms have equal masses.','equal masses')}
{card('s09-rule','Rule','Percent composition always means percent by mass. A light element can be many of the atoms but little of the mass.','rule','rule reg')}
{check('s09',f'Hydrogen peroxide, {H2O2}, has equal numbers of H and O atoms. What percent of its mass is oxygen?',['94.07%','50.00%','88.81%'],False,
  G('A. 31.998 g of O in 34.014 g: 94.07%. Equal atoms, unequal mass.'),'A',
  ['Oxygen atoms are heavy: 31.998 g of the 34.014 g.','50.00% is a percent of atoms. An O atom is about 16 times heavier.','88.81% is oxygen in water, H₂O, not in H₂O₂.'])}
    </div>''',
 'The hook\'s balls again: most of the balls, little of the mass. Water\'s 66.67% against 11.19% recaps slide 6, so the prediction is on carbon dioxide (33.33% of the atoms; 27.29% by mass, the reading\'s table). "Nearly 16 times": 15.999 ÷ 1.008 = 15.87.',
 [dict(show='s09-c0',stage='s09-sim:H2O/atoms',focus='s09-sim',note='Count the atoms: hydrogen is 2 of water\'s 3 atoms, 66.67% of the atoms (the violet bar, a percent of atoms).'),
  dict(show='s09-c1',stage='s09-sim:H2O/mass',note='By mass, hydrogen is only 11.19% (the amber bar), as slide 6 found. Misconception: "percent by mass is the percent of atoms".'),
  dict(hide=['s09-c0','s09-c1'],show='s09-c2',stage='s09-sim:H2O/why',note='Why: an oxygen atom has nearly 16 times the mass of a hydrogen atom (15.999 u ÷ 1.008 u = 15.87).'),
  dict(show='s09-pred',stage='s09-sim:H2O/why',note='Prediction: carbon dioxide, CO₂: carbon is 1 of 3 atoms. Is it a third of the mass? Hands up for "a third", "more", "less". No number for carbon dioxide is on screen yet.'),
  dict(hide=['s09-c2','s09-pred'],show='s09-c3',stage='s09-sim:CO2',note='By mass, carbon is 27.29%, not 33.33%. Carbon (12.011 u) and oxygen (15.999 u) are closer in mass than hydrogen and oxygen, so the two bars are closer.'),
  dict(show='s09-c4',note='The reading\'s sentence: the two percents agree only when the atoms have equal masses.'),
  dict(hide='s09-c3',show='s09-rule',note='Students copy the rule card (reading §5.4.2).'),
  dict(hide=['s09-c4','s09-rule'],show='s09-check',stage='s09-sim:H2O2/atoms',note='Hands up for A, B or C. The animation shows hydrogen peroxide\'s atoms bar, 50.00% each, and an empty mass bar with a "?".'),
  dict(show='s09-ans',stage='s09-sim:H2O2/mass',cls={'s09-a':'right','s09-check':'done'},note=ans_note('A','2 × 15.999 = 31.998 g of oxygen in 34.014 g: 94.07%; equal atoms, unequal mass.',[('B','50.00%','that is a percent of atoms; an O atom is about 16 times heavier.'),('C','88.81%','that is oxygen in water, H₂O, not in H₂O₂.')]))]))
# ---------- 10 same ratio, same percents
S.append(slide('s10','t-concept cw','Same ratio, same percents','Mass and atoms','Reading §5.4.2',f'''    {sim('s10-sim','pctBar','The two bars of formaldehyde and the two bars of glucose, the same lengths; their ratio of atoms.')}
    <div class="col acc">
{card('s10-c0','Formaldehyde',f'Formaldehyde, {CH2O}: one C, two H, one O.','formaldehyde')}
{card('s10-pred','Predict',f'Glucose, {GLU}, is a much bigger molecule. Will its percents differ?','predict')}
{card('s10-c1','Glucose','Glucose is 40.00% carbon by mass, the same as formaldehyde.','glucose')}
{card('s10-c2','The ratio','Both have the ratio 1 C : 2 H : 1 O.','the ratio')}
{card('s10-rule','Rule','Compounds with the same ratio of atoms have the same percent composition.','rule','rule reg')}
{check('s10','Glucose and formaldehyde are both 40.00% carbon. Why?',['The same ratio of atoms, 1 C : 2 H : 1 O.','The same molar mass.','Every compound with oxygen is 40.00% carbon.'],True,
  f'A. Glucose has the atoms of six {CH2O} units.','A',
  ['Same ratio, so each element has the same share of the mass.','Glucose is 180.16 g/mol, formaldehyde 30.03 g/mol. Only the ratio matches.','Carbon dioxide is 27.29% carbon. The 1 : 2 : 1 ratio explains the match.'])}
    </div>''',
 'Formaldehyde, CH₂O, 30.03 g/mol, and glucose, C₆H₁₂O₆, 180.16 g/mol: both 40.00% C, 6.71% H, 53.28% O (a total of 99.99%). Lesson 5.5 uses this to work back from percents to formulas. Formaldehyde is a gas and glucose a solid: equal percents do not mean one substance (Lesson 5.5\'s misconception, notes only).',
 [dict(show='s10-c0',stage='s10-sim:CH2O',focus='s10-sim',note='Formaldehyde, CH₂O: one C, two H, one O. Its percent by mass and its percent of atoms.'),
  dict(show='s10-pred',stage='s10-sim:CH2O',note='Prediction: glucose, C₆H₁₂O₆, is a much bigger molecule. Will its percents differ? Hands up. Listen for "bigger molecule, more carbon".'),
  dict(hide=['s10-c0','s10-pred'],show='s10-c1',stage='s10-sim:C6H12O6',note='Glucose: 40.00% carbon by mass, the same as formaldehyde. The two pairs of bars have the same lengths.'),
  dict(show='s10-c2',stage='s10-sim:same',note='Both have the ratio 1 C : 2 H : 1 O: glucose has the atoms of six CH₂O units.'),
  dict(hide='s10-c1',show='s10-rule',note='Students copy the rule card. Lesson 5.5 uses this to work back from percents to formulas.'),
  dict(hide=['s10-c2','s10-rule'],show='s10-check',stage='s10-sim:same',note='Hands up for A, B or C. The two pairs of bars and the ratio stay on screen.'),
  dict(show='s10-ans',cls={'s10-a':'right','s10-check':'done'},note=ans_note('A','the same ratio of atoms gives each element the same share of the mass.',[('B','the same molar mass','glucose is 180.16 g/mol, formaldehyde 30.03 g/mol; only the ratio matches.'),('C','every compound with oxygen','carbon dioxide is 27.29% carbon; the 1 : 2 : 1 ratio explains the match.')]))]))
# ---------- 11 the iron in a sample
S.append(slide('s11','t-concept cw','The iron in a sample','The element in a sample','Reading §5.4.2',f'''    {sim('s11-sim','elementMass','100 g of hematite as a grid of 1 g squares; a 250. g sample on a scale, its bar, and the steps to the mass of iron.')}
    <div class="col acc">
{card('s11-c0','100 g',G('Hematite is 69.94% iron. Every 100 g holds 69.94 g of iron.'),'100 g')}
{card('s11-c1','The sample',G(f'Now take 250. g of pure hematite, {FE2O3}.'),'the sample')}
{card('s11-pred','Predict',G('Is the iron more or less than 250. g?'),'predict')}
{card('s11-c2','The decimal','Change the percent to a decimal: 69.94 ÷ 100 = 0.6994.','the decimal')}
{card('s11-c3','Multiply',G('250. g × 0.6994 = 174.9 g of iron.'),'multiply')}
{card('s11-c4','Not divide',G('Dividing gives 357.4 g, more than the sample. Impossible.'),'not divide')}
{card('s11-rule','Rule','Mass of an element = mass of sample × (percent ÷ 100). The part is less than the whole.','rule','rule reg')}
{check('s11',G('How many grams of nitrogen are in a 50.0 g bag of pure urea (46.65% N)?'),[G('23.3 g'),G('107 g'),G('2330 g')],False,
  G('A. 50.0 g × 0.4665 = 23.3 g. Less than the bag.'),'A',
  ['Multiply by the decimal: 50.0 g × 0.4665 = 23.3 g.','That divides by 0.4665. The nitrogen is part of the 50.0 g.','That multiplies by 46.65. Change the percent to a decimal first.'])}
    </div>''',
 'Percent composition works like a conversion factor: the hundred-gram grid is the factor 69.94 g of iron per 100 g of hematite. The point in "250. g" marks three significant figures, as the reading writes it. 250. g ÷ 0.6994 = 357.4 g is the wrong division, computed from the reading\'s data.',
 [dict(show='s11-c0',stage='s11-sim:Fe2O3/hundred',focus='s11-sim',note='100 g of hematite as 100 squares of 1 g: 69.94 squares are iron (69 whole and most of the 70th), 30.06 are oxygen. Every 100 g holds 69.94 g of iron.'),
  dict(hide='s11-c0',show='s11-c1',stage='s11-sim:Fe2O3/sample',note='Now 250. g of pure hematite on a scale; its bar shows the iron part, 69.94% of it.'),
  dict(show='s11-pred',stage='s11-sim:Fe2O3/sample',note='Prediction: is the iron more or less than 250. g? Hands up. Listen for "more", from dividing by the percent.'),
  dict(hide=['s11-c1','s11-pred'],show='s11-c2',stage='s11-sim:Fe2O3/decimal',note='Change the percent to a decimal: 69.94% ÷ 100 = 0.6994.'),
  dict(show='s11-c3',stage='s11-sim:Fe2O3/multiply',note='250. g × 0.6994 = 174.9 g of iron. Check: less than 250. g, a bit over two thirds of it.'),
  dict(hide='s11-c2',show='s11-c4',stage='s11-sim:Fe2O3/wrong',note='Misconception: "divide by the percent". 250. g ÷ 0.6994 = 357.4 g, more than the whole sample: impossible.'),
  dict(hide='s11-c3',show='s11-rule',note='Students copy the rule card (reading §5.4.2). The part is less than the whole.'),
  dict(hide=['s11-c4','s11-rule'],show='s11-check',stage='s11-sim:urea/given',note='Hands up for A, B or C. The animation shows a 50.0 g bag of urea and its 46.65% N; no result is drawn.'),
  dict(show='s11-ans',stage='s11-sim:urea/result',cls={'s11-a':'right','s11-check':'done'},note=ans_note('A','50.0 g × 0.4665 = 23.3 g of nitrogen, less than the bag.',[('B','107 g','that divides by 0.4665; the nitrogen is part of the 50.0 g.'),('C','2330 g','that multiplies by 46.65; change the percent to a decimal first.')]))]))
# ---------- 12 salt and sodium
S.append(slide('s12','t-concept cw','Salt and sodium','The element in a sample','Reading §5.4.2',f'''    {sim('s12-sim','elementMass','A level teaspoon of table salt; the sodium guideline; the sodium in 5.85 g of salt; then a calcium tablet.')}
    <div class="col acc">
{card('s12-c0','A teaspoon',G('A level teaspoon holds about 6 g of table salt, NaCl.'),'a teaspoon')}
{card('s12-c1','The guideline',G('Ages 14 and up: less than 2,300 mg of sodium a day.'),'the guideline')}
{card('s12-pred','Predict','The FDA calls that about one teaspoon of salt. Is it right?','predict')}
{card('s12-c2','The check',G('Salt is 39.34% sodium. 5.85 g of salt × 0.3934 = 2.30 g of sodium.'),'the check')}
{card('s12-c3','A little less',G('2.30 g is 2,300 mg. And 5.85 g is a little less than a teaspoon.'),'a little less')}
{card('s12-c4','Rounded',"So 'one teaspoon' is a rounded figure.",'rounded')}
{card('s12-rule','Rule','Health guidelines use the same factor: sample mass × percent as a decimal.','rule','rule reg')}
{check('s12',G(f'A tablet holds 500. mg of calcium carbonate, {CaCO3} (40.04% Ca). How many mg of calcium?'),[G('200. mg'),G('500. mg'),G('100. mg')],False,
  G('A. 500. mg × 0.4004 = 200. mg. The label gives the compound.'),'A',
  ['500. mg × 0.4004 = 200. mg of calcium.','500. mg is the compound. Calcium is only part of it.','100. mg uses one atom of five, a percent of atoms. Use 40.04%.'])}
    </div>''',
 'The reading\'s health example: table salt, NaCl, is 39.34% sodium; the Dietary Guidelines for Americans (2025–2030) advise everyone 14 and older to eat less than 2,300 mg of sodium a day; the FDA calls that about one teaspoon of table salt. 5.85 g is the salt that holds 2,300 mg of sodium; the reading\'s check starts from it (finding it means dividing, which this deck does not teach, so say it in words). Health advice stays the reading\'s, no more. The calcium tablet is the reading\'s On your own.',
 [dict(show='s12-c0',stage='s12-sim:NaCl/spoon',focus='s12-sim',note='A level teaspoon holds about 6 g of table salt, NaCl.'),
  dict(show='s12-c1',stage='s12-sim:NaCl/limit',note='The Dietary Guidelines for Americans: ages 14 and up, less than 2,300 mg of sodium a day.'),
  dict(hide=['s12-c0','s12-c1'],show='s12-pred',stage='s12-sim:NaCl/limit',note='Prediction: the FDA calls 2,300 mg of sodium about one teaspoon of salt. Is it right? Hands up for yes, no, not sure.'),
  dict(hide='s12-pred',show='s12-c2',stage='s12-sim:NaCl/check',note='Salt is 39.34% sodium. Start from 5.85 g of salt, the salt that holds the limit: 5.85 g × 0.3934 = 2.30 g of sodium.'),
  dict(show='s12-c3',stage='s12-sim:NaCl/check',note='2.30 g is 2,300 mg. And 5.85 g of salt is a little less than the 6 g of a level teaspoon.'),
  dict(hide='s12-c2',show='s12-c4',note='So "one teaspoon" is a rounded figure. The FDA is close.'),
  dict(hide='s12-c3',show='s12-rule',note='Students copy the rule card: health guidelines use the same factor as slide 11.'),
  dict(hide=['s12-c4','s12-rule'],show='s12-check',stage='s12-sim:CaCO3/given',note='Hands up for A, B or C. The animation shows a tablet labeled "500. mg calcium carbonate" and CaCO₃\'s 40.04% Ca; no result is drawn. Misconception: the label\'s "500 mg calcium carbonate" read as calcium.'),
  dict(show='s12-ans',stage='s12-sim:CaCO3/result',cls={'s12-a':'right','s12-check':'done'},note=ans_note('A','500. mg × 0.4004 = 200. mg of calcium; the label gives the compound, not the element.',[('B','500. mg','500. mg is the compound; calcium is only part of it.'),('C','100. mg','that uses one atom of five, a percent of atoms; use 40.04%.')]))]))
# ---------- 13 comparing iron ores (wide; the check in the band)
S.append(slide('s13','t-concept wide','Comparing iron ores','Iron ores','Reading §5.4.2',f'''    {sim('s13-sim','ironOres','One tonne each of pure hematite and pure magnetite, and of iron(II) oxide, a lab compound in a dish: their percent of iron, the iron each tonne holds, their molar masses; real ore.')}
    <div class="ptrow blk" id="s13-row" data-label="the iron ores"><div class="stack">
      <p class="caprow" id="s13-p0">One tonne each of pure hematite and pure magnetite.</p>
      <p class="caprow" id="s13-p1" data-label="predict">Predict: which holds more iron per tonne?</p>
      <p class="caprow" id="s13-p2" data-label="percent of iron">Hematite is 69.94% iron. Magnetite is 72.36% iron.</p>
      <p class="caprow" id="s13-p3" data-label="iron per tonne">Per tonne of pure mineral: 699.4&nbsp;kg of iron against 723.6&nbsp;kg.</p>
      <p class="caprow" id="s13-p4" data-label="predict">Predict: FeO has the smallest formula of the three oxides. More&nbsp;iron, or&nbsp;less?</p>
      <p class="caprow" id="s13-p5" data-label="iron(II) oxide">Iron(II) oxide, FeO, is a lab compound, not an ore. Its formula gives 77.73%&nbsp;iron.</p>
      <p class="caprow" id="s13-p6" data-label="molar masses">FeO has the smallest molar mass, yet the largest share of iron.</p>
      <p class="caprow" id="s13-p7" data-label="real ore">Real ore has rock in it too. It holds less iron than the pure mineral.</p>
      <div class="card rule reg" id="s13-rule" data-label="rule"><p class="tag">Rule</p><p>In pure compounds, a larger share of iron means more iron per tonne. A larger formula does not.</p></div>
      <div class="checkrow" id="s13-check" data-label="check">
        <p class="q" id="s13-q"><span class="tag">Check:</span> Magnetite has 3&nbsp;Fe atoms, hematite&nbsp;2. Per tonne of pure mineral, does magnetite hold 1.5&nbsp;times the iron?</p>
        <ol class="opts" data-lay="row">{optli('s13',['No, only a little more.','Yes, 3&nbsp;atoms against&nbsp;2.','No, hematite holds more.'],'A',['Right. Each formula unit also has more oxygen, so the iron share rises only a little.','That counts atoms. Shares of mass decide: 72.36% against 69.94%.',"Hematite's share is smaller: 69.94% against 72.36%."])}</ol>
        <div class="af"><p class="ans" id="s13-ans" data-label="answer">A. 723.6&nbsp;kg against 699.4&nbsp;kg, about 3% more.</p><p class="fb" aria-live="polite"></p></div>
      </div>
    </div></div>''',
 'A tonne is 1,000 kg (a metric ton). Taconite in Minnesota and Michigan is rock rich in magnetite and hematite (reading). A mine reports the percent of iron in the ore as a whole; the pure oxide sets the highest value possible (reading). So which real ore is richer depends on how much mineral the rock holds, not only on the mineral. Say "holds", not "gives": a furnace recovers less iron than the mineral holds. FeO is a lab compound: its mineral, wüstite, is rare and never mined as ore, and real samples hold slightly less iron than the formula FeO (written Fe₁₋ₓO); the deck uses the ideal formula, as the reading\'s "Iron in three oxides" tool does. Misconceptions: "the mineral with the larger molar mass holds more iron" (FeO shows it most plainly) and "three Fe atoms against two means 1.5 times the iron" (the check: 723.6 ÷ 699.4 = 1.035). The rocks and the dish are illustrations; the ingots are drawn in proportion to the iron.',
 [dict(show=['s13-row','s13-p0'],stage='s13-sim:two',focus='s13-sim',note='One tonne each of pure hematite and pure magnetite: 1 tonne = 1,000 kg. The rocks are illustrations, not drawn to volume.'),
  dict(hide='s13-p0',show='s13-p1',stage='s13-sim:two',note='Prediction: which holds more iron per tonne? Hands up for hematite, magnetite, the same. Listen for "magnetite, more iron atoms" and "magnetite, it is bigger".'),
  dict(hide='s13-p1',show='s13-p2',stage='s13-sim:percent',note='The share decides: hematite is 69.94% iron, magnetite 72.36% iron. These are the pure minerals.'),
  dict(hide='s13-p2',show='s13-p3',stage='s13-sim:iron',note='Per tonne of pure mineral: hematite holds 699.4 kg of iron, magnetite 723.6 kg. Say "holds", not "gives": a furnace recovers less than the mineral holds. The ingots are drawn in proportion.'),
  dict(hide='s13-p3',show='s13-p4',stage='s13-sim:iron',note='Prediction: FeO has the smallest formula of the three oxides. More iron, or less? Misconception: "the mineral with the larger molar mass holds more iron".'),
  dict(hide='s13-p4',show='s13-p5',stage='s13-sim:three',note='Iron(II) oxide, FeO: a black powder made in a lab, not an ore. Its mineral, wüstite, is rare and never mined; real samples hold slightly less iron than FeO (Fe₁₋ₓO). From the formula: 77.73% iron, 777.3 kg per tonne.'),
  dict(hide='s13-p5',show='s13-p6',stage='s13-sim:molar',note='Molar masses: Fe₃O₄ 231.53, Fe₂O₃ 159.69, FeO 71.84 g/mol. The smallest molar mass has the largest share of iron.'),
  dict(hide='s13-p6',show='s13-p7',stage='s13-sim:ore',note='Real ore has rock in it too, so it holds less iron than the pure mineral. A mine reports the percent of iron in the whole ore: which real ore is richer depends on how much mineral the rock holds. No number.'),
  dict(hide='s13-p7',show='s13-rule',note='Students copy the rule card. It is about pure compounds. The driving question is answered from formulas: pure magnetite holds more iron per kilogram.'),
  dict(hide='s13-rule',show='s13-check',stage='s13-sim:two',cls={'s13-row':'chk'},note='Hands up for A, B or C. The picture is back at the start: atom counts and 1 tonne, no percents, no kilograms. Misconception: "three Fe atoms against two means 1.5 times the iron".'),
  dict(show='s13-ans',stage='s13-sim:iron',cls={'s13-row':'chk','s13-a':'right','s13-check':'done'},note=ans_note('A','723.6 kg against 699.4 kg is about 3% more (723.6 ÷ 699.4 = 1.035), not 1.5 times: each magnetite formula unit also has more oxygen, so the iron share rises only a little.',[('B','yes, 3 atoms against 2','that counts atoms; shares of mass decide: 72.36% against 69.94%.'),('C','hematite holds more','hematite\'s share is smaller: 69.94% against 72.36%.')]))]))
# ---------- 14 one picture
def colh(n, ic, name, label):
    return f'      <div class="colh slot"><div class="colin" data-b="s14-c{n}" data-label="{name}">{use(ic,label)}<p>{name}</p></div></div>'
rows = [('Do this',['mass in 1&nbsp;mol of compound ÷ molar mass × 100','sample mass × (percent ÷ 100)','weigh the shares, do not count atoms'],'s14-r1','do this'),
        ('Example',['water: 11.19% H',G('250. g of hematite: 174.9 g of Fe'),'water: 66.67% of atoms, 11.19% of mass'],'s14-r2','example'),
        ('Check',['the percents add to 100%','the part is less than the whole','percent composition means mass'],'s14-r3','check')]
rh = ''
for name, cells, b, lab in rows:
    rh += f'      <p class="rh">{name}</p>\n' + ''.join(f'      <p class="cell slot lbl"><span data-b="{b}"{" data-label=%s" % js(lab) if i==0 else ""}>{c}</span></p>\n' for i, c in enumerate(cells))
S.append(slide('s14','t-summary tfill','One picture: a compound\'s mass, shared out','Summary','Reading §5.4.1 and §5.4.2',f'''    <div class="g3">
      <span></span>
{colh(1,'ic-tray','From a formula','Icon: an atom tray')}
{colh(2,'ic-sample','In a sample','Icon: a sample of hematite and its bar')}
{colh(3,'ic-twin','Mass, not atoms','Icon: a bar by mass and a bar of atoms')}
{rh}    </div>
    <div class="acc s3b">
      <p class="line" id="s14-thread" data-label="the thread">Don't count the pieces. Ask for the share of the mass.</p>
      <div class="qrow" id="s14-w" data-label="write 90 s"><div><ol class="frames"><li>Pure magnetite holds more iron per tonne because <span class="gap"></span>.</li><li>To find an element's share of the mass, <span class="gap"></span>.</li></ol><p class="bank"><b>Word bank:</b> <span>share of the mass</span> <span>molar mass</span> <span>subscript</span> <span>× 100</span> <span>percent by mass</span></p></div><div class="timer"></div></div>
    </div>''',
 'One picture closes period 1. Students copy the three columns as one diagram. Period 1 ends here: collect three notebooks as a quick check before period 2.',
 [dict(note='The empty table. Ask: what three things did we do with a compound\'s mass today?'),
  dict(show='s14-c1',note='From a formula: the atom tray of slides 6 and 7.'),
  dict(show='s14-c2',note='In a sample: the hematite of slide 11.'),
  dict(show='s14-c3',note='Mass, not atoms: the two bars of slide 9.'),
  dict(show='s14-r1',note='Do this: mass in 1 mol of compound ÷ molar mass × 100; sample mass × (percent ÷ 100); weigh the shares, do not count atoms.'),
  dict(show='s14-r2',note='Examples: water 11.19% H; 250. g of hematite holds 174.9 g of Fe; water is 66.67% of the atoms but 11.19% of the mass as hydrogen.'),
  dict(show='s14-r3',note='Checks: the percents add to 100%; the part is less than the whole; percent composition means mass.'),
  dict(show='s14-thread',note='The thread line, said together: don\'t count the pieces, ask for the share of the mass.'),
  dict(hide='s14-thread',show='s14-w',timer=90,note='Ninety seconds of writing with the frames and the word bank. End of period 1; collect three notebooks.')]))
# ---------- 15 warm-up
S.append(slide('s15','t-turn two','Warm-up','Warm-up, period 2','Reading §5.4.1 and §5.4.2',G('''    <div class="qrow">
      <div class="card"><p>Answer in your notebook.</p></div>
      <div class="timer"></div>
    </div>
    <table class="tbl fill" id="s15-tbl">
      <thead><tr><th>Question</th><th>Answer</th></tr></thead>
      <tbody>
        <tr><td>Two of water's three atoms are hydrogen.<br>Is water 67% hydrogen by mass?</td><td class="slot"><span data-b="s15-a1" data-label="answer 1">No: 11.19%.<br>A hydrogen atom is very light.</span></td></tr>
        <tr><td>How much iron is in 100 g<br>of hematite (69.94% iron)?</td><td class="slot"><span data-b="s15-a2" data-label="answer 2">69.94 g<br>(100 g × 0.6994)</span></td></tr>
        <tr><td>A student's percents add up to 99.99%.<br>Is that a mistake?</td><td class="slot"><span data-b="s15-a3" data-label="answer 3">No: each percent<br>was rounded.</span></td></tr>
      </tbody>
    </table>'''),
 'Period 2 starts here. The three questions retrieve 5.4.1 and 5.4.2 from period 1: mass not atoms (slide 9), the element in a sample (slide 11), rounding (slide 8).',
 [dict(note='Students read the questions while you take attendance.'),
  dict(timer=90,label='timer 90 s',note='Ninety seconds. Students answer in the notebook.'),
  dict(show='s15-a1',note='No: by mass, hydrogen is 11.19% of water; a hydrogen atom is very light. Misconception: "percent by mass is the percent of atoms".'),
  dict(show='s15-a2',note='69.94 g: 100 g × 0.6994. Every 100 g of hematite holds 69.94 g of iron.'),
  dict(show='s15-a3',note='No: each percent was rounded, so a total of 99.99% or 100.01% is fine.')]))
# ---------- 16 burning magnesium
S.append(slide('s16','t-concept cw','Burning magnesium','The crucible','Reading §5.4.3',f'''    {sim('s16-sim','crucible','A porcelain crucible with its lid on a balance; magnesium ribbon inside; heating over a burner; the product weighed; the subtractions and the percent.')}
    <div class="col acc">
{card('s16-c0','Empty',G('Weigh the empty crucible and lid: 26.105 g.'),'empty')}
{card('s16-c1','Ribbon',G('Add a coil of magnesium ribbon: 26.405 g.'),'ribbon')}
{card('s16-c2','Heat','Heat strongly. Lift the lid a little now and then. Air gets in; the white product stays.','heat')}
{card('s16-safe','Safety','Burning magnesium gives off ultraviolet (UV) light. Do not look straight at it. Hold it with tongs. Wear eye protection.','safety')}
{card('s16-pred','Predict',G('After burning, will it weigh more or less than 26.405 g?'),'predict')}
{card('s16-c3','Cool',G('Cool and weigh: 26.601 g. More: oxygen joined the magnesium.'),'cool')}
{card('s16-c4','Subtract',G('Magnesium: 0.300 g. Product: 0.496 g. Subtract the empty crucible.'),'subtract')}
{card('s16-c5','Percent','0.300 ÷ 0.496 × 100 = 60.5% magnesium. Pure MgO is 60.30%.','percent')}
{card('s16-rule','Rule','Percent of magnesium = mass of magnesium ÷ mass of product × 100.','rule','rule reg')}
{check('s16',G('Crucible and lid: 25.412 g. With magnesium: 25.655 g. After heating: 25.815 g. What is the product\'s mass?'),[G('0.403 g'),G('0.160 g'),G('0.243 g')],False,
  G('A. 25.815 − 25.412 = 0.403 g of magnesium oxide.'),'A',
  ['Final mass minus the empty crucible: 0.403 g.','0.160 g is the oxygen that joined: 25.815 − 25.655.','0.243 g is the magnesium: 25.655 − 25.412.'])}
    </div>''',
 'The reading\'s procedure: a coil of magnesium ribbon is weighed in a porcelain crucible with its lid, heated strongly until it has all burned, the lid lifted a little now and then so air reaches the metal while the white product stays inside; cooled; weighed again. Pure magnesium oxide, MgO, is 60.30% magnesium. '
 '<b>Honors (notes only, never assessed).</b> Water inside a crystal: copper(II) sulfate pentahydrate, CuSO₄·5H₂O (the raised dot joins the two parts of one formula), 249.68 g/mol; 5 × 18.015 = 90.08 g of water; 36.08% water; heating leaves white anhydrous CuSO₄, 159.60 g/mol. '
 'Heating a hydrate to constant mass: heat, cool, weigh, repeat until two weighings agree; percent water = mass lost ÷ mass of hydrate × 100. <b>The optional lab period:</b> students burn magnesium themselves with the safety card on screen.',
 [dict(show='s16-c0',stage='s16-sim:empty',focus='s16-sim',note='Weigh the empty crucible and lid: 26.105 g. The balance reads to 0.001 g.'),
  dict(show='s16-c1',stage='s16-sim:ribbon',note='Add a coil of magnesium ribbon and weigh again: 26.405 g.'),
  dict(hide=['s16-c0','s16-c1'],show=['s16-c2','s16-safe'],stage='s16-sim:heat',note='Heat strongly on a clay triangle; lift the lid a little now and then so air gets in and the white product stays. Read the safety card aloud: UV light, do not look straight at it, tongs, eye protection.'),
  dict(hide=['s16-c2','s16-safe'],show='s16-pred',stage='s16-sim:heat',note='Prediction: after burning, more or less than 26.405 g? Hands up. Misconception: "burning always loses mass".'),
  dict(hide='s16-pred',show='s16-c3',stage='s16-sim:cool',note='Cool and weigh: 26.601 g, more than before. Oxygen from the air joined the magnesium.'),
  dict(show='s16-c4',stage='s16-sim:masses',note='Magnesium: 26.405 − 26.105 = 0.300 g. Product: 26.601 − 26.105 = 0.496 g. Both subtract the empty crucible.'),
  dict(hide='s16-c3',show='s16-c5',stage='s16-sim:percent',note='0.300 ÷ 0.496 × 100 = 60.5% magnesium, close to 60.30% for pure MgO (the reading\'s Watch).'),
  dict(hide='s16-c4',show='s16-rule',note='Students copy the rule card (reading §5.4.3).'),
  dict(hide=['s16-c5','s16-rule'],show='s16-check',stage='s16-sim:run/readings',note='Hands up for A, B or C. The animation shows the three readings of another run, nothing subtracted.'),
  dict(show='s16-ans',stage='s16-sim:run/product',cls={'s16-a':'right','s16-check':'done'},note=ans_note('A','final mass minus the empty crucible: 25.815 − 25.412 = 0.403 g of magnesium oxide.',[('B','0.160 g','that is the oxygen that joined: 25.815 − 25.655.'),('C','0.243 g','that is the magnesium: 25.655 − 25.412.')]))]))
# ---------- 17 is the result right
S.append(slide('s17','t-concept cw','Is the result right?','The crucible','Reading §5.4.3',f'''    {sim('s17-sim','crucible','A percent ruler from 55% to 65% with the line for pure MgO at 60.30% and the results of careful runs; the result of another group.')}
    <div class="col acc">
{card('s17-c0','Compare','Pure MgO is 60.30% magnesium. A careful result is close to that.','compare')}
{card('s17-pred','Predict',G('Another group: 0.180 g of magnesium, 0.302 g of product. Above or below 60.30%?'),'predict')}
{card('s17-c1','A little low','0.180 ÷ 0.302 × 100 = 59.6%. A little low: the product is too heavy.','a little low')}
{card('s17-c2','The whole','A part can never be more than 100% of the whole.','the whole')}
{card('s17-rule','Rule','Compare the result with 60.30%, the value for pure MgO.','rule','rule reg')}
{check('s17',G('0.243 g of magnesium gave 0.403 g of product. What percent is magnesium?'),['60.3%','166%','39.7%'],False,
  'A. 0.243 ÷ 0.403 × 100 = 60.3%. Close to pure MgO.','A',
  ['Magnesium ÷ product × 100 = 60.3%.','That divides the product by the magnesium. A part cannot pass 100%.','39.7% is the oxygen: 0.160 ÷ 0.403 × 100.'])}
    </div>''',
 'The reading\'s Finish it: 0.180 g of magnesium, 0.302 g of product, 59.6%: a little low, the product has more mass than pure MgO would. Real runs scatter around 60.30% for the reasons of slides 18 and 19.',
 [dict(show='s17-c0',stage='s17-sim:compare',focus='s17-sim',note='The ruler: pure MgO at 60.30% (a reference line); the two careful runs, 60.5% and 60.3%, sit close to it.'),
  dict(show='s17-pred',stage='s17-sim:compare',note='Prediction: another group, 0.180 g of magnesium and 0.302 g of product. Above or below 60.30%? Hands up.'),
  dict(hide=['s17-c0','s17-pred'],show='s17-c1',stage='s17-sim:low',note='0.180 ÷ 0.302 × 100 = 59.6%: a little low. The product is too heavy (more mass than pure MgO would have).'),
  dict(show='s17-c2',note='The reading\'s hint: a part can never be more than 100% of the whole, so magnesium ÷ product, never the reverse.'),
  dict(hide='s17-c1',show='s17-rule',note='Students copy the rule card: compare the result with 60.30%, the value for pure MgO.'),
  dict(hide=['s17-c2','s17-rule'],show='s17-check',stage='s17-sim:run/product',note='Hands up for A, B or C. The animation shows the run of slide 16: 0.243 g of magnesium, 0.403 g of product; the percent is not drawn.'),
  dict(show='s17-ans',stage='s17-sim:run/percent',cls={'s17-a':'right','s17-check':'done'},note=ans_note('A','0.243 ÷ 0.403 × 100 = 60.3%, close to pure MgO.',[('B','166%','that divides the product by the magnesium; a part cannot pass 100%.'),('C','39.7%','that is the oxygen: 0.160 ÷ 0.403 × 100.')]))]))
# ---------- 18 too light or too heavy
S.append(slide('s18','t-concept cw','Too light or too heavy?','Errors','Reading §5.4.3',f'''    {sim('s18-sim','crucibleErrors','The fraction magnesium divided by product times 100: the magnesium is locked; the product is a bar whose length changes with each error.')}
    <div class="col acc">
{card('s18-c0','Weighed first',"The magnesium was weighed first. Only the product's mass can change.",'weighed first')}
{card('s18-p1','Predict','Smoke escapes from the crucible. Too high, or too low?','predict smoke')}
{card('s18-c1','Smoke','The white smoke is magnesium oxide. Lost product is too light: 62.6%, too high.','smoke')}
{card('s18-p2','Predict','The cooled product soaks up water from the air. High, or low?','predict water')}
{card('s18-c2','Water','Extra water: the product is too heavy. 59.0% is too low.','water')}
{card('s18-rule','Rule','Too light a product gives too high a percent. Too heavy gives too low.','rule','rule reg')}
{check('s18','Heated too briefly: is the percent high or low?',['Too high: the product is too light.','Too low: magnesium is unburned.','No change: magnesium was weighed first.'],True,
  'A. A lighter product gives a larger percent.','A',
  ['Less mass in the denominator gives a larger percent.','All the magnesium is still there. The product is too light.','The magnesium mass is fine. The product mass is too small.'])}
    </div>''',
 'The runs are simulated (the reading\'s model, data notes): 0.243 g of magnesium; careful 0.403 g (60.3%), smoke escapes 0.388 g (62.6%), heated too briefly 0.371 g (65.5%), some nitride 0.393 g (61.8%), water absorbed 0.412 g (59.0%). Every error changes the product\'s mass; the magnesium mass, weighed at the start, stays correct.',
 [dict(show='s18-c0',stage='s18-sim:rule',focus='s18-sim',note='The fraction: magnesium ÷ product × 100. The magnesium, 0.243 g, was weighed first: it is locked. Only the product bar can change. Careful run: 0.403 g, 60.3%.'),
  dict(show='s18-p1',stage='s18-sim:rule',note='Prediction: smoke escapes. Too high or too low? Hands up. Misconception: "any laboratory error makes the result too low".'),
  dict(hide=['s18-c0','s18-p1'],show='s18-c1',stage='s18-sim:smoke',note='The white smoke is magnesium oxide, the product itself. Lost product: the bar is shorter, 0.388 g, and 0.243 ÷ 0.388 gives 62.6%, too high.'),
  dict(show='s18-p2',stage='s18-sim:smoke',note='Prediction: the cooled product soaks up water from the air. High or low? Hands up.'),
  dict(hide=['s18-c1','s18-p2'],show='s18-c2',stage='s18-sim:water',note='Extra water makes the product too heavy: 0.412 g, 59.0%, too low.'),
  dict(show='s18-rule',note='Students copy the rule card: a product that is too light gives a percent that is too high; too heavy, too low.'),
  dict(hide=['s18-c2','s18-rule'],show='s18-check',stage='s18-sim:rule',note='Hands up for A, B or C. The animation returns to the careful run.'),
  dict(show='s18-ans',stage='s18-sim:brief',cls={'s18-a':'right','s18-check':'done'},note=ans_note('A','the product gained less oxygen, so it is too light; a smaller product mass gives a larger percent (simulated: 0.371 g, 65.5%).',[('B','too low','all the magnesium is still there, weighed at the start; the product is too light.'),('C','no change','the magnesium mass is fine; the product mass is too small.')]))]))
# ---------- 19 two hidden errors
S.append(slide('s19','t-concept cw','Two hidden errors','Errors','Reading §5.4.3',f'''    {sim('s19-sim','crucibleErrors','The fraction again: heated too briefly; some magnesium nitride; then a table of the four errors.')}
    <div class="col acc">
{card('s19-c0','Too briefly','Heated too briefly: the product is too light. 65.5% is too high.','too briefly')}
{card('s19-pred','Predict','Some magnesium reacts with nitrogen in the air. High, or low?','predict')}
{card('s19-c1','Nitride',f'Magnesium nitride, {MG3N2}, is 72.24% Mg. The product is too light: 61.8%.','nitride')}
{card('s19-c2','Four errors','Three errors make it too high. Only extra mass makes it too low.','four errors')}
{card('s19-rule','Rule','Ask one question: is the product too light or too heavy?','rule','rule reg')}
{check('s19','A group got 59.6% magnesium, below 60.30%. Which error fits?',['The product absorbed water: too heavy.','Smoke escaped: too light.','Nitride formed: too light.'],True,
  'A. Only a product that is too heavy gives a low percent.','A',
  ['Too heavy a product gives too low a percent.','Lost smoke makes the percent too high, not too low.','Nitride makes the product too light, so the percent comes out high.'])}
    </div>''',
 'Some magnesium burns with the nitrogen of the air: magnesium nitride, Mg₃N₂, is 72.24% Mg against 60.30% in MgO, so the same magnesium makes less product. A few drops of water and a second heating turn the nitride into the oxide (the reading\'s r10 feedback; notes only). The runs are simulated.',
 [dict(show='s19-c0',stage='s19-sim:brief',focus='s19-sim',note='Heated too briefly: some magnesium is left over, so the product gained too little oxygen. Too light: 0.371 g, 65.5%, too high.'),
  dict(show='s19-pred',stage='s19-sim:brief',note='Prediction: some magnesium reacts with nitrogen in the air. High or low? Hands up.'),
  dict(hide=['s19-c0','s19-pred'],show='s19-c1',stage='s19-sim:nitride',note='Magnesium nitride, Mg₃N₂, is 72.24% Mg: more magnesium per gram than MgO, so the product is too light. 0.393 g, 61.8%, too high. The fix (notes only): a few drops of water and a second heating turn the nitride into the oxide.'),
  dict(show='s19-c2',stage='s19-sim:table',note='The table: smoke, too briefly and nitride make the product too light and the percent too high; only absorbed water makes it too heavy and too low.'),
  dict(hide='s19-c1',show='s19-rule',note='Students copy the rule card: ask one question, is the product too light or too heavy?'),
  dict(hide=['s19-c2','s19-rule'],show='s19-check',stage='s19-sim:rule',note='Hands up for A, B or C. The fraction alone is on screen; the table is hidden, since it would print the answer.'),
  dict(show='s19-ans',stage='s19-sim:water',cls={'s19-a':'right','s19-check':'done'},note=ans_note('A','only a product that is too heavy gives a percent below 60.30%; absorbed water adds mass.',[('B','smoke escaped','lost smoke makes the percent too high, not too low.'),('C','nitride formed','nitride makes the product too light, so the percent comes out high.')]))]))
# ---------- 20 I do, we do, you do
S.append(slide('s20','t-example half','Percent composition: I do, we do, you do','Practice','Reading §5.4.1 to §5.4.3',f'''    <div class="leftcol"><div class="stack">
      {sim('s20-sim','pctBuilder','The atom tray of baking soda with its masses and percents; later ethanol.')}
      {sim('s20-em','elementMass','5.00 g of copper(II) oxide on a scale; later 200. g of potassium nitrate.',' blk')}
    </div><p class="simcap blk" id="s20-cap" data-zoom="caption">{CAP}</p></div>
    <div class="acc">
      <div class="card stepscard" id="s20-steps" data-label="steps"><p class="tag">Steps</p><ol class="steps">
        <li><span class="k">Formula</span><span>mass in 1 mol of compound ÷ molar mass × 100</span></li>
        <li><span class="k">Sample</span><span>sample mass × (percent ÷ 100)</span></li>
        <li><span class="k">Lab</span><span>element's mass ÷ product's mass × 100</span></li>
        <li><span class="k">Check</span><span>totals near 100%; the part is less than the whole</span></li></ol></div>
{card('s20-i',f'I do: baking soda, {NAHCO3}','Masses in 1 mol of compound, then the molar mass: 84.006 g.','I do')}
{card('s20-i2','I do: the shares','Na 27.37%, H 1.20%, C 14.30%, O 57.14%. Total 100.01%: rounding.','I do: the shares')}
{card('s20-w','We do: copper(II) oxide, CuO',G('5.00 g of CuO is 79.89% Cu. How much copper?'),'we do')}
{card('s20-w2','We do: the copper',G('5.00 g × 0.7989 = 3.99 g of copper. Less than 5.00 g.'),'we do: the copper')}
      <div class="qrow" id="s20-yq" data-label="you do"><div class="card"><p><b>You do:</b> solve each one. Show the units.</p></div><div class="timer"></div></div>
      <table class="tbl compact yd" id="s20-yd" data-label="you do table"><tbody>
        <tr><td><span class="yq">Ethanol, {C2H6O} (46.07&nbsp;g/mol): percent carbon?</span></td><td class="slot"><span data-b="s20-a1" data-label="answer 1">52.14% C</span></td></tr>
        <tr><td><span class="yq">{G(f'200. g of {KNO3} (13.85% N): grams of nitrogen?')}</span></td><td class="slot"><span data-b="s20-a2" data-label="answer 2">{G('27.7 g of nitrogen')}</span></td></tr>
        <tr><td><span class="yq">{G('0.250 g of Mg gives 0.420 g of product: percent oxygen?')}</span></td><td class="slot"><span data-b="s20-a3" data-label="answer 3">{G('0.170 g of O.')} 0.170 ÷ 0.420 × 100 = 40.5% O. <span class="why">Pure MgO: 39.70%.</span></span></td></tr>
      </tbody></table>
    </div>''',
 'The reading\'s worked examples: baking soda (the table), copper(II) oxide (Finish it, §5.4.2), ethanol (On your own, §5.4.1, 2 × 12.011 = 24.022 g of C in 46.069 g), potassium nitrate (s8: 200. g × 0.1385 = 27.7 g of N), magnesium oxide (On your own, §5.4.3: oxygen 0.420 − 0.250 = 0.170 g). Calculators out. Circulate during the timer; look for division by the number of atoms, a missed subscript, dividing the sample by the decimal, and (row 3) forgetting to subtract to get the oxygen.',
 [dict(show=['s20-steps','s20-cap'],stage=['s20-sim:NaHCO3/masses','s20-em:CuO/given'],focus='s20-steps',note='The steps of every percent composition problem: from a formula, in a sample, in the lab, and the check.'),
  dict(show='s20-i',stage='s20-sim:NaHCO3/masses',focus='s20-sim',note='I do: baking soda, NaHCO₃. Think aloud: one row per element, the subscript 3 on oxygen, the masses in 1 mol of compound, the molar mass 84.006 g. Read the caption: atom colors show the element.'),
  dict(show='s20-i2',stage='s20-sim:NaHCO3/all',note='Each mass ÷ 84.006 g × 100: Na 27.37%, H 1.20%, C 14.30%, O 57.14%. The total is 100.01%: rounding.'),
  dict(hide=['s20-sim','s20-i','s20-i2'],show=['s20-em','s20-w'],stage='s20-em:CuO/given',focus='s20-em',note='We do: 5.00 g of copper(II) oxide, CuO, 79.89% Cu. Students say the step before the press: change 79.89% to 0.7989, then multiply.'),
  dict(show='s20-w2',stage='s20-em:CuO/result',note='5.00 g × 0.7989 = 3.99 g of copper. Check: less than the 5.00 g sample.'),
  dict(hide=['s20-steps','s20-w','s20-w2'],show=['s20-yq','s20-yd'],note='You do: three problems in the notebook. Read the three rows aloud.'),
  dict(timer=180,label='timer 3 min',note='Three minutes of silent work. Circulate.'),
  dict(hide='s20-em',show=['s20-sim','s20-a1'],stage='s20-sim:C2H6O/answer',note='Ethanol: 2 × 12.011 = 24.022 g of C; 24.022 ÷ 46.069 × 100 = 52.14% C. Misconception: dividing by the number of atoms.'),
  dict(hide='s20-sim',show=['s20-em','s20-a2'],stage='s20-em:KNO3/answer',note='200. g × 0.1385 = 27.7 g of nitrogen, less than the sample. Misconception: dividing by the decimal (1444 g).'),
  dict(show='s20-a3',note='Oxygen: 0.420 − 0.250 = 0.170 g; 0.170 ÷ 0.420 × 100 = 40.5% O, against 39.70% for pure MgO. Misconception: forgetting to subtract.')]))
# ---------- 21 checkpoint routine
steps = [('Think · 30 s','alone, no talking'),('Talk · 60 s','tell your partner, then listen'),('Write · 90 s','use the sentence frames'),('Self-check','tick each success criterion'),('Compare','read the sample and fix one line')]
sr = '\n'.join(f'        <li id="s21-s{k+1}"><b class="lbl">{a}</b><span>{b}</span></li>' for k,(a,b) in enumerate(steps))
S.append(slide('s21','t-routine','Checkpoint routine','Checkpoint','Objectives 5.4.1 to 5.4.3',f'''    <div class="card prompt"><p>Each checkpoint uses the same five steps.</p></div>
    {rail('s21')}
    <ol class="steprows">
{sr}
    </ol>''',
 'Routine for slides 22 to 24: think 30 s, talk 60 s, write 90 s, self-check, compare.',
 [dict(note='Explain that the routine repeats for each question.')]+
 [dict(cls=dict([(f's21-r{j+1}','done') for j in range(k)]+[(f's21-s{j+1}','') for j in range(k)]+[(f's21-r{k+1}','now'),(f's21-s{k+1}','now')]),label=['think','talk','write','self-check','compare'][k],note=n) for k,n in enumerate(['Think: silent, no pencils.','Talk: partner A first, then partner B.','Write: the sentence frames and word bank stay on screen.','Self-check: tick each criterion you met.','Compare: read the sample answer and fix one line.'])]))
# ---------- 22 to 24 checkpoints
def checkpoint(sid, title, ref, prompt, read, fr_lines, bank, crit, sample, notes, listen):
    p = sid
    fl = ''.join(f'<li>{x}</li>' for x in fr_lines); bk = ' '.join(f'<span>{b}</span>' for b in bank); cr = ''.join(f'<li>{c}</li>' for c in crit)
    body = f'''    <div class="card prompt reg"><p>{prompt}</p></div>
    {rail(p)}
    <div class="rt-main">
      <div class="acc">
        <div class="card phase" id="{p}-read" data-label="read"><p class="big">{read}</p></div>
        <div class="card phase" id="{p}-think" data-label="think 30 s"><p class="big">Think alone. Do not talk yet.</p></div>
        <div class="card phase" id="{p}-talk" data-label="talk 60 s"><p class="big">Tell your partner your answer. Then listen.</p></div>
        <div class="card phase" id="{p}-write" data-label="write 90 s"><p class="tag">Write</p><ol class="frames">{fl}</ol><p class="bank"><b>Word bank:</b> {bk}</p></div>
        <div class="card phase" id="{p}-check" data-label="self-check"><p class="tag">Self-check: did you write</p><ul class="crit">{cr}</ul></div>
        <div class="card phase reg" id="{p}-sample" data-label="sample answer"><p class="tag">Sample answer</p><p>{sample}</p></div>
      </div>
      <div class="timer"></div>
    </div>'''
    fr = [dict(show=f'{p}-read',note=notes[0]),
          dict(hide=f'{p}-read',show=f'{p}-think',cls={f'{p}-r1':'now'},timer=30,note='Silent thinking. No pencils yet.'),
          dict(hide=f'{p}-think',show=f'{p}-talk',cls={f'{p}-r1':'done',f'{p}-r2':'now'},timer=60,note='Partner A speaks first, then B. Listen for: '+listen),
          dict(hide=f'{p}-talk',show=f'{p}-write',cls={f'{p}-r2':'done',f'{p}-r3':'now'},timer=90,note='Students write in notebooks with the frames; the word bank stays up.'),
          dict(show=f'{p}-check',cls={f'{p}-r3':'done',f'{p}-r4':'now'},note='Students tick each criterion they met and fix one line.'),
          dict(show=f'{p}-sample',cls={f'{p}-r4':'done',f'{p}-r5':'now'},note=notes[1])]
    return slide(sid,'t-routine',title,'Checkpoint',ref,body,'Routine: think 30 s, talk 60 s, write 90 s, self-check, compare. The question stays on screen on every frame.',fr)
GAP = '<span class="gap"></span>'
S.append(checkpoint('s22','Checkpoint 1','Objective 5.4.1',
  f'A student finds carbon dioxide, {CO2}, is 27.29% C and 36.35% O. What went wrong?',
  'Read the question. Add the two percents.',
  [f'The percents add up to {GAP}, not 100%.',f'The student counted {GAP} oxygen atom. {CO2} has {GAP}.'],
  ['63.64%','one','two','the subscript','2 × 15.999'],
  ['the total is far from 100%?','the subscript 2 was left out?','oxygen is 72.71%?'],
  f'The percents add up to 63.64%, not 100%. The student counted one oxygen atom. {CO2} has two, so oxygen is 72.71%.',
  ['Read the prompt aloud. Ask: what do the two percents add up to?','Compare with the sample. Reading §5.4.1: a total far from 100% means an error, most often an element divided by the wrong molar mass or a subscript left out. 15.999 ÷ 44.009 × 100 = 36.35%; with two oxygen atoms, 31.998 ÷ 44.009 × 100 = 72.71%.'],
  '"it is just rounding" (rounding moves the total by 0.01%, not by 36%).'))
S.append(checkpoint('s23','Checkpoint 2','Objective 5.4.2',
  'A student says water is 67% hydrogen. Two of its three atoms are hydrogen. Explain the error.',
  'Read the question. Which kind of percent is 67%?',
  [f'67% is a percent of {GAP}, not of {GAP}.',f'Hydrogen is only {GAP} of the mass, because {GAP}.'],
  ['atoms','mass','11.19%','a hydrogen atom is very light','nearly 16 times'],
  ['a percent of atoms?','11.19% by mass?','why: a light atom?'],
  '67% is a percent of atoms, not of mass. Hydrogen is only 11.19% of the mass, because its atoms are light.',
  ['Read the prompt aloud. Ask: is 67% a share of the atoms or of the mass?','Compare with the sample. Reading §5.4.2: percent composition always means percent by mass; an oxygen atom has nearly 16 times the mass of a hydrogen atom.'],
  '"more H atoms means more mass".'))
S.append(checkpoint('s24','Checkpoint 3','Objective 5.4.3',
  'A student says every lab error makes the percent of magnesium too low. Use escaping smoke.',
  'Read the question. What happens to the product when smoke escapes?',
  [f'When smoke escapes, the product is too {GAP}.',f'The magnesium mass {GAP}, so magnesium ÷ product is too {GAP}.'],
  ['light','heavy','stays correct','high','low'],
  ['the product is too light?','the magnesium mass is unchanged?','the percent is too high?'],
  'When smoke escapes, the product is too light. The magnesium mass stays correct, so magnesium ÷ product is too high.',
  ['Read the prompt aloud. Ask: which mass can an error change?','Compare with the sample. Reading §5.4.3: every error changes the mass of the product, while the mass of magnesium, weighed at the start, stays correct; a product that is too light gives a percent that is too high.'],
  '"something was lost, so the result is lower".'))
# ---------- 25 predictions and exit ticket
def pa(p, n, q, letter, right, reason, lab, extra=''):
    return f'''      <div class="card check done" id="{p}" data-label="{lab}" data-mode="none"><p class="tag">Question {n}</p><p class="q">{q}</p><ol class="opts" data-lay="row"><li class="opt right"><b>{letter}</b><span>{right}</span></li></ol>{extra}<p class="reason">{reason}</p></div>'''
S.append(slide('s25','t-routine t-exit','Predictions and exit ticket','Exit ticket','Objectives 5.4.1 to 5.4.3',f'''    <div class="stack">
      <div class="phaseA" id="s25-A" data-label="answers">
        <div class="stack">
{pa('s25-p1',1,Q1,'B','much less than two thirds','A hydrogen atom is very light: 11.19% of the mass.','answer 1','<div class="pchips">'+chips('Percent by mass',[('H 11.19%','g'),('O 88.81%','g')])+'</div>')}
{pa('s25-p2',2,Q2,'A',G('multiply 250. g by 0.6994'),G('250. g × 0.6994 = 174.9 g of iron. Dividing gives more than the sample.'),'answer 2')}
{pa('s25-p3',3,Q3,'A','too high','Lost smoke makes the product too light, so the percent comes out high.','answer 3')}
        </div>
        <p class="handsup">Hands up if you predicted this.</p>
      </div>
      <div class="phaseB" id="s25-B" data-label="exit ticket">
        <div class="card prompt reg dq"><p>{DQ1} {DQ2}</p></div>
        <ol class="rail"><li id="s25-r1">Claim</li><li id="s25-r2">Evidence</li><li id="s25-r3">Reasoning</li><li id="s25-r4">Self-check</li><li id="s25-r5">Sample</li></ol>
        <div class="rt-main">
          <div class="acc">
            <div class="card phase" id="s25-fr" data-label="claim"><p class="tag">Write</p><ol class="frames">
              <li id="s25-f1">Claim: Of the two iron minerals, {GAP} holds more iron per kilogram.</li>
              <li id="s25-f2" data-label="evidence">Evidence: Magnetite is {GAP} iron and hematite {GAP}. So 1&nbsp;kg holds {GAP} and {GAP} of iron.</li>
              <li id="s25-f3" data-label="reasoning">Reasoning: To find an element's share of a compound's mass from its formula, {GAP}. A percent of atoms is different because {GAP}.</li>
            </ol>
            <p class="bank" id="s25-bank"><b>Word bank:</b> <span>72.36%</span> <span>69.94%</span> <span>723.6&nbsp;g</span> <span>699.4&nbsp;g</span> <span>molar mass</span> <span>subscript</span> <span>× 100</span> <span>percent by mass</span></p></div>
            <div class="card" id="s25-check" data-label="self-check"><p class="tag">Self-check: did you write</p><ul class="crit"><li>a claim that names magnetite?</li><li>both percents and the iron in 1&nbsp;kg?</li><li>the method, and mass not atoms?</li></ul></div>
            <div class="card reg" id="s25-sample" data-label="sample answer"><p class="tag">Sample answer</p><p>{G("Pure magnetite holds more iron per kilogram. It is 72.36% iron, hematite 69.94%: 723.6 g against 699.4 g. Divide each element's mass in 1 mol of compound by molar mass. A count of atoms is not a share of mass.")}</p></div>
          </div>
          <div class="timer"></div>
        </div>
      </div>
    </div>''',
 'Predictions from slide 4 come back first; students check their letters. Then the CER exit ticket on the driving question, which stays on screen while the sample shows. 723.6 g and 699.4 g of iron per kilogram are the tonne values of slide 13 divided by 1,000. Collect the exit tickets.',
 [dict(show=['s25-A','s25-p1'],note='Answer 1: much less than two thirds, 11.19% by mass. Hands up if you predicted it. Compare with the counts from slide 4.'),
  dict(hide='s25-p1',show='s25-p2',note='Answer 2: multiply 250. g by 0.6994 = 174.9 g of iron. Dividing gives 357.4 g, more than the sample. Ask a student who changed their mind to say why.'),
  dict(hide='s25-p2',show='s25-p3',note='Answer 3: too high. Lost smoke makes the product too light. "Too low" was the common idea.'),
  dict(hide='s25-A',show=['s25-B','s25-fr','s25-f1'],cls={'s25-r1':'now'},note='Exit ticket. Claim first: which pure mineral holds more iron per kilogram?'),
  dict(show='s25-f2',cls={'s25-r1':'done','s25-r2':'now'},note='Evidence: both percents and the iron in 1 kg (723.6 g and 699.4 g).'),
  dict(show='s25-f3',cls={'s25-r2':'done','s25-r3':'now'},timer=180,label='write 3 min',note='Reasoning: the method from the formula, and why a percent of atoms is different. Three minutes of writing.'),
  dict(show='s25-check',cls={'s25-r3':'done','s25-r4':'now'},note='Self-check with the three criteria.'),
  dict(show='s25-sample',cls={'s25-r4':'done','s25-r5':'now'},note='Compare with the sample. Collect the tickets.')]))
# ---------- 26 rate your learning
T = [(a, b, c) for (a, b), c in zip(ICAN, ['slides 6 to 8','slides 9 to 13','slides 16 to 19'])]
rt = '\n'.join(f'        <li id="s26-t{k+1}"><span><b class="mono lbl">{a}</b> {b}</span><span class="rev">Review: {c}</span></li>' for k,(a,b,c) in enumerate(T))
S.append(slide('s26','t-routine','Rate your learning','Reflect','All objectives',f'''    <div class="scale lbl"><span>1 finger: not yet</span><span>2 fingers: almost</span><span>3 fingers: I can teach it</span></div>
    <p class="tag">I can</p>
    <ol class="rate">
{rt}
    </ol>''',
 'Fingers 1 to 3 for each target. Students below 3 revisit the slides named on the right, then the missions.',
 [dict(note='Explain the scale: 1 not yet, 2 almost, 3 I can teach it.')]+
 [dict(cls=dict([(f's26-t{j+1}','') for j in range(k)]+[(f's26-t{k+1}','now')]),label=f'target {k+1}',note=f'Fingers for target 5.4.{k+1}. Note who shows 1 and point to the review slides.') for k in range(3)]))
# ---------- 27 next
S.append(slide('s27','t-summary tnext','Next','Next','Missions 5.4','''    <div class="mrow">
      <div class="mission card"><svg viewBox="0 0 100 100" role="img" aria-label="Icon: an atom tray"><use href="#ic-tray"/></svg><b>Percent from a formula</b><span>4 cases</span></div>
      <div class="mission card"><svg viewBox="0 0 100 100" role="img" aria-label="Icon: a sample and its bar"><use href="#ic-sample"/></svg><b>Mass of an element</b><span>4 cases</span></div>
      <div class="mission card"><svg viewBox="0 0 100 100" role="img" aria-label="Icon: a bar by mass and a bar of atoms"><use href="#ic-twin"/></svg><b>Atoms or mass</b><span>4 cases</span></div>
      <div class="mission card"><svg viewBox="0 0 100 100" role="img" aria-label="Icon: a crucible"><use href="#ic-crucible"/></svg><b>The crucible experiment</b><span>4 runs</span></div>
    </div>
    <div class="card"><p class="big">Lesson 5.5 works backward: from percents to a formula.</p></div>''',
 'Missions for Lesson 5.4: Percent from a formula (4 cases), Mass of an element (4 cases), Atoms or mass (4 cases), The crucible experiment (4 runs). Lesson 5.5 runs the calculation backward, from percents to a formula.',
 [dict(note='Point to the four missions. Preview Lesson 5.5: from percents back to a formula.')]))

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
