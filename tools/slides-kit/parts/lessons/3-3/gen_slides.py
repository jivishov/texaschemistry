# Generates slides.html: the 25 slides of Lesson 3.3, Electronegativity and reactivity (workshop/plan/3-3.md revision 2, section 5;
# brief 02, P2). Run by build.py 3 3. Helpers copied and adapted from parts/lessons/3-2/gen_slides.py (3.2's pattern, itself 3.1's) and
# eqline() from parts/lessons/8-6/gen_slides.py (here it also breaks right after an equation's arrow); lessons never import each other.
# Each animation is placed only in the rooms the scratch bench proved for its stage (gen_scratch.py ROOMS): the hook (comb); the launch
# with its caption band (water li, cs); the 52/48 concept split, t-concept cw (share; atom; ions); a wide concept slide's picture over its
# two-line caption band d1 (graph, ptable, water, halo); slide 12's t-summary with the table over its band (ptable ensum); slide 17's
# table as the slide's wide picture over the whole body in place of the model (ptable two, .pwide); slide 18's t-example w58 picture
# column (share hcl, water bemg). A card, a rule card, a prediction with no picture covers the picture area (pcover, the picture hidden),
# one card at a time, as 3.1 and 3.2 do; a check stands alone (pchk), its picture and cards hidden; the answer frame hides the question
# (3.2's pattern for the 35-word budget). A stage that moves (comb near, atom lose1, atom gain1) opens at rest on the frame before it and
# plays on the next press.
import json, os, re, html as H
OUT = os.path.join(os.path.dirname(__file__), 'slides.html')
def js(v): return json.dumps(v, ensure_ascii=False)
# minutes per frame (RULES 9: about 0.25 per reveal, a check and a rule card about a minute each, timers at least their minutes); each
# slide sums to the plan's minutes; budget.json holds the sums (period 1 41.75, period 2 46.5)
TIMES = {
 's01':[0.5], 's02':[0.25,0.75,0.5,0.5,0.5], 's03':[0.25,0.75,0.5,0.5,0.5,1.25], 's04':[0.5,0.75,0.75], 's05':[0.5,0.25,0.5,0.5,0.5,0.5,0.25],
 's06':[0.25,0.25,0.5,0.25,0.25,0.5,1.0,1.0,0.5], 's07':[0.25,0.25,0.5,0.25,0.25,0.25,1.0,1.0,0.5], 's08':[0.25,0.5,0.5,0.5,1.0,1.0,0.5],
 's09':[0.25,0.25,0.5,0.5,0.5,0.5,1.0,1.0,0.25], 's10':[0.25,0.25,0.5,0.25,0.25,0.25,0.25,1.0,1.0,0.5],
 's11':[0.25,0.25,0.5,0.25,0.25,0.5,0.25,0.25,1.0,1.0,0.25], 's12':[0.5,0.5,2.0],
 's13':[0.25,1.5,0.25,0.25,0.25], 's14':[0.25,0.5,0.25,0.5,0.75,1.0,1.0,0.25], 's15':[0.25,0.25,0.5,0.25,0.25,0.25,0.25,0.25,1.0,1.0,0.5],
 's16':[0.25,0.25,0.25,0.25,0.25,0.25,0.25,0.25,0.25,1.0,1.0,0.5], 's17':[0.25,0.25,0.5,0.25,0.25,0.25,0.5,1.0,1.0,0.5],
 's18':[0.25,0.5,0.25,0.5,0.25,0.25,4.0,0.5,0.25,0.25],
 's19':[0.5,0.1,0.1,0.1,0.1,0.1], 's20':[0.2,0.5,1,1.5,0.025,0.025], 's21':[0.2,0.5,1,1.5,0.025,0.025], 's22':[0.2,0.5,1,1.5,0.025,0.025],
 's23':[0.5,0.25,0.25,0.5,0.25,3,0.25,0.25,0.25], 's24':[0.3,0.3,0.3,0.3,0.3], 's25':[0.5]}
LASTCUE = {}
def frames(sid, fr):
    assert len(TIMES[sid]) == len(fr), (sid, len(TIMES[sid]), len(fr))
    for f, t in zip(fr, TIMES[sid]): f['t'] = t
    if sid in LASTCUE: fr[-1]['cue'] = LASTCUE[sid]
    # the runtime's cue names the next frame by its first shown block's data-label: containers (hosts, bands, covers) go after the block
    # the frame is about
    for f in fr:
        if isinstance(f.get('show'), list):
            f['show'] = sorted(f['show'], key=lambda i: bool(re.search(r'-(sim2?|row[a-z]?|cv\d?|cq|tk|pw)$', i)))
    rows = ['{' + ','.join(f"{k}:{js(f[k])}" for k in ['show','hide','stage','cls','timer','focus','label','cue','t','note'] if k in f) + '}' for f in fr]
    return f"<script>Deck.frames('{sid}',[\n    " + ',\n    '.join(rows) + "\n  ]);</script>"
# a quantity never breaks across lines on screen: a number and its unit joined with a non-breaking space (3.3's units: pm, kJ/mol, kJ),
# and a step of arithmetic kept with its number
def nb_text(t):
    t = re.sub(r'(\d\.?) (pm|kJ/mol|kJ|cm|m|mm|protons|inner)(?![\w/³])', r'\1&nbsp;\2', t)
    t = re.sub(r'(\S) ([÷×−+]) (\d)', r'\1&nbsp;\2&nbsp;\3', t)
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
# a working on screen breaks only right after its "=" or, in an equation, right after its arrow (8.6's eqline and EQ in one): each piece
# up to and with its "=" or "→" a no-wrap span
def eqline(s):
    parts = re.split(r'(?<= [=→]) ', s)
    return ' '.join(f'<span class="nw">{p}</span>' for p in parts)
def slide(sid, cls, title, sec, ref, body, notes, fr):
    per = '1' if int(sid[1:]) <= 12 else '2'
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
    # every option list one row (col False) or stacked (col True); fb: one feedback line per option (the right one is its reason)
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
    return f'{right} is right: {reason} ' + ' '.join(f'{l} ({o}): {f}' for l, o, f in wrong)
def band(bid, cls, caps=()):
    cs = ''.join(f'\n      <p class="caprow{(" " + c) if c else ""}" id="{i}" data-label={js(lab)}{z}>{t}</p>' for i, t, lab, c, z in caps)
    return f'''    <div class="ptrow rows {cls}" id="{bid}" data-label="caption"><div class="stack">{cs}\n    </div></div>'''
def caps(p, rows, start=0):
    return [(f'{p}-p{k+start}', r[0], r[1], r[2] if len(r) > 2 else '', ' data-zoom="none"' if len(r) > 3 and r[3] == 'nozoom' else '') for k, r in enumerate(rows)]
def cover(i, inner, lab, cls='pcover'):
    return f'    <div class="{cls}" id="{i}" data-label="{lab}">{inner}</div>'
def rulecard(i, lines, tag='Rule', cls=''):
    return f'<div class="card rule reg{(" " + cls) if cls else ""}" id="{i}" data-label="rule"><p class="tag">{tag}</p>' + ''.join(f'<p class="big">{t}</p>' for t in lines) + '</div>'
def lines(i, tag, ls, lab, cls=''):
    return f'<div class="card lines{(" " + cls) if cls else ""}" id="{i}" data-label="{lab}"><p class="tag">{tag}</p>' + ''.join(f'<p>{t}</p>' for t in ls) + '</div>'
# the right column of a 52/48 slide: the frame's caption lines in a card, one at a time (a .stack)
def capcard(cid, rows):
    ps = ''.join(f'\n        <p class="cap" id="{cid}-l{k}" data-label={js(l)}>{t}</p>' for k, (t, l) in enumerate(rows))
    return f'      <div class="card capcard" id="{cid}" data-label="caption"><div class="stack">{ps}\n      </div></div>'
GAP = '<span class="gap"></span>'
def chips(xs): return '<p class="chips">' + ''.join(f'<span class="chip"><span>{c}</span></span>' for c in xs) + '</p>'
def bank(xs): return '<p class="bank"><b>Word bank:</b> ' + ' '.join(f'<span>{b}</span>' for b in xs) + '</p>'
# ion charges and the electron in HTML: Na⁺, Mg⁺, Mg²⁺, Cl⁻, e⁻
def SUP(s): return s.replace('²⁺', '<sup>2+</sup>').replace('⁺', '<sup>+</sup>').replace('⁻', '<sup>−</sup>')
# the word and mission icons (lesson sprite, new): the shared pair --an, the pull --eng, the nucleus --e, water --h2o, the tubes --glass
SPRITE = '''<svg class="sprite" aria-hidden="true" style="position:absolute;width:0;height:0;overflow:hidden"><defs>
<symbol id="ic-next" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M48 30v40l32-20Z" class="f-acc"/></symbol>
<symbol id="ic-back" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M72 30v40L40 50Z" class="f-acc"/></symbol>
<symbol id="ic-blank" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><rect x="34" y="30" width="52" height="34" rx="4" class="f-ink"/><path d="M52 74h16" class="k-ink" stroke-width="5" stroke-linecap="round"/></symbol>
<symbol id="ic-start" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M30 34v-8h10M90 34v-8H80M30 66v8h10M90 66v8H80" fill="none" class="k-acc" stroke-width="5" stroke-linecap="round"/><path d="M52 38v24l20-12Z" class="f-acc"/></symbol>
<symbol id="ic-bond" viewBox="0 0 160 120"><circle cx="56" cy="60" r="40" class="f-shield"/><circle cx="104" cy="60" r="40" class="f-shield"/><circle cx="56" cy="60" r="10" class="f-ens k-e" stroke-width="3"/><circle cx="104" cy="60" r="10" class="f-ens k-e" stroke-width="3"/><circle cx="80" cy="48" r="9" class="f-an"/><circle cx="80" cy="72" r="9" class="f-an"/><path d="M75 48h10M75 72h10" class="k-card" stroke-width="3"/></symbol>
<symbol id="ic-eng" viewBox="0 0 160 120"><circle cx="48" cy="60" r="12" class="f-ens k-e" stroke-width="3"/><circle cx="118" cy="60" r="11" class="f-an"/><path d="M113 60h10" class="k-card" stroke-width="3"/><path d="M100 60H72" class="k-eng" stroke-width="6"/><path d="M74 48L60 60l14 12Z" class="f-eng"/></symbol>
<symbol id="ic-pauling" viewBox="0 0 160 120"><path d="M16 84h128" class="k-ink" stroke-width="4"/><path d="M16 74v20M48 78v12M80 74v20M112 78v12M144 74v20" class="k-ink" stroke-width="4"/><circle cx="16" cy="44" r="9" class="f-eng"/><circle cx="56" cy="36" r="9" class="f-eng"/><circle cx="96" cy="30" r="9" class="f-eng"/><circle cx="136" cy="22" r="9" class="f-eng"/></symbol>
<symbol id="ic-react" viewBox="0 0 160 120"><path d="M42 20v80h76V20" fill="none" class="k-glass" stroke-width="5"/><rect x="45" y="48" width="70" height="50" class="f-h2o"/><rect x="66" y="40" width="28" height="16" rx="6" class="f-metal k-muted" stroke-width="2"/><circle cx="70" cy="70" r="5" class="f-card k-glass" stroke-width="2"/><circle cx="90" cy="80" r="6" class="f-card k-glass" stroke-width="2"/><circle cx="80" cy="64" r="4" class="f-card k-glass" stroke-width="2"/></symbol>
<symbol id="ic-ions" viewBox="0 0 160 120"><circle cx="48" cy="60" r="30" class="f-ens k-e" stroke-width="4"/><path d="M34 60h28M48 46v28" class="k-e" stroke-width="6" stroke-linecap="round"/><circle cx="114" cy="60" r="30" class="f-shield k-an" stroke-width="4"/><path d="M100 60h28" class="k-an" stroke-width="6" stroke-linecap="round"/></symbol>
<symbol id="ic-ie2" viewBox="0 0 160 120"><path d="M14 30h60" class="k-ien" stroke-width="16"/><path d="M14 62h120" class="k-ien" stroke-width="16"/><path d="M15 54h118v16H15Z" class="f-ien2"/><path d="M14 96h146" class="k-ink" stroke-width="4"/><circle cx="148" cy="24" r="10" class="f-an"/><path d="M143 24h10" class="k-card" stroke-width="3"/></symbol>
<symbol id="ic-disp" viewBox="0 0 160 120"><path d="M34 14v72a14 14 0 0 0 28 0V14" fill="none" class="k-glass" stroke-width="4"/><path d="M36 54h24v32a12 12 0 0 1-24 0Z" class="f-h2o"/><path d="M98 14v72a14 14 0 0 0 28 0V14" fill="none" class="k-glass" stroke-width="4"/><path d="M100 54h24v32a12 12 0 0 1-24 0Z" class="f-brw"/><path d="M68 52h22" class="k-ink" stroke-width="5"/><path d="M88 44l12 8-12 8Z" class="f-ink"/></symbol>
<symbol id="ic-halide" viewBox="0 0 160 120"><circle cx="72" cy="60" r="40" fill="none" class="k-rad" stroke-width="3" stroke-dasharray="8 6"/><circle cx="72" cy="60" r="13" class="f-ens k-e" stroke-width="3"/><circle cx="112" cy="60" r="10" class="f-an"/><path d="M107 60h10" class="k-card" stroke-width="3"/><path d="M134 34h18" class="k-an" stroke-width="5" stroke-linecap="round"/></symbol>
<symbol id="ic-pull" viewBox="0 0 160 120"><circle cx="48" cy="60" r="36" class="f-shield"/><circle cx="112" cy="60" r="36" class="f-shield"/><circle cx="48" cy="60" r="9" class="f-ens k-e" stroke-width="3"/><circle cx="112" cy="60" r="9" class="f-ens k-e" stroke-width="3"/><circle cx="92" cy="60" r="9" class="f-an"/><path d="M87 60h10" class="k-card" stroke-width="3"/><path d="M80 98h32" class="k-eng" stroke-width="5"/><path d="M110 90l12 8-12 8Z" class="f-eng"/></symbol>
<symbol id="ic-water" viewBox="0 0 160 120"><path d="M20 22v76h52V22M88 22v76h52V22" fill="none" class="k-glass" stroke-width="4"/><rect x="22" y="50" width="48" height="46" class="f-h2o"/><rect x="90" y="50" width="48" height="46" class="f-h2o"/><rect x="36" y="44" width="20" height="12" rx="5" class="f-metal k-muted" stroke-width="2"/><rect x="104" y="84" width="20" height="12" rx="5" class="f-metal k-muted" stroke-width="2"/><circle cx="114" cy="72" r="5" class="f-card k-glass" stroke-width="2"/><circle cx="120" cy="60" r="4" class="f-card k-glass" stroke-width="2"/></symbol>
<symbol id="ic-tubes" viewBox="0 0 160 120"><path d="M26 14v70a12 12 0 0 0 24 0V14M68 14v70a12 12 0 0 0 24 0V14M110 14v70a12 12 0 0 0 24 0V14" fill="none" class="k-glass" stroke-width="4"/><path d="M28 56h20v28a10 10 0 0 1-20 0Z" class="f-clw"/><path d="M70 56h20v28a10 10 0 0 1-20 0Z" class="f-brw"/><path d="M112 56h20v28a10 10 0 0 1-20 0Z" class="f-iw"/></symbol>
</defs></svg>'''

S = []
DQ = 'Why does reactivity increase down the metal groups but up the halogen group?'
DQLONG = ('"Same group, very different reactions: lithium fizzes gently in water and cesium explodes, while fluorine is the most reactive halogen. '
          'Why does reactivity increase down the metal groups but up the halogen group?"')
# the blueprint's six misconceptions of Lesson 3.3, in its words (the lesson sheet), and the reading's three
MC = {1: '"Electronegativity and ionization energy are the same thing."', 2: '"The noble gases have the highest electronegativity."',
      3: '"More protons always pull harder on bonding electrons."', 4: '"Heavier metals react faster because they are heavy."',
      5: '"Magnesium reacts faster than sodium because it has more protons."', 6: '"Halogens grow more reactive down the group, like the metals."',
      'heat': '"Faster means more heat."', 'fail': '"No reaction means the test failed."', 'float': '"Floating shows reactivity."'}
SAFETY = 'Do not perform the alkali metal or halogen reactions in class. Show a short video from a trusted source.'
MODEL = 'The model carries "Model, not a picture: the outer circle is to scale; the inner levels are not." (drawn on the picture): the nucleus is enlarged, the inner levels evenly spaced, the outer circle to scale.'
GRAPHCAP = 'The graph carries its source line, "Source: Pauling scale (Allred 1961). No unit.", and "Lines guide the eye between real data points." (drawn on the picture); a gap is a missing value, not a zero.'
WATERCAP = 'The beakers carry "Illustration of reported observations. Shown in class by video only." (drawn on the picture).'
HALOCAP = 'The tubes carry "Illustration of results reported by RSC Education. Shown in class by video only." (drawn on the picture).'
IONCAP = 'The ion model carries "Model: energy levels are schematic. Both bars share one scale, in kJ/mol." (drawn on the picture).'
SHARECAP = 'The molecule carries "Model, not a picture." (drawn on the picture): two overlapping clouds with a halfway tick, not to scale.'
# ---------- 1 cover
S.append(slide('s01','t-cover','Electronegativity and reactivity','Lesson 3.3','Reading §3.3',f'''    <div class="card dq reg"><p class="tag">Driving question</p><p>{DQ}</p><p class="dqsub">Some metals fizz in water. Some explode. We find the pattern, then explain it.</p></div>
    <div class="r800">
      <div class="key">{use('ic-next','Next button')}<b>Next</b><span>next step</span></div>
      <div class="key">{use('ic-back','Back button')}<b>Back</b><span>one step back</span></div>
      <div class="key">{use('ic-blank','Blank button')}<b>Blank</b><span>zoom part by part<br>twice fast: blank</span></div>
      <div class="key">{use('ic-start','Start button')}<b>Start</b><span>full screen</span></div>
    </div>''',
 '<b>Driving question.</b> The slides carry the reading\'s question; the line under it is the plan\'s. The blueprint\'s form: ' + DQLONG + ' Slide 3 shows lithium and cesium in water; slides 6 to 17 answer it; the exit ticket (slide 23) argues it. '
 '<b>Order.</b> 3.1 the table; 3.2 radius and ionization energy; 3.3 electronegativity and reactivity; 3.4 families; then the Unit 3 case file. '
 '<b>Model.</b> This deck uses Lesson 3.2\'s model (nuclear charge, energy levels, shielding) and Unit 2\'s ions. '
 '<b>Periods.</b> Period 1 (slides 1 to 12): electronegativity, the pull in a bond, its graph, its table and the model; metals in water and why they react faster down a group (3.3.1 and 3.3.2). '
 'Period 2 (slides 13 to 25): two electrons cost more; halogens and displacement; why halogens react faster up the group; I do, we do, you do; checkpoints and the exit ticket (3.3.3 and 3.3.4, with 3.3.1 and 3.3.2 retrieved). '
 '<b>No reaction in class.</b> The water and halogen reactions are shown only by short videos from a trusted source (slides 3, 10 and 16). Safety: ' + SAFETY + ' '
 '<b>Bonds.</b> One shared pair is shown; Unit 4 explains bonds. '
 '<b>Models and illustrations.</b> The atom drawings are models: "Model, not a picture." The beakers and tubes are illustrations of reported observations. Missing values are gaps, never zeros. Reactivity has no number: only observation words and an order. '
 '<b>The Unit 3 color code</b> (3.1\'s and 3.2\'s, legend on slide 5) with 3.3\'s addition: electronegativity olive (--eng), with no unit; a second ionization energy is a lighter magenta bar, always labeled "second". '
 '<b>Honors.</b> The reading\'s Honors box is in slide 17\'s notes only: never on screen, never assessed. '
 '<b>Sources.</b> OpenStax Chemistry 2e 6.5; Pauling electronegativities (Allred 1961); NIST Atomic Spectra Database (ionization energies, rounded to whole kJ/mol); Cordero and others (2008), covalent radii; RSC Education (the metals in water, the halogen displacements). '
 '<b>Clicker.</b> Logitech R800: Next = PageDown, Back = PageUp (while zoomed: exit the zoom), Start/stop = F5 then Escape, Blank = period. Blank zooms one part of the slide per press, animation first; '
 'the press after the last part exits; two fast presses on an unzoomed slide blank the screen. Mouse: click an option to mark it right or wrong; click the slide number or the section label for the slide list. '
 'Laptop: N notes, O overview, T theme, Ctrl+P run-sheet.',
 [dict(note='Two periods. Read the driving question aloud; students copy it. Show the four clicker buttons once, so a zoom or a blank screen is on purpose.')]))
# ---------- 2 hook: close or far? (an everyday model; no chemistry)
HL = [('Pull a plastic comb through dry hair. Now it carries a charge.', None),
      ('Hold the comb far above bits of paper, then close. When do they jump?', 'predict'),
      ('Far away, the bits stay still.', 'far away'),
      ('Close in, the bits jump up and cling.', 'close in')]
S.append(slide('s02','t-hook','Close or far?','Hook','Reading §3.3.1 (an everyday model)',f'''    {sim('s02-sim','comb','A plastic comb with its teeth pointing down, held level far above small bits of paper on a table top, the chip far; then the comb lowered until its tooth tips are just above the table, five bits risen to cling to the tooth tips and four still on the table, the chip close.')}
    <div class="stack card band" id="s02-band">
''' + '\n'.join(f'      <p class="line" id="s02-l{k}"{(" data-label=" + js(l)) if l else ""}>{t}</p>' for k, (t, l) in enumerate(HL)) + '''
      <div class="anl" id="s02-an" data-label="an everyday model"><p class="tag">An everyday model</p><p class="anlt">Same comb, same charge. Only the distance changed. A pull gets weaker with distance.</p></div>
    </div>''',
 'No chemistry yet: an everyday model. Every student can answer. Rubbing gives the comb a charge; the charge pulls on the paper bits, and the pull is strong only close by. '
 'Slides 6, 9, 11 and 17 come back to "a pull gets weaker with distance" (the thread of this lesson). Collect ideas; do not judge.',
 [dict(show='s02-l0',stage='s02-sim:far',focus='s02-sim',note='Pull a plastic comb through dry hair: now it carries a charge. The picture shows the comb held far above bits of paper.'),
  dict(hide='s02-l0',show='s02-l1',note='Prediction: hold the comb far above bits of paper, then close. When do they jump? Hands up for far, then for close. Count; do not judge.'),
  dict(hide='s02-l1',show='s02-l2',note='Far away, the bits stay still. The comb has its charge, but nothing moves.'),
  dict(hide='s02-l2',show='s02-l3',stage='s02-sim:near',note='Close in, the bits jump up and cling to the tooth tips. The prediction\'s answer: only close by.'),
  dict(hide='s02-l3',show='s02-an',note='An everyday model: same comb, same charge; only the distance changed. A pull gets weaker with distance. Slides 6, 9, 11 and 17 come back to it.')]))
# ---------- 3 launch: same group, very different
LL = [('Lithium is a soft metal in group 1. In water, it fizzes gently.', None),
      ('Cesium is lower in group 1. What will it do in water?', 'predict'),
      ('Cesium explodes. In class, we watch these reactions only on video.', 'cesium'),
      ('Chlorine kills germs in pools. Iodine cleans cuts. Both are in group 17.', 'group 17')]
S.append(slide('s03','t-launch','Same group, very different','Launch','Reading §3.3 opener',f'''    {sim('s03-sim','water','An illustration of a beaker of cold water with a small piece of lithium floating at the surface and a few bubbles, the words fizzes gently; then a second beaker with cesium on the bottom and spray lines bursting above the rim, the beaker intact, the word explodes.')}
    <div class="card band fband" id="s03-band"><div class="stack">
''' + '\n'.join(f'      <p class="line" id="s03-l{k}"{(" data-label=" + js(l)) if l else ""}>{t}</p>' for k, (t, l) in enumerate(LL)) + f'''
    </div></div>
    <div class="card dq" id="s03-dq" data-label="driving question"><p>{DQ}</p></div>
    <div class="qrow" id="s03-st" data-label="write 60 s"><ol class="frames"><li>I think reactivity changes down a group because {GAP}.</li></ol><div class="timer"></div></div>''',
 'The reading\'s opener: lithium fizzes gently, cesium explodes, chlorine in pools and iodine on cuts. ' + WATERCAP + ' '
 '<b>Safety.</b> ' + SAFETY + ' Show the short video here (the blueprint\'s first video). '
 'Collect predictions by a show of hands. Listen for "heavier metals react faster because they are heavy" (the blueprint\'s misconception 4: ' + MC[4] + '). Do not resolve the question: slide 11 explains the metals, slide 17 the halogens.',
 [dict(show='s03-l0',stage='s03-sim:li',focus='s03-sim',note='Lithium is a soft metal in group 1. In water, it fizzes gently. The picture is an illustration of what is reported.'),
  dict(hide='s03-l0',show='s03-l1',note='Prediction: cesium is lower in group 1. What will it do in water? Hands up for "less", "the same", "more". Listen for "heavier, so faster" (misconception 4).'),
  dict(hide='s03-l1',show='s03-l2',stage='s03-sim:cs',note='Cesium explodes. In class, we watch these reactions only on video: show the short video now. ' + SAFETY),
  dict(hide='s03-l2',show='s03-l3',note='Chlorine kills germs in pools. Iodine cleans cuts. Both are in group 17, the halogens.'),
  dict(hide=['s03-sim','s03-band'],show='s03-dq',note='Read the driving question. Students copy it at the top of the notebook page.'),
  dict(show='s03-st',timer=60,note='Sixty seconds with the starter. Collect two answers; do not correct. Slide 11 explains the metals, slide 17 the halogens; the exit ticket (slide 23) returns to it.')]))
# ---------- 4 predict now (the reading's anticipation guide ag1, ag2 and ag4 as A, B or C; plan call 10)
def pq(p, n, q, opts, lab, row=False):
    o = ''.join(f'<li class="opt"><b>{l}</b><span>{t}</span></li>' for l, t in zip('ABC', opts))
    return f'      <div class="card check" id="{p}" data-label="{lab}" data-mode="pick"><p class="tag">Question {n}</p><p class="q">{q}</p><ol class="opts{"" if row else " col1"}" data-lay="{"row" if row else "col"}">{o}</ol></div>'
Q1 = 'Which element pulls hardest on shared electrons in a bond?'
Q2 = 'An atom\'s pull in a bond is given as a number. What is its unit?'
Q3 = 'Which metal reacts with cold water more slowly?'
QO1 = ['Cesium, the largest atom','Neon, a noble gas','Fluorine, a halogen']
QO2 = ['kJ/mol, like ionization energy','No unit','pm, like atomic radius']
QO3 = ['Magnesium','Sodium','Neither: the same rate']
S.append(slide('s04','t-routine pn','Predict now','Predict','Reading §3.3 Before you read',f'''    <div class="card prompt"><p>A = 1 finger, B = 2, C = 3.</p></div>
    <div class="pnq">
      <div class="stack top">
{pq('s04-q1',1,Q1,QO1,'question 1')}
{pq('s04-q2',2,Q2,QO2,'question 2')}
{pq('s04-q3',3,Q3,QO3,'question 3',row=True)}
      </div>
    </div>''',
 'No answers on this slide. Students keep their letters; slide 23 returns all three answers. The questions are the reading\'s anticipation guide statements ag1, ag2 and ag4 as A, B or C. '
 'ag3 (metals slower down group 1) and ag5 (halogens more reactive down group 17) are left out: the driving question on the cover states both directions (plan call 10).',
 [dict(show='s04-q1',note='Hands up: one finger A, two B, three C. Count and write the counts on the board. Do not react. A mouse click on an option only highlights it; there is no grading on this slide. Listen for "neon, a noble gas" (misconception 2: ' + MC[2] + ').'),
  dict(hide='s04-q1',show='s04-q2',note='Count hands. Listen for "kJ/mol, like ionization energy" (misconception 1: ' + MC[1] + ').'),
  dict(hide='s04-q2',show='s04-q3',note='Count hands. Keep the counts for slide 23.')]))
# ---------- 5 targets and words
GL = {'chemical bond':'enlace químico','electronegativity':'electronegatividad','Pauling scale':'escala de Pauling','reactivity':'reactividad','cation':'catión','anion':'anión',
      'second ionization energy':'segunda energía de ionización','displacement reaction':'reacción de desplazamiento','halide ion':'ion haluro'}
W = [('ic-bond','chemical bond',GL['chemical bond'],'a strong pull that holds atoms together'),
     ('ic-eng','electronegativity',GL['electronegativity'],'how strongly an atom in a bond pulls on shared electrons'),
     ('ic-pauling','Pauling scale',GL['Pauling scale'],'the usual scale of these values; it has no unit'),
     ('ic-react','reactivity',GL['reactivity'],'how easily a substance reacts, judged from what we see'),
     ('ic-ions','cation, anion',GL['cation'] + ', ' + GL['anion'],'a cation is a positive ion; an anion is a negative ion'),
     ('ic-ie2','second ionization energy',GL['second ionization energy'],'the energy to take a second electron from each 1+ ion'),
     ('ic-disp','displacement reaction',GL['displacement reaction'],'a more reactive element takes the place of a weaker one'),
     ('ic-halide','halide ion',GL['halide ion'],'the 1− ion of a halogen, such as chloride, Cl⁻')]
WIC = {'ic-bond':'two overlapping atoms sharing a pair of electrons','ic-eng':'a nucleus pulling an electron with an arrow','ic-pauling':'a scale with four points rising, no unit',
       'ic-react':'a beaker of water with a metal piece and bubbles','ic-ions':'a positive ion and a negative ion','ic-ie2':'two bars, the second longer, and an electron leaving',
       'ic-disp':'a colorless tube and a colored tube with an arrow between','ic-halide':'an atom with one extra electron and a minus sign'}
wcs = [f'        <div class="wcard" id="s05-w{k+1}">{use(i,"Icon: "+WIC[i],vb="0 0 160 120")}<p class="t">{t} <span class="es">({es})</span></p><p class="m">{SUP(m)}</p></div>' for k,(i,t,es,m) in enumerate(W)]
ICAN = [('3.3.1','describe the pull of atoms on shared electrons, and its trends.'),('3.3.2','explain why metals react faster down groups 1 and 2.'),
        ('3.3.3','explain why magnesium reacts more slowly than sodium.'),('3.3.4','explain why halogens react faster up group 17.')]
SW = {'nuc':'<svg class="sw" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="16" class="f-ens k-e" stroke-width="3"/></svg>',
      'el':'<svg class="sw" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="14" class="f-an"/><path d="M13 20h14" class="k-card" stroke-width="4"/></svg>',
      'band':'<svg class="sw" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17" class="f-shield k-muted" stroke-width="2"/></svg>',
      'ramp':'<span class="rampbar eng" aria-hidden="true"></span>','plain':'<span class="plaincell" aria-hidden="true"></span>'}
LEG = [('Quantities', '<span class="chip z"><span>atomic number (protons)</span></span><span class="chip rad"><span>atomic radius (pm)</span></span><span class="chip ien"><span>first ionization energy (kJ/mol)</span></span><span class="chip eng"><span>electronegativity</span></span><span class="chip ien2"><span>second ionization energy</span></span>'),
       ('Atom model', f'<span class="chip sw2">{SW["nuc"]}<span>+ nucleus</span></span><span class="chip sw2">{SW["el"]}<span>− electron</span></span><span class="chip sw2">{SW["band"]}<span>inner electrons: shielding</span></span>'),
       ('Table colors', f'<span class="chip sw2">{SW["ramp"]}<span>low to high</span></span><span class="chip sw2">{SW["plain"]}<span>no value in this data set</span></span>')]
S.append(slide('s05','t-words','Targets and words','Targets','Reading §3.3 Vocabulary',f'''    <div class="stack">
      <div class="card" id="s05-ican" data-label="targets, period 1"><p class="tag">I can (period 1)</p><ul class="ican">
''' + '\n'.join(f'        <li><b>{a}</b><span>{b}</span></li>' for a, b in ICAN[:2]) + '</ul></div>\n' + '''      <div class="card" id="s05-ican2" data-label="targets, period 2"><p class="tag">I can (period 2)</p><ul class="ican">
''' + '\n'.join(f'        <li><b>{a}</b><span>{b}</span></li>' for a, b in ICAN[2:]) + '</ul></div>\n' + '\n'.join(f'''      <div class="words w2" id="s05-w{chr(97+k)}" data-label="words {2*k+1} and {2*k+2}">
{chr(10).join(wcs[2*k:2*k+2])}
      </div>''' for k in range(4)) + '\n      <div class="card u3leg" id="s05-leg" data-label="color code"><p class="tag">The Unit 3 color code</p>' + ''.join(f'<div class="legrow"><p class="lbl">{a}</p><div class="chips">{b}</div></div>' for a, b in LEG) + '''</div>
    </div>''',
 'The four targets of Lesson 3.3. Spanish cognates from the unit glossary (GLOSS). The meanings are the glossary\'s, cut to 14 words or fewer; none answers a later prediction: the electronegativity and Pauling cards name no element, the displacement card names no halogen, the second ionization energy card gives no number (plan call 12). '
 'The Unit 3 color code: 3.1\'s and 3.2\'s, with 3.3\'s addition. Atomic number violet, atomic radius cyan, first ionization energy magenta, electronegativity olive (no unit), second ionization energy a lighter magenta bar; the nucleus a violet disc, an electron a blue disc with a minus sign, the inner electrons a gray band; a table colored by a value: stronger color, higher value; plain cells have no value. Every color comes with its words.',
 [dict(show='s05-ican',note='Read the targets of period 1. Students copy 3.3.1 and 3.3.2. They rate themselves on slide 24.'),
  dict(hide='s05-ican',show='s05-ican2',note='Read the targets of period 2. Students copy 3.3.3 and 3.3.4.'),
  dict(hide='s05-ican2',show='s05-wa',note='Choral reading: English term, then the Spanish cognate. Chemical bond (enlace químico): a strong pull that holds atoms together; Unit 4 explains bonds. Electronegativity (electronegatividad): how strongly an atom in a bond pulls on shared electrons.'),
  dict(hide='s05-wa',show='s05-wb',note='Pauling scale (escala de Pauling): the usual scale of these values; it has no unit (Predict now Q2). Reactivity (reactividad): how easily a substance reacts, judged from what we see.'),
  dict(hide='s05-wb',show='s05-wc',note='Cation and anion (catión, anión): a cation is a positive ion, an anion a negative ion (Unit 2). Second ionization energy (segunda energía de ionización): the energy to take a second electron from each 1+ ion.'),
  dict(hide='s05-wc',show='s05-wd',note='Displacement reaction (reacción de desplazamiento): a more reactive element takes the place of a weaker one. Halide ion (ion haluro): the 1− ion of a halogen, such as chloride, Cl⁻.'),
  dict(hide='s05-wd',show='s05-leg',note='The Unit 3 color code, with 3.3\'s addition. Quantities: atomic number violet, atomic radius cyan, first ionization energy magenta, electronegativity olive, second ionization energy a lighter magenta bar. The atom model: the nucleus, an electron with its minus sign, the gray shield band. Table colors: low to high; plain cells have no value in this data set.')]))
# ---------- 6 how strongly does an atom pull? (52/48: the molecule left, the captions right; the cards, the rule card and the check over the body)
C6 = [('Two atoms can share a pair of electrons. Both nuclei pull on it.', 'shared pair'),
      ('Hydrogen and fluorine share a pair of electrons. Which nucleus will pull it closer?', 'predict'),
      ('The pair sits closer to fluorine. Fluorine pulls harder.', 'closer to fluorine'),
      ('H 2.20 and F 3.98. The higher value pulls the pair closer.', 'the values'),
      (eqline('3.98 − 2.20 = 1.78.') + ' The difference has no unit either.', 'the difference')]
S.append(slide('s06','t-concept cw','How strongly does an atom pull?','Electronegativity','Reading §3.3.1',f'''    {sim('s06-sim','share','A model of hydrogen fluoride: two overlapping soft clouds, the hydrogen nucleus plus 1 and the fluorine nucleus plus 9, a halfway tick between them and a shared pair of two electrons at the tick; then the pair moved closer to fluorine with pull arrows, fluorine\'s thicker; then the values 2.20 under hydrogen and 3.98 under fluorine; then a bracket from the halfway tick to the pair.')}
    <div class="col acc">
{capcard('s06-cap', C6)}
    </div>
{cover('s06-cv0',card('s06-c0','Bonds','In many substances, atoms are joined by bonds.','bonds'),'card')}
{cover('s06-cv',rulecard('s06-rule',['Electronegativity is how strongly an atom in a bond pulls on shared electrons.','On the Pauling scale it has no unit.','Fluorine is highest, 3.98.']),'rule')}
{cover('s06-cq',check('s06','What does electronegativity describe?',['The energy to remove an electron from a lone gas atom','How fast an element reacts with water','How strongly an atom in a bond pulls on shared electrons'],True,'C. A bonded atom\'s pull.','C',
  ['That is ionization energy. It is measured on lone gas atoms.','That is reactivity, judged from what we see.','Right. It is the pull of a bonded atom on a shared pair.']),'check','pcover pchk')}''',
 'The reading\'s §3.3.1 and its illustration of hydrogen fluoride. Ionization energy is about one atom alone; in most substances atoms are joined by bonds; in many bonds two atoms share a pair of electrons, and both nuclei pull on the pair. Unit 4 explains bonds. ' + SHARECAP + ' '
 'Linus Pauling made the most used scale in 1932; most of its values were recalculated from newer measurements in 1961. The noble gases have no value in this data set: helium, neon and argon form no compounds under ordinary conditions. '
 'The reading\'s Watch (§3.3.1), worked aloud: fluorine 3.98, hydrogen 2.20; fluorine\'s value is higher, so it pulls the shared pair toward itself; 3.98 − 2.20 = 1.78, and the difference has no unit either. '
 'Predict now Q1 and Q2 are answered on the rule card (revisited on slide 23). Listen for "the noble gases pull hardest" (misconception 2: ' + MC[2] + ').',
 [dict(show=['s06-cv0','s06-c0'],note='In many substances, atoms are joined by bonds. Unit 4 explains bonds; today we look at one shared pair.'),
  dict(hide='s06-cv0',show=['s06-sim','s06-cap','s06-cap-l0'],stage='s06-sim:pair',focus='s06-sim',note='Two atoms can share a pair of electrons; both nuclei pull on it. The pair sits at the halfway tick for now. ' + SHARECAP),
  dict(hide='s06-cap-l0',show='s06-cap-l1',note='Prediction: hydrogen and fluorine share a pair of electrons. Which nucleus will pull it closer? Hands up for hydrogen, then fluorine. Count.'),
  dict(hide='s06-cap-l1',show='s06-cap-l2',stage='s06-sim:pull',note='The pair sits closer to fluorine: fluorine pulls harder. Its pull arrow is the thicker one. The prediction\'s answer.'),
  dict(hide='s06-cap-l2',show='s06-cap-l3',stage='s06-sim:values',note='Hydrogen 2.20 and fluorine 3.98, on the Pauling scale. The higher value pulls the pair closer.'),
  dict(hide='s06-cap-l3',show='s06-cap-l4',stage='s06-sim:diff',note='The reading\'s Watch: 3.98 − 2.20 = 1.78. Pauling values have no unit, so the difference has none either. The bracket shows how far the pair moved from halfway.'),
  dict(hide=['s06-sim','s06-cap'],show=['s06-cv','s06-rule'],note='Students copy the rule card: electronegativity is how strongly an atom in a bond pulls on shared electrons; on the Pauling scale it has no unit; fluorine is highest, 3.98. Predict now Q1 and Q2 are answered here.'),
  dict(hide='s06-cv',show=['s06-cq','s06-check'],note='Hands up for A, B or C. The check stands alone. Listen for A (misconception 1: ' + MC[1] + ').'),
  dict(show='s06-ans',hide='s06-q',cls={'s06-c':'right','s06-check':'done'},note='The question steps back for the answer line (the 35-word budget). ' + ans_note('C','how strongly an atom in a bond pulls on shared electrons: it is the pull of a bonded atom on a shared pair.',[('A','the energy to remove an electron','that is ionization energy; it is measured on lone gas atoms.'),('B','how fast an element reacts','that is reactivity, judged from what we see.')]) + ' The bank\'s u33-r1.')]))
# ---------- 7 electronegativity against atomic number (wide; the graph over d1; the cards, the rule card and the check cover it)
S.append(slide('s07','t-concept wide','Electronegativity against atomic number','Electronegativity','Reading §3.3.1',f'''    {sim('s07-sim','graph','Electronegativity, with no unit, against atomic number: hydrogen to chlorine, each period rising from left to right, gaps at the noble gases; then elements 1 to 56; then fluorine, chlorine, bromine and iodine ringed at the peaks; then lithium, sodium, potassium, rubidium and cesium ringed at the lowest points.')}
{band('s07-row','d1',caps('s07',[('Each period rises left to right. The gaps are noble gases, with no value.','the graph'),('The graph goes on to element 56. Where will periods 4 and 5 peak?','predict'),
  ('The peaks are the halogens: fluorine, chlorine, bromine and iodine.','the peaks'),('The lowest points are the group 1 metals.','the lowest points')]))}
{cover('s07-cv0',card('s07-c0','A graph','Plot these values against atomic number, hydrogen to chlorine.','a graph'),'card')}
{cover('s07-cv',rulecard('s07-rule',['Across a period, the values generally rise.','Down a group, they fall.']),'rule')}
{cover('s07-cq',check('s07','Down group 17, from fluorine to iodine, what do the values do?',['They decrease.','They increase.','They stay the same.'],False,'A. They decrease: 3.98, 3.16, 2.96, 2.66.','A',
  ['Right. 3.98, 3.16, 2.96, 2.66: larger atoms pull less.','The values fall: from 3.98 for fluorine to 2.66 for iodine.','Group members share properties, but the values change.']),'check','pcover pchk')}''',
 'The reading\'s §3.3.1, electronegativity trends. ' + GRAPHCAP + ' The gaps are the noble gases: this data set has no values for them. '
 'The pattern is not perfect: potassium and rubidium both have 0.82, and down group 1 the values fall only a little after sodium (0.93). '
 'The reading\'s Finish it (§3.3.1 trends) as an extension: how much does electronegativity fall down group 17, from fluorine (3.98) to iodine (2.66)? 3.98 − 2.66 = 1.32; iodine\'s outer level, level 5, is far from the nucleus and shielded by many inner electrons.',
 [dict(show=['s07-cv0','s07-c0'],note='Plot these values against atomic number, hydrogen to chlorine. The axes already run to 56.'),
  dict(hide='s07-cv0',show=['s07-sim','s07-row','s07-p0'],stage='s07-sim:e17',focus='s07-sim',note='Each period rises left to right: lithium to fluorine, sodium to chlorine. The gaps are noble gases, with no value in this data set. ' + GRAPHCAP),
  dict(hide='s07-p0',show='s07-p1',note='Prediction: the graph goes on to element 56. Where will periods 4 and 5 peak? Students point to a group. Count a few ideas.'),
  dict(stage='s07-sim:eall',label='elements 1 to 56',note='Elements 1 to 56. Let students find the two new peaks before the next press.'),
  dict(hide='s07-p1',show='s07-p2',stage='s07-sim:ehal',note='The peaks are the halogens: fluorine, chlorine, bromine and iodine, ringed. The prediction\'s answer: periods 4 and 5 peak at bromine and iodine.'),
  dict(hide='s07-p2',show='s07-p3',stage='s07-sim:eg1',note='The lowest points are the group 1 metals: lithium, sodium, potassium, rubidium and cesium. Potassium and rubidium tie at 0.82: the pattern is not perfect.'),
  dict(hide=['s07-sim','s07-row','s07-p3'],show=['s07-cv','s07-rule'],note='Students copy the rule card: across a period, the values generally rise; down a group, they fall.'),
  dict(hide='s07-cv',show=['s07-cq','s07-check'],note='Hands up for A, B or C. The check stands alone.'),
  dict(show='s07-ans',hide='s07-q',cls={'s07-a':'right','s07-check':'done'},note=ans_note('A','they decrease: 3.98, 3.16, 2.96, 2.66; larger atoms pull less.',[('B','they increase','the values fall, from 3.98 for fluorine to 2.66 for iodine.'),('C','they stay the same','group members share properties, but the values change.')]) + ' The bank\'s u33-s-en, its stem rewritten as a question (plan call 9).')]))
# ---------- 8 electronegativity on the table (wide; the table over d1)
S.append(slide('s08','t-concept wide','Electronegativity on the table','Electronegativity','Reading §3.3.1',f'''    {sim('s08-sim','ptable','The periodic table with each cell colored by its electronegativity, stronger color for a higher value, plain cells with no value in this data set, a legend from 0.79 to 3.98; then colored by first ionization energy, the same corners; then colored by atomic radius, the other way round, largest at the lower left.')}
{band('s08-row','d1',caps('s08',[('Color the table by these values. Plain cells have no value in this data set.','colored by the values'),('Two trends from Lesson 3.2: which one has the same corners?','predict'),
  ('Ionization energy has the same corners.','ionization energy'),('Radius runs the other way: largest at the lower left.','radius')]))}
{cover('s08-cv',rulecard('s08-rule',['These values rise and fall like ionization energy.','Radius runs the other way.','Small atoms pull hardest.']),'rule')}
{cover('s08-cq',check('s08','Where are the highest values on the table?',['At the lower left, near cesium','At the upper right, near fluorine','In group 18, the noble gases'],True,'B. At the upper right: fluorine is 3.98.','B',
  ['The lower left has the lowest values: cesium is 0.79.','Right. Fluorine, at the upper right, is highest: 3.98.','This data set has no values for the noble gases.']),'check','pcover pchk')}''',
 'The reading\'s §3.3.1 and its Try it: color the table by electronegativity, then switch to ionization energy and to radius. The colored stages carry their source lines. Words say "stronger color, higher value", never "darker": the ramp lightens in the dark theme. '
 'The plain cells are the noble gases, francium and elements 103 on: 95 of 118 elements have a value in this data set. Listen for "the noble gases are highest" (misconception 2: ' + MC[2] + ').',
 [dict(show=['s08-sim','s08-row','s08-p0'],stage='s08-sim:encolor',focus='s08-sim',note='Color the table by these values: stronger color, higher value. Plain cells have no value in this data set.'),
  dict(hide='s08-p0',show='s08-p1',note='Prediction: two trends from Lesson 3.2, ionization energy and radius. Which one has the same corners? Hands up for each. Count.'),
  dict(hide='s08-p1',show='s08-p2',stage='s08-sim:icolor',note='Ionization energy has the same corners: high at the upper right, low at the lower left. The prediction\'s answer.'),
  dict(hide='s08-p2',show='s08-p3',stage='s08-sim:rcolor',note='Radius runs the other way: largest at the lower left, cesium 244 pm.'),
  dict(hide=['s08-sim','s08-row','s08-p3'],show=['s08-cv','s08-rule'],note='Students copy the rule card: these values rise and fall like ionization energy; radius runs the other way; small atoms pull hardest.'),
  dict(hide='s08-cv',show=['s08-cq','s08-check'],note='Hands up for A, B or C. The check stands alone. Listen for C (misconception 2).'),
  dict(show='s08-ans',hide='s08-q',cls={'s08-b':'right','s08-check':'done'},note=ans_note('B','at the upper right, near fluorine: fluorine is highest, 3.98.',[('A','at the lower left','the lower left has the lowest values: cesium is 0.79.'),('C','in group 18','this data set has no values for the noble gases.')]) + ' The bank\'s u33-r3.')]))
# ---------- 9 the model explains the values (52/48: the models left, the captions right)
C9 = [('Fluorine pulls harder than lithium. Both have 2 inner electrons. What makes the difference?', 'predict'),
      ('Across: fluorine has 9 protons, lithium 3, on the same level 2. <span class="wk">' + eqline('3.98 − 0.98 = 3.00.') + '</span>', 'across'),
      ('Down: iodine has 53 protons. But level 5 is behind 46 inner electrons.', 'down')]
S.append(slide('s09','t-concept cw','The model explains the values','The model','Reading §3.3.1',f'''    {sim('s09-sim','atom','Models of lithium, 128 picometers, and fluorine, 57 picometers, on one scale, each with its nucleus, 2 inner electrons and its outer level 2, a shared pair on each outer circle; then pull arrows from each nucleus to its pair, fluorine\'s thicker, 3 and 9 protons, the values 0.98 and 3.98; then chlorine, 102 picometers, 17 protons, 10 inner electrons, 3.16, and iodine, 139 picometers, 53 protons, 46 inner electrons, 2.66.')}
    <div class="col acc">
{capcard('s09-cap', C9)}
    </div>
{cover('s09-cv0',card('s09-c0','The model','The model from Lesson 3.2 explains these values.','the model'),'card')}
{cover('s09-cv1',lines('s09-c1','Not the same',['Ionization energy is about a lone gas atom. Its unit is kJ/mol.','Electronegativity is about an atom in a bond. It has no unit.'],'not the same'),'card')}
{cover('s09-cv',rulecard('s09-rule',['More protons on the same level pull harder.','A far, shielded outer level pulls less.']),'rule')}
{cover('s09-cq',check('s09','Iodine (2.66) has 53 protons. Chlorine (3.16) has 17. A student says iodine should pull harder. Which reply is best?',['Wrong: iodine\'s level 5 is far out and well shielded.','Right: more protons always pull harder.','Cannot tell: different periods.'],True,'A. Iodine\'s outer level is far out and well shielded.','A',
  ['Right. Distance and shielding win over the extra protons.','The data disagree: iodine\'s 2.66 is lower than chlorine\'s 3.16.','Both are in group 17, so the group trend compares them.']),'check','pcover pchk')}''',
 'The reading\'s §3.3.1, explaining the trends, with Lesson 3.2\'s model. ' + MODEL + ' '
 'The reading\'s Watch (§3.3.1 trends), worked aloud: how much does electronegativity rise across period 2? 3.98 − 0.98 = 3.00; fluorine has 6 more protons than lithium, pulling on the same level 2 with the same 2 inner electrons. '
 'The thread: a pull gets weaker with distance (the comb, slide 2). The card on ionization energy is the blueprint\'s correction for misconception 1 (' + MC[1] + '). Misconception 3 (' + MC[3] + '): iodine (2.66) is lower than chlorine (3.16); its extra protons are shielded by extra inner electrons.',
 [dict(show=['s09-cv0','s09-c0'],note='The model from Lesson 3.2 explains these values: nuclear charge, energy level, shielding.'),
  dict(hide='s09-cv0',show=['s09-sim','s09-cap'],stage='s09-sim:enLF',focus='s09-sim',label='lithium and fluorine',note='Lithium (128 pm) and fluorine (57 pm) on one scale. Each shares a pair of electrons, on its outer circle. ' + MODEL),
  dict(show='s09-cap-l0',note='Prediction: fluorine pulls harder than lithium, and both have 2 inner electrons. What makes the difference? Students write one word. Count.'),
  dict(hide='s09-cap-l0',show='s09-cap-l1',stage='s09-sim:enLF2',note='Across: fluorine has 9 protons, lithium 3, on the same level 2 with the same 2 inner electrons. Its pull arrow is thicker. 3.98 − 0.98 = 3.00. The prediction\'s answer: more protons.'),
  dict(hide='s09-cap-l1',show='s09-cap-l2',stage='s09-sim:enCI',note='Down: iodine has 53 protons, chlorine 17. But iodine\'s level 5 is behind 46 inner electrons, so it pulls less: 2.66 against 3.16. Listen for misconception 3: ' + MC[3]),
  dict(hide=['s09-sim','s09-cap'],show=['s09-cv1','s09-c1'],note='Not the same: ionization energy is about a lone gas atom, in kJ/mol; electronegativity is about an atom in a bond, with no unit. Misconception 1: ' + MC[1]),
  dict(hide='s09-cv1',show=['s09-cv','s09-rule'],note='Students copy the rule card: more protons on the same level pull harder; a far, shielded outer level pulls less.'),
  dict(hide='s09-cv',show=['s09-cq','s09-check'],note='Hands up for A, B or C. The check stands alone. Listen for B (misconception 3).'),
  dict(show='s09-ans',hide='s09-q',cls={'s09-a':'right','s09-check':'done'},note=ans_note('A','the claim is wrong: iodine\'s level 5 is far out and well shielded, so distance and shielding win over the extra protons.',[('B','more protons always pull harder','the data disagree: iodine\'s 2.66 is lower than chlorine\'s 3.16.'),('C','cannot be compared','both are in group 17, so the group trend compares them.')]) + ' The bank\'s u33-r5, cut.')]))
# ---------- 10 metals in water (wide; the rows of beakers over d1)
S.append(slide('s10','t-concept wide','Metals in water','Reactivity','Reading §3.3.2',f'''    {sim('s10-sim','water','An illustration of beakers of cold water in a row, one per metal: lithium floating and fizzing gently, sodium melted into a ball darting at the surface; then potassium with a lilac flame above the water; then rubidium on the bottom spitting droplets, violent, and cesium on the bottom with spray lines above the rim, explodes; then a second row, group 2: beryllium, no reaction, magnesium with a few bubbles, very slight; then calcium, strontium and barium in cloudy water, fairly vigorous, faster and faster still.')}
{band('s10-row','d1',caps('s10',[('Lithium fizzes gently. Sodium melts into a ball and darts across the water.','lithium and sodium'),('Potassium is below sodium. What will we see in the video?','predict'),
  ('Potassium is faster. Its hydrogen burns with a lilac flame.','potassium'),('Rubidium is violent. Cesium explodes.','rubidium and cesium'),
  ('Group 2 is slower. Beryllium does not react. Magnesium reacts very slightly.','group 2'),('Calcium reacts fairly fast. Strontium and barium are faster.','calcium to barium')]))}
{cover('s10-cv0',card('s10-c0','Reactivity','Reactivity is how easily a substance reacts. We compare metals in cold water.','reactivity'),'card')}
{cover('s10-cv',rulecard('s10-rule',['Down groups 1 and 2, the metals react faster with cold water.','These are observations, not measured rates.']),'rule')}
{cover('s10-cq',check('s10','Which observation shows that potassium is more reactive than sodium?',['Potassium floats on water.','Potassium is a soft metal.','It reacts faster, and its hydrogen burns with a lilac flame.'],True,'C. It reacts faster, with a lilac flame.','C',
  ['Sodium and lithium float too. Floating does not compare reactivity.','Softness is a physical property, not a reaction.','Right. A faster, more violent reaction is the evidence.']),'check','pcover pchk')}''',
 'The reading\'s §3.3.2, metals in water. ' + WATERCAP + ' <b>Safety.</b> ' + SAFETY + ' Show the short video here (the blueprint\'s video in §3.3.2). '
 'Say the word equation: sodium + water → sodium hydroxide + hydrogen. Every group 1 metal reacts with water; it makes hydrogen gas and a metal hydroxide. Lithium, sodium and potassium float; rubidium and cesium sink, because they are denser than water. '
 'No energy values on the beakers: slide 11 links the observations to the energies. Predict now Q3 is first seen here (magnesium "very slight" against sodium "darts") and explained on slide 15. '
 'Listen for "it floats, so it is more reactive" (the reading\'s misconception: ' + MC['float'] + ').',
 [dict(show=['s10-cv0','s10-c0'],note='Reactivity is how easily a substance reacts. We compare metals by what we see when each meets cold water. ' + SAFETY),
  dict(hide='s10-cv0',show=['s10-sim','s10-row','s10-p0'],stage='s10-sim:g1a',focus='s10-sim',note='Lithium fizzes gently. Sodium melts into a ball and darts across the water. Word equation, said: sodium + water → sodium hydroxide + hydrogen. ' + WATERCAP),
  dict(hide='s10-p0',show='s10-p1',note='Prediction: potassium is below sodium. What will we see in the video? Students write one observation. Show the video after this press.'),
  dict(hide='s10-p1',show='s10-p2',stage='s10-sim:g1k',note='Potassium is faster. Its hydrogen burns with a lilac flame, colored by potassium. The prediction\'s answer.'),
  dict(hide='s10-p2',show='s10-p3',stage='s10-sim:g1rc',note='Rubidium is violent: it sinks and spits material out. Cesium explodes and can shatter the container. Listen for "floating shows reactivity": rubidium and cesium sink.'),
  dict(hide='s10-p3',show='s10-p4',stage='s10-sim:g2a',note='Group 2 is slower. Beryllium does not react with cold water. Magnesium reacts very slightly: a few bubbles after several minutes. Compare with sodium (Predict now Q3).'),
  dict(hide='s10-p4',show='s10-p5',stage='s10-sim:g2b',note='Calcium reacts fairly fast, and a white solid clouds the water. Strontium and barium are faster.'),
  dict(hide=['s10-sim','s10-row','s10-p5'],show=['s10-cv','s10-rule'],note='Students copy the rule card: down groups 1 and 2, the metals react faster with cold water; these are observations, not measured rates.'),
  dict(hide='s10-cv',show=['s10-cq','s10-check'],note='Hands up for A, B or C. The check stands alone. Listen for A (' + MC['float'] + ').'),
  dict(show='s10-ans',hide='s10-q',cls={'s10-c':'right','s10-check':'done'},note=ans_note('C','it reacts faster, and its hydrogen burns with a lilac flame: a faster, more violent reaction is the evidence.',[('A','floats','sodium and lithium float too; floating does not compare reactivity.'),('B','soft','softness is a physical property, not a reaction.')]) + ' The bank\'s u33-r6.')]))
# ---------- 11 why faster down a metal group? (52/48: the models left, the captions right; the table, the working and the cards over the body)
C11 = [('Cesium explodes. Lithium only fizzes. What is different about their outer electrons?', 'predict'),
       ('Lithium\'s outer electron is in level 2, behind 2 inner electrons.', 'lithium'),
       ('Cesium\'s outer electron is in level 6. It sits behind 54 inner electrons.', 'cesium')]
G1 = [('Li','2','520','fizzes gently'),('Na','3','496','melts, darts'),('K','4','419','lilac flame'),('Rb','5','403','violent'),('Cs','6','376','explodes')]
TBL11 = ('<table class="tbl g1t" id="s11-tbl"><thead><tr><th>Element</th><th>Outer level</th><th>First ionization energy (kJ/mol)</th><th>In cold water</th></tr></thead><tbody>'
         + ''.join(f'<tr><td>{a}</td><td>{b}</td><td class="q-ien">{c}</td><td>{d}</td></tr>' for a, b, c, d in G1) + '</tbody></table>')
S.append(slide('s11','t-concept cw','Why faster down a metal group?','Reactivity','Reading §3.3.2',f'''    {sim('s11-sim','atom','Models of lithium, 128 picometers, 2 inner electrons, and cesium, 244 picometers, 54 inner electrons, on one scale, each with one outer electron on its outer circle; then each outer electron moves straight out past its circle, e minus, the atoms become the ions Li plus and Cs plus with no outer circle, and the energies 520 and 376 kilojoules per mole.')}
    <div class="col acc">
{capcard('s11-cap', C11)}
    </div>
{cover('s11-cv0',card('s11-c0','Losing an electron',SUP('A group 1 atom reacts by losing its outer electron. It becomes a 1+ ion, such as Na⁺.'),'losing an electron'),'card')}
{cover('s11-cv1','<div class="card g1card" id="s11-c1" data-label="group 1 table"><p class="tag">Group 1</p>' + TBL11 + '<p class="big">Down group 1, ionization energy falls. The reactions get faster.</p></div>','card')}
{cover('s11-cv2',lines('s11-c2','Sodium and potassium',[eqline('496 kJ/mol − 419 kJ/mol = 77 kJ/mol.'),'Potassium loses its electron more easily, and reacts faster.'],'sodium and potassium'),'card')}
{cover('s11-cv3',card('s11-c3','A simple model','This model is simple. Faster does not mean more heat.','a simple model'),'card')}
{cover('s11-cv',rulecard('s11-rule',['Down a group, the outer electron is farther out and more shielded.','Less energy removes it.','The metal reacts faster.']),'rule')}
{cover('s11-cq',check('s11','Why does reactivity with water increase down group 1?',['Heavier atoms hit the water harder.','The outer electron is farther out, more shielded and lost more easily.','More protons attract the water more strongly.'],True,'B. The outer electron is lost more easily.','B',
  ['Mass does not decide how fast a metal reacts.','Right. Ionization energy falls from 520 to 376 kJ/mol.','The extra protons are shielded by extra inner electrons.']),'check','pcover pchk')}''',
 'The reading\'s §3.3.2, why reactivity rises down a metal group. When a group 1 metal reacts, each atom loses its outer electron and becomes a 1+ ion, a cation ("Na⁺" is read "a sodium ion"). ' + MODEL + ' The ions are drawn with no outer circle: their sizes are not in this data set ("Model, not a picture: the ion\'s size is not drawn."). '
 'The reading\'s Watch (§3.3.2), worked aloud: 496 kJ/mol − 419 kJ/mol = 77 kJ/mol; potassium\'s outer electron is in level 4, outside 18 inner electrons, so it is lost more easily, and potassium reacts faster. '
 'This explanation is simplified: a real reaction happens at the surface of a solid metal and has other energy changes too. Faster does not mean more heat: lithium\'s reaction releases about 222 kJ and cesium\'s about 203 kJ per mole of metal, so the trend is in how fast, not how much heat (the reading\'s misconception: ' + MC['heat'] + '). '
 'Group 2 has the same pattern, from beryllium (900 kJ/mol) to barium (503 kJ/mol). Misconception 4 (' + MC[4] + '): mass does not set the rate; the outer electron is easier to remove down the group.',
 [dict(show=['s11-cv0','s11-c0'],note='A group 1 atom reacts by losing its outer electron. It becomes a 1+ ion, a cation, such as Na⁺, a sodium ion (Unit 2).'),
  dict(hide='s11-cv0',show=['s11-sim','s11-cap'],stage='s11-sim:lose0',focus='s11-sim',label='lithium and cesium',note='Lithium (128 pm) and cesium (244 pm) on one scale, each with one outer electron on its outer circle. ' + MODEL),
  dict(show='s11-cap-l0',note='Prediction: cesium explodes, lithium only fizzes. What is different about their outer electrons? Students write one difference. Count.'),
  dict(hide='s11-cap-l0',show='s11-cap-l1',stage='s11-sim:lose1',note='Each outer electron moves out and leaves: Li⁺ and Cs⁺ remain. Lithium\'s outer electron was in level 2, behind 2 inner electrons: 520 kJ/mol.'),
  dict(hide='s11-cap-l1',show='s11-cap-l2',note='Cesium\'s outer electron was in level 6, behind 54 inner electrons, far out: only 376 kJ/mol. The prediction\'s answer: farther out, more shielded.'),
  dict(hide=['s11-sim','s11-cap'],show=['s11-cv1','s11-c1'],note='The group 1 table: down the group the outer level goes from 2 to 6, the first ionization energy falls from 520 to 376 kJ/mol, and the reactions get faster.'),
  dict(hide='s11-cv1',show=['s11-cv2','s11-c2'],note='The reading\'s Watch: 496 kJ/mol − 419 kJ/mol = 77 kJ/mol. Potassium loses its electron more easily, and reacts faster.'),
  dict(hide='s11-cv2',show=['s11-cv3','s11-c3'],note='This model is simple. Faster does not mean more heat: lithium releases about 222 kJ and cesium about 203 kJ per mole. Listen for "faster means more heat".'),
  dict(hide='s11-cv3',show=['s11-cv','s11-rule'],note='Students copy the rule card: down a group, the outer electron is farther out and more shielded; less energy removes it; the metal reacts faster.'),
  dict(hide='s11-cv',show=['s11-cq','s11-check'],note='Hands up for A, B or C. The check stands alone. Listen for A (misconception 4: ' + MC[4] + ').'),
  dict(show='s11-ans',hide='s11-q',cls={'s11-b':'right','s11-check':'done'},note=ans_note('B','the outer electron is farther out, more shielded and lost more easily: ionization energy falls from 520 to 376 kJ/mol.',[('A','heavier atoms','mass does not decide how fast a metal reacts.'),('C','more protons','the extra protons are shielded by extra inner electrons.')]) + ' The bank\'s u33-r7.')]))
# ---------- 12 one picture: two trends (t-summary tfill: the table over its band; the write)
S.append(slide('s12','t-summary tfill tsum','One picture: two trends','Summary','Reading §3.3.1, §3.3.2',f'''    {sim('s12-sim','ptable','The periodic table colored by electronegativity, with an arrow across a period, rises, an arrow down a group, falls, and a bracket over groups 1 and 2 with the words metals: faster down the group.')}
{band('s12-row','d1',caps('s12',[('Across a period, the pull on shared electrons rises. Down a group, it falls.','the pull'),('Down groups 1 and 2, metals react faster.','the metals')]))}
{cover('s12-cw',f'<div class="card wcard2" id="s12-wc"><div class="qrow" id="s12-w"><div><ol class="frames"><li>The pull on shared electrons is highest near {GAP} because {GAP}.</li><li>Metals react faster down a group because {GAP}.</li></ol>{bank(["fluorine","protons","level","shielding","lost"])}</div><div class="timer"></div></div></div>','write 2 min')}''',
 'One picture closes period 1: the table colored by electronegativity, the two arrows and the metals\' bracket. The thread: a pull gets weaker with distance. Period 1 ends here: collect one answer per frame; period 2 asks what two electrons cost and turns to the halogens.',
 [dict(show=['s12-sim','s12-row','s12-p0'],stage='s12-sim:ensum',focus='s12-sim',note='Across a period, the pull on shared electrons rises; down a group, it falls.'),
  dict(hide='s12-p0',show='s12-p1',note='Down groups 1 and 2, metals react faster: their outer electrons are farther out and lost more easily.'),
  dict(hide=['s12-sim','s12-row','s12-p1'],show=['s12-cw','s12-wc'],timer=120,label='write 2 min',note='Two minutes of writing with the two frames and the word bank. End of period 1; collect one answer per frame.')]))
# ---------- 13 warm-up (period 2 starts; the questions first, then the timer with the frames and the bank, then one answer per press)
S.append(slide('s13','t-turn two','Warm-up','Warm-up','Reading §3.3.1, §3.3.2',f'''    <div class="qrow" id="s13-q" data-label="answer in your notebook, 90 s">
      <div class="card"><p>Answer in your notebook.</p><ol class="frames"><li>That pull is called {GAP}.</li><li>Cesium\'s outer level is level {GAP}.</li><li>{GAP} reacts faster.</li></ol>{bank(["electronegativity","ionization energy","6","barium","calcium"])}</div>
      <div class="timer"></div>
    </div>
    <table class="tbl fill wu" id="s13-tbl">
      <thead><tr><th>Question</th><th>Answer</th></tr></thead>
      <tbody>
        <tr><td>An atom in a bond pulls on shared electrons. What is that pull called?</td><td class="slot"><span data-b="s13-a1" data-label="answer 1">Electronegativity. On the Pauling scale it has no unit.</span></td></tr>
        <tr><td>Why is cesium\'s value the lowest, 0.79?</td><td class="slot"><span data-b="s13-a2" data-label="answer 2">Its outer level 6 is far out, behind 54 inner electrons.</span></td></tr>
        <tr><td>Calcium is 590 kJ/mol and barium 503 kJ/mol. Which reacts faster with cold water?</td><td class="slot"><span data-b="s13-a3" data-label="answer 3">Barium. Its outer electrons are lost more easily.</span></td></tr>
      </tbody>
    </table>''',
 'Period 2 starts here. The three questions retrieve period 1: the pull in a bond (slide 6; the bank\'s u33-s-def as an open question), cesium\'s value (slide 9; u33-s-enexp) and group 2 in water (slides 10 and 11; u33-r8). The frames and the bank support the written answers.',
 [dict(note='Students read the three questions while you take attendance.'),
  dict(show='s13-q',timer=90,note='Ninety seconds. Students answer in the notebook with the three frames; the word bank stays up.'),
  dict(show='s13-a1',note='Electronegativity. On the Pauling scale it has no unit (slide 6). Listen for "ionization energy" (misconception 1: ' + MC[1] + ').'),
  dict(show='s13-a2',note='Its outer level 6 is far out, behind 54 inner electrons (slide 9).'),
  dict(show='s13-a3',note='Barium. Its outer electrons are lost more easily: 503 kJ/mol against 590 (slides 10 and 11). Listen for "calcium: more energy, faster" (a higher ionization energy means a slower reaction).')]))
# ---------- 14 a second electron (52/48: the ion model left, the captions right)
C14 = [('Sodium loses its outer electron. That takes 496 kJ/mol.', 'sodium'),
       ('Magnesium loses its first electron for 738 kJ/mol.', 'magnesium'),
       (SUP('Now remove a second electron from each Mg⁺ ion. More energy or less?'), 'predict'),
       ('More: 1451 kJ/mol, about twice the first. Both electrons were in level 3.', 'the second electron')]
S.append(slide('s14','t-concept cw','A second electron','Two electrons','Reading §3.3.3',f'''    {sim('s14-sim','ions','A schematic model of a sodium atom, plus 11, with rings for levels 1, 2 and 3 holding 2, 8 and 1 electrons, beside a magnesium atom, plus 12, with 2, 8 and 2; under them energy bars on one scale from 0 to 5000 kilojoules per mole; sodium\'s outer electron leaves, first: 496; then magnesium\'s first electron leaves, first: 738; then its second level 3 electron leaves the Mg plus ion, a lighter bar, second: 1451.')}
    <div class="col acc">
{capcard('s14-cap', C14)}
{lines('s14-eq','Equation',[eqline(SUP('Mg⁺(g) + 1451 kJ → Mg²⁺(g) + e⁻')),'for 1 mol of ions'],'the equation')}
    </div>
{cover('s14-cv0',card('s14-c0','Period 3','Sodium and magnesium sit side by side in period 3.','period 3'),'card')}
{cover('s14-cv',rulecard('s14-rule',['The second ionization energy removes an electron from each 1+ ion.','It is always larger than the first.']),'rule')}
{cover('s14-cq',check('s14','What does magnesium\'s second ionization energy, 1451 kJ/mol, measure?',[SUP('The energy to remove an electron from each Mg⁺ ion'),'The energy to remove both electrons from each atom','The energy released when magnesium reacts with water'],True,SUP('A. An electron from each Mg⁺ ion.'),'A',
  ['Right. The second electron comes from a positive ion.','Both electrons take 738 + 1451 = 2189 kJ/mol.','Ionization energy is not the energy of a reaction with water.']),'check','pcover pchk')}''',
 'The reading\'s §3.3.3, sodium and magnesium. Unit 2 said that losing two electrons takes more energy than losing one; the data show how much more. A magnesium atom loses two electrons when it reacts and forms Mg²⁺ ("Mg²⁺" is read "a magnesium ion with a 2+ charge"). ' + IONCAP + ' '
 'The second ionization energy is the energy to remove the next electron from each Mg⁺ ion in a mole of gaseous ions. The second electron is pulled from a positive ion, so it is held more tightly. "About twice": 1451 ÷ 738 = 1.97. '
 'The reading\'s Try it (the ion cost model): one electron at a time, the bars on one scale.',
 [dict(show=['s14-cv0','s14-c0'],note='Sodium and magnesium sit side by side in period 3: sodium in group 1, magnesium in group 2.'),
  dict(hide='s14-cv0',show=['s14-sim','s14-cap','s14-cap-l0'],stage='s14-sim:na1',focus='s14-sim',note='Sodium loses its outer electron, from level 3: that takes 496 kJ/mol, its first ionization energy. ' + IONCAP),
  dict(hide='s14-cap-l0',show='s14-cap-l1',stage='s14-sim:mg1',note='Magnesium loses its first electron, also from level 3, for 738 kJ/mol. It becomes Mg⁺.'),
  dict(hide='s14-cap-l1',show='s14-cap-l2',note='Prediction: now remove a second electron from each Mg⁺ ion. More energy or less? Hands up for more, then less. Count.'),
  dict(hide='s14-cap-l2',show=['s14-cap-l3','s14-eq'],stage='s14-sim:mg2',note='More: 1451 kJ/mol, about twice the first (1451 ÷ 738 = 1.97). Both electrons were in level 3. The equation: Mg⁺(g) + 1451 kJ → Mg²⁺(g) + e⁻, for 1 mol of ions. The prediction\'s answer.'),
  dict(hide=['s14-sim','s14-cap','s14-eq'],show=['s14-cv','s14-rule'],note='Students copy the rule card: the second ionization energy removes an electron from each 1+ ion; it is always larger than the first.'),
  dict(hide='s14-cv',show=['s14-cq','s14-check'],note='Hands up for A, B or C. The check stands alone.'),
  dict(show='s14-ans',hide='s14-q',cls={'s14-a':'right','s14-check':'done'},note=ans_note('A','the energy to remove an electron from each Mg⁺ ion: the second electron comes from a positive ion.',[('B','both electrons','both electrons take 738 + 1451 = 2189 kJ/mol.'),('C','the reaction with water','ionization energy is not the energy of a reaction with water.')]) + ' The bank\'s u33-r9.')]))
# ---------- 15 two electrons cost more (52/48: the ion model left, the captions right; the cards over the body)
C15 = [(eqline('738 kJ/mol + 1451 kJ/mol = 2189 kJ/mol.'), 'the sum'),
       (SUP('Forming Na⁺ takes only 496 kJ/mol.') + ' <span class="wk">' + eqline('2189 ÷ 496 = 4.4.') + '</span>', 'the ratio'),
       ('Why does sodium not lose a second electron too?', 'predict'),
       ('Its next electron is in level 2, close in. It takes 4562 kJ/mol.', 'level 2')]
S.append(slide('s15','t-concept cw','Two electrons cost more','Two electrons','Reading §3.3.3',f'''    {sim('s15-sim','ions','The same model: the two magnesium bars join end to end as one stacked bar, Mg 2 plus: 738 + 1451 = 2189 kilojoules per mole, beside the sodium bar, Na plus: 496; then sodium\'s next electron, on the level 2 ring, is ringed, level 2: close in, with a second, lighter sodium bar, second: 4562.')}
    <div class="col acc">
{capcard('s15-cap', C15)}
    </div>
{cover('s15-cv0',card('s15-c0','Both energies',SUP('Forming Mg²⁺ takes both energies.'),'both energies'),'card')}
{cover('s15-cv1',card('s15-c1','About 4.4 times','About 4.4 times as much energy. Magnesium reacts very slightly. Sodium darts across the water.','about 4.4 times'),'card')}
{cover('s15-cv2',card('s15-c2','Not the whole story','This is not the whole story. A coating also forms on magnesium and slows it.','not the whole story'),'card')}
{cover('s15-cv3',card('s15-c3','Period 4','Period 4 is the same. Potassium reacts faster than calcium.','period 4'),'card')}
{cover('s15-cv',rulecard('s15-rule',['A group 2 metal must lose two electrons.','The second comes from a positive ion.','So it reacts more slowly than its group 1 neighbor.']),'rule')}
{cover('s15-cq',check('s15','Why does magnesium react with cold water more slowly than sodium?',['Magnesium has fewer valence electrons than sodium.',SUP('Forming Mg²⁺ takes 2189 kJ/mol. Forming Na⁺ takes 496 kJ/mol.'),'Magnesium is a nonmetal.'],True,'B. Two electrons cost 2189 kJ/mol. One costs 496 kJ/mol.','B',
  ['Magnesium has 2 valence electrons, sodium 1. Losing two costs more.','Right. Magnesium must lose two electrons, each held more tightly.','Magnesium is a metal in group 2.']),'check','pcover pchk')}''',
 'The reading\'s §3.3.3, two electrons cost more. Its Watch, worked aloud: forming one mole of Mg²⁺ ions from gaseous atoms takes 738 kJ/mol + 1451 kJ/mol = 2189 kJ/mol; both electrons must be removed, so both energies are needed. Its Finish it: 2189 ÷ 496 = 4.41, about 4.4 times as much; the units cancel, so the ratio has no unit. ' + IONCAP + ' '
 'This is not the whole story: the ratio does not tell how much slower the reaction is; other energy changes, such as water molecules gathering around the new ions, matter too, and a coating of magnesium hydroxide forms and slows the reaction. '
 'Sodium\'s second electron is in level 2, close to the nucleus, shielded only by level 1: 4562 kJ/mol, so sodium forms only Na⁺. Its ratio (4562 ÷ 496) is slide 18\'s you-do row 3, so it is not printed here. '
 'Predict now Q3 is answered here (revisited on slide 23). Misconception 5 (' + MC[5] + '): losing two electrons costs about 4.4 times as much energy as losing one, so magnesium reacts more slowly.',
 [dict(show=['s15-cv0','s15-c0'],note='Forming Mg²⁺ takes both energies: the first and the second.'),
  dict(hide='s15-cv0',show=['s15-sim','s15-cap','s15-cap-l0'],stage='s15-sim:sum',focus='s15-sim',note='The two magnesium bars join end to end: 738 kJ/mol + 1451 kJ/mol = 2189 kJ/mol. ' + IONCAP),
  dict(hide='s15-cap-l0',show='s15-cap-l1',note='Forming Na⁺ takes only 496 kJ/mol. The reading\'s Finish it: 2189 ÷ 496 = 4.4; the units cancel.'),
  dict(hide=['s15-sim','s15-cap'],show=['s15-cv1','s15-c1'],note='About 4.4 times as much energy. Magnesium reacts very slightly; sodium darts across the water (slide 10). Predict now Q3\'s answer.'),
  dict(hide=['s15-cv1','s15-cap-l1'],show=['s15-sim','s15-cap','s15-cap-l2'],note='Prediction: why does sodium not lose a second electron too? Students write one reason. Count.'),
  dict(hide='s15-cap-l2',show='s15-cap-l3',stage='s15-sim:na2',note='Its next electron is in level 2, close in, shielded only by level 1: it takes 4562 kJ/mol. So sodium forms only Na⁺. The prediction\'s answer.'),
  dict(hide=['s15-sim','s15-cap'],show=['s15-cv2','s15-c2'],note='This is not the whole story: a coating of magnesium hydroxide also forms on magnesium and slows it; other energy changes matter too.'),
  dict(hide='s15-cv2',show=['s15-cv3','s15-c3'],note='Period 4 is the same: potassium, in group 1, reacts faster than calcium, in group 2, which must lose two electrons.'),
  dict(hide='s15-cv3',show=['s15-cv','s15-rule'],note='Students copy the rule card: a group 2 metal must lose two electrons; the second comes from a positive ion; so it reacts more slowly than its group 1 neighbor.'),
  dict(hide='s15-cv',show=['s15-cq','s15-check'],note='Hands up for A, B or C. The check stands alone. Listen for "magnesium has more protons, so it is faster" (misconception 5).'),
  dict(show='s15-ans',hide='s15-q',cls={'s15-b':'right','s15-check':'done'},note=ans_note('B','forming Mg²⁺ takes 2189 kJ/mol, forming Na⁺ only 496 kJ/mol: magnesium must lose two electrons, each held more tightly.',[('A','fewer valence electrons','magnesium has 2 valence electrons, sodium 1; losing two costs more.'),('C','a nonmetal','magnesium is a metal in group 2.')]) + ' The bank\'s u33-r11.')]))
# ---------- 16 halogens swap places (wide; the tube grid over d1)
S.append(slide('s16','t-concept wide','Halogens swap places','Halogens','Reading §3.3.4',f'''    {sim('s16-sim','halo','An illustration of a grid of test tubes: rows chlorine water, bromine water and iodine solution added, columns potassium chloride, potassium bromide and potassium iodide, colorless; the diagonal places empty, same halogen; then row 1: potassium bromide turns yellow-orange, bromine forms, and potassium iodide turns brown, iodine forms; then row 2: potassium chloride stays yellow-orange, no reaction, potassium iodide turns brown; then row 3: no reaction in both tubes; then the counts 2, 1 and 0 and the order Cl, Br, I.')}
{band('s16-row','d1',caps('s16',[('Each tube holds a colorless salt solution. We add a halogen solution.','the tubes'),('Chlorine water goes into potassium bromide and potassium iodide. Will the colors change?','predict'),
  ('Both change. Chlorine set free bromine and iodine.','chlorine'),(eqline('chlorine + potassium bromide → potassium chloride + bromine'),'the word equation'),
  ('Now bromine water. Which salt will it change?','predict'),('Bromine changes only the iodide. With chloride, nothing happens.','bromine'),
  ('Iodine changes neither.','iodine','','nozoom'),('Order: chlorine, bromine, iodine. Fluorine, at the top, is most reactive.','the order')]))}
{cover('s16-cv0',card('s16-c0','Gaining an electron',SUP('Halogens react by gaining one electron. Each becomes a halide ion, such as Cl⁻.'),'gaining an electron'),'card')}
{cover('s16-cv',rulecard('s16-rule',['A more reactive halogen takes electrons from the halide ions of a weaker one.','A color change shows it happened.']),'rule')}
{cover('s16-cq',check('s16','Bromine water goes into potassium chloride. No color change. What does this show?',['Bromine is more reactive than chlorine.','The test failed: nothing happened.','Bromine is less reactive. It cannot take an electron from chloride.'],True,'C. Bromine is less reactive than chlorine.','C',
  ['Then bromine would have set free chlorine. It did not.','No reaction is a result. It is evidence too.','Right. A result of no reaction is also evidence.']),'check','pcover pchk')}''',
 'The reading\'s §3.3.4, halogen displacement, and its Try it (the displacement grid). ' + HALOCAP + ' <b>Safety.</b> ' + SAFETY + ' Show the short video here. '
 'Fluorine and chlorine are gases, bromine a red-brown liquid, iodine a gray-black solid. Chlorine water is pale yellow-green, bromine water yellow-orange, iodine solution brown; the salt solutions are colorless. Fluorine is not tested this way, because it reacts with water. '
 'A halide ion is the 1− ion of a halogen ("Cl⁻" is read "a chloride ion"). The word equation comes after the first result, so it does not give the prediction away. '
 'Listen for "nothing happened, so the test failed" (the reading\'s misconception: ' + MC['fail'] + ').',
 [dict(show=['s16-cv0','s16-c0'],note='Halogens react by gaining one electron. Each becomes a halide ion, such as Cl⁻, a chloride ion. ' + SAFETY),
  dict(hide='s16-cv0',show=['s16-sim','s16-row','s16-p0'],stage='s16-sim:before',focus='s16-sim',note='Each tube holds a colorless salt solution: potassium chloride, bromide or iodide. We add a halogen solution, one row at a time. No tube where a halogen meets its own halide. ' + HALOCAP),
  dict(hide='s16-p0',show='s16-p1',note='Prediction: chlorine water goes into potassium bromide and potassium iodide. Will the colors change? Hands up for both, one, neither. Count. Show the video after this press.'),
  dict(hide='s16-p1',show='s16-p2',stage='s16-sim:cl',note='Both change: yellow-orange in the bromide, brown in the iodide. Chlorine set free bromine and iodine. The prediction\'s answer.'),
  dict(hide='s16-p2',show='s16-p3',note='The word equation: chlorine + potassium bromide → potassium chloride + bromine. Chlorine takes the electrons of the bromide ions; bromine is set free.'),
  dict(hide='s16-p3',show='s16-p4',note='Prediction: now bromine water. Which salt will it change, the chloride or the iodide? Hands up. Count.'),
  dict(hide='s16-p4',show='s16-p5',stage='s16-sim:br',note='Bromine changes only the iodide: brown, iodine forms. With chloride, nothing happens: no reaction. The prediction\'s answer. Listen for "the test failed".'),
  dict(hide='s16-p5',show='s16-p6',stage='s16-sim:i',note='Iodine changes neither: no reaction in both tubes.'),
  dict(hide='s16-p6',show='s16-p7',stage='s16-sim:rank',note='Count the changes per row: 2, 1, 0. Order: chlorine, bromine, iodine. Fluorine, at the top, is most reactive. No number for reactivity: only the order.'),
  dict(hide=['s16-sim','s16-row','s16-p7'],show=['s16-cv','s16-rule'],note='Students copy the rule card: a more reactive halogen takes electrons from the halide ions of a weaker one; a color change shows it happened.'),
  dict(hide='s16-cv',show=['s16-cq','s16-check'],note='Hands up for A, B or C. The check stands alone. Listen for B (' + MC['fail'] + ').'),
  dict(show='s16-ans',hide='s16-q',cls={'s16-c':'right','s16-check':'done'},note=ans_note('C','bromine is less reactive, so it cannot take an electron from a chloride ion: a result of no reaction is also evidence.',[('A','more reactive','then bromine would have set free chlorine; it did not.'),('B','the test failed','no reaction is a result; it is evidence too.')]) + ' The bank\'s u33-r13.')]))
# ---------- 17 why faster up the halogen group? (52/48: the models left, the captions right; the two-trends table as the wide picture)
C17 = [('Fluorine is 57 pm. Iodine is 139 pm.', 'fluorine and iodine'),
       ('Fluorine reacts fastest, iodine slowest. Use the model: why?', 'predict'),
       ('In fluorine, the new electron comes close to the nucleus. Only 2 inner electrons shield it.', 'fluorine'),
       ('In iodine, it stays far out, behind 46 inner electrons.', 'iodine')]
HONORS = ('<b>Honors box, "Where the simple model falls short"</b> (an Honors class only, never assessed; the reading\'s words): "Electron affinity is the energy released when a gaseous atom gains an electron. '
          'Chlorine releases slightly more than fluorine, 349 against 328 kJ/mol. In fluorine\'s very small atom, the added electron is crowded close to the other outer electrons, which repel it. '
          'Fluorine is still the more reactive element, for reasons that include the weak bond holding the two atoms of an F₂ molecule together. Electron affinity alone does not decide reactivity." ')
S.append(slide('s17','t-concept cw','Why faster up the halogen group?','Halogens','Reading §3.3.4',f'''    {sim('s17-sim','atom','Models of fluorine, 57 picometers, 2 inner electrons, and iodine, 139 picometers, 46 inner electrons, on one scale, each with a new electron outside its outer circle; then each new electron moves in and stops on the outer circle, the ions F minus and I minus, distance markers from each nucleus to the new electron, 57 and 139 picometers, fluorine\'s pull arrow thicker.')}
    <div class="col acc">
{capcard('s17-cap', C17)}
    </div>
    <div class="pwide" id="s17-pw" data-label="two trends">{sim('s17-sim2','ptable','The periodic table in its category colors: an arrow down beside groups 1 and 2, react faster down the group, metals lose electrons; an arrow up beside group 17, reacts faster up the group, halogens gain one.')}</div>
{cover('s17-cv0',card('s17-c0','Gaining an electron','A halogen reacts by gaining one electron.','gaining an electron'),'card')}
{cover('s17-cv1',card('s17-c1','The same order','The pull on shared electrons runs in the same order: 3.98, 3.16, 2.96, 2.66.','the same order'),'card')}
{cover('s17-cv',rulecard('s17-rule',['Metals lose electrons, which is easier far out.','Halogens gain one, which is easier close in.']),'rule')}
{cover('s17-cq',check('s17','In this model, why is fluorine more reactive than chlorine?',['Its smaller atom pulls a new electron closer and harder.','It has more protons than chlorine.','It loses electrons more easily than chlorine.'],True,'A. Its atom is smaller, with less shielding.','A',
  ['Right. A small atom pulls a new electron harder.','Fluorine has 9 protons. Chlorine has 17.','Fluorine needs 1681 kJ/mol to lose one, more than chlorine.']),'check','pcover pchk')}''',
 'The reading\'s §3.3.4, why reactivity rises up group 17. A halogen reacts by gaining one electron; up the group the atoms are smaller; in a small atom the new electron gets closer to the nucleus, fewer inner electrons shield it, and it is pulled more strongly. ' + MODEL + ' The ions\' sizes are not drawn: no new circle. '
 'The reading\'s Try it: the electronegativity order of the halogens (3.98, 3.16, 2.96, 2.66) matches their reactivity order. The table is the reading\'s opener figure: two opposite trends. One model explains both trends; it is a simple model. The thread: losing is easy far out; gaining is easy close in. '
 + HONORS +
 'A question to think about, never a fact (the bank\'s r15 idea): astatine is below iodine; would it set free iodine from potassium iodide? The trend predicts not, but a prediction from a trend still needs testing. '
 'Misconception 6 (' + MC[6] + '): the trend reverses; displacement shows fluorine and chlorine are the most reactive.',
 [dict(show=['s17-cv0','s17-c0'],note='A halogen reacts by gaining one electron (slide 16).'),
  dict(hide='s17-cv0',show=['s17-sim','s17-cap','s17-cap-l0'],stage='s17-sim:gain0',focus='s17-sim',note='Fluorine is 57 pm, iodine 139 pm, on one scale. A new electron waits outside each, at the same distance from its outer circle. ' + MODEL),
  dict(hide='s17-cap-l0',show='s17-cap-l1',note='Prediction: fluorine reacts fastest, iodine slowest. Use the model: why? Students write one reason. Count. Listen for misconception 6: ' + MC[6]),
  dict(hide='s17-cap-l1',show='s17-cap-l2',stage='s17-sim:gain1',note='Each new electron moves in to the outer circle: F⁻ and I⁻. In fluorine, the new electron comes close to the nucleus, 57 pm; only 2 inner electrons shield it. Fluorine\'s pull arrow is thicker.'),
  dict(hide='s17-cap-l2',show='s17-cap-l3',note='In iodine, it stays far out, 139 pm, behind 46 inner electrons. The prediction\'s answer: a small atom pulls a new electron harder.'),
  dict(hide=['s17-sim','s17-cap'],show=['s17-cv1','s17-c1'],note='The pull on shared electrons runs in the same order: fluorine 3.98, chlorine 3.16, bromine 2.96, iodine 2.66. The reading\'s Try it.'),
  dict(hide='s17-cv1',show='s17-pw',stage='s17-sim2:two',focus='s17-sim2',note='The reading\'s opener figure: the metals of groups 1 and 2 react faster down their groups; the halogens react faster up group 17. Metals lose electrons; halogens gain one. One model explains both.'),
  dict(hide='s17-pw',show=['s17-cv','s17-rule'],note='Students copy the rule card: metals lose electrons, which is easier far out; halogens gain one, which is easier close in.'),
  dict(hide='s17-cv',show=['s17-cq','s17-check'],note='Hands up for A, B or C. The check stands alone.'),
  dict(show='s17-ans',hide='s17-q',cls={'s17-a':'right','s17-check':'done'},note=ans_note('A','its atom is smaller, so a new electron is pulled closer and harder, with less shielding.',[('B','more protons','fluorine has 9 protons; chlorine has 17.'),('C','loses electrons more easily','fluorine needs 1681 kJ/mol to lose one, more than chlorine; halogens react by gaining an electron.')]) + ' The bank\'s u33-r14.')]))
# ---------- 18 I do, we do, you do (t-example w58: the picture left, an accumulating column right; 3.2's slide 18)
STEPS4 = ['Write both values.','Subtract, add or divide.','Keep the unit. These values have none.','Explain with the model.']
BANK18 = ['oxygen','rubidium','lithium','kJ/mol','no unit']
WEMSG = 'Not yet. Check which value is larger, then redo the addition, subtraction or division step by step.'
S.append(slide('s18','t-example w58','Pull and energy: I do, we do, you do','Practice','Reading §3.3.1 to §3.3.3',f'''    <div class="leftcol"><div class="stack">
      {sim('s18-sim','share','Hydrogen chloride: two overlapping clouds, the shared pair between them, closer to chlorine than halfway, with the values 2.20 and 3.16.')}
      {sim('s18-sim2','water','An illustration of group 2 metals in cold water: beryllium, no reaction, and magnesium, a few bubbles, very slight, both ringed; below them calcium, strontium and barium in cloudy water, fairly vigorous, faster and faster still.')}
      <table class="tbl compact yd ydstack" id="s18-yd" data-label="you do table"><tbody>
        <tr><td><span class="yq">1. Oxygen is 3.44 and hydrogen 2.20. Which pulls the shared pair closer, and by how much?</span><span class="yf">{GAP} − {GAP} = {GAP}. {GAP} pulls closer.</span><span class="slot ya" data-b="s18-a1" data-label="answer 1">{eqline('3.44 − 2.20 = 1.24.')} Oxygen pulls the pair closer.</span></td></tr>
        <tr><td><span class="yq">2. Lithium is 520 kJ/mol and rubidium 403 kJ/mol. Which reacts faster with water?</span><span class="yf">{GAP} reacts faster: {GAP} kJ/mol less.</span><span class="slot ya" data-b="s18-a2" data-label="answer 2">{eqline('520 kJ/mol − 403 kJ/mol = 117 kJ/mol.')} Rubidium reacts faster.</span></td></tr>
        <tr><td><span class="yq">3. Sodium\'s first ionization energy is 496 kJ/mol. Its second is 4562. How many times larger?</span><span class="yf">{GAP} ÷ {GAP} = {GAP}.</span><span class="slot ya" data-b="s18-a3" data-label="answer 3">{eqline('4562 ÷ 496 = 9.2.')} The second electron comes from level 2.</span></td></tr>
      </tbody></table>
    </div></div>
    <div class="col acc">
      <div class="card stepscard" id="s18-steps" data-label="steps"><p class="tag">Steps</p><ol class="steps">
''' + '\n'.join(f'        <li><span class="k">{k+1}.</span><span>{b}</span></li>' for k, b in enumerate(STEPS4)) + f'''</ol></div>
      <div class="card ido" id="s18-i" data-label="I do"><p class="tag">I do: chlorine and hydrogen</p><ol class="isteps">
        <li id="s18-i1" data-label="I do: question">Chlorine is 3.16 and hydrogen 2.20. How much higher is chlorine?</li>
        <li id="s18-i2" data-label="I do: answer">{eqline('3.16 − 2.20 = 0.96.')}</li>
        <li id="s18-i3">Chlorine pulls the pair closer, but less than fluorine does.</li></ol></div>
      <div class="card ido" id="s18-w" data-label="we do"><p class="tag">We do: beryllium and magnesium</p><ol class="isteps">
        <li id="s18-w1" data-label="we do: question">Beryllium needs 900 kJ/mol and magnesium 738 kJ/mol. How much less does magnesium need?</li>
        <li id="s18-w2" data-label="we do: answer">{eqline('900 kJ/mol − 738 kJ/mol = 162 kJ/mol.')}</li>
        <li id="s18-w3">Beryllium does not react with cold water. Magnesium reacts very slightly.</li></ol></div>
      <div class="qrow" id="s18-yq" data-label="you do"><div class="card" data-zoom="none"><p>Show each step. Write the units.</p>{bank(BANK18)}</div><div class="timer"></div></div>
    </div>''',
 'The steps card: the reading\'s worked-example method in four steps; electronegativity values have no unit, ionization energies keep kJ/mol. I do: the reading\'s Finish it (§3.3.1), chlorine 3.16 and hydrogen 2.20: 3.16 − 2.20 = 0.96; chlorine pulls the shared pair closer, but less than fluorine does (1.78 on slide 6). The picture is hydrogen chloride, the pair closer to chlorine. '
 'We do: the reading\'s Finish it (§3.3.2), beryllium 900 kJ/mol and magnesium 738 kJ/mol: 900 kJ/mol − 738 kJ/mol = 162 kJ/mol; beryllium does not react with cold water, magnesium reacts very slightly. Students say the answer before the press. The I-do card shrinks to its title. '
 'You do: row 1 is the reading\'s On your own (§3.3.1), row 2 its On your own (§3.3.2), row 3 its On your own (§3.3.3). '
 'For a wrong step, the reading\'s message: "' + WEMSG + '" Extension for a fast finisher (the reading\'s On your own, §3.3.1 trends): sodium is 0.93 and chlorine 3.16; which is higher, and by how much? Chlorine, by 3.16 − 0.93 = 2.23.',
 [dict(show='s18-steps',stage='s18-sim:hcl',focus='s18-steps',note='The steps of every task today: write both values; subtract, add or divide; keep the unit (electronegativity values have none); explain with the model.'),
  dict(show=['s18-i','s18-i1'],stage='s18-sim:hcl',focus='s18-sim',note='I do: chlorine is 3.16 and hydrogen 2.20; how much higher is chlorine? Think aloud: step 1, both values; step 2, subtract the smaller from the larger.'),
  dict(show=['s18-i2','s18-i3'],stage='s18-sim:hcl',note='3.16 − 2.20 = 0.96. No unit. Chlorine pulls the pair closer, but less than fluorine does: fluorine\'s difference was 1.78 (slide 6).'),
  dict(hide=['s18-steps','s18-i1','s18-i2','s18-i3','s18-sim'],show=['s18-w','s18-w1','s18-sim2'],stage='s18-sim2:bemg',note='We do: beryllium needs 900 kJ/mol and magnesium 738 kJ/mol; how much less does magnesium need? Students say each step before the press: the larger value first, then subtract.'),
  dict(show=['s18-w2','s18-w3'],stage='s18-sim2:bemg',note='900 kJ/mol − 738 kJ/mol = 162 kJ/mol. Beryllium does not react with cold water; magnesium reacts very slightly. For a wrong step: "' + WEMSG + '"'),
  dict(hide=['s18-w','s18-i','s18-sim2'],show=['s18-yq','s18-yd','s18-steps'],note='You do: three tasks in the notebook. The steps card comes back beside them. Show each step and write the units. Each row has a sentence frame; the word bank is for all three. Read the three rows aloud.'),
  dict(timer=240,label='timer 4 min',note='Four minutes of silent work. Circulate and read the setups, not the numbers. Fast finishers: sodium is 0.93 and chlorine 3.16; which is higher, and by how much?'),
  dict(show='s18-a1',note='3.44 − 2.20 = 1.24. Oxygen pulls the pair closer. No unit.'),
  dict(show='s18-a2',note='520 kJ/mol − 403 kJ/mol = 117 kJ/mol. Rubidium needs 117 kJ/mol less, so it reacts faster: its outer electron is in level 5, farther out and more shielded.'),
  dict(show='s18-a3',note='4562 ÷ 496 = 9.2, more than 9 times. The second electron comes from level 2, close to the nucleus, shielded only by level 1. Extension: 3.16 − 0.93 = 2.23.')]))
# ---------- 19 checkpoint routine
steps = [('Think · 30 s','alone, no talking'),('Talk · 60 s','tell your partner, then listen'),('Write · 90 s','use the sentence frames'),('Self-check','tick each criterion; did you use a value or an observation?'),('Compare','read the sample and fix one line')]
sr = '\n'.join(f'        <li id="s19-s{k+1}"><b class="lbl">{a}</b><span>{b}</span></li>' for k,(a,b) in enumerate(steps))
S.append(slide('s19','t-routine','Checkpoint routine','Checkpoint','Objectives 3.3.1 to 3.3.4',f'''    <div class="card prompt"><p>Each checkpoint uses five steps.</p></div>
    {rail('s19')}
    <ol class="steprows">
{sr}
    </ol>''',
 'Routine for slides 20 to 22: think 30 s, talk 60 s, write 90 s, self-check, compare, as 3.2. The self-check adds: "Did you use a value or an observation?"',
 [dict(note='Explain that the routine repeats for each question.')]+
 [dict(cls=dict([(f's19-r{j+1}','done') for j in range(k)]+[(f's19-s{j+1}','') for j in range(k)]+[(f's19-r{k+1}','now'),(f's19-s{k+1}','now')]),label=['think','talk','write','self-check','compare'][k],note=n) for k,n in enumerate(['Think: silent, no pencils.','Talk: partner A first, then partner B.','Write: the sentence frames and word bank stay on screen.','Self-check: tick each criterion you met. Did you use a value or an observation?','Compare: read the sample answer and fix one line.'])]))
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
          dict(show=f'{p}-check',cls={f'{p}-r3':'done',f'{p}-r4':'now'},note='Students tick each criterion they met and fix one line. Did they use a value or an observation?'),
          dict(show=f'{p}-sample',hide=f'{p}-pr',cls={f'{p}-r4':'done',f'{p}-r5':'now'},note='The question steps back for the sample (the 35-word budget). ' + notes[1])]
    return slide(sid,'t-routine',title,'Checkpoint',ref,body,'Routine: think 30 s, talk 60 s, write 90 s, self-check, compare. The question stays on screen until the sample.',fr)
S.append(checkpoint('s20','Checkpoint 1','Objective 3.3.1',
  'A student says the pull in a bond is the same as ionization energy. Explain the difference.',
  'Read the question. What does each value describe?',
  [f'Ionization energy is about a lone {GAP} atom.',f'Its unit is {GAP}.',f'Electronegativity is about an atom in a {GAP}. It has no unit.'],
  ['gas','kJ/mol','bond','pm','shared'],
  ['a lone gas atom?','kJ/mol?','an atom in a bond, with no unit?'],
  'Ionization energy is about a lone gas atom. Its unit is kJ/mol. Electronegativity is about an atom in a bond. It has no unit.',
  ['Read the prompt aloud. Ask: what does each value describe, and what is its unit?','Compare with the sample. Reading §3.3.1: electronegativity describes an atom in a bond and has no unit on the Pauling scale; ionization energy describes a lone gas atom, in kJ/mol (slide 6).'],
  '"they are the same thing" (the blueprint\'s misconception 1: ' + MC[1] + ').'))
S.append(checkpoint('s21','Checkpoint 2','Objective 3.3.3',
  'A student says magnesium reacts faster than sodium, because it has more protons. Use the data to explain the error.',
  'Read the question. How many electrons does magnesium lose?',
  [f'Magnesium must lose {GAP} electrons.',SUP(f'Forming Mg²⁺ takes {GAP} kJ/mol.'),SUP(f'Forming Na⁺ takes only {GAP} kJ/mol.')],
  ['two','one','2189','496','738'],
  ['two electrons?','2189 kJ/mol?','496 kJ/mol?'],
  SUP('Magnesium must lose two electrons. Forming Mg²⁺ takes 2189 kJ/mol. Forming Na⁺ takes only 496 kJ/mol, so sodium reacts faster.'),
  ['Read the prompt aloud. Ask: how many electrons does magnesium lose, and what does that cost?','Compare with the sample. Reading §3.3.3: 738 kJ/mol + 1451 kJ/mol = 2189 kJ/mol, about 4.4 times sodium\'s 496 kJ/mol (slides 14 and 15).'],
  '"more protons, so faster" (the blueprint\'s misconception 5: ' + MC[5] + ').'))
S.append(checkpoint('s22','Checkpoint 3','Objective 3.3.4',
  'A student says halogens get more reactive down group 17, like the metals. Use the evidence to explain the error.',
  'Read the question. Which halogen set free the most?',
  [f'Chlorine set free {GAP} and iodine.',f'Iodine set free {GAP}.',f'Halogens {GAP} an electron, and small atoms pull it hardest.'],
  ['bromine','neither','gain','lose','both'],
  ['chlorine displaced both?','iodine displaced neither?','gaining, and a small atom?'],
  'Chlorine set free bromine and iodine. Iodine set free neither. Halogens gain an electron, and small atoms pull it hardest.',
  ['Read the prompt aloud. Ask: which halogen set free the most, and which the fewest?','Compare with the sample. Reading §3.3.4: chlorine displaced bromine and iodine, iodine displaced neither; a halogen gains an electron, and a small atom pulls it hardest (slides 16 and 17).'],
  '"like the metals, down the group" (the blueprint\'s misconception 6: ' + MC[6] + ').'))
# ---------- 23 predictions and exit ticket
def pa(p, n, letter, right, reason, lab):
    return f'''      <div class="card check done" id="{p}" data-label="{lab}" data-mode="none"><p class="tag">Question {n}</p><ol class="opts" data-lay="row"><li class="opt right"><b>{letter}</b><span>{right}</span></li></ol><p class="reason">{reason}</p></div>'''
SELF = ['farther out, more shielded','lost more easily','a small atom pulls harder','a value or an observation']
BANK23 = ['electronegativity','reactivity','ionization energy','second ionization energy']
BANK23b = ['displacement reaction','halide ion','energy level','shielding']
S.append(slide('s23','t-routine t-exit','Predictions and exit ticket','Exit ticket','Objectives 3.3.1 to 3.3.4',f'''    <div class="stack">
      <div class="phaseA" id="s23-A" data-label="answers">
        <div class="stack">
{pa('s23-p1',1,'C',QO1[2],'Fluorine is highest on the Pauling scale, 3.98.','answer 1')}
{pa('s23-p2',2,'B',QO2[1],'The Pauling scale compares atoms, so it has no unit.','answer 2')}
{pa('s23-p3',3,'A',QO3[0],'Magnesium must lose two electrons: 2189 kJ/mol against 496.','answer 3')}
        </div>
        <p class="handsup">Hands up if you predicted this.</p>
      </div>
      <div class="phaseB" id="s23-B" data-label="exit ticket">
        <div class="card prompt dq"><p>{DQ}</p></div>
        <ol class="rail"><li id="s23-r1">Claim</li><li id="s23-r2">Evidence</li><li id="s23-r3">Reasoning</li><li id="s23-r4">Self-check</li><li id="s23-r5">Sample</li></ol>
        <div class="rt-main">
          <div class="acc">
            <div class="card phase" id="s23-fr" data-label="claim"><p class="tag">Write</p><ol class="frames">
              <li id="s23-f1">Down groups 1 and 2, metals react faster because {GAP}. Up group 17, halogens react faster because {GAP}.</li>
              <li id="s23-f2" data-label="evidence">The evidence is {GAP}.</li>
              <li id="s23-f3" data-label="reasoning">Metals {GAP} electrons. Halogens {GAP} one.</li>
            </ol>
            <p class="bank" id="s23-bank"><b>Word bank:</b> {' '.join(f'<span>{b}</span>' for b in BANK23)}</p><p class="bank" id="s23-bank2">{' '.join(f'<span>{b}</span>' for b in BANK23b)}</p></div>
            <div class="card" id="s23-check" data-label="self-check"><p class="tag">Self-check: did you write</p><p class="chips">{''.join(f'<span class="chip"><span class="line">{c}</span></span>' for c in SELF)}</p></div>
            <div class="card reg" id="s23-sample" data-label="sample: claim"><p class="tag">Sample: claim</p><p>Down groups 1 and 2, metals react faster because their outer electrons are easy to lose. Up group 17, halogens react faster because a small atom pulls a new electron hard.</p></div>
            <div class="card reg" id="s23-sample2" data-label="sample: evidence and reasoning"><p class="tag">Sample: evidence and reasoning</p><p>The evidence is cesium\'s 376 kJ/mol and the displacement grid. Metals lose electrons. Halogens gain one.</p></div>
          </div>
          <div class="timer"></div>
        </div>
      </div>
    </div>''',
 'Predictions from slide 4 come back first; students check their letters. Each reason is the anticipation guide\'s own feedback, cut. Then the CER exit ticket on the driving question, which stays on screen throughout. '
 'The frames are the reading\'s own starters: claim "Down groups 1 and 2, metals react faster because ____" and "Up group 17, halogens react faster because ____"; evidence "The evidence is"; reasoning "Metals ____ electrons. Halogens ____ one." The bank is the reading\'s. Collect the exit tickets.',
 [dict(show=['s23-A','s23-p1'],note='Read question 1 again: which element pulls hardest on shared electrons in a bond? (The stems are said, not shown: the 35-word budget.) Answer 1: C, fluorine, a halogen. Fluorine is highest on the Pauling scale, 3.98 (slides 6 to 8). Hands up if you predicted it. Compare with the counts from slide 4. Listen for neon (misconception 2: ' + MC[2] + ').'),
  dict(hide='s23-p1',show='s23-p2',note='Read question 2 again: an atom\'s pull in a bond is given as a number; what is its unit? Answer 2: B, no unit. The Pauling scale compares atoms, so it has no unit; kJ/mol belongs to ionization energy (misconception 1).'),
  dict(hide='s23-p2',show='s23-p3',note='Read question 3 again: which metal reacts with cold water more slowly? Answer 3: A, magnesium. Magnesium must lose two electrons: 2189 kJ/mol against sodium\'s 496 (slide 15).'),
  dict(hide='s23-A',show=['s23-B','s23-fr','s23-f1'],cls={'s23-r1':'now'},note='Exit ticket on the driving question. Claim first: why do metals react faster down groups 1 and 2, and halogens faster up group 17?'),
  dict(show='s23-f2',cls={'s23-r1':'done','s23-r2':'now'},note='Evidence: a value or an observation from the deck, such as cesium\'s 376 kJ/mol (slide 11) or the displacement grid (slide 16).'),
  dict(show='s23-f3',cls={'s23-r2':'done','s23-r3':'now'},timer=180,label='write 3 min',note='Reasoning: what do metals do with electrons, and what do halogens do? Three minutes of writing.'),
  dict(show='s23-check',cls={'s23-r3':'done','s23-r4':'now'},note='Self-check with the four chips: farther out, more shielded; lost more easily; a small atom pulls harder; a value or an observation.'),
  dict(show='s23-sample',cls={'s23-r4':'done','s23-r5':'now'},note='Compare the claim with the sample.'),
  dict(hide=['s23-fr','s23-check'],show='s23-sample2',note='Compare the evidence and the reasoning with the sample; the whole sample is on screen. Collect the tickets.')]))
# ---------- 24 rate your learning
T = [(a, b, c) for (a, b), c in zip(ICAN, ['slides 6 to 9','slides 10 and 11','slides 14 and 15','slides 16 and 17'])]
def rt(a, b): return '\n'.join(f'        <li id="s24-t{k+1}"><span><b class="mono lbl">{x}</b> {y}</span><span class="rev small">Review: {z}</span></li>' for k, (x, y, z) in list(enumerate(T))[a:b])
S.append(slide('s24','t-routine','Rate your learning','Reflect','All objectives',f'''    <div class="scale lbl"><span>1 finger: not yet</span><span>2 fingers: almost</span><span>3 fingers: I can teach it</span></div>
    <div class="stack">
      <div id="s24-ra" data-label="targets, period 1">
      <ol class="rate">
{rt(0, 2)}
      </ol></div>
      <div id="s24-rb" data-label="targets, period 2">
      <ol class="rate">
{rt(2, 4)}
      </ol></div>
    </div>''',
 'Fingers 1 to 3 for each target. Students below 3 revisit the review slides named on the right, then the missions. The four targets come in two lists, period 1 and period 2 (the 35-word budget).',
 [dict(show='s24-ra',cls={'s24-t1':'now'},label='target 1',note='Explain the scale: 1 not yet, 2 almost, 3 I can teach it. Fingers for target 3.3.1. Note who shows 1 and point to the review slides.'),
  dict(cls={'s24-t1':'','s24-t2':'now'},label='target 2',note='Fingers for target 3.3.2. Note who shows 1 and point to the review slides.'),
  dict(hide='s24-ra',show='s24-rb',cls={'s24-t2':'','s24-t3':'now'},label='target 3',note='Fingers for target 3.3.3. Note who shows 1 and point to the review slides.'),
  dict(cls={'s24-t3':'','s24-t4':'now'},label='target 4',note='Fingers for target 3.3.4. Note who shows 1 and point to the review slides.'),
  dict(cls={'s24-t4':''},label='missions',note='Students who showed 1 or 2 start with the review slides; everyone then picks a mission on the next slide.')]))
# ---------- 25 next
S.append(slide('s25','t-summary tnext','Next','Next','Missions 3.3',f'''    <div class="mrow m3">
      <div class="mission card">{use('ic-pull','Icon: two nuclei pulling on a shared pair','',vb='0 0 160 120')}<b>Pull on electrons</b><span>5 cases</span></div>
      <div class="mission card">{use('ic-water','Icon: a beaker of water with a metal and bubbles','',vb='0 0 160 120')}<b>Metals in water</b><span>5 cases</span></div>
      <div class="mission card">{use('ic-tubes','Icon: three test tubes, two colored','',vb='0 0 160 120')}<b>Mystery halogen</b><span>6 displacement puzzles</span></div>
    </div>
    <div class="card"><p class="big">Next: Lesson 3.4 uses these trends to predict whole families.</p></div>''',
 'Missions for Lesson 3.3 (the missions page, missions-3-3.html): Pull on electrons (5 cases), Metals in water (5 cases), Mystery halogen (6 displacement puzzles). The reading\'s Next, cut to one line.',
 [dict(note='Point to the three missions. Next: Lesson 3.4 uses these trends to predict whole families of elements.')]))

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
