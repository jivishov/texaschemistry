# Generates slides.html: the 26 slides of Lesson 3.1, Building the table from evidence (workshop/plan/3-1.md revision 2, section 5;
# brief 01 section B). Run by build.py 3 1. Helpers copied and adapted from parts/lessons/6-6/gen_slides.py (6.6's pattern; lessons
# never import each other).
# Each animation is placed only in the rooms the scratch bench proved for its stage (gen_scratch.py ROOMS): the hook (slot); the launch
# with its caption band (spoon); a wide concept slide's picture over its two-line caption band d1 (triad, deal, mendeleev, moseley,
# ptable, massGraph); slide 19's t-example w58 picture column (massGraph ark and coni). A card, a rule card, a prediction with no picture
# covers the picture area (pcover, the picture hidden), one card at a time, as 6.6 covered its pictures; a check stands alone (pchk).
# A prediction asked about a picture is the band's caption under the picture at rest; the moving stage it asks about plays on the next
# press (brief A1 "Motion").
import json, os, re, html as H
OUT = os.path.join(os.path.dirname(__file__), 'slides.html')
def js(v): return json.dumps(v, ensure_ascii=False)
# minutes per frame (RULES 9: about 0.25 per reveal, a check and a rule card about a minute each, timers at least their minutes); each
# slide sums to the plan's minutes (B8); budget.json holds the sums (period 1 45.75, period 2 46.25)
TIMES = {
 's01':[0.5], 's02':[0.25,0.75,0.5,0.5,0.5], 's03':[0.25,0.5,0.5,0.5,0.25,0.25,1.25], 's04':[0.5,0.75,0.75], 's05':[0.5,0.25,0.5,0.5,0.5,0.5,0.25],
 's06':[0.25,0.25,0.5,0.5,0.25,0.25,1.0,1.0,0.25], 's07':[0.25,0.5,0.5,0.5,0.25,1.0,0.25,1.0,0.25],
 's08':[0.25,0.5,0.5,0.5,0.5,1.0,0.25,1.0,0.25], 's09':[0.25,0.25,0.5,0.5,0.25,0.25,0.25,1.0,1.0,0.25],
 's10':[0.25,0.25,0.5,0.75,1.0,1.0,0.25], 's11':[0.5,0.25,0.25,0.5,0.5,0.25,0.25,1.0,1.0,0.25], 's12':[1.0,0.5,0.5,0.5,0.25,1.0,0.25],
 's13':[0.25,0.25,0.25,0.25,0.25,0.25,0.25,1.75],
 's14':[0.25,1.5,0.25,0.25,0.25], 's15':[0.25,0.25,0.5,0.5,0.5,0.5,1.0,1.0,0.25], 's16':[0.25,0.25,0.5,0.5,0.5,0.25,0.5,1.0,1.0,0.25],
 's17':[0.25,0.5,0.5,0.5,0.5,1.0,1.0,0.25], 's18':[0.25,0.5,0.5,0.75,1.0,1.0,0.25],
 's19':[0.25,0.5,0.25,0.5,0.25,0.25,4.0,0.5,0.25,0.25],
 's20':[0.5,0.1,0.1,0.1,0.1,0.1], 's21':[0.2,0.5,1,1.5,0.025,0.025], 's22':[0.2,0.5,1,1.5,0.025,0.025], 's23':[0.2,0.5,1,1.5,0.025,0.025],
 's24':[0.5,0.25,0.25,0.5,0.25,3,0.25,0.25,0.25], 's25':[0.25,0.25,0.25,0.25,0.25,0.25], 's26':[0.5]}
LASTCUE = {}
def frames(sid, fr):
    assert len(TIMES[sid]) == len(fr), (sid, len(TIMES[sid]), len(fr))
    for f, t in zip(fr, TIMES[sid]): f['t'] = t
    if sid in LASTCUE: fr[-1]['cue'] = LASTCUE[sid]
    # the runtime's cue names the next frame by its first shown block's data-label: containers (hosts, bands, covers) go after the block
    # the frame is about
    for f in fr:
        if isinstance(f.get('show'), list):
            f['show'] = sorted(f['show'], key=lambda i: bool(re.search(r'-(sim|mos|row[a-z]?|cv\d?|cq|tk)$', i)))
    rows = ['{' + ','.join(f"{k}:{js(f[k])}" for k in ['show','hide','stage','cls','timer','focus','label','cue','t','note'] if k in f) + '}' for f in fr]
    return f"<script>Deck.frames('{sid}',[\n    " + ',\n    '.join(rows) + "\n  ]);</script>"
# a quantity never breaks across lines on screen: a number and its unit joined with a non-breaking space (6.6's rule; 3.1's units: u,
# g/cm³, °C), "Z = 52" kept whole, and a step of arithmetic kept with its number
def nb_text(t):
    t = re.sub(r'(\d\.?) (u|g/cm³|°C|years)(?![\w/³])', r'\1&nbsp;\2', t)
    t = re.sub(r'(\S) ([÷×−]) (\d)', r'\1&nbsp;\2&nbsp;\3', t)
    t = re.sub(r'Z = (\d)', r'Z&nbsp;=&nbsp;\1', t)
    t = re.sub(r'(\$\d+\.\d\d) (and|to) ', r'\1 \2 ', t)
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
        out += f'<li class="opt" id="{p}-{l.lower()}"{g}><b>{l}</b><span>{t}</span></li>'
    return out
def check(p, q, opts, col, ans, right, fb, extra=''):
    # the plan marks every option list "one row" (col False) or "stacked" (col True); fb: one feedback line per option (the right one is
    # its reason, "Right." first)
    L = 'col' if col else 'row'
    return f'''      <div class="card check" id="{p}-check" data-label="check">
        <p class="tag">Check</p>
        <p class="q" id="{p}-q">{q}</p>{extra}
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
    return f'<div class="sim{extra}" id="{sid}" data-sim="{name}" aria-label="{H.escape(label, quote=True)}"></div>'
def ans_note(right, reason, wrong):
    # the answer frame's note: the right option and its reason, then each wrong option with its feedback
    return f'{right} is right: {reason} ' + ' '.join(f'{l} ({o}): {f}' for l, o, f in wrong)
def band(bid, cls, caps=()):
    # the band under a wide slide's picture (css-66), as the bench built it (gen_scratch.py): the frame's caption, one at a time
    cs = ''.join(f'\n      <p class="caprow{(" " + c) if c else ""}" id="{i}" data-label={js(lab)}>{t}</p>' for i, t, lab, c in caps)
    return f'''    <div class="ptrow rows {cls}" id="{bid}" data-label="caption"><div class="stack">{cs}\n    </div></div>'''
def caps(p, rows, start=0):
    return [(f'{p}-p{k+start}', r[0], r[1], r[2] if len(r) > 2 else '') for k, r in enumerate(rows)]
def cover(i, inner, lab, cls='pcover'):
    return f'    <div class="{cls}" id="{i}" data-label="{lab}">{inner}</div>'
def bigcard(i, text, lab, cls='prompt', tag=None, extra=''):
    t = f'<p class="tag">{tag}</p>' if tag else ''
    return f'<div class="card {cls}" id="{i}" data-label="{lab}">{t}<p class="big">{text}</p>{extra}</div>'
def rulecard(i, lines, tag='Rule', cls=''):
    return f'<div class="card rule reg{(" " + cls) if cls else ""}" id="{i}" data-label="rule"><p class="tag">{tag}</p>' + ''.join(f'<p class="big">{t}</p>' for t in lines) + '</div>'
def lines(i, tag, ls, lab, cls=''):
    # a card of a few short sentences, one per line
    return f'<div class="card lines{(" " + cls) if cls else ""}" id="{i}" data-label="{lab}"><p class="tag">{tag}</p>' + ''.join(f'<p>{t}</p>' for t in ls) + '</div>'
GAP = '<span class="gap"></span>'
def chips(xs): return '<p class="chips">' + ''.join(f'<span class="chip"><span>{c}</span></span>' for c in xs) + '</p>'
def bank(xs): return '<p class="bank"><b>Word bank:</b> ' + ' '.join(f'<span>{b}</span>' for b in xs) + '</p>'
def mchip(m): return f'<span class="chip m"><span>{m}&nbsp;u</span></span>'
def zsym(sym, z): return f'<span class="chip zs"><span>{sym} <b class="z">{z}</b></span></span>'
def F(s): return re.sub(r'([A-Za-z\)])(\d+)', r'\1<sub>\2</sub>', s)
# the word and mission icons (lesson sprite, new). The Unit 3 color code (plan section 3): block and region tints as the table's cells
# (css-31 .f-cs, .f-cp, .f-cd, .f-cf, .f-cmetal, .f-cnon, .f-cmoid), atomic mass --warm, atomic number --e
SPRITE = '''<svg class="sprite" aria-hidden="true" style="position:absolute;width:0;height:0;overflow:hidden"><defs>
<symbol id="ic-next" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M48 30v40l32-20Z" class="f-acc"/></symbol>
<symbol id="ic-back" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M72 30v40L40 50Z" class="f-acc"/></symbol>
<symbol id="ic-blank" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><rect x="34" y="30" width="52" height="34" rx="4" class="f-ink"/><path d="M52 74h16" class="k-ink" stroke-width="5" stroke-linecap="round"/></symbol>
<symbol id="ic-start" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M30 34v-8h10M90 34v-8H80M30 66v8h10M90 66v8H80" fill="none" class="k-acc" stroke-width="5" stroke-linecap="round"/><path d="M52 38v24l20-12Z" class="f-acc"/></symbol>
<symbol id="ic-triad" viewBox="0 0 160 120"><path d="M14 92h132" class="k-ink" stroke-width="4" stroke-linecap="round"/><circle cx="30" cy="62" r="18" class="f-card2 k-ink" stroke-width="4"/><circle cx="80" cy="62" r="18" class="f-cp k-ink" stroke-width="4"/><circle cx="130" cy="62" r="18" class="f-card2 k-ink" stroke-width="4"/><path d="M80 14v26" class="k-warm" stroke-width="5" stroke-dasharray="6 5"/></symbol>
<symbol id="ic-octave" viewBox="0 0 160 120"><g class="k-ink" stroke-width="3"><rect x="6" y="30" width="16" height="60" rx="3" class="f-cs"/><rect x="24" y="30" width="16" height="60" rx="3" class="f-card2"/><rect x="42" y="30" width="16" height="60" rx="3" class="f-card2"/><rect x="60" y="30" width="16" height="60" rx="3" class="f-card2"/><rect x="78" y="30" width="16" height="60" rx="3" class="f-card2"/><rect x="96" y="30" width="16" height="60" rx="3" class="f-card2"/><rect x="114" y="30" width="16" height="60" rx="3" class="f-card2"/><rect x="132" y="30" width="16" height="60" rx="3" class="f-cs"/></g><path d="M14 22q66-24 126 0" fill="none" class="k-ink" stroke-width="3"/></symbol>
<symbol id="ic-z" viewBox="0 0 160 120"><circle cx="80" cy="60" r="44" class="f-card2 k-ink" stroke-width="4"/><circle cx="64" cy="52" r="13" class="f-e"/><circle cx="92" cy="50" r="13" class="f-e"/><circle cx="78" cy="74" r="13" class="f-e"/><text x="138" y="40" text-anchor="middle" font-size="34" font-weight="700" class="f-e">Z</text></symbol>
<symbol id="ic-law" viewBox="0 0 160 120"><path d="M10 80q15-50 35 0t35 0 35 0 35 0" fill="none" class="k-ink" stroke-width="5" stroke-linecap="round"/><circle cx="28" cy="44" r="9" class="f-acc"/><circle cx="98" cy="44" r="9" class="f-acc"/><path d="M10 104h140" class="k-e" stroke-width="4" stroke-dasharray="2 10" stroke-linecap="round"/></symbol>
<symbol id="ic-inv" viewBox="0 0 160 120"><rect x="24" y="26" width="44" height="78" rx="6" class="f-warms k-ink" stroke-width="3"/><rect x="92" y="40" width="44" height="64" rx="6" class="f-warms k-ink" stroke-width="3"/><path d="M46 14l68 14" class="k-ink" stroke-width="4" stroke-dasharray="7 6"/><path d="M108 22l8 6-10 4" fill="none" class="k-ink" stroke-width="4"/></symbol>
<symbol id="ic-pg" viewBox="0 0 160 120"><g class="k-line" stroke-width="2" fill="none"><rect x="10" y="10" width="140" height="100" rx="6"/><path d="M38 10v100M66 10v100M94 10v100M122 10v100M10 35h140M10 60h140M10 85h140"/></g><rect x="10" y="60" width="140" height="25" rx="4" fill="none" class="k-acc" stroke-width="5"/><rect x="94" y="10" width="28" height="100" rx="4" fill="none" class="k-ink" stroke-width="4"/></symbol>
<symbol id="ic-block" viewBox="0 0 160 120"><g class="k-ink" stroke-width="3"><rect x="8" y="10" width="26" height="70" rx="4" class="f-cs"/><rect x="38" y="34" width="70" height="46" rx="4" class="f-cd"/><rect x="112" y="10" width="40" height="70" rx="4" class="f-cp"/><rect x="30" y="88" width="104" height="24" rx="4" class="f-cf"/></g></symbol>
<symbol id="ic-moid" viewBox="0 0 160 120"><rect x="8" y="8" width="144" height="104" rx="6" class="f-cmetal"/><path d="M70 8h82v104h-10V84h-22V60h-24V36H74Z" class="f-cnon"/><path d="M70 8v28h22v24h24v24h22v28" fill="none" class="k-ink" stroke-width="5" stroke-linejoin="round"/></symbol>
<symbol id="ic-hist" viewBox="0 0 160 120"><circle cx="66" cy="52" r="34" class="f-card2 k-ink" stroke-width="5"/><path d="M92 78l40 32" class="k-ink" stroke-width="10" stroke-linecap="round"/><text x="66" y="64" text-anchor="middle" font-size="32" font-weight="700" class="f-ink">?</text></symbol>
<symbol id="ic-massz" viewBox="0 0 160 120"><path d="M14 104V12M14 104h136" class="k-ink" stroke-width="4"/><path d="M24 94l24-16 24-14 20-16 18 8 24-22 16-14" fill="none" class="k-muted" stroke-width="4"/><circle cx="92" cy="48" r="7" class="f-warm"/><circle cx="110" cy="56" r="7" class="f-warm"/><circle cx="110" cy="56" r="16" fill="none" class="k-ink" stroke-width="3" stroke-dasharray="5 4"/></symbol>
<symbol id="ic-nav" viewBox="0 0 160 120"><g class="k-line" stroke-width="2" fill="none"><rect x="8" y="30" width="144" height="82" rx="6"/><path d="M44 30v82M80 30v82M116 30v82M8 57h144M8 84h144"/></g><rect x="80" y="57" width="36" height="27" class="f-cp k-ink" stroke-width="3"/><path d="M98 52c-10-12-16-18-16-27a16 16 0 0 1 32 0c0 9-6 15-16 27Z" class="f-acc"/></symbol>
</defs></svg>'''

S = []
DQ = 'How did evidence turn a list of elements into a table that predicts?'
DQLONG = ('"A metal described before anyone found it: in 1871 Mendeleev predicted eka-aluminum, and gallium, found in 1875, matched it '
          '(predicted density about 5.9 g/cm³, measured 5.9 g/cm³). How did evidence turn a list of elements into a table that predicts?"')
# the blueprint's five misconceptions of Lesson 3.1, in its words (B8), and hydrogen
MC = {1: '"Mendeleev\'s gaps meant his table was unfinished."', 2: '"Mendeleev was the first to list elements by mass."',
      3: '"Atomic mass increases every time atomic number does."', 4: '"The noble gases filled Mendeleev\'s gaps."',
      5: '"A triad\'s elements have the same mass."'}
MODEL = {'deal': 'The deal: "Masses are modern values, not 1869 measurements." (drawn on the picture).',
         'cross': 'The cross: "Neighbor values are modern. Mendeleev had less precise values in 1871." (drawn on the picture).',
         'moseley': 'The X-ray plot: "Computed from Moseley\'s law: a teaching model, not his 1913 to 1914 data." (drawn on the picture).',
         'graph': 'The graph: "Lines guide the eye between real data points." (drawn on the picture).',
         'ill': 'The drawing carries "Illustration." on every frame.'}
# ---------- 1 cover
S.append(slide('s01','t-cover','Building the table from evidence','Lesson 3.1','Reading §3.1',f'''    <div class="card dq reg"><p class="tag">Driving question</p><p>{DQ}</p></div>
    <div class="r800">
      <div class="key">{use('ic-next','Next button')}<b>Next</b><span>next step</span></div>
      <div class="key">{use('ic-back','Back button')}<b>Back</b><span>one step back</span></div>
      <div class="key">{use('ic-blank','Blank button')}<b>Blank</b><span>zoom part by part<br>twice fast: blank</span></div>
      <div class="key">{use('ic-start','Start button')}<b>Start</b><span>full screen</span></div>
    </div>''',
 '<b>Driving question.</b> The slides carry the short question (the blueprint\'s lesson title question). The blueprint\'s long form, with the phenomenon: ' + DQLONG + ' Slide 3 shows it; slides 6 to 12 answer it; the exit ticket (slide 24) argues it. '
 '<b>Order.</b> Unit 3\'s first lesson deck: 3.1 the table; 3.2 atomic radius and ionization energy; 3.3 electronegativity and reactivity; 3.4 families; then the Unit 3 case file. '
 '<b>Unit 2 comes first.</b> This deck uses atomic number, isotopes and average atomic mass from Lesson 2.3, and energy levels from Lesson 2.5. '
 '<b>Periods.</b> Two periods. Period 1 (slides 1 to 13): triads, octaves, Mendeleev\'s table and its predictions, the noble gases, the pairs that break mass order, Moseley and atomic number (objectives 3.1.1 to 3.1.3). '
 'Period 2 (slides 14 to 26): the modern table, its regions, the mass graph and its inversions; I do, we do, you do; checkpoints and the exit ticket (3.1.4 and 3.1.5, with 3.1.1 to 3.1.3 retrieved). '
 '<b>No experiment.</b> The deck runs no experiment. Drawings of real substances (the gallium spoon in tea, the chlorine, bromine and iodine jars) are labeled "Illustration." Reactive metals and halogens are shown by video only, in Lesson 3.3; no reaction is drawn. '
 '<b>The Unit 3 color code</b> is set by this deck (legend on slide 5) and every Unit 3 deck uses it unchanged: blocks s blue, p green, d amber, f violet; regions metal blue, metalloid olive, nonmetal orange, too little data gray and hatched; each fill is the color mixed with the card, with an edge and a word chip, never color alone. '
 'Atomic mass is amber, atomic number and protons violet (yellow-violet in the dark theme), neutrons gray, density ink. A predicted value sits in a dashed chip, a measured value in a solid chip. ✓ green, ✗ red; an inversion is a dashed ink ring with the words "steps down". '
 '<b>Models.</b> The deal and the cross use modern values (their captions say so); the X-ray plot is computed from Moseley\'s law, a teaching model, not his data; the graph\'s lines guide the eye between real data points. '
 '<b>Honors.</b> The reading\'s Honors box ("Moseley\'s law") is in slide 11\'s notes only: never on screen, never assessed. '
 '<b>Sources.</b> OpenStax Chemistry 2e 2.5; Royal Society of Chemistry, history of the periodic table; Newlands 1865 and 1866 and Mendeleev 1871 (Le Moyne College translations); Moseley 1914; Nobel Prize in Chemistry 1904, William Ramsay; CIAAW (masses); PubChem (densities). '
 '<b>Clicker.</b> Logitech R800: Next = PageDown, Back = PageUp (while zoomed: exit the zoom), Start/stop = F5 then Escape, Blank = period. Blank zooms one part of the slide per press, animation first; '
 'the press after the last part exits; two fast presses on an unzoomed slide blank the screen. Mouse: click an option to mark it right or wrong; click the slide number or the section label for the slide list. '
 'Laptop: N notes, O overview, T theme, Ctrl+P run-sheet.',
 [dict(note='Two periods. Read the driving question aloud; students copy it. Show the four clicker buttons once, so a zoom or a blank screen is on purpose.')]))
# ---------- 2 hook: the empty slot (the reading's opener as an everyday model; no chemistry)
HL = [('A vending machine. Each row holds one kind. Each column holds one size.', None),
      ('One slot is empty. What belongs there, and about what will it cost?', 'predict'),
      ('Its row: a drink, between $1.50 and $2.50. Its column: each row costs $0.25 more.', 'row and column'),
      ('A medium drink arrives: $2.00. The chart predicted it.', 'the delivery')]
S.append(slide('s02','t-hook','The empty slot','Hook','Reading §3.1 opener (an everyday model)',f'''    {sim('s02-sim','slot','A vending machine of three rows (chips, cookies, drinks) and three columns (small, medium, large) with a price chip under each snack; the medium drink slot is empty, a dashed outline with a question mark; then the drinks row and the medium column are banded with their rules; then a medium drink slides in at $2.00 with a check mark.')}
    <div class="stack card band" id="s02-band">
''' + '\n'.join(f'      <p class="line" id="s02-l{k}"{(" data-label=" + js(l)) if l else ""}>{t}</p>' for k, (t, l) in enumerate(HL)) + '''
      <div class="anl" id="s02-an" data-label="an everyday model"><p class="tag">An everyday model</p><p class="anlt">A good chart lets you predict what is missing.</p></div>
    </div>''',
 'No chemistry yet: an everyday model of a table that predicts. Every student can answer. The row and the column agree, which is why the guess is strong: two rules, one answer. '
 'Slide 3 shows a chemist who did this with elements. Collect predictions; do not judge.',
 [dict(show='s02-l0',stage='s02-sim:start',focus='s02-sim',note='A vending machine. Each row holds one kind of snack; each column holds one size. Read the prices aloud.'),
  dict(hide='s02-l0',show='s02-l1',note='Prediction: one slot is empty. What belongs there, and about what will it cost? Hands up with a guess. Count; do not judge.'),
  dict(hide='s02-l1',show='s02-l2',stage='s02-sim:rows',note='Its row: a drink, between $1.50 and $2.50. Its column: each row costs $0.25 more, so $1.75 + $0.25 = $2.00. The two rules agree.'),
  dict(hide='s02-l2',show='s02-l3',stage='s02-sim:found',note='A medium drink arrives: $2.00. The chart predicted it. The prediction\'s answer.'),
  dict(hide='s02-l3',show='s02-an',note='An everyday model: a good chart lets you predict what is missing. Slide 3 shows a chemist who did this with elements.')]))
# ---------- 3 launch: the spoon that melts
LL = [('A spoon made of the metal gallium. A cup of hot tea.', None),
      ('What will happen to the spoon in the tea?', 'predict'),
      ('Gallium melts at 29.8 °C. The spoon melts in the tea.', 'the tea'),
      ('In 1871 Mendeleev described this metal. Nobody had found it yet. It was found four years later, in 1875.', '1871'),
      ('He predicted about 5.9 g/cm³. The pure metal measured 5.9 g/cm³.', 'the density')]
S.append(slide('s03','t-launch','The spoon that melts','Launch','Reading §3.1 opener',f'''    {sim('s03-sim','spoon','An illustration: a silver-gray gallium spoon stands in a cup of hot brown tea with steam; then the spoon melts at 29.8 °C and leaves a silver puddle; then a timeline from eka-aluminum, predicted 1871, in a dashed chip, four years to gallium, found 1875, in a solid chip; then the predicted density, about 5.9 g/cm³, dashed, and the measured density, 5.9 g/cm³, solid.')}
    <div class="card band fband" id="s03-band"><div class="stack">
''' + '\n'.join(f'      <p class="line" id="s03-l{k}"{(" data-label=" + js(l)) if l else ""}>{t}</p>' for k, (t, l) in enumerate(LL)) + f'''
    </div></div>
    <div class="card dq reg" id="s03-dq" data-label="driving question"><p>{DQ}</p></div>
    <div class="qrow" id="s03-st" data-label="write 60 s"><ol class="frames"><li>I think a table can predict a missing element because {GAP}.</li></ol><div class="timer"></div></div>''',
 'The reading\'s opener: a spoon of gallium melts in hot tea (gallium melts at 29.8 °C). In 1871 Mendeleev described eka-aluminum, a metal nobody had found; Lecoq de Boisbaudran found gallium in 1875, in a zinc ore. '
 'His first measured density was 4.7 g/cm³; Mendeleev wrote that it should be close to 6, and the pure metal measured 5.9 g/cm³. Do not resolve the question here. '
 'The drawing is an illustration (its label is on the picture). Listen for "he guessed" (slide 9 shows how he used the neighbors) and "his table was unfinished" (the blueprint\'s misconception 1: ' + MC[1] + ').',
 [dict(show='s03-l0',stage='s03-sim:start',focus='s03-sim',note='A spoon made of the metal gallium and a cup of hot tea. The picture is an illustration.'),
  dict(hide='s03-l0',show='s03-l1',note='Prediction: what will happen to the spoon in the tea? Hands up for a few ideas. Count; do not judge.'),
  dict(hide='s03-l1',show='s03-l2',stage='s03-sim:melt',note='Gallium melts at 29.8 °C, below the temperature of hot tea. The spoon melts and leaves a silver puddle. The prediction\'s answer.'),
  dict(hide='s03-l2',show='s03-l3',stage='s03-sim:story',note='In 1871 Mendeleev described this metal as eka-aluminum. Nobody had found it yet. Lecoq de Boisbaudran found it four years later, in 1875, in a zinc ore.'),
  dict(hide='s03-l3',show='s03-l4',stage='s03-sim:match',note='He predicted about 5.9 g/cm³. The first measurement was 4.7 g/cm³; Mendeleev wrote that it should be close to 6. The pure metal measured 5.9 g/cm³.'),
  dict(hide=['s03-sim','s03-band'],show='s03-dq',note='Read the driving question. Students copy it at the top of the notebook page.'),
  dict(show='s03-st',timer=60,note='Sixty seconds with the starter. Collect two answers; do not correct. Listen for "he guessed" and "his table was unfinished" (misconception 1). Slides 6 to 12 answer the question; the exit ticket (slide 24) returns to it.')]))
# ---------- 4 predict now (the reading's anticipation guide ag1, ag3 and ag5 as A, B or C; plan call 11)
def pq(p, n, q, opts, lab, row=False):
    o = ''.join(f'<li class="opt"><b>{l}</b><span>{t}</span></li>' for l, t in zip('ABC', opts))
    return f'      <div class="card check" id="{p}" data-label="{lab}" data-mode="pick"><p class="tag">Question {n}</p><p class="q">{q}</p><ol class="opts{"" if row else " col1"}" data-lay="{"row" if row else "col"}">{o}</ol></div>'
Q1 = 'How were the first periodic tables ordered?'
Q2 = 'Does atomic mass rise every time atomic number rises by one?'
Q3 = 'Hydrogen is placed in group 1. Is it an alkali metal?'
QO1 = ['By atomic number','By the year each element was found','By atomic mass']
QO2 = ['No. It steps down in a few places.','Yes, every time.','No. Mass and atomic number are not related.']
QO3 = ['Yes. Every group 1 element is one.','No. It is a nonmetal gas.','No. It belongs in group 18.']
S.append(slide('s04','t-routine pn','Predict now','Predict','Reading §3.1 Before you read',f'''    <div class="card prompt"><p>A = 1 finger, B = 2, C = 3.</p></div>
    <div class="pnq">
      <div class="stack top">
{pq('s04-q1',1,Q1,QO1,'question 1')}
{pq('s04-q2',2,Q2,QO2,'question 2')}
{pq('s04-q3',3,Q3,QO3,'question 3')}
      </div>
    </div>''',
 'No answers on this slide. Students keep their letters; slide 24 returns all three answers. The questions are the reading\'s anticipation guide statements ag1, ag3 and ag5 as A, B or C. '
 'ag2 ("Mendeleev left empty spaces because he had not finished his table.") is left out: the launch shows its answer. ag4 (columns share properties) is left out too: slide 7 shows it (plan call 11).',
 [dict(show='s04-q1',note='Hands up: one finger A, two B, three C. Count and write the counts on the board. Do not react. A mouse click on an option only highlights it; there is no grading on this slide. Listen for "by atomic number" (the table\'s order today, not its first order).'),
  dict(hide='s04-q1',show='s04-q2',note='Count hands. Listen for "yes, every time" (misconception 3: ' + MC[3] + ').'),
  dict(hide='s04-q2',show='s04-q3',note='Count hands. Listen for "yes" (hydrogen as an alkali metal). Keep the counts for slide 24.')]))
# ---------- 5 targets and words
W = [('ic-triad','triad','tríada','three similar elements; the middle one is in between the other two'),
     ('ic-octave','law of octaves','ley de las octavas','Newlands\' pattern: listed by mass, properties repeat at regular steps'),
     ('ic-z','atomic number','número atómico','the number of protons in the nucleus, Z'),
     ('ic-law','periodic law','ley periódica','in order of atomic number, properties repeat at regular steps'),
     ('ic-inv','inversion','inversión','two neighbors where the higher atomic number has the smaller mass'),
     ('ic-pg','period, group','periodo, grupo','a period is a row; a group is a column, 1 to 18'),
     ('ic-block','block','bloque','the s, p, d or f region, named for the sublevel filling'),
     ('ic-moid','metalloid','metaloide','partly like a metal and partly like a nonmetal, along the staircase')]
WIC = {'ic-triad':'three circles on a line, the middle one between the outer two','ic-octave':'eight keys, the first and the eighth tinted the same',
       'ic-z':'a nucleus with three violet protons and the letter Z','ic-law':'a wave that repeats at regular steps','ic-inv':'two bars, the second shorter, with a dashed arrow',
       'ic-pg':'a grid with one row and one column outlined','ic-block':'four blocks tinted s blue, d amber, p green and f violet','ic-moid':'a staircase line between a metal tint and a nonmetal tint'}
wcs = [f'        <div class="wcard" id="s05-w{k+1}">{use(i,"Icon: "+WIC[i],vb="0 0 160 120")}<p class="t">{t} <span class="es">({es})</span></p><p class="m">{m}</p></div>' for k,(i,t,es,m) in enumerate(W)]
ICAN = [('3.1.1','describe triads and octaves, and explain their limits.'),('3.1.2','explain how Mendeleev\'s gaps and predictions tested his table.'),
        ('3.1.3','use the noble gases, four pairs and X-rays to explain the order.'),('3.1.4','describe periods, groups, blocks, metals, nonmetals and metalloids.'),
        ('3.1.5','use mass data to show the trend and its inversions.')]
LEG = [('Quantities', '<span class="chip m"><span>atomic mass (u)</span></span><span class="chip z"><span>atomic number (protons)</span></span><span class="chip pred"><span>predicted value</span></span>'),
       ('Regions', '<span class="chip cat c-metal"><span>metal</span></span><span class="chip cat c-nonmetal"><span>nonmetal</span></span><span class="chip cat c-metalloid"><span>metalloid</span></span><span class="chip cat c-unknown"><span>too little data</span></span>'),
       ('Blocks', '<span class="chip cat c-s"><span>s block</span></span><span class="chip cat c-p"><span>p block</span></span><span class="chip cat c-d"><span>d block</span></span><span class="chip cat c-f"><span>f block</span></span>')]
S.append(slide('s05','t-words','Targets and words','Targets','Reading §3.1 Vocabulary',f'''    <div class="stack">
      <div class="card" id="s05-ican" data-label="targets, period 1"><p class="tag">I can (period 1)</p><ul class="ican">
''' + '\n'.join(f'        <li><b>{a}</b><span>{b}</span></li>' for a, b in ICAN[:3]) + '</ul></div>\n' + '''      <div class="card" id="s05-ican2" data-label="targets, period 2"><p class="tag">I can (period 2)</p><ul class="ican">
''' + '\n'.join(f'        <li><b>{a}</b><span>{b}</span></li>' for a, b in ICAN[3:]) + '</ul></div>\n' + '\n'.join(f'''      <div class="words w2" id="s05-w{chr(97+k)}" data-label="words {2*k+1} and {2*k+2}">
{chr(10).join(wcs[2*k:2*k+2])}
      </div>''' for k in range(4)) + '\n      <div class="card u3leg" id="s05-leg" data-label="color code"><p class="tag">The Unit 3 color code</p>' + ''.join(f'<div class="legrow"><p class="lbl">{a}</p><p class="chips">{b}</p></div>' for a, b in LEG) + '''</div>
    </div>''',
 'The five targets of Lesson 3.1. Spanish cognates from the unit glossary (GLOSS). The meanings are the glossary\'s, cut to 14 words or fewer; the triad and octave meanings leave out the average and the "seven", which slides 6 and 7 ask students to predict (plan call 12). '
 'The Unit 3 color code, set by this deck: atomic mass amber, atomic number violet, a predicted value in a dashed chip (a measured value in a solid chip); the regions metal blue, nonmetal orange, metalloid olive, too little data gray; the blocks s blue, p green, d amber, f violet. Every color comes with its words.',
 [dict(show='s05-ican',note='Read the targets of period 1. Students copy 3.1.1 to 3.1.3. The five targets come in two cards, one per period (the 35-word budget). They rate themselves on slide 25.'),
  dict(hide='s05-ican',show='s05-ican2',note='Read the targets of period 2. Students copy 3.1.4 and 3.1.5.'),
  dict(hide='s05-ican2',show='s05-wa',note='Choral reading: English term, then the Spanish cognate. Triad (tríada): three similar elements; the middle one is in between the other two. Law of octaves (ley de las octavas): Newlands\' pattern; listed by mass, properties repeat at regular steps.'),
  dict(hide='s05-wa',show='s05-wb',note='Atomic number (número atómico): the number of protons in the nucleus, Z (Lesson 2.3). Periodic law (ley periódica): in order of atomic number, properties repeat at regular steps.'),
  dict(hide='s05-wb',show='s05-wc',note='Inversion (inversión): two neighbors where the higher atomic number has the smaller mass. Period and group (periodo, grupo): a period is a row; a group is a column, numbered 1 to 18.'),
  dict(hide='s05-wc',show='s05-wd',note='Block (bloque): the s, p, d or f region, named for the sublevel filling (Lesson 2.5). Metalloid (metaloide): partly like a metal and partly like a nonmetal, along the staircase.'),
  dict(hide='s05-wd',show='s05-leg',note='The Unit 3 color code for every Unit 3 deck. Quantities: atomic mass amber, atomic number violet, a predicted value in a dashed chip. Regions: metal blue, nonmetal orange, metalloid olive, too little data gray. Blocks: s blue, p green, d amber, f violet.')]))
# ---------- 6 triads (wide; the card covers the picture, the triad over d1, the card, the rule card, the check alone)
S.append(slide('s06','t-concept wide','Triads: families of three','Triads and octaves','Reading §3.1.1',f'''    {sim('s06-sim','triad','An illustration: a mass line from 0 to 140 u with ticks every 20 u; a jar of pale yellow-green chlorine gas at 35.45 u and a dish of dark gray-violet iodine crystals at 126.90 u; then the setup line 35.45 u + 126.90 u = 162.35 u, divided by 2 is 81.175 u, and a dashed marker at 81.175 u; then a jar of red-brown liquid bromine drops to 79.904 u, about 1.3 u from the average.')}
{band('s06-row','d1',caps('s06',[('Chlorine and iodine: two salt-forming nonmetals.','chlorine and iodine'),('Bromine is the middle of this triad. Predict its mass.','predict'),
  ('Average of the outer two: 35.45 u + 126.90 u = 162.35 u. Divide by 2: 81.175 u.','the outer two'),('Bromine is 79.904 u, about 1.3 u less. Close.','bromine')]))}
{cover('s06-cv',card('s06-c1','1817 to 1829','Döbereiner found sets of three similar elements.','Döbereiner')+card('s06-c2','More than mass','Bromine is in between in more than mass. Chlorine is a gas, bromine a liquid, iodine a solid.','gas, liquid, solid'),'card')}
{cover('s06-cv2',rulecard('s06-rule',['In a triad, the middle mass is near the average of the other two.','Triads were the first clue that mass and properties are linked.','But most elements fit no triad.']),'rule')}
{cover('s06-cq',check('s06','Lithium is 6.94 u and potassium is 39.098 u. The triad rule predicts sodium\'s mass is about:',['46 u','23 u','32 u'],False,'B. (6.94 u + 39.098 u) ÷ 2 = 23.0 u. Sodium is 22.990 u.','B',
  ['46 u is the sum. The triad rule uses the average: divide by 2.','Right. (6.94 u + 39.098 u) ÷ 2 = 23.0 u. Sodium is 22.990 u.','32 u is the difference. The triad rule uses the average.']),'check','pcover pchk')}''',
 'The reading\'s §3.1.1: from 1817 to 1829 Johann Döbereiner found sets of three similar elements, which he called triads (1829). In each, the middle element\'s properties, including its atomic mass, lie close to the average of the other two. '
 'The reading\'s Watch (lithium, sodium, potassium) is the check\'s subject, so the slide shows its Finish it instead, chlorine, bromine and iodine (plan call 8). ' + MODEL['ill'] + ' '
 'Lithium, sodium and potassium react with water, faster down the triad: say it; it is shown by video only, in Lesson 3.3. Calcium, strontium and barium are slide 19\'s you-do row 1. '
 'Misconception 5 (the blueprint): ' + MC[5] + ' (the bank\'s r1 wrong option "The three elements had the same atomic mass.").',
 [dict(show=['s06-cv','s06-c1'],note='History: from 1817 to 1829 Döbereiner, a German chemist, found sets of three similar elements. He called them triads.'),
  dict(hide='s06-cv',show=['s06-sim','s06-row','s06-p0'],stage='s06-sim:cl',focus='s06-sim',note='Chlorine and iodine: two salt-forming nonmetals, chlorine a pale yellow-green gas at 35.45 u, iodine dark gray-violet crystals at 126.90 u. The jars are an illustration. ' + MODEL['ill']),
  dict(hide='s06-p0',show='s06-p1',note='Prediction: bromine is the middle of this triad. Predict its mass. Students write a number. Listen for "the same mass" (misconception 5).'),
  dict(hide='s06-p1',show='s06-p2',stage='s06-sim:mid',note='The average of the outer two: 35.45 u + 126.90 u = 162.35 u; divide by 2: 81.175 u. The dashed marker drops onto the line.'),
  dict(hide='s06-p2',show='s06-p3',stage='s06-sim:br',note='Bromine is 79.904 u, about 1.3 u less than the average (1.271 u). Close. The prediction\'s answer: about 81 u.'),
  dict(hide=['s06-sim','s06-row','s06-c1'],show=['s06-cv','s06-c2'],note='Bromine is in between in more than mass: chlorine is a gas, bromine a liquid, iodine a solid at room temperature.'),
  dict(hide='s06-cv',show=['s06-cv2','s06-rule'],note='Students copy the rule card: in a triad, the middle mass is near the average of the other two. Triads were the first clue that mass and properties are linked. But most elements fit no triad.'),
  dict(hide='s06-cv2',show=['s06-cq','s06-check'],note='Hands up for A, B or C. The check stands alone, its masses in the question. Listen for "46 u" (the sum).'),
  dict(show='s06-ans',hide='s06-q',cls={'s06-b':'right','s06-check':'done'},note='The question steps back for the answer line (the 35-word budget). ' + ans_note('B','23 u. (6.94 u + 39.098 u) ÷ 2 = 23.0 u (23.019 u), and sodium is 22.990 u.',[('A','46 u','46 u is the sum; the triad rule uses the average, so divide by 2.'),('C','32 u','32 u is the difference; the triad rule uses the average.')]) + ' The bank\'s u31-s-tri. Lithium, sodium and potassium react with water, faster down the triad: shown by video only, in Lesson 3.3.')]))
# ---------- 7 octaves (wide; the card covers the picture, the deal over d1, the card, the rule card, the card, the check alone)
S.append(slide('s07','t-concept wide','Octaves: properties repeat','Triads and octaves','Reading §3.1.1',f'''    {sim('s07-sim','deal','Element cards dealt in order of atomic mass, Li to Ca, each with its symbol, its compound with hydrogen and a count chip of hydrogen atoms; in rows of six every column has a cross; then in rows of seven every column has a check mark and the chip H atoms: 1, 2, 3, 4, 3, 2, 1.')}
{band('s07-row','d1',caps('s07',[('Each card shows an element and its compound with hydrogen. Rows of six: columns do not match.','rows of six'),('Which row length makes every column match: 7, 8 or 9?','predict'),
  ('Rows of seven: every column matches. H atoms go 1, 2, 3, 4, 3, 2, 1.','rows of seven')]))}
{cover('s07-cv',card('s07-c1','1865','Newlands listed the known elements in order of atomic mass.','Newlands')+card('s07-c2','Octaves','Count the first as one: the similar element is the eighth. Like the eighth note of a scale.','the eighth')+card('s07-c3','1866 and 1887','London, 1866: one chemist joked about alphabetical order. In 1887 Newlands won a medal.','London'),'card')}
{cover('s07-cv2',rulecard('s07-rule',['Listed by mass, an element is often like the one seven places later.','Newlands called this the law of octaves.','After calcium it failed. He left no gaps for missing elements.']),'rule')}
{cover('s07-cq',check('s07','Why did Newlands\' octaves fail after calcium?',['He listed the elements in alphabetical order.','He ignored chemical properties.','He left no gaps, so unlike elements had to share a column.'],True,'C. With no gaps, the repeat fell out of step.','C',
  ['He listed them by atomic mass. The alphabetical remark was a joke in 1866.','His pattern was about properties. The problem was the rigid grid with no gaps.','Right. With no spaces for missing elements, the repeat fell out of step.']),'check','pcover pchk')}''',
 'The reading\'s §3.1.1: in 1865 John Newlands, an English chemist, listed the known elements in order of atomic mass and numbered them. An element was often similar to the one seven places after it; counting the first, the similar one was the eighth, like the eighth note of a scale: the law of octaves. '
 'At the Chemical Society in London in 1866 one chemist asked whether listing the elements alphabetically would have shown a pattern too. In 1887 the Royal Society gave Newlands its Davy Medal "for discovering the periodic law". '
 + MODEL['deal'] + ' The deal uses modern masses. Hydrogen is left out of the deal (slide 16 places it). '
 'Misconception 2 (the blueprint): ' + MC[2] + ' Newlands and others listed by mass before 1869. Predict now Q1 is answered on slides 7, 8 and 11 (by atomic mass).',
 [dict(show=['s07-cv','s07-c1'],note='History: in 1865 John Newlands, an English chemist, listed the known elements in order of atomic mass and numbered them.'),
  dict(hide='s07-cv',show=['s07-sim','s07-row','s07-p0'],stage='s07-sim:six',focus='s07-sim',note='Each card shows an element, its compound with hydrogen and a count chip of hydrogen atoms. Dealt in rows of six, the columns do not match: every column has a cross. ' + MODEL['deal']),
  dict(hide='s07-p0',show='s07-p1',note='Prediction: which row length makes every column match, 7, 8 or 9? Hands up for each. Count; do not judge.'),
  dict(hide='s07-p1',show='s07-p2',stage='s07-sim:seven',note='Rows of seven: every column matches. Read the hydrogen counts across a row: 1, 2, 3, 4, 3, 2, 1. Lithium, sodium and potassium share a column (Predict now\'s ag4, said here).'),
  dict(hide=['s07-sim','s07-row','s07-c1'],show=['s07-cv','s07-c2'],note='Count the first card as one: the similar element is the eighth, like the eighth note of a musical scale. Newlands called it the law of octaves.'),
  dict(hide='s07-cv',show=['s07-cv2','s07-rule'],note='Students copy the rule card: listed by mass, an element is often like the one seven places later. Newlands called this the law of octaves. After calcium it failed: he left no gaps for missing elements.'),
  dict(hide=['s07-cv2','s07-c2'],show=['s07-cv','s07-c3'],note='London, 1866: one chemist asked whether alphabetical order would have shown a pattern too, a joke. In 1887 the Royal Society gave Newlands the Davy Medal "for discovering the periodic law".'),
  dict(hide='s07-cv',show=['s07-cq','s07-check'],note='Hands up for A, B or C. The check stands alone. Listen for "alphabetical order" (the joke) and "he ignored properties".'),
  dict(show='s07-ans',hide='s07-q',cls={'s07-c':'right','s07-check':'done'},note='The question steps back for the answer line (the 35-word budget). ' + ans_note('C','he left no gaps, so unlike elements had to share a column. With no spaces for missing elements, the repeat fell out of step.',[('A','alphabetical order','he listed them by atomic mass; the alphabetical remark was a joke in 1866.'),('B','he ignored properties','his pattern was about properties; the problem was the rigid grid with no gaps.')]) + ' The bank\'s u31-r3. Misconception 2: Newlands and others listed by mass before 1869.')]))
# ---------- 8 Mendeleev's periodic table (wide; the 1871 table over d1, the rule card and the card cover it; the check alone)
S.append(slide('s08','t-concept wide',"Mendeleev's periodic table",'Mendeleev','Reading §3.1.2',f'''    {sim('s08-sim','mendeleev','Part of Mendeleev\'s 1871 table: groups I to VII with the oxide row R₂O to R₂O₇ and the hydride row, rows 2 to 7 with his 1871 masses; then the oxide formulas ringed by column; then tellurium 125 before iodine 127 ringed, with the chips Measured masses: Te heavier than I, and Iodine is like chlorine and bromine; then the three dashes at 44, 68 and 72 named eka-boron, eka-aluminum and eka-silicon.')}
{band('s08-row','d1',caps('s08',[('1869: Mendeleev sorted the 63 known elements. He used mass and their compounds.','1869'),('Elements with the same oxide formula share a column. Group VII forms R₂O₇.','the oxides'),
  ('Measured masses made tellurium heavier than iodine. But iodine acts like chlorine and bromine. So he put tellurium first.','tellurium and iodine'),
  ('Three places in his table hold a dash. What could a dash mean?','predict'),('Each dash is an element not found yet. He said they would be found.','the dashes')]))}
{cover('s08-cv2',rulecard('s08-rule',['Mendeleev listed the elements by atomic mass.','When mass and properties disagreed, he followed the properties.','He left gaps for elements not yet found.']),'rule')}
{cover('s08-cv',card('s08-c1','Lothar Meyer','Lothar Meyer made a similar table. Mendeleev used his to make testable predictions.','Lothar Meyer'),'card')}
{cover('s08-cq',check('s08','Why did Mendeleev place tellurium before iodine, though tellurium is heavier?',['Iodine\'s properties match chlorine and bromine, so it belongs in their column.','He listed the elements in alphabetical order.','Tellurium was discovered before iodine.'],True,'A. He followed the properties when they disagreed with mass order.','A',
  ['Right. He followed the properties when they disagreed with mass order.','He listed them by mass. He moved an element only when its properties required it.','Discovery dates played no part. Iodine\'s likeness to chlorine and bromine set its place.']),'check','pcover pchk')}''',
 'The reading\'s §3.1.2: in 1869 Dmitri Mendeleev, a chemistry professor in St. Petersburg, was writing a textbook and looking for a way to organize the 63 elements then known. He listed them by atomic mass, as Newlands had, but also compared their compounds with oxygen and hydrogen: similar formulas went in the same column. '
 'The figure is the reading\'s, part of his 1871 table; "R stands for any element of the group" (drawn on the figure). His 1871 table lists tellurium as 125, below iodine\'s 127, because he thought tellurium\'s mass was measured wrongly; later measurements showed tellurium is heavier (slide 11). '
 'The eka names: "eka" is Sanskrit for "one", one place beyond the known element. The figure shows Te before I from the first frame, so no frame asks students to predict that order (revision 2). The dash prediction surfaces misconception 1 (' + MC[1] + '); misconception 2 (' + MC[2] + ').',
 [dict(show=['s08-sim','s08-row','s08-p0'],stage='s08-sim:table',focus='s08-sim',note='1869: Mendeleev sorted the 63 known elements by mass and by their compounds. The figure is part of his 1871 table; his masses are amber. R stands for any element of the group.'),
  dict(hide='s08-p0',show='s08-p1',stage='s08-sim:oxides',note='Elements with the same oxide formula share a column: group I forms R₂O, group VII forms R₂O₇ (fluorine, chlorine, bromine, iodine).'),
  dict(hide='s08-p1',show='s08-p2',stage='s08-sim:tei',note='Measured masses made tellurium heavier than iodine. But iodine acts like chlorine and bromine, so he put tellurium first. His table lists Te as 125: he thought the measured mass was wrong.'),
  dict(hide='s08-p2',show='s08-p3',note='Prediction: three places in his table hold a dash. What could a dash mean? Students write one line. Listen for "he had not finished" (misconception 1: ' + MC[1] + ').'),
  dict(hide='s08-p3',show='s08-p4',stage='s08-sim:gaps',note='Each dash is an element not found yet: eka-boron (44), eka-aluminum (68) and eka-silicon (72). He said they would be found. The prediction\'s answer.'),
  dict(hide=['s08-sim','s08-row'],show=['s08-cv2','s08-rule'],note='Students copy the rule card: Mendeleev listed the elements by atomic mass. When mass and properties disagreed, he followed the properties. He left gaps for elements not yet found.'),
  dict(hide='s08-cv2',show=['s08-cv','s08-c1'],note='Lothar Meyer, a German chemist, made a similar table at about the same time. Mendeleev used his to make testable predictions (slide 9). Misconception 2: Mendeleev was not the first to list by mass.'),
  dict(hide='s08-cv',show=['s08-cq','s08-check'],note='Hands up for A, B or C. The check stands alone, its subject in the stem.'),
  dict(show='s08-ans',hide='s08-q',cls={'s08-a':'right','s08-check':'done'},note='The question steps back for the answer line (the 35-word budget). ' + ans_note('A','iodine\'s properties match chlorine and bromine, so it belongs in their column. He followed the properties when they disagreed with mass order.',[('B','alphabetical order','he listed them by mass and moved an element only when its properties required it.'),('C','discovery dates','discovery dates played no part; iodine\'s likeness to chlorine and bromine set its place.')]) + ' The bank\'s u31-s-gap.')]))
# ---------- 9 predictions put to the test (wide; the card covers the picture, the cross over d1, the card and the rule cover it; the check alone)
S.append(slide('s09','t-concept wide','Predictions put to the test','Mendeleev','Reading §3.1.2',f'''    {sim('s09-sim','mendeleev','The gap eka-silicon in a dashed cell with its neighbors: silicon above (28.085 u, 2.3296 g/cm³), tin below (118.71 u, 7.287 g/cm³), arsenic beside it (74.922 u, 5.776 g/cm³), gallium on the other side not yet found in 1871; then the average of the three neighbors, 73.9 u and 5.1 g/cm³, in dashed chips; then Mendeleev\'s 1871 prediction, 72, 5.5 g/cm³ and oxide EsO₂, dashed; then germanium, found 1886, 72.630 u, 5.323 g/cm³ and oxide GeO₂, in solid chips, and the gap cell becomes Ge.')}
{band('s09-row','d1',caps('s09',[('Eka-silicon\'s neighbors: silicon above, tin below, arsenic beside it.','the neighbors'),('Estimate eka-silicon\'s mass and density from its neighbors.','predict'),
  ('Average of the three neighbors: 73.9 u and 5.1 g/cm³.','the average'),('Mendeleev, 1871: 72, 5.5 g/cm³, oxide EsO₂.','1871'),('Germanium, found in 1886: 72.630 u, 5.323 g/cm³, oxide GeO₂.','1886')]))}
{cover('s09-cv',card('s09-c1','Neighbors','Mendeleev used each gap\'s neighbors: above, below and beside it.','neighbors')+card('s09-c2','1875 and 1879','Gallium matched eka-aluminum in 1875. Scandium matched eka-boron in 1879.','gallium and scandium'),'card')}
{cover('s09-cv2',rulecard('s09-rule',['Each discovery was a test the table could have failed.','Gallium, scandium and germanium matched the predictions.','After that, most chemists accepted the table.']),'rule')}
{cover('s09-cq',check('s09','Which discovery would have counted against Mendeleev\'s table?',['Gallium, found with a density of 5.9 g/cm³','A new element found in one of his gaps','An element in the eka-silicon gap, near 120 u, unlike silicon'],True,'C. A failed prediction counts against a model.','C',
  ['That matched his prediction of about 5.9 g/cm³. It supported the table.','Filling a predicted gap supports the table. A failed prediction would count against it.','Right. A failed prediction counts against a model. Germanium matched instead.']),'check','pcover pchk')}''',
 'The reading\'s §3.1.2: Mendeleev estimated each missing element\'s properties from its neighbors in the table, above and below in its group and on either side in its row. '
 'The slide uses eka-silicon, not eka-aluminum, because the launch told gallium\'s result (plan call 9). Gallium is the fourth neighbor, but it was not yet found in 1871, so the average uses three neighbors: (28.085 + 118.71 + 74.922) ÷ 3 = 73.9 u; (2.3296 + 7.287 + 5.776) ÷ 3 = 5.1 g/cm³. ' + MODEL['cross'] + ' '
 'Clemens Winkler found germanium in 1886; Lars Nilson found scandium in 1879 and Per Cleve showed it matched eka-boron; Lecoq de Boisbaudran found gallium in 1875. Say the bank\'s r4 ("Why did Mendeleev leave gaps in his table?" He predicted that undiscovered elements belonged there) and r5 ("Which observation gave the strongest support?" Gallium, scandium and germanium were found with properties close to his predictions). Misconception 1: ' + MC[1],
 [dict(show=['s09-cv','s09-c1'],note='Mendeleev used each gap\'s neighbors: the elements above and below it in its group and those beside it in its row.'),
  dict(hide='s09-cv',show=['s09-sim','s09-row','s09-p0'],stage='s09-sim:cross',focus='s09-sim',note='Eka-silicon\'s neighbors: silicon above, tin below, arsenic beside it. Gallium, on the other side, was not yet found in 1871. ' + MODEL['cross']),
  dict(hide='s09-p0',show='s09-p1',note='Prediction: estimate eka-silicon\'s mass and density from its neighbors. Students write two numbers with units. Listen for "he guessed".'),
  dict(hide='s09-p1',show='s09-p2',stage='s09-sim:avg',note='The average of the three neighbors: (28.085 u + 118.71 u + 74.922 u) ÷ 3 = 73.9 u, and (2.3296 + 7.287 + 5.776) g/cm³ ÷ 3 = 5.1 g/cm³. Dashed chips: estimates.'),
  dict(hide='s09-p2',show='s09-p3',stage='s09-sim:pred',note='Mendeleev, 1871: an atomic mass of 72, a density of 5.5 g/cm³ and the oxide EsO₂. Dashed chips: predictions.'),
  dict(hide='s09-p3',show='s09-p4',stage='s09-sim:found',note='Germanium, found by Clemens Winkler in 1886: 72.630 u, 5.323 g/cm³, oxide GeO₂. Solid chips: measured. The gap cell becomes Ge.'),
  dict(hide=['s09-sim','s09-row','s09-c1'],show=['s09-cv','s09-c2'],note='Gallium matched eka-aluminum in 1875 (Lecoq de Boisbaudran). Scandium matched eka-boron in 1879 (Lars Nilson found it; Per Cleve showed the match). Say the bank\'s r4: he left gaps because he predicted that undiscovered elements belonged there.'),
  dict(hide='s09-cv',show=['s09-cv2','s09-rule'],note='Students copy the rule card: each discovery was a test the table could have failed. Gallium, scandium and germanium matched the predictions. After that, most chemists accepted the table. Say the bank\'s r5: the strongest support was the three matches.'),
  dict(hide='s09-cv2',show=['s09-cq','s09-check'],note='Hands up for A, B or C. The check stands alone.'),
  dict(show='s09-ans',hide='s09-q',cls={'s09-c':'right','s09-check':'done'},note='The question steps back for the answer line (the 35-word budget). ' + ans_note('C','an element in the eka-silicon gap, near 120 u, unlike silicon. A failed prediction counts against a model; germanium matched instead.',[('A','gallium at 5.9 g/cm³','that matched his prediction of about 5.9 g/cm³, so it supported the table.'),('B','a new element in a gap','filling a predicted gap supports the table; a failed prediction would count against it.')]) + ' The bank\'s u31-s-pred. Misconception 1: the gaps were deliberate.')]))
# ---------- 10 the noble gases (wide; two cards cover the picture; the deal over d1; the rule card; the check alone)
S.append(slide('s10','t-concept wide','A new group: the noble gases','Noble gases','Reading §3.1.3',f'''    {sim('s10-sim','deal','The element cards in rows of seven, every column matched; then neon and argon join and the cards are dealt by mass in rows of eight, each with its mass chip: potassium lands with the noble gases and argon with lithium and sodium, both outlined in dashed red, and those two columns have a cross.')}
{band('s10-row','d1',caps('s10',[('Add neon and argon. Deal by mass in rows of eight. Which cards land wrong?','predict'),('By mass, potassium lands with the noble gases. Argon lands with lithium and sodium.','by mass')]))}
{cover('s10-cv',card('s10-c1','1894','Rayleigh and Ramsay found a new gas in air. It reacted with nothing.','1894')+card('s10-c2','Argon','They named it argon, Greek for "lazy". By 1900 helium, neon, krypton, xenon and radon were found.','argon'),'card')}
{cover('s10-cv2',rulecard('s10-rule',['The noble gases formed no compounds. They became a new column.','The table took in a whole family without being rebuilt.','But argon\'s mass put it after potassium.']),'rule')}
{cover('s10-cq',check('s10','Why could the noble gases not join any existing group?',['They are gases, and the table had no gases.','They formed no compounds, so they matched no existing group.','They were too rare to measure.'],True,'B. Groups share chemical properties. These gases matched no group.','B',
  ['Hydrogen, nitrogen, oxygen, fluorine and chlorine were already in the table.','Right. Groups share chemical properties. These gases showed none of the existing patterns.','Their masses were measured soon after. They formed no compounds.']),'check','pcover pchk')}''',
 'The reading\'s §3.1.3: in 1894 Lord Rayleigh and William Ramsay investigated a puzzle: nitrogen taken from air was slightly denser than nitrogen made from compounds. They traced it to an unknown gas in air that reacted with nothing: argon, from the Greek for "lazy". '
 'Helium had been seen in sunlight in 1868 and was found on Earth in 1895; Ramsay and Morris Travers found neon, krypton and xenon in 1898; radon by 1900. Ramsay won the Nobel Prize in Chemistry in 1904. Atomic numbers were not known in 1898. '
 'The deal is slide 7\'s, rows of seven, at rest under the prediction; neon and argon join on the next press. ' + MODEL['deal'] + ' '
 'Misconception 4 (the blueprint): ' + MC[4] + ' Those gaps were filled by metals; the noble gases needed a new column (checkpoint 2). Say the bank\'s r6: the noble gases were added as a new column between the halogens and the alkali metals.',
 [dict(show=['s10-cv','s10-c1'],stage='s10-sim:seven',note='1894: Lord Rayleigh and William Ramsay found a new gas in air. Nitrogen from air was a little denser than nitrogen from compounds; the difference was the new gas. It reacted with nothing they tried.'),
  dict(hide='s10-c1',show='s10-c2',note='They named it argon, Greek for "lazy". Helium was seen in sunlight in 1868 and found on Earth in 1895. Ramsay and Travers found neon, krypton and xenon in 1898; radon was found by 1900. Ramsay won the 1904 Nobel Prize in Chemistry.'),
  dict(hide='s10-cv',show=['s10-sim','s10-row','s10-p0'],focus='s10-sim',note='Slide 7\'s deal in rows of seven. Prediction: add neon and argon, deal by mass in rows of eight. Which cards land wrong? Students name the cards. ' + MODEL['deal']),
  dict(hide='s10-p0',show='s10-p1',stage='s10-sim:noble8',note='By mass, potassium (39.098 u) lands with the noble gases, under neon. Argon (39.95 u) lands with lithium and sodium. Two columns break. The prediction\'s answer.'),
  dict(hide=['s10-sim','s10-row'],show=['s10-cv2','s10-rule'],note='Students copy the rule card: the noble gases formed no compounds. They became a new column. The table took in a whole family without being rebuilt. But argon\'s mass put it after potassium. Say the bank\'s r6: a new column between the halogens and the alkali metals.'),
  dict(hide='s10-cv2',show=['s10-cq','s10-check'],note='Hands up for A, B or C. The check stands alone. Listen for "they filled the gaps" (misconception 4: ' + MC[4] + ').'),
  dict(show='s10-ans',hide='s10-q',cls={'s10-b':'right','s10-check':'done'},note='The question steps back for the answer line (the 35-word budget). ' + ans_note('B','they formed no compounds, so they matched no existing group. Groups share chemical properties; these gases showed none of the existing patterns.',[('A','gases','hydrogen, nitrogen, oxygen, fluorine and chlorine were already in the table.'),('C','too rare','their masses were measured soon after; they formed no compounds.')]) + ' The bank\'s u31-s-nob.')]))
# ---------- 11 mass order breaks down (wide; three cards cover the picture; Moseley's plot over d1; the rule card; the check alone)
PAIRS = [('Ar',18,'39.95','K',19,'39.098'),('Co',27,'58.933','Ni',28,'58.693'),('Te',52,'127.60','I',53,'126.90'),('Th',90,'232.04','Pa',91,'231.04')]
prow = ''.join(f'<div class="prow">{zsym(a,za)}{mchip(ma)}<span class="sep">then</span>{zsym(b,zb)}{mchip(mb)}</div>' for a, za, ma, b, zb, mb in PAIRS)
S.append(slide('s11','t-concept wide','Mass order breaks down','Atomic number','Reading §3.1.3',f'''    {sim('s11-sim','moseley','Moseley\'s X-ray plot, computed from his law: the square root of the X-ray frequency for manganese to zinc against atomic mass, the line doubling back between cobalt and nickel, ringed, with the chip steps backward; then the same points against atomic number, one straight line with equal steps; then aluminum to gold, still one straight line.')}
{band('s11-row','d1',caps('s11',[('1913: Moseley tested this with X-rays. Against mass, cobalt and nickel step backward.','1913'),('Plot the same points against place number. What shape will they make?','predict'),
  ('One straight line. Each step is the same.','place number'),('Aluminum to gold: still one straight line.','aluminum to gold')]))}
{cover('s11-cv',f'<div class="card pairs" id="s11-c1" data-label="four pairs"><p class="tag">Comes first, but heavier</p>{prow}</div>'+lines('s11-c2','Properties',['Potassium is a soft metal, like sodium. Argon is an unreactive gas, like neon.','Mass order puts each in the wrong column.'],'properties')+lines('s11-c3','1911',['Rutherford found the small, positive nucleus.','Van den Broek: an element\'s place number equals its nuclear charge.'],'the nucleus'),'card')}
{cover('s11-cv2',rulecard('s11-rule',['The X-rays follow the charge of the nucleus, not the mass.','Nuclear charge, not mass, sets each element\'s place.']),'rule')}
{cover('s11-cq',check('s11','Moseley\'s X-ray data showed that the order of the table is set by:',['the charge of the nucleus, the atomic number','the atomic mass','the number of neutrons'],True,'A. The square root of the X-ray frequency rises in equal steps with atomic number.','A',
  ['Right. The square root of the X-ray frequency rises in equal steps with atomic number.','Against mass, the data step backward at cobalt and nickel.','Neutrons add mass but no charge. The X-rays follow the charge of the nucleus.']),'check','pcover pchk')}''',
 'The reading\'s §3.1.3 in its order (revision 2): the pairs that put the heavier element first; their properties; Rutherford\'s nucleus (1911) and van den Broek\'s proposal that an element\'s place number equals its nuclear charge; Henry Moseley tests it with X-rays (1913 to 1914). '
 'The pairs card is the reading\'s table: argon 18 (39.95 u) before potassium 19 (39.098 u), cobalt 27 (58.933 u) before nickel 28 (58.693 u), tellurium 52 (127.60 u) before iodine 53 (126.90 u), thorium 90 (232.04 u) before protactinium 91 (231.04 u). Atomic number violet, mass amber. '
 + MODEL['moseley'] + ' "Something else had to set the order." '
 '<b>Honors (notes only, never on screen, never assessed), the reading\'s box "Moseley\'s law":</b> "For the strongest X-ray line of each element, Moseley found that √f = a(Z − 1), where f is the frequency, Z is the atomic number and a is the same for every element. The 1 appears because one inner electron partly screens the nucleus, so the electron that produces the X-ray feels a charge of about Z − 1. Lesson 3.2 uses this idea of screening, called shielding, to explain the size of atoms." '
 'The rule card says "nuclear charge", not yet "atomic number" (slide 12 names it). Say the bank\'s r7. Misconception 3 (the blueprint): ' + MC[3],
 [dict(show=['s11-cv','s11-c1'],note='The reading\'s table of four pairs: each comes first, but is heavier. Argon 18, 39.95 u, then potassium 19, 39.098 u; cobalt and nickel; tellurium and iodine; thorium and protactinium. Atomic number violet, mass amber.'),
  dict(hide='s11-c1',show='s11-c2',note='Potassium is a soft metal, like sodium. Argon is an unreactive gas, like neon. Mass order puts each in the wrong column. Something else had to set the order.'),
  dict(hide='s11-c2',show='s11-c3',note='1911: Ernest Rutherford found the small, positive nucleus. Antonius van den Broek, a Dutch amateur physicist, proposed that an element\'s place number equals the charge of its nucleus.'),
  dict(hide='s11-cv',show=['s11-sim','s11-row','s11-p0'],stage='s11-sim:cnmass',focus='s11-sim',note='1913: Henry Moseley tested this with X-rays. The y-axis is the square root of the X-ray frequency. Against mass, cobalt and nickel step backward. ' + MODEL['moseley']),
  dict(hide='s11-p0',show='s11-p1',note='Prediction: plot the same points against place number. What shape will they make? Students sketch it in the air or in the notebook.'),
  dict(hide='s11-p1',show='s11-p2',stage='s11-sim:cnz',note='One straight line: each step is the same. The prediction\'s answer.'),
  dict(hide='s11-p2',show='s11-p3',stage='s11-sim:allz',note='Aluminum to gold: still one straight line. Say the bank\'s r7: against atomic number the points fall on one straight line; against mass, pairs such as cobalt and nickel are out of order.'),
  dict(hide=['s11-sim','s11-row'],show=['s11-cv2','s11-rule'],note='Students copy the rule card: the X-rays follow the charge of the nucleus, not the mass. Nuclear charge, not mass, sets each element\'s place. Misconception 3 named: ' + MC[3]),
  dict(hide='s11-cv2',show=['s11-cq','s11-check'],note='Hands up for A, B or C. The check stands alone.'),
  dict(show='s11-ans',hide='s11-q',cls={'s11-a':'right','s11-check':'done'},note='The question steps back for the answer line (the 35-word budget). ' + ans_note('A','the charge of the nucleus, the atomic number. The square root of the X-ray frequency rises in equal steps with atomic number.',[('B','the atomic mass','against mass, the data step backward at cobalt and nickel.'),('C','the neutrons','neutrons add mass but no charge; the X-rays follow the charge of the nucleus.')]) + ' The bank\'s u31-s-mos.')]))
# ---------- 12 atomic number sets the order (wide; the rule first; the deal over d1; the card; Moseley's plot over d1; the check alone)
S.append(slide('s12','t-concept wide','Atomic number sets the order','Atomic number','Reading §3.1.3',f'''    {sim('s12-sim','deal','The element cards by atomic number in rows of eight, each with its mass chip: argon 18 comes before potassium 19, both with atomic number chips, and every column has a check mark.')}
    {sim('s12-mos','moseley','Moseley\'s line from aluminum to gold against atomic number, computed from his law; then the missing steps at 43, 61, 72 and 75 as dashed circles with question marks and the chip missing in 1914.',' over')}
{band('s12-row','d1',caps('s12',[('By atomic number, argon, 18, comes before potassium, 19. Every column matches.','by atomic number'),('Moseley\'s line needs one point for each whole number. What would a missing point mean?','predict'),
  ('Missing steps at 43, 61, 72 and 75. All four were found or made later.','the missing steps')]))}
{cover('s12-cv2',rulecard('s12-rule',['Each element has its own whole number, its atomic number.','It counts the protons in the nucleus.','It rises by one from each element to the next.']),'rule')}
{cover('s12-cv',card('s12-c1','The periodic law','In order of atomic number, properties repeat at regular steps.','the periodic law'),'card')}
{cover('s12-cq',check('s12','What does an element\'s atomic number count?',['The protons and neutrons in its nucleus','Its place when elements are listed by mass','The protons in its nucleus'],True,'C. The atomic number equals the number of protons, the charge of the nucleus.','C',
  ['Protons plus neutrons is the mass number of one isotope. Atomic number counts protons only.','Mass order and atomic number disagree for four pairs, such as argon and potassium.','Right. The atomic number equals the number of protons, the charge of the nucleus.']),'check','pcover pchk')}''',
 'The reading\'s §3.1.3: each element has its own whole number, its atomic number, Z; it counts the protons in the nucleus and rises by one from each element to the next. The periodic law: in order of atomic number, properties repeat at regular intervals. '
 'The deal by atomic number is a reveal, not a prediction, since slide 11 already showed the order (revision 2). ' + MODEL['deal'] + ' ' + MODEL['moseley'] + ' '
 'The four missing steps: hafnium (72) was found in 1923, rhenium (75) in 1925, technetium (43) was made in 1937, the first element made artificially, and promethium (61) in 1945. '
 'Moseley was killed in battle at Gallipoli, Turkey, on 10 August 1915. He was 27. Predict now Q1 is answered on slides 7, 8 and 11: the first tables were ordered by atomic mass.',
 [dict(show=['s12-cv2','s12-rule'],note='Students copy the rule card: each element has its own whole number, its atomic number. It counts the protons in the nucleus (Lesson 2.3). It rises by one from each element to the next.'),
  dict(hide='s12-cv2',show=['s12-sim','s12-row','s12-p0'],stage='s12-sim:byz8',focus='s12-sim',note='The cards by atomic number, a reveal: argon, 18, comes before potassium, 19, and every column matches. Argon sits with neon; potassium with lithium and sodium. ' + MODEL['deal']),
  dict(hide=['s12-sim','s12-row','s12-p0'],show=['s12-cv','s12-c1'],note='The periodic law: in order of atomic number, properties repeat at regular steps. Students copy it under the rule card.'),
  dict(hide='s12-cv',show=['s12-mos','s12-row','s12-p1'],stage='s12-mos:allz',focus='s12-mos',note='Prediction: Moseley\'s line needs one point for each whole number. What would a missing point mean? Students write one line. ' + MODEL['moseley']),
  dict(hide='s12-p1',show='s12-p2',stage='s12-mos:gaps',note='Missing steps at 43, 61, 72 and 75: elements not found by 1914. All four were found or made later: hafnium 1923, rhenium 1925, technetium 1937 (the first element made artificially), promethium 1945. The prediction\'s answer.'),
  dict(hide=['s12-mos','s12-row'],show=['s12-cq','s12-check'],note='Hands up for A, B or C. The check stands alone.'),
  dict(show='s12-ans',hide='s12-q',cls={'s12-c':'right','s12-check':'done'},note='The question steps back for the answer line (the 35-word budget). ' + ans_note('C','the protons in its nucleus. The atomic number equals the number of protons, the charge of the nucleus.',[('A','protons and neutrons','protons plus neutrons is the mass number of one isotope; atomic number counts protons only.'),('B','its place by mass','mass order and atomic number disagree for four pairs, such as argon and potassium.')]) + ' The bank\'s u31-r8. Moseley was killed at Gallipoli on 10 August 1915, aged 27.')]))
# ---------- 13 one picture: the evidence chain (t-summary tfill: six timeline rows one per press, the thread, the write step)
TL = [('1829','Döbereiner: triads link mass to properties'),('1865','Newlands: properties repeat every eighth element'),('1869 to 1871','Mendeleev: gaps and predictions'),
      ('1875 to 1886','Ga, Sc and Ge found: predictions confirmed'),('1894 to 1900','Rayleigh, Ramsay, Travers: a new column, the noble gases'),('1913 to 1914','Moseley: order by atomic number')]
S.append(slide('s13','t-summary tfill','One picture: the evidence chain','Summary','Reading Review',f'''    <div class="acc s13c">
      <div class="card tl" id="s13-tl" data-label="the evidence chain" data-zoom="none"><table class="tbl tl" id="s13-tbl"><tbody>
''' + '\n'.join(f'        <tr id="s13-r{k+1}" data-label="step {k+1}"><td class="yr"><span class="chip yr"><span>{a}</span></span></td><td>{b}</td></tr>' for k, (a, b) in enumerate(TL)) + f'''
      </tbody></table></div>
      <p class="line" id="s13-thread" data-label="the thread">Evidence changes the table.</p>
      <div class="qrow" id="s13-w" data-label="write 90 s"><div><ol class="frames"><li>The table changed when {GAP} showed {GAP}.</li></ol>{bank(["triads","gaps","noble gases","X-rays","atomic number"])}</div><div class="timer"></div></div>
    </div>''',
 'One picture closes period 1: the reading\'s review table, "The table, step by step", as a timeline of six steps, each a year, who, and what it showed, cut. The thread: "Evidence changes the table." Period 1 ends here: collect three notebooks; period 2 reads the modern table.',
 [dict(show=['s13-r1','s13-tl'],note='1829: Döbereiner\'s triads link mass to properties (slide 6).'),
  dict(show='s13-r2',note='1865: Newlands, properties repeat every eighth element (slide 7).'),
  dict(show='s13-r3',note='1869 to 1871: Mendeleev, gaps and predictions (slide 8).'),
  dict(show='s13-r4',note='1875 to 1886: gallium, scandium and germanium found, predictions confirmed (slide 9).'),
  dict(show='s13-r5',note='1894 to 1900: Rayleigh, Ramsay and Travers, a new column, the noble gases (slide 10).'),
  dict(show='s13-r6',note='1913 to 1914: Moseley, order by atomic number (slides 11 and 12).'),
  dict(show='s13-thread',note='The thread line, said together: evidence changes the table.'),
  dict(hide='s13-thread',show='s13-w',timer=90,note='Ninety seconds of writing with the frame and the word bank. End of period 1; collect three notebooks. Period 2 reads the modern table.')]))
# ---------- 14 warm-up (period 2 starts; the questions first, then the timer with the frames and the bank, then one answer per press)
S.append(slide('s14','t-turn two','Warm-up','Warm-up','Reading §3.1.1 to §3.1.3',f'''    <div class="qrow" id="s14-q" data-label="answer in your notebook, 90 s">
      <div class="card"><p>Answer in your notebook.</p><ol class="frames"><li>Mendeleev left gaps for elements {GAP}.</li><li>Moseley showed that {GAP} sets each element\'s place.</li><li>Argon has {GAP} protons. Potassium has {GAP}.</li></ol>{bank(["not yet found","atomic number","18","19"])}</div>
      <div class="timer"></div>
    </div>
    <table class="tbl fill wu" id="s14-tbl">
      <thead><tr><th>Question</th><th>Answer</th></tr></thead>
      <tbody>
        <tr><td>Why did Mendeleev leave gaps?</td><td class="slot"><span data-b="s14-a1" data-label="answer 1">He predicted elements not yet found.</span></td></tr>
        <tr><td>What did Moseley\'s X-rays show?</td><td class="slot"><span data-b="s14-a2" data-label="answer 2">Atomic number, not mass, sets each element\'s place.</span></td></tr>
        <tr><td>Why does argon come before potassium?</td><td class="slot"><span data-b="s14-a3" data-label="answer 3">Argon has 18 protons and potassium has 19.</span></td></tr>
      </tbody>
    </table>''',
 'Period 2 starts here. The three questions retrieve period 1: Mendeleev\'s gaps (slides 8 and 9), Moseley\'s X-rays (slide 11), and argon before potassium (slides 10 to 12). The frames and the bank support the written answers.',
 [dict(note='Students read the three questions while you take attendance.'),
  dict(show='s14-q',timer=90,note='Ninety seconds. Students answer in the notebook with the three frames; the word bank stays up.'),
  dict(show='s14-a1',note='He predicted elements not yet found: the gaps were deliberate. Listen for "he had not finished" (misconception 1: ' + MC[1] + ').'),
  dict(show='s14-a2',note='Atomic number, not mass, sets each element\'s place: the X-ray frequency follows the charge of the nucleus.'),
  dict(show='s14-a3',note='Argon has 18 protons and potassium has 19, so argon comes first, though argon is heavier (39.95 u against 39.098 u).')]))
# ---------- 15 reading the modern table (wide; the table over d1; the card and the rule card cover it; the check alone)
S.append(slide('s15','t-concept wide','Reading the modern table','The modern table','Reading §3.1.4',f'''    {sim('s15-sim','ptable','The modern periodic table, 118 cells in order of atomic number with the f rows below, group numbers 1 to 18 and period numbers 1 to 7; then period 4 outlined; then group 17, the halogens, outlined; then the s, p, d and f blocks tinted with their letters and an arrow from the f rows: they belong in periods 6 and 7.')}
{band('s15-row','d1',caps('s15',[('The modern table lists the elements in order of atomic number.','the modern table'),('A row is a period. This is period 4.','a row'),
  ('A column is a group, numbered 1 to 18. Group 17 is the halogens.','a column'),('Two rows sit below the table. Where do they belong?','predict'),('Four blocks: s, p, d and f. The f rows belong in periods 6 and 7.','the blocks')]))}
{cover('s15-cv',f'<div class="card lines" id="s15-c1" data-label="period lengths"><p class="tag">Periods</p><p>Period 1 has 2 elements. Periods 2 and 3 have 8.</p><p>Periods 4 and 5 have 18. Periods 6 and 7 have 32.</p><p class="mline">The period number is the highest energy level used (Lesson 2.5).</p></div>','card')}
{cover('s15-cv2',rulecard('s15-rule',['Periods are rows. Groups are columns, numbered 1 to 18.','The s, p, d and f blocks show which sublevel is filling.']),'rule')}
{cover('s15-cq',check('s15','Selenium is in period 4 and group 16. What does "period 4" tell you?',['It is in the fourth column.','It is in the fourth row. Its highest energy level is 4.','It has 4 valence electrons.'],True,'B. Periods are rows. The period number gives the highest occupied energy level.','B',
  ['Columns are groups. Selenium is in column 16. Period 4 is the fourth row.','Right. Periods are rows. The period number gives the highest occupied energy level.','Selenium is in group 16, so it has 6 valence electrons.']),'check','pcover pchk')}''',
 'The reading\'s §3.1.4: the modern table lists the elements in order of atomic number; each row is a period, each column a group numbered 1 to 18; several groups have family names, the alkali metals in group 1 and the halogens in group 17 (Lesson 3.4). '
 'The lanthanides (cerium to lutetium) and the actinides (thorium to lawrencium) are printed below so the table fits on a page. The layout is the Royal Society of Chemistry\'s, with lanthanum and actinium in group 3; other tables place lutetium and lawrencium there instead. '
 'The blocks name the sublevel filling (Lesson 2.5): s groups 1 and 2 plus helium, p groups 13 to 18, d groups 3 to 12, f the two detached rows. No block colors before the blocks frame: the prediction asks where the f rows belong.',
 [dict(show=['s15-sim','s15-row','s15-p0'],stage='s15-sim:plain',focus='s15-sim',note='The modern table lists the elements in order of atomic number: 1 to 118. Group numbers along the top, period numbers down the side.'),
  dict(hide='s15-p0',show='s15-p1',stage='s15-sim:period',note='A row is a period. This is period 4, potassium to krypton: 18 elements.'),
  dict(hide='s15-p1',show='s15-p2',stage='s15-sim:group',note='A column is a group, numbered 1 to 18. Group 17 is the halogens: fluorine, chlorine, bromine, iodine, astatine (Lesson 3.4). Group 1 is the alkali metals.'),
  dict(hide=['s15-sim','s15-row','s15-p2'],show=['s15-cv','s15-c1'],stage='s15-sim:plain',note='Period 1 has 2 elements; periods 2 and 3 have 8; periods 4 and 5 have 18; periods 6 and 7 have 32. The period number is the highest energy level used (Lesson 2.5).'),
  dict(hide='s15-cv',show=['s15-sim','s15-row','s15-p3'],note='Prediction: two rows sit below the table. Where do they belong? Students point on their own table or write a period number.'),
  dict(hide='s15-p3',show='s15-p4',stage='s15-sim:blocks',note='Four blocks: s, p, d and f, named for the sublevel filling. The f rows belong in periods 6 and 7: cerium to lutetium after lanthanum, thorium to lawrencium after actinium. The prediction\'s answer.'),
  dict(hide=['s15-sim','s15-row'],show=['s15-cv2','s15-rule'],note='Students copy the rule card: periods are rows. Groups are columns, numbered 1 to 18. The s, p, d and f blocks show which sublevel is filling.'),
  dict(hide='s15-cv2',show=['s15-cq','s15-check'],note='Hands up for A, B or C. The check stands alone.'),
  dict(show='s15-ans',hide='s15-q',cls={'s15-b':'right','s15-check':'done'},note='The question steps back for the answer line (the 35-word budget). ' + ans_note('B','it is in the fourth row, and its highest occupied energy level is 4. Periods are rows; the period number gives the highest occupied energy level.',[('A','the fourth column','columns are groups; selenium is in column 16, and period 4 is the fourth row.'),('C','4 valence electrons','selenium is in group 16, so it has 6 valence electrons.')]) + ' The bank\'s u31-r9.')]))
# ---------- 16 metals, nonmetals and metalloids (wide; two cards cover the picture; the table over d1; the card; the rule card; the check alone)
S.append(slide('s16','t-concept wide','Metals, nonmetals and metalloids','The modern table','Reading §3.1.4',f'''    {sim('s16-sim','ptable','The modern periodic table, neutral; then the regions tinted with the legend chips: metals blue on the left and in the middle, nonmetals orange on the upper right and hydrogen, metalloids olive along a 4 px staircase line, the cells with too little data gray and hatched; then the six metalloids B, Si, Ge, As, Sb and Te ringed; then hydrogen ringed, a nonmetal gas placed in group 1, and astatine ringed, too little data.')}
{band('s16-row','d1',caps('s16',[('Where on the table are the metals?','predict'),('Metals: left and middle. Nonmetals: upper right, plus hydrogen. Metalloids: along the staircase.','the regions'),
  ('Six metalloids: B, Si, Ge, As, Sb and Te. Silicon is shiny but brittle.','six metalloids'),('Hydrogen sits in group 1, but it is a nonmetal gas. Astatine: too little data.','hydrogen')]))}
{cover('s16-cv',card('s16-c1','Metals','Metals are shiny. They carry heat and electricity well. They can be hammered flat.','metals')+card('s16-c2','Nonmetals','Many nonmetals are gases. Solid nonmetals break easily. Most conduct poorly.','nonmetals')+card('s16-c3','Shine','Shine alone does not show a metal. Iodine is a shiny nonmetal.','shine'),'card')}
{cover('s16-cv2',rulecard('s16-rule',['Metals are on the left and in the middle.','Nonmetals are on the upper right, plus hydrogen.','Metalloids lie along the staircase between them.']),'rule')}
{cover('s16-cq',check('s16','Sulfur is yellow, brittle and does not conduct. Where is it in the table?',['On the upper right, with the nonmetals','Along the staircase line, with the metalloids','On the left side, with the metals'],True,'A. Sulfur, period 3, group 16, is a nonmetal: dull, brittle, a poor conductor.','A',
  ['Right. Sulfur, period 3, group 16, is a nonmetal: dull, brittle, a poor conductor.','Metalloids conduct electricity partly, like silicon. Sulfur does not conduct.','Metals are shiny conductors that can be hammered flat. Sulfur is none of these.']),'check','pcover pchk')}''',
 'The reading\'s §3.1.4: most elements are metals; metals are shiny, conduct heat and electricity well, and can be hammered into sheets or drawn into wires. Nonmetals are on the upper right, plus hydrogen; many are gases, the solid ones are brittle and usually conduct poorly; some look dull (sulfur), but iodine is shiny, so shine alone does not show a metal. '
 'The metalloids, boron, silicon, germanium, arsenic, antimony and tellurium, lie along the staircase. Silicon is a semiconductor, the material of computer chips. The elements from 104 on have been made a few atoms at a time, so there is too little data to place them; astatine too. '
 'Predict now Q3 is answered here: hydrogen has one valence electron like the alkali metals, but it is a nonmetal gas. Say the bank\'s r10 (an element shiny and brittle, a partial conductor: a metalloid along the staircase) and r11 (hydrogen is not an alkali metal).',
 [dict(show=['s16-cv','s16-c1'],note='Metals are shiny. They carry heat and electricity well. They can be hammered flat or drawn into wires.'),
  dict(hide='s16-c1',show='s16-c2',note='Many nonmetals are gases at room temperature. The solid ones break easily and most conduct poorly.'),
  dict(hide='s16-cv',show=['s16-sim','s16-row','s16-p0'],stage='s16-sim:plain',focus='s16-sim',note='Prediction: where on the table are the metals? Students point or name a side. Count the answers; do not judge.'),
  dict(hide='s16-p0',show='s16-p1',stage='s16-sim:regions',note='Metals: left and middle (blue). Nonmetals: upper right, plus hydrogen (orange). Metalloids: along the staircase (olive). Gray and hatched: too little data. The prediction\'s answer: most elements are metals.'),
  dict(hide='s16-p1',show='s16-p2',stage='s16-sim:metalloids',note='Six metalloids: boron, silicon, germanium, arsenic, antimony and tellurium. Silicon is shiny but brittle; it is a semiconductor, the material of computer chips. Say the bank\'s r10: a shiny, brittle partial conductor is a metalloid.'),
  dict(hide=['s16-sim','s16-row','s16-p2','s16-c2'],show=['s16-cv','s16-c3'],note='Shine alone does not show a metal. Iodine is a shiny nonmetal.'),
  dict(hide='s16-cv',show=['s16-sim','s16-row','s16-p3'],stage='s16-sim:hydrogen',note='Hydrogen sits in group 1 because it has one valence electron, but it is a nonmetal gas. Astatine and the elements from 104 on: too little data, made a few atoms at a time. Predict now Q3 is answered here; say the bank\'s r11.'),
  dict(hide=['s16-sim','s16-row'],show=['s16-cv2','s16-rule'],note='Students copy the rule card: metals are on the left and in the middle. Nonmetals are on the upper right, plus hydrogen. Metalloids lie along the staircase between them.'),
  dict(hide='s16-cv2',show=['s16-cq','s16-check'],note='Hands up for A, B or C. The check stands alone, its properties in the stem.'),
  dict(show='s16-ans',hide='s16-q',cls={'s16-a':'right','s16-check':'done'},note='The question steps back for the answer line (the 35-word budget). ' + ans_note('A','on the upper right, with the nonmetals. Sulfur, period 3, group 16, is a nonmetal: dull, brittle, a poor conductor.',[('B','the metalloids','metalloids conduct electricity partly, like silicon; sulfur does not conduct.'),('C','the metals','metals are shiny conductors that can be hammered flat; sulfur is none of these.')]) + ' The bank\'s u31-s-reg.')]))
# ---------- 17 atomic mass against atomic number (wide; the card and the prediction cover the picture; the graph over d1; the rule; the check alone)
S.append(slide('s17','t-concept wide','Atomic mass against atomic number','Mass and number','Reading §3.1.5',f'''    {sim('s17-sim','massGraph','A graph of average atomic mass against atomic number for elements 1 to 56: the line rises steadily; then two guide segments, about 2 u per element for the first 20 and closer to 3 u after that; then three dashed rings where the line steps down, argon 18 to potassium 19, cobalt 27 to nickel 28 and tellurium 52 to iodine 53, and the chip thorium 90 to protactinium 91, off this graph.')}
{band('s17-row','d1',caps('s17',[('Elements 1 to 56. The line rises steadily.','the graph'),('About 2 u per element for the first 20. Closer to 3 u after that.','the slope'),
  ('Three places step down: argon to potassium, cobalt to nickel, tellurium to iodine.','three places')]))}
{cover('s17-cv',card('s17-c1','Lesson 2.3','Average atomic mass is the weighted average of an element\'s isotopes.','average atomic mass')+bigcard('s17-pr','Each element is one place after the last. About how much mass does each step add?','predict'),'card')}
{cover('s17-cv2',rulecard('s17-rule',['Atomic mass generally increases with atomic number.','Each place where it steps down is an inversion.','The fourth, thorium and protactinium, is off this graph.']),'rule')}
{cover('s17-cq',check('s17','Which pair of neighbors is an inversion?',['C (Z = 6, 12.011 u) and N (Z = 7, 14.007 u)','Na (Z = 11, 22.990 u) and Mg (Z = 12, 24.305 u)','Te (Z = 52, 127.60 u) and I (Z = 53, 126.90 u)'],True,'C. Iodine has the higher atomic number but the smaller mass.','C',
  ['Nitrogen has the higher atomic number and the larger mass. That is the usual pattern.','Magnesium has the higher atomic number and the larger mass. That is the usual pattern.','Right. Iodine has the higher atomic number but the smaller mass.']),'check','pcover pchk')}''',
 'The reading\'s §3.1.5: an element\'s average atomic mass is the weighted average of the masses of its naturally occurring isotopes (Lesson 2.3). Graphing it against atomic number tests how closely the two orders agree. '
 'The graph rises steadily, by about 2 u per element for the first 20 (2.06) and closer to 3 u after that (2.70); heavier nuclei hold more neutrons for each proton. Three places step down in elements 1 to 56; the fourth inversion, thorium 90 and protactinium 91, is off this graph. ' + MODEL['graph'] + ' '
 'The graph draws in full when it appears (no blank start stage). Predict now Q2 is answered here: no, it steps down in a few places. Misconception 3 (the blueprint): ' + MC[3] + ' Say the bank\'s r12: mass generally increases with atomic number, with a few exceptions.',
 [dict(show=['s17-cv','s17-c1'],note='Average atomic mass is the weighted average of an element\'s isotopes, the mass on the periodic table (Lesson 2.3).'),
  dict(hide='s17-c1',show='s17-pr',note='Prediction: each element is one place after the last. About how much mass does each step add? Students write a number in u. Listen for "exactly 2 u" (the bank\'s r12 wrong option).'),
  dict(hide='s17-cv',show=['s17-sim','s17-row','s17-p0'],focus='s17-sim',note='Elements 1 to 56: atomic mass (amber) against atomic number (violet). The line rises steadily. ' + MODEL['graph']),
  dict(hide='s17-p0',show='s17-p1',stage='s17-sim:slope',note='About 2 u per element for the first 20 (2.06 u). Closer to 3 u after that (2.70 u): heavier nuclei hold more neutrons for each proton. The prediction\'s answer.'),
  dict(hide='s17-p1',show='s17-p2',stage='s17-sim:steps',note='Three places step down: argon 18 to potassium 19, cobalt 27 to nickel 28, tellurium 52 to iodine 53. The fourth, thorium 90 to protactinium 91, is off this graph. Predict now Q2 is answered here. Say the bank\'s r12.'),
  dict(hide=['s17-sim','s17-row'],show=['s17-cv2','s17-rule'],note='Students copy the rule card: atomic mass generally increases with atomic number. Each place where it steps down is an inversion. The fourth, thorium and protactinium, is off this graph. Misconception 3: ' + MC[3]),
  dict(hide='s17-cv2',show=['s17-cq','s17-check'],note='Hands up for A, B or C. The check stands alone; the graph is hidden.'),
  dict(show='s17-ans',hide='s17-q',cls={'s17-c':'right','s17-check':'done'},note='The question steps back for the answer line (the 35-word budget). ' + ans_note('C','Te (Z = 52, 127.60 u) and I (Z = 53, 126.90 u). Iodine has the higher atomic number but the smaller mass.',[('A','C and N','nitrogen has the higher atomic number and the larger mass: the usual pattern.'),('B','Na and Mg','magnesium has the higher atomic number and the larger mass: the usual pattern.')]) + ' The bank\'s u31-s-inv.')]))
# ---------- 18 why the inversions happen (wide; the zoom and the bars over d1; the isotope card and the rule card cover it; the check alone)
S.append(slide('s18','t-concept wide','Why the inversions happen','Mass and number','Reading §3.1.5',f'''    {sim('s18-sim','massGraph','A zoom of the mass graph from sulfur 16 to scandium 21, every point labeled with its symbol and mass: argon 39.95 u is above potassium 39.098 u; then two nucleus bars, argon-40 with 18 proton boxes and 22 neutron boxes, potassium-39 with 19 proton boxes and 20 neutron boxes, and the chip one more proton, two fewer neutrons.')}
{band('s18-row','d1',caps('s18',[('Argon, 18, is heavier than potassium, 19.','argon and potassium'),('Potassium has one more proton. How can it be lighter?','predict'),
  ('Argon-40: 18 protons, 22 neutrons. Potassium-39: 19 protons, 20 neutrons.','the nuclei')]))}
{cover('s18-cv','<div class="card iso" id="s18-c1" data-label="isotopes"><p class="tag">In nature</p><div class="legrow"><p class="lbl">Argon</p><p class="chips"><span class="chip"><span>99.6% argon-40</span></span></p></div><div class="legrow"><p class="lbl">Potassium</p><p class="chips"><span class="chip"><span>93.3% potassium-39</span></span><span class="chip"><span>6.7% potassium-41</span></span></p></div></div>','card')}
{cover('s18-cv2',rulecard('s18-rule',['Atomic number counts only protons. Mass also counts neutrons.','An inversion happens when more protons come with fewer neutrons.','So atomic number, not mass, sets the order.']),'rule')}
{cover('s18-cq',check('s18','Potassium (Z = 19) has a smaller average atomic mass than argon (Z = 18). Why?',['Potassium has fewer protons than argon.','Most potassium atoms have fewer neutrons than most argon atoms.','The masses were measured wrongly.'],True,'B. Potassium-39 has 20 neutrons and argon-40 has 22. Two fewer neutrons outweigh one more proton.','B',
  ['Potassium has 19 protons and argon has 18, so potassium has more.','Right. Potassium-39 has 20 neutrons and argon-40 has 22. Two fewer neutrons outweigh one more proton.','Modern masses are very precise. The inversion is real. It comes from the neutrons.']),'check','pcover pchk')}''',
 'The reading\'s §3.1.5: atomic number counts only protons; average atomic mass also depends on neutrons and on how common each isotope is. Argon in air is almost all argon-40, with 18 protons and 22 neutrons; potassium is mostly potassium-39, with 19 protons and 20 neutrons. '
 'A potassium atom usually has one more proton but two fewer neutrons, so potassium\'s average atomic mass is smaller. The isotope card is the reading\'s table: argon-40 99.6%; potassium-39 93.3%, potassium-41 6.7%. ' + MODEL['graph'] + ' '
 'The bars are drawn to scale by mass number: one box per proton (violet) or neutron (gray). The reading\'s Watch (0.85 u) is slide 19\'s I do. Misconception 3: ' + MC[3] + ' Say the bank\'s r14: tellurium (127.60 u) comes before iodine (126.90 u), and the properties of both confirm that order.',
 [dict(show=['s18-sim','s18-row','s18-p0'],stage='s18-sim:ark',focus='s18-sim',note='A zoom of the graph, sulfur to scandium: argon, 18, is 39.95 u; potassium, 19, is 39.098 u. Argon is heavier. ' + MODEL['graph']),
  dict(hide='s18-p0',show='s18-p1',note='Prediction: potassium has one more proton. How can it be lighter? Students write one line. Listen for "the masses were measured wrongly".'),
  dict(hide='s18-p1',show='s18-p2',stage='s18-sim:pn',note='Argon-40: 18 protons and 22 neutrons. Potassium-39: 19 protons and 20 neutrons. One more proton, two fewer neutrons. The prediction\'s answer.'),
  dict(hide=['s18-sim','s18-row'],show=['s18-cv','s18-c1'],note='In nature: argon is 99.6% argon-40. Potassium is 93.3% potassium-39 and 6.7% potassium-41. So the averages follow the common isotopes.'),
  dict(hide='s18-cv',show=['s18-cv2','s18-rule'],note='Students copy the rule card: atomic number counts only protons. Mass also counts neutrons. An inversion happens when more protons come with fewer neutrons. So atomic number, not mass, sets the order. Say the bank\'s r14.'),
  dict(hide='s18-cv2',show=['s18-cq','s18-check'],note='Hands up for A, B or C. The check stands alone, its atomic numbers in the stem.'),
  dict(show='s18-ans',hide='s18-q',cls={'s18-b':'right','s18-check':'done'},note='The question steps back for the answer line (the 35-word budget). ' + ans_note('B','most potassium atoms have fewer neutrons than most argon atoms. Potassium-39 has 20 neutrons and argon-40 has 22; two fewer neutrons outweigh one more proton.',[('A','fewer protons','potassium has 19 protons and argon has 18, so potassium has more.'),('C','measured wrongly','modern masses are very precise; the inversion is real and comes from the neutrons.')]) + ' The bank\'s u31-r13.')]))
# ---------- 19 I do, we do, you do (t-example w58: the picture left, an accumulating column right; 6.6's slide 19)
STEPS4 = ['Write both masses with their units.','Add and halve for a triad. Subtract for an inversion.','Round a difference to the fewer decimal places.','Say what the number shows.']
BANK19 = ['fits','does not fit','tellurium','iodine','chlorine','p']
S.append(slide('s19','t-example w58','Masses and the table: I do, we do, you do','Practice','Reading §3.1.1, §3.1.4, §3.1.5',f'''    <div class="leftcol"><div class="stack">
      {sim('s19-sim','massGraph','A zoom of the mass graph, every point labeled with its symbol and mass: sulfur 16 to scandium 21, argon 39.95 u above potassium 39.098 u; then manganese 25 to zinc 30, cobalt 58.933 u above nickel 58.693 u.')}
      <table class="tbl compact yd ydstack" id="s19-yd" data-label="you do table"><tbody>
        <tr><td><span class="yq">1. Calcium is 40.078 u and barium 137.33 u. Does strontium, 87.62 u, fit the triad?</span><span class="yf">({GAP} u + {GAP} u) ÷ 2 = {GAP} u. Strontium {GAP}.</span><span class="slot ya" data-b="s19-a1" data-label="answer 1">(40.078 u + 137.33 u) ÷ 2 = 88.704 u. Strontium is about 1.1 u less: it fits.</span></td></tr>
        <tr><td><span class="yq">2. Tellurium (Z = 52) is 127.60 u. Iodine (Z = 53) is 126.90 u. Which is heavier, by how much?</span><span class="yf">{GAP} u − {GAP} u = {GAP} u. {GAP} is heavier.</span><span class="slot ya" data-b="s19-a2" data-label="answer 2">127.60 u − 126.90 u = 0.70 u. Tellurium is heavier, yet it comes first.</span></td></tr>
        <tr><td><span class="yq">3. Find the element in period 3, group 17. Name it and its block.</span><span class="yf">It is {GAP}. It is in the {GAP} block.</span><span class="slot ya" data-b="s19-a3" data-label="answer 3">Chlorine, Cl. It is in the p block.</span></td></tr>
      </tbody></table>
    </div></div>
    <div class="col acc">
      <div class="card stepscard" id="s19-steps" data-label="steps"><p class="tag">Steps</p><ol class="steps">
''' + '\n'.join(f'        <li><span class="k">{k+1}.</span><span>{b}</span></li>' for k, b in enumerate(STEPS4)) + f'''</ol></div>
      <div class="card ido" id="s19-i" data-label="I do"><p class="tag">I do: argon and potassium</p><ol class="isteps">
        <li id="s19-i1" data-label="I do: question">How much heavier is argon than potassium?</li>
        <li id="s19-i2" data-label="I do: answer">39.95 u − 39.098 u = 0.852 u. Round to two places: 0.85 u.</li>
        <li id="s19-i3">Argon comes first, yet it is 0.85 u heavier.</li></ol></div>
      <div class="card ido" id="s19-w" data-label="we do"><p class="tag">We do: cobalt and nickel</p><ol class="isteps">
        <li id="s19-w1" data-label="we do: question">How much heavier is cobalt (Z = 27) than nickel (Z = 28)?</li>
        <li id="s19-w2" data-label="we do: answer">58.933 u − 58.693 u = 0.240 u. Keep three places.</li></ol></div>
      <div class="qrow" id="s19-yq" data-label="you do"><div class="card" data-zoom="none"><p>Show each step. Write the units.</p>{bank(BANK19)}</div><div class="timer"></div></div>
    </div>''',
 'The steps card is the reading\'s worked-example method, cut into four steps. I do: the reading\'s Watch (§3.1.5), "How much heavier is argon than potassium?" 39.95 u − 39.098 u = 0.852 u; 39.95 has two decimal places, so round to 0.85 u. Argon comes first, yet it is 0.85 u heavier. '
 'We do: the reading\'s Finish it, cobalt (58.933 u) and nickel (58.693 u): 58.933 u − 58.693 u = 0.240 u; both have three decimal places, so keep three. Students say the answer before the press. The I-do card shrinks to its title. '
 'You do: row 1 is the reading\'s On your own (§3.1.1), calcium, strontium and barium: (40.078 u + 137.33 u) ÷ 2 = 88.704 u; strontium, 87.62 u, is about 1.1 u less, so it fits. Row 2 is the reading\'s On your own (§3.1.5): 127.60 u − 126.90 u = 0.70 u. Row 3 is the reading\'s table hunt, task 1, with the block: chlorine, the p block. Students use the course periodic table for row 3. '
 'For a wrong step, the reading\'s message: "' + 'Not yet. Check the arithmetic step by step, using the masses given in the example.' + '" While circulating, read the setups, not the numbers.',
 [dict(show='s19-steps',stage='s19-sim:ark',focus='s19-steps',note='The steps of every task today: write both masses with their units; add and halve for a triad, subtract for an inversion; round a difference to the fewer decimal places; say what the number shows.'),
  dict(show=['s19-i','s19-i1'],stage='s19-sim:ark',focus='s19-sim',note='I do: how much heavier is argon than potassium? Think aloud: step 1, argon 39.95 u and potassium 39.098 u from the graph. Step 2, subtract.'),
  dict(show=['s19-i2','s19-i3'],stage='s19-sim:ark',note='39.95 u − 39.098 u = 0.852 u. 39.95 has two decimal places, so round to 0.85 u. Argon comes first, yet it is 0.85 u heavier: an inversion.'),
  dict(hide=['s19-steps','s19-i1','s19-i2','s19-i3'],show=['s19-w','s19-w1'],stage='s19-sim:coni',note='We do: how much heavier is cobalt (Z = 27) than nickel (Z = 28)? Students say each step before the press: 58.933 u and 58.693 u; subtract; both have three places.'),
  dict(show='s19-w2',stage='s19-sim:coni',note='58.933 u − 58.693 u = 0.240 u. Keep three places: the zero counts. For a wrong step: "Not yet. Check the arithmetic step by step, using the masses given in the example."'),
  dict(hide=['s19-w','s19-i','s19-sim'],show=['s19-yq','s19-yd','s19-steps'],note='You do: three tasks in the notebook, one per target. The steps card comes back beside them. Show each step and write the units. Each row has a sentence frame; the word bank is for all three. Read the three rows aloud. Students use the course periodic table for row 3.'),
  dict(timer=240,label='timer 4 min',note='Four minutes of silent work. Circulate and read the setups, not the numbers.'),
  dict(show='s19-a1',note='(40.078 u + 137.33 u) ÷ 2 = 88.704 u. Strontium, 87.62 u, is about 1.1 u less: it fits the triad. The bank\'s r2 wrong answers: about 177 u (the sum) and about 97 u (the difference).'),
  dict(show='s19-a2',note='127.60 u − 126.90 u = 0.70 u. Tellurium is heavier, yet it comes first: an inversion. Two decimal places in both, so keep two.'),
  dict(show='s19-a3',note='Period 3, group 17: chlorine, Cl, a halogen. It is in the p block (groups 13 to 18).')]))
# ---------- 20 checkpoint routine
steps = [('Think · 30 s','alone, no talking'),('Talk · 60 s','tell your partner, then listen'),('Write · 90 s','use the sentence frames'),('Self-check','tick each criterion; did you name the evidence?'),('Compare','read the sample and fix one line')]
sr = '\n'.join(f'        <li id="s20-s{k+1}"><b class="lbl">{a}</b><span>{b}</span></li>' for k,(a,b) in enumerate(steps))
S.append(slide('s20','t-routine','Checkpoint routine','Checkpoint','Objectives 3.1.1 to 3.1.5',f'''    <div class="card prompt"><p>Each checkpoint uses five steps.</p></div>
    {rail('s20')}
    <ol class="steprows">
{sr}
    </ol>''',
 'Routine for slides 21 to 23: think 30 s, talk 60 s, write 90 s, self-check, compare, as 6.6. The self-check adds: "Did you name the evidence?"',
 [dict(note='Explain that the routine repeats for each question.')]+
 [dict(cls=dict([(f's20-r{j+1}','done') for j in range(k)]+[(f's20-s{j+1}','') for j in range(k)]+[(f's20-r{k+1}','now'),(f's20-s{k+1}','now')]),label=['think','talk','write','self-check','compare'][k],note=n) for k,n in enumerate(['Think: silent, no pencils.','Talk: partner A first, then partner B.','Write: the sentence frames and word bank stay on screen.','Self-check: tick each criterion you met. Did you name the evidence?','Compare: read the sample answer and fix one line.'])]))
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
          dict(show=f'{p}-check',cls={f'{p}-r3':'done',f'{p}-r4':'now'},note='Students tick each criterion they met and fix one line. Did they name the evidence?'),
          dict(show=f'{p}-sample',hide=f'{p}-pr',cls={f'{p}-r4':'done',f'{p}-r5':'now'},note='The question steps back for the sample (the 35-word budget). ' + notes[1])]
    return slide(sid,'t-routine',title,'Checkpoint',ref,body,'Routine: think 30 s, talk 60 s, write 90 s, self-check, compare. The question stays on screen until the sample.',fr)
S.append(checkpoint('s21','Checkpoint 1','Objective 3.1.2',
  'A student says Mendeleev left gaps because his table was unfinished. Explain the error.',
  'Read the question. Were the gaps an accident?',
  [f'The gaps were left on {GAP}.',f'He predicted the {GAP} of elements not yet found.',f'Gallium and germanium later {GAP} his predictions.'],
  ['purpose','properties','matched','missing','evidence'],
  ['the gaps were deliberate?','he predicted properties?','later discoveries matched?'],
  'The gaps were left on purpose. He predicted the properties of elements not yet found. Gallium and germanium later matched his predictions.',
  ['Read the prompt aloud. Ask: were the gaps an accident or a plan?','Compare with the sample. Reading §3.1.2: the gaps were deliberate; he predicted eka-aluminum, eka-boron and eka-silicon, and gallium (1875), scandium (1879) and germanium (1886) matched (slides 8 and 9).'],
  '"his table was unfinished" (the blueprint\'s misconception 1: ' + MC[1] + ').'))
S.append(checkpoint('s22','Checkpoint 2','Objective 3.1.3',
  'A student says the noble gases filled Mendeleev\'s gaps. Explain the error.',
  'Read the question. What filled his gaps?',
  [f'His gaps were filled by {GAP} elements, such as gallium and germanium.',f'The noble gases formed no {GAP}.',f'So they needed a new {GAP}.'],
  ['predicted','compounds','column','gaps','group 18'],
  ['predicted elements filled the gaps?','the noble gases formed no compounds?','a new column?'],
  'His gaps were filled by predicted elements, such as gallium and germanium. The noble gases formed no compounds. So they needed a new column.',
  ['Read the prompt aloud. Ask: what filled the gaps?','Compare with the sample. Reading §3.1.3: gallium and germanium, the predicted eka-aluminum and eka-silicon, filled two of his gaps (slide 9); germanium is a metalloid (slide 16); the noble gases formed no compounds and became a new column, group 18 (slide 10).'],
  '"the noble gases filled the gaps" (the blueprint\'s misconception 4: ' + MC[4] + ').'))
S.append(checkpoint('s23','Checkpoint 3','Objective 3.1.5',
  'A student says atomic mass rises every time atomic number does. Use argon and potassium to explain the error.',
  'Read the question. Which is heavier, argon or potassium?',
  [f'Argon is element 18 and potassium is element {GAP}.',f'But argon\'s mass, {GAP} u, is larger than potassium\'s, {GAP} u.',f'Potassium has fewer {GAP}, so the mass steps down.'],
  ['19','39.95','39.098','neutrons','protons'],
  ['the order by Z?','the masses?','neutrons explain the step?'],
  'Argon is element 18 and potassium is element 19. But argon\'s mass, 39.95 u, is larger than potassium\'s, 39.098 u. Potassium has fewer neutrons, so the mass steps down.',
  ['Read the prompt aloud. Ask: which comes first, and which is heavier?','Compare with the sample. Reading §3.1.5: argon-40 has 18 protons and 22 neutrons; potassium-39 has 19 protons and 20 neutrons (slides 17 and 18).'],
  '"mass always goes up" (the blueprint\'s misconception 3: ' + MC[3] + ').'))
# ---------- 24 predictions and exit ticket
def pa(p, n, letter, right, reason, lab):
    # the slide-4 stem is said, not shown: each answer card stays inside the 35-word budget with the hands-up line
    return f'''      <div class="card check done" id="{p}" data-label="{lab}" data-mode="none"><p class="tag">Question {n}</p><ol class="opts" data-lay="row"><li class="opt right"><b>{letter}</b><span>{right}</span></li></ol><p class="reason">{reason}</p></div>'''
SELF = ['gaps and predictions','Ga, Sc and Ge matched','argon and potassium','atomic number']
S.append(slide('s24','t-routine t-exit','Predictions and exit ticket','Exit ticket','Objectives 3.1.1 to 3.1.5',f'''    <div class="stack">
      <div class="phaseA" id="s24-A" data-label="answers">
        <div class="stack">
{pa('s24-p1',1,'C',QO1[2],'Atomic number came with Moseley\'s X-rays, 1913 to 1914.','answer 1')}
{pa('s24-p2',2,'A',QO2[0],'Four pairs step down, such as argon, 39.95 u, and potassium, 39.098 u.','answer 2')}
{pa('s24-p3',3,'B',QO3[1],'It has one valence electron like the alkali metals, but it is a nonmetal.','answer 3')}
        </div>
        <p class="handsup">Hands up if you predicted this.</p>
      </div>
      <div class="phaseB" id="s24-B" data-label="exit ticket">
        <div class="card prompt reg dq"><p>{DQ}</p></div>
        <ol class="rail"><li id="s24-r1">Claim</li><li id="s24-r2">Evidence</li><li id="s24-r3">Reasoning</li><li id="s24-r4">Self-check</li><li id="s24-r5">Sample</li></ol>
        <div class="rt-main">
          <div class="acc">
            <div class="card phase" id="s24-fr" data-label="claim"><p class="tag">Write</p><ol class="frames">
              <li id="s24-f1">Mendeleev\'s table was convincing because {GAP}.</li>
              <li id="s24-f2" data-label="evidence">Early chemists grouped elements by {GAP}. Mass order failed for pairs such as {GAP}.</li>
              <li id="s24-f3" data-label="reasoning">Moseley\'s X-ray data showed that {GAP}.</li>
            </ol>
            <p class="bank" id="s24-bank"><b>Word bank:</b> <span>atomic mass</span> <span>atomic number</span> <span>properties</span> <span>gap</span> <span>prediction</span></p><p class="bank" id="s24-bank2"><span>evidence</span> <span>inversion</span> <span>noble gases</span> <span>periodic law</span></p></div>
            <div class="card" id="s24-check" data-label="self-check"><p class="tag">Self-check: did you write</p><p class="chips">{''.join(f'<span class="chip"><span class="line">{c}</span></span>' for c in SELF)}</p></div>
            <div class="card reg" id="s24-sample" data-label="sample: claim and evidence"><p class="tag">Sample: claim and evidence</p><p>Mendeleev\'s table was convincing because its predictions came true. Germanium matched his gap. Early chemists grouped elements by mass and properties.</p></div>
            <div class="card reg" id="s24-sample2" data-label="sample: reasoning"><p class="tag">Sample: evidence and reasoning</p><p>Mass order failed for pairs such as argon and potassium. Moseley\'s X-ray data showed that atomic number sets the order.</p></div>
          </div>
          <div class="timer"></div>
        </div>
      </div>
    </div>''',
 'Predictions from slide 4 come back first; students check their letters. Each reason is the anticipation guide\'s own feedback, cut. Then the CER exit ticket on the driving question, which stays on screen throughout. '
 'The frames are the reading\'s own starters: claim "Mendeleev\'s table was convincing because"; evidence "Early chemists grouped elements by" and "Mass order failed for pairs such as"; reasoning "Moseley\'s X-ray data showed that". The bank is the reading\'s. Collect the exit tickets.',
 [dict(show=['s24-A','s24-p1'],note='Read question 1 again: how were the first periodic tables ordered? (The stems are said, not shown: the 35-word budget.) Answer 1: C, by atomic mass. Mendeleev and the chemists before him ordered elements by atomic mass; atomic number came with Moseley\'s X-ray work in 1913 and 1914 (slides 7, 8 and 11). Hands up if you predicted it. Compare with the counts from slide 4.'),
  dict(hide='s24-p1',show='s24-p2',note='Read question 2 again: does atomic mass rise every time atomic number rises by one? Answer 2: A, no, it steps down in a few places. Four pairs break the pattern, such as argon (39.95 u) and potassium (39.098 u) (slide 17).'),
  dict(hide='s24-p2',show='s24-p3',note='Read question 3 again: hydrogen is placed in group 1; is it an alkali metal? Answer 3: B, no, it is a nonmetal gas. It has one valence electron like the alkali metals, but it is a nonmetal (slide 16).'),
  dict(hide='s24-A',show=['s24-B','s24-fr','s24-f1'],cls={'s24-r1':'now'},note='Exit ticket on the driving question. Claim first: why was Mendeleev\'s table convincing?'),
  dict(show='s24-f2',cls={'s24-r1':'done','s24-r2':'now'},note='Evidence: what early chemists grouped by (slides 6 and 7), and the pairs where mass order failed (slides 10 to 12, 17 and 18).'),
  dict(show='s24-f3',cls={'s24-r2':'done','s24-r3':'now'},timer=180,label='write 3 min',note='Reasoning: Moseley\'s X-ray data (slide 11). Three minutes of writing.'),
  dict(show='s24-check',cls={'s24-r3':'done','s24-r4':'now'},note='Self-check with the four chips: gaps and predictions; gallium, scandium and germanium matched; argon and potassium; atomic number.'),
  dict(show='s24-sample',cls={'s24-r4':'done','s24-r5':'now'},note='Compare the claim and the evidence with the sample.'),
  dict(hide=['s24-fr','s24-check'],show='s24-sample2',note='Compare the evidence and the reasoning with the sample; the whole sample is on screen. Collect the tickets.')]))
# ---------- 25 rate your learning
T = [(a, b, c) for (a, b), c in zip(ICAN, ['slides 6 and 7','slides 8 and 9','slides 10 to 12','slides 15 and 16','slides 17 and 18'])]
def rt(a, b): return '\n'.join(f'        <li id="s25-t{k+1}"><span><b class="mono lbl">{x}</b> {y}</span><span class="rev small">Review: {z}</span></li>' for k, (x, y, z) in list(enumerate(T))[a:b])
S.append(slide('s25','t-routine','Rate your learning','Reflect','All objectives',f'''    <div class="scale lbl"><span>1 finger: not yet</span><span>2 fingers: almost</span><span>3 fingers: I can teach it</span></div>
    <div class="stack">
      <div id="s25-ra" data-label="targets, period 1">
      <ol class="rate">
{rt(0, 3)}
      </ol></div>
      <div id="s25-rb" data-label="targets, period 2">
      <ol class="rate">
{rt(3, 5)}
      </ol></div>
    </div>''',
 'Fingers 1 to 3 for each target. Students below 3 revisit the review slides named on the right, then the missions. The five targets come in two lists, period 1 and period 2 (the 35-word budget).',
 [dict(show='s25-ra',note='Explain the scale: 1 not yet, 2 almost, 3 I can teach it.')]+
 [dict(cls=dict([(f's25-t{j+1}','') for j in range(k)]+[(f's25-t{k+1}','now')]),label=f'target {k+1}',note=f'Fingers for target 3.1.{k+1}. Note who shows 1 and point to the review slides.') for k in range(3)]+
 [dict(hide='s25-ra',show='s25-rb',cls={'s25-t3':'','s25-t4':'now'},label='target 4',note='Fingers for target 3.1.4. Note who shows 1 and point to the review slides.'),
  dict(cls={'s25-t4':'','s25-t5':'now'},label='target 5',note='Fingers for target 3.1.5. Note who shows 1 and point to the review slides.')]))
# ---------- 26 next
S.append(slide('s26','t-summary tnext','Next','Next','Missions 3.1',f'''    <div class="mrow m3">
      <div class="mission card">{use('ic-hist','Icon: a magnifying glass over a question mark','',vb='0 0 160 120')}<b>History detective</b><span>5 cases</span></div>
      <div class="mission card">{use('ic-massz','Icon: a rising graph line with one step ringed','',vb='0 0 160 120')}<b>Mass or number?</b><span>6 cases</span></div>
      <div class="mission card">{use('ic-nav','Icon: a table grid with a pin on one cell','',vb='0 0 160 120')}<b>Table navigator</b><span>10 clues</span></div>
    </div>
    <div class="card"><p class="big">Next: Lesson 3.2 reads two trends in the table.</p><p class="chips"><span class="chip"><span>atomic radius</span></span><span class="chip"><span>ionization energy</span></span></p></div>''',
 'Missions for Lesson 3.1 (the missions page, missions-3-1.html): History detective (5 cases), Mass or number? (6 cases), Table navigator (10 clues). The reading\'s Next, cut to one line and two chips (the prose grade).',
 [dict(note='Point to the three missions. Next: Lesson 3.2 reads trends in atomic radius and ionization energy.')]))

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
json.dump({k: round(sum(v), 4) for k, v in TIMES.items()}, open(os.path.join(os.path.dirname(__file__), 'budget.json'), 'w'))
print('slides:', len(S), 'frames:', sum(len(v) for v in TIMES.values()))
