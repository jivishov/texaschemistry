# Generates slides.html: the 26 slides of Lesson 6.4, Mole ratios and mass relationships (workshop/plan/6-4.md revision 2 with 2a,
# section 5). Run by build.py 6 4. Helpers copied and adapted from parts/lessons/6-3/gen_slides.py (6.3's pattern; lessons never import
# each other). Each animation is placed in the rooms the scratch bench proved for its stage (gen_scratch.py rooms()): a wide concept
# slide's picture over its caption band (d1 two 44 px lines; b3 slide 8's scene band; e1 slide 11's one line; cb slide 16's card band),
# beside the 691 px side column with no band (the rule, card and check frames), beside it with the host's class nb (the gallon badge left
# to the frame before: the check and answer frames of slides 16 to 18), beside it over c2 (slide 8's cards); slide 13's grid; slide 19.
import json, os, re, html as H
OUT = os.path.join(os.path.dirname(__file__), 'slides.html')
def js(v): return json.dumps(v, ensure_ascii=False)
# minutes per frame (RULES 9: about 0.25 per reveal, a check and a rule card about a minute each, timers at least their minutes); each
# slide sums to the plan's minutes; budget.json holds the sums (period 1 45.75, period 2 44.25)
TIMES = {
 's01':[0.5], 's02':[0.2,0.2,0.4,0.2,0.4,0.25,0.25,0.2,0.4], 's03':[0.25,0.5,0.25,0.25,0.5,0.5,1.25], 's04':[0.75,0.5,0.75],
 's05':[0.5,0.75,0.75,0.5],
 's06':[0.25,0.5,0.25,0.5,0.25,1,0.25,0.25,0.25,0.75,0.25], 's07':[1,0.25,0.5,0.25,0.25,0.5,1,0.5],
 's08':[0.25,0.25,0.25,0.25,0.25,0.25,0.25,0.75,0.25,1,0.25], 's09':[1.25,0.75,1.75,0.75],
 's10':[1,0.25,0.5,0.25,0.25,0.25,0.5,0.5,1,0.5], 's11':[0.25,0.25,0.5,0.25,0.5,1,0.5,1,0.25],
 's12':[1,0.25,0.5,0.25,0.25,0.25,0.25,1,0.75], 's13':[0.5,0.5,0.5,0.25,1.75],
 's14':[0.2,1.5,0.1,0.1,0.1], 's15':[0.5,0.5,0.5,0.5,0.5,0.5,1,0.5], 's16':[0.5,0.5,1,0.5,0.5,0.5,1,0.5],
 's17':[0.25,0.5,0.5,0.25,0.25,1,1,0.75], 's18':[0.25,0.5,0.25,1,0.5,1,0.5],
 's19':[0.3,0.2,0.3,0.2,0.3,0.25,4,0.15,0.15,0.15],
 's20':[0.5,0.1,0.1,0.1,0.1,0.1], 's21':[0.2,0.5,1,1.5,0.025,0.025], 's22':[0.2,0.5,1,1.5,0.025,0.025], 's23':[0.2,0.5,1,1.5,0.025,0.025],
 's24':[0.5,0.25,0.25,0.5,0.25,3,0.25,0.25,0.25], 's25':[0.3,0.4,0.4,0.4], 's26':[0.5]}
# every footer fits one line at 1600 x 900: on these last frames the runtime's cue "slide N: <whole title>" would leave the section label
# and the reference less than their width, so the cue names the next slide by its number and its title's first words
LASTCUE = {'s10': 'slide 11: Why coefficients', 's14': 'slide 15: Practice'}
def frames(sid, fr):
    assert len(TIMES[sid]) == len(fr), (sid, len(TIMES[sid]), len(fr))
    for f, t in zip(fr, TIMES[sid]): f['t'] = t
    if sid in LASTCUE: fr[-1]['cue'] = LASTCUE[sid]
    # the runtime's cue names the next frame by its first shown block's data-label: containers (hosts, bands, covers, the side column)
    # go after the block the frame is about
    for f in fr:
        if isinstance(f.get('show'), list):
            f['show'] = sorted(f['show'], key=lambda i: bool(re.search(r'-(sim|map|row[a-z]?|side|cv2?|cq|cb|cr)$', i)))
    rows = ['{' + ','.join(f"{k}:{js(f[k])}" for k in ['show','hide','stage','cls','timer','focus','label','cue','t','note'] if k in f) + '}' for f in fr]
    return f"<script>Deck.frames('{sid}',[\n    " + ',\n    '.join(rows) + "\n  ]);</script>"
# a quantity never breaks across lines on screen: a number and its unit joined with a non-breaking space (6.1; 6.4 adds the units of
# mass, amount and volume)
def nb_text(t):
    t = re.sub(r'(\d\.?) (g/mol|g/mL|mol|kg|mL|g|L|°C|min|s|pm)(?![\w/])', r'\1&nbsp;\2', t)
    t = re.sub(r'(\S) ([÷×]) (\d)', r'\1&nbsp;\2&nbsp;\3', t)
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
# an equation on screen stays on one line or breaks only right after its arrow (6.2's brief 02a item 4): each equation in the slide's
# HTML (terms of formulas, sub- and superscripts and coefficients joined by " + ", one " → ") becomes two no-wrap spans (css.css .nw):
# the left side with its arrow, and the right side with the punctuation that follows it. No word changes
EQT = r'(?:\d*(?:[A-Za-z()]|<su[bp]>[^<>]*</su[bp]>)+)'
EQRE = re.compile(rf'(?<!\w)(?<!</sub>)(?<!</sup>)({EQT}(?: \+ {EQT})*) → ({EQT}(?: \+ {EQT})*)([.,:;?!]?)')
def eqwrap(h):
    return EQRE.sub(lambda m: f'<span class="nw eql">{m.group(1)} →</span> <span class="nw eqr">{m.group(2)}{m.group(3)}</span>', h)
def slide(sid, cls, title, sec, ref, body, notes, fr):
    per = '1' if int(sid[1:]) <= 13 else '2'
    body = eqwrap(gapkeep(nb_html(body)))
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
    for l, t, f in zip('ABCD', opts, fb or [None] * 4):
        g = f' data-ok="{1 if l == right else 0}" data-fb="{H.escape(f, quote=True)}"' if f is not None else ''
        out += f'<li class="opt" id="{p}-{l.lower()}"{g}><b>{l}</b><span>{t}</span></li>'
    return out
def check(p, q, opts, col, ans, right, fb, extra=''):
    # the plan marks every option list "one row" (col False) or "stacked" (col True); fb: one feedback line per option (the right one is
    # its reason); extra: a line under the question (slide 12's setup)
    L = 'col' if col else 'row'
    return f'''      <div class="card check" id="{p}-check" data-label="check">
        <p class="tag">Check</p>
        <p class="q">{q}</p>{extra}
        <ol class="opts{' col1' if col else ''}" data-lay="{L}">{optli(p, opts, right, fb)}</ol>
        <div class="af"><p class="ans" id="{p}-ans" data-label="answer">{ans}</p><p class="fb" aria-live="polite"></p></div>
      </div>'''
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
def F(s):
    # a formula with its subscripts: C8H18 -> C<sub>8</sub>H<sub>18</sub>; a leading coefficient stays as it is
    return re.sub(r'([A-Za-z\)])(\d+)', r'\1<sub>\2</sub>', s)
def EQ(s): return ' → '.join(' + '.join(F(t.strip()) for t in side.split(' + ')) for side in s.split('->'))
O2, CO2, H2O, CH4, N2, H2, NH3, OCT, ETH = F('O2'), F('CO2'), F('H2O'), F('CH4'), F('N2'), F('H2'), F('NH3'), F('C8H18'), F('C2H5OH')
OCTEQ = EQ('2C8H18 + 25O2 -> 16CO2 + 18H2O')
CH4EQ = EQ('CH4 + 2O2 -> CO2 + 2H2O')
NH3EQ = EQ('N2 + 3H2 -> 2NH3')
ETHEQ = EQ('C2H5OH + 3O2 -> 2CO2 + 3H2O')
RATIO = f'16 mol {CO2} / 2 mol {OCT}'
# the model caption of plan section 4 (the reading's, cut as 6.2 cut it); it is the picture's label: it carries .lbl
MODEL = 'A model: real reactions involve vastly more particles. The motion is schematic.'
def mcap(t, i=None): return f'<p class="simcap lbl"{(" id=" + js(i) + " data-label=" + js("model caption")) if i else ""}>{t}</p>'
# the status badges (plan section 7, wording exact): --muted with a dashed outline and an icon, outside the canvas
IC = {'flame': '<svg viewBox="0 0 34 34" aria-hidden="true"><path d="M17 3c2 6 9 9 9 17a9 9 0 0 1-18 0c0-5 3-7 4-11 1 3 3 4 4 5 1-4 0-7 1-11Z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/></svg>',
      'gauge': '<svg viewBox="0 0 34 34" aria-hidden="true"><path d="M5 24a12 12 0 0 1 24 0" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/><path d="M17 24l6-9" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/></svg>'}
SAFE = {'fuel': ('flame', 'Fuels burn only in a lab burner or a teacher demonstration.'),
        'gal': ('gauge', 'Calculations only: gasoline and octane are flammable.')}
# the readings' safety lines, in full, for the notes of each reaction's first frame and the cover
SAFEN = {'gal': 'Safety (the 6.4 reading\'s box): "This lesson has no lab work. Gasoline and octane are flammable, and their vapors catch fire easily. Here they appear in calculations only."',
         'fuel': 'Safety (the 6.2 reading): "Fuels are burned only in a lab burner or a teacher demonstration, with eye protection and good air flow."'}
def badge(i, k, cls=''):
    ic, t = SAFE[k]
    return f'<p class="sbadge{(" " + cls) if cls else ""}" id="{i}" data-label="status badge">{IC[ic]}{t}</p>'
# captions too short to fill 60% of the slide even at the zoom's 2.2x (one short line, as 6.3's oxNum captions): not a zoom unit
ZNONE = {'s06-p0': ' data-zoom="none"'}
def band(bid, cls, caps=(), srows=()):
    # a band under a wide slide's picture (css-64): the frame's caption on its first rows (44 px) and the model caption and status badge
    # on the rows under it; cN the same rows without the caption (under the side column)
    cs = ''.join(f'\n      <p class="caprow" id="{i}" data-label={js(lab)}{ZNONE.get(i, "")}>{t}</p>' for i, t, lab in caps)
    st = f'<div class="stack">{cs}\n    </div>' if caps else ''
    sr = ''.join(f'\n    <div class="srow">{"".join(r)}</div>' for r in srows)
    return f'''    <div class="ptrow rows {cls}" id="{bid}" data-label="caption">{st}{sr}</div>'''
def caps(p, rows):
    return [(f'{p}-p{k}', t, lab) for k, (t, lab) in enumerate(rows)]
# a big card over a wide slide's picture area (a rule taught first, a card the plan puts before the picture): the hosts stay hidden
def cover(i, inner, lab, cls='pcover'):
    return f'    <div class="{cls}" id="{i}" data-label="{lab}">{inner}</div>'
def bigcard(i, text, lab, cls='prompt', tag=None, extra=''):
    t = f'<p class="tag">{tag}</p>' if tag else ''
    return f'<div class="card {cls}" id="{i}" data-label="{lab}">{t}<p class="big">{text}</p>{extra}</div>'
def rulecard(i, lines, tag='Rule', cls=''):
    return f'<div class="card rule reg{(" " + cls) if cls else ""}" id="{i}" data-label="rule"><p class="tag">{tag}</p>' + ''.join(f'<p class="big">{t}</p>' for t in lines) + '</div>'
GAP = '<span class="gap"></span>'
def chips(xs): return '<p class="chips">' + ''.join(f'<span class="chip"><span>{c}</span></span>' for c in xs) + '</p>'
# the word and mission icons (lesson sprite; copied from the Unit 5 and 6.1 decks where they exist: ic-mole 5.1, ic-molar 5.2, ic-cf and
# ic-da 5.3, ic-conserve 6.1; new: ic-stoich, ic-ratio and the three mission icons). Colors as the legend: grams --warm, moles --accent,
# coefficients --e, factors --muted, a cancelled unit struck in --bad
SPRITE = '''<svg class="sprite" aria-hidden="true" style="position:absolute;width:0;height:0;overflow:hidden"><defs>
<symbol id="ic-next" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M48 30v40l32-20Z" class="f-acc"/></symbol>
<symbol id="ic-back" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M72 30v40L40 50Z" class="f-acc"/></symbol>
<symbol id="ic-blank" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><rect x="34" y="30" width="52" height="34" rx="4" class="f-ink"/><path d="M52 74h16" class="k-ink" stroke-width="5" stroke-linecap="round"/></symbol>
<symbol id="ic-start" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M30 34v-8h10M90 34v-8H80M30 66v8h10M90 66v8H80" fill="none" class="k-acc" stroke-width="5" stroke-linecap="round"/><path d="M52 38v24l20-12Z" class="f-acc"/></symbol>
<symbol id="ic-stoich" viewBox="0 0 160 120"><text x="80" y="46" text-anchor="middle" font-size="40" font-weight="700"><tspan class="f-e">2</tspan><tspan class="f-ink"> → </tspan><tspan class="f-e">16</tspan></text><path d="M26 82h108l-14 24H40Z" class="f-metal k-ink" stroke-width="3" stroke-linejoin="round"/><text x="80" y="76" text-anchor="middle" font-size="34" class="f-warm">? g</text></symbol>
<symbol id="ic-ratio" viewBox="0 0 160 120"><text x="80" y="44" text-anchor="middle" font-size="36"><tspan class="f-e" font-weight="700">16</tspan><tspan class="f-acc"> mol</tspan></text><path d="M14 60h132" class="k-muted" stroke-width="4"/><text x="80" y="100" text-anchor="middle" font-size="36"><tspan class="f-e" font-weight="700">2</tspan><tspan class="f-acc"> mol</tspan></text></symbol>
<symbol id="ic-mole" viewBox="0 0 100 100"><rect x="39" y="2" width="22" height="26" rx="4" class="f-sea k-ink" stroke-width="3"/><circle cx="50" cy="62" r="36" class="f-sea k-ink" stroke-width="3"/><g class="f-e"><circle cx="34" cy="44" r="4"/><circle cx="50" cy="38" r="4"/><circle cx="66" cy="44" r="4"/></g><text x="50" y="80" text-anchor="middle" font-size="34" class="f-e">mol</text></symbol>
<symbol id="ic-molar" viewBox="0 0 104 100"><text x="52" y="44" text-anchor="middle" font-size="34" class="f-muted">g/mol</text><path d="M6 64h92l-12 16H18Z" class="f-metal k-ink" stroke-width="3" stroke-linejoin="round"/><path d="M52 80v10M32 94h40" class="k-ink" stroke-width="5" stroke-linecap="round"/></symbol>
<symbol id="ic-cf" viewBox="0 0 160 120"><text x="80" y="44" text-anchor="middle" font-size="36" class="f-acc">1 mol</text><path d="M8 60h144" class="k-muted" stroke-width="4"/><text x="80" y="100" text-anchor="middle" font-size="34" class="f-warm">12.011 g</text></symbol>
<symbol id="ic-da" viewBox="0 0 160 120"><text x="80" y="44" text-anchor="middle" font-size="36" class="f-acc">1 mol</text><path d="M14 60h132" class="k-muted" stroke-width="4"/><text x="58" y="100" text-anchor="middle" font-size="36" class="f-warm">12 g</text><path d="M78 108 104 72" class="k-bad" stroke-width="5" stroke-linecap="round"/></symbol>
<symbol id="ic-conserve" viewBox="0 0 100 100"><rect x="4" y="30" width="38" height="40" rx="8" class="f-card2 k-ink" stroke-width="3"/><rect x="58" y="30" width="38" height="40" rx="8" class="f-card2 k-ink" stroke-width="3"/><text x="23" y="57" text-anchor="middle" font-size="30" font-weight="700" class="f-warm">g</text><text x="77" y="57" text-anchor="middle" font-size="30" font-weight="700" class="f-warm">g</text><path d="M44 44h12M44 56h12" class="k-ink" stroke-width="4" stroke-linecap="round"/></symbol>
<symbol id="ic-m2m" viewBox="0 0 160 120"><rect x="6" y="34" width="58" height="52" rx="12" class="f-card2 k-acc" stroke-width="5"/><rect x="96" y="34" width="58" height="52" rx="12" class="f-card2 k-acc" stroke-width="5"/><path d="M70 60h18M80 50l10 10-10 10" fill="none" class="k-ink" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="ic-g2g" viewBox="0 0 160 120"><rect x="2" y="40" width="30" height="40" rx="8" class="f-card2 k-warm" stroke-width="5"/><rect x="44" y="40" width="30" height="40" rx="8" class="f-card2 k-acc" stroke-width="5"/><rect x="86" y="40" width="30" height="40" rx="8" class="f-card2 k-acc" stroke-width="5"/><rect x="128" y="40" width="30" height="40" rx="8" class="f-card2 k-warm" stroke-width="5"/><path d="M34 60h8M76 60h8M118 60h8" class="k-ink" stroke-width="4" stroke-linecap="round"/></symbol>
<symbol id="ic-gal" viewBox="0 0 160 120"><path d="M46 22h50l14 14v74a6 6 0 0 1-6 6H46a6 6 0 0 1-6-6V28a6 6 0 0 1 6-6Z" class="f-card2 k-ink" stroke-width="4" stroke-linejoin="round"/><path d="M58 22v-8h22v8" fill="none" class="k-ink" stroke-width="4" stroke-linejoin="round"/><path d="M118 30c10 10 14 20 14 30" fill="none" class="k-ink" stroke-width="4" stroke-linecap="round"/><text x="75" y="84" text-anchor="middle" font-size="34" class="f-warm">kg</text></symbol>
</defs></svg>'''

S = []
DQ = f'How can burning a gallon of fuel make three times its mass of {CO2}?'
# ---------- 1 cover
S.append(slide('s01','t-cover','Mole ratios and mass relationships','Lesson 6.4','Reading §6.4',f'''    <div class="card dq reg"><p class="tag">Driving question</p><p>{DQ}</p></div>
    <div class="r800">
      <div class="key">{use('ic-next','Next button')}<b>Next</b><span>next step</span></div>
      <div class="key">{use('ic-back','Back button')}<b>Back</b><span>one step back</span></div>
      <div class="key">{use('ic-blank','Blank button')}<b>Blank</b><span>zoom part by part<br>twice fast: blank</span></div>
      <div class="key">{use('ic-start','Start button')}<b>Start</b><span>full screen</span></div>
    </div>''',
 '<b>Driving question.</b> The slides carry the reading\'s question cut to 14 words. The reading\'s form: "How can burning a gallon of fuel make three times its own mass of carbon dioxide?" The blueprint\'s long form, with the phenomenon: '
 '"EPA reports that burning one gallon of gasoline makes 8,887 g of carbon dioxide. A gallon of octane, a model for gasoline, has a mass of only 2.66 kg. How can burning a gallon of fuel make three times its own mass of carbon dioxide?" Slide 3 shows the numbers; the exit ticket (slide 24) answers the question. '
 '<b>Order.</b> Unit 6\'s fourth deck. 6.1 balanced equations, 6.2 sorted reactions by pattern, 6.3 by what moves; 6.4 adds the mole ratio and the grams-to-grams path. 6.5 (limiting reactants) and 6.6 (gas volumes, percent yield) build on that path. '
 '<b>Unit 5 comes first</b> (the teacher\'s word, 2026-12-16): the class finished Unit 5, so this deck uses moles, molar masses and dimensional analysis as the reading does, and names Unit 5 where it helps. Every molar mass is printed as a given factor, as the reading\'s worked examples do. '
 '<b>Periods.</b> Two periods. Period 1 (slides 1 to 13): the octane equation read in moles, mole ratios, atoms and moles, the three steps, why coefficients never compare grams, the wrong paths (objective 6.4.1 and the core of 6.4.2). '
 'Period 2 (slides 14 to 26): practice, the gallon, where the mass comes from, the model and EPA, I do, we do, you do, the checkpoints and the exit ticket (the rest of 6.4.2 and 6.4.3). '
 '<b>Safety for the whole deck.</b> ' + SAFEN['gal'] + ' The methane scene (slide 8): ' + SAFEN['fuel'] + ' The gallon frames carry the badge "Calculations only: gasoline and octane are flammable."; the methane scene carries "Fuels burn only in a lab burner or a teacher demonstration." Bare equations (ammonia, ethanol, the methane problems) carry no badge. '
 '<b>Models.</b> The methane scene and the four molecules are models: real reactions involve vastly more particles, and the motion is schematic, not the mechanism. The molecules use the reading\'s shapes (NIST CCCBDB; PubChem CID 356 for octane) at one scale, 0.968 px per pm. The mass scale is a drawn diagram with calculated readings for pure octane. '
 '<b>Honors.</b> The reading\'s Honors box (counting the CO₂ molecules with the Avogadro constant) is in slide 10\'s notes only: never on screen, never assessed. '
 '<b>Sources.</b> EPA, "Greenhouse Gas Emissions from a Typical Passenger Vehicle", fact sheet EPA-420-F-14-040a, and 75 FR 25324 (8,887 g CO₂ per gallon of gasoline); PubChem CID 356 (octane, its density 0.703 g/mL at 20 °C); NIST Handbook 44 (the US gallon); OpenStax Chemistry 2e 4.3 (reaction stoichiometry); IUPAC CIAAW (the atomic masses). '
 '<b>Clicker.</b> Logitech R800: Next = PageDown, Back = PageUp (while zoomed: exit the zoom), Start/stop = F5 then Escape, Blank = period. Blank zooms one part of the slide per press, animation first; '
 'the press after the last part exits; two fast presses on an unzoomed slide blank the screen. Mouse: click an option to mark it right or wrong; click the slide number or the section label for the slide list. '
 'Laptop: N notes, O overview, T theme, Ctrl+P run-sheet.',
 [dict(note='Two periods. Read the driving question aloud; students copy it. Show the four clicker buttons once, so a zoom or a blank screen is on purpose.')]))
# ---------- 2 hook: a snack recipe
HL = ['One apple and two grapes make one snack cup.','The recipe counts pieces.','How many grapes for 10 snack cups?','10 apples and 20 grapes make 10 cups.',
      'One apple against two grapes. Which side goes down?','The apple side goes down. More pieces can mean less mass.',
      'The apple and two grapes against the apple alone. Which side goes down?','The apple and two grapes outweigh the apple alone. The grapes add mass.',
      'A recipe counts pieces. Each piece has its own mass.']
HLAB = [None,'make one cup','predict','answer','predict','answer','predict','answer','the thread']   # the cue on a predict frame names no outcome
S.append(slide('s02','t-hook','A snack recipe','Hook','Reading §6.4 opener',f'''    {sim('s02-sim','snacks','An apple and two grapes beside an empty cup move into it; ten filled cups; a pan balance with one apple against two grapes tips to the apple; the apple and two grapes against one apple tip to the left.')}
    <div class="stack card band">
''' + '\n'.join(f'      <p class="line" id="s02-l{k}"{(" data-label=" + js(l)) if l else ""}>{t}</p>' for k, (t, l) in enumerate(zip(HL, HLAB))) + '''
    </div>''',
 'No chemistry yet, and no masses in numbers: only counts. The recipe is the equation\'s coefficients: slide 6 maps the cup recipe to the coefficients (2 octane + 25 oxygen make 16 CO₂ + 18 water). '
 'The pan balance is the molar masses: slide 11 shows that one mole of each substance has its own mass, as one apple outweighs two grapes. The added grapes are the oxygen from the air: slide 17 shows the gallon\'s products outweigh its fuel. '
 'Collect hands on each prediction; do not judge. Listen for "more pieces always weigh more".',
 [dict(show='s02-l0',stage='s02-sim:kit/start',note='One apple and two grapes beside an empty cup: the recipe line says 1 apple + 2 grapes make 1 snack cup. Read the recipe line aloud.'),
  dict(hide='s02-l0',show='s02-l1',stage='s02-sim:kit/make',note='The apple and the grapes go into the cup. The recipe counts pieces, not how heavy they are.'),
  dict(hide='s02-l1',show='s02-l2',note='Prediction: how many grapes for 10 snack cups? Hands up with a number. Count; do not judge.'),
  dict(hide='s02-l2',show='s02-l3',stage='s02-sim:ten',note='Ten cups: 10 apples and 20 grapes. The recipe scales: two grapes for every apple, whatever the number of cups. The prediction\'s answer: 20.'),
  dict(hide='s02-l3',show='s02-l4',stage='s02-sim:scale/start',note='Prediction: one apple on the left pan, two grapes on the right. Which side goes down? Hands up: the apple or the grapes. The beam is held level for now. Listen for "two pieces weigh more than one".'),
  dict(hide='s02-l4',show='s02-l5',stage='s02-sim:scale/tip',note='The beam tips to the apple. More pieces can mean less mass: a count says nothing about mass.'),
  dict(hide='s02-l5',show='s02-l6',stage='s02-sim:add/start',note='Prediction: the apple and two grapes on the left pan, one apple alone on the right. No cup on the scale, so only the grapes differ. Which side goes down?'),
  dict(hide='s02-l6',show='s02-l7',stage='s02-sim:add/tip',note='The left pan goes down: the grapes add mass. Slide 17 comes back to this: oxygen from the air adds mass to the products.'),
  dict(hide='s02-l7',show='s02-l8',stage='s02-sim:all',note='The thread line. A recipe counts pieces; each piece has its own mass. The three chips: count the pieces, pieces differ in mass, the grapes add mass.')]))
# ---------- 3 launch: a gallon of gasoline
LL = [('A gallon of octane, a model for gasoline, has a mass of 2.66 kg.',None),('It burns to carbon dioxide. More or less than 2.66 kg?','predict'),
      ('EPA: one gallon of gasoline makes 8,887 g of carbon dioxide.','EPA\'s figure'),('That is about three times the mass of the fuel.','about three times'),
      ('In Lesson 6.1, mass was conserved. So where does the extra mass come from?','Lesson 6.1')]
S.append(slide('s03','t-launch','A gallon of gasoline','Launch','Reading §6.4 opener',f'''    {sim('s03-sim','gallon','A mass scale in kilograms: the octane bar of one gallon, 2.66 kg; then an outline bar for EPA\'s 8.887 kg of carbon dioxide from a gallon of gasoline, marked about three times the fuel bar.')}
    <div class="stack card band" id="s03-band">
''' + '\n'.join(f'      <p class="line" id="s03-l{k}"{(" data-label=" + js(l)) if l else ""}>{t}</p>' for k, (t, l) in enumerate(LL)) + f'''
    </div>
    <div class="card dq reg" id="s03-dq" data-label="driving question"><p>{DQ}</p></div>
    <div class="qrow" id="s03-st" data-label="write 60 s"><ol class="frames"><li>I think the extra mass comes from {GAP}, because {GAP}.</li></ol><div class="timer"></div></div>''',
 'The reading\'s opener: "One gallon of gasoline makes 8,887 g of carbon dioxide. That number comes from EPA." "A gallon of octane has a mass of 2.66 kg. Octane is a model for gasoline." "The gas has three times the mass of the fuel." '
 'EPA\'s figure: 8,887 g of CO₂ per gallon of gasoline (EPA fact sheet EPA-420-F-14-040a; 75 FR 25324). 8,887 g is 8.887 kg. Octane, C₈H₁₈, is a model compound for gasoline, a mixture. ' + SAFEN['gal'] + ' '
 'Do not resolve the question here: slides 6 to 18 answer it, and the exit ticket (slide 24) argues it. Collect two answers to the starter; do not correct. Listen for "gases are heavier", "burning makes mass" and "the number is wrong".',
 [dict(show='s03-l0',stage='s03-sim:fuel',focus='s03-sim',note='One gallon of octane on a mass scale: 2.66 kg. Octane is a model for gasoline. The badge: calculations only; gasoline and octane are flammable. ' + SAFEN['gal']),
  dict(hide='s03-l0',show='s03-l1',note='Prediction: the gallon burns to carbon dioxide. More or less than 2.66 kg of carbon dioxide? Hands up for more, then less.'),
  dict(hide='s03-l1',show='s03-l2',stage='s03-sim:epa',note='EPA: one gallon of gasoline makes 8,887 g of carbon dioxide, that is 8.887 kg. The outline bar is EPA\'s figure for gasoline, a different fuel from pure octane.'),
  dict(hide='s03-l2',show='s03-l3',stage='s03-sim:x3',note='About three times the mass of the fuel: the bracket lays the fuel bar three times along EPA\'s bar.'),
  dict(hide='s03-l3',show='s03-l4',note='Lesson 6.1 showed that mass is conserved in a reaction. So where does the extra mass come from? Do not answer yet.'),
  dict(hide=['s03-sim','s03-band'],show='s03-dq',note='Read the driving question. Students copy it at the top of the notebook page.'),
  dict(show='s03-st',timer=60,note='Sixty seconds with the starter. Collect two answers; do not correct. Listen for "gases are heavier", "burning makes mass" and "the number is wrong".')]))
# ---------- 4 predict now
def pq(p, n, q, opts, lab, row=False):
    o = ''.join(f'<li class="opt"><b>{l}</b><span>{t}</span></li>' for l, t in zip('ABC', opts))
    return f'      <div class="card check" id="{p}" data-label="{lab}" data-mode="pick"><p class="tag">Question {n}</p><p class="q">{q}</p><ol class="opts{"" if row else " col1"}" data-lay="{"row" if row else "col"}">{o}</ol></div>'
Q1 = 'Do the coefficients also count moles?'
Q2 = 'Is the number of moles the same on both sides?'
Q3 = 'Pure octane in place of gasoline: does it match EPA\'s 8.887 kg?'
QO1 = ['Yes, moles as well as molecules','No, molecules only','No, they count grams']
QO2 = ['Yes: mass is conserved','Yes: atoms are conserved','No, the number of moles can change']
QO3 = ['Yes, exactly','Close, but not the same','No, it gives far more']
S.append(slide('s04','t-routine pn','Predict now','Predict','Reading §6.4 Before you read',f'''    <div class="card prompt"><p>A = 1 finger, B = 2, C = 3.</p></div>
    <div class="pnq">
      <div class="card eqc" id="s04-eq" data-label="the octane equation"><p class="big">{OCTEQ}</p></div>
      <div class="stack top">
{pq('s04-q1',1,Q1,QO1,'question 1')}
{pq('s04-q2',2,Q2,QO2,'question 2')}
{pq('s04-q3',3,Q3,QO3,'question 3')}
      </div>
    </div>''',
 'No answers on this slide. Students keep their letters; slide 24 returns all three answers. The questions are the reading\'s "Before you read" statements ag1, ag4 and ag5 as A, B or C; Q1 and Q2 read the octane equation, drawn once above them. '
 'ag2 (do the masses follow the coefficients?) and ag3 (more than 1.00 g of CO₂ from 1.00 g of octane?) are left out: the launch\'s "about three times" answers both (plan call 18).',
 [dict(show=['s04-eq','s04-q1'],note='Hands up: one finger A, two B, three C. Count and write the counts on the board. Do not react. A mouse click on an option only highlights it; there is no grading on this slide. The octane equation stays above Q1 and Q2.'),
  dict(hide='s04-q1',show='s04-q2',note='Count hands. Listen for "a balanced equation has the same number of moles on both sides", the blueprint\'s misconception.'),
  dict(hide=['s04-eq','s04-q2'],show='s04-q3',note='Count hands. Listen for "a calculation with pure octane should match EPA exactly". Keep the counts for slide 24.')]))
# ---------- 5 targets and words
W = [('ic-stoich','stoichiometry','estequiometría','finding amounts from a balanced equation','160 120'),
     ('ic-ratio','mole ratio','relación molar',f'a factor from two coefficients, such as 16 mol {CO2} / 2 mol {OCT}','160 120'),
     ('ic-mole','mole','mol','a fixed number of particles, 6.022 × 10<sup>23</sup>','100 100'),
     ('ic-molar','molar mass','masa molar','the mass of one mole, in g/mol','104 100'),
     ('ic-cf','conversion factor','factor de conversión','a ratio of two equal amounts in different units','160 120'),
     ('ic-da','dimensional analysis','análisis dimensional','factors in one line, so units cancel','160 120'),
     ('ic-conserve','law of conservation of mass','ley de conservación de la masa','products have the same total mass as reactants','100 100')]
WIC = {'ic-stoich':'the coefficients 2 and 16 above a pan holding an unknown number of grams','ic-ratio':'the fraction 16 mol over 2 mol','ic-mole':'a flask of particles marked mol',
       'ic-molar':'g/mol above a balance','ic-cf':'the fraction 1 mol over 12.011 g','ic-da':'the fraction 1 mol over 12 g with the gram unit struck out','ic-conserve':'two boxes of grams with an equals sign'}
wcs = [f'        <div class="wcard" id="s05-w{k+1}">{use(i,"Icon: "+WIC[i],vb="0 0 "+vb)}<p class="t">{t} <span class="es">({es})</span></p><p class="m">{m}</p></div>' for k,(i,t,es,m,vb) in enumerate(W)]
ICAN = [('6.4.1','write mole ratios and change moles of one substance to another.'),('6.4.2','change grams to grams through moles, never by coefficients.'),
        ('6.4.3',f'find the {CO2} from a gallon and judge the answer.')]
S.append(slide('s05','t-words','Targets and words','Targets','Reading §6.4 Vocabulary',f'''    <div class="stack">
      <div class="card" id="s05-ican" data-label="targets"><p class="tag">I can</p><ul class="ican">
''' + '\n'.join(f'        <li><b>{a}</b><span>{b}</span></li>' for a, b in ICAN) + f'''</ul></div>
      <div class="words" id="s05-wa" data-label="words 1 to 4">
{chr(10).join(wcs[:4])}
      </div>
      <div class="words" id="s05-wb" data-label="words 5 to 7">
{chr(10).join(wcs[4:])}
      </div>
    </div>
    <div class="legend" id="s05-leg" data-label="color code"><span><i class="i-g">g</i>grams (mass)</span><span><i class="i-mol">mol</i>moles (amount)</span><span><i class="i-n">#</i>particles (number)</span><span><i class="i-atom">O</i>atom (CPK color = element)</span></div>''',
 'Unit 6 color code, four of Unit 5\'s entries word for word (plan call 11): grams amber, moles blue (Unit 5\'s accent), particles and coefficients violet (yellow in the dark theme), atoms in CPK colors with the symbol on every sphere. '
 'Conversion factors are gray bridges, as in Unit 5: a molar mass on a map arrow, the molar-mass chips, a density. A cancelled unit is struck with a red line; the one unit left at the end is ringed. A wrong factor gets a red outline and a word. No ion entries: 6.4 draws no ions. '
 'The gray dashed badges are status and safety notes, not quantities. Spanish cognates from the unit glossary. Stoichiometry and mole ratio are new in 6.4; the other five words come from Unit 5 and Lesson 6.1 (plan call 12).',
 [dict(show='s05-ican',note='Read the three targets. Students copy 6.4.1 to 6.4.3. They rate themselves on slide 25.'),
  dict(hide='s05-ican',show='s05-wa',note='Choral reading: English term, then the Spanish cognate. Stoichiometry: finding amounts from a balanced equation. A mole ratio is a factor made from two coefficients. A mole is 6.022 × 10²³ particles (Unit 5). Molar mass is read "grams per mole".'),
  dict(hide='s05-wa',show='s05-wb',note='The last three words, from Unit 5 and Lesson 6.1. A conversion factor is a ratio of two equal amounts. Dimensional analysis: factors in one line, so units cancel. The law of conservation of mass: products have the same total mass as reactants.'),
  dict(show='s05-leg',note='Color code: grams amber, moles blue, particles violet (yellow in the dark theme), atoms in CPK colors. Moles join the Unit 6 legend for the first time.')]))
# ---------- 6 mole ratios (wide)
S.append(slide('s06','t-concept wide','Mole ratios','Mole ratios','Reading §6.4.1',f'''    {sim('s06-sim','stoichMap','The octane equation; count chips under each formula, then mole chips; then the mole ratio built from the coefficients 16 and 2; then 4.00 mol of octane changed to moles of carbon dioxide.')}
{band('s06-row','d1',caps('s06',[('Octane burns.','octane'),(f'2 molecules of octane make 16 of {CO2}. What do 2 mol make?','predict'),('2 octane molecules react with 25 oxygen molecules.','molecules'),
  ('A mole is a fixed number of particles. So the coefficients count moles too.','moles'),(f'A mole ratio uses two coefficients: {RATIO}.','the mole ratio'),
  (f'Watch: 4.00 mol of octane burns. How many mol of {CO2}?','watch'),(f'Multiply by {RATIO}.','the ratio'),(f'4.00 mol × {RATIO} = 32.0 mol {CO2}.','result')]))}
    <div class="sidecol col acc" id="s06-side">
      {rulecard('s06-rule',['A mole ratio compares two coefficients. It is a conversion factor.','Using a balanced equation to find amounts is called stoichiometry.'])}
{check('s06',f'How many moles of {CO2} form from 1.00 mol of octane?',['16.0 mol','8.00 mol','1.00 mol'],False,f'B. 1.00 mol × {RATIO} = 8.00 mol. Each mole of octane makes 8 mol of {CO2}.','B',
  ['16 mol CO₂ forms from 2 mol of octane. One mole makes half.','Right. 1.00 mol × 16 mol CO₂ / 2 mol C₈H₁₈ = 8.00 mol. Each mole of octane makes 8 mol of CO₂.','That treats the ratio as 1 to 1. Use 16 and 2.'])}
    </div>''',
 'The reading\'s §6.4.1: "Read the coefficients as numbers of molecules." "A mole is a fixed number of particles. So the coefficients also count moles." "A mole ratio compares two coefficients as a conversion factor. One example is 16 mol CO₂ / 2 mol C₈H₁₈." '
 '"Using a balanced equation to find amounts is called stoichiometry." The rule card is the reading\'s simpler box. The cup recipe of slide 2 counted pieces the same way: the coefficients are a recipe in molecules, and so in moles. '
 'The first frame\'s caption is cut to "Octane burns." because the picture writes the equation (one equation per frame). The Watch is the reading\'s worked example 1: 4.00 mol × 16/2 = 32.0 mol CO₂. Its check line, "Each mole of octane makes 8 mol of CO₂", is the reason of the check\'s answer, so it is not shown before the check. '
 'The misconception: "a mole ratio compares grams". The check is u64-s1.',
 [dict(show=['s06-sim','s06-row','s06-p0'],stage='s06-sim:eq',focus='s06-sim',note='Octane burns: 2C₈H₁₈ + 25O₂ → 16CO₂ + 18H₂O. Read it aloud: "→" is read "yields". No safety line for a bare equation.'),
  dict(hide='s06-p0',show='s06-p1',note='Prediction: 2 molecules of octane make 16 of CO₂. What do 2 mol make? Students write a guess. Slide 4\'s Q1 is answered on frame 3.'),
  dict(hide='s06-p1',show='s06-p2',stage='s06-sim:molec',note='Read the coefficients as numbers of molecules: 2 octane molecules react with 25 oxygen molecules to make 16 CO₂ and 18 water molecules.'),
  dict(hide='s06-p2',show='s06-p3',stage='s06-sim:moles',note='A mole is a fixed number of particles, 6.022 × 10²³ (Unit 5). Multiply every coefficient by it: the coefficients count moles too. 2 mol make 16 mol. Slide 4\'s Q1: yes, moles as well as molecules.'),
  dict(hide='s06-p3',show='s06-p4',stage='s06-sim:ratio',note='A mole ratio uses two coefficients of one balanced equation: 16 mol CO₂ / 2 mol C₈H₁₈. The lines come from the 16 and the 2. Listen for "a mole ratio compares grams".'),
  dict(hide='s06-row',show=['s06-side','s06-rule'],note='Students copy the rule card, the reading\'s simpler box: a mole ratio compares two coefficients as a conversion factor; using a balanced equation to find amounts is called stoichiometry.'),
  dict(hide=['s06-side','s06-rule','s06-p4'],show=['s06-row','s06-p5'],stage='s06-sim:m1/given',note='Watch, the reading\'s worked example: 4.00 mol of octane burns. How many mol of CO₂? Only the two mole stations of the map.'),
  dict(hide='s06-p5',show='s06-p6',stage='s06-sim:m1/ratio',note='Multiply by 16 mol CO₂ / 2 mol C₈H₁₈: the known substance, octane, on the bottom, so its unit cancels.'),
  dict(hide='s06-p6',show='s06-p7',stage='s06-sim:m1/result',note='4.00 mol × 16 mol CO₂ / 2 mol C₈H₁₈ = 32.0 mol CO₂. The mol C₈H₁₈ is struck; mol CO₂ is ringed: the one unit left.'),
  dict(hide='s06-row',show=['s06-side','s06-check'],stage='s06-sim:eq',note='Hands up for A, B or C. The equation alone; no answer on the picture.'),
  dict(show='s06-ans',cls={'s06-b':'right','s06-check':'done'},note=ans_note('B','1.00 mol × 16 mol CO₂ / 2 mol C₈H₁₈ = 8.00 mol. Each mole of octane makes 8 mol of CO₂.',[('A','16.0 mol','16 mol CO₂ forms from 2 mol of octane; one mole makes half.'),('C','1.00 mol','that treats the ratio as 1 to 1; use 16 and 2.')]))]))
# ---------- 7 which way up? (wide; the rule first)
S.append(slide('s07','t-concept wide','Which way up?','Mole ratios','Reading §6.4.1',f'''{cover('s07-cv',rulecard('s07-rc',['Put the substance you know on the bottom. Then its unit cancels.']),'rule')}
    {sim('s07-sim','stoichMap','0.500 mol of octane changed to moles of oxygen: first with the ratio upside down, its result struck; then the right way up; then the ammonia equation and its mole ratio.')}
{band('s07-row','d1',caps('s07',[(f'Finish it: how many mol of {O2} does 0.500 mol of octane need?','finish it'),('Which number goes on the bottom: 2 or 25?','predict'),
  ('Upside down, nothing cancels. The answer is far too small.','upside down'),(f'0.500 mol × 25 mol {O2} / 2 mol {OCT} = 6.25 mol {O2}.','result')]))}
    <div class="sidecol col acc" id="s07-side">
{card('s07-c1','More oxygen',f'More oxygen than octane: the coefficient of {O2} is larger.','more oxygen')}
{check('s07',f'Which ratio turns mol {H2} into mol {NH3}?',[f'3 mol {H2} / 2 mol {NH3}',f'1 mol {NH3} / 1 mol {H2}',f'2 mol {NH3} / 3 mol {H2}'],True,f'C. mol {H2} goes on the bottom, so it cancels.','C',
  ['That ratio is upside down. Nothing would cancel.','The coefficients are 3 and 2, not 1 and 1.','Right. mol H₂ goes on the bottom, so it cancels.'])}
    </div>''',
 'The reading\'s §6.4.1: "Put the substance you know on the bottom. Then its unit cancels." The Finish it is the reading\'s worked example 2: 0.500 mol C₈H₁₈ × 25 mol O₂ / 2 mol C₈H₁₈ = 6.25 mol O₂. Its hint: "More oxygen than octane: the coefficient of O₂ is larger." '
 'The page\'s wrong numbers and what each means: 0.04 is the ratio upside down (0.500 × 2/25; the picture shows 0.0400, struck); 0.5 treats the ratio as 1 to 1; 12.5 multiplies by 25 and forgets to divide by 2. '
 'The check is u64-r2. Its stem is cut to "Which ratio turns mol H₂ into mol NH₃?": the picture writes N₂ + 3H₂ → 2NH₃ above it (one equation per frame). No safety line for a bare equation.',
 [dict(show=['s07-cv','s07-rc'],note='The rule first: put the substance you know on the bottom; then its unit cancels. Students copy it.'),
  dict(hide='s07-cv',show=['s07-sim','s07-row','s07-p0'],stage='s07-sim:m2/given',focus='s07-sim',note='Finish it: how many mol of O₂ does 0.500 mol of octane need? Students say the ratio before the press.'),
  dict(hide='s07-p0',show='s07-p1',note='Prediction: which number goes on the bottom, 2 or 25? Hands up for 2, then 25. Listen for "the bigger number goes on the bottom".'),
  dict(hide='s07-p1',show='s07-p2',stage='s07-sim:m2/wrong',note='Upside down: × 2 mol C₈H₁₈ / 25 mol O₂. Nothing cancels, and the answer, 0.0400, is far too small; it is struck. The page catches 0.04.'),
  dict(hide='s07-p2',show='s07-p3',stage='s07-sim:m2/result',note='The right way up: 0.500 mol × 25 mol O₂ / 2 mol C₈H₁₈ = 6.25 mol O₂. The prediction\'s answer: 2, the known substance, goes on the bottom. The page also catches 0.5 (one to one) and 12.5 (the 2 forgotten).'),
  dict(hide='s07-row',show=['s07-side','s07-c1'],note='More oxygen than octane: the coefficient of O₂, 25, is larger than octane\'s, 2. A quick check of any answer.'),
  dict(hide='s07-c1',show='s07-check',stage='s07-sim:nh3/eq',note='Hands up for A, B or C. The ammonia equation alone, N₂ + 3H₂ → 2NH₃; no ratio on the picture.'),
  dict(show='s07-ans',stage='s07-sim:nh3/ratio',cls={'s07-c':'right','s07-check':'done'},note=ans_note('C','mol H₂ goes on the bottom, so it cancels: × 2 mol NH₃ / 3 mol H₂.',[('A','3 mol H₂ / 2 mol NH₃','that ratio is upside down; nothing would cancel.'),('B','1 mol NH₃ / 1 mol H₂','the coefficients are 3 and 2, not 1 and 1.')]))]))
# ---------- 8 atoms stay, moles can change (wide)
# the card names both counts (review 01 F1), each on its own line; octane's line breaks only after "in," (no-break spaces in each sum)
OCTLINE = '<p>' + 'Octane: 2 + 25 = 27 mol in,'.replace(' ', '&nbsp;') + ' ' + '16 + 18 = 34 mol out.'.replace(' ', '&nbsp;') + '</p>'
S.append(slide('s08','t-concept wide','Atoms stay, moles can change','Mole ratios','Reading §6.4.1',f'''    {sim('s08-sim','rxnScenes','A methane molecule and two oxygen molecules in 3D; every bond breaks, the atoms regroup into one carbon dioxide and two water molecules; then the atoms and the molecules counted on each side.')}
{band('s08-row','b3',caps('s08',[(f'Methane, {CH4}, and two {O2} molecules.','start'),('Count the atoms now. Will the count change?','predict'),('Every bond in the reactants breaks.','break'),
  ('C and H atoms move to O atoms.','move'),(f'Complete combustion: one {CO2} and two {H2O} molecules.','form'),('Count the molecules: 3 before, 3 after.','molecules')]),[[mcap(MODEL)],[badge('s08-bd','fuel')]])}
{band('s08-rowc','c2',[],[[mcap(MODEL)],[badge('s08-bdc','fuel')]])}
    <div class="sidecol col acc" id="s08-side">
{card('s08-c1','Methane and octane','Methane: 3 molecules in, 3 out.','octane',extra=OCTLINE)}
      <div class="card rule reg" id="s08-rule" data-label="rule"><p class="tag">What a balanced equation conserves</p><p>Always the same: the atoms of each element, so the total mass.</p><p>Can change: the number of molecules, so the number of moles.</p></div>
{card('s08-c2','Name both','So name both substances in every mole ratio. "Moles in" and "moles out" do not make a ratio.','name both')}
    </div>
{cover('s08-cq',check('s08','In a balanced equation, what is always the same on both sides?',['The number of atoms of each element','The number of moles','The number of molecules'],True,'A. Atoms are rearranged. So mass is conserved.','A',
  ['Right. Atoms are rearranged. So mass is conserved too.','Moles can change: 27 mol in, 34 mol out for octane.','Molecules can change, as in the octane equation.']),'check','pcover pchk')}''',
 'The reading\'s scene methane (6.2\'s, copied as accepted): CH₄ + 2O₂ → CO₂ + 2H₂O at the deck\'s scale, 0.968 px per pm (its hydrogen spheres 60 px across). The captions are 6.2\'s cuts of the reading\'s RX.methane lines; the molecule row is new: the reading\'s "Then count the molecules." ' + SAFEN['fuel'] + ' '
 'The reading\'s box "What a balanced equation conserves" is the rule card. The methane counts happen to match (3 | 3); octane\'s do not (27 mol in, 34 mol out). The misconception: "a balanced equation has the same number of moles on both sides" (slide 4\'s Q2 is answered here). '
 'The check is u64-s2; it stands alone, as its subject is its options.',
 [dict(show=['s08-sim','s08-row','s08-p0'],stage='s08-sim:methane/start',focus='s08-sim',note='Methane, CH₄, and two O₂ molecules: the fuel of a gas stove. The badge: fuels burn only in a lab burner or a teacher demonstration. ' + SAFEN['fuel'] + ' The model caption: real reactions involve vastly more particles; the motion is schematic.'),
  dict(hide='s08-p0',show='s08-p1',note='Prediction: count the atoms now (C 1, H 4, O 4). Will the count change when it burns? Hands up for yes, then no.'),
  dict(hide='s08-p1',show='s08-p2',stage='s08-sim:methane/break',note='Every bond in the reactants breaks: the C–H bonds and the O=O bonds.'),
  dict(hide='s08-p2',show='s08-p3',stage='s08-sim:methane/move',note='The C and H atoms move to O atoms.'),
  dict(hide='s08-p3',show='s08-p4',stage='s08-sim:methane/form',note='Complete combustion: one CO₂ and two H₂O molecules. The tally: C 1 | 1, H 4 | 4, O 4 | 4. The prediction\'s answer: the atom count does not change.'),
  dict(hide='s08-p4',show='s08-p5',stage='s08-sim:methane/count',note='Now count the molecules: 3 before (one CH₄, two O₂), 3 after (one CO₂, two H₂O). For methane the counts happen to match.'),
  dict(hide='s08-row',show=['s08-rowc','s08-side','s08-c1'],note='Both counts side by side. Methane: 3 molecules in, 3 out; its counts happen to match. Octane: 2 + 25 = 27 mol in, 16 + 18 = 34 mol out; the number of moles changed. Slide 4\'s Q2: no, the number of moles can change.'),
  dict(show='s08-rule',note='The reading\'s box: always the same, the atoms of each element, so the total mass; can change, the number of molecules, so the number of moles. Students copy it. Listen for "balanced means equal moles".'),
  dict(show='s08-c2',note='So name both substances in every mole ratio: "moles in" and "moles out" do not make a ratio. A ratio of moles in to moles out has no chemical meaning (the reading).'),
  dict(hide=['s08-sim','s08-rowc','s08-side'],show=['s08-cq','s08-check'],note='Hands up for A, B or C. The check stands alone: its subject is its options.'),
  dict(show='s08-ans',cls={'s08-a':'right','s08-check':'done'},note=ans_note('A','atoms are rearranged, not made or destroyed, so mass is conserved too.',[('B','the number of moles','moles can change: 27 mol in, 34 mol out for octane.'),('C','the number of molecules','molecules can change, as in the octane equation.')]))]))
# ---------- 9 your turn: mole to mole (wide)
S.append(slide('s09','t-concept wide','Your turn: mole to mole','Mole ratios','Reading §6.4.1',f'''    {sim('s09-sim','stoichMap','3.00 mol of methane changed to moles of water with the mole ratio 2 mol H₂O over 1 mol CH₄; then the octane equation alone.')}
{band('s09-row','d1',caps('s09',[(f'A gas stove burns methane: {CH4EQ}. How many mol of {H2O} from 3.00 mol {CH4}?','we do'),(f'6.00 mol {H2O}. The ratio is 2 mol {H2O} / 1 mol {CH4}.','result')]))}
    <div class="sidecol col acc" id="s09-side">
      <div class="qrow" id="s09-wq" data-label="work alone 60 s"><div class="card" data-zoom="none"><p>Work alone.</p></div><div class="timer"></div></div>
{check('s09',f'How many moles of {O2} are needed to burn 4.00 mol of octane?',['100. mol','0.320 mol','50.0 mol'],False,f'C. 4.00 mol × 25 mol {O2} / 2 mol {OCT} = 50.0 mol.','C',
  ['That uses 25 per mole. The equation has 25 for every 2.','That ratio is upside down. Put mol C₈H₁₈ on the bottom.','Right. 4.00 mol × 25 mol O₂ / 2 mol C₈H₁₈ = 50.0 mol.'])}
    </div>''',
 'We do: the reading\'s worked example 3 (On your own), CH₄ + 2O₂ → CO₂ + 2H₂O: 3.00 mol CH₄ × 2 mol H₂O / 1 mol CH₄ = 6.00 mol H₂O. Students say the ratio before the press. '
 'The page\'s wrong numbers for this we-do: 1.5 is the ratio upside down (3.00 × 1/2); 3 treats the ratio as 1 to 1. Methane is the main part of natural gas; no safety line for a bare equation. '
 'The check is u64-s3. "100." is the reading\'s way to show three significant figures: the dot marks the zeros as significant. Students work alone on the check for 60 seconds before hands go up.',
 [dict(show=['s09-sim','s09-row','s09-p0'],stage='s09-sim:m3/given',focus='s09-sim',note='We do: a gas stove burns methane, CH₄ + 2O₂ → CO₂ + 2H₂O. How many mol of H₂O from 3.00 mol CH₄? Students say the ratio before the press: 2 mol H₂O / 1 mol CH₄, the known substance on the bottom.'),
  dict(hide='s09-p0',show='s09-p1',stage='s09-sim:m3/result',note='6.00 mol H₂O. The ratio is 2 mol H₂O / 1 mol CH₄. The page catches 1.5 (upside down) and 3 (one to one).'),
  dict(hide='s09-row',show=['s09-check','s09-wq','s09-side'],stage='s09-sim:eq',timer=60,note='Work alone for 60 seconds on the check, then hands up for A, B or C. The octane equation alone.'),
  dict(hide='s09-wq',show='s09-ans',cls={'s09-c':'right','s09-check':'done'},note=ans_note('C','4.00 mol × 25 mol O₂ / 2 mol C₈H₁₈ = 50.0 mol.',[('A','100. mol','that uses 25 per mole; the equation has 25 for every 2. The dot in "100." marks three significant figures.'),('B','0.320 mol','that ratio is upside down; put mol C₈H₁₈ on the bottom.')]))]))
# ---------- 10 grams to grams: three steps (wide; the rule first)
STEPS3 = ['Divide by the molar mass of what you know.','Multiply by the mole ratio.','Multiply by the molar mass of what you want.']
S.append(slide('s10','t-concept wide','Grams to grams: three steps','Grams to grams','Reading §6.4.2',f'''{cover('s10-cv','<div class="card rule reg ordc" id="s10-rc" data-label="rule"><p class="tag">Rule</p><p class="big">A balance measures grams. A mole ratio compares moles.</p><ol class="steps ord">' + ''.join(f'<li><span class="k">{k+1}.</span><span>{t}</span></li>' for k, t in enumerate(STEPS3)) + '</ol></div>','rule')}
    {sim('s10-sim','stoichMap','The map from grams of octane to grams of carbon dioxide: four stations and three arrows, with the one-line setup under it; one step per press, each cancelled unit struck.')}
{band('s10-row','d1',caps('s10',[(f'Watch: what mass of {CO2} forms when 1.00 g of octane burns?','watch'),('Which unit will cancel first?','predict'),
  ('Step 1. Divide by 114.23 g/mol. Grams cancel: 0.008754 mol.','step 1'),(f'Step 2. Multiply by 16/2. Moles of octane cancel: 0.07003 mol {CO2}.','step 2'),
  (f'Step 3. Multiply by 44.01 g/mol: 3.08 g {CO2}.','step 3'),(f'Only g {CO2} is left. Oxygen from the air adds mass.','the check'),
  ('Factors in one line let units cancel.<br>This is dimensional analysis, as in Unit 5.','dimensional analysis')]))}
    <div class="sidecol col acc" id="s10-side">
{check('s10','From grams of a reactant, what is the first step?',['Multiply by the mole ratio.','Divide by the reactant\'s molar mass.','Multiply by the product\'s molar mass.'],True,'B. The mole ratio works only on moles.','B',
  ['The ratio compares moles. Change grams to moles first.','Right. The mole ratio works only on moles.','That is the last step, after the mole ratio.'])}
    </div>''',
 'The reading\'s §6.4.2 on the rule card: "A balance measures grams. A mole ratio compares moles. So a mass problem has three steps. First, divide by the molar mass of what you know. Next, multiply by the mole ratio. Last, multiply by the molar mass of what you want." '
 'The Watch is the reading\'s worked example 4: 1.00 g C₈H₁₈ × 1 mol / 114.23 g × 16 mol CO₂ / 2 mol C₈H₁₈ × 44.01 g / 1 mol = 3.08 g CO₂. The middle amounts keep four significant figures (0.008754 mol, 0.07003 mol); round only at the end. The unrounded value, 3.082 g, comes back in §6.4.3 (slide 16). '
 'Honors (notes only, never on screen, never assessed; the reading\'s "Count the product molecules"): 0.07003 mol × 6.022 × 10²³ per mol = 4.22 × 10²² CO₂ molecules, eight for every octane molecule (the Avogadro constant of Unit 5). '
 'The check is u64-s4 (kept, plan call 19: deck 5.2 asked how to change grams into moles; this asks the first step of a reaction problem).',
 [dict(show=['s10-cv','s10-rc'],note='The rule first, the reading\'s three steps: a balance measures grams; a mole ratio compares moles. Step 1, divide by the molar mass of what you know; step 2, multiply by the mole ratio; step 3, multiply by the molar mass of what you want. Students copy them.'),
  dict(hide='s10-cv',show=['s10-sim','s10-row','s10-p0'],stage='s10-sim:g1/given',focus='s10-sim',note='Watch: what mass of CO₂ forms when 1.00 g of octane burns? The map: grams of octane, moles of octane, moles of CO₂, grams of CO₂.'),
  dict(hide='s10-p0',show='s10-p1',note='Prediction: which unit will cancel first? Students write a guess. Listen for "the mole ratio first".'),
  dict(hide='s10-p1',show='s10-p2',stage='s10-sim:g1/s1',note='Step 1. Divide by 114.23 g/mol, read "grams per mole": × 1 mol / 114.23 g. Grams of octane cancel: 0.008754 mol. The prediction\'s answer: grams.'),
  dict(hide='s10-p2',show='s10-p3',stage='s10-sim:g1/s2',note='Step 2. Multiply by the mole ratio 16/2: moles of octane cancel. 0.07003 mol CO₂, four significant figures in the middle.'),
  dict(hide='s10-p3',show='s10-p4',stage='s10-sim:g1/s3',note='Step 3. Multiply by 44.01 g/mol: moles of CO₂ cancel. 3.08 g CO₂, rounded only at the end (3.082 g unrounded).'),
  dict(hide='s10-p4',show='s10-p5',stage='s10-sim:g1/check',note='The reading\'s check: only g CO₂ is left after cancelling (ringed). Each gram of octane makes about three grams of CO₂: oxygen from the air adds mass.'),
  dict(hide='s10-p5',show='s10-p6',note='Factors in one line let units cancel: this is dimensional analysis, as in Unit 5.'),
  dict(hide='s10-row',show=['s10-check','s10-side'],stage='s10-sim:g1/given',note='Hands up for A, B or C. The map with the given only: 1.00 g of octane; no step on the picture.'),
  dict(show='s10-ans',stage='s10-sim:g1/s1',cls={'s10-b':'right','s10-check':'done'},note=ans_note('B','the mole ratio works only on moles, so divide by the reactant\'s molar mass first.',[('A','multiply by the mole ratio','the ratio compares moles; change grams to moles first.'),('C','multiply by the product\'s molar mass','that is the last step, after the mole ratio.')]))]))
# ---------- 11 why coefficients never compare grams (a full-width picture band, then the side column)
MMROW = '<div class="card mmrow" id="s11-mm" data-label="molar masses"><p class="lbl">Molar mass</p>' + chips([f'{CH4} 16.04 g/mol', f'{O2} 32.00 g/mol']) + '</div>'
S.append(slide('s11','t-concept wide','Why coefficients never compare grams','Grams to grams','Reading §6.4.2',f'''    {sim('s11-sim','molView','The four molecules of the octane equation in 3D: octane, oxygen, carbon dioxide and water; then octane alone, turning slowly; then a molar-mass chip under each molecule.')}
    {sim('s11-map','stoichMap','Two chip rows: 2 mol of octane is 228.46 g and 16 mol of carbon dioxide is 704.16 g; moles 8 to 1, mass about 3 to 1.',' over')}
{band('s11-row','e1',caps('s11',[('The four molecules in the octane equation.','the molecules'),(f'Octane, {OCT}: 8 C and 18 H, 26 atoms.','octane'),('Does one mole of each have the same mass?','predict'),
  ('No. Each substance has its own molar mass.','answer'),(f'16 mol {CO2} is 704.16 g. 2 mol octane is 228.46 g.','compare')]))}
    <div class="sidecol col acc" id="s11-side">
{card('s11-rule','Rule','Coefficients count particles. Mass goes about 3 to 1, not 8 to 1.','rule','rule reg')}
{card('s11-c1','Molar masses in this unit','An element as the table prints it. A compound or a diatomic element: two decimals.','molar masses')}
    </div>
{cover('s11-cq',MMROW+check('s11',f'{CH4EQ}. What mass of {O2} does 5.00 g of {CH4} need?',['19.95 g','10.0 g','9.98 g','320 g'],False,f'A. 5.00 g ÷ 16.04 g/mol = 0.3117 mol {CH4}; × 2 = 0.6234 mol {O2}; × 32.00 g/mol = 19.95 g.','A',
  ['Right. 5.00 g ÷ 16.04 g/mol = 0.3117 mol CH₄; × 2 = 0.6234 mol O₂; × 32.00 g/mol = 19.95 g.','That compares grams by coefficients: 5.00 g × 2. Go through moles.','That skips the mole ratio. Each mole of CH₄ needs 2 mol of O₂.','That uses 5.00 as moles. Divide by 16.04 g/mol first.']),'check','pcover pchk')}''',
 'The reading\'s §6.4.2 "Why coefficients never compare grams": "Coefficients count particles. Each substance has its own molar mass." "16 mol of CO₂ has a mass of 704.16 g. 2 mol of octane has a mass of 228.46 g. Mass goes about 3 to 1, not 8 to 1." '
 'The molecules are the reading\'s MOLS shapes (octane from PubChem CID 356; O₂, CO₂ and H₂O from NIST CCCBDB) at the deck\'s scale, 0.968 px per pm: octane is about 1090 px long, so the picture takes the full width (plan call 10). Octane turns slowly about its long axis on its own frame; under reduced motion it holds a fixed view. '
 'The scale of slide 2: one apple outweighs two grapes. The box "Molar masses in this unit": an element alone as the table prints it (Al, 26.982 g/mol); a compound or a diatomic element to two decimals (H₂O, 18.02 g/mol; O₂, 32.00 g/mol); answers are accepted within about ±0.5%. '
 'Said aloud, not a check (u64-r7; deck 5.2 asked it): why is the molar mass of oxygen gas 32.00 g/mol and not 16.00 g/mol? Oxygen gas is O₂ molecules, two O atoms each. The check is u64-r6, four options in one row; its subject is the chip row of the two molar masses.',
 [dict(show=['s11-sim','s11-row','s11-p0'],stage='s11-sim:four',focus='s11-sim',note='The four molecules in the octane equation: octane, C₈H₁₈; oxygen, O₂; carbon dioxide, CO₂; water, H₂O. The symbol is on every sphere; colors show the element.'),
  dict(hide='s11-p0',show='s11-p1',stage='s11-sim:oct',note='Octane alone, turning slowly: 8 C and 18 H, 26 atoms. Count the carbons along the chain.'),
  dict(hide='s11-p1',show='s11-p2',note='Prediction: does one mole of each have the same mass? Hands up for yes, then no. Recall the scale of slide 2: one apple outweighs two grapes.'),
  dict(hide='s11-p2',show='s11-p3',stage='s11-sim:mm',note='No. Each substance has its own molar mass: 114.23, 32.00, 44.01 and 18.02 g/mol, the sums of the atomic masses. The prediction\'s answer: no.'),
  dict(hide=['s11-sim','s11-p3'],show=['s11-map','s11-p4'],stage='s11-map:cmp',note='16 mol of CO₂ has a mass of 704.16 g; 2 mol of octane, 228.46 g. In moles the ratio is 8 to 1; in mass about 3 to 1. Listen for "grams follow the coefficients".'),
  dict(hide='s11-row',show=['s11-side','s11-rule'],note='Students copy the rule card: coefficients count particles; mass goes about 3 to 1, not 8 to 1.'),
  dict(show='s11-c1',note='The reading\'s box "Molar masses in this unit": an element alone as the table prints it, such as Al, 26.982 g/mol; a compound or a diatomic element rounded to two decimal places. Answers within about ±0.5% are accepted. Ask aloud: why is O₂ 32.00 g/mol and not 16.00? (Two O atoms per molecule.)'),
  dict(hide=['s11-map','s11-side'],show=['s11-check','s11-mm','s11-cq'],note='Hands up for A, B, C or D. The two molar masses are given as chips; the equation is in the question.'),
  dict(show='s11-ans',cls={'s11-a':'right','s11-check':'done'},note=ans_note('A','5.00 g ÷ 16.04 g/mol = 0.3117 mol CH₄; × 2 = 0.6234 mol O₂; × 32.00 g/mol = 19.95 g.',[('B','10.0 g','that compares grams by coefficients: 5.00 g × 2; go through moles.'),('C','9.98 g','that skips the mole ratio; each mole of CH₄ needs 2 mol of O₂.'),('D','320 g','that uses 5.00 as moles; divide by 16.04 g/mol first.')]))]))
# ---------- 12 common wrong paths (wide; the rule first)
S.append(slide('s12','t-concept wide','Common wrong paths','Grams to grams','Reading §6.4.2',f'''{cover('s12-cv',rulecard('s12-rc',['Go through moles: grams → moles → moles → grams.']),'rule')}
    {sim('s12-sim','stoichMap','The one-line setup from 1.00 g of octane to grams of carbon dioxide; then each shortcut with its faulty factor outlined, its word and the number it gives struck.')}
{band('s12-row','d1',caps('s12',[(f'The right path: 1.00 g octane makes 3.08 g {CO2}.','the right path'),('A shortcut skips a step. Will its answer be close?','predict'),
  ('The ratio upside down: 0.0482 g. The known substance goes on the bottom.','upside down'),('No mole ratio: 0.385 g. That treats the reaction as 1 to 1.','no mole ratio'),
  ('Grams compared by coefficients: 8.00 g. Go through moles.','grams by coefficients'),('A coefficient used twice: 49.3 g. It belongs in the ratio only.','coefficient used twice')]))}
    <div class="sidecol col acc" id="s12-side">
{check('s12','For 1.00 g of octane, what went wrong?',['The mole ratio is upside down.',f'The molar mass of {CO2} is wrong.','Grams of octane were used as moles.'],True,'C. Divide by 114.23 g/mol first: 3.08 g.','C',
  ['16/2 is the right way up. Grams never became moles.','44.01 g/mol is right. The first step is missing.','Right. Divide by 114.23 g/mol first. The answer is 3.08 g.'],
  extra=f'\n        <p class="setupl" id="s12-setup" data-label="the setup">1.00 × 16/2 × 44.01 = 352 g {CO2}</p>')}
    </div>''',
 'The reading\'s box "Common wrong paths", each with the number it gives for 1.00 g of octane (computed from each faulty setup): the ratio upside down, 0.0482 g ("The known substance goes on the bottom of the mole ratio, so its unit cancels."); no mole ratio, 0.385 g ("Skipping it treats every reaction as 1 to 1."); '
 'grams compared by coefficients, 8.00 g ("1.00 g of octane does not make 8.00 g of CO₂. Go through moles."); a coefficient used twice, × 16 × 44.01 g/mol, 49.3 g ("The coefficient belongs in the mole ratio only, never on the molar mass as well."; plan call 7: the reading names this path without a number); grams used as moles, 352 g ("1.00 × 16/2 × 44.01 = 352 g skips the first step"), shown only on the check\'s answer frame. '
 'The reading prints 8.00 g and 352 g; 0.0482 g and 0.385 g are computed from the reading\'s named setups (plan call 20). The thread: "Go through moles." The check is u64-s5; it stands alone, its setup in the question.',
 [dict(show=['s12-cv','s12-rc'],note='The rule first, the thread of the lesson: go through moles, grams → moles → moles → grams. Students copy it.'),
  dict(hide='s12-cv',show=['s12-sim','s12-row','s12-p0'],stage='s12-sim:wp/right',focus='s12-sim',note='The right path from slide 10: 1.00 g of octane makes 3.08 g of CO₂. Only g CO₂ is left.'),
  dict(hide='s12-p0',show='s12-p1',note='Prediction: a shortcut skips a step. Will its answer be close to 3.08 g? Hands up for close, then far off.'),
  dict(hide='s12-p1',show='s12-p2',stage='s12-sim:wp/upside',note='The ratio upside down: × 2 mol C₈H₁₈ / 16 mol CO₂ gives 0.0482 g, struck. The known substance goes on the bottom of the mole ratio, so its unit cancels. The prediction\'s answer: far off.'),
  dict(hide='s12-p2',show='s12-p3',stage='s12-sim:wp/noratio',note='No mole ratio: 0.385 g, struck. Skipping the ratio treats every reaction as 1 to 1.'),
  dict(hide='s12-p3',show='s12-p4',stage='s12-sim:wp/coef',note='Grams compared by coefficients: 1.00 g × 16/2 = 8.00 g, struck. 1.00 g of octane does not make 8.00 g of CO₂. Go through moles. Listen for "grams follow the coefficients".'),
  dict(hide='s12-p4',show='s12-p5',stage='s12-sim:wp/twice',note='A coefficient used twice: × 16 × 44.01 g/mol gives 49.3 g, struck. The coefficient belongs in the mole ratio only, never on the molar mass as well.'),
  dict(hide=['s12-sim','s12-row'],show=['s12-side','s12-check'],cls={'s12-side':'chkfull'},note='Hands up for A, B or C. The check stands alone: its setup, 1.00 × 16/2 × 44.01 = 352 g CO₂, is in the question.'),
  dict(show=['s12-sim','s12-ans'],stage='s12-sim:wp/asmoles',cls={'s12-c':'right','s12-check':'done','s12-side':''},note=ans_note('C','grams of octane were used as if they were moles: divide by 114.23 g/mol first; the answer is 3.08 g. The picture outlines the given, "grams as moles", and strikes 352 g.',[('A','the mole ratio is upside down','16/2 is the right way up; grams never became moles.'),('B','the molar mass of CO₂ is wrong','44.01 g/mol is right; the first step is missing.')]))]))
# ---------- 13 one picture: go through moles
S.append(slide('s13','t-summary tfill','One picture: go through moles','Summary','Reading Review',f'''    {sim('s13-sim','stoichMap','The bare map: grams of A, moles of A, moles of B, grams of B, with words on the arrows: divide by the molar mass of A, multiply by the mole ratio, multiply by the molar mass of B.')}
    <div class="acc s13c">
{card('s13-r1','Moles of B from moles of A','Multiply by the mole ratio.','moles to moles')}
{card('s13-r2','Grams of B from grams of A','Divide by A\'s molar mass. Multiply by the mole ratio. Multiply by B\'s molar mass.','grams to grams')}
      <div class="rstrip" id="s13-rs" data-label="what is conserved" data-zoom="strip"><p class="lbl">A balanced equation</p>{chips(['atoms: always the same','mass: always the same','moles: can change'])}</div>
      <p class="line" id="s13-thread" data-label="the thread">Go through moles.</p>
      <div class="qrow" id="s13-w" data-label="write 90 s"><div><ol class="frames"><li>To go from grams of A to grams of B, I {GAP}.</li></ol><p class="bank"><b>Word bank:</b> <span>molar mass</span> <span>mole ratio</span> <span>coefficient</span> <span>cancel</span></p></div><div class="timer"></div></div>
    </div>''',
 'One picture closes period 1: the reading\'s map and its review table\'s first two rows (moles of B from moles of A; grams of B from grams of A). Its last two rows are period 2\'s (the gallon\'s density, slide 16) and Honors (molecules from moles, slide 10\'s notes). '
 'The strip is the reading\'s box "What a balanced equation conserves" as a label line and three chips. The thread: "Go through moles." Period 1 ends here: collect three notebooks.',
 [dict(show='s13-r1',stage='s13-sim:map',note='Ask: how do you get moles of B from moles of A? Multiply by the mole ratio, mol B / mol A, from the coefficients (slides 6 to 9). The map\'s middle arrow.'),
  dict(show='s13-r2',note='Grams of B from grams of A: divide by A\'s molar mass, multiply by the mole ratio, multiply by B\'s molar mass. The whole map, left to right (slides 10 to 12).'),
  dict(show='s13-rs',note='A balanced equation: atoms always the same, mass always the same, moles can change (slide 8).'),
  dict(show='s13-thread',note='The thread line, said together: go through moles.'),
  dict(hide='s13-thread',show='s13-w',timer=90,note='Ninety seconds of writing with the frame and the word bank. End of period 1; collect three notebooks.')]))
# ---------- 14 warm-up
S.append(slide('s14','t-turn two','Warm-up','Warm-up','Reading §6.4.1 and §6.4.2',f'''    <div class="qrow">
      <div class="card"><p>Answer in your notebook.</p></div>
      <div class="timer"></div>
    </div>
    <table class="tbl fill wu" id="s14-tbl">
      <thead><tr><th>Question</th><th>Answer</th></tr></thead>
      <tbody>
        <tr><td>{OCTEQ}. Write the ratio from mol {OCT} to mol {H2O}.</td><td class="slot"><span data-b="s14-a1" data-label="answer 1">18 mol {H2O} / 2 mol {OCT}</span></td></tr>
        <tr><td>What is always the same in a balanced equation? What can change?</td><td class="slot"><span data-b="s14-a2" data-label="answer 2">Atoms and mass stay. Molecules and moles can change.</span></td></tr>
        <tr><td>Name the three steps from grams of A to grams of B.</td><td class="slot"><span data-b="s14-a3" data-label="answer 3">Divide by the molar mass of A. Multiply by the mole ratio. Multiply by the molar mass of B.</span></td></tr>
      </tbody>
    </table>''',
 'Period 2 starts here. The three questions retrieve period 1: a mole ratio from the octane equation, known substance on the bottom (slides 6 and 7); what a balanced equation conserves (slide 8); the three steps (slide 10).',
 [dict(note='Students read the three questions while you take attendance.'),
  dict(timer=90,label='timer 90 s',note='Ninety seconds. Students answer in the notebook.'),
  dict(show='s14-a1',note='18 mol H₂O / 2 mol C₈H₁₈: the known substance, octane, on the bottom. Listen for the ratio upside down.'),
  dict(show='s14-a2',note='Atoms of each element and the total mass stay the same. Molecules and moles can change: octane, 27 mol in and 34 mol out. Listen for "balanced means equal moles".'),
  dict(show='s14-a3',note='Divide by the molar mass of A; multiply by the mole ratio; multiply by the molar mass of B. Go through moles.')]))
# ---------- 15 practice: methane and ethanol (wide)
S.append(slide('s15','t-concept wide','Practice: methane and ethanol','Grams to grams','Reading §6.4.2',f'''    {sim('s15-sim','stoichMap','The map from 10.0 g of methane to grams of oxygen, one step per press with each cancelled unit struck; then the answer of the ethanol question on the same map.')}
{band('s15-row','d1',caps('s15',[(f'Finish it: what mass of {O2} does 10.0 g of methane need?','finish it'),(f'10.0 g ÷ 16.04 g/mol = 0.6234 mol {CH4}.','step 1'),
  (f'× 2 mol {O2} / 1 mol {CH4} = 1.247 mol {O2}.','step 2'),(f'× 32.00 g/mol = 39.9 g {O2}.','step 3')]))}
    <div class="sidecol col acc" id="s15-side">
{card('s15-c1','Twice and twice',f'Twice the moles, and each mole of {O2} has twice the mass.','twice and twice')}
{card('s15-c2','Ethanol',f'Ethanol, {ETH}, is an alcohol mixed into US gasoline.','ethanol')}
{check('s15',f'{ETHEQ}. What mass of {CO2} forms from 46.0 g of ethanol?',['87.9 g','43.9 g','92.0 g'],False,f'A. 0.9985 mol × 2 = 1.997 mol {CO2}; × 44.01 g/mol = 87.9 g.','A',
  ['Right. 0.9985 mol × 2 = 1.997 mol CO₂; × 44.01 g/mol = 87.9 g.','That skips the mole ratio. Each mole makes 2 mol of CO₂.','That compares grams by coefficients: 46.0 × 2. Go through moles.'])}
    </div>''',
 'We do: the reading\'s worked example 5 (Finish it), CH₄ + 2O₂ → CO₂ + 2H₂O: 10.0 g CH₄ × 1 mol / 16.04 g × 2 mol O₂ / 1 mol CH₄ × 32.00 g / 1 mol = 39.9 g O₂. Students name the next factor before each press. '
 'The page\'s wrong numbers for this we-do and what each means: 9.975 skips the mole ratio and uses 16.00 g/mol, one O atom (0.6234 × 16.00); 19.95 skips the mole ratio (0.6234 × 32.00); 20 compares grams by coefficients (10.0 × 2); 640 uses 10.0 as moles (10.0 × 2 × 32.00). '
 'Slide 11\'s check did 5.00 g of methane (19.95 g of O₂): twice the methane needs twice the oxygen. Ethanol: the reading\'s worked example 6. No safety line for a bare equation. The check is u64-s6; it stands alone, the ethanol equation in its question.',
 [dict(show=['s15-sim','s15-row','s15-p0'],stage='s15-sim:p1/given',focus='s15-sim',note='Finish it: what mass of O₂ does 10.0 g of methane need? Before each press, students name the next factor. First: divide by the molar mass of methane, 16.04 g/mol.'),
  dict(hide='s15-p0',show='s15-p1',stage='s15-sim:p1/s1',note='10.0 g ÷ 16.04 g/mol = 0.6234 mol CH₄. Grams of methane cancel. Next factor? The mole ratio, methane on the bottom.'),
  dict(hide='s15-p1',show='s15-p2',stage='s15-sim:p1/s2',note='× 2 mol O₂ / 1 mol CH₄ = 1.247 mol O₂. Next factor? The molar mass of O₂, 32.00 g/mol.'),
  dict(hide='s15-p2',show='s15-p3',stage='s15-sim:p1/s3',note='× 32.00 g/mol = 39.9 g O₂; only g O₂ is left. The page catches 9.975 (one O atom, no ratio), 19.95 (no ratio), 20 (grams by coefficients) and 640 (10.0 as moles).'),
  dict(hide='s15-row',show=['s15-side','s15-c1'],note='Twice the moles, and each mole of O₂ has twice the mass of a mole of methane: about four times the grams. Slide 11 did 5.00 g; twice the methane, twice the oxygen.'),
  dict(show='s15-c2',note='Ethanol, C₂H₅OH, is an alcohol mixed into US gasoline. Slide 18 comes back to it.'),
  dict(hide=['s15-sim','s15-c1','s15-c2'],show='s15-check',cls={'s15-side':'chkfull'},note='Hands up for A, B or C. The check stands alone: its question writes the ethanol equation.'),
  dict(show=['s15-sim','s15-ans'],stage='s15-sim:eth/result',cls={'s15-a':'right','s15-check':'done','s15-side':''},note=ans_note('A','46.0 g ÷ 46.07 g/mol = 0.9985 mol; × 2 = 1.997 mol CO₂; × 44.01 g/mol = 87.9 g.',[('B','43.9 g','that skips the mole ratio; each mole makes 2 mol of CO₂.'),('C','92.0 g','that compares grams by coefficients: 46.0 × 2; go through moles.')]))]))
# ---------- 16 a gallon of octane (wide)
S.append(slide('s16','t-concept wide','A gallon of octane','The gallon','Reading §6.4.3',f'''{cover('s16-cv',card('s16-c0','The gallon','One US gallon is 3.785 L. Octane: 0.703 g/mL at 20 °C.','the gallon','reg',badge('s16-bd','gal'))+bigcard('s16-pr','Will a gallon of octane be more or less than 3.785 kg?','predict'),'the gallon')}
    {sim('s16-sim','stoichMap','The density path: 3.785 L times 1000 mL per L times 0.703 g per mL gives 2661 g of octane; then the map from 2661 g of octane to 8202 g of carbon dioxide; then the octane equation alone; then the map to 3.78 kg of water.')}
{band('s16-row','d1',caps('s16',[('Watch: 3.785 L × 1000 mL/L × 0.703 g/mL = 2661 g. That is 2.66 kg, below 3.785 kg: octane is less dense than water.','watch'),
  (f'Finish it: 2661 g of octane makes 8202 g of {CO2}, or 8.20 kg.','finish it')]))}
    <div class="ptrow rows cb" id="s16-cb" data-label="each gram"><div class="card"><p>8202 g ÷ 2661 g = 3.08. Each gram of octane makes 3.08 g of {CO2}.</p></div></div>
    <div class="sidecol col acc" id="s16-side">
{card('s16-c1','Temperature','Density changes with temperature. So we state the temperature.','temperature')}
{check('s16',f'What mass of water forms when the gallon of octane, 2661 g, burns?',['0.420 kg','3.78 kg','23.9 kg'],False,f'B. 23.30 mol × 18/2 = 209.7 mol {H2O}; × 18.02 g/mol = 3.78 kg.','B',
  ['That skips the mole ratio. Each mole of octane makes 9 mol of water.','Right. 23.30 mol × 18/2 = 209.7 mol H₂O; × 18.02 g/mol = 3.78 kg.','That compares grams by coefficients: 2661 g × 9.'])}
    </div>''',
 'The reading\'s §6.4.3: one US gallon is 3.785 L (NIST Handbook 44: exactly 3.785 411 784 L; notes only); octane\'s density is 0.703 g/mL at 20 °C (PubChem CID 356). 3.785 L × 1000 mL/L × 0.703 g/mL = 2661 g, 2.66 kg (the reading\'s 2660.9 g, kept to four figures). '
 'The reading\'s check line: "That is 2.66 kg, below 3.785 kg: octane is less dense than water." Then the map: 2661 g ÷ 114.23 g/mol = 23.30 mol octane; × 16/2 = 186.4 mol CO₂; × 44.01 g/mol = 8202 g, 8.20 kg. 8202 g ÷ 2661 g = 3.08: the same 3.08 g per gram as slide 10 (the blueprint\'s evidence line). '
 'The page\'s wrong numbers for 8202 g: 128.1 (the ratio upside down), 1025 (no mole ratio), 21288 (grams by coefficients, 2661 × 8), 936880 (2661 used as moles). ' + SAFEN['gal'] + ' The badge on every gallon frame; the check\'s octane equation is bare. The check is u64-s8.',
 [dict(show=['s16-cv','s16-c0'],note='One US gallon is 3.785 L; octane\'s density is 0.703 g/mL at 20 °C. The badge: calculations only; gasoline and octane are flammable. ' + SAFEN['gal'] + ' NIST\'s exact gallon, 3.785 411 784 L, is for the notes only.'),
  dict(show='s16-pr',note='Prediction: will a gallon of octane be more or less than 3.785 kg? Hands up for more, then less. A liter of water is about 1 kg.'),
  dict(hide='s16-cv',show=['s16-sim','s16-row','s16-p0'],stage='s16-sim:gal/vol',focus='s16-sim',note='Watch: 3.785 L × 1000 mL/L × 0.703 g/mL = 2661 g. Liters and milliliters cancel; only grams are left. That is 2.66 kg, below 3.785 kg: octane is less dense than water. The prediction\'s answer: less.'),
  dict(hide='s16-row',show=['s16-side','s16-c1'],note='Density changes with temperature, so we state the temperature: 0.703 g/mL at 20 °C.'),
  dict(hide=['s16-side','s16-c1','s16-p0'],show=['s16-row','s16-p1'],stage='s16-sim:gal/co2',note='Finish it: 2661 g ÷ 114.23 g/mol = 23.30 mol octane; × 16/2 = 186.4 mol CO₂; × 44.01 g/mol = 8202 g, or 8.20 kg. The page catches 128.1 (upside down), 1025 (no ratio), 21288 (grams by coefficients) and 936880 (grams as moles).'),
  dict(hide='s16-row',show='s16-cb',note='8202 g ÷ 2661 g = 3.08: each gram of octane makes 3.08 g of CO₂, the same as 1.00 g on slide 10. EPA\'s 8,887 g is about three times the fuel too.'),
  dict(hide='s16-cb',show=['s16-side','s16-check'],stage='s16-sim:eq',note='Hands up for A, B or C. The octane equation alone; no badge on a bare equation.'),
  dict(show='s16-ans',stage='s16-sim:gal/h2o',cls={'s16-b':'right','s16-check':'done','s16-sim':'nb'},note=ans_note('B','23.30 mol × 18/2 = 209.7 mol H₂O; × 18.02 g/mol = 3778 g = 3.78 kg. The badge was shown with the gallon earlier on the slide.',[('A','0.420 kg','that skips the mole ratio; each mole of octane makes 9 mol of water.'),('C','23.9 kg','that compares grams by coefficients: 2661 g × 9.')]))]))
# ---------- 17 where the mass comes from (wide)
S.append(slide('s17','t-concept wide','Where the mass comes from','The gallon','Reading §6.4.3',f'''    {sim('s17-sim','gallon','A mass scale in kilograms: the octane bar of one gallon, 2.66 kg; then the oxygen bar, 9.32 kg, beside it, the reactants totalling 11.98 kg; then the products, 8.20 kg of carbon dioxide and 3.78 kg of water, also 11.98 kg.')}
    {sim('s17-map','stoichMap','The map from 2661 g of octane to 9318 g of oxygen.',' over')}
{band('s17-row','d1',caps('s17',[('A gallon of octane, a model for gasoline, has a mass of 2.66 kg.','the fuel'),('The fuel is 2.66 kg. What else goes into the reaction?','predict'),
  (f'23.30 mol × 25/2 = 291.2 mol {O2}: 9318 g, or 9.32 kg.','the map'),('Reactants: 2.66 kg + 9.32 kg = 11.98 kg.','reactants'),(f'Products: 8.20 kg of {CO2} + 3.78 kg of water = 11.98 kg.','products')]))}
    <div class="sidecol col acc" id="s17-side">
{rulecard('s17-rule',[f'The {CO2} is mostly oxygen by mass. That oxygen comes from the air.'])}
{check('s17','Where does the extra mass come from?',['Burning creates new mass.','Gases have more mass.','Oxygen from the air joins the carbon and hydrogen of the fuel.'],True,'C. The gallon uses 9.32 kg of oxygen.','C',
  ['Mass is conserved in every reaction.','The state adds no mass. Count the 9.32 kg of oxygen.','Right. The gallon uses 9.32 kg of oxygen. Both sides total 11.98 kg.'])}
    </div>''',
 'The reading\'s §6.4.3 "Where the mass comes from": the gallon needs 23.30 mol × 25/2 = 291.2 mol O₂, 9318 g (9.32 kg); reactants 2.66 + 9.32 = 11.98 kg; products 8.20 kg CO₂ + 3.78 kg water = 11.98 kg (the water from slide 16\'s check). Mass is conserved; the CO₂ is mostly oxygen by mass, and that oxygen comes from the air. EPA says the same (the reading). '
 'The last scale of slide 2: the added grapes are the oxygen. The page\'s wrong numbers for 9318 g: 59.63 (the ratio upside down), 745.4 (no mole ratio), 33263 (grams by coefficients, 2661 × 12.5). ' + SAFEN['gal'] + ' '
 'The check is u64-r10; its stem is cut to its question (the word budget), as the picture shows the fuel, 2.66 kg, and the CO₂, 8.20 kg; the answer frame shows the full totals.',
 [dict(show=['s17-sim','s17-row','s17-p0'],stage='s17-sim:fuel',focus='s17-sim',note='Back to the gallon: 2.66 kg of octane, a model for gasoline. The badge: calculations only. ' + SAFEN['gal']),
  dict(hide='s17-p0',show='s17-p1',note='Prediction: the fuel is 2.66 kg. What else goes into the reaction? Students write one word. Listen for "burning makes mass".'),
  dict(hide=['s17-sim','s17-p1'],show=['s17-map','s17-p2'],stage='s17-map:gal/o2',note='Oxygen: 23.30 mol of octane × 25/2 = 291.2 mol O₂; × 32.00 g/mol = 9318 g, or 9.32 kg. The page catches 59.63 (upside down), 745.4 (no ratio) and 33263 (grams by coefficients).'),
  dict(hide=['s17-map','s17-p2'],show=['s17-sim','s17-p3'],stage='s17-sim:o2',note='Reactants: 2.66 kg of octane + 9.32 kg of oxygen = 11.98 kg. The prediction\'s answer: oxygen from the air.'),
  dict(hide='s17-p3',show='s17-p4',stage='s17-sim:prod',note='Products: 8.20 kg of CO₂ + 3.78 kg of water = 11.98 kg. Both sides total 11.98 kg: mass is conserved. Recall the last scale of slide 2: the grapes added mass.'),
  dict(hide='s17-row',show=['s17-side','s17-rule'],note='Students copy the rule card: the CO₂ is mostly oxygen by mass; that oxygen comes from the air. EPA says the same.'),
  dict(hide='s17-rule',show='s17-check',stage='s17-sim:s17/ask',cls={'s17-sim':'nb'},note='Hands up for A, B or C. Read the question aloud in full (the item bank\'s u64-r10): a gallon of octane, 2.66 kg, makes 8.20 kg of CO₂; where does the extra mass come from? The picture shows the fuel and the CO₂ only. The badge was shown earlier on the slide.'),
  dict(show='s17-ans',stage='s17-sim:prod',cls={'s17-c':'right','s17-check':'done'},note=ans_note('C','oxygen from the air joins the carbon and hydrogen of the fuel. The gallon uses 9.32 kg of oxygen; both sides total 11.98 kg.',[('A','burning creates new mass','mass is conserved in every reaction.'),('B','gases have more mass','the state adds no mass; count the 9.32 kg of oxygen.')]))]))
# ---------- 18 the model and EPA (wide)
S.append(slide('s18','t-concept wide','The model and EPA','The gallon','Reading §6.4.3',f'''    {sim('s18-sim','gallon','A mass scale in kilograms: the octane model\'s 8.20 kg of carbon dioxide beside EPA\'s 8.887 kg for gasoline; then the gap between them marked about 8%.')}
{band('s18-row','d1',caps('s18',[(f'Octane model: 8.20 kg of {CO2}. EPA, for gasoline: 8.887 kg.','the model and EPA'),('Is the octane calculation wrong?','predict'),('The model is about 8% lower.','compare')]))}
    <div class="sidecol col acc" id="s18-side">
{rulecard('s18-rule',['Real gasoline is a mixture, not pure octane. Its density and carbon content differ.'])}
{card('s18-c1','A model fuel','US gasoline may also hold up to 10% ethanol. Octane is only a model fuel.','a model fuel')}
{check('s18','What best explains the difference?',['Gasoline is a mixture, so its density and carbon content differ.','The calculation loses some carbon dioxide.','EPA counts the water as carbon dioxide.'],True,'A. Octane is a model fuel.','A',
  ['Right. Octane is a model fuel. EPA\'s figure is for real gasoline.','The calculation conserves mass. The difference is in the fuel.','EPA\'s figure is carbon dioxide only.'])}
    </div>''',
 'The reading\'s §6.4.3 "The model and EPA": the octane model gives 8.20 kg of CO₂ per gallon; EPA gives 8,887 g for gasoline. The gap: (8.887 − 8.20) ÷ 8.887 = 7.7%, the blueprint\'s figure (call 8); the slide says "about 8%". '
 'Real gasoline is a mixture, not pure octane: its density and carbon content differ, and US gasoline may hold up to 10% ethanol. The gap is a model\'s limit, not an error. ' + SAFEN['gal'] + ' The check is u64-s7.',
 [dict(show=['s18-sim','s18-row','s18-p0'],stage='s18-sim:s18/ask',focus='s18-sim',note='The octane model: 8.20 kg of CO₂ per gallon. EPA, for gasoline: 8.887 kg. The badge: calculations only. ' + SAFEN['gal']),
  dict(hide='s18-p0',show='s18-p1',note='Prediction: is the octane calculation wrong? Hands up for yes, then no. Listen for "EPA rounded" and "we made a mistake".'),
  dict(hide='s18-p1',show='s18-p2',stage='s18-sim:vsepa',note='The model is about 8% lower: (8.887 − 8.20) ÷ 8.887 = 7.7%, the blueprint\'s figure. Slide 4\'s Q3: close, but not the same.'),
  dict(hide='s18-row',show=['s18-side','s18-rule'],note='Students copy the rule card: real gasoline is a mixture, not pure octane; its density and carbon content differ.'),
  dict(show='s18-c1',note='US gasoline may also hold up to 10% ethanol (slide 15). Octane is only a model fuel. The gap is the model\'s limit, not an error. The prediction\'s answer: no.'),
  dict(hide=['s18-rule','s18-c1'],show='s18-check',stage='s18-sim:s18/ask',cls={'s18-sim':'nb'},note='Hands up for A, B or C. Read the question aloud in full (the item bank\'s u64-s7): pure octane gives 8.20 kg of CO₂ per gallon; EPA gives 8.887 kg for gasoline; which is the best explanation? The picture shows the two figures, no gap marked. The badge was shown earlier on the slide.'),
  dict(show='s18-ans',stage='s18-sim:vsepa',cls={'s18-a':'right','s18-check':'done'},note=ans_note('A','gasoline is a mixture, so its density and carbon content differ. Octane is a model fuel; EPA\'s figure is for real gasoline. The gap, 7.7%, is the model\'s limit.',[('B','some carbon dioxide is lost','the calculation conserves mass; the difference is in the fuel.'),('C','EPA counts the water','EPA\'s figure is carbon dioxide only.')]))]))
# ---------- 19 grams to grams: I do, we do, you do (t-example: the picture left, an accumulating column right; 6.3's slide 19)
# step 5 (review 01 F6): the plan's "Check that only the wanted unit is left." makes 39 prose words on frame 0, over the budget of 35
# (readability); its nearest form in four words keeps "only", "wanted unit" and "left" (the reading's "Only g CO2 is left")
STEPS5 = ['Write the balanced equation.','Divide by the molar mass of what you know.','Multiply by the mole ratio, known on the bottom.','Multiply by the molar mass of what you want.','Only wanted unit left?']
S.append(slide('s19','t-example w58','Grams to grams: I do, we do, you do','Practice','Reading §6.4.2 and §6.4.3',f'''    <div class="leftcol"><div class="stack">
      {sim('s19-sim','stoichMap','The map from 14.0 g of nitrogen to grams of ammonia, then its answer; then the map from 1.00 g of octane to grams of water, then its answer.')}
    </div></div>
    <div class="col acc">
      <div class="card stepscard" id="s19-steps" data-label="steps"><p class="tag">Steps</p><ol class="steps">
''' + '\n'.join(f'        <li><span class="k">{k+1}.</span><span>{b}</span></li>' for k, b in enumerate(STEPS5)) + f'''</ol></div>
      <div class="card ido" id="s19-i" data-label="I do"><p class="tag">I do: making ammonia</p><ol class="isteps">
        <li id="s19-i1" data-label="I do: question">{NH3EQ}. What mass of {NH3} from 14.0 g of {N2}?</li>
        <li id="s19-i2" data-label="I do: answer">14.0 g ÷ 28.01 g/mol = 0.4998 mol {N2}.</li>
        <li id="s19-i3">× 2/1, then × 17.03 g/mol = 17.0 g {NH3}.</li></ol></div>
      <div class="card ido" id="s19-w" data-label="we do"><p class="tag">We do: water from octane</p><ol class="isteps">
        <li id="s19-w1" data-label="we do: question">{OCTEQ}. What mass of water forms from 1.00 g of octane?</li>
        <li id="s19-w2" data-label="we do: answer">0.008754 mol × 18/2 = 0.07879 mol; × 18.02 g/mol = 1.42 g {H2O}.</li></ol></div>
      <div class="qrow" id="s19-yq" data-label="you do"><div class="card" data-zoom="none"><p>One-line setups. Cross out the units that cancel.</p></div><div class="timer"></div></div>
      <table class="tbl compact yd ydstack" id="s19-yd" data-label="you do table"><tbody>
        <tr><td><span class="yq">1. Where does a mole ratio come from?</span><span class="slot ya" data-b="s19-a1" data-label="answer 1">The coefficients of the balanced equation. Subscripts count atoms in one formula.</span></td></tr>
        <tr><td><span class="yq">2. {CH4EQ}. How many mol of {H2O} from 5.00 mol {CH4}?</span><span class="slot ya" data-b="s19-a2" data-label="answer 2">5.00 mol × 2 mol {H2O} / 1 mol {CH4} = 10.0 mol {H2O}.</span></td></tr>
        <tr><td><span class="yq">3. {ETHEQ}. A student gets 21.97 g {CO2} from 46.0 g ethanol. Find the error.</span><span class="slot ya" data-b="s19-a3" data-label="answer 3">The ratio is upside down. 2 mol {CO2} / 1 mol {ETH} gives 87.89 g.</span></td></tr>
      </tbody></table>
    </div>''',
 'The steps card is the reading\'s §6.4.2 steps with the equation first and the check last (the blueprint\'s section 12). I do: the reading\'s worked example 7, N₂ + 3H₂ → 2NH₃: 14.0 g N₂ × 1 mol / 28.01 g × 2 mol NH₃ / 1 mol N₂ × 17.03 g / 1 mol = 17.0 g NH₃ (0.4998 mol N₂, 0.9996 mol NH₃). '
 'We do (u64-r12): 1.00 g of octane × 1 mol / 114.23 g × 18 mol H₂O / 2 mol C₈H₁₈ × 18.02 g / 1 mol = 1.42 g H₂O; the item bank\'s wrong options 0.158 g (no mole ratio) and 9.00 g (grams by coefficients). '
 'You do (call 6), the item bank\'s rows: row 1 (u64-r1; wrong options "subscripts" and "molar masses"), row 2 (u64-r3; wrong options 5.00 and 2.50), row 3 (u64-r8; wrong options "forgot the molar mass of CO₂" and "nothing: ethanol is a light fuel"). '
 'The page\'s wrong numbers for the ethanol question: 21.97 (the ratio upside down: row 3), 43.94 (no mole ratio), 92 (grams by coefficients), 4049 (46.0 used as moles). While circulating, read the setups, not the numbers: "A correct number does not prove a correct setup." (the blueprint\'s section 12). No safety line: no gallon on this slide.',
 [dict(show='s19-steps',stage='s19-sim:w1/given',focus='s19-steps',note='The steps of every task today: write the balanced equation; divide by the molar mass of what you know; multiply by the mole ratio, known on the bottom; multiply by the molar mass of what you want; check that only the wanted unit is left.'),
  dict(show=['s19-i','s19-i1'],stage='s19-sim:w1/given',focus='s19-sim',note='I do: making ammonia, N₂ + 3H₂ → 2NH₃. What mass of NH₃ from 14.0 g of N₂? Think aloud: step 2, divide by 28.01 g/mol.'),
  dict(show=['s19-i2','s19-i3'],stage='s19-sim:w1/result',note='14.0 g ÷ 28.01 g/mol = 0.4998 mol N₂; × 2/1 = 0.9996 mol NH₃; × 17.03 g/mol = 17.0 g NH₃. Step 5: only g NH₃ is left.'),
  dict(hide=['s19-steps','s19-i'],show=['s19-w','s19-w1'],stage='s19-sim:w2/given',note='We do: what mass of water forms from 1.00 g of octane? Students say each factor before the press: ÷ 114.23 g/mol, then × 18/2, then × 18.02 g/mol.'),
  dict(show='s19-w2',stage='s19-sim:w2/result',note='0.008754 mol × 18/2 = 0.07879 mol H₂O; × 18.02 g/mol = 1.42 g H₂O. The item bank catches 0.158 g (no ratio) and 9.00 g (grams by coefficients).'),
  dict(hide='s19-w',show=['s19-yq','s19-yd'],note='You do: three tasks in the notebook, one-line setups with the cancelled units crossed out. Read the three rows aloud.'),
  dict(timer=240,label='timer 4 min',note='Four minutes of silent work. Circulate and read the setups, not the numbers: a correct number does not prove a correct setup.'),
  dict(hide='s19-yq',show='s19-a1',note='The timer is done; the you-do line leaves so the three answers fit. The coefficients of the balanced equation; subscripts count atoms in one formula. Listen for "the subscripts" and "the molar masses".'),
  dict(show='s19-a2',note='5.00 mol × 2 mol H₂O / 1 mol CH₄ = 10.0 mol H₂O. Listen for 5.00 (one to one) and 2.50 (upside down).'),
  dict(show='s19-a3',note='21.97 g is the ratio upside down: × 1/2 in place of × 2/1. 0.9985 mol × 2 mol CO₂ / 1 mol C₂H₅OH × 44.01 g/mol = 87.89 g. Slide 15\'s check gave 87.9 g.')]))
# ---------- 20 checkpoint routine
steps = [('Think · 30 s','alone, no talking'),('Talk · 60 s','tell your partner, then listen'),('Write · 90 s','use the sentence frames'),('Self-check','tick each criterion; one-line setup, units crossed out?'),('Compare','read the sample and fix one line')]
sr = '\n'.join(f'        <li id="s20-s{k+1}"><b class="lbl">{a}</b><span>{b}</span></li>' for k,(a,b) in enumerate(steps))
S.append(slide('s20','t-routine','Checkpoint routine','Checkpoint','Objectives 6.4.1 to 6.4.3',f'''    <div class="card prompt"><p>Each checkpoint uses the same five steps.</p></div>
    {rail('s20')}
    <ol class="steprows">
{sr}
    </ol>''',
 'Routine for slides 21 to 23: think 30 s, talk 60 s, write 90 s, self-check, compare, as 6.3. The self-check adds the blueprint\'s section 12 line: "Is your setup in one line, with the units crossed out?"',
 [dict(note='Explain that the routine repeats for each question.')]+
 [dict(cls=dict([(f's20-r{j+1}','done') for j in range(k)]+[(f's20-s{j+1}','') for j in range(k)]+[(f's20-r{k+1}','now'),(f's20-s{k+1}','now')]),label=['think','talk','write','self-check','compare'][k],note=n) for k,n in enumerate(['Think: silent, no pencils.','Talk: partner A first, then partner B.','Write: the sentence frames and word bank stay on screen.','Self-check: tick each criterion you met. Is your setup in one line, with the units crossed out?','Compare: read the sample answer and fix one line.'])]))
# ---------- 21 to 23 checkpoints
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
          dict(show=f'{p}-check',cls={f'{p}-r3':'done',f'{p}-r4':'now'},note='Students tick each criterion they met and fix one line. Is the setup in one line, with the units crossed out?'),
          dict(show=f'{p}-sample',cls={f'{p}-r4':'done',f'{p}-r5':'now'},note=notes[1])]
    return slide(sid,'t-routine',title,'Checkpoint',ref,body,'Routine: think 30 s, talk 60 s, write 90 s, self-check, compare. The question stays on screen on every frame.',fr)
S.append(checkpoint('s21','Checkpoint 1','Objective 6.4.1',
  f'A student writes 4.00 mol octane × 2/16 = 0.500 mol {CO2}. Explain the error.',
  'Read the question. Which substance is known?',
  [f'The known substance, {GAP}, goes on the {GAP}.',f'The right ratio is {GAP}.',f'So 4.00 mol of octane makes {GAP} mol of {CO2}.'],
  ['octane','bottom','top',RATIO,'32.0'],
  ['known on the bottom?','the right ratio?','32.0 mol?'],
  f'The known substance, octane, goes on the bottom. The right ratio is {RATIO}. So 4.00 mol of octane makes 32.0 mol of {CO2}.',
  ['Read the prompt aloud. Ask: which substance does the student know, and where does it go in the ratio?','Compare with the sample. Reading §6.4.1: put the substance you know on the bottom, so its unit cancels; 4.00 mol × 16 mol CO₂ / 2 mol C₈H₁₈ = 32.0 mol CO₂ (slide 6\'s Watch). 2/16 gives 0.500, far too small.'],
  '"the bigger number goes on the bottom".'))
S.append(checkpoint('s22','Checkpoint 2','Objective 6.4.2',
  f'A student says 1.00 g of octane makes 8.00 g of {CO2}. The reason given: 16 ÷ 2 = 8. Explain the error.',
  'Read the question. What do coefficients compare?',
  [f'Coefficients compare {GAP}, not grams.',f'Each substance has its own {GAP}.',f'Going through moles gives {GAP} g of {CO2}.'],
  ['moles','particles','molar mass','3.08'],
  ['coefficients compare moles?','molar masses differ?','3.08 g?'],
  f'Coefficients compare moles, not grams. Each substance has its own molar mass. Going through moles gives 3.08 g of {CO2}.',
  ['Read the prompt aloud. Ask: what do the coefficients 16 and 2 count?','Compare with the sample. Reading §6.4.2: coefficients count particles, and each substance has its own molar mass; 1.00 g ÷ 114.23 g/mol × 16/2 × 44.01 g/mol = 3.08 g CO₂ (slides 10 to 12).'],
  '"grams follow the coefficients".'))
S.append(checkpoint('s23','Checkpoint 3','Objective 6.4.3',
  'Does EPA\'s 8.887 kg prove the octane answer wrong?',
  'Read the question. What does the octane model give?',
  [f'The octane model gives {GAP} kg of {CO2}.',f'Real gasoline is a {GAP}, not pure octane.',f'So the gap of about {GAP} is the model\'s limit, not an error.'],
  ['8.20','mixture','8%','density','carbon content','ethanol'],
  ['the model\'s value?','gasoline a mixture?','a limit, not an error?'],
  f'The octane model gives 8.20 kg of {CO2}. Real gasoline is a mixture, not pure octane. So the gap of about 8% is the model\'s limit, not an error.',
  ['Read the prompt aloud. Ask: what does the octane model give, and what is EPA\'s figure for?','Compare with the sample. Reading §6.4.3: the model gives 8.20 kg; EPA\'s 8.887 kg is for gasoline, a mixture with a different density and carbon content, up to 10% ethanol; the gap is 7.7% (slide 18).'],
  '"EPA rounded".'))
# ---------- 24 predictions and exit ticket
def pa(p, n, q, letter, right, reason, lab, extra=''):
    return f'''      <div class="card check done" id="{p}" data-label="{lab}" data-mode="none"><p class="tag">Question {n}</p><p class="q">{q}</p><ol class="opts" data-lay="row"><li class="opt right"><b>{letter}</b><span>{right}</span></li></ol>{extra}<p class="reason">{reason}</p></div>'''
SELF = ['2.66 kg makes 8.20 kg',RATIO,'9.32 kg of oxygen from the air','gasoline is a mixture']
S.append(slide('s24','t-routine t-exit','Predictions and exit ticket','Exit ticket','Objectives 6.4.1 to 6.4.3',f'''    <div class="stack">
      <div class="phaseA" id="s24-A" data-label="answers">
        <div class="stack">
{pa('s24-p1',1,Q1,'A',QO1[0],'A mole is a fixed number of particles.','answer 1')}
{pa('s24-p2',2,Q2,'C',QO2[2],'Octane: 27 mol in, 34 mol out. Atoms and mass stay the same.','answer 2')}
{pa('s24-p3',3,Q3,'B',QO3[1],'Octane gives 8.20 kg. Gasoline is a mixture.','answer 3')}
        </div>
        <p class="handsup">Hands up if you predicted this.</p>
      </div>
      <div class="phaseB" id="s24-B" data-label="exit ticket">
        <div class="card prompt reg dq"><p>{DQ}</p></div>
        <ol class="rail"><li id="s24-r1">Claim</li><li id="s24-r2">Evidence</li><li id="s24-r3">Reasoning</li><li id="s24-r4">Self-check</li><li id="s24-r5">Sample</li></ol>
        <div class="rt-main">
          <div class="acc">
            <div class="card phase" id="s24-fr" data-label="claim"><p class="tag">Write</p><ol class="frames">
              <li id="s24-f1">A gallon of octane, {GAP} kg, makes {GAP} kg of {CO2}.</li>
              <li id="s24-f2" data-label="evidence">The balanced equation gives the mole ratio {GAP}. The extra mass comes from {GAP}.</li>
              <li id="s24-f3" data-label="reasoning">EPA's figure is larger because {GAP}.</li>
            </ol>
            <p class="bank" id="s24-bank"><b>Word bank:</b> <span>mole ratio</span> <span>coefficient</span> <span>molar mass</span> <span>stoichiometry</span></p><p class="bank" id="s24-bank2"><span>conservation of mass</span> <span>oxygen</span> <span>mixture</span> <span>model</span></p></div>
            <div class="card" id="s24-check" data-label="self-check"><p class="tag">Self-check: did you write</p><p class="chips">{''.join(f'<span class="chip"><span class="line">{c}</span></span>' for c in SELF)}</p></div>
            <div class="card reg" id="s24-sample" data-label="sample: claim and ratio"><p class="tag">Sample: claim and ratio</p><p>A gallon of octane, 2.66 kg, makes 8.20 kg of {CO2}. The balanced equation gives the mole ratio {RATIO}.</p></div>
            <div class="card reg" id="s24-sample2" data-label="sample: the extra mass and EPA"><p class="tag">Sample: the extra mass and EPA</p><p>The extra mass comes from 9.32 kg of oxygen in the air. EPA's figure is larger because gasoline is a mixture, not pure octane.</p></div>
          </div>
          <div class="timer"></div>
        </div>
      </div>
    </div>''',
 'Predictions from slide 4 come back first; students check their letters. The octane equation is not repeated here (the word budget): say it aloud with Q1 and Q2. Then the CER exit ticket on the driving question, which stays on screen while the sample shows. The reading\'s starters and word bank. Collect the exit tickets.',
 [dict(show=['s24-A','s24-p1'],note='Answer 1: A, yes, moles as well as molecules. A mole is a fixed number of particles, so the coefficients count moles too (slide 6). Hands up if you predicted it. Compare with the counts from slide 4.'),
  dict(hide='s24-p1',show='s24-p2',note='Answer 2: C, the number of moles can change. Octane: 27 mol in, 34 mol out; atoms and mass stay the same (slide 8).'),
  dict(hide='s24-p2',show='s24-p3',note='Answer 3: B, close, but not the same. Octane gives 8.20 kg; gasoline is a mixture, so EPA\'s 8.887 kg is about 8% more (slide 18).'),
  dict(hide='s24-A',show=['s24-B','s24-fr','s24-f1'],cls={'s24-r1':'now'},note='Exit ticket. Claim first: the gallon\'s mass and the CO₂ it makes.'),
  dict(show='s24-f2',cls={'s24-r1':'done','s24-r2':'now'},note='Evidence: the mole ratio from the balanced equation, and where the extra mass comes from.'),
  dict(show='s24-f3',cls={'s24-r2':'done','s24-r3':'now'},timer=180,label='write 3 min',note='Reasoning: why EPA\'s figure is larger. Three minutes of writing.'),
  dict(show='s24-check',cls={'s24-r3':'done','s24-r4':'now'},note='Self-check with the four chips: 2.66 kg makes 8.20 kg; 16 mol CO₂ / 2 mol C₈H₁₈; 9.32 kg of oxygen from the air; gasoline is a mixture.'),
  dict(show='s24-sample',cls={'s24-r4':'done','s24-r5':'now'},note='Compare the claim and the ratio with the sample.'),
  dict(hide=['s24-fr','s24-check'],show='s24-sample2',note='Compare the extra mass and EPA with the sample; the whole sample is on screen. Collect the tickets.')]))
# ---------- 25 rate your learning
T = [(a, b, c) for (a, b), c in zip(ICAN, ['slides 6 to 9','slides 10 to 12 and 15','slides 16 to 18'])]
rt = '\n'.join(f'        <li id="s25-t{k+1}"><span><b class="mono lbl">{a}</b> {b}</span><span class="rev small">Review: {c}</span></li>' for k,(a,b,c) in enumerate(T))
S.append(slide('s25','t-routine','Rate your learning','Reflect','All objectives',f'''    <div class="scale lbl"><span>1 finger: not yet</span><span>2 fingers: almost</span><span>3 fingers: I can teach it</span></div>
    <p class="tag">I can</p>
    <ol class="rate">
{rt}
    </ol>''',
 'Fingers 1 to 3 for each target. Students below 3 revisit the review slides named on the right, then the missions.',
 [dict(note='Explain the scale: 1 not yet, 2 almost, 3 I can teach it.')]+
 [dict(cls=dict([(f's25-t{j+1}','') for j in range(k)]+[(f's25-t{k+1}','now')]),label=f'target {k+1}',note=f'Fingers for target 6.4.{k+1}. Note who shows 1 and point to the review slides.') for k in range(3)]))
# ---------- 26 next
S.append(slide('s26','t-summary tnext','Next','Next','Missions 6.4',f'''    <div class="mrow m3">
      <div class="mission card">{use('ic-m2m','Icon: two mole boxes joined by an arrow','',vb='0 0 160 120')}<b>Mole to mole</b><span>4 cases</span></div>
      <div class="mission card">{use('ic-g2g','Icon: four boxes in a row, grams, moles, moles, grams','',vb='0 0 160 120')}<b>Grams to grams</b><span>4 cases</span></div>
      <div class="mission card">{use('ic-gal','Icon: a fuel can marked kg','',vb='0 0 160 120')}<b>The gallon</b><span>4 cases</span></div>
    </div>
    <div class="card"><p class="big">Next: Lesson 6.5 asks what happens when one reactant runs out first.</p></div>''',
 'Missions for Lesson 6.4 (the reading\'s): Mole to mole (4 cases), Grams to grams (4 cases), The gallon (4 cases). The reading\'s Next: Lesson 6.5 asks what happens when one reactant runs out first (limiting reactants).',
 [dict(note='Point to the three missions. Next lesson: what happens when one reactant runs out first.')]))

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
