# Generates slides.html: the 26 slides of Lesson 6.3, Acid-base, precipitation and redox reactions (workshop/plan/6-3.md revision 2,
# section 5). Run by build.py 6 3. Helpers copied and adapted from parts/lessons/6-2/gen_slides.py (6.2's pattern; lessons never import
# each other).
import json, os, re, html as H
OUT = os.path.join(os.path.dirname(__file__), 'slides.html')
def js(v): return json.dumps(v, ensure_ascii=False)
# minutes per frame (RULES 9: about 0.25 per reveal, a check and a rule card about a minute each, timers at least their minutes); each
# slide sums to the plan's minutes; budget.json holds the sums (period 1 45.0, period 2 46.0)
TIMES = {
 's01':[0.5], 's02':[0.25,0.25,0.5,0.25,0.5,0.25,0.5], 's03':[0.25,0.25,0.25,0.25,0.25,0.25,0.5,0.5,1], 's04':[0.75,0.5,0.75],
 's05':[0.5,0.75,0.75,0.5],
 's06':[0.25,1,0.25,0.25,0.25,0.25,0.5,1,0.5], 's07':[0.25,0.5,0.25,0.25,0.25,1,0.25,1,0.5,0.25], 's08':[1,0.5,1,0.5,0.5,0.5],
 's09':[0.25,0.5,0.25,0.25,0.5,1,0.25,1,0.25], 's10':[0.25,0.5,1,0.25,0.25,0.5,0.25,0.25,0.5,1,0.25], 's11':[1,0.5,0.5,0.25,0.5,0.25,1,0.5],
 's12':[0.25,0.25,0.25,0.5,1,0.25,1,0.5], 's13':[0.5,0.5,0.5,0.25,1.75],
 's14':[0.2,1.5,0.1,0.1,0.1], 's15':[1,0.25,0.5,0.25,0.25,0.25,0.5,0.5,1,0.5], 's16':[0.5,0.5,0.25,0.5,0.5,0.75,1,0.5],
 's17':[0.25,0.5,0.25,0.25,0.25,0.5,0.5,0.5,0.5,1,0.5], 's18':[1,0.25,0.5,0.25,0.25,0.25,0.25,0.25,0.25,0.5,0.25,1,0.25],
 's19':[0.3,0.2,0.3,0.15,0.2,0.3,0.25,4,0.1,0.1,0.1],
 's20':[0.5,0.1,0.1,0.1,0.1,0.1], 's21':[0.2,0.5,1,1.5,0.025,0.025], 's22':[0.2,0.5,1,1.5,0.025,0.025], 's23':[0.2,0.5,1,1.5,0.025,0.025],
 's24':[0.5,0.25,0.25,0.5,0.25,3,0.25,0.25,0.25], 's25':[0.3,0.4,0.4,0.4], 's26':[0.5]}
# every footer fits one line at 1600 x 900: on these last frames the runtime's cue "slide N: <whole title>" would leave the section label
# and the reference less than their width, so the cue names the next slide by its number and its title's first words
LASTCUE = {'s12': 'slide 13: One picture'}
def frames(sid, fr):
    assert len(TIMES[sid]) == len(fr), (sid, len(TIMES[sid]), len(fr))
    for f, t in zip(fr, TIMES[sid]): f['t'] = t
    if sid in LASTCUE: fr[-1]['cue'] = LASTCUE[sid]
    # the runtime's cue names the next frame by its first shown block's data-label: containers (hosts, bands, covers, the side column)
    # go after the block the frame is about
    for f in fr:
        if isinstance(f.get('show'), list):
            f['show'] = sorted(f['show'], key=lambda i: bool(re.search(r'-(sim|ox|eq|row[a-z]?|side|cv2?|cq|cb|cr)$', i)))
    rows = ['{' + ','.join(f"{k}:{js(f[k])}" for k in ['show','hide','stage','cls','timer','focus','label','cue','t','note'] if k in f) + '}' for f in fr]
    return f"<script>Deck.frames('{sid}',[\n    " + ',\n    '.join(rows) + "\n  ]);</script>"
# a quantity never breaks across lines on screen: a number and its unit joined with a non-breaking space (6.1)
def nb_text(t):
    t = re.sub(r'(\d\.?) (°C|min|s|pm)(?![\w/])', r'\1&nbsp;\2', t)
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
    # a formula with its subscripts: Na2CO3 -> Na<sub>2</sub>CO<sub>3</sub>; a leading coefficient stays as it is
    return re.sub(r'([A-Za-z\)])(\d+)', r'\1<sub>\2</sub>', s)
def EQ(s): return ' → '.join(' + '.join(F(t.strip()) for t in side.split(' + ')) for side in s.split('->'))
def ion(s, q): return f'{F(s)}<sup>{q}</sup>'
H2, O2, H2O, H2O2, CO2, CL2, BR2, CH4 = F('H2'), F('O2'), F('H2O'), F('H2O2'), F('CO2'), F('Cl2'), F('Br2'), F('CH4')
AGP, CLM, NAP, NO3M, HCO3M, KP, BRM, CU2, HP, OHM = ion('Ag','+'), ion('Cl','−'), ion('Na','+'), ion('NO3','−'), ion('HCO3','−'), ion('K','+'), ion('Br','−'), ion('Cu','2+'), ion('H','+'), ion('OH','−')
CA2, CO32, SO42, MG2, O2M, NH4P = ion('Ca','2+'), ion('CO3','2−'), ion('SO4','2−'), ion('Mg','2+'), ion('O','2−'), ion('NH4','+')
# the model captions of plan section 4 rule 7 (the reading's, cut as 6.2 cut them) and CAP (B6); the model captions are the picture's
# labels: they carry .lbl
MODEL = 'A model: real reactions involve vastly more particles. The motion is schematic.'
IONC = 'Ions are drawn the size of their atoms. The water around them is not shown.'
SOLC = 'Ions are drawn the size of their atoms. One formula unit stands for a whole crystal.'
CAP = 'Atom colors show the element, not the charge.'
def mcap(t, i=None): return f'<p class="simcap lbl"{(" id=" + js(i) + " data-label=" + js("model caption")) if i else ""}>{t}</p>'
def capline(i): return f'<p class="simcap" id="{i}" data-label="caption">{CAP}</p>'
# the status badges (plan section 7, wording exact): --muted with a dashed outline and an icon, outside the canvas
IC = {'eye': '<svg viewBox="0 0 34 34" aria-hidden="true"><path d="M3 17c4-7 9-10 14-10s10 3 14 10c-4 7-9 10-14 10S7 24 3 17Z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><circle cx="17" cy="17" r="5" fill="currentColor"/></svg>',
      'flame': '<svg viewBox="0 0 34 34" aria-hidden="true"><path d="M17 3c2 6 9 9 9 17a9 9 0 0 1-18 0c0-5 3-7 4-11 1 3 3 4 4 5 1-4 0-7 1-11Z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/></svg>',
      'shield': '<svg viewBox="0 0 34 34" aria-hidden="true"><path d="M17 3 29 8v8c0 8-5 13-12 15C10 29 5 24 5 16V8Z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><path d="M17 10v9M17 23v2" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/></svg>',
      'screen': '<svg viewBox="0 0 34 34" aria-hidden="true"><rect x="3" y="5" width="28" height="19" rx="3" fill="none" stroke="currentColor" stroke-width="3"/><path d="M11 30h12M17 24v6" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>'}
SAFE = {'agno3': ('eye', 'Silver nitrate stains skin: gloves and eye protection.'),
        'naoh': ('shield', 'Sodium hydroxide is corrosive: wear eye protection.'),
        'mg': ('eye', 'Teacher demonstration only: do not stare at the light.'),
        'zn': ('flame', 'Hydrogen forms: no flames nearby, and eye protection.'),
        'fuel': ('flame', 'Fuels burn only in a lab burner or a teacher demonstration.'),
        'vin': ('eye', 'Class activity: wear eye protection.'),
        'sim': ('screen', 'Simulation only.')}
# the readings' safety lines, in full, for the notes of each reaction's first frame and the cover
SAFEN = {'agno3': 'Safety (reading): "Wear eye protection. Silver nitrate stains skin dark brown for days, so wear gloves and wash any spill at once."',
         'naoh': 'Safety (reading): "Wear eye protection." "Sodium hydroxide is corrosive, even when dilute."',
         'mg': 'Safety (reading): "Burning magnesium is a teacher demonstration only. Its light can harm the eyes."',
         'zn': 'Safety (reading): "Zinc and hydrochloric acid make hydrogen gas: no flames nearby, and wear eye protection."',
         'fuel': 'Safety (the 6.2 reading): "Fuels are burned only in a lab burner or a teacher demonstration, with eye protection and good air flow."',
         'vin': 'Safety (the 6.1 reading): "wear eye protection. Vinegar stings the eyes. In a capped container the gas builds pressure, so use only a small amount of baking soda, and never seal a glass bottle."',
         'sim': 'Safety: the 6.3 reading gives no line for chlorine and potassium bromide. Unit 3\'s reading (Lesson 3.3) on chlorine water and the halide solutions: "In class, these reactions are shown by video only." The deck marks it "Simulation only.", as 6.2 did.',
         'lioh': 'Safety (the case file): "Lithium hydroxide is corrosive, and nothing in the case is done in class."'}
def badge(i, k, cls=''):
    ic, t = SAFE[k]
    return f'<p class="sbadge{(" " + cls) if cls else ""}" id="{i}" data-label="status badge">{IC[ic]}{t}</p>'
# captions that fill under 60% of the screen at the zoom's 2.2x ceiling stay out of the zoom cycle (6.2's rule; they are 44 px already)
NOZOOM = {'s10-p2': ' data-zoom="none"', 's10-p3': ' data-zoom="none"', 's12-p1': ' data-zoom="none"', 's12-p2': ' data-zoom="none"'}
def band(bid, cls, caps=(), srows=()):
    # a band under a wide slide's picture (css-63): bN with the frame's caption on its first row (one line, 44 px) and the model captions,
    # status badges and CAP on the rows under it; cN the same rows without the caption (under the side column); lN a band under the
    # picture only, beside the full-height side column (slide 8's check frames)
    cs = ''.join(f'\n      <p class="caprow" id="{i}" data-label={js(lab)}{NOZOOM.get(i, "")}>{t}</p>' for i, t, lab in caps)
    st = f'<div class="stack">{cs}\n    </div>' if caps else ''
    sr = ''.join(f'\n    <div class="srow">{"".join(r)}</div>' for r in srows)
    return f'''    <div class="ptrow rows {cls}" id="{bid}" data-label="caption">{st}{sr}</div>'''
# a big card over a wide slide's picture area (a rule taught first, a card the plan puts before the picture): the hosts stay hidden
def cover(i, inner, lab, cls='pcover'):
    return f'    <div class="{cls}" id="{i}" data-label="{lab}">{inner}</div>'
def bigcard(i, text, lab, cls='prompt', tag=None):
    t = f'<p class="tag">{tag}</p>' if tag else ''
    return f'<div class="card {cls}" id="{i}" data-label="{lab}">{t}<p class="big">{text}</p></div>'
GAP = '<span class="gap"></span>'
def nw(h): return f'<span class="nw">{h}</span>'
# the word and mission icons (lesson sprite; --ink outlines, real colors named in words, the charge hues only on ions)
def atom(x, y, r, lab, cls='f-card2', fs=24):
    return f'<circle cx="{x}" cy="{y}" r="{r}" class="{cls} k-ink" stroke-width="3"/>' + (f'<text x="{x}" y="{y+fs*.35}" text-anchor="middle" font-size="{fs}" font-weight="700" class="f-ink">{lab}</text>' if lab else '')
def chip(x, y, w, lab, thick=False, fs=34):
    h = fs + 10
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="12" class="f-card {"k-ink" if thick else "k-line"}" stroke-width="3"/><text x="{x+w/2}" y="{y+h/2+fs*.36}" text-anchor="middle" font-size="{fs}" font-weight="700" class="f-ink">{lab}</text>'
def arrow(d, head):
    return f'<path d="{d}" fill="none" class="k-ink" stroke-width="3.5" stroke-linecap="round"/><path d="{head}" fill="none" class="k-ink" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>'
BEAKER = '<path d="M34 12v68a8 8 0 0 0 8 8h36a8 8 0 0 0 8-8V12" fill="none" class="k-ink" stroke-width="4" stroke-linecap="round"/>'
SPRITE = f'''<svg class="sprite" aria-hidden="true" style="position:absolute;width:0;height:0;overflow:hidden"><defs>
<symbol id="ic-next" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M48 30v40l32-20Z" class="f-acc"/></symbol>
<symbol id="ic-back" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M72 30v40L40 50Z" class="f-acc"/></symbol>
<symbol id="ic-blank" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><rect x="34" y="30" width="52" height="34" rx="4" class="f-ink"/><path d="M52 74h16" class="k-ink" stroke-width="5" stroke-linecap="round"/></symbol>
<symbol id="ic-start" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M30 34v-8h10M90 34v-8H80M30 66v8h10M90 66v8H80" fill="none" class="k-acc" stroke-width="5" stroke-linecap="round"/><path d="M52 38v24l20-12Z" class="f-acc"/></symbol>
<symbol id="ic-ppt" viewBox="0 0 120 100"><path d="M38 38h44v42a6 6 0 0 1-6 6H44a6 6 0 0 1-6-6Z" class="f-water"/>{BEAKER}<g class="f-white k-ink" stroke-width="2.5"><circle cx="46" cy="80" r="5"/><circle cx="56" cy="81" r="5"/><circle cx="66" cy="80" r="5"/><circle cx="75" cy="81" r="5"/><circle cx="51" cy="72" r="5"/><circle cx="61" cy="72" r="5"/><circle cx="70" cy="72" r="5"/></g><path d="M14 10c0 8 8 10 8 18M106 10c0 8-8 10-8 18" fill="none" class="k-ink" stroke-width="3" stroke-linecap="round"/><path d="M17 24l5 6 5-6M93 24l5 6 5-6" fill="none" class="k-ink" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="ic-acid" viewBox="0 0 120 100">{atom(38,62,32,'','f-card2')}{arrow('M62 40c6-6 10-10 16-12','M71 23l8 5-6 7')}<text x="98" y="40" text-anchor="middle" font-size="34" font-weight="700" class="f-ink">H⁺</text></symbol>
<symbol id="ic-base" viewBox="0 0 120 100"><text x="22" y="40" text-anchor="middle" font-size="34" font-weight="700" class="f-ink">H⁺</text>{arrow('M42 30c8 2 14 6 18 12','M52 43l8 1 0-8')}{atom(82,62,32,'','f-card2')}</symbol>
<symbol id="ic-ab" viewBox="0 0 120 100">{atom(22,74,20,'','f-card2')}{atom(98,74,20,'','f-card2')}<text x="60" y="38" text-anchor="middle" font-size="34" font-weight="700" class="f-ink">H⁺</text>{arrow('M24 50c2-12 8-20 14-24','M31 25l8 0 0 8')}{arrow('M84 28c6 4 12 12 14 22','M92 46l6 5 5-7')}</symbol>
<symbol id="ic-salt" viewBox="0 0 120 100">{''.join(f'<circle cx="{36+48*i}" cy="{27+46*j}" r="22" class="{"f-cat" if (i+j)%2==0 else "f-an"} k-ink" stroke-width="3"/><text x="{36+48*i}" y="{39+46*j}" text-anchor="middle" font-size="34" font-weight="700" class="f-on">{"+" if (i+j)%2==0 else "−"}</text>' for i in range(2) for j in range(2))}</symbol>
<symbol id="ic-oxn" viewBox="0 0 120 100">{chip(30,0,60,'+2')}{atom(60,72,27,'Cu','f-copper',34)}</symbol>
<symbol id="ic-oxred" viewBox="0 0 120 100">{atom(28,78,20,'','f-card2')}{atom(92,78,20,'','f-card2')}{chip(2,0,52,'e⁻',True)}{chip(66,0,52,'e⁻',True)}{arrow('M28 56V48','M22 52l6-6 6 6')}{arrow('M92 48v8','M86 52l6 6 6-6')}</symbol>
<symbol id="ic-redox" viewBox="0 0 120 100">{atom(20,76,19,'','f-copper')}{atom(100,76,19,'','f-card2')}{chip(34,0,52,'e⁻',True)}{arrow('M24 54c2-12 6-18 10-22','M28 30l7 1-1 8')}{arrow('M88 32c4 6 8 12 10 22','M92 52l6 4 4-7')}</symbol>
<symbol id="ic-classify" viewBox="0 0 120 100"><g fill="none" class="k-ink" stroke-width="3"><path d="M8 30v50a5 5 0 0 0 5 5h18a5 5 0 0 0 5-5V30M46 30v50a5 5 0 0 0 5 5h18a5 5 0 0 0 5-5V30M84 30v50a5 5 0 0 0 5 5h18a5 5 0 0 0 5-5V30"/></g><path d="M10 52h24v28a3 3 0 0 1-3 3H13a3 3 0 0 1-3-3Z" class="f-water"/><path d="M48 52h24v28a3 3 0 0 1-3 3H51a3 3 0 0 1-3-3Z" class="f-card2"/><path d="M86 52h24v28a3 3 0 0 1-3 3H89a3 3 0 0 1-3-3Z" class="f-card2"/><rect x="19" y="6" width="6" height="40" rx="3" class="f-copper k-ink" stroke-width="1.5"/><g class="f-white k-ink" stroke-width="2"><circle cx="56" cy="78" r="4"/><circle cx="64" cy="78" r="4"/><circle cx="60" cy="71" r="4"/></g><g fill="none" class="k-ink" stroke-width="2"><circle cx="94" cy="66" r="4"/><circle cx="102" cy="58" r="3"/><circle cx="97" cy="46" r="3"/></g></symbol>
<symbol id="ic-sorter" viewBox="0 0 120 100"><g class="f-card2 k-ink" stroke-width="3"><rect x="6" y="10" width="80" height="18" rx="5"/><rect x="6" y="40" width="80" height="18" rx="5"/><rect x="6" y="70" width="80" height="18" rx="5"/></g><path d="M96 49l12 0M96 79l12 0" fill="none" class="k-ink" stroke-width="3.5" stroke-linecap="round"/><path d="M95 19l6 6 10-12" fill="none" class="k-okm" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></symbol>
</defs></svg>'''

S = []
DQ = 'How can you tell what moves between the reactants in a reaction?'
SCALES = 'silver nitrate and sodium chloride 0.52, copper and silver ions 0.68, chlorine and potassium bromide 0.48, burning magnesium 0.79 px per pm; baking soda and vinegar is drawn at the deck\'s 0.968 (its hydrogen spheres 60 px across)'
SCALEN = 'Scale note: drawn smaller to fit; sizes compare within this scene.'
EH = 'The e⁻ chips and the H⁺ label mark what moves, not its size, and they are not free electrons in the water. They are drawn large on purpose.'
# ---------- 1 cover
S.append(slide('s01','t-cover','Acid-base, precipitation and redox reactions','Lesson 6.3','Reading §6.3',f'''    <div class="card dq reg"><p class="tag">Driving question</p><p>{DQ}</p></div>
    <div class="r800">
      <div class="key">{use('ic-next','Next button')}<b>Next</b><span>next step</span></div>
      <div class="key">{use('ic-back','Back button')}<b>Back</b><span>one step back</span></div>
      <div class="key">{use('ic-blank','Blank button')}<b>Blank</b><span>zoom part by part<br>twice fast: blank</span></div>
      <div class="key">{use('ic-start','Start button')}<b>Start</b><span>full screen</span></div>
    </div>''',
 '<b>Order.</b> Unit 6\'s third deck. The blueprint\'s order: 6.1 taught how to read, write and balance an equation; 6.2 sorted reactions by the pattern of their formulas; 6.3 sorts them a second way, by what moves between the reactants; 6.4 uses balanced equations to find amounts. '
 '<b>Driving question.</b> The reading\'s short form is on the slides. The blueprint\'s long form, with the phenomenon: "Three beakers on a bench: gray crystals grow on a copper wire in silver nitrate solution, which turns blue; mixing silver nitrate and sodium chloride solutions makes a cloudy white solid at once; baking soda in vinegar fizzes." Slide 3 shows the three beakers; the exit ticket (slide 24) answers the question for each beaker. '
 '<b>Periods.</b> Two periods. Period 1 (slides 1 to 13): what moves in each beaker, precipitation and acid-base reactions, and the oxidation-number rules (objectives 6.3.1 and 6.3.2). Period 2 (slides 14 to 26): redox in beaker 1, Unit 3\'s halogen reaction, redox all around, telling the three kinds apart, the I do, we do, you do, the checkpoints and the exit ticket (objective 6.3.3). '
 '<b>Safety for the whole deck</b> (the readings\' lines in full): the 6.3 reading: "Wear eye protection. Silver nitrate stains skin dark brown for days, so wear gloves and wash any spill at once. Sodium hydroxide is corrosive, even when dilute." "Burning magnesium is a teacher demonstration only. Its light can harm the eyes. Zinc and hydrochloric acid make hydrogen gas: no flames nearby, and wear eye protection." '
 'Baking soda and vinegar (the 6.1 reading): "wear eye protection. Vinegar stings the eyes. In a capped container the gas builds pressure, so use only a small amount of baking soda, and never seal a glass bottle." Fuels (the 6.2 reading): "Fuels are burned only in a lab burner or a teacher demonstration, with eye protection and good air flow." '
 'Chlorine water and potassium bromide (Unit 3): "In class, these reactions are shown by video only." (the badge "Simulation only."). Lithium hydroxide (the case file): "Lithium hydroxide is corrosive, and nothing in the case is done in class." Sodium burning in chlorine is not a class activity. Bare equations with no safety line carry no badge. '
 f'<b>Models.</b> The 3D scenes are models: real reactions involve vastly more particles, and the motion is schematic, not the mechanism. Ions are drawn the size of their atoms; the water around dissolved ions is not shown. Four scenes are drawn smaller to fit the screen ({SCALES}): sizes compare within one scene, not between scenes. '
 f'<b>What moves is marked.</b> {EH} The badges of two scenes switch one key before the reading\'s labels: Cu²⁺ appears as the two e⁻ chips leave the copper atom (slide 15), and the acetate\'s "−" appears as the H⁺ label leaves the acid (slide 9). '
 '<b>Honors.</b> The reading\'s Honors box (net ionic equations, spectator ions) is in the notes of slides 7, 8 and 15 only: never on screen, never assessed. '
 '<b>Sources.</b> OpenStax Chemistry 2e 4.2 (the oxidation-number rules) and 17.1 Figure 17.2 (copper in silver nitrate); CK-12 Introductory Chemistry Chapter 11; RSC Education on halogen displacement; NIST CCCBDB and PubChem for the shapes (the reading\'s MOLS sources); Cordero 2008 for the atom sizes. '
 '<b>Clicker.</b> Logitech R800: Next = PageDown, Back = PageUp (while zoomed: exit the zoom), Start/stop = F5 then Escape, Blank = period. Blank zooms one part of the slide per press, animation first; '
 'the press after the last part exits; two fast presses on an unzoomed slide blank the screen. Mouse: click an option to mark it right or wrong; click the slide number or the section label for the slide list. '
 'Laptop: N notes, O overview, T theme, Ctrl+P run-sheet.',
 [dict(note='Two periods. Read the driving question aloud; students copy it. Show the four clicker buttons once, so a zoom or a blank screen is on purpose.')]))
# ---------- 2 hook
HL = ['A has a ball. B\'s hands are empty.','A passes the ball to B. One small thing moved.',
      'C and E share one table. D and F share another. C and D are friends. What could happen?','C and D meet and sit down together. E and F stay standing.',
      'G has two coins. H and I have none. Watch: who gives, and who gets?','G gives one coin to H and one to I.','To know what happened, watch what moved.']
HLAB = [None,'pass','predict','answer','predict','answer','the thread']   # the cue on a predict frame names no outcome
S.append(slide('s02','t-hook','What moved?','Hook','Reading §6.3 opener',f'''    {sim('s02-sim','movers','Kids with the letters A to I on their shirts: A passes a ball to B; C and D, from two tables, sit down together while E and F stay standing; G gives one coin each to H and I.')}
    <div class="stack card band">
''' + '\n'.join(f'      <p class="line" id="s02-l{k}"{(" data-label=" + js(l)) if l else ""}>{t}</p>' for k, (t, l) in enumerate(zip(HL, HLAB))) + '''
    </div>''',
 'No chemistry yet and no numbers. Each move is one beaker\'s (plan call 1): the ball is H⁺ (one small thing passes), the pair is two ions that meet and drop out as a solid while the others stay dissolved, the coins are electrons (one gives two, two take one each, as one Cu atom gives to two Ag⁺ ions). '
 'Collect hands on both predictions; do not judge. Slide 6 says the three moves match the three beakers. Do not map the coin counts to oxidation numbers: losing an electron makes the number go up (slide 15). Say "use a lunch trade" and it becomes trading at a lunch table.',
 [dict(show='s02-l0',stage='s02-sim:ball/start',note='A has a ball. B\'s hands are empty. Nothing has moved yet.'),
  dict(hide='s02-l0',show='s02-l1',stage='s02-sim:ball/pass',note='A passes the ball to B. One small thing moved from one kid to another.'),
  dict(hide='s02-l1',show='s02-l2',stage='s02-sim:pair/start',note='Prediction: C and E share one table, D and F another; C and D are friends. What could happen? Hands up for each idea. Count; do not judge.'),
  dict(hide='s02-l2',show='s02-l3',stage='s02-sim:pair/sit',note='C and D meet and sit down together. E and F stay standing. Two met and dropped out of the crowd; the others did not change.'),
  dict(hide='s02-l3',show='s02-l4',stage='s02-sim:coins/start',note='Prediction: G has two coins; H and I have none. Who gives, and who gets? Students write a guess.'),
  dict(hide='s02-l4',show='s02-l5',stage='s02-sim:coins/give',note='G gives one coin to H and one to I. One gives two; two take one each.'),
  dict(hide='s02-l5',show='s02-l6',stage='s02-sim:all',note='The thread line. Students write it at the top of the page: to know what happened, watch what moved. The chips name the three moves: a ball, a pair sits, coins.')]))
# ---------- 3 launch
LL = ['Beaker 1: copper wire in clear silver nitrate. Predict: what will change?','Shiny gray crystals grow on the wire. The liquid slowly turns blue.',
      'Beaker 2: two clear solutions. Predict: what happens when they mix?','A cloudy white solid forms at once.',
      'Beaker 3: baking soda and vinegar. Predict: what will you see?','It fizzes. A colorless gas escapes.','All three are reactions. Each works a different way.']
S.append(slide('s03','t-launch','Three beakers','Launch','Reading §6.3 opener',f'''    {sim('s03-sim','beakers','Three beakers: a copper wire in clear silver nitrate solution that grows gray crystals as the liquid turns blue; two clear solutions that turn cloudy white when mixed; baking soda in vinegar that fizzes.')}
    <div class="stack card band" id="s03-band">
''' + '\n'.join(f'      <p class="line" id="s03-l{k}"{(" data-label=" + js(l)) if l else ""}>{t}</p>' for k, (t, l) in enumerate(zip(LL, [None,'beaker 1 later','beaker 2','beaker 2 mixed','beaker 3','beaker 3 later','all three']))) + f'''
    </div>
    <div class="card dq reg" id="s03-dq" data-label="driving question"><p>{DQ}</p></div>
    <div class="qrow" id="s03-st" data-label="write 60 s"><ol class="frames"><li>I think {GAP} moves in beaker {GAP}, because {GAP}.</li></ol><div class="timer"></div></div>''',
 'The reading\'s opener: three beakers on a bench, three kinds of change (crystals on a wire, a cloudy solid, bubbles). Each drawing carries its status badge: silver nitrate on beakers 1 and 2, the class activity on beaker 3. '
 'Beaker 1 takes about an hour in class. ' + SAFEN['agno3'] + ' ' + SAFEN['vin'] + ' '
 'Collect two answers to the starter; do not correct. Listen for "all three are the same" and "bubbles mean electrons" (the reading\'s Before you read). The answers come on slides 6 to 9 and 15; the exit ticket (slide 24) answers the driving question for each beaker.',
 [dict(show='s03-l0',stage='s03-sim:b1/start',focus='s03-sim',note='Beaker 1: a copper wire in clear silver nitrate solution. Predict: what will change? Hands up for ideas. The badge: ' + SAFEN['agno3']),
  dict(hide='s03-l0',show='s03-l1',stage='s03-sim:b1/after',note='About an hour later: shiny gray crystals grow on the wire, and the liquid slowly turns blue.'),
  dict(hide='s03-l1',show='s03-l2',stage='s03-sim:b2/start',note='Beaker 2: two clear solutions, silver nitrate and sodium chloride. Predict: what happens when they mix? The silver nitrate badge again.'),
  dict(hide='s03-l2',show='s03-l3',stage='s03-sim:b2/after',note='A cloudy white solid forms at once.'),
  dict(hide='s03-l3',show='s03-l4',stage='s03-sim:b3/start',note='Beaker 3: baking soda, a white powder, and vinegar. Predict: what will you see? The badge: a class activity, with eye protection. ' + SAFEN['vin']),
  dict(hide='s03-l4',show='s03-l5',stage='s03-sim:b3/after',note='It fizzes: a colorless gas escapes.'),
  dict(hide='s03-l5',show='s03-l6',note='All three are reactions, and each works a different way. Ask: what could be moving in each beaker?'),
  dict(hide=['s03-sim','s03-band'],show='s03-dq',note='Read the driving question. Students copy it at the top of the notebook page.'),
  dict(show='s03-st',timer=60,note='Sixty seconds with the starter. Collect two answers; do not correct. Listen for "all three are the same" and "bubbles mean electrons".')]))
# ---------- 4 predict now
def pq(p, n, q, opts, lab, row=False):
    o = ''.join(f'<li class="opt"><b>{l}</b><span>{t}</span></li>' for l, t in zip('ABC', opts))
    return f'      <div class="card check" id="{p}" data-label="{lab}" data-mode="pick"><p class="tag">Question {n}</p><p class="q">{q}</p><ol class="opts{"" if row else " col1"}" data-lay="{"row" if row else "col"}">{o}</ol></div>'
Q1 = 'Two clear solutions mix, and a white solid appears. What is the solid?'
Q2 = 'In beaker 1, what happens to the copper atoms?'
Q3 = 'Baking soda fizzes in vinegar. What moves between the reactants?'
Q2ROW = True
S.append(slide('s04','t-routine pn','Predict now','Predict','Reading §6.3 Before you read',f'''    <div class="card prompt"><p>A = 1 finger, B = 2, C = 3.</p></div>
    <div class="stack top">
{pq('s04-q1',1,Q1,['A new substance','A reactant coming back out','Nothing new: it only looks cloudy'],'question 1')}
{pq('s04-q2',2,Q2,['They gain electrons.','They stay the same.','They lose electrons.'],'question 2',row=Q2ROW)}
{pq('s04-q3',3,Q3,['Electrons',f'A hydrogen ion, {HP}','Nothing moves'],'question 3',row=True)}
    </div>''',
 'No answers on this slide. Students keep their letters; slide 24 returns all three answers. The questions come from the reading\'s "Before you read" statements (a solid from two solutions, copper in silver nitrate, baking soda and vinegar); the other two (bubbles and redox; oxygen always −2) come back on slides 9 and 11.',
 [dict(show='s04-q1',note='Hands up: one finger A, two B, three C. Count and write the counts on the board. Do not react. A mouse click on an option only highlights it; there is no grading on this slide. Listen for "it is just a reactant coming out", the blueprint\'s misconception.'),
  dict(hide='s04-q1',show='s04-q2',note='Count hands. Listen for "the copper atoms gain electrons", the blueprint\'s misconception.'),
  dict(hide='s04-q2',show='s04-q3',note='Count hands. Listen for "bubbles mean electrons". Keep the counts for slide 24.')]))
# ---------- 5 targets and words
W = [('ic-ppt',f'precipitate <span class="es">(precipitado)</span> and precipitation reaction <span class="es">(reacción de precipitación)</span>','a solid that forms when two solutions mix; the reaction that makes one'),
     ('ic-acid','acid <span class="es">(ácido)</span>',f'gives hydrogen ions, {HP}, to another substance'),
     ('ic-base','base <span class="es">(base)</span>',f'takes {HP} from an acid; many give {OHM} ions'),
     ('ic-ab','acid-base reaction <span class="es">(reacción ácido-base)</span>',f'an acid passes {HP} to a base'),
     ('ic-salt','salt <span class="es">(sal)</span>','an ionic compound made in an acid-base reaction'),
     ('ic-oxn','oxidation number <span class="es">(número de oxidación)</span>','a number for each atom, sign first, that tracks electrons'),
     ('ic-oxred','oxidation <span class="es">(oxidación)</span> and reduction <span class="es">(reducción)</span>','loss of electrons, the number goes up; gain of electrons, the number goes down'),
     ('ic-redox','oxidation-reduction reaction <span class="es">(reacción de oxidación-reducción (redox))</span>','electrons move: one atom is oxidized, another is reduced')]
WIC = {'ic-ppt':'a beaker with a white solid settling at the bottom, two solutions poured in','ic-acid':'a particle giving away an H⁺','ic-base':'an H⁺ moving to another particle',
       'ic-ab':'an H⁺ passing from one particle to another','ic-salt':'a grid of cations and anions','ic-oxn':'a chip +2 above a copper atom',
       'ic-oxred':'an e⁻ chip leaving one atom, its arrow up, and an e⁻ chip reaching another, its arrow down','ic-redox':'an e⁻ chip moving from a copper atom to another atom'}
wcs = [f'        <div class="wcard" id="s05-w{k+1}">{use(i,"Icon: "+WIC[i])}<p class="t">{t}</p><p class="m">{m}</p></div>' for k,(i,t,m) in enumerate(W)]
ICAN = [('6.3.1','spot precipitation and acid-base reactions from what I see and the equations.'),('6.3.2','find oxidation numbers by the rules, in order.'),
        ('6.3.3','name what is oxidized and reduced, and tell the three kinds apart.')]
S.append(slide('s05','t-words','Targets and words','Targets','Reading §6.3 Vocabulary',f'''    <div class="stack">
      <div class="card" id="s05-ican" data-label="targets"><p class="tag">I can</p><ul class="ican">
''' + '\n'.join(f'        <li><b>{a}</b>{b}</li>' for a, b in ICAN) + f'''</ul></div>
      <div class="words" id="s05-wa" data-label="words 1 to 4">
{chr(10).join(wcs[:4])}
      </div>
      <div class="words" id="s05-wb" data-label="words 5 to 8">
{chr(10).join(wcs[4:])}
      </div>
    </div>
    <div class="legend" id="s05-leg" data-label="color code"><span><i class="i-n">#</i>particles (number)</span><span><i class="i-cat">+</i>cation</span><span><i class="i-an">−</i>anion</span><span><i class="i-atom">O</i>atom (CPK color = element)</span><span><i class="i-ox">+2</i>oxidation number (not a real charge)</span><span><i class="i-el">e⁻</i>electron</span></div>''',
 'Unit 6 color code (six entries in 6.3, call 9): particles violet (yellow in the dark theme) (coefficients and atom counts); cation red with +, anion blue with −; atoms in CPK colors with the symbol on every sphere; '
 'oxidation numbers are neutral chips, sign first, never red or blue (a charge badge is a real charge, an oxidation number is bookkeeping); an "e⁻" chip marks an electron that moves. '
 'Kinds of reaction are named in words, never by a color. The gray dashed badges are status and safety notes. Spanish cognates from the unit glossary (part 3); precipitate shares a card with precipitation reaction, and oxidation with reduction (call 14).',
 [dict(show='s05-ican',note='Read the three targets. Students copy 6.3.1 to 6.3.3. They rate themselves on slide 25.'),
  dict(hide='s05-ican',show='s05-wa',note='Choral reading: English term, then the Spanish cognate. Precipitate: a solid from two solutions. An acid gives H⁺ (read "H plus, a hydrogen ion"); a base takes it.'),
  dict(hide='s05-wa',show='s05-wb',note='The next four words. A salt comes from an acid-base reaction. An oxidation number is read sign first: "+2" is "plus two". Oxidation is loss of electrons, reduction is gain; redox is the short name.'),
  dict(show='s05-leg',note='Color code: particles violet (yellow in the dark theme); cation red with +, anion blue with −; atoms in CPK colors. New in 6.3: the neutral chip "+2" is an oxidation number, not a real charge; the "e⁻" chip is an electron that moves.')]))
# ---------- 6 three things can move (wide; the rule first)
RULE6 = ('<p class="tag">Three things that can move</p><ol class="steps three">'
         f'<li>An {HP} ion: an acid-base reaction (beaker 3).</li><li>Ions that meet and form a solid: a precipitation reaction (beaker 2).</li>'
         '<li>Electrons: a redox reaction (beaker 1).</li></ol>')
S.append(slide('s06','t-concept wide','Three things can move','What moves','Reading §6.3.1',f'''{cover('s06-cv',bigcard('s06-c0','The friends showed three moves. Reactions have the same three.','the friends')+f'<div class="card rule reg threec" id="s06-rc" data-label="rule">{RULE6}</div>','three moves')}
    {sim('s06-sim','beakers','The three beakers after their reactions, labeled Beaker 1 to Beaker 3; one press adds what moves in each; then beaker 1 at the start and an hour later.')}
{cover('s06-cv2',bigcard('s06-c1','Lesson 6.2 sorted reactions by the pattern of their formulas. Now we ask what moves between the reactants.','a second way'),'a second way')}
    <div class="sidecol col acc" id="s06-side">
{check('s06','Beaker 1, an hour later: what shows a reaction happened?',['The wire was placed in the liquid.','The solution was clear at the start.','New substances: a gray solid and a blue color.'],True,'C. New substances.','C',
  ['Placing the wire is not evidence.','That is the starting state.','Right. The gray crystals are silver. The blue comes from Cu²⁺ ions.'])}
    </div>''',
 'The reading\'s box "Three things that can move" (§6.3.1), word for word on the rule card. The hook\'s ball, pair and coins (slide 2) map to H⁺, ions and electrons: the ball is a hydrogen ion passed from one particle to another (beaker 3), the pair is two ions that meet and drop out as a solid (beaker 2), the coins are electrons (beaker 1). '
 'The item bank\'s r1 (a solid from two solutions is evidence of precipitation) is the beaker 2 label. The reading\'s own line "This lesson sorts them a second way" becomes the card on frame 7 (its opening is a banned one on screen). The check is u63-s1. '
 'The beakers carry their status badges on the canvas (silver nitrate for beakers 1 and 2, the class activity for beaker 3); the check\'s two frames show beaker 1 again without one, as its badge was on this slide already. ' + SAFEN['agno3'],
 [dict(show=['s06-cv','s06-c0'],note='The friends in the hook showed three moves: a ball passed, a pair sat down, coins given. Reactions have the same three moves.'),
  dict(hide='s06-c0',show='s06-rc',note='The rule first, the reading\'s box: three things that can move. Read each line. A hydrogen ion: acid-base (beaker 3). Ions that meet and form a solid: precipitation (beaker 2). Electrons: oxidation-reduction (beaker 1). Students copy it.'),
  dict(hide='s06-cv',show='s06-sim',stage='s06-sim:all',focus='s06-sim',note='The three beakers after their reactions. Ask: which move matches which beaker? The badges: silver nitrate on beakers 1 and 2; a class activity on beaker 3.'),
  dict(stage='s06-sim:all/b3',label='beaker 3',note='Beaker 3: H⁺ moves, acid-base. The ball of the hook.'),
  dict(stage='s06-sim:all/b2',label='beaker 2',note='Beaker 2: ions meet, a solid forms: precipitation. The pair that sat down.'),
  dict(stage='s06-sim:all/b1',label='beaker 1',note='Beaker 1: electrons move, redox. The coins.'),
  dict(hide='s06-sim',show=['s06-cv2','s06-c1'],note='Lesson 6.2 sorted reactions by the pattern of their formulas. Lesson 6.3 sorts them a second way: by what moves between the reactants.'),
  dict(hide='s06-cv2',show=['s06-sim','s06-side','s06-check'],stage='s06-sim:s1/subject',note='Hands up for A, B or C. Beaker 1 at the start and an hour later; nothing else is labeled.'),
  dict(show='s06-ans',stage='s06-sim:s1/answer',cls={'s06-c':'right','s06-check':'done'},note=ans_note('C','new substances form: the gray crystals are silver, and the blue comes from Cu²⁺ ions.',[('A','the wire was placed in the liquid','placing the wire is not evidence.'),('B','the solution was clear at the start','that is the starting state.')]))]))
# ---------- 7 to 9, 15 to 17: the scene slides (wide; band under the picture, the side column on the card, rule and check frames)
def scene_band(p, cls, ccls, caps, rows, rowsc):
    return band(f'{p}-row', cls, [(f'{p}-p{k}', t, lab) for k, (t, lab) in enumerate(caps)], rows) + '\n' + band(f'{p}-rowc', ccls, [], rowsc)
def scene_frames(p, sc, caps_notes, hide=None, move_show=()):
    # frame 0 the start key with its caption; frame 1 the prediction (no stage change); frames 2 to 4 break, move, form
    fr = [dict(show=[f'{p}-sim', f'{p}-row', f'{p}-p0'], stage=f'{p}-sim:{sc}/start', focus=f'{p}-sim', note=caps_notes[0]),
          dict(hide=f'{p}-p0', show=f'{p}-p1', note=caps_notes[1])]
    for k, key in enumerate(['break', 'move', 'form']):
        fr.append(dict(hide=f'{p}-p{k+1}', show=[f'{p}-p{k+2}', *(move_show if key == 'move' else ())], stage=f'{p}-sim:{sc}/{key}', note=caps_notes[k+2]))
    if hide: fr[0] = dict(hide=hide, **fr[0])
    return fr
# ---------- 7 precipitation reactions
S.append(slide('s07','t-concept wide','Precipitation reactions','What moves','Reading §6.3.1',f'''    {sim('s07-sim','rxnScenes','Silver, nitrate, sodium and chloride ions in 3D; the ions trade partners and solid silver chloride forms beside sodium and nitrate ions.')}
    {sim('s07-ox','oxNum','The equation of calcium chloride and sodium carbonate solutions, then its (s) outlined and labeled solid.',' over')}
{scene_band('s07','b5','c4',[(f'Two compounds in water, AgNO<sub>3</sub> and NaCl, as four kinds of ions.','start'),('The solutions mix. Which two ions will meet?','predict'),('No bonds break. The ions already move freely.','break'),
  (f'The ions trade partners. {AGP} meets {CLM}.','move'),(f'{AGP} and {CLM} form solid AgCl. {NAP} and {NO3M} stay dissolved.','form')],[[mcap(MODEL)],[mcap(IONC)],[badge('s07-bd','agno3')],[capline('s07-cap')]],[[mcap(MODEL)],[mcap(IONC)],[badge('s07-bdc','agno3')],[capline('s07-capc')]])}
    <div class="sidecol col acc" id="s07-side">
{card('s07-rule','Rule','A solid that forms from two solutions is a precipitate. The equation marks it (s).','rule','rule reg')}
{card('s07-c1','Double replacement','Each precipitation reaction in this unit is a double replacement. The ions trade partners.','double replacement')}
{check('s07',f'{F("CaCl2")}(aq) + {F("Na2CO3")}(aq) → {F("CaCO3")}(s) + 2NaCl(aq). A white solid forms. What is it?',[f'{F("CaCO3")}, calcium carbonate','NaCl, sodium chloride',f'{F("Na2CO3")}, sodium carbonate'],True,f'A. It is marked (s). {CA2} and {CO32} form it.','A',
  ['Right. CaCO₃ is marked (s).','NaCl is marked (aq). It stays dissolved.','Na₂CO₃ is a reactant, dissolved at the start.'])}
{card('s07-c2','Chalk','Calcium carbonate is the mineral in chalk. Not every pair of solutions makes a solid. For now, use what you see or the (s).','chalk')}
    </div>''',
 'The reading\'s scene silver (§6.3.1): AgNO₃ + NaCl → AgCl + NaNO₃, the AgCl pair at the reading\'s 277 pm. ' + SCALEN + ' (0.52 px per pm, smaller than slide 9\'s 0.968). ' + SAFEN['agno3'] + ' '
 'The item bank\'s r2 (the precipitate in AgNO₃ + NaCl is AgCl) is the form caption. Honors (notes only, never on screen, never assessed): Na⁺ and NO₃⁻ are spectator ions; the net ionic equation is Ag⁺(aq) + Cl⁻(aq) → AgCl(s). '
 'The misconception "a solid is just a reactant coming out of solution": AgCl is new; its ions came from two solutions. The reading: "Unit 8 gives rules for which compounds dissolve." The check is u63-s2; its equation has no safety line in the reading, so it carries no badge.',
 scene_frames('s07', 'silver', ['Silver nitrate and sodium chloride in water, as four kinds of ions: Ag⁺, NO₃⁻, Na⁺ and Cl⁻. ' + SCALEN + ' The badge: silver nitrate stains skin; gloves and eye protection. ' + SAFEN['agno3'],
   'Prediction: the solutions mix. Which two ions will meet? Students write a guess. Listen for "nothing, they are both clear".',
   'No bonds break: the ions already move freely in the water.','The ions trade partners: Ag⁺ meets Cl⁻.',
   'Ag⁺ and Cl⁻ form solid silver chloride, AgCl: the cloudy white solid of beaker 2. Na⁺ and NO₃⁻ stay dissolved. The tally: Ag 1 | 1, N 1 | 1, O 3 | 3, Na 1 | 1, Cl 1 | 1; the charge stays 0. The prediction\'s answer: Ag⁺ and Cl⁻.']) +
 [dict(hide='s07-row',show=['s07-rowc','s07-side','s07-rule'],note='Students copy the rule card: a solid that forms from two solutions is a precipitate; the equation marks it (s). Listen for "the solid is just a reactant coming back out": AgCl is new.'),
  dict(show='s07-c1',note='Each precipitation reaction in this unit is a double replacement (Lesson 6.2): the ions trade partners, AB + CD → AD + CB.'),
  dict(hide=['s07-sim','s07-rowc','s07-rule','s07-c1'],show=['s07-ox','s07-check'],stage='s07-ox:chalk/eq',note='Hands up for A, B or C. The equation alone: calcium chloride and sodium carbonate solutions. No safety line in the reading for it, so no badge.'),
  dict(show='s07-ans',stage='s07-ox:chalk/solid',cls={'s07-a':'right','s07-check':'done'},note=ans_note('A','CaCO₃ is marked (s): Ca²⁺ and CO₃²⁻ form a solid.',[('B','NaCl, sodium chloride','NaCl is marked (aq); it stays dissolved.'),('C','Na₂CO₃, sodium carbonate','Na₂CO₃ is a reactant, dissolved at the start.')])),
  dict(show='s07-c2',note='Calcium carbonate is the mineral in chalk. Not every pair of solutions makes a solid: the reading says "Unit 8 gives rules for which compounds dissolve". For now, use what you see or the (s).')]))
# ---------- 8 acid-base reactions (wide; the rule first)
S.append(slide('s08','t-concept wide','Acid-base reactions','What moves','Reading §6.3.1',f'''{cover('s08-cv',f'<div class="card rule reg" id="s08-rc" data-label="rule"><p class="tag">Rule</p><p class="big">An acid gives {HP} to a base. A base takes {HP}.</p></div>'+bigcard('s08-c0',f'An {HP} ion is only a proton. Many bases give hydroxide ions, {OHM}.','a proton'),'rule','pcover acc')}
    {sim('s08-sim','oxNum','The equation of hydrochloric acid and sodium hydroxide; then a curved arrow labeled H⁺ from the H of HCl to the OH of NaOH, with brackets naming the salt and the water.')}
{band('s08-rowl','l1',[],[[badge('s08-bd','naoh')]])}
    <div class="sidecol col acc" id="s08-side">
{check('s08','Which is the acid?',['NaOH, because it contains hydrogen',f'HCl, because it gives {HP} to the base','NaCl, because it is a product'],True,f'B. Its {HP} joins {OHM}.','B',
  ['NaOH is the base. Its OH⁻ takes the H⁺.','Right. The H⁺ from HCl joins OH⁻.','NaCl is the salt that forms.'])}
{card('s08-c1','A salt','NaCl is a salt: an ionic compound made in an acid-base reaction. Its cation comes from the base. Its anion comes from the acid.','a salt')}
    </div>''',
 'The reading\'s §6.3.1 on acids and bases: an acid gives H⁺ to a base; a base takes H⁺. An H⁺ ion is only a proton: a hydrogen atom without its one electron. Many bases give hydroxide ions, OH⁻, which take H⁺ to make water. '
 'The reading\'s pointer, notes only (the lesson sheet\'s out-of-core list): "Unit 9 (C.12) covers acid names, acid strength and pH." ' + SAFEN['naoh'] + ' '
 'The check is the prediction: the answer frame keeps the equation still, and the next press plays the H⁺ arc (start at rest). The item bank\'s r5 (a salt) is the last card; the reading: "table salt is one of thousands of salts". '
 'Honors (notes only, never on screen, never assessed): H⁺(aq) + OH⁻(aq) → H₂O(l); Na⁺ and Cl⁻ are the spectators. The check is u63-r3.',
 [dict(show=['s08-cv','s08-rc'],note='The rule first: an acid gives H⁺ to a base; a base takes H⁺. Read "H plus, a hydrogen ion". Students copy it.'),
  dict(show='s08-c0',note='An H⁺ ion is only a proton: a hydrogen atom that lost its electron. Many bases give hydroxide ions, OH⁻.'),
  dict(hide='s08-cv',show=['s08-sim','s08-rowl','s08-side','s08-check'],stage='s08-sim:neut/eq',focus='s08-sim',note='Hands up for A, B or C. The equation alone. The badge: sodium hydroxide is corrosive. ' + SAFEN['naoh']),
  dict(show='s08-ans',cls={'s08-b':'right','s08-check':'done'},note=ans_note('B','HCl gives an H⁺ ion to the base: the H⁺ from HCl joins the OH⁻ from NaOH, and water forms.',[('A','NaOH, because it contains hydrogen','NaOH is the base; its OH⁻ takes the H⁺.'),('C','NaCl, because it is a product','NaCl is the salt that forms.')]) + ' The equation stays still on this frame; the next press plays the H⁺ arc.'),
  dict(stage='s08-sim:neut/h',label='the H⁺ arc',note='The arc: the H⁺ from HCl moves to the OH⁻ of NaOH. Water forms; Na⁺ and Cl⁻ make the salt.'),
  dict(show='s08-c1',note='NaCl is a salt: an ionic compound made in an acid-base reaction. Its cation, Na⁺, comes from the base; its anion, Cl⁻, from the acid. Table salt is one of thousands of salts.')]))
# ---------- 9 beaker 3: baking soda and vinegar
S.append(slide('s09','t-concept wide','Beaker 3: baking soda and vinegar','What moves','Reading §6.3.1',f'''    {sim('s09-sim','rxnScenes','Acetic acid, a hydrogen carbonate ion and a sodium ion in 3D; the acid gives its H⁺ to the hydrogen carbonate ion, which breaks into water and carbon dioxide; an acetate ion forms and the sodium ion does not change.')}
{scene_band('s09','b4','c1',[(f'Acetic acid meets {HCO3M} from baking soda. {NAP} waits nearby.','start'),(f'What will the acid give the {HCO3M} ion?','predict'),(f'The acid gives up {HP}. One C–O bond of {HCO3M} breaks.','break'),
  (f'The {HP} joins the OH group of the hydrogen carbonate.','move'),(f'Acetate, water and carbon dioxide form. {NAP} does not change.','form')],[[mcap(MODEL)],[mcap(IONC)],[badge('s09-bd','vin'),capline('s09-cap')]],[[badge('s09-bdc','vin')]])}
    <div class="sidecol col acc" id="s09-side">
{card('s09-rule','Rule',f'Beaker 3 is also acid-base. Acetic acid gives {HCO3M} an {HP}. Then it breaks into water and carbon dioxide gas, the bubbles.','rule','rule reg')}
{card('s09-c1','The salt','The salt here is sodium acetate.','the salt')}
    </div>
{cover('s09-cq',check('s09','Which reaction is acid-base?',[f'HCl + NaOH → NaCl + {H2O}',f'Zn + 2HCl → {F("ZnCl2")} + {H2}','AgNO<sub>3</sub> + NaCl → AgCl + NaNO<sub>3</sub>'],True,f'A. HCl gives {HP} to the {OHM} of NaOH. Water forms.','A',
  ['Right. H⁺ moves from HCl to OH⁻.','Zinc does not take H⁺. It gives electrons: that is redox.','No H⁺ moves. A solid forms: precipitation.']),'check','pcover pchk')}''',
 'The reading\'s scene vinegar (§6.3.1; the 6.1 reading\'s scene): CH₃COOH + NaHCO₃ → CH₃COONa + H₂O + CO₂, at the deck\'s scale (0.968 px per pm, its hydrogen spheres 60 px across). The captions are 6.1\'s accepted cuts of the reading\'s keys. '
 'The reading: acetic acid gives HCO₃⁻ an H⁺; "the product then decomposes into water and carbon dioxide, the gas in the bubbles". The item bank\'s r4 is the scene. ' + EH + ' ' + SAFEN['vin'] + ' '
 'Lesson 6.1 balanced this reaction. The misconception "every reaction that makes bubbles is redox": zinc in acid also fizzes, and slide 17 shows why that one is redox. Slide 4\'s Q3 is answered here. The check is u63-s3; the check stands alone, as its subject is its options.',
 scene_frames('s09', 'vinegar', ['Acetic acid, CH₃COOH, and a hydrogen carbonate ion, HCO₃⁻, from baking soda. Na⁺ waits nearby. ' + EH + ' The badge: a class activity, with eye protection. ' + SAFEN['vin'],
   'Prediction: what will the acid give the HCO₃⁻ ion? Students write a guess. Recall slide 4\'s Q3.',
   'The acid gives up its H⁺: that O–H bond breaks. One C–O bond of HCO₃⁻ breaks. The H⁺ label marks what moves, not its size. The acetate\'s "−" badge appears now, as the H⁺ label leaves the acid: one key before the reading\'s labels.','The H⁺ joins the OH group of the hydrogen carbonate.',
   'Products: an acetate ion, a water molecule and a carbon dioxide molecule. Na⁺ did not change. The tally: C 3 | 3, H 5 | 5, O 5 | 5, Na 1 | 1. The prediction\'s answer: an H⁺.']) +
 [dict(hide='s09-row',show=['s09-rowc','s09-side','s09-rule'],note='Students copy the rule card: beaker 3 is also acid-base. Acetic acid gives the HCO₃⁻ ion an H⁺; then it breaks into water and carbon dioxide, the gas in the bubbles.'),
  dict(show='s09-c1',note='The salt here is sodium acetate: Na⁺ from the baking soda, acetate from the acid.'),
  dict(hide=['s09-sim','s09-rowc','s09-side'],show=['s09-cq','s09-check'],note='Hands up for A, B or C. The check stands alone: its subject is its three equations. Listen for "bubbles mean redox".'),
  dict(show='s09-ans',cls={'s09-a':'right','s09-check':'done'},note=ans_note('A','HCl gives H⁺ to the OH⁻ of NaOH, and water forms.',[('B','Zn + 2HCl → ZnCl₂ + H₂','zinc does not take H⁺; it gives electrons: that is redox.'),('C','AgNO₃ + NaCl → AgCl + NaNO₃','no H⁺ moves; a solid forms: precipitation.')]))]))
# ---------- 10 oxidation numbers (wide; the rule first, for the tool)
RULES = ['An element alone is 0: Cu, O<sub>2</sub>, Cl<sub>2</sub>.',f'A monatomic ion equals its charge: {NAP} is +1.','In compounds: F −1; O −2 (−1 in a peroxide); H +1 (−1 with a metal).','The numbers add up to the charge.']
rulel = ''.join(f'<li><span class="k">{k+1}.</span><span>{t}</span></li>' for k, t in enumerate(RULES))
CHIPS = ['1. elements 0','2. monatomic ions: their charge','3. F −1, O −2, H +1','4. then the sum']
def rchips(i, lab='rules', tag='Rules, in order', extra=''):
    ch = ''.join(f'<span class="chip"><span>{c}</span></span>' for c in CHIPS)
    return f'      <div class="card rchips" id="{i}" data-label="{lab}"><p class="tag">{tag}</p>{extra}<p class="chips">{ch}</p></div>'
S.append(slide('s10','t-concept wide','Oxidation numbers','Oxidation numbers','Reading §6.3.2',f'''{cover('s10-cv',bigcard('s10-c0',f'Unit 4 showed a sodium atom giving an electron to a chlorine atom. Sodium became {NAP}. Chlorine became {CLM}.','Unit 4')+bigcard('s10-c1','Chemists keep track of electrons with numbers. An oxidation number is not a real charge. It is written sign first, such as +2, −1 or 0.','bookkeeping'),'electrons')}
{cover('s10-cr',f'<div class="card rule reg ordc" id="s10-rule" data-label="rule"><p class="tag">Rules, in order</p><ol class="steps ord">{rulel}</ol></div>'+bigcard('s10-dis','If two rules disagree, use the earlier rule.','the earlier rule'),'rules','pcover acc')}
    {sim('s10-sim','oxNum','The nitrate ion, NO₃⁻, with its oxidation numbers found one rule at a time; then the sulfate ion.')}
{band('s10-row','b1',[('s10-p0',f'NO<sub>3</sub><sup>−</sup>: find the number of N.','nitrate'),('s10-p1','Which rule gives a number first?','predict'),('s10-p2','Rule 3: each O is −2.','answer'),
  ('s10-p3','Rule 4: N + 3(−2) = −1.','rule 4'),('s10-p4','So N is +5. Check: +5 + 3(−2) = −1.','N')])}
    <div class="sidecol col acc" id="s10-side">
{rchips('s10-rs')}
{check('s10',f'What is the oxidation number of S in the sulfate ion, SO<sub>4</sub><sup>2−</sup>?',['+8','−2','+6'],False,'C. 4 O make −8. S + (−8) = −2, so S is +6.','C',
  ['+8 makes the sum 0. The ion\'s charge is 2−.','−2 is the whole ion\'s charge, not S\'s number.','Right. S + 4(−2) = −2.'])}
    </div>''',
 'The reading\'s §6.3.2: an oxidation number is a "bookkeeping charge": the charge an atom would have if each shared electron belonged to one atom. "Oxidation state" is another name for it. Unit 4 (Lesson 4.1) showed sodium giving an electron to chlorine. '
 'The rules in order are the reading\'s; rule 3\'s two exceptions (a peroxide, H with a metal) are slide 11. The side column keeps the rules as four chips, the reading\'s review line (slide 13). '
 'The reading\'s Watch is the nitrate ion: O is −2 by rule 3; N + 3(−2) = −1, so N is +5. The check is u63-s4.',
 [dict(show=['s10-cv','s10-c0'],note='Unit 4 showed a sodium atom giving an electron to a chlorine atom. Sodium became Na⁺; chlorine became Cl⁻.'),
  dict(hide='s10-c0',show='s10-c1',note='Chemists keep track of electrons with numbers. An oxidation number is not a real charge: it is bookkeeping. Read "+2" as "plus two": the sign comes first.'),
  dict(hide='s10-cv',show=['s10-cr','s10-rule'],note='The rule first, for the tool: the four rules, in order. Read each rule; students copy them.'),
  dict(show='s10-dis',note='If two rules disagree, use the earlier rule. Rule 3 has exceptions: slide 11.'),
  dict(hide='s10-cr',show=['s10-sim','s10-row','s10-p0','s10-side','s10-rs'],stage='s10-sim:no3/f',focus='s10-sim',note='The reading\'s Watch: the nitrate ion, NO₃⁻. Find the number of N. The chips in the column are the four rules, in order.'),
  dict(hide='s10-p0',show='s10-p1',note='Prediction: which rule gives a number first? Hands up for 1 to 4.'),
  dict(hide='s10-p1',show='s10-p2',stage='s10-sim:no3/O',note='Rule 3: each O is −2. The prediction\'s answer: rule 3.'),
  dict(hide='s10-p2',show='s10-p3',stage='s10-sim:no3/sum',note='Rule 4: the numbers add up to the charge. N + 3(−2) = −1.'),
  dict(hide='s10-p3',show='s10-p4',stage='s10-sim:no3/N',note='So N is +5. Check: +5 + 3(−2) = −1.'),
  dict(hide='s10-row',show='s10-check',stage='s10-sim:so4/f',note='Hands up for A, B or C. The sulfate ion alone; no numbers.'),
  dict(show='s10-ans',stage='s10-sim:so4/S',cls={'s10-c':'right','s10-check':'done'},note=ans_note('C','4 O make −8; S + (−8) = −2, so S is +6.',[('A','+8','+8 makes the sum 0; the ion\'s charge is 2−.'),('B','−2','−2 is the whole ion\'s charge, not S\'s number.')]))]))
# ---------- 11 using the rules (wide; the rule first)
S.append(slide('s11','t-concept wide','Using the rules','Oxidation numbers','Reading §6.3.2',f'''{cover('s11-cv','<div class="card rule reg" id="s11-rc" data-label="rule"><p class="tag">Rule</p><p class="big">An oxidation number is for one atom. Not the whole formula.</p></div>','rule')}
    {sim('s11-sim','oxNum','Copper(II) nitrate with its oxidation numbers; then hydrogen peroxide, a peroxide; then sodium hydride; then rust, iron(III) oxide.')}
{band('s11-row','b1',[('s11-p0','In copper(II) nitrate, Cu(NO<sub>3</sub>)<sub>2</sub>, copper is +2.','copper(II) nitrate'),('s11-p1',f'Hydrogen peroxide, {H2O2}: is each O −2?','predict'),
  ('s11-p2','A peroxide: each O is −1. The two H make +2.','answer'),('s11-p3','In sodium hydride, NaH, hydrogen is bonded to a metal. So it is −1.','hydride')])}
    <div class="sidecol col acc" id="s11-side">
{card('s11-rule','Rule','An oxidation number is for one atom. Not the whole formula.','rule','rule reg')}
{card('s11-cn','Each nitrate ion','Each nitrate ion keeps its numbers: N is +5 and O is −2.','nitrate')}
{card('s11-c1','O is not always −2',f'O is not always −2: −1 in a peroxide, 0 in {O2}.','O')}
{check('s11',f'What is the oxidation number of iron in rust, {F("Fe2O3")}?',['+6','+3','+2'],False,'B. Three O atoms make −6. So the two Fe atoms make +6 together. Each Fe atom is +3.','B',
  ['+6 is both Fe together. Divide by 2.','Right. Each Fe is +3.','2(+2) + 3(−2) = −2, not 0.'])}
    </div>''',
 'The reading\'s §6.3.2: "An ionic compound has no molecules, but the rules still apply to one formula unit." Copper(II) nitrate: the Roman numeral says copper is +2; each nitrate ion keeps N +5 and O −2 (slide 10). '
 'Rule 3\'s exceptions: O is −1 in a peroxide (H₂O₂) and 0 in the element O₂ (rule 1 comes first); H is −1 bonded to a metal (NaH). The misconception "oxygen is always −2" (the item bank\'s r8 is the H₂O₂ frame). '
 'The reading\'s own Fe₂O₃ paragraph is the answer: three O make −6, so the two Fe make +6 together, and each Fe is +3. The check is u63-s5.',
 [dict(show=['s11-cv','s11-rc'],note='The rule first: an oxidation number is for one atom, not the whole formula. Students copy it.'),
  dict(hide='s11-cv',show=['s11-sim','s11-row','s11-p0','s11-side','s11-rule','s11-cn'],stage='s11-sim:cuno3',focus='s11-sim',note='Copper(II) nitrate, Cu(NO₃)₂: the Roman numeral says copper is +2. Each nitrate ion keeps its numbers: N +5 and O −2. The bracket: one formula unit.'),
  dict(hide=['s11-p0','s11-cn'],show='s11-p1',stage='s11-sim:h2o2/f',note='Prediction: hydrogen peroxide, H₂O₂. Is each O −2? Hands up for yes, then no. Listen for "oxygen is always −2".'),
  dict(hide='s11-p1',show='s11-p2',stage='s11-sim:h2o2/O',note='A peroxide: each O is −1. The two H make +2, so the two O make −2 together. The prediction\'s answer: no.'),
  dict(hide='s11-p2',show='s11-p3',stage='s11-sim:nah',note='Sodium hydride, NaH: hydrogen is bonded to a metal, so it is −1. Na is +1 by rule 2\'s idea: the sum is 0.'),
  dict(show='s11-c1',note='O is not always −2: −1 in a peroxide, 0 in O₂. Rule 1 comes before rule 3.'),
  dict(hide=['s11-row','s11-c1'],show='s11-check',stage='s11-sim:fe2o3/f',note='Hands up for A, B or C. Rust, Fe₂O₃, alone; no numbers.'),
  dict(show='s11-ans',stage='s11-sim:fe2o3/each',cls={'s11-b':'right','s11-check':'done'},note=ans_note('B','three O atoms make −6, so the two Fe atoms make +6 together; each Fe atom is +3.',[('A','+6','+6 is both Fe together; divide by 2.'),('C','+2','2(+2) + 3(−2) = −2, not 0.')]))]))
# ---------- 12 your turn: oxidation numbers (wide)
S.append(slide('s12','t-concept wide','Your turn: oxidation numbers','Oxidation numbers','Reading §6.3.2',f'''    {sim('s12-sim','oxNum','The carbonate ion with its oxidation numbers found one rule at a time; then sulfuric acid; then ammonia.')}
{band('s12-row','b1',[('s12-p0',f'{CO32}: find C. Which rule first?','carbonate'),('s12-p1','Rule 3: each O is −2.','answer'),('s12-p2','Rule 4: C + 3(−2) = −2.','rule 4'),
  ('s12-p3','C is +4. The sum is −2, not 0.','C'),('s12-p4','Find S in sulfuric acid, H<sub>2</sub>SO<sub>4</sub>. Write it in your notebook.','you do'),('s12-p5','2(+1) + S + 4(−2) = 0. S is +6.','S')])}
    <div class="sidecol col acc" id="s12-side">
{rchips('s12-we','we do','We do',extra='<p>Say each step before the press.</p>')}
      <div class="qrow" id="s12-yq" data-label="you do 60 s"><div class="card" data-zoom="none"><p class="tag">You do</p><p>Work alone.</p></div><div class="timer"></div></div>
{check('s12',f'What is the oxidation number of N in ammonia, NH<sub>3</sub>?',['−3','+3','0'],False,'A. 3 H at +1 make +3, so N is −3.','A',
  ['Right. N + 3(+1) = 0.','The sign is reversed. The sum must be 0.','N is 0 only in the element, N₂.'])}
    </div>''',
 'The we do is the reading\'s Finish it: the carbonate ion, CO₃²⁻ (O −2 by rule 3; C + 3(−2) = −2, so C is +4). Students say each step before the press. The reading\'s hint: "Type a minus sign for a negative number. The sum is −2, not 0." '
 'The reading\'s wrong-step line (weMsg): check the sum against the ion\'s charge. The you do is the reading\'s On your own: sulfuric acid, H₂SO₄ (2(+1) + S + 4(−2) = 0, so S is +6). The check is u63-r7.',
 [dict(show=['s12-sim','s12-row','s12-p0','s12-side','s12-we'],stage='s12-sim:co3/f',focus='s12-sim',note='We do: the carbonate ion, CO₃²⁻. Students say each step before the press. Which rule first? Rule 3.'),
  dict(hide='s12-p0',show='s12-p1',stage='s12-sim:co3/O',note='Rule 3: each O is −2.'),
  dict(hide='s12-p1',show='s12-p2',stage='s12-sim:co3/sum',note='Rule 4: the numbers add up to the charge. C + 3(−2) = −2.'),
  dict(hide='s12-p2',show='s12-p3',stage='s12-sim:co3/C',note='C is +4. The sum is −2, not 0: the ion\'s charge. The reading\'s hint: type a minus sign for a negative number.'),
  dict(hide='s12-p3',show=['s12-p4','s12-yq'],stage='s12-sim:h2so4/f',timer=60,note='You do: find S in sulfuric acid, H₂SO₄. Sixty seconds in the notebook, alone.'),
  dict(hide='s12-p4',show='s12-p5',stage='s12-sim:h2so4/S',note='2(+1) + S + 4(−2) = 0, so S is +6. Hands up if you found +6.'),
  dict(hide=['s12-row','s12-yq'],show='s12-check',stage='s12-sim:nh3/f',note='Hands up for A, B or C. Ammonia, NH₃, alone; no numbers.'),
  dict(show='s12-ans',stage='s12-sim:nh3/N',cls={'s12-a':'right','s12-check':'done'},note=ans_note('A','3 H at +1 make +3, so N is −3: N + 3(+1) = 0.',[('B','+3','the sign is reversed; the sum must be 0.'),('C','0','N is 0 only in the element, N₂.')]))]))
# ---------- 13 one picture
SUM = [('Precipitation','dissolved ions meet and form a solid','a cloudy solid; (s) in the equation','AgNO<sub>3</sub> + NaCl → AgCl + NaNO<sub>3</sub>'),
       ('Acid-base',f'{HP}, from an acid to a base','water or a gas often forms; a salt forms',f'HCl + NaOH → NaCl + {H2O}')]
srows = ''.join(f'      <p class="rh"><span data-b="s13-r{k+1}" data-label="{t.lower()}">{t}</span></p>\n' + ''.join(f'      <p class="cell slot lbl"><span data-b="s13-r{k+1}">{c}</span></p>\n' for c in (m, e, x)) for k, (t, m, e, x) in enumerate(SUM))
SCHIPS = ['elements 0','monatomic ions: their charge','F −1, O −2, H +1','then the sum']
S.append(slide('s13','t-summary tfill','One picture: what moves, and how to count','Summary','Reading Review',f'''    <div class="g3 sum4" id="s13-sum">
      <p class="rh">Kind</p>
      <div class="colh"><p>What moves</p></div>
      <div class="colh"><p>Evidence</p></div>
      <div class="colh"><p>Example</p></div>
{srows}    </div>
    <div class="acc s3b">
      <div class="rstrip" id="s13-rs" data-label="the rules" data-zoom="strip"><p class="lbl">Oxidation numbers, in order</p><p class="chips">{''.join(f'<span class="chip"><span>{c}</span></span>' for c in SCHIPS)}</p></div>
      <p class="line" id="s13-thread" data-label="the thread">Follow what moves.</p>
      <div class="qrow" id="s13-w" data-label="write 90 s"><div><ol class="frames"><li>In {GAP}, {GAP} moves. The evidence is {GAP}.</li></ol><p class="bank"><b>Word bank:</b> <span>precipitate</span> <span>acid</span> <span>base</span> <span>salt</span> <span>{HP}</span> <span>oxidation number</span></p></div><div class="timer"></div></div>
    </div>''',
 'One picture closes period 1: the reading\'s review table, its first two rows (precipitation, acid-base); its third row, redox, is period 2\'s (slides 15 to 18; slide 18 closes with the reading\'s box, which sorts all three). '
 'The rules strip is the reading\'s review line for 6.3.2, as a label line and four chips. Each column and the rules strip are zoom units. Period 1 ends here: collect three notebooks.',
 [dict(show='s13-r1',note='Ask: what can move in a reaction? The first row: precipitation. Dissolved ions meet and form a solid; the evidence is a cloudy solid, or (s) in the equation. Example: silver nitrate and sodium chloride (slide 7).'),
  dict(show='s13-r2',note='Acid-base: H⁺ moves from an acid to a base. Water or a gas often forms, and a salt forms. Example: HCl + NaOH (slide 8).'),
  dict(show='s13-rs',note='How to count: oxidation numbers, in order: elements 0; monatomic ions their charge; F −1, O −2, H +1; then the sum (slides 10 to 12).'),
  dict(show='s13-thread',note='The thread line, said together: follow what moves.'),
  dict(hide='s13-thread',show='s13-w',timer=90,note='Ninety seconds of writing with the frame and the word bank. End of period 1; collect three notebooks.')]))
# ---------- 14 warm-up
S.append(slide('s14','t-turn two','Warm-up','Warm-up','Reading §6.3.1 and §6.3.2',f'''    <div class="qrow">
      <div class="card"><p>Answer in your notebook.</p></div>
      <div class="timer"></div>
    </div>
    <table class="tbl fill wu" id="s14-tbl">
      <thead><tr><th>Question</th><th>Answer</th></tr></thead>
      <tbody>
        <tr><td>AgNO<sub>3</sub>(aq) + NaCl(aq) → AgCl(s) + NaNO<sub>3</sub>(aq): which product is the precipitate? How do you know?</td><td class="slot"><span data-b="s14-a1" data-label="answer 1">AgCl: it is marked (s), a solid from two solutions.</span></td></tr>
        <tr><td>In an acid-base reaction, what moves?</td><td class="slot"><span data-b="s14-a2" data-label="answer 2">{HP}, from the acid to the base.</span></td></tr>
        <tr><td>Find O in {H2O2} and H in NaH.</td><td class="slot"><span data-b="s14-a3" data-label="answer 3">O is −1: a peroxide. H is −1: bonded to a metal.</span></td></tr>
      </tbody>
    </table>''',
 'Period 2 starts here. The three questions retrieve period 1: the precipitate and its evidence (slide 7), what moves in an acid-base reaction (slide 8), and rule 3\'s two exceptions (slide 11).',
 [dict(note='Students read the three questions while you take attendance.'),
  dict(timer=90,label='timer 90 s',note='Ninety seconds. Students answer in the notebook.'),
  dict(show='s14-a1',note='AgCl: it is marked (s), a solid from two solutions. Listen for "it is a reactant coming back out".'),
  dict(show='s14-a2',note='H⁺, a hydrogen ion, from the acid to the base.'),
  dict(show='s14-a3',note='O is −1 in a peroxide; H is −1 bonded to a metal. Listen for "oxygen is always −2".')]))
# ---------- 15 redox: beaker 1 (wide; the rule first)
S.append(slide('s15','t-concept wide','Redox: beaker 1','Redox','Reading §6.3.3',f'''{cover('s15-cv','<div class="card rule reg" id="s15-rc" data-label="rule"><p class="tag">Key idea</p><p class="big">Oxidation is loss of electrons: the number goes up. Reduction is gain of electrons: the number goes down. A redox reaction is any reaction in which electrons move.</p></div>','key idea')}
    {sim('s15-sim','rxnScenes','A copper atom and two silver ions in 3D; the copper atom gives one electron to each silver ion; the copper ion moves into the solution and two silver atoms stay on the wire.')}
    {sim('s15-ox','oxNum','The equation of copper and silver nitrate with each oxidation number; copper and silver outlined where they change.',' pic')}
{band('s15-row','b5',[(f's15-p{k}',t,lab) for k,(t,lab) in enumerate([(f'A Cu atom on the wire and two {AGP} ions. The {NO3M} ions are not shown.','start'),('Which way will the electrons go?','predict'),('The Cu atom loses two electrons: it is oxidized.','break'),
  (f'Each {AGP} ion gains one electron: it is reduced.','move'),(f'The {CU2} ion moves into the solution. Two silver atoms stay on the wire.','form')])],[[mcap(MODEL)],[mcap(IONC)],[badge('s15-bd','agno3')],[capline('s15-cap')]])}
{band('s15-rowo','b2',[('s15-po','Copper: 0 → +2. Silver: +1 → 0. Nitrogen and oxygen do not change.','the numbers')],[[badge('s15-bdo','agno3')]])}
{band('s15-rowk','c1',[],[[badge('s15-bdk','agno3')]])}
    <div class="sidecol col acc" id="s15-side">
{card('s15-c1','Together','Oxidation and reduction always go together. If any number changes, it is redox.','together','rule reg')}
    </div>
{cover('s15-cq',check('s15','Which reaction is oxidation-reduction?',['AgNO<sub>3</sub> + NaCl → AgCl + NaNO<sub>3</sub>',f'HCl + NaOH → NaCl + {H2O}',f'2Mg + {O2} → 2MgO'],True,'C. Mg goes from 0 to +2. O goes from 0 to −2.','C',
  ['No number changes. The ions only trade partners.','No number changes: H +1, O −2. It is acid-base.','Right. Mg is oxidized, O is reduced.']),'check','pcover pchk')}''',
 'The reading\'s Key idea (§6.3.3) on the rule card, and its scene copper (OpenStax Chemistry 2e 17.1, Figure 17.2): Cu(s) + 2AgNO₃(aq) → Cu(NO₃)₂(aq) + 2Ag(s). Two Ag⁺ ions take the two electrons from one Cu atom; the blue of beaker 1 is Cu²⁺. '
 + SCALEN + ' (0.68 px per pm). ' + EH + ' The badges switch one key before the reading\'s labels: Cu²⁺ appears as the two e⁻ chips leave the copper atom. ' + SAFEN['agno3'] + ' '
 'The misconception "the copper atoms gain electrons". The item bank\'s r10 (silver is reduced) is the move caption. Slide 4\'s Q2 is answered here. '
 'Honors (notes only, never on screen, never assessed): Cu(s) + 2Ag⁺(aq) → Cu²⁺(aq) + 2Ag(s); nitrate is the spectator; the charge is +2 on each side. The check is u63-r11; it stands alone, as its subject is its options.',
 [dict(show=['s15-cv','s15-rc'],note='The rule first, the reading\'s Key idea: oxidation is loss of electrons, and the number goes up; reduction is gain of electrons, and the number goes down. A redox reaction is any reaction in which electrons move. Students copy it. ' + EH)] +
 scene_frames('s15', 'copper', ['A copper atom on the wire and two Ag⁺ ions in the solution; the NO₃⁻ ions are not shown. ' + SCALEN + ' ' + EH + ' The badge: silver nitrate stains skin; gloves and eye protection. ' + SAFEN['agno3'],
   'Prediction: which way will the electrons go? Hands up: from copper to silver, or from silver to copper. Recall slide 4\'s Q2.',
   'The Cu atom loses two electrons: it is oxidized. The two e⁻ chips leave it, and its badge becomes Cu²⁺.','Each Ag⁺ ion gains one electron: it is reduced. Listen for "the copper gains electrons".',
   'The Cu²⁺ ion moves into the solution: the blue. Two silver atoms stay on the wire: the gray crystals. The tally: Cu 1 | 1, Ag 2 | 2; the charge +2 | +2. The prediction\'s answer: from copper to silver.'], hide='s15-cv') +
 [dict(hide='s15-row',show=['s15-ox','s15-rowo','s15-po'],stage='s15-ox:cuag/ox',note='The whole equation with its oxidation numbers: copper 0 → +2, up, oxidized; silver +1 → 0, down, reduced. Nitrogen and oxygen do not change. The tally stays in the column.'),
  dict(hide=['s15-sim','s15-rowo'],show=['s15-rowk','s15-side','s15-c1'],note='Oxidation and reduction always happen together: the electrons copper loses are the ones silver gains. If any oxidation number changes, the reaction is redox.'),
  dict(hide=['s15-ox','s15-rowk','s15-side'],show=['s15-cq','s15-check'],note='Hands up for A, B or C. The check stands alone: its subject is its three equations.'),
  dict(show='s15-ans',cls={'s15-c':'right','s15-check':'done'},note=ans_note('C','Mg goes from 0 to +2 (oxidized), and O goes from 0 to −2 (reduced).',[('A','AgNO₃ + NaCl → AgCl + NaNO₃','no number changes; the ions only trade partners.'),('B','HCl + NaOH → NaCl + H₂O','no number changes: H +1, O −2; it is acid-base.')]))]))
# ---------- 16 chlorine takes bromide's electron
S.append(slide('s16','t-concept wide','Chlorine takes bromide\'s electron','Redox','Reading §6.3.3',f'''    {sim('s16-sim','rxnScenes','One chlorine molecule beside potassium and bromide ions in 3D; the Cl–Cl bond breaks, each bromide ion gives one electron to a chlorine atom, chlorine takes the place of bromide and the bromine atoms pair up.')}
    {sim('s16-ox','oxNum','The equation of chlorine and potassium bromide, then each oxidation number with bromine and chlorine outlined where they change.',' over')}
{scene_band('s16','b4','c3',[(f'{CL2} meets KBr, dissolved as {KP} and {BRM} ions.','start'),('Which atom will give an electron?','predict'),('The Cl–Cl bond breaks.','break'),
  (f'Each {BRM} ion gives one electron to a Cl atom. Cl takes the place of Br.','move'),(f'The Br atoms pair up as {BR2}. {KP} did not change.','form')],[[mcap(MODEL)],[mcap(IONC)],[badge('s16-bd','sim'),capline('s16-cap')]],[[mcap(MODEL)],[mcap(IONC)],[badge('s16-bdc','sim'),capline('s16-capc')]])}
    <div class="sidecol col acc" id="s16-side">
{card('s16-c1','Unit 3','You met this redox reaction in Unit 3, Lesson 3.3. Chlorine water freed bromine from potassium bromide.','Unit 3')}
{check('s16',f'In {CL2} + 2KBr → 2KCl + {BR2}, which atom is oxidized?',[f'Chlorine: 0 in {CL2} to −1 in KCl',f'Bromine: −1 in KBr to 0 in {BR2}','Potassium'],True,f'B. Each {BRM} ion loses one electron. Chlorine gains it and is reduced.','B',
  ['Chlorine\'s number goes down, so chlorine is reduced.','Right. Bromine\'s number goes up: it is oxidized.','K stays +1 on both sides.'])}
    </div>''',
 'The reading\'s scene halogen (§6.3.3; 6.2\'s scene): Cl₂ + 2KBr → 2KCl + Br₂. ' + SCALEN + ' (0.48 px per pm). ' + EH + ' ' + SAFEN['sim'] + ' '
 'Unit 3 (Lesson 3.3) called it a displacement, shown by video only; Lesson 6.2 called it single replacement. The check is u63-s6; its subject was shown with its badge earlier on this slide, so the check frames carry none.',
 scene_frames('s16', 'halogen', ['One Cl₂ molecule meets KBr, dissolved as K⁺ and Br⁻ ions. ' + SCALEN + ' ' + EH + ' The badge: simulation only. ' + SAFEN['sim'],
   'Prediction: which atom will give an electron? Hands up: chlorine, bromine or potassium.',
   'The Cl–Cl bond breaks.','Each Br⁻ ion gives one electron to a Cl atom. Cl takes the place of Br beside the K⁺ ions.',
   'The Br atoms pair up as Br₂. K⁺ did not change. The tally: Cl 2 | 2, K 2 | 2, Br 2 | 2; the charge stays 0. The prediction\'s answer: bromine.']) +
 [dict(hide='s16-row',show=['s16-rowc','s16-side','s16-c1'],note='You met this redox reaction in Unit 3, Lesson 3.3: chlorine water freed bromine from potassium bromide (shown by video only). Lesson 6.2 called it single replacement.'),
  dict(hide=['s16-sim','s16-rowc','s16-c1'],show=['s16-ox','s16-check'],stage='s16-ox:halogen/eq',note='Hands up for A, B or C. The equation alone; no numbers.'),
  dict(show='s16-ans',stage='s16-ox:halogen/ox',cls={'s16-b':'right','s16-check':'done'},note=ans_note('B','bromine goes from −1 in KBr to 0 in Br₂: each Br⁻ ion loses one electron. Chlorine gains it and is reduced.',[('A','chlorine','chlorine\'s number goes down, so chlorine is reduced.'),('C','potassium','K stays +1 on both sides.')]))]))
# ---------- 17 redox all around
S.append(slide('s17','t-concept wide','Redox all around','Redox','Reading §6.3.3',f'''    {sim('s17-sim','rxnScenes','Two magnesium atoms and one O₂ molecule in 3D; the O=O bond breaks, each magnesium atom gives two electrons to an oxygen atom, and two formula units of MgO form.')}
    {sim('s17-ox','oxNum','The equation of burning magnesium with each oxidation number.',' pic')}
    {sim('s17-eq','oxNum','The equations of methane burning, zinc in hydrochloric acid and silver nitrate with sodium chloride, each with its oxidation numbers; then sodium and chlorine.',' over')}
{band('s17-row','b5',[(f's17-p{k}',t,lab) for k,(t,lab) in enumerate([(f'Two magnesium atoms and one {O2} molecule.','start'),('Which atoms will give electrons?','predict'),('The O=O bond breaks.','break'),
  ('Each Mg atom gives two electrons to an O atom.','move'),(f'{MG2} and {O2M} ions, 211&nbsp;pm apart, make two formula units of MgO.','form')])],[[mcap(MODEL)],[mcap(SOLC,'s17-sol')],[badge('s17-bd','mg')],[capline('s17-cap')]])}
{band('s17-rowo','b2',[('s17-po','Mg: 0 → +2, oxidized. O: 0 → −2, reduced.','the numbers')],[[badge('s17-bdo','mg')]])}
{band('s17-rowa','b3',[('s17-pa','The double replacements in this lesson are not redox. The ions only change partners.','not redox')],[[badge('s17-bda','agno3')]])}
    <div class="sidecol col acc" id="s17-side">
      <div class="card" id="s17-c1" data-label="combustion"><p class="tag">Combustion</p><p>Every combustion is redox too. Carbon is −4 in methane and +4 in carbon dioxide.</p>{badge('s17-c1b','fuel','side')}</div>
      <div class="card" id="s17-c2" data-label="single replacement"><p class="tag">Single replacement</p><p>Every single replacement is redox. A lone element, at 0, goes into a compound.</p>{badge('s17-c2b','zn','side')}</div>
{check('s17',f'Sodium burns in chlorine: 2Na + {CL2} → 2NaCl. Which kind is it?',['Oxidation-reduction','Precipitation: NaCl is a solid.','Acid-base: a salt forms.'],True,'A. Na goes from 0 to +1. Cl goes from 0 to −1.','A',
  ['Right. Electrons move from Na to Cl.','No solutions are mixed. Numbers change: redox.','No acid gives H⁺. Numbers change: redox.'])}
    </div>''',
 'The reading\'s scene mgo (§6.3.3; the 6.1 reading\'s scene): 2Mg + O₂ → 2MgO; the Mg²⁺ and O²⁻ ions stand 211 pm apart, as in the crystal. ' + SCALEN + ' (0.79 px per pm). ' + EH + ' '
 'The reading\'s full safety box: "Burning magnesium is a teacher demonstration only. Its light can harm the eyes. Zinc and hydrochloric acid make hydrogen gas: no flames nearby, and wear eye protection." ' + SAFEN['fuel'] + ' '
 'Lesson 6.2 sorted burning magnesium as synthesis and zinc in acid as single replacement: the same reactions carry a second label here (the blueprint: "combustion and single replacement are always redox"; "a double replacement is usually precipitation or acid-base"). '
 'Sodium burning in chlorine is not a class activity: the check\'s equation has no safety line in the reading, so it carries no badge. The check is u63-s8.',
 scene_frames('s17', 'mgo', ['Two magnesium atoms and one O₂ molecule. ' + SCALEN + ' ' + EH + ' The badge: a teacher demonstration only; do not stare at the light. ' + SAFEN['mg'],
   'Prediction: which atoms will give electrons? Hands up: magnesium or oxygen.',
   'The O=O bond breaks.','Each Mg atom gives two electrons to an O atom. Read the captions: one formula unit stands for a whole crystal; atom colors show the element, not the charge.',
   'Mg²⁺ and O²⁻ ions, 211 pm apart as in the MgO crystal, make two formula units of MgO. The tally: Mg 2 | 2, O 2 | 2. The prediction\'s answer: magnesium.'], move_show=('s17-sol','s17-cap')) +
 [dict(hide='s17-row',show=['s17-ox','s17-rowo','s17-po'],stage='s17-ox:mgo/ox',note='The equation with its oxidation numbers: Mg 0 → +2, oxidized; O 0 → −2, reduced. Burning magnesium is redox.'),
  dict(hide=['s17-sim','s17-ox','s17-rowo'],show=['s17-eq','s17-side','s17-c1'],stage='s17-eq:ch4/ox',note='Every combustion is redox too: carbon is −4 in methane and +4 in carbon dioxide; oxygen goes from 0 to −2. The badge: fuels burn only in a lab burner or a teacher demonstration. ' + SAFEN['fuel']),
  dict(show='s17-c2',stage='s17-eq:znhcl/ox',note='Every single replacement is redox: a lone element, at 0, goes into a compound. Zinc 0 → +2; hydrogen +1 → 0. Zinc in acid fizzes too, and here electrons move. The badge: hydrogen forms. ' + SAFEN['zn']),
  dict(hide=['s17-side','s17-c1','s17-c2'],show=['s17-rowa','s17-pa'],stage='s17-eq:agcl/ox',note='The double replacements in this lesson are not redox: no number changes; the ions only change partners. The badge: silver nitrate. A double replacement is usually precipitation or acid-base. ' + SAFEN['agno3']),
  dict(hide='s17-rowa',show=['s17-side','s17-check'],stage='s17-eq:na/eq',note='Hands up for A, B or C. Sodium burns in chlorine: the equation alone. Not a class activity.'),
  dict(show='s17-ans',stage='s17-eq:na/ox',cls={'s17-a':'right','s17-check':'done'},note=ans_note('A','Na goes from 0 to +1 and Cl goes from 0 to −1: electrons move from Na to Cl.',[('B','precipitation','no solutions are mixed; numbers change: redox.'),('C','acid-base','no acid gives H⁺; numbers change: redox.')]))]))
# ---------- 18 telling the three apart (wide; the rule first)
RULE18 = ['Check the oxidation numbers first. If any number changes, it is redox.',f'If not, look for {HP} moving from an acid to a base.','If none moves, look for a solid forming from two solutions.']
BOXT = f'''<table class="tbl box2" id="s18-tbl"><thead><tr><th>Oxidation numbers</th><th>{HP} moves: acid-base</th><th>Solid from two solutions: precipitation</th><th>Neither</th></tr></thead>
        <tbody><tr><td>Change: redox</td><td colspan="3">Cu + 2AgNO<sub>3</sub>, {CL2} + 2KBr, 2Mg + {O2}, {CH4} + 2{O2}, Zn + 2HCl</td></tr>
        <tr><td>No change</td><td>HCl + NaOH, baking soda and vinegar</td><td>AgNO<sub>3</sub> + NaCl, {F("CaCl2")} + {F("Na2CO3")}</td><td>2LiOH + {CO2}, {F("CaCO3")} → CaO + {CO2}</td></tr></tbody></table>'''
S.append(slide('s18','t-concept wide','Telling the three apart','Three kinds','Reading §6.3.3',f'''{cover('s18-cv','<div class="card rule reg" id="s18-rc" data-label="rule"><p class="tag">Rule: ask in order</p>' + ''.join(f'<p class="big">{t}</p>' for t in RULE18) + '</div>','rule')}
    {sim('s18-sim','sortKinds','A ladder of three questions under an equation, each answered yes or no in order; the result line names the kind.')}
{band('s18-row','b1',[('s18-p0','Zn + 2HCl: ask in order.','zinc in acid'),('s18-p1','Which question will say yes first?','predict'),('s18-p2','Question 1: yes. It is redox.','answer'),
  ('s18-p3','HCl + NaOH: ask in order.','acid and base'),('s18-p4','Question 1: no number changes.','question 1'),('s18-p5','Question 2: yes. It is acid-base.','question 2'),
  ('s18-p6','Spacecraft remove carbon dioxide with lithium hydroxide.','lithium hydroxide'),('s18-p7','Every answer is no. Some reactions fit none of the three.','none')])}
{cover('s18-cb',f'<div class="card boxc" id="s18-box" data-label="the two questions"><p class="tag">Two questions sort the reactions in this lesson</p>{BOXT}<p class="boxl">Read down the first column, then across.</p></div><div class="card" id="s18-two" data-label="two labels"><p class="tag">Two labels</p><p>One reaction can carry two labels. Zn + 2HCl is single replacement and redox.</p>{badge("s18-twob","zn","side")}</div>','the two questions')}
    <div class="sidecol col acc" id="s18-side">
{check('s18','Baking soda and vinegar fizz. Is it oxidation-reduction?',['Yes, because a gas forms.','No. Every oxidation number stays the same: it is acid-base.','Yes, because carbon moves into a new compound.'],True,f'B. Only {HP} moves.','B',
  ['A gas can form with no electron transfer.','Right. The acid gives H⁺: acid-base.','C is +4 in HCO₃⁻ and +4 in CO₂.'])}
    </div>''',
 'The reading\'s paragraph (§6.3.3) on the rule card: check the oxidation numbers first; if any number changes, it is redox; if not, look for H⁺ moving from an acid to a base; if there is none, look for a solid forming from two solutions. '
 'The ladder is the reading\'s class sorter, asked in order; every answer is computed from the oxidation numbers. The reading\'s box "Two questions sort the reactions in this lesson" is frame 10 (call 7). '
 'The item bank\'s r12 (LiOH and CO₂ is none of the three) is the lithium hydroxide frames. ' + SAFEN['lioh'] + ' The case file\'s File 2 asks the same of the scrubber and the Sabatier reaction (not on the slide). '
 'The two-labels card uses zinc, which slides 17 and 18 showed, so checkpoint 3 (slide 23) asks the blueprint\'s own example, Mg + 2HCl, as a transfer. ' + SAFEN['zn'] + ' The sorter ladder carries no badge (plan section 7). '
 'The misconception "a reaction has only one correct label". The blueprint: "a double replacement is usually precipitation or acid-base". The check is u63-s7.',
 [dict(show=['s18-cv','s18-rc'],note='The rule first, the reading\'s paragraph: check the oxidation numbers first; if any number changes, it is redox. If not, look for H⁺ moving from an acid to a base. If none moves, look for a solid forming from two solutions. Students copy the three questions.'),
  dict(hide='s18-cv',show=['s18-sim','s18-row','s18-p0'],stage='s18-sim:zn',focus='s18-sim',note='Zinc in hydrochloric acid: Zn + 2HCl → ZnCl₂ + H₂. Ask the questions in order.'),
  dict(hide='s18-p0',show='s18-p1',note='Prediction: which question will say yes first? Hands up for 1, 2 or 3. Listen for "question 2: there is an acid".'),
  dict(hide='s18-p1',show='s18-p2',stage='s18-sim:zn/q1',note='Question 1: yes. Zn 0 → +2, H +1 → 0. It is redox; stop here. The prediction\'s answer: question 1.'),
  dict(hide='s18-p2',show='s18-p3',stage='s18-sim:neut',note='Hydrochloric acid and sodium hydroxide: HCl + NaOH → NaCl + H₂O. Ask in order.'),
  dict(hide='s18-p3',show='s18-p4',stage='s18-sim:neut/q1',note='Question 1: no number changes. H stays +1, O −2, Na +1, Cl −1.'),
  dict(hide='s18-p4',show='s18-p5',stage='s18-sim:neut/q2',note='Question 2: yes. HCl gives H⁺ to the OH⁻. It is acid-base.'),
  dict(hide='s18-p5',show='s18-p6',stage='s18-sim:lioh',note='Spacecraft remove carbon dioxide with lithium hydroxide: 2LiOH + CO₂ → Li₂CO₃ + H₂O. ' + SAFEN['lioh']),
  dict(hide='s18-p6',show='s18-p7',stage='s18-sim:lioh/all',note='Every answer is no: no number changes, CO₂ has no H⁺ to give, no solutions are mixed. Some reactions fit none of the three; then describe what happens.'),
  dict(hide=['s18-sim','s18-row'],show=['s18-cb','s18-box'],note='The reading\'s box: two questions sort the reactions in this lesson. Read down the first column (do the numbers change?), then across (does H⁺ move, does a solid form from two solutions, or neither?).'),
  dict(show='s18-two',note='One reaction can carry two labels: Zn + 2HCl is single replacement (Lesson 6.2) and redox. Listen for "a reaction has only one correct label". The badge: hydrogen forms.'),
  dict(hide='s18-cb',show=['s18-sim','s18-side','s18-check'],stage='s18-sim:s7',note='Hands up for A, B or C. The ladder with the vinegar equation; nothing answered.'),
  dict(show='s18-ans',stage='s18-sim:s7/ans',cls={'s18-b':'right','s18-check':'done'},note=ans_note('B','every oxidation number stays the same; only an H⁺ moves: acid-base.',[('A','yes, because a gas forms','a gas can form with no electron transfer.'),('C','yes, because carbon moves into a new compound','C is +4 in HCO₃⁻ and +4 in CO₂.')]))]))
# ---------- 19 name what moves: I do, we do, you do (t-example: the picture left, an accumulating column right; 6.2's slide 19)
STEPS = ['Write each oxidation number.','A number changes? Name what is oxidized and reduced.',f'No change? Look for {HP} moving.',f'No {HP}? Look for a solid from two solutions.','No solid either? None of the three.']
S.append(slide('s19','t-example w58','Name what moves: I do, we do, you do','Practice','Reading §6.3.2 and §6.3.3',f'''    <div class="leftcol"><div class="stack">
      {sim('s19-sim','oxNum','Zinc in copper(II) sulfate with each oxidation number; then copper(II) sulfate and sodium hydroxide, where no number changes.')}
    </div><div class="srow ex">{badge('s19-bd','naoh')}</div></div>
    <div class="col acc">
      <div class="card stepscard" id="s19-steps" data-label="steps"><p class="tag">Steps</p><ol class="steps">
''' + '\n'.join(f'        <li><span class="k">{k+1}.</span><span>{b}</span></li>' for k, b in enumerate(STEPS)) + f'''</ol></div>
      <div class="card ido" id="s19-i" data-label="I do"><p class="tag">I do: zinc in copper(II) sulfate</p><ol class="isteps">
        <li id="s19-i1" data-label="I do: equation">Zn + CuSO<sub>4</sub> → ZnSO<sub>4</sub> + Cu.</li>
        <li id="s19-i2" data-label="I do: numbers">Zn 0 → +2: oxidized. Cu +2 → 0: reduced. It is redox.</li></ol></div>
{card('s19-sr','Also','It is also single replacement, as in Lesson 6.2.','also')}
      <div class="card ido" id="s19-w" data-label="we do"><p class="tag">We do: copper(II) sulfate and sodium hydroxide</p><ol class="isteps">
        <li id="s19-w1" data-label="we do: equation">CuSO<sub>4</sub> + 2NaOH → Cu(OH)<sub>2</sub>(s) + Na<sub>2</sub>SO<sub>4</sub>.</li>
        <li id="s19-w2" data-label="we do: kind">No number changes. No {HP} moves. A pale blue solid forms: precipitation.</li></ol></div>
      <div class="qrow" id="s19-yq" data-label="you do"><div class="card" data-zoom="none"><p><b>You do:</b> three tasks.</p></div><div class="timer"></div></div>
      <table class="tbl compact yd ydstack" id="s19-yd" data-label="you do table"><tbody>
        <tr><td><span class="yq">1. Find each number in NH<sub>3</sub> + HCl → NH<sub>4</sub>Cl. Which kind is it?</span><span class="slot ya" data-b="s19-a1" data-label="answer 1">N stays −3. HCl gives {HP} to NH<sub>3</sub>: acid-base.</span></td></tr>
        <tr><td><span class="yq">2. AgNO<sub>3</sub>(aq) + KI(aq) → AgI(s) + KNO<sub>3</sub>(aq): which kind? What is the evidence?</span>{badge('s19-bdy','agno3','yd')}<span class="slot ya" data-b="s19-a2" data-label="answer 2">A pale yellow solid forms from two solutions: precipitation.</span></td></tr>
        <tr><td><span class="yq">3. {F("CaCO3")}(s) → CaO(s) + {CO2}(g): which kind, if any?</span><span class="slot ya" data-b="s19-a3" data-label="answer 3">Ca +2, C +4 and O −2 stay. No {HP} moves. No solutions are mixed: none of the three.</span></td></tr>
      </tbody></table>
    </div>''',
 'The I do is the reading\'s equation list (OXE): zinc in copper(II) sulfate, Zn + CuSO₄ → ZnSO₄ + Cu (Zn 0 → +2, oxidized; Cu +2 → 0, reduced). It is also single replacement (Lesson 6.2). An equation with no safety line: no badge. '
 'The we do is the reading\'s §6.3.1 equation and its sorter line "NaOH is a base, but no H⁺ moves here": CuSO₄ + 2NaOH → Cu(OH)₂(s) + Na₂SO₄. ' + SAFEN['naoh'] + ' '
 'The you do (call 10), with the reading\'s class-sorter lines: row 1 makes NH₄⁺ and links to slide 12\'s NH₃ (N −3, H +1, Cl −1 on both sides); row 2 is also the mission "A yellow solid" (c-4), and the we do is "A base that makes a precipitate" (c-6): the reading offers no other precipitation (no number changes in row 2); '
 'row 3 sits in the reading\'s box on slide 18, so students justify it with the three answers rather than recall it. Row 2 carries the silver nitrate badge from the frame the table appears (the 6.3 reading\'s line is about silver nitrate itself); rows 1 and 3 have no line. ' + SAFEN['agno3'] + ' Circulate during the timer.',
 [dict(show='s19-steps',stage='s19-sim:zncu/eq',focus='s19-steps',note='The steps of every task today: write each oxidation number; a number changes, so name what is oxidized and reduced; no change, look for H⁺ moving; no H⁺, look for a solid from two solutions; no solid either, none of the three.'),
  dict(show=['s19-i','s19-i1'],stage='s19-sim:zncu/eq',focus='s19-sim',note='I do: zinc in copper(II) sulfate, Zn + CuSO₄ → ZnSO₄ + Cu. Think aloud: step 1, write each oxidation number.'),
  dict(show='s19-i2',stage='s19-sim:zncu/ox',note='Zn 0 → +2: oxidized. Cu +2 → 0: reduced. A number changes, so it is redox; stop at step 2.'),
  dict(show='s19-sr',note='It is also single replacement, as in Lesson 6.2: zinc takes copper\'s place. Two labels for one reaction.'),
  dict(hide=['s19-steps','s19-i','s19-sr'],show=['s19-w','s19-w1','s19-bd'],stage='s19-sim:cuoh/eq',note='We do: copper(II) sulfate and sodium hydroxide. Students say each step before the press: step 1, the numbers. The badge: sodium hydroxide is corrosive. ' + SAFEN['naoh']),
  dict(show='s19-w2',stage='s19-sim:cuoh/ox',note='No number changes; no H⁺ moves (NaOH is a base, but no H⁺ moves here); a pale blue solid forms from two solutions: precipitation.'),
  dict(hide='s19-w',show=['s19-yq','s19-yd'],note='You do: three tasks in the notebook. Read the three rows aloud. Row 2\'s badge: silver nitrate.'),
  dict(timer=240,label='timer 4 min',note='Four minutes of silent work. Circulate; look for row 1 answered "redox".'),
  dict(hide='s19-yq',show='s19-a1',note='The timer is done; the you-do line leaves so the three answers fit. N stays −3 (H +1, Cl −1 on both sides). HCl gives H⁺ to NH₃, making NH₄⁺: acid-base.'),
  dict(show='s19-a2',note='No number changes. A pale yellow solid, AgI, forms from two solutions: precipitation.'),
  dict(show='s19-a3',note='Ca +2, C +4 and O −2 stay. No H⁺ moves. No solutions are mixed: none of the three (the reading\'s box on slide 18).')]))
# ---------- 20 checkpoint routine
steps = [('Think · 30 s','alone, no talking'),('Talk · 60 s','tell your partner, then listen'),('Write · 90 s','use the sentence frames'),('Self-check','tick each success criterion'),('Compare','read the sample and fix one line')]
sr = '\n'.join(f'        <li id="s20-s{k+1}"><b class="lbl">{a}</b><span>{b}</span></li>' for k,(a,b) in enumerate(steps))
S.append(slide('s20','t-routine','Checkpoint routine','Checkpoint','Objectives 6.3.1 to 6.3.3',f'''    <div class="card prompt"><p>Each checkpoint uses the same five steps.</p></div>
    {rail('s20')}
    <ol class="steprows">
{sr}
    </ol>''',
 'Routine for slides 21 to 23: think 30 s, talk 60 s, write 90 s, self-check, compare, as 6.2.',
 [dict(note='Explain that the routine repeats for each question.')]+
 [dict(cls=dict([(f's20-r{j+1}','done') for j in range(k)]+[(f's20-s{j+1}','') for j in range(k)]+[(f's20-r{k+1}','now'),(f's20-s{k+1}','now')]),label=['think','talk','write','self-check','compare'][k],note=n) for k,n in enumerate(['Think: silent, no pencils.','Talk: partner A first, then partner B.','Write: the sentence frames and word bank stay on screen.','Self-check: tick each criterion you met.','Compare: read the sample answer and fix one line.'])]))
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
          dict(show=f'{p}-check',cls={f'{p}-r3':'done',f'{p}-r4':'now'},note='Students tick each criterion they met and fix one line.'),
          dict(show=f'{p}-sample',cls={f'{p}-r4':'done',f'{p}-r5':'now'},note=notes[1])]
    return slide(sid,'t-routine',title,'Checkpoint',ref,body,'Routine: think 30 s, talk 60 s, write 90 s, self-check, compare. The question stays on screen on every frame.',fr)
S.append(checkpoint('s21','Checkpoint 1','Objective 6.3.1',
  'A student says the solid in beaker 2 is just NaCl coming back out. Explain the error.',
  'Read the question. Where did the solid\'s ions come from?',
  [f'The solid is {GAP}, a new compound.',f'Its ions came from {GAP} solutions.',f'So it is a {GAP}.'],
  ['silver chloride','AgCl','two','precipitate'],
  ['names AgCl?','ions from two solutions?','a precipitate?'],
  'The solid is silver chloride, a new compound. Its ions came from two solutions. So it is a precipitate.',
  ['Read the prompt aloud. Ask: what is the solid, and where did its two ions come from?','Compare with the sample. Reading §6.3.1: Ag⁺ came from the silver nitrate solution and Cl⁻ from the sodium chloride solution; the solid, AgCl, is a precipitate. NaCl stays dissolved.'],
  '"it is the salt coming out".'))
S.append(checkpoint('s22','Checkpoint 2','Objective 6.3.2',
  f'A student says O is always −2, so O in {H2O2} is −2. Explain the error. Find the right number.',
  f'Read the question. What kind of compound is {H2O2}?',
  [f'{H2O2} is a {GAP}.',f'Two H at +1 make {GAP}.',f'So each O is {GAP}.'],
  ['peroxide','+2','−1','rule 3'],
  ['names the peroxide?','the sum of H?','each O −1?'],
  f'{H2O2} is a peroxide. Two H at +1 make +2. So each O is −1.',
  ['Read the prompt aloud. Ask: which rule has an exception for oxygen?','Compare with the sample. Reading §6.3.2: rule 3, O is −1 in a peroxide; 2(+1) + 2(O) = 0, so each O is −1 (the item bank\'s r8).'],
  '"the sum is −2".'))
S.append(checkpoint('s23','Checkpoint 3','Objective 6.3.3',
  f'A student says Mg + 2HCl → {F("MgCl2")} + {H2} has only one label. Explain the error.',
  'Read the question. What pattern, and what numbers?',
  [f'Mg takes the place of {GAP}: single replacement.',f'Mg goes from {GAP} to {GAP}. H goes from {GAP} to {GAP}.',f'So it is also {GAP}.'],
  ['hydrogen','0','+2','+1','redox'],
  ['single replacement?','both changes?','redox?'],
  'Mg takes the place of hydrogen: single replacement. Mg goes from 0 to +2. H goes from +1 to 0. So it is also redox.',
  ['Read the prompt aloud. Ask: what pattern does it fit, and does any oxidation number change?','Compare with the sample. Reading §6.3.3: every single replacement is redox; Mg 0 → +2 (oxidized), H +1 → 0 (reduced). The blueprint\'s own example of two labels.'],
  '"acid, so it is acid-base".'))
# ---------- 24 predictions and exit ticket
def pa(p, n, q, letter, right, reason, lab, extra=''):
    return f'''      <div class="card check done" id="{p}" data-label="{lab}" data-mode="none"><p class="tag">Question {n}</p><p class="q">{q}</p><ol class="opts" data-lay="row"><li class="opt right"><b>{letter}</b><span>{right}</span></li></ol>{extra}<p class="reason">{reason}</p></div>'''
SELF = ['electrons in beaker 1: redox','a solid or (s) in beaker 2',f'{HP} in beaker 3','check the numbers first']
S.append(slide('s24','t-routine t-exit','Predictions and exit ticket','Exit ticket','Objectives 6.3.1 to 6.3.3',f'''    <div class="stack">
      <div class="phaseA" id="s24-A" data-label="answers">
        <div class="stack">
{pa('s24-p1',1,Q1,'A','A new substance','AgCl is new. Its ions came from two solutions.','answer 1')}
{pa('s24-p2',2,Q2,'C','They lose electrons.',f'Cu goes from 0 to +2. The {AGP} ions gain them.','answer 2')}
{pa('s24-p3',3,Q3,'B',f'A hydrogen ion, {HP}','No number changes. It is acid-base.','answer 3')}
        </div>
        <p class="handsup">Hands up if you predicted this.</p>
      </div>
      <div class="phaseB" id="s24-B" data-label="exit ticket">
        <div class="card prompt reg dq"><p>{DQ}</p></div>
        <ol class="rail"><li id="s24-r1">Claim</li><li id="s24-r2">Evidence</li><li id="s24-r3">Reasoning</li><li id="s24-r4">Self-check</li><li id="s24-r5">Sample</li></ol>
        <div class="rt-main">
          <div class="acc">
            <div class="card phase" id="s24-fr" data-label="claim"><p class="tag">Write</p><ol class="frames">
              <li id="s24-f1">In beaker 1, {GAP} moves, so the reaction is {GAP}.</li>
              <li id="s24-f2" data-label="evidence">In beaker 2, the evidence of a precipitate is {GAP}. In beaker 3, the acid gives {GAP}.</li>
              <li id="s24-f3" data-label="reasoning">To check for redox, I {GAP}.</li>
            </ol>
            <p class="bank" id="s24-bank"><b>Word bank:</b> <span>precipitate</span> <span>acid</span> <span>base</span> <span>salt</span> <span>{HP}</span></p><p class="bank" id="s24-bank2"><span>electron</span> <span>oxidation number</span> <span>oxidized</span> <span>reduced</span> <span>redox</span></p></div>
            <div class="card" id="s24-check" data-label="self-check"><p class="tag">Self-check: did you write</p><p class="chips">{''.join(f'<span class="chip"><span class="line">{c}</span></span>' for c in SELF)}</p></div>
            <div class="card reg" id="s24-sample" data-label="sample: beakers 1 and 2"><p class="tag">Sample: beakers 1 and 2</p><p>In beaker 1, electrons move, so the reaction is redox. In beaker 2, the evidence of a precipitate is the cloudy white solid, AgCl.</p></div>
            <div class="card reg" id="s24-sample2" data-label="sample: beaker 3 and redox"><p class="tag">Sample: beaker 3 and redox</p><p>In beaker 3, the acid gives {HP} to the {HCO3M} ion. To check for redox, I find each oxidation number. A change means redox.</p></div>
          </div>
          <div class="timer"></div>
        </div>
      </div>
    </div>''',
 'Predictions from slide 4 come back first; students check their letters. Then the CER exit ticket on the driving question, which stays on screen while the sample shows. The reading\'s starters and word bank. Collect the exit tickets.',
 [dict(show=['s24-A','s24-p1'],note='Answer 1: A, a new substance. AgCl is new: its ions came from two solutions (slide 7). Hands up if you predicted it. Compare with the counts from slide 4.'),
  dict(hide='s24-p1',show='s24-p2',note='Answer 2: C, they lose electrons. Cu goes from 0 to +2; the Ag⁺ ions gain them (slide 15).'),
  dict(hide='s24-p2',show='s24-p3',note='Answer 3: B, a hydrogen ion, H⁺. No number changes; it is acid-base (slides 9 and 18).'),
  dict(hide='s24-A',show=['s24-B','s24-fr','s24-f1'],cls={'s24-r1':'now'},note='Exit ticket. Claim first: what moves in beaker 1, and what kind of reaction it is.'),
  dict(show='s24-f2',cls={'s24-r1':'done','s24-r2':'now'},note='Evidence: the precipitate in beaker 2, and what the acid gives in beaker 3.'),
  dict(show='s24-f3',cls={'s24-r2':'done','s24-r3':'now'},timer=180,label='write 3 min',note='Reasoning: how to check for redox. Three minutes of writing.'),
  dict(show='s24-check',cls={'s24-r3':'done','s24-r4':'now'},note='Self-check with the four chips: electrons in beaker 1, redox; a solid or (s) in beaker 2; H⁺ in beaker 3; the numbers checked first.'),
  dict(show='s24-sample',cls={'s24-r4':'done','s24-r5':'now'},note='Compare beakers 1 and 2 with the sample.'),
  dict(hide=['s24-fr','s24-check'],show='s24-sample2',note='Compare beaker 3 and the redox check with the sample; the whole sample is on screen. Collect the tickets.')]))
# ---------- 25 rate your learning
T = [(a, b, c) for (a, b), c in zip(ICAN, ['slides 6 to 9','slides 10 to 12','slides 15 to 18'])]
rt = '\n'.join(f'        <li id="s25-t{k+1}"><span><b class="mono lbl">{a}</b> {b}</span><span class="rev small">Review: {c}</span></li>' for k,(a,b,c) in enumerate(T))
S.append(slide('s25','t-routine','Rate your learning','Reflect','All objectives',f'''    <div class="scale lbl"><span>1 finger: not yet</span><span>2 fingers: almost</span><span>3 fingers: I can teach it</span></div>
    <p class="tag">I can</p>
    <ol class="rate">
{rt}
    </ol>''',
 'Fingers 1 to 3 for each target. Students below 3 revisit the review slides named on the right, then the missions.',
 [dict(note='Explain the scale: 1 not yet, 2 almost, 3 I can teach it.')]+
 [dict(cls=dict([(f's25-t{j+1}','') for j in range(k)]+[(f's25-t{k+1}','now')]),label=f'target {k+1}',note=f'Fingers for target 6.3.{k+1}. Note who shows 1 and point to the review slides.') for k in range(3)]))
# ---------- 26 next
S.append(slide('s26','t-summary tnext','Next','Next','Missions 6.3',f'''    <div class="mrow">
      <div class="mission card">{use('ic-classify','Icon: three beakers: a wire in a solution, a white solid, and bubbles')}<b>Classify it</b><span>6 cases</span></div>
      <div class="mission card">{use('ic-oxn','Icon: a chip +2 above a copper atom')}<b>Oxidation numbers</b><span>7 cases</span></div>
      <div class="mission card">{use('ic-redox','Icon: an e⁻ chip moving from a copper atom to another atom')}<b>Who gives electrons</b><span>6 cases</span></div>
      <div class="mission card">{use('ic-sorter','Icon: a ladder of questions, one answered yes')}<b>Sort them all</b><span>the class sorter</span></div>
    </div>
    <div class="card"><p class="big">Next: Lesson 6.4 uses balanced equations to find amounts.</p></div>''',
 'Missions for Lesson 6.3 (the reading\'s): Classify it (6 cases), Oxidation numbers (7 cases), Who gives electrons (6 cases), Sort them all (the class sorter). The reading\'s Next: Lesson 6.4 uses balanced equations to calculate amounts.',
 [dict(note='Point to the four missions. Next lesson: balanced equations to calculate amounts.')]))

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
