# Generates slides.html: the 25 slides of Lesson 3.2, Atomic radius and ionization energy (workshop/plan/3-2.md revision 2, section 5;
# brief 01, P2). Run by build.py 3 2. Helpers copied and adapted from parts/lessons/3-1/gen_slides.py (3.1's pattern) and eqline() from
# parts/lessons/8-6/gen_slides.py; lessons never import each other.
# Each animation is placed only in the rooms the scratch bench proved for its stage (gen_scratch.py ROOMS): the hook (pom); the launch
# with its caption band (trio); the 52/48 concept split, t-concept cw (bond; atom na to shield, ie0 and ie1); a wide concept slide's
# picture over its two-line caption band d1 (graph, ptable, the atom's rows and comparisons); slide 12's t-summary with the table over its
# band (ptable rsum); slide 18's t-example w58 picture column (atom p3cmp, graph iark). A card, a rule card, a prediction with no picture
# covers the picture area (pcover, the picture hidden), one card at a time, as 3.1 does; a check stands alone (pchk), its picture and cards
# hidden; the answer frame hides the question (3.1's pattern for the 35-word budget). A stage that moves (pom two, atom ie1) opens at
# rest on the frame before it and plays on the next press.
import json, os, re, html as H
OUT = os.path.join(os.path.dirname(__file__), 'slides.html')
def js(v): return json.dumps(v, ensure_ascii=False)
# minutes per frame (RULES 9: about 0.25 per reveal, a check and a rule card about a minute each, timers at least their minutes); each
# slide sums to the plan's minutes; budget.json holds the sums (period 1 42.0, period 2 46.25)
TIMES = {
 's01':[0.5], 's02':[0.25,0.75,0.5,0.5,0.5], 's03':[0.25,0.5,0.5,0.5,0.5,0.25,1.25], 's04':[0.5,0.75,0.75], 's05':[0.5,0.25,0.5,0.5,0.5,0.5,0.25],
 's06':[0.25,0.5,0.25,0.25,0.5,0.5,1.0,1.0,0.25], 's07':[0.25,0.5,0.25,0.5,0.5,0.25,1.0,1.0,0.25], 's08':[0.25,0.5,0.5,0.25,1.0,1.0,0.25],
 's09':[0.25,0.5,0.25,0.25,0.5,0.5,0.25,1.0,1.0,0.25], 's10':[0.25,0.5,0.5,0.5,0.5,1.0,1.0,0.25], 's11':[0.25,0.25,0.5,0.5,0.5,0.25,1.0,1.0,0.5],
 's12':[0.5,0.5,2.5],
 's13':[0.25,1.5,0.25,0.25,0.25], 's14':[0.25,0.25,0.5,0.5,0.5,0.25,1.0,1.0,0.25], 's15':[0.25,0.75,0.25,0.25,0.25,0.25,0.25,1.0,1.0,0.25],
 's16':[0.25,0.5,0.5,0.5,0.25,1.0,1.0,0.25], 's17':[0.25,0.5,0.5,0.25,0.5,0.5,0.5,1.0,1.0,0.25],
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
            f['show'] = sorted(f['show'], key=lambda i: bool(re.search(r'-(sim|row[a-z]?|cv\d?|cq|tk)$', i)))
    rows = ['{' + ','.join(f"{k}:{js(f[k])}" for k in ['show','hide','stage','cls','timer','focus','label','cue','t','note'] if k in f) + '}' for f in fr]
    return f"<script>Deck.frames('{sid}',[\n    " + ',\n    '.join(rows) + "\n  ]);</script>"
# a quantity never breaks across lines on screen: a number and its unit joined with a non-breaking space (3.2's units: pm, kJ/mol, kJ,
# cm, m), and a step of arithmetic kept with its number
def nb_text(t):
    t = re.sub(r'(\d\.?) (pm|kJ/mol|kJ|cm|m|mm|protons)(?![\w/³])', r'\1&nbsp;\2', t)
    t = re.sub(r'(\S) ([÷×−]) (\d)', r'\1&nbsp;\2&nbsp;\3', t)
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
# a working on screen breaks only right after its "=" (8.6's eqline): each piece up to and with its "=" a no-wrap span
def eqline(s):
    parts = s.split(' = ')
    return ' '.join(f'<span class="nw">{p}{" =" if k < len(parts) - 1 else ""}</span>' for k, p in enumerate(parts))
# an equation breaks only right after its arrow (8.6's EQ)
def EQ(s):
    parts = s.split(' → ')
    return ' '.join(f'<span class="nw">{p}{" →" if k < len(parts) - 1 else ""}</span>' for k, p in enumerate(parts))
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
    cs = ''.join(f'\n      <p class="caprow{(" " + c) if c else ""}" id="{i}" data-label={js(lab)}>{t}</p>' for i, t, lab, c in caps)
    return f'''    <div class="ptrow rows {cls}" id="{bid}" data-label="caption"><div class="stack">{cs}\n    </div></div>'''
def caps(p, rows, start=0):
    return [(f'{p}-p{k+start}', r[0], r[1], r[2] if len(r) > 2 else '') for k, r in enumerate(rows)]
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
def SUP(s): return s.replace('⁺', '<sup>+</sup>').replace('e⁻', 'e<sup>−</sup>').replace('⁻¹²', '<sup>−12</sup>').replace('⁻¹⁰', '<sup>−10</sup>')
# the word and mission icons (lesson sprite, new): the radius --rad, the nucleus --e, electrons --an, the shield band --muted
SPRITE = '''<svg class="sprite" aria-hidden="true" style="position:absolute;width:0;height:0;overflow:hidden"><defs>
<symbol id="ic-next" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M48 30v40l32-20Z" class="f-acc"/></symbol>
<symbol id="ic-back" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M72 30v40L40 50Z" class="f-acc"/></symbol>
<symbol id="ic-blank" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><rect x="34" y="30" width="52" height="34" rx="4" class="f-ink"/><path d="M52 74h16" class="k-ink" stroke-width="5" stroke-linecap="round"/></symbol>
<symbol id="ic-start" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M30 34v-8h10M90 34v-8H80M30 66v8h10M90 66v8H80" fill="none" class="k-acc" stroke-width="5" stroke-linecap="round"/><path d="M52 38v24l20-12Z" class="f-acc"/></symbol>
<symbol id="ic-rad" viewBox="0 0 160 120"><circle cx="70" cy="60" r="44" class="f-rads k-rad" stroke-width="4" stroke-dasharray="9 7"/><circle cx="70" cy="60" r="7" class="f-e"/><path d="M70 60h40" class="k-rad" stroke-width="5"/><path d="M110 50v20" class="k-rad" stroke-width="4"/></symbol>
<symbol id="ic-cov" viewBox="0 0 160 120"><circle cx="58" cy="60" r="38" class="f-rads"/><circle cx="102" cy="60" r="38" class="f-rads"/><circle cx="58" cy="60" r="6" class="f-e"/><circle cx="102" cy="60" r="6" class="f-e"/><path d="M58 98h44" class="k-ink" stroke-width="4"/><path d="M58 22h22" class="k-rad" stroke-width="5"/><path d="M80 14v100" class="k-rad" stroke-width="3" stroke-dasharray="5 5"/></symbol>
<symbol id="ic-pm" viewBox="0 0 160 120"><rect x="10" y="62" width="140" height="34" rx="6" class="f-card2 k-ink" stroke-width="3"/><path d="M24 62v12M44 62v18M64 62v12M84 62v18M104 62v12M124 62v18" class="k-ink" stroke-width="3"/><circle cx="80" cy="32" r="18" class="f-rads k-rad" stroke-width="4" stroke-dasharray="6 5"/></symbol>
<symbol id="ic-trend" viewBox="0 0 160 120"><path d="M14 104V12M14 104h136" class="k-ink" stroke-width="4"/><path d="M26 30l26 40 6-46 30 40 6-46 30 40" fill="none" class="k-muted" stroke-width="4"/><circle cx="26" cy="30" r="7" class="f-rad"/><circle cx="58" cy="24" r="7" class="f-rad"/><circle cx="94" cy="24" r="7" class="f-rad"/></symbol>
<symbol id="ic-nuc" viewBox="0 0 160 120"><circle cx="80" cy="60" r="34" class="f-ens k-e" stroke-width="4"/><path d="M66 60h28M80 46v28" class="k-e" stroke-width="7" stroke-linecap="round"/></symbol>
<symbol id="ic-shield" viewBox="0 0 160 120"><circle cx="80" cy="60" r="38" class="f-shield k-muted" stroke-width="3"/><circle cx="80" cy="60" r="24" fill="none" class="k-muted" stroke-width="3"/><circle cx="80" cy="60" r="11" class="f-ens k-e" stroke-width="3"/><circle cx="140" cy="60" r="11" class="f-an"/><path d="M134 60h12" class="k-card" stroke-width="3"/></symbol>
<symbol id="ic-inner" viewBox="0 0 160 120"><circle cx="80" cy="60" r="50" fill="none" class="k-rad" stroke-width="3" stroke-dasharray="7 6"/><circle cx="80" cy="60" r="28" fill="none" class="k-muted" stroke-width="3"/><circle cx="80" cy="60" r="10" class="f-ens k-e" stroke-width="3"/><circle cx="108" cy="60" r="8" class="f-an"/><circle cx="130" cy="60" r="10" class="f-an"/><path d="M125 60h10" class="k-card" stroke-width="3"/></symbol>
<symbol id="ic-ie" viewBox="0 0 160 120"><circle cx="56" cy="60" r="34" class="f-shield k-muted" stroke-width="3"/><circle cx="56" cy="60" r="12" class="f-ens k-e" stroke-width="3"/><path d="M96 60h34" class="k-ink" stroke-width="5"/><path d="M130 50l14 10-14 10Z" class="f-ink"/><circle cx="140" cy="28" r="11" class="f-an"/><path d="M134 28h12" class="k-card" stroke-width="3"/></symbol>
<symbol id="ic-detect" viewBox="0 0 160 120"><circle cx="66" cy="52" r="34" class="f-card2 k-ink" stroke-width="5"/><path d="M92 78l40 32" class="k-ink" stroke-width="10" stroke-linecap="round"/><path d="M46 62l12-16 10 10 14-20" fill="none" class="k-rad" stroke-width="4"/></symbol>
<symbol id="ic-model" viewBox="0 0 160 120"><circle cx="80" cy="60" r="48" fill="none" class="k-rad" stroke-width="3" stroke-dasharray="8 6"/><circle cx="80" cy="60" r="30" class="f-shield k-muted" stroke-width="3"/><circle cx="80" cy="60" r="13" class="f-ens k-e" stroke-width="3"/><circle cx="128" cy="60" r="10" class="f-an"/></symbol>
<symbol id="ic-rank" viewBox="0 0 160 120"><rect x="16" y="20" width="36" height="84" rx="4" class="f-rads k-rad" stroke-width="3"/><rect x="62" y="44" width="36" height="60" rx="4" class="f-rads k-rad" stroke-width="3"/><rect x="108" y="68" width="36" height="36" rx="4" class="f-rads k-rad" stroke-width="3"/><path d="M14 112h132" class="k-ink" stroke-width="4"/></symbol>
</defs></svg>'''

S = []
DQ = 'Why do atomic size and the energy to remove an electron change in a regular pattern across the periodic table?'
DQLONG = ('"Fluorine\'s radius is 57 pm, lithium\'s 128 pm and potassium\'s 203 pm. Why do atomic size and the energy to remove an '
          'electron change in a regular pattern across the periodic table?"')
# the blueprint's five misconceptions of Lesson 3.2, in its words (the lesson sheet), and the reading's "atoms want"
MC = {1: '"More protons and electrons make a bigger atom."', 2: '"An atom has a hard surface that can be measured."',
      3: '"Outer electrons or neutrons do the shielding."', 4: '"Down a group, extra protons push electrons outward."',
      5: '"A heavy metal such as iron is hardest to ionize."', 'want': '"An atom wants a full outer level."'}
MODEL = 'The model carries "Model, not a picture: the outer circle is to scale; the inner levels are not." (drawn on the picture): the nucleus is enlarged, the inner levels evenly spaced, the outer circle to scale.'
GRAPHCAP = 'The graph carries its source line and "Lines guide the eye between real data points." (drawn on the picture); a gap is a missing value, not a zero.'
# ---------- 1 cover
S.append(slide('s01','t-cover','Atomic radius and ionization energy','Lesson 3.2','Reading §3.2',f'''    <div class="card dq reg"><p class="tag">Driving question</p><p>{DQ}</p><p class="dqsub">Atoms differ in size. They differ in how tightly they hold electrons. We find the pattern, then explain it.</p></div>
    <div class="r800">
      <div class="key">{use('ic-next','Next button')}<b>Next</b><span>next step</span></div>
      <div class="key">{use('ic-back','Back button')}<b>Back</b><span>one step back</span></div>
      <div class="key">{use('ic-blank','Blank button')}<b>Blank</b><span>zoom part by part<br>twice fast: blank</span></div>
      <div class="key">{use('ic-start','Start button')}<b>Start</b><span>full screen</span></div>
    </div>''',
 '<b>Driving question.</b> The slides carry the reading\'s question; the line under it on this slide is the plan\'s (call 34). The blueprint\'s form, with the data: ' + DQLONG + ' Slide 3 shows the three atoms; slides 6 to 17 answer it; the exit ticket (slide 23) argues it. '
 '<b>Order.</b> 3.1 the table; 3.2 atomic radius and ionization energy; 3.3 electronegativity and reactivity; 3.4 families; then the Unit 3 case file. '
 '<b>Unit 2 comes first.</b> This deck uses protons and electrons, energy levels and valence electrons (Lesson 2.5) and 3.1\'s table. '
 '<b>Periods.</b> Period 1 (slides 1 to 12): radius, how it is measured, its graph and table, the model with three factors, across a period and down a group (3.2.1 and 3.2.2). '
 'Period 2 (slides 13 to 25): ionization energy, its graph and its explanation, rank and predict; I do, we do, you do; checkpoints and the exit ticket (3.2.3 and 3.2.4, with 3.2.1 and 3.2.2 retrieved). '
 '<b>No experiment.</b> The deck runs no experiment and shows no reaction. '
 '<b>Models.</b> The atom drawings are models: "Model, not a picture." The nucleus is enlarged, the inner levels are evenly spaced, and only the outer circle is to scale (the covalent radius). The rows of disks are drawn to scale from covalent radii. Missing values are gaps, never zeros. '
 '<b>The Unit 3 color code</b> (3.1\'s, legend on slide 5) with 3.2\'s additions: atomic radius cyan (--rad) and first ionization energy magenta (--ien), each with its unit; a table colored by a value uses one color, stronger for a larger value, and plain cells have no value in this data set; electrons blue discs with a minus sign; the nucleus a violet disc with its charge; the inner electrons\' shield a gray band. An estimate sits in a dashed chip, a data value in a solid chip. '
 '<b>Honors.</b> The reading\'s two Honors boxes are in slide 11\'s and slide 15\'s notes only: never on screen, never assessed. '
 '<b>Sources.</b> OpenStax Chemistry 2e 6.5; Cordero and others (2008), Covalent radii revisited; NIST Atomic Spectra Database (ionization energies, rounded to whole kJ/mol); Royal Society of Chemistry periodic table. '
 '<b>Clicker.</b> Logitech R800: Next = PageDown, Back = PageUp (while zoomed: exit the zoom), Start/stop = F5 then Escape, Blank = period. Blank zooms one part of the slide per press, animation first; '
 'the press after the last part exits; two fast presses on an unzoomed slide blank the screen. Mouse: click an option to mark it right or wrong; click the slide number or the section label for the slide list. '
 'Laptop: N notes, O overview, T theme, Ctrl+P run-sheet.',
 [dict(note='Two periods. Read the driving question aloud; students copy it. Show the four clicker buttons once, so a zoom or a blank screen is on purpose.')]))
# ---------- 2 hook: where does a pom-pom end? (an everyday model; no chemistry)
HL = [('A pom-pom is fuzzy. Its edge fades out.', None),
      ('It has no hard edge. How could you measure its size?', 'predict'),
      ('Push two together. Measure center to center: 8 cm.', 'center to center'),
      ('Half of that is one pom-pom\'s radius: 4 cm.', 'half')]
S.append(slide('s02','t-hook','Where does a pom-pom end?','Hook','Reading §3.2.1 (an everyday model)',f'''    {sim('s02-sim','pom','A fuzzy pom-pom over a ruler from 0 to 16 centimeters, its center over the 4 cm mark; then a second pom-pom slides in and presses against it, its center over the 12 cm mark, with a double arrow between the centers, 8 cm; then a radius arrow from one center to the midpoint, 4 cm.')}
    <div class="stack card band" id="s02-band">
''' + '\n'.join(f'      <p class="line" id="s02-l{k}"{(" data-label=" + js(l)) if l else ""}>{t}</p>' for k, (t, l) in enumerate(HL)) + '''
      <div class="anl" id="s02-an" data-label="an everyday model"><p class="tag">An everyday model</p><p class="anlt">No hard edge? Measure center to center, then take half.</p></div>
    </div>''',
 'No chemistry yet: an everyday model of the covalent radius. Every student can answer. The fuzz squashes where the two pom-poms touch, so center to center is the fair measure. '
 'Slide 6 does the same with atoms. Collect ideas; do not judge.',
 [dict(show='s02-l0',stage='s02-sim:one',focus='s02-sim',note='A pom-pom is fuzzy. Where does it end? Its edge fades out. The ruler is in centimeters.'),
  dict(hide='s02-l0',show='s02-l1',note='Prediction: it has no hard edge. How could you measure its size? Hands up with an idea. Count; do not judge.'),
  dict(hide='s02-l1',show='s02-l2',stage='s02-sim:two',note='Push two together. The fuzz squashes where they touch. Measure center to center: 8 cm, from the 4 cm mark to the 12 cm mark.'),
  dict(hide='s02-l2',show='s02-l3',stage='s02-sim:half',note='Half of that is one pom-pom\'s radius: 8 cm ÷ 2 = 4 cm. The prediction\'s answer: measure two together, take half.'),
  dict(hide='s02-l3',show='s02-an',note='An everyday model: no hard edge, so measure center to center, then take half. Slide 6 does the same with atoms.')]))
# ---------- 3 launch: more protons, a smaller atom?
LL = [('Lithium is in batteries. Its atom has 3 protons and a radius of 128 pm.', None),
      ('Fluorine has 9 protons, three times as many. Bigger or smaller atom?', 'predict'),
      ('Fluorine: 57 pm. Less than half as wide as lithium.', 'fluorine'),
      ('Potassium sits below lithium, with 19 protons. Bigger or smaller than lithium?', 'predict'),
      ('Potassium: 203 pm. The largest of the three.', 'potassium')]
S.append(slide('s03','t-launch','More protons, a smaller atom?','Launch','Reading §3.2 opener',f'''    {sim('s03-sim','trio','Atoms drawn to scale as soft disks with a dashed edge at the covalent radius: lithium, 3 protons, 128 picometers, in batteries; then fluorine, 9 protons, 57 picometers, in toothpaste; then potassium, 19 protons, 203 picometers, in bananas, below lithium in group 1; a 100 picometer scale bar.')}
    <div class="card band fband" id="s03-band"><div class="stack">
''' + '\n'.join(f'      <p class="line" id="s03-l{k}"{(" data-label=" + js(l)) if l else ""}>{t}</p>' for k, (t, l) in enumerate(LL)) + f'''
    </div></div>
    <div class="card dq" id="s03-dq" data-label="driving question"><p>{DQ}</p></div>
    <div class="qrow" id="s03-st" data-label="write 60 s"><ol class="frames"><li>I think more protons can make a smaller atom because {GAP}.</li></ol><div class="timer"></div></div>''',
 'The reading\'s opener: lithium in batteries, fluoride in toothpaste, potassium in bananas, the three atoms drawn to scale (pm is read "picometers"). '
 'Collect predictions by a show of hands. Listen for "more stuff, bigger atom" (the blueprint\'s misconception 1: ' + MC[1] + '). Do not resolve the question: slides 9 to 11 explain it. '
 'The drawing is to scale from covalent radii (its caption is on the picture).',
 [dict(show='s03-l0',stage='s03-sim:li',focus='s03-sim',note='Lithium is in batteries. Its atom has 3 protons and a radius of 128 picometers. A picometer is a trillionth of a meter.'),
  dict(hide='s03-l0',show='s03-l1',note='Prediction: fluorine has 9 protons, three times as many. Bigger or smaller atom? Hands up for bigger, then smaller. Listen for "more protons, bigger atom" (misconception 1).'),
  dict(hide='s03-l1',show='s03-l2',stage='s03-sim:f',note='Fluorine: 57 pm, less than half as wide as lithium (128 pm ÷ 2 = 64 pm). The first prediction\'s answer.'),
  dict(hide='s03-l2',show='s03-l3',note='Prediction: potassium sits below lithium in group 1, with 19 protons. Bigger or smaller than lithium? Hands up.'),
  dict(hide='s03-l3',show='s03-l4',stage='s03-sim:k',note='Potassium: 203 pm, the largest of the three. The second prediction\'s answer. More protons do not always mean a bigger atom.'),
  dict(hide=['s03-sim','s03-band'],show='s03-dq',note='Read the driving question. Students copy it at the top of the notebook page.'),
  dict(show='s03-st',timer=60,note='Sixty seconds with the starter. Collect two answers; do not correct. Slides 9 to 11 explain it; the exit ticket (slide 23) returns to it.')]))
# ---------- 4 predict now (the reading's anticipation guide ag3, ag4 and ag5 as A, B or C; plan call 11)
def pq(p, n, q, opts, lab, row=False):
    o = ''.join(f'<li class="opt"><b>{l}</b><span>{t}</span></li>' for l, t in zip('ABC', opts))
    return f'      <div class="card check" id="{p}" data-label="{lab}" data-mode="pick"><p class="tag">Question {n}</p><p class="q">{q}</p><ol class="opts{"" if row else " col1"}" data-lay="{"row" if row else "col"}">{o}</ol></div>'
Q1 = 'Removing an electron from an atom: does it take energy or release it?'
Q2 = 'Which element needs the most energy to lose an electron?'
Q3 = 'Does a larger atom always have a lower ionization energy?'
QO1 = ['It takes energy.','It releases energy.','No energy changes.']
QO2 = ['Iron, a heavy metal','Cesium, the largest atom','Helium, a noble gas']
QO3 = ['Yes, every time.','No. Usually, but not always.','Size and ionization energy are not related.']
S.append(slide('s04','t-routine pn','Predict now','Predict','Reading §3.2 Before you read',f'''    <div class="card prompt"><p>A = 1 finger, B = 2, C = 3.</p></div>
    <div class="pnq">
      <div class="stack top">
{pq('s04-q1',1,Q1,QO1,'question 1')}
{pq('s04-q2',2,Q2,QO2,'question 2')}
{pq('s04-q3',3,Q3,QO3,'question 3')}
      </div>
    </div>''',
 'No answers on this slide. Students keep their letters; slide 23 returns all three answers. The questions are the reading\'s anticipation guide statements ag3, ag4 and ag5 as A, B or C. '
 'ag1 ("An atom with more protons is always larger.") and ag2 ("Atoms get larger down a group.") are left out: the launch shows both (plan call 11).',
 [dict(show='s04-q1',note='Hands up: one finger A, two B, three C. Count and write the counts on the board. Do not react. A mouse click on an option only highlights it; there is no grading on this slide. Listen for "it releases energy" (the reading\'s ag3).'),
  dict(hide='s04-q1',show='s04-q2',note='Count hands. Listen for "iron, a heavy metal" (misconception 5: ' + MC[5] + ').'),
  dict(hide='s04-q2',show='s04-q3',note='Count hands. Keep the counts for slide 23.')]))
# ---------- 5 targets and words
GL = {'atomic radius':'radio atómico','covalent radius':'radio covalente','picometer':'picómetro','periodic trend':'tendencia periódica','nuclear charge':'carga nuclear',
      'shielding':'apantallamiento','inner electron':'electrón interno','valence electron':'electrón de valencia','first ionization energy':'primera energía de ionización'}
W = [('ic-rad','atomic radius',GL['atomic radius'],'the size of an atom; in this lesson, its covalent radius'),
     ('ic-cov','covalent radius',GL['covalent radius'],'an atom\'s size, measured from two bonded atoms of the element'),
     ('ic-pm','picometer',GL['picometer'],'a unit for atoms: 1 pm = 10⁻¹² m, a trillionth of a meter'),
     ('ic-trend','periodic trend',GL['periodic trend'],'a change in a property that repeats in every period'),
     ('ic-nuc','nuclear charge',GL['nuclear charge'],'the positive charge of the nucleus, equal to its number of protons'),
     ('ic-shield','shielding',GL['shielding'],'the effect of inner electrons on the pull an outer electron feels'),
     ('ic-inner','inner electron, valence electron',GL['inner electron'] + ', ' + GL['valence electron'],'inner electrons are in lower levels; valence electrons are in the highest level'),
     ('ic-ie','first ionization energy',GL['first ionization energy'],'the energy to remove one electron from each atom of a gas')]
WIC = {'ic-rad':'an atom with a dashed outer circle and a radius line','ic-cov':'two overlapping atoms with their nuclei and half the distance marked','ic-pm':'a ruler under a small atom',
       'ic-trend':'a sawtooth line that rises and falls','ic-nuc':'a nucleus with a plus sign','ic-shield':'a gray band of inner electrons between the nucleus and an outer electron',
       'ic-inner':'inner rings and an outer electron','ic-ie':'an electron leaving an atom with an arrow'}
wcs = [f'        <div class="wcard" id="s05-w{k+1}">{use(i,"Icon: "+WIC[i],vb="0 0 160 120")}<p class="t">{t} <span class="es">({es})</span></p><p class="m">{SUP(m)}</p></div>' for k,(i,t,es,m) in enumerate(W)]
ICAN = [('3.2.1','read radius and ionization energy graphs to find their patterns.'),('3.2.2','explain the radius trend with nuclear charge, levels and shielding.'),
        ('3.2.3','explain the ionization energy trend with the same model.'),('3.2.4','rank elements and predict missing values from their neighbors.')]
SW = {'nuc':'<svg class="sw" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="16" class="f-ens k-e" stroke-width="3"/></svg>',
      'el':'<svg class="sw" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="14" class="f-an"/><path d="M13 20h14" class="k-card" stroke-width="4"/></svg>',
      'band':'<svg class="sw" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17" class="f-shield k-muted" stroke-width="2"/></svg>',
      'ramp':'<span class="rampbar" aria-hidden="true"></span>','plain':'<span class="plaincell" aria-hidden="true"></span>'}
LEG = [('Quantities', '<span class="chip z"><span>atomic number (protons)</span></span><span class="chip rad"><span>atomic radius (pm)</span></span><span class="chip ien"><span>first ionization energy (kJ/mol)</span></span><span class="chip pred"><span>estimate</span></span>'),
       ('Atom model', f'<span class="chip sw2">{SW["nuc"]}<span>+ nucleus</span></span><span class="chip sw2">{SW["el"]}<span>− electron</span></span><span class="chip sw2">{SW["band"]}<span>inner electrons: shielding</span></span>'),
       ('Table colors', f'<span class="chip sw2">{SW["ramp"]}<span>small to large</span></span><span class="chip sw2">{SW["plain"]}<span>no value in this data set</span></span>')]
S.append(slide('s05','t-words','Targets and words','Targets','Reading §3.2 Vocabulary',f'''    <div class="stack">
      <div class="card" id="s05-ican" data-label="targets, period 1"><p class="tag">I can (period 1)</p><ul class="ican">
''' + '\n'.join(f'        <li><b>{a}</b><span>{b}</span></li>' for a, b in ICAN[:2]) + '</ul></div>\n' + '''      <div class="card" id="s05-ican2" data-label="targets, period 2"><p class="tag">I can (period 2)</p><ul class="ican">
''' + '\n'.join(f'        <li><b>{a}</b><span>{b}</span></li>' for a, b in ICAN[2:]) + '</ul></div>\n' + '\n'.join(f'''      <div class="words w2" id="s05-w{chr(97+k)}" data-label="words {2*k+1} and {2*k+2}">
{chr(10).join(wcs[2*k:2*k+2])}
      </div>''' for k in range(4)) + '\n      <div class="card u3leg" id="s05-leg" data-label="color code"><p class="tag">The Unit 3 color code</p>' + ''.join(f'<div class="legrow"><p class="lbl">{a}</p><div class="chips">{b}</div></div>' for a, b in LEG) + '''</div>
    </div>''',
 'The four targets of Lesson 3.2. Spanish cognates from the unit glossary (GLOSS). The meanings are the glossary\'s, cut to 14 words or fewer; the covalent radius card does not say "half" and the shielding card does not say "block", since slides 6 and 9 ask students to predict them (plan call 12). '
 'The Unit 3 color code: 3.1\'s, with 3.2\'s additions. Atomic number violet, atomic radius cyan, first ionization energy magenta, an estimate in a dashed chip; the nucleus a violet disc, an electron a blue disc with a minus sign, the inner electrons a gray band; a table colored by a value: stronger color, larger value; plain cells have no value. Every color comes with its words.',
 [dict(show='s05-ican',note='Read the targets of period 1. Students copy 3.2.1 and 3.2.2. They rate themselves on slide 24.'),
  dict(hide='s05-ican',show='s05-ican2',note='Read the targets of period 2. Students copy 3.2.3 and 3.2.4.'),
  dict(hide='s05-ican2',show='s05-wa',note='Choral reading: English term, then the Spanish cognate. Atomic radius (radio atómico): the size of an atom; in this lesson, its covalent radius. Covalent radius (radio covalente): an atom\'s size, measured from two bonded atoms of the element.'),
  dict(hide='s05-wa',show='s05-wb',note='Picometer (picómetro): a unit for atoms, 1 pm = 10⁻¹² m, a trillionth of a meter. Periodic trend (tendencia periódica): a change in a property that repeats in every period.'),
  dict(hide='s05-wb',show='s05-wc',note='Nuclear charge (carga nuclear): the positive charge of the nucleus, equal to its number of protons. Shielding (apantallamiento): the effect of inner electrons on the pull an outer electron feels.'),
  dict(hide='s05-wc',show='s05-wd',note='Inner electron and valence electron (electrón interno, electrón de valencia): inner electrons are in lower levels; valence electrons are in the highest level (Lesson 2.5). First ionization energy (primera energía de ionización): the energy to remove one electron from each atom of a gas.'),
  dict(hide='s05-wd',show='s05-leg',note='The Unit 3 color code, with 3.2\'s additions. Quantities: atomic number violet, atomic radius cyan, first ionization energy magenta, an estimate dashed. The atom model: the nucleus, an electron with its minus sign, the gray shield band. Table colors: stronger color, larger value; plain cells have no value in this data set.')]))
# ---------- 6 how large is an atom? (52/48: the bond picture left, the captions and cards right; the rule card and the check over the body)
C6 = [('An atom has no hard edge. Its electrons fade out slowly.', None),('An atom has no edge to measure to. What could chemists measure instead?', 'predict'),
      ('Two bonded atoms of one element. Measure from nucleus to nucleus.', 'nucleus to nucleus'),('Half of that distance is the covalent radius.', 'half')]
S.append(slide('s06','t-concept cw','How large is an atom?','Radius','Reading §3.2.1',f'''    {sim('s06-sim','bond','An illustration: one atom, a nucleus dot in a soft electron cloud that fades out with no edge; then two bonded atoms of one element with overlapping clouds and a double arrow from nucleus to nucleus, d, the distance between nuclei; then an arrow from one nucleus to the midpoint, r = d ÷ 2, the covalent radius.')}
    <div class="col acc">
{capcard('s06-cap', C6)}
{lines('s06-pm','Picometers',[SUP('Atoms are tiny. Radii are in picometers: 1 pm = 10⁻¹² m.'),'Lithium: ' + eqline(SUP('128 pm = 1.28 × 10⁻¹⁰ m.'))],'picometers')}
{lines('s06-fair','A fair comparison',['Use one kind of radius from one data set.','Noble gases have no value here. They form few or no compounds.'],'a fair comparison')}
    </div>
{cover('s06-cv',rulecard('s06-rule',['Atomic radius here means the covalent radius.','It is half the distance between two bonded nuclei.','Compare radii from one data set only.']),'rule')}
{cover('s06-cq',check('s06','Two bonded atoms of an element have nuclei 200 pm apart. What is its covalent radius?',['200 pm','100 pm','400 pm'],False,'B. ' + eqline('200 pm ÷ 2 = 100 pm.') + ' The radius is half the distance.','B',
  ['200 pm is the distance between the nuclei. It covers two atoms. Divide by 2.','Right. 200 pm ÷ 2 = 100 pm. The radius is half the distance.','The radius is half the distance, not double it. Divide 200 pm by 2.']),'check','pcover pchk')}''',
 'The reading\'s §3.2.1. An atom has no hard edge (misconception 2: ' + MC[2] + '), so chemists measure the distance between the nuclei of two bonded atoms of the element and take half: the covalent radius. '
 'The illustration is unnumbered (plan call 8): Cordero radii are averages over many compounds. The drawing carries "Illustration." '
 'The reading\'s Watch, worked aloud: 128 pm in meters. Recall 1 pm = 10⁻¹² m; multiply 128 × 10⁻¹² m; rewrite 1.28 × 10⁻¹⁰ m. '
 'A radius measured another way (metallic, ionic) can differ by tens of picometers, so compare radii from one data set. This lesson\'s data set: Cordero and others (2008), averaged from many thousands of bond lengths. '
 'Wow fact (the reading\'s On your own): about 2 million cesium atoms side by side span 1 mm. Bank items said aloud: r1 (how is the covalent radius found? Half the distance between the nuclei of two bonded atoms) and r2 (why are the noble gases missing? They form few or no compounds, so there are few bonded atoms to measure).',
 [dict(show=['s06-sim','s06-cap','s06-cap-l0'],stage='s06-sim:cloud',focus='s06-sim',note='An atom has no hard edge: its electron cloud fades out slowly. Listen for "an atom is a hard ball" (misconception 2: ' + MC[2] + '). The picture is an illustration.'),
  dict(hide='s06-cap-l0',show='s06-cap-l1',note='Prediction: an atom has no edge to measure to. What could chemists measure instead? Hands up for ideas. Count; do not judge.'),
  dict(hide='s06-cap-l1',show='s06-cap-l2',stage='s06-sim:pair',note='Two bonded atoms of one element: their clouds overlap. Measure from nucleus to nucleus: d, the distance between nuclei. The prediction\'s answer.'),
  dict(hide='s06-cap-l2',show='s06-cap-l3',stage='s06-sim:half',note='Half of that distance is the covalent radius: r = d ÷ 2. The midpoint is inside the overlap. Like the pom-poms on slide 2.'),
  dict(hide='s06-cap',show='s06-pm',note='Atoms are tiny, so radii are in picometers. The reading\'s Watch: 128 pm × 10⁻¹² m per pm = 1.28 × 10⁻¹⁰ m. Recall, multiply, rewrite.'),
  dict(hide='s06-pm',show='s06-fair',note='A fair comparison: one kind of radius from one data set (Cordero and others, 2008). The noble gases have no value here: they form few or no compounds. Say r2 aloud.'),
  dict(hide=['s06-sim','s06-fair'],show=['s06-cv','s06-rule'],note='Students copy the rule card: atomic radius here means the covalent radius, half the distance between two bonded nuclei; compare radii from one data set only. Say r1 aloud.'),
  dict(hide='s06-cv',show=['s06-cq','s06-check'],note='Hands up for A, B or C. The check stands alone. Listen for "200 pm" (the whole distance).'),
  dict(show='s06-ans',hide='s06-q',cls={'s06-b':'right','s06-check':'done'},note='The question steps back for the answer line (the 35-word budget). ' + ans_note('B','100 pm. 200 pm ÷ 2 = 100 pm; the radius is half the distance.',[('A','200 pm','200 pm is the distance between the nuclei; it covers two atoms, so divide by 2.'),('C','400 pm','the radius is half the distance, not double it; divide 200 pm by 2.')]) + ' The bank\'s u32-s-def.')]))
# ---------- 7 atomic radius against atomic number (wide; the graph over d1; the rule card and the check cover it)
S.append(slide('s07','t-concept wide','Atomic radius against atomic number','Radius','Reading §3.2.1',f'''    {sim('s07-sim','graph','Atomic radius in picometers against atomic number: hydrogen to chlorine; then elements 1 to 56 with gaps for missing values; then lithium, sodium, potassium, rubidium and cesium ringed, each tooth starting at a group 1 metal; then period 3 banded, sodium 166 pm and chlorine 102 pm; then an arrow from chlorine up to potassium, a new period, 203 pm.')}
{band('s07-row','d1',caps('s07',[('Radius against atomic number, hydrogen to chlorine. Each point is one element.','radius graph'),('Periods 2 and 3 fall from left to right. What will the rest do?','predict'),
  ('Elements 1 to 56. Gaps mark missing values, not zeros.','elements 1 to 56'),('It rises and falls like a saw. Each tooth starts at a group 1 metal.','the teeth'),
  ('Across period 3 the radius falls: sodium 166 pm, chlorine 102 pm.','period 3'),('Then it jumps to potassium, 203 pm, as a new period starts.','the jump')]))}
{cover('s07-cv',rulecard('s07-rule',['Radius generally decreases across a period.','It increases down a group.','A pattern that repeats in every period is a periodic trend.']),'rule')}
{cover('s07-cq',check('s07','On the radius graph, where does the radius jump up?',['At each halogen','A little at every step, as atomic number rises','At each group 1 metal, the start of a new period'],True,'C. A new period starts a new energy level, so the radius jumps.','C',
  ['The halogens are the smallest atoms in their periods. The jump comes after the noble gas.','Across a period the radius falls at every step. It rises only where a period begins.','Right. A new period starts a new energy level, so the radius jumps.']),'check','pcover pchk')}''',
 'The reading\'s trend plot, §3.2.1. ' + GRAPHCAP + ' The gaps are the noble gases (no compounds, so no covalent radius) and the transition metals (not in this data set). '
 'Misconception 1 (' + MC[1] + '): the protons rise all along the graph while the size falls in each period. The flat stretch from gallium to bromine waits for slide 10. '
 'Bank item said aloud: r3 (which element is the largest atom in each period from 2 to 6? The group 1 metal at the start of the period, such as sodium at 166 pm).',
 [dict(show=['s07-sim','s07-row','s07-p0'],stage='s07-sim:r23',focus='s07-sim',note='Radius against atomic number, hydrogen (1) to chlorine (17). Each point is one element. The axes already run to 56. ' + GRAPHCAP),
  dict(hide='s07-p0',show='s07-p1',note='Prediction: periods 2 and 3 fall from left to right. What will the rest of the graph do? Students sketch it. Count a few ideas.'),
  dict(hide='s07-p1',show='s07-p2',stage='s07-sim:rall',note='Elements 1 to 56. The gaps are missing values, not zeros: the noble gases form no compounds, and the transition metals are not in this data set.'),
  dict(hide='s07-p2',show='s07-p3',stage='s07-sim:rteeth',note='It rises and falls like a saw: each tooth starts at a group 1 metal, lithium, sodium, potassium, rubidium, cesium. The prediction\'s answer. Say r3 aloud.'),
  dict(hide='s07-p3',show='s07-p4',stage='s07-sim:racross',note='Across period 3 the radius falls: sodium 166 pm, chlorine 102 pm. The protons go up; the size goes down (misconception 1).'),
  dict(hide='s07-p4',show='s07-p5',stage='s07-sim:rjump',note='Then it jumps to potassium, 203 pm, as a new period starts.'),
  dict(hide=['s07-sim','s07-row','s07-p5'],show=['s07-cv','s07-rule'],note='Students copy the rule card: radius generally decreases across a period and increases down a group; a pattern that repeats in every period is a periodic trend.'),
  dict(hide='s07-cv',show=['s07-cq','s07-check'],note='Hands up for A, B or C. The check stands alone.'),
  dict(show='s07-ans',hide='s07-q',cls={'s07-c':'right','s07-check':'done'},note=ans_note('C','at each group 1 metal, the start of a new period: a new period starts a new energy level, so the radius jumps.',[('A','at each halogen','the halogens are the smallest atoms in their periods; the jump comes after the noble gas.'),('B','a little at every step','across a period the radius falls at every step; it rises only where a period begins.')]) + ' The bank\'s u32-s-rgraph.')]))
# ---------- 8 radius on the periodic table (wide; the table over d1)
S.append(slide('s08','t-concept wide','Radius on the periodic table','Radius','Reading §3.2.1',f'''    {sim('s08-sim','ptable','The periodic table in order of atomic number; then each cell colored by its atomic radius, stronger color for a larger atom, plain cells with no value in this data set, a legend from 31 to 244 picometers; then cesium ringed, 244 pm, the largest at the lower left, hydrogen ringed, 31 pm, and fluorine ringed, 57 pm, the smallest at the upper right.')}
{band('s08-row','d1',caps('s08',[('The same data on the table, in order of atomic number.','the table'),('Color each cell by its radius. Where will the largest atoms be?','predict'),
  ('Stronger color, larger atom. Plain cells have no value in this data set.','colored by radius'),('Largest at the lower left: cesium, 244 pm. Smallest: hydrogen, 31 pm.','the corners')]))}
{cover('s08-cv',rulecard('s08-rule',['On the table, atoms get larger toward the lower left.','They get smaller toward the upper right.']),'rule')}
{cover('s08-cq',check('s08','On the table colored by atomic radius, where are the largest atoms?',['At the lower left','At the upper right','At the lower right'],False,'A. Radius grows down a group and shrinks across a period. Cesium is 244 pm.','A',
  ['Right. Radius grows down a group and shrinks across a period. Cesium is 244 pm.','The upper right holds the smallest atoms, such as fluorine, 57 pm.','Atoms shrink across a period. The largest start the bottom periods.']),'check','pcover pchk')}''',
 'The reading\'s §3.2.1, the table colored by atomic radius (3.1\'s table). The colored stages carry the source line. Words say "stronger color, larger value", never "darker": the ramp lightens in the dark theme. '
 'Hydrogen has only one occupied level, so it is the smallest. 31 of 118 cells have a radius in this data set. The reading\'s second paragraph (color by ionization energy: the pattern reverses) waits for slide 17.',
 [dict(show=['s08-sim','s08-row','s08-p0'],stage='s08-sim:plain',focus='s08-sim',note='The same data on the table, in order of atomic number (3.1\'s table).'),
  dict(hide='s08-p0',show='s08-p1',note='Prediction: color each cell by its radius. Where will the largest atoms be? Students point to a corner. Count.'),
  dict(hide='s08-p1',show='s08-p2',stage='s08-sim:rcolor',note='Stronger color, larger atom. Plain cells have no value in this data set: 31 of 118 elements have a covalent radius here.'),
  dict(hide='s08-p2',show='s08-p3',stage='s08-sim:rcorner',note='Largest at the lower left: cesium, 244 pm. Smallest: hydrogen, 31 pm, with one occupied level; fluorine, 57 pm, is the smallest at the upper right. The prediction\'s answer.'),
  dict(hide=['s08-sim','s08-row','s08-p3'],show=['s08-cv','s08-rule'],note='Students copy the rule card: atoms get larger toward the lower left and smaller toward the upper right.'),
  dict(hide='s08-cv',show=['s08-cq','s08-check'],note='Hands up for A, B or C. The check stands alone.'),
  dict(show='s08-ans',hide='s08-q',cls={'s08-a':'right','s08-check':'done'},note=ans_note('A','at the lower left: radius grows down a group and shrinks across a period; cesium is 244 pm.',[('B','at the upper right','the upper right holds the smallest atoms, such as fluorine, 57 pm.'),('C','at the lower right','atoms shrink across a period; the largest start the bottom periods.')]) + ' The bank\'s u32-r4.')]))
# ---------- 9 a model with three factors (52/48: the model left, the captions right)
C9 = [('Sodium\'s model: the nucleus, two inner levels, one outer electron.', None),('Factor 1, nuclear charge: 11 protons pull on every electron.', 'factor 1'),
      ('Factor 2, energy level: the outer electron is in level 3, farther out.', 'factor 2'),('Ten electrons sit between the nucleus and the outer electron. What do they do?', 'predict'),
      ('Factor 3, shielding: inner electrons block part of the pull.', 'factor 3')]
S.append(slide('s09','t-concept cw','A model with three factors','The model','Reading §3.2.2',f'''    {sim('s09-sim','atom','A model of a sodium atom: the nucleus, plus 11, two inner levels with 2 and 8 electrons, one outer electron on a dashed outer circle drawn to scale, 166 picometers; then pull arrows toward the nucleus; then the outer level ringed, level 3; then a gray shield band inside the inner levels, 10 inner electrons, and the pull arrow on the outer electron stopping at the band.')}
    <div class="col acc">
{capcard('s09-cap', C9)}
    </div>
{cover('s09-cv0',card('s09-c0','A model','A model explains these patterns. Sodium has 11 protons and 11 electrons.','a model'),'card')}
{cover('s09-cv1',card('s09-c1','Not wanting','Atoms do not "want" anything. The pull of the nucleus is the real reason.','not wanting'),'card')}
{cover('s09-cv',rulecard('s09-rule',['Three factors set the pull on the outer electrons.','More protons pull harder.','Higher levels are farther out.','Inner electrons block part of the pull.']),'rule')}
{cover('s09-cq',check('s09','In the atom model, what is shielding?',['Outer electrons protect the nucleus from other atoms.','Neutrons block part of the protons\' pull.','Inner electrons cancel part of the nucleus\'s pull on the outer electrons.'],True,'C. 10 inner electrons shield sodium\'s outer electron.','C',
  ['Shielding is about the pull on the outer electrons. The inner electrons do it.','Neutrons have no charge, so they do not change the pull.','Right. In sodium, 10 inner electrons shield the outer electron from most of the pull.']),'check','pcover pchk')}''',
 'The reading\'s §3.2.2: three factors set the pull on the outer electrons, the valence electrons, and so the size. ' + MODEL + ' '
 'Misconception 3 (' + MC[3] + '). The Unit 2 shorthand "an atom wants a full level" is not a reason: atoms want nothing; the pull of the nucleus is the reason.',
 [dict(show=['s09-cv0','s09-c0'],note='A model explains these patterns. Sodium has 11 protons and 11 electrons (Lesson 2.5).'),
  dict(hide='s09-cv0',show=['s09-sim','s09-cap','s09-cap-l0'],stage='s09-sim:na',focus='s09-sim',note='Sodium\'s model: the nucleus (plus 11), two inner levels with 2 and 8 electrons, one outer electron on the dashed outer circle, 166 pm. ' + MODEL),
  dict(hide='s09-cap-l0',show='s09-cap-l1',stage='s09-sim:nuc',note='Factor 1, nuclear charge: 11 protons pull on every electron. The arrows point toward the nucleus.'),
  dict(hide='s09-cap-l1',show='s09-cap-l2',stage='s09-sim:lvl',note='Factor 2, energy level: the outer electron is in level 3, farther from the nucleus.'),
  dict(hide='s09-cap-l2',show='s09-cap-l3',note='Prediction: ten electrons sit between the nucleus and the outer electron. What do they do? Hands up for ideas. Listen for "the neutrons block" or "the outer electrons shield" (misconception 3).'),
  dict(hide='s09-cap-l3',show='s09-cap-l4',stage='s09-sim:shield',note='Factor 3, shielding: the 10 inner electrons block part of the pull, so the outer electron feels much less than plus 11. The prediction\'s answer.'),
  dict(hide=['s09-sim','s09-cap'],show=['s09-cv1','s09-c1'],note='Atoms do not "want" anything. The pull of the nucleus is the real reason. Listen for "it wants a full level" (' + MC['want'] + ').'),
  dict(hide='s09-cv1',show=['s09-cv','s09-rule'],note='Students copy the rule card: three factors set the pull; more protons pull harder; higher levels are farther out; inner electrons block part of the pull.'),
  dict(hide='s09-cv',show=['s09-cq','s09-check'],note='Hands up for A, B or C. The check stands alone. Listen for "neutrons" (misconception 3).'),
  dict(show='s09-ans',hide='s09-q',cls={'s09-c':'right','s09-check':'done'},note=ans_note('C','inner electrons cancel part of the nucleus\'s pull on the outer electrons; in sodium, 10 inner electrons shield the outer electron from most of the pull.',[('A','outer electrons protect the nucleus','shielding is about the pull on the outer electrons; the inner electrons do it.'),('B','neutrons','neutrons have no charge, so they do not change the pull.')]) + ' The bank\'s u32-r5.')]))
# ---------- 10 across a period, atoms shrink (wide; the rows of disks and the pair over d1)
S.append(slide('s10','t-concept wide','Across a period, atoms shrink','Across a period','Reading §3.2.2',f'''    {sim('s10-sim','atom','Sodium to chlorine drawn to scale as disks in a row, the nuclear charge in each, with rows for protons, 11 to 17, inner electrons, 10 each, and radius, 166 to 102 picometers; then sodium and chlorine as models on one scale: 6 more protons, the same 10 inner electrons, the same level 3, 166 pm and 102 pm.')}
{band('s10-row','d1',caps('s10',[('Every new electron joins level 3. The inner electrons stay at 10.','period 3'),('Chlorine: 6 more protons, the same shielding. The pull grows, so the atom shrinks.','chlorine')]))}
{cover('s10-cv0',card('s10-c0','Period 3','Across period 3, each element has one more proton than the last.','period 3'),'card')}
{cover('s10-cv1',card('s10-c1','Predict','Each step also adds one electron. Which level does it join?','predict'),'card')}
{cover('s10-cv2',lines('s10-c2','The model misses a detail',['From gallium, 122 pm, to bromine, 120 pm, the radius barely changes.','A model can explain the main pattern and still miss details.'],'a detail'),'card')}
{cover('s10-cv',rulecard('s10-rule',['Across a period, the nuclear charge increases.','The inner electrons stay the same.','The outer electrons are pulled closer, so atoms get smaller.']),'rule')}
{cover('s10-cq',check('s10','Chlorine (102 pm) is smaller than sodium (166 pm). Why?',['Its extra electrons attract each other.','It has 6 more protons on the same level, with the same 10 inner electrons.','Its outer electrons are in a lower level.'],True,'B. A stronger pull draws level 3 closer.','B',
  ['Electrons repel each other. The extra protons pull the outer level closer.','Right. The pull on level 3 is stronger, so its electrons are drawn closer.','Both atoms are in period 3. Both have their outer electrons in level 3.']),'check','pcover pchk')}''',
 'The reading\'s §3.2.2, across a period. Electrons in the same level shield each other very little. The rows of disks are drawn to scale from covalent radii; the pair carries the model caption. '
 'The flat stretch from gallium (122 pm) to bromine (120 pm): the d electrons that cause it are beyond this course (SEP 2(A)): a model can explain the main pattern and still miss details. '
 'Misconception 1 (' + MC[1] + '). The size difference, 166 pm − 102 pm = 64 pm, is slide 18\'s I do.',
 [dict(show=['s10-cv0','s10-c0'],note='Across period 3, each element has one more proton than the last: sodium 11 to chlorine 17.'),
  dict(hide='s10-cv0',show=['s10-cv1','s10-c1'],note='Prediction: each step also adds one electron. Which level does it join? Hands up for a level number. Count.'),
  dict(hide='s10-cv1',show=['s10-sim','s10-row','s10-p0'],stage='s10-sim:p3',focus='s10-sim',note='Every new electron joins level 3. The inner electrons stay at 10. The prediction\'s answer. The disks are drawn to scale from covalent radii.'),
  dict(hide='s10-p0',show='s10-p1',stage='s10-sim:p3cmp',note='Chlorine: 6 more protons, the same shielding (10 inner electrons), the same level 3. The pull grows, so the atom shrinks: 166 pm to 102 pm. ' + MODEL),
  dict(hide=['s10-sim','s10-row','s10-p1'],show=['s10-cv2','s10-c2'],note='The model misses a detail: from gallium, 122 pm, to bromine, 120 pm, the radius barely changes. The reason (d electrons) is beyond this course. A model can explain the main pattern and still miss details.'),
  dict(hide='s10-cv2',show=['s10-cv','s10-rule'],note='Students copy the rule card: across a period, the nuclear charge increases, the inner electrons stay the same, and the outer electrons are pulled closer, so atoms get smaller.'),
  dict(hide='s10-cv',show=['s10-cq','s10-check'],note='Hands up for A, B or C. The check stands alone. Listen for "more electrons, bigger" (misconception 1).'),
  dict(show='s10-ans',hide='s10-q',cls={'s10-b':'right','s10-check':'done'},note=ans_note('B','6 more protons on the same level, with the same 10 inner electrons: the pull on level 3 is stronger, so its electrons are drawn closer.',[('A','extra electrons attract','electrons repel each other; the extra protons pull the outer level closer.'),('C','a lower level','both atoms are in period 3; both have their outer electrons in level 3.')]) + ' The bank\'s u32-r6.')]))
# ---------- 11 down a group, atoms grow (wide)
S.append(slide('s11','t-concept wide','Down a group, atoms grow','Down a group','Reading §3.2.2',f'''    {sim('s11-sim','atom','Lithium, sodium, potassium, rubidium and cesium drawn to scale in equal columns, the nuclear charge in each, with rows for outer level, protons, inner electrons and radius: 128, 166, 203, a question mark for rubidium, and 244 picometers; then the estimate 203 to 244 pm, dashed, and rubidium, 220 pm; then sodium and potassium as models on one scale: 8 more protons, 8 more inner electrons, level 3 to level 4.')}
{band('s11-row','d1',caps('s11',[('Group 1 to scale, lithium to cesium. Rubidium\'s radius is hidden.','group 1'),('Rubidium is between potassium and cesium. Guess its radius in pm.','predict'),
  ('Rubidium is 220 pm, between its neighbors.','rubidium'),('Potassium has 8 more protons, but also 8 more inner electrons. Level 4 is farther out.','potassium')]))}
{cover('s11-cv0',card('s11-c0','Group 1','Down group 1, each element adds a new energy level.','group 1'),'card')}
{cover('s11-cv1',card('s11-c1','Protons attract','Protons attract electrons. They never push them away. The added distance wins.','protons attract'),'card')}
{cover('s11-cv',rulecard('s11-rule',['Down a group, each element adds an energy level.','Extra inner electrons shield the extra protons.','The outer electrons are farther out, so atoms get larger.']),'rule')}
{cover('s11-cq',check('s11','Cesium (55 protons) is larger than lithium (3 protons). Why?',['Its outer electron is in level 6, shielded by 54 inner electrons.','The extra protons push the electrons outward.','It has fewer inner electrons.'],True,'A. Level 6 is farther out, and inner electrons shield the extra charge.','A',
  ['Right. The higher level is farther out. Inner electrons cancel most of the extra charge.','Protons attract electrons. The atom is larger because its outer electron is in a higher level.','Cesium has 54 inner electrons and lithium has 2.']),'check','pcover pchk')}''',
 'The reading\'s §3.2.2, down a group, and its Try it (estimate a hidden value from its neighbors; the reference value is not a measurement students made). The rows of disks are drawn to scale from covalent radii; rubidium\'s disk stays a dashed square with a question mark, with no size, until its value is revealed. '
 'Misconception 4 (' + MC[4] + '). '
 '<b>Honors box, "A rough number for the pull"</b> (an Honors class only, never assessed; the reading\'s words): "The net positive charge that an outer electron feels is the effective nuclear charge. A rough estimate subtracts the inner electrons from the protons: sodium 11 − 10 = 1 and chlorine 17 − 10 = 7, so chlorine\'s outer electrons feel a much stronger pull. Down group 1 the estimate stays at 1 (lithium 3 − 2, potassium 19 − 18), so distance decides the size. This is a rough model. It ignores the small shielding by electrons in the same level, so the real effective nuclear charges are different, but they follow the same pattern." '
 'Bank item said aloud: r7 (potassium has 8 more protons than sodium, yet it is larger: its outer electron is in level 4, farther out, and 8 more inner electrons shield most of the extra charge).',
 [dict(show=['s11-cv0','s11-c0'],note='Down group 1, each element adds a new energy level: lithium level 2 to cesium level 6.'),
  dict(hide='s11-cv0',show=['s11-sim','s11-row','s11-p0'],stage='s11-sim:g1',focus='s11-sim',note='Group 1 to scale, lithium to cesium, in equal columns. Rubidium\'s radius is hidden: a dashed square, no size.'),
  dict(hide='s11-p0',show='s11-p1',note='Prediction: rubidium is between potassium and cesium. Guess its radius in pm. The frame shows 203 pm and 244 pm under their disks. Students write a number.'),
  dict(hide='s11-p1',show='s11-p2',stage='s11-sim:g1rb',note='The neighbors give a range: 203 to 244 pm (dashed, an estimate). Rubidium is 220 pm, between its neighbors (solid, the data value). The prediction\'s answer.'),
  dict(hide='s11-p2',show='s11-p3',stage='s11-sim:g1cmp',note='Potassium has 8 more protons, but also 8 more inner electrons, and level 4 is farther out: 166 pm to 203 pm. Say r7 aloud. ' + MODEL),
  dict(hide=['s11-sim','s11-row','s11-p3'],show=['s11-cv1','s11-c1'],note='Protons attract electrons; they never push them away. The added distance wins. Listen for "the protons push the electrons out" (misconception 4).'),
  dict(hide='s11-cv1',show=['s11-cv','s11-rule'],note='Students copy the rule card: down a group, each element adds an energy level; extra inner electrons shield the extra protons; the outer electrons are farther out, so atoms get larger.'),
  dict(hide='s11-cv',show=['s11-cq','s11-check'],note='Hands up for A, B or C. The check stands alone. Listen for B (misconception 4).'),
  dict(show='s11-ans',hide='s11-q',cls={'s11-a':'right','s11-check':'done'},note=ans_note('A','its outer electron is in level 6, shielded by 54 inner electrons: the higher level is farther out, and inner electrons cancel most of the extra charge.',[('B','protons push','protons attract electrons; the atom is larger because its outer electron is in a higher level.'),('C','fewer inner electrons','cesium has 54 inner electrons and lithium has 2.')]) + ' The bank\'s u32-s-down.')]))
# ---------- 12 one picture: the size trend (t-summary tfill: the table over its band; the thread; the write)
S.append(slide('s12','t-summary tfill tsum','One picture: the size trend','Summary','Reading §3.2.1, §3.2.2',f'''    {sim('s12-sim','ptable','The periodic table colored by atomic radius, with an arrow across the table, smaller: more protons, same shielding, and an arrow down the left edge, larger: a new energy level.')}
{band('s12-row','d1',caps('s12',[('Across a period atoms shrink. Down a group they grow.','the size trend'),('The pull of the nucleus sets the size.','the thread')]))}
{cover('s12-cw',f'<div class="card wcard2" id="s12-wc"><p class="line">The pull of the nucleus sets the size.</p><div class="qrow" id="s12-w"><div><ol class="frames"><li>Across a period, atoms get {GAP} because {GAP}.</li><li>Down a group, atoms get {GAP} because {GAP}.</li></ol>{bank(["smaller","larger","more protons","a new energy level","shielding"])}</div><div class="timer"></div></div></div>','write 90 s')}''',
 'One picture closes period 1: the table colored by radius, the two arrows. The thread: "The pull of the nucleus sets the size." Period 1 ends here: collect three notebooks; period 2 asks what it costs to pull an electron off.',
 [dict(show=['s12-sim','s12-row','s12-p0'],stage='s12-sim:rsum',focus='s12-sim',note='Across a period atoms shrink: more protons, same shielding. Down a group they grow: a new energy level.'),
  dict(hide='s12-p0',show='s12-p1',note='The thread line, said together: the pull of the nucleus sets the size.'),
  dict(hide=['s12-sim','s12-row','s12-p1'],show=['s12-cw','s12-wc'],timer=90,label='write 90 s',note='Ninety seconds of writing with the two frames and the word bank. End of period 1; collect three notebooks. Period 2 asks what it costs to pull an electron off.')]))
# ---------- 13 warm-up (period 2 starts; the questions first, then the timer with the frames and the bank, then one answer per press)
S.append(slide('s13','t-turn two','Warm-up','Warm-up','Reading §3.2.1, §3.2.2',f'''    <div class="qrow" id="s13-q" data-label="answer in your notebook, 90 s">
      <div class="card"><p>Answer in your notebook.</p><ol class="frames"><li>The radius is {GAP} the distance between two bonded nuclei.</li><li>From sodium to chlorine, the inner electrons stay at {GAP}.</li><li>Potassium\'s outer electron is in level {GAP}.</li></ol>{bank(["half","10","4","shielding"])}</div>
      <div class="timer"></div>
    </div>
    <table class="tbl fill wu" id="s13-tbl">
      <thead><tr><th>Question</th><th>Answer</th></tr></thead>
      <tbody>
        <tr><td>How is a covalent radius measured?</td><td class="slot"><span data-b="s13-a1" data-label="answer 1">Half the distance between the nuclei of two bonded atoms.</span></td></tr>
        <tr><td>From sodium to chlorine, what happens to the inner electrons?</td><td class="slot"><span data-b="s13-a2" data-label="answer 2">They stay at 10. Only protons and outer electrons are added.</span></td></tr>
        <tr><td>Why is a potassium atom larger than a sodium atom?</td><td class="slot"><span data-b="s13-a3" data-label="answer 3">Its outer electron is in level 4, farther out and more shielded.</span></td></tr>
      </tbody>
    </table>''',
 'Period 2 starts here. The three questions retrieve period 1: the covalent radius (slide 6), across a period (slide 10; the bank\'s u32-s-across as an open question) and down a group (slide 11; the bank\'s r7). The frames and the bank support the written answers.',
 [dict(note='Students read the three questions while you take attendance.'),
  dict(show='s13-q',timer=90,note='Ninety seconds. Students answer in the notebook with the three frames; the word bank stays up.'),
  dict(show='s13-a1',note='Half the distance between the nuclei of two bonded atoms (slide 6). Listen for "to the edge of the atom" (misconception 2: ' + MC[2] + ').'),
  dict(show='s13-a2',note='They stay at 10. Only protons and outer electrons are added (slide 10).'),
  dict(show='s13-a3',note='Its outer electron is in level 4, farther out and more shielded (slide 11). Listen for "more protons push it out" (misconception 4).')]))
# ---------- 14 ionization energy (52/48: the model left, the captions right)
C14 = [('A sodium atom in a gas. Now pull its outer electron away.', None),('The electron leaves. What is left behind?', 'predict'),('A positive ion, Na⁺. For 1 mol of atoms, this takes 496 kJ.', 'the ion')]
S.append(slide('s14','t-concept cw','Ionization energy','Ionization energy','Reading §3.2.3',f'''    {sim('s14-sim','atom','A model of a sodium atom in a gas: the nucleus, plus 11, inner levels with 2 and 8 electrons, one outer electron on the dashed outer circle, 166 picometers; then the outer electron moves away with an arrow, e minus removed, the outer circle fades, the symbol becomes Na plus, and the energy in is 496 kilojoules per mole.')}
    <div class="col acc">
{capcard('s14-cap', [(SUP(t), l) for t, l in C14])}
    </div>
{cover('s14-cv0',card('s14-c0','The pull','Every electron is attracted to the nucleus.','the pull'),'card')}
{cover('s14-cv1',lines('s14-c1','First ionization energy',[EQ(SUP('Na(g) + 496 kJ → Na⁺(g) + e⁻')),'(for 1 mol of atoms)'],'the equation'),'card')}
{cover('s14-cv2',lines('s14-c2','Values',['Values are in kJ/mol. Helium\'s, 2372 kJ/mol, is the highest of all.','The atoms are a gas, so each atom is alone.'],'values'),'card')}
{cover('s14-cv',rulecard('s14-rule',['First ionization energy is the energy to pull one electron off each gas atom.','It always takes energy.','A larger value means the electron is held more tightly.']),'rule')}
{cover('s14-cq',check('s14','Which equation shows the first ionization of magnesium?',[EQ(SUP('Mg(g) + e⁻ → Mg<sup>−</sup>(g)')),EQ(SUP('Mg(s) → Mg⁺(aq) + e⁻')),EQ(SUP('Mg(g) + 738 kJ → Mg⁺(g) + e⁻')),EQ(SUP('Mg(g) → Mg⁺(g) + e⁻ + 738 kJ'))],True,'C. Energy goes in to remove one electron from each gas atom.','C',
  ['This adds an electron. Ionization removes one, making a positive ion.','Ionization energy is measured on separate gas atoms, not a solid in water.','Right. Energy goes in to remove one electron from each gas atom.','This shows energy released. Removing an electron always takes energy.']),'check','pcover pchk')}''',
 'The reading\'s §3.2.3. First ionization energy: the energy to remove the most loosely held electron from each atom in one mole of gaseous atoms, forming 1+ ions ("kJ/mol" is read "kilojoules per mole"; "Na⁺" is read "a sodium ion"; "e⁻" is read "an electron"). '
 'It is not the energy of a reaction with water or air (Lesson 3.3). The ion\'s size is not drawn: it is not in this data set (the model caption says so). Predict now Q1 and Q2 are answered here (revisited on slide 23). The first and only ionization in this lesson.',
 [dict(show=['s14-cv0','s14-c0'],note='Every electron is attracted to the nucleus, so pulling one off takes energy.'),
  dict(hide='s14-cv0',show=['s14-sim','s14-cap','s14-cap-l0'],stage='s14-sim:ie0',focus='s14-sim',note='A sodium atom in a gas: each atom is alone. Now pull its outer electron away. ' + MODEL),
  dict(hide='s14-cap-l0',show='s14-cap-l1',note='Prediction: the electron leaves. What is left behind? Hands up for ideas. Count; do not judge.'),
  dict(hide='s14-cap-l1',show='s14-cap-l2',stage='s14-sim:ie1',note='The outer electron leaves: a positive ion, Na⁺, a sodium ion, is left. For 1 mol of atoms, this takes 496 kJ. The ion\'s size is not drawn. The prediction\'s answer.'),
  dict(hide=['s14-sim','s14-cap'],show=['s14-cv1','s14-c1'],note='The equation: Na(g) + 496 kJ → Na⁺(g) + e⁻, for 1 mol of atoms. The energy goes in, on the left. Predict now Q1: it takes energy.'),
  dict(hide='s14-cv1',show=['s14-cv2','s14-c2'],note='Values are in kJ/mol. Helium\'s, 2372 kJ/mol, is the highest of all (Predict now Q2). The atoms are a gas, so each atom is alone.'),
  dict(hide='s14-cv2',show=['s14-cv','s14-rule'],note='Students copy the rule card: first ionization energy is the energy to pull one electron off each gas atom; it always takes energy; a larger value means the electron is held more tightly.'),
  dict(hide='s14-cv',show=['s14-cq','s14-check'],note='Hands up for A, B, C or D. The check stands alone. Listen for D (energy released).'),
  dict(show='s14-ans',hide='s14-q',cls={'s14-c':'right','s14-check':'done'},note=ans_note('C','Mg(g) + 738 kJ → Mg⁺(g) + e⁻: energy goes in to remove one electron from each gas atom.',[('A','Mg(g) + e⁻ → Mg⁻(g)','this adds an electron; ionization removes one, making a positive ion.'),('B','Mg(s) → Mg⁺(aq) + e⁻','ionization energy is measured on separate gas atoms, not a solid in water.'),('D','energy on the right','this shows energy released; removing an electron always takes energy.')]) + ' The bank\'s u32-r8.')]))
# ---------- 15 ionization energy against atomic number (wide)
S.append(slide('s15','t-concept wide','Ionization energy against atomic number','Ionization energy','Reading §3.2.3',f'''    {sim('s15-sim','graph','First ionization energy in kilojoules per mole against atomic number, elements 1 to 56; then the noble gases ringed at the peaks and group 1 labeled at the lows; then period 3 banded, sodium 496 and argon 1521 kJ/mol; then group 1 joined by a dashed guide, lithium 520 and cesium 376 kJ/mol; then boron and oxygen ringed, two dips.')}
{band('s15-row','d1',caps('s15',[('It looks like the radius graph turned upside down.','the graph'),('Peaks at the noble gases, which end each period. Lows at group 1.','peaks and lows'),
  ('Across period 3 it rises: sodium 496, argon 1521 kJ/mol.','period 3'),('Down group 1 it falls: lithium 520, cesium 376 kJ/mol.','group 1'),('The rise is not perfectly smooth. Boron and oxygen dip.','two dips')]))}
{cover('s15-cv0',card('s15-c0','A second graph','Now plot first ionization energy against atomic number, elements 1 to 56.','a second graph'),'card')}
{cover('s15-cv1',card('s15-c1','Predict','The radius graph rose and fell like a saw. What will this graph look like?','predict'),'card')}
{cover('s15-cv',rulecard('s15-rule',['Ionization energy generally increases across a period.','It decreases down a group.','That is the opposite of the radius trend.']),'rule')}
{cover('s15-cq',check('s15','Which group 2 element has the lowest first ionization energy?',['Barium','Beryllium','Magnesium'],False,'A. Ionization energy falls down a group. Barium needs only 503 kJ/mol.','A',
  ['Right. Ionization energy falls down a group. Barium needs only 503 kJ/mol.','Beryllium, at the top of group 2, has the highest value: 900 kJ/mol.','Magnesium, 738 kJ/mol, is near the top. Values fall down the group.']),'check','pcover pchk')}''',
 'The reading\'s §3.2.3, the second graph of objective 3.2.1, read here as the reading does (plan call 31). ' + GRAPHCAP + ' The noble gases do have ionization energies (unlike radii). '
 '<b>Honors box, "Two dips in period 2"</b> (an Honors class only, never assessed; the reading\'s words): "Boron\'s first ionization energy (801 kJ/mol) is lower than beryllium\'s (900 kJ/mol). Boron\'s outer electron is the first one in the 2p sublevel, which is higher in energy than 2s and partly shielded by the 2s electrons, so it is easier to remove. Oxygen\'s (1314 kJ/mol) is lower than nitrogen\'s (1402 kJ/mol). Oxygen\'s fourth 2p electron must share an orbital with another electron, and the two electrons repel each other, so one of them is easier to remove. Period 3 shows the same two dips, at aluminum and sulfur." '
 'Bank item said aloud: r9 (which period 3 element has the highest first ionization energy? Argon).',
 [dict(show=['s15-cv0','s15-c0'],note='Now plot first ionization energy against atomic number, elements 1 to 56. This is objective 3.2.1\'s second graph.'),
  dict(hide='s15-cv0',show=['s15-cv1','s15-c1'],note='Prediction: the radius graph rose and fell like a saw. What will this graph look like? Students sketch it. Count a few ideas.'),
  dict(hide='s15-cv1',show=['s15-sim','s15-row','s15-p0'],stage='s15-sim:iall',focus='s15-sim',note='It looks like the radius graph turned upside down. The prediction\'s answer. ' + GRAPHCAP),
  dict(hide='s15-p0',show='s15-p1',stage='s15-sim:ipeaks',note='Peaks at the noble gases, which end each period: helium, neon, argon, krypton, xenon. Lows at group 1. Say r9 aloud: argon is the highest in period 3.'),
  dict(hide='s15-p1',show='s15-p2',stage='s15-sim:iacross',note='Across period 3 it rises: sodium 496, argon 1521 kJ/mol.'),
  dict(hide='s15-p2',show='s15-p3',stage='s15-sim:idown',note='Down group 1 it falls: lithium 520, cesium 376 kJ/mol.'),
  dict(hide='s15-p3',show='s15-p4',stage='s15-sim:idips',note='The rise is not perfectly smooth: boron (801 below beryllium, 900) and oxygen (1314 below nitrogen, 1402) dip. No explanation on the slide; the Honors box is in the notes.'),
  dict(hide=['s15-sim','s15-row','s15-p4'],show=['s15-cv','s15-rule'],note='Students copy the rule card: ionization energy generally increases across a period and decreases down a group, the opposite of the radius trend.'),
  dict(hide='s15-cv',show=['s15-cq','s15-check'],note='Hands up for A, B or C. The check stands alone.'),
  dict(show='s15-ans',hide='s15-q',cls={'s15-a':'right','s15-check':'done'},note=ans_note('A','barium: ionization energy falls down a group; barium needs only 503 kJ/mol.',[('B','beryllium','beryllium, at the top of group 2, has the highest value: 900 kJ/mol.'),('C','magnesium','magnesium, 738 kJ/mol, is near the top; values fall down the group.')]) + ' The bank\'s u32-s-ie.')]))
# ---------- 16 explaining the ionization energy trends (wide; the pairs over d1)
S.append(slide('s16','t-concept wide','Explaining the ionization energy trends','Ionization energy','Reading §3.2.3',f'''    {sim('s16-sim','atom','Sodium and chlorine as models on one scale: 496 and 1251 kilojoules per mole, the same shielding, 6 more protons, held more tightly; then sodium and potassium: 496 and 419 kilojoules per mole, level 4, more shielding, held less tightly.')}
{band('s16-row','d1',caps('s16',[('Across: chlorine has 6 more protons and the same shielding. It holds tighter.','across'),('Down: potassium\'s electron is in level 4 and more shielded. It holds less tightly.','down')]))}
{cover('s16-cv0',card('s16-c0','The same model','The same three factors explain ionization energy.','the same model'),'card')}
{cover('s16-cv1',card('s16-c1','Predict','Chlorine holds its outer electrons more tightly than sodium. Use the factors: why?','predict'),'card')}
{cover('s16-cv2',lines('s16-c2','The biggest drop',['Neon needs 2081 kJ/mol. Sodium needs only 496 kJ/mol.',eqline('2081 kJ/mol − 496 kJ/mol = 1585 kJ/mol.'),'Sodium\'s outer electron starts level 3.'],'the biggest drop'),'card')}
{cover('s16-cv',rulecard('s16-rule',['An electron held more tightly needs more energy to remove.','More protons with the same shielding raise it.','A higher level and more shielding lower it.']),'rule')}
{cover('s16-cq',check('s16','Why is potassium\'s first ionization energy far lower than argon\'s?',['It has fewer protons than argon.','Its outer electron is the first in level 4, outside 18 inner electrons.','Argon\'s outer electrons are farther out.'],True,'B. A new level puts the electron farther out and well shielded.','B',
  ['Potassium has 19 protons and argon has 18. The drop comes from the new level.','Right. A new level puts the electron farther out and well shielded.','Argon\'s outer electrons are in level 3. Potassium\'s is in level 4, farther out.']),'check','pcover pchk')}''',
 'The reading\'s §3.2.3: the same three factors explain ionization energy. The reading\'s Watch (neon to sodium) worked aloud: 2081 kJ/mol − 496 kJ/mol = 1585 kJ/mol; sodium\'s outer electron starts a new level, farther out and shielded by 10 inner electrons. '
 'No to-scale model of neon: it has no covalent radius in this data set. Lesson 3.3 connects these values to how strongly the metals react. If you hear "sodium wants to lose its electron", say again: atoms want nothing; the pull of the nucleus is the reason (' + MC['want'] + '). '
 'Bank items said aloud: r10 (potassium\'s 419 kJ/mol is lower than sodium\'s 496 kJ/mol: its outer electron is in a higher level, farther from the nucleus and more shielded) and r11 (the sharp drop from neon to sodium: sodium\'s outer electron starts a new level, farther away and shielded by 10 inner electrons).',
 [dict(show=['s16-cv0','s16-c0'],note='The same three factors explain ionization energy: nuclear charge, energy level, shielding.'),
  dict(hide='s16-cv0',show=['s16-cv1','s16-c1'],note='Prediction: chlorine holds its outer electrons more tightly than sodium. Use the factors: why? Students write one factor. Count.'),
  dict(hide='s16-cv1',show=['s16-sim','s16-row','s16-p0'],stage='s16-sim:cmpA',focus='s16-sim',note='Across: chlorine has 6 more protons and the same shielding, so it holds tighter: 1251 kJ/mol against sodium\'s 496 kJ/mol. The prediction\'s answer. ' + MODEL),
  dict(hide='s16-p0',show='s16-p1',stage='s16-sim:cmpD',note='Down: potassium\'s electron is in level 4 and more shielded, so it holds less tightly: 419 kJ/mol. Say r10 aloud.'),
  dict(hide=['s16-sim','s16-row','s16-p1'],show=['s16-cv2','s16-c2'],note='The biggest drop: neon needs 2081 kJ/mol, sodium only 496 kJ/mol. 2081 kJ/mol − 496 kJ/mol = 1585 kJ/mol. Sodium\'s outer electron starts level 3. Say r11 aloud.'),
  dict(hide='s16-cv2',show=['s16-cv','s16-rule'],note='Students copy the rule card: an electron held more tightly needs more energy to remove; more protons with the same shielding raise it; a higher level and more shielding lower it.'),
  dict(hide='s16-cv',show=['s16-cq','s16-check'],note='Hands up for A, B or C. The check stands alone.'),
  dict(show='s16-ans',hide='s16-q',cls={'s16-b':'right','s16-check':'done'},note=ans_note('B','its outer electron is the first in level 4, outside 18 inner electrons: a new level puts the electron farther out and well shielded.',[('A','fewer protons','potassium has 19 protons and argon has 18; the drop comes from the new level.'),('C','argon farther out','argon\'s outer electrons are in level 3; potassium\'s is in level 4, farther out.')]) + ' The bank\'s u32-s-drop.')]))
# ---------- 17 rank and predict (wide; the table over d1)
S.append(slide('s17','t-concept wide','Rank and predict','Rank and predict','Reading §3.2.4',f'''    {sim('s17-sim','ptable','The periodic table colored by atomic radius with sodium, magnesium and chlorine ringed, 166, 141 and 102 picometers; then colored by first ionization energy, the pattern reverses; then group 17 banded, fluorine 1681, chlorine 1251, iodine 1008 kilojoules per mole, bromine hidden; then the estimate for bromine, between 1008 and 1251, dashed, and its value, 1140, solid; then magnesium and lithium ringed with their radii and energies.')}
{band('s17-row','d1',caps('s17',[('Same period: compare protons. Sodium, magnesium, chlorine: 166, 141, 102 pm.','same period'),('Color by ionization energy: the pattern reverses. Largest at the upper right.','colored by energy'),
  ('Group 17: fluorine 1681, chlorine 1251, iodine 1008 kJ/mol. Bromine is hidden.','group 17'),('Bromine is between chlorine and iodine. Estimate its value.','predict'),
  ('Bromine is 1140 kJ/mol. The neighbors gave a range, not an exact number.','bromine'),('A pattern, not a rule: magnesium is larger than lithium, yet needs more energy.','a pattern, not a rule')]))}
{cover('s17-cv0',card('s17-c0','Find them first','To rank elements, find them on the table first.','find them first'),'card')}
{cover('s17-cv',rulecard('s17-rule',['Same period: the atom to the right is smaller.','Its ionization energy is usually higher.','Same group: the lower atom is larger.','Its ionization energy is lower.','Neither? Check the data.']),'rule')}
{cover('s17-cq',check('s17','Rank chlorine, phosphorus and sodium from highest to lowest first ionization energy.',['Na &gt; P &gt; Cl','P &gt; Cl &gt; Na','Cl &gt; P &gt; Na'],False,'C. Cl 1251, P 1012, Na 496 kJ/mol. In period 3, ionization energy rises left to right.','C',
  ['This order is reversed. More protons hold the electrons more tightly.','Chlorine is farther right, with 2 more protons on the same level.','Right. In period 3, ionization energy rises left to right: Cl 1251, P 1012, Na 496 kJ/mol.']),'check','pcover pchk')}''',
 'The reading\'s §3.2.4 and its Try it (bromine\'s hidden value; the reference value is not a measurement students made). A measured value is still needed: the neighbors give a range, not an exact number. '
 'Before icolor, ask "Where will the strongest color be?" as retrieval of slide 15\'s rule (plan call 32): the upper right. Predict now Q3 is answered on the last stage (magnesium and lithium). '
 'Bank items said aloud: r12 (rank sodium, magnesium and chlorine by radius: Na > Mg > Cl), r13 (lowest first ionization energy of beryllium, magnesium and calcium: calcium) and r14 (the data that best test "a larger atom always has a lower first ionization energy": magnesium, 141 pm and 738 kJ/mol, and lithium, 128 pm and 520 kJ/mol).',
 [dict(show=['s17-cv0','s17-c0'],note='To rank elements, find them on the table first: same period, or same group?'),
  dict(hide='s17-cv0',show=['s17-sim','s17-row','s17-p0'],stage='s17-sim:rank',focus='s17-sim',note='Same period: compare protons. Sodium, magnesium, chlorine: 166, 141, 102 pm, so Na > Mg > Cl. Say r12 aloud. Then ask: color by ionization energy; where will the strongest color be? (retrieval of slide 15\'s rule)'),
  dict(hide='s17-p0',show='s17-p1',stage='s17-sim:icolor',note='Colored by ionization energy, the pattern reverses: the largest values at the upper right, helium 2372 kJ/mol. Plain cells have no value in this data set.'),
  dict(hide='s17-p1',show='s17-p2',stage='s17-sim:ihal',note='Group 17: fluorine 1681, chlorine 1251, iodine 1008 kJ/mol. Bromine is hidden: its cell is plain. Say r13 aloud: calcium has the lowest of beryllium, magnesium and calcium.'),
  dict(hide='s17-p2',show='s17-p3',note='Prediction: bromine is between chlorine and iodine. Estimate its value. Students write a number or a range.'),
  dict(hide='s17-p3',show='s17-p4',stage='s17-sim:ibr',note='The neighbors give a range: between 1008 and 1251 kJ/mol (dashed, an estimate). Bromine is 1140 kJ/mol (solid). The prediction\'s answer: a range, not an exact number.'),
  dict(hide='s17-p4',show='s17-p5',stage='s17-sim:mgli',note='A pattern, not a rule: magnesium (141 pm, 738 kJ/mol) is larger than lithium (128 pm, 520 kJ/mol), yet needs more energy. Predict now Q3\'s answer. Say r14 aloud.'),
  dict(hide=['s17-sim','s17-row','s17-p5'],show=['s17-cv','s17-rule'],note='Students copy the rule card: same period, the atom to the right is smaller and its ionization energy usually higher; same group, the lower atom is larger and its ionization energy lower; neither? Check the data.'),
  dict(hide='s17-cv',show=['s17-cq','s17-check'],note='Hands up for A, B or C. The check stands alone.'),
  dict(show='s17-ans',hide='s17-q',cls={'s17-c':'right','s17-check':'done'},note=ans_note('C','Cl > P > Na: in period 3, ionization energy rises left to right, 1251, 1012 and 496 kJ/mol.',[('A','Na > P > Cl','this order is reversed; more protons hold the electrons more tightly.'),('B','P > Cl > Na','chlorine is farther right, with 2 more protons on the same level.')]) + ' The bank\'s u32-s-rank.')]))
# ---------- 18 I do, we do, you do (t-example w58: the picture left, an accumulating column right; 3.1's slide 19)
STEPS4 = ['Write both values with their units.','Subtract the smaller value from the larger, or divide.','Keep the unit: pm or kJ/mol.','Explain with the three factors.']
BANK18 = ['fluorine','magnesium','cesium','pm','kJ/mol']
S.append(slide('s18','t-example w58','Size and energy: I do, we do, you do','Practice','Reading §3.2.1 to §3.2.3',f'''    <div class="leftcol"><div class="stack">
      {sim('s18-sim','atom','Sodium and chlorine as models on one scale: 166 picometers and 102 picometers.')}
      {sim('s18-sim2','graph','A zoom of the ionization energy graph, every point labeled with its symbol and value: sulfur 16 to scandium 21, argon 1521 above potassium 419 kilojoules per mole.')}
      <table class="tbl compact yd ydstack" id="s18-yd" data-label="you do table"><tbody>
        <tr><td><span class="yq">1. Fluorine is 57 pm and lithium 128 pm. How much smaller is fluorine?</span><span class="yf">{GAP} pm − {GAP} pm = {GAP} pm.</span><span class="slot ya" data-b="s18-a1" data-label="answer 1">{eqline('128 pm − 57 pm = 71 pm.')} Fluorine is 71 pm smaller.</span></td></tr>
        <tr><td><span class="yq">2. Magnesium is 141 pm and sulfur 105 pm. Which is larger, and by how much?</span><span class="yf">{GAP} is larger, by {GAP} pm.</span><span class="slot ya" data-b="s18-a2" data-label="answer 2">{eqline('141 pm − 105 pm = 36 pm.')} Magnesium is larger.</span></td></tr>
        <tr><td><span class="yq">3. Lithium is 520 kJ/mol and cesium 376 kJ/mol. Which loses its electron more easily?</span><span class="yf">{GAP} needs {GAP} kJ/mol less.</span><span class="slot ya" data-b="s18-a3" data-label="answer 3">{eqline('520 kJ/mol − 376 kJ/mol = 144 kJ/mol.')} Cesium needs 144 kJ/mol less.</span></td></tr>
      </tbody></table>
    </div></div>
    <div class="col acc">
      <div class="card stepscard" id="s18-steps" data-label="steps"><p class="tag">Steps</p><ol class="steps">
''' + '\n'.join(f'        <li><span class="k">{k+1}.</span><span>{b}</span></li>' for k, b in enumerate(STEPS4)) + f'''</ol></div>
      <div class="card ido" id="s18-i" data-label="I do"><p class="tag">I do: sodium and chlorine</p><ol class="isteps">
        <li id="s18-i1" data-label="I do: question">How much smaller is a chlorine atom than a sodium atom?</li>
        <li id="s18-i2" data-label="I do: answer">{eqline('166 pm − 102 pm = 64 pm.')}</li>
        <li id="s18-i3">Six more protons, the same shielding: pulled 64 pm closer.</li></ol></div>
      <div class="card ido" id="s18-w" data-label="we do"><p class="tag">We do: argon and potassium</p><ol class="isteps">
        <li id="s18-w1" data-label="we do: question">Argon is 1521 kJ/mol and potassium 419 kJ/mol. How large is the drop?</li>
        <li id="s18-w2" data-label="we do: answer">{eqline('1521 kJ/mol − 419 kJ/mol = 1102 kJ/mol.')}</li>
        <li id="s18-w3">Potassium\'s electron starts level 4.</li></ol></div>
      <div class="qrow" id="s18-yq" data-label="you do"><div class="card" data-zoom="none"><p>Show each step. Write the units.</p>{bank(BANK18)}</div><div class="timer"></div></div>
    </div>''',
 'The steps card: the reading\'s worked-example method in four steps. I do: the reading\'s Watch (§3.2.2), how much smaller is a chlorine atom than a sodium atom? 166 pm − 102 pm = 64 pm; six more protons, the same shielding, so the outer level is pulled 64 pm closer. The picture shows the two models on one scale; its three word chips (6 more protons, same 10 inner electrons, same level 3, on slide 10) are said here, in the I-do card. '
 'We do: the reading\'s Finish it (§3.2.3), argon 1521 kJ/mol and potassium 419 kJ/mol: 1521 kJ/mol − 419 kJ/mol = 1102 kJ/mol; potassium\'s electron starts level 4. Students say the answer before the press. The I-do card shrinks to its title. '
 'You do: row 1 is the reading\'s Finish it (§3.2.2), row 2 its On your own (§3.2.2), row 3 its On your own (§3.2.3). '
 'For a wrong step, the reading\'s message: "' + 'Not yet. Check which value is larger, then redo the subtraction or division step by step.' + '" Extension for a fast finisher (the reading\'s Finish it, §3.2.1): how many times wider is potassium than fluorine? 203 pm ÷ 57 pm = 3.56, about 3.6.',
 [dict(show='s18-steps',stage='s18-sim:p3cmp',focus='s18-steps',note='The steps of every task today: write both values with their units; subtract the smaller from the larger, or divide; keep the unit, pm or kJ/mol; explain with the three factors.'),
  dict(show=['s18-i','s18-i1'],stage='s18-sim:p3cmp',focus='s18-sim',note='I do: how much smaller is a chlorine atom than a sodium atom? Think aloud: step 1, sodium 166 pm and chlorine 102 pm from the models. Step 2, subtract the smaller from the larger.'),
  dict(show=['s18-i2','s18-i3'],stage='s18-sim:p3cmp',note='166 pm − 102 pm = 64 pm. Keep the unit. Six more protons, the same shielding: the outer level is pulled 64 pm closer.'),
  dict(hide=['s18-steps','s18-i1','s18-i2','s18-i3','s18-sim'],show=['s18-w','s18-w1','s18-sim2'],stage='s18-sim2:iark',note='We do: argon is 1521 kJ/mol and potassium 419 kJ/mol; how large is the drop? Students say each step before the press: the larger value first, then subtract.'),
  dict(show=['s18-w2','s18-w3'],stage='s18-sim2:iark',note='1521 kJ/mol − 419 kJ/mol = 1102 kJ/mol. Potassium\'s electron starts level 4, farther out and shielded. For a wrong step: "Not yet. Check which value is larger, then redo the subtraction or division step by step."'),
  dict(hide=['s18-w','s18-i','s18-sim2'],show=['s18-yq','s18-yd','s18-steps'],note='You do: three tasks in the notebook. The steps card comes back beside them. Show each step and write the units. Each row has a sentence frame; the word bank is for all three. Read the three rows aloud.'),
  dict(timer=240,label='timer 4 min',note='Four minutes of silent work. Circulate and read the setups, not the numbers. Fast finishers: 203 pm ÷ 57 pm, how many times wider is potassium than fluorine?'),
  dict(show='s18-a1',note='128 pm − 57 pm = 71 pm. Fluorine is 71 pm smaller: more protons on the same level.'),
  dict(show='s18-a2',note='141 pm − 105 pm = 36 pm. Magnesium is larger: sulfur has 4 more protons on the same level.'),
  dict(show='s18-a3',note='520 kJ/mol − 376 kJ/mol = 144 kJ/mol. Cesium needs 144 kJ/mol less: its outer electron is in level 6, far out and well shielded. Extension: 203 pm ÷ 57 pm = 3.56, about 3.6 times.')]))
# ---------- 19 checkpoint routine
steps = [('Think · 30 s','alone, no talking'),('Talk · 60 s','tell your partner, then listen'),('Write · 90 s','use the sentence frames'),('Self-check','tick each criterion; did you use the data?'),('Compare','read the sample and fix one line')]
sr = '\n'.join(f'        <li id="s19-s{k+1}"><b class="lbl">{a}</b><span>{b}</span></li>' for k,(a,b) in enumerate(steps))
S.append(slide('s19','t-routine','Checkpoint routine','Checkpoint','Objectives 3.2.1 to 3.2.4',f'''    <div class="card prompt"><p>Each checkpoint uses five steps.</p></div>
    {rail('s19')}
    <ol class="steprows">
{sr}
    </ol>''',
 'Routine for slides 20 to 22: think 30 s, talk 60 s, write 90 s, self-check, compare, as 3.1. The self-check adds: "Did you use the data?"',
 [dict(note='Explain that the routine repeats for each question.')]+
 [dict(cls=dict([(f's19-r{j+1}','done') for j in range(k)]+[(f's19-s{j+1}','') for j in range(k)]+[(f's19-r{k+1}','now'),(f's19-s{k+1}','now')]),label=['think','talk','write','self-check','compare'][k],note=n) for k,n in enumerate(['Think: silent, no pencils.','Talk: partner A first, then partner B.','Write: the sentence frames and word bank stay on screen.','Self-check: tick each criterion you met. Did you use the data?','Compare: read the sample answer and fix one line.'])]))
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
          dict(show=f'{p}-check',cls={f'{p}-r3':'done',f'{p}-r4':'now'},note='Students tick each criterion they met and fix one line. Did they use the data?'),
          dict(show=f'{p}-sample',hide=f'{p}-pr',cls={f'{p}-r4':'done',f'{p}-r5':'now'},note='The question steps back for the sample (the 35-word budget). ' + notes[1])]
    return slide(sid,'t-routine',title,'Checkpoint',ref,body,'Routine: think 30 s, talk 60 s, write 90 s, self-check, compare. The question stays on screen until the sample.',fr)
S.append(checkpoint('s20','Checkpoint 1','Objective 3.2.2',
  'A student says more protons and electrons make a bigger atom. Use sodium and chlorine to explain the error.',
  'Read the question. Which is larger, sodium or chlorine?',
  [f'Chlorine has {GAP} more protons than sodium.',f'Its outer electrons stay in level {GAP}, with the same 10 inner electrons.',f'So the pull is stronger, and chlorine is {GAP}.'],
  ['6','3','smaller','larger','shielding'],
  ['more protons on the same level?','the same shielding?','the data, 102 pm against 166 pm?'],
  'Chlorine has 6 more protons than sodium. Its outer electrons stay in level 3, with the same 10 inner electrons. So the pull is stronger, and chlorine is smaller: 102 pm against 166 pm.',
  ['Read the prompt aloud. Ask: which is larger, sodium or chlorine?','Compare with the sample. Reading §3.2.2: across a period the nuclear charge rises while the inner electrons stay the same (slides 9 and 10).'],
  '"more stuff, bigger atom" (the blueprint\'s misconception 1: ' + MC[1] + ').'))
S.append(checkpoint('s21','Checkpoint 2','Objective 3.2.2',
  'A student says that down a group, the extra protons push the electrons outward. Explain the error.',
  'Read the question. Do protons push electrons?',
  [f'Protons {GAP} electrons. They never push them away.',f'Each element down a group adds a new energy {GAP}.',f'Inner electrons {GAP} most of the extra charge.'],
  ['attract','level','shield','repel','neutrons'],
  ['protons attract?','a new, farther level?','shielding?'],
  'Protons attract electrons. They never push them away. Each element down a group adds a new energy level. Inner electrons shield most of the extra charge.',
  ['Read the prompt aloud. Ask: do protons push or pull electrons?','Compare with the sample. Reading §3.2.2: down a group each element adds a level, and the inner electrons shield the extra protons (slide 11).'],
  '"the protons push the electrons out" (the blueprint\'s misconception 4: ' + MC[4] + ').'))
S.append(checkpoint('s22','Checkpoint 3','Objective 3.2.3',
  'A student says a heavy metal like iron is hardest to ionize. Use the data to explain the error.',
  'Read the question. Which element needs the most energy?',
  [f'Helium needs the most energy: {GAP} kJ/mol.',f'Iron needs only {GAP} kJ/mol.',f'Ionization energy is highest at the {GAP} of the table.'],
  ['2372','762','upper right','lower left','noble gases'],
  ['helium\'s value?','iron\'s value?','the trend\'s corner?'],
  'Helium needs the most energy: 2372 kJ/mol. Iron needs only 762 kJ/mol. Ionization energy is highest at the upper right of the table.',
  ['Read the prompt aloud. Ask: which element needs the most energy, and where is it on the table?','Compare with the sample. Reading §3.2.3: helium, 2372 kJ/mol, is the highest of all; iron is 762 kJ/mol (slides 14 to 17).'],
  '"heavy means hard to ionize" (the blueprint\'s misconception 5: ' + MC[5] + ').'))
# ---------- 23 predictions and exit ticket
def pa(p, n, letter, right, reason, lab):
    return f'''      <div class="card check done" id="{p}" data-label="{lab}" data-mode="none"><p class="tag">Question {n}</p><ol class="opts" data-lay="row"><li class="opt right"><b>{letter}</b><span>{right}</span></li></ol><p class="reason">{reason}</p></div>'''
SELF = ['more protons, same shielding','a new energy level','a radius or energy value','held more tightly']
S.append(slide('s23','t-routine t-exit','Predictions and exit ticket','Exit ticket','Objectives 3.2.1 to 3.2.4',f'''    <div class="stack">
      <div class="phaseA" id="s23-A" data-label="answers">
        <div class="stack">
{pa('s23-p1',1,'A',QO1[0],'Every electron is attracted to the nucleus, so removing one takes energy.','answer 1')}
{pa('s23-p2',2,'C',QO2[2],'Helium\'s 2372 kJ/mol is the highest of all the elements.','answer 2')}
{pa('s23-p3',3,'B',QO3[1],'Magnesium is larger than lithium, yet needs more: 738 against 520 kJ/mol.','answer 3')}
        </div>
        <p class="handsup">Hands up if you predicted this.</p>
      </div>
      <div class="phaseB" id="s23-B" data-label="exit ticket">
        <div class="card prompt dq"><p>{DQ}</p></div>
        <ol class="rail"><li id="s23-r1">Claim</li><li id="s23-r2">Evidence</li><li id="s23-r3">Reasoning</li><li id="s23-r4">Self-check</li><li id="s23-r5">Sample</li></ol>
        <div class="rt-main">
          <div class="acc">
            <div class="card phase" id="s23-fr" data-label="claim"><p class="tag">Write</p><ol class="frames">
              <li id="s23-f1">Across a period, atoms get {GAP} because {GAP}. Down a group, atoms get {GAP} because {GAP}.</li>
              <li id="s23-f2" data-label="evidence">The data that show this are {GAP}.</li>
              <li id="s23-f3" data-label="reasoning">Ionization energy is high when {GAP}.</li>
            </ol>
            <p class="bank" id="s23-bank"><b>Word bank:</b> <span>atomic radius</span> <span>ionization energy</span> <span>nuclear charge</span> <span>energy level</span></p><p class="bank" id="s23-bank2"><span>shielding</span> <span>inner electrons</span> <span>valence electrons</span> <span>periodic trend</span></p></div>
            <div class="card" id="s23-check" data-label="self-check"><p class="tag">Self-check: did you write</p><p class="chips">{''.join(f'<span class="chip"><span class="line">{c}</span></span>' for c in SELF)}</p></div>
            <div class="card reg" id="s23-sample" data-label="sample: claim"><p class="tag">Sample: claim</p><p>Across a period, atoms get smaller because more protons pull on the same level. Down a group, atoms get larger because each adds an energy level.</p></div>
            <div class="card reg" id="s23-sample2" data-label="sample: evidence and reasoning"><p class="tag">Sample: evidence and reasoning</p><p>The data that show this are sodium, 166 pm, and chlorine, 102 pm. Ionization energy is high when the outer electrons are held tightly.</p></div>
          </div>
          <div class="timer"></div>
        </div>
      </div>
    </div>''',
 'Predictions from slide 4 come back first; students check their letters. Each reason is the anticipation guide\'s own feedback, cut. Then the CER exit ticket on the driving question, which stays on screen throughout. '
 'The frames are the reading\'s own starters: claim "Across a period, atoms get ____ because ____" and "Down a group, atoms get ____ because ____"; evidence "The data that show this are"; reasoning "Ionization energy is high when". The bank is the reading\'s. Collect the exit tickets.',
 [dict(show=['s23-A','s23-p1'],note='Read question 1 again: removing an electron from an atom, does it take energy or release it? (The stems are said, not shown: the 35-word budget.) Answer 1: A, it takes energy. Every electron is attracted to the nucleus, so removing one takes energy (slide 14). Hands up if you predicted it. Compare with the counts from slide 4.'),
  dict(hide='s23-p1',show='s23-p2',note='Read question 2 again: which element needs the most energy to lose an electron? Answer 2: C, helium, a noble gas. Helium\'s 2372 kJ/mol is the highest of all the elements; iron needs only 762 kJ/mol (misconception 5).'),
  dict(hide='s23-p2',show='s23-p3',note='Read question 3 again: does a larger atom always have a lower ionization energy? Answer 3: B, no; usually, but not always. Magnesium is larger than lithium, yet needs more: 738 against 520 kJ/mol (slide 17).'),
  dict(hide='s23-A',show=['s23-B','s23-fr','s23-f1'],cls={'s23-r1':'now'},note='Exit ticket on the driving question. Claim first: across a period and down a group, what happens to the size, and why?'),
  dict(show='s23-f2',cls={'s23-r1':'done','s23-r2':'now'},note='Evidence: data from the deck, such as sodium 166 pm and chlorine 102 pm (slides 7 and 10), or an ionization energy (slides 15 to 17).'),
  dict(show='s23-f3',cls={'s23-r2':'done','s23-r3':'now'},timer=180,label='write 3 min',note='Reasoning: when is ionization energy high? Three minutes of writing.'),
  dict(show='s23-check',cls={'s23-r3':'done','s23-r4':'now'},note='Self-check with the four chips: more protons, same shielding; a new energy level; a radius or energy value; held more tightly.'),
  dict(show='s23-sample',cls={'s23-r4':'done','s23-r5':'now'},note='Compare the claim with the sample.'),
  dict(hide=['s23-fr','s23-check'],show='s23-sample2',note='Compare the evidence and the reasoning with the sample; the whole sample is on screen. Collect the tickets.')]))
# ---------- 24 rate your learning
T = [(a, b, c) for (a, b), c in zip(ICAN, ['slides 6 to 8','slides 9 to 11','slides 14 to 16','slide 17'])]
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
 [dict(show='s24-ra',cls={'s24-t1':'now'},label='target 1',note='Explain the scale: 1 not yet, 2 almost, 3 I can teach it. Fingers for target 3.2.1. Note who shows 1 and point to the review slides.'),
  dict(cls={'s24-t1':'','s24-t2':'now'},label='target 2',note='Fingers for target 3.2.2. Note who shows 1 and point to the review slides.'),
  dict(hide='s24-ra',show='s24-rb',cls={'s24-t2':'','s24-t3':'now'},label='target 3',note='Fingers for target 3.2.3. Note who shows 1 and point to the review slides.'),
  dict(cls={'s24-t3':'','s24-t4':'now'},label='target 4',note='Fingers for target 3.2.4. Note who shows 1 and point to the review slides.'),
  dict(cls={'s24-t4':''},label='missions',note='Students who showed 1 or 2 start with the review slides; everyone then picks a mission on the next slide.')]))
# ---------- 25 next
S.append(slide('s25','t-summary tnext','Next','Next','Missions 3.2',f'''    <div class="mrow m3">
      <div class="mission card">{use('ic-detect','Icon: a magnifying glass over a data line','',vb='0 0 160 120')}<b>Data detective</b><span>5 cases</span></div>
      <div class="mission card">{use('ic-model','Icon: an atom model with a shield band','',vb='0 0 160 120')}<b>Explain the model</b><span>5 cases</span></div>
      <div class="mission card">{use('ic-rank','Icon: three bars from tall to short','',vb='0 0 160 120')}<b>Rank it</b><span>8 sets</span></div>
    </div>
    <div class="card"><p class="big">Next: Lesson 3.3 uses the same model for two more trends.</p><p class="chips"><span class="chip"><span>electronegativity</span></span><span class="chip"><span>reactivity</span></span></p></div>''',
 'Missions for Lesson 3.2 (the missions page, missions-3-2.html): Data detective (5 cases), Explain the model (5 cases), Rank it (8 sets). The reading\'s Next, cut to one line and two chips.',
 [dict(note='Point to the three missions. Next: Lesson 3.3 uses the same model for electronegativity and reactivity.')]))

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
