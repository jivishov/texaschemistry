# Generates slides.html: the 26 slides of Lesson 6.1, Baking soda on a balance (workshop/plan/6-1.md revision 2, section 5).
# Run by build.py 6 1. Helpers copied and adapted from parts/lessons/5-5/gen_slides.py (5.5's pattern; lessons never import each other).
import json, os, re, html as H
OUT = os.path.join(os.path.dirname(__file__), 'slides.html')
def js(v): return json.dumps(v, ensure_ascii=False)
# minutes per frame (RULES 9: about 0.25 per reveal, a check with its answer and a rule card about a minute each, timers at least their
# minutes); each slide sums to the plan's minutes; budget.json holds the sums (period 1 44.5, period 2 45.0)
TIMES = {
 's01':[0.5], 's02':[0.25,0.5,0.25,0.25,0.5,0.25,0.25,0.25], 's03':[0.5,0.5,0.5,0.5,1], 's04':[0.75,0.5,0.75], 's05':[0.5,0.5,0.5,0.5,0.5],
 's06':[0.25,0.5,0.25,0.25,0.25,0.25,0.25,1,1,0.75], 's07':[0.25,0.25,0.25,0.25,0.25,0.25,0.75,0.75,0.25,0.25],
 's08':[0.25,0.25,0.25,0.25,0.25,0.5,0.75,1,0.5], 's09':[0.25,0.25,0.5,0.25,0.25,1,0.75,1.25],
 's10':[0.25,0.25,0.25,1,0.5,0.75,0.75,0.5], 's11':[0.25,0.5,0.25,0.25,0.5,0.25,0.5,0.5,0.75,1,0.75],
 's12':[0.25,0.25,0.5,0.25,0.75,1,1], 's13':[0.25,0.25,0.25,0.25,0.25,0.25,0.25,0.25,1.5],
 's14':[0.2,1.5,0.1,0.1,0.1], 's15':[0.75,0.25,0.5,0.25,0.25,0.25,0.25,0.5,1,1], 's16':[0.25,0.5,0.25,0.25,0.5,0.25,0.75,1,0.75],
 's17':[0.75,0.25,0.25,0.5,0.25,0.25,0.5,0.5,1,0.5], 's18':[0.25,0.5,0.25,0.25,0.5,0.25,0.75,1,0.75],
 's19':[0.3,0.15,0.15,0.15,0.15,0.15,0.25,0.25,0.15,4,0.1,0.1,0.1],
 's20':[0.5,0.1,0.1,0.1,0.1,0.1], 's21':[0.2,0.5,1,1.5,0.025,0.025], 's22':[0.2,0.5,1,1.5,0.025,0.025], 's23':[0.2,0.5,1,1.5,0.025,0.025],
 's24':[0.5,0.25,0.25,0.5,0.25,3,0.25,0.25,0.25], 's25':[0.3,0.3,0.3,0.3,0.3], 's26':[0.5]}
# every footer fits one line at 1600 x 900: on these last frames the runtime's cue "slide N: <whole title>" would leave the section label
# and the reference less than their width, so the cue names the next slide by its number and its title's first words
LASTCUE = {'s10': 'slide 11: Why equations balance', 's11': 'slide 12: Coefficients', 's15': 'slide 16: Ions as units',
           's16': 'slide 17: Equations from words', 's17': 'slide 18: More equations', 's18': 'slide 19: Balancing', 's23': 'slide 24: Predictions'}
def frames(sid, fr):
    assert len(TIMES[sid]) == len(fr), (sid, len(TIMES[sid]), len(fr))
    for f, t in zip(fr, TIMES[sid]): f['t'] = t
    if sid in LASTCUE: fr[-1]['cue'] = LASTCUE[sid]
    rows = ['{' + ','.join(f"{k}:{js(f[k])}" for k in ['show','hide','stage','cls','timer','focus','label','cue','t','note'] if k in f) + '}' for f in fr]
    return f"<script>Deck.frames('{sid}',[\n    " + ',\n    '.join(rows) + "\n  ]);</script>"
# a quantity never breaks across lines on screen (5.4's review 01 F2): in every text node of a slide body (not notes, scripts or icons)
# and every feedback line, a number and its unit, "× 2" and "÷ 2" are joined with non-breaking spaces
def nb_text(t):
    t = re.sub(r'(\d\.?) (g/mol|kg|mg|g|mol|L|min|s|pm)(?![\w/])', r'\1&nbsp;\2', t)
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
# a write-frame blank keeps its punctuation: every blank followed by . , ; : ? ! or ) is wrapped with it in one span that does not break
def gapkeep(h):
    return re.sub(r'<span class="gap"></span>([.,;:?!)])', r'<span class="gapk"><span class="gap"></span>\1</span>', h)
def slide(sid, cls, title, sec, ref, body, notes, fr):
    per = '1' if int(sid[1:]) <= 13 else '2'
    body = gapkeep(nb_html(body))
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
def chips(label, items, cls=''):
    # a value list with its meaning: a label line, then one chip per value in the quantity's color (g: grams, --warm)
    return f'<span class="enrow{(" " + cls) if cls else ""}"><span class="enl lbl">{label}</span><span class="chips">' + ''.join(f'<span class="chip {c}">{x}</span>' for x, c in items) + '</span></span>'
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
def F(s):
    # a formula with its subscripts: Cu(NO3)2 -> Cu(NO<sub>3</sub>)<sub>2</sub>; a leading coefficient stays as it is
    return re.sub(r'([A-Za-z\)])(\d+)', r'\1<sub>\2</sub>', s)
def E(s):
    # an equation: each term through F, "->" as the arrow
    return ' + '.join(F(t) for t in s.split(' + ')).replace('-&gt;', '→').replace(' -> ', ' → ').replace('->', '→')
def EQ(s): return ' → '.join(' + '.join(F(t.strip()) for t in side.split(' + ')) for side in s.split('->'))
NAP, HCO3, ACO, OHM = 'Na<sup>+</sup>', 'HCO<sub>3</sub><sup>−</sup>', 'CH<sub>3</sub>COO<sup>−</sup>', 'OH<sup>−</sup>'
H2, O2, H2O, H2O2, CO2 = F('H2'), F('O2'), F('H2O'), F('H2O2'), F('CO2')
VIN = EQ('NaHCO3 + CH3COOH -> NaCH3COO + H2O + CO2')
# the status badges (plan sections 3 and 7): --muted with an icon, outside the canvas; the balances draw "simulated readings" themselves
IC = {'eye': '<svg viewBox="0 0 34 34" aria-hidden="true"><path d="M3 17c4-7 9-10 14-10s10 3 14 10c-4 7-9 10-14 10S7 24 3 17Z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><circle cx="17" cy="17" r="5" fill="currentColor"/></svg>',
      'flame': '<svg viewBox="0 0 34 34" aria-hidden="true"><path d="M17 3c2 6 9 9 9 17a9 9 0 0 1-18 0c0-5 3-7 4-11 1 3 3 4 4 5 1-4 0-7 1-11Z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/></svg>',
      'shield': '<svg viewBox="0 0 34 34" aria-hidden="true"><path d="M17 3 29 8v8c0 8-5 13-12 15C10 29 5 24 5 16V8Z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><path d="M17 10v9M17 23v2" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/></svg>',
      'screen': '<svg viewBox="0 0 34 34" aria-hidden="true"><rect x="3" y="5" width="28" height="19" rx="3" fill="none" stroke="currentColor" stroke-width="3"/><path d="M11 30h12M17 24v6" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>',
      'gauge': '<svg viewBox="0 0 34 34" aria-hidden="true"><path d="M4 24a13 13 0 0 1 26 0" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/><path d="M17 24l7-10" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/></svg>'}
SAFE = {'vin': ('eye', 'Class activity: wear eye protection.'), 'hox': ('screen', 'Simulation only: this mixture explodes when lit.'),
        'fuel': ('flame', 'Flammable fuel: teacher demonstration or simulation only.'), 'agno3': ('eye', 'Silver nitrate stains skin: gloves and eye protection.'),
        'na': ('shield', 'Teacher demonstration only: a pea-sized piece behind a screen.'), 'mg': ('flame', 'Teacher demonstration or simulation only. Never look at the flame.'),
        'sim': ('gauge', 'simulated readings')}
# the reading's safety lines, in full, for the notes of each reaction's first frame
SAFEN = {'hox': 'Safety (reading): a mixture of hydrogen and oxygen explodes when lit. This reaction is shown by simulation only.',
         'vin': 'Safety (reading): wear eye protection. Vinegar stings the eyes. In a capped container the gas builds pressure, so use only a small amount of baking soda, and never seal a glass bottle.',
         'fuel': 'Safety (reading): methane and propane are flammable fuels. Burning them is a teacher demonstration or a simulation in this course.',
         'agno3': 'Safety (reading): silver nitrate stains skin and damages eyes. Wear gloves and eye protection, and use small amounts of dilute solution.',
         'na': 'Safety (reading): sodium reacts violently with water, and the hydrogen it makes is flammable. Only a teacher may show it, with a pea-sized piece behind a safety screen.',
         'mg': 'Safety (reading): burning magnesium gives off light bright enough to harm the eyes. It is a teacher demonstration or a simulation only. Never look straight at the flame.'}
def badge(i, k, cls=''):
    ic, t = SAFE[k]
    return f'<p class="sbadge{(" " + cls) if cls else ""}" id="{i}" data-label="status badge">{IC[ic]}{t}</p>'
def capline(i):
    return f'<p class="simcap" id="{i}" data-label="caption">{CAP}</p>'
def band(p, rows, caps, srows=()):
    # the band under a wide slide's picture: the frame's caption (one line, 44 px) and, on rows under it, the status badges and CAP
    cs = '\n'.join(f'      <p class="caprow" id="{p}-p{k}"{(" data-label=" + js(lab)) if lab else ""}>{t}</p>' for k, (t, lab) in enumerate(caps))
    sr = ''.join(f'\n    <div class="srow">{"".join(r)}</div>' for r in srows)
    return f'''    <div class="ptrow rows r{rows}" id="{p}-row" data-label="caption"><div class="stack">
{cs}
    </div>{sr}</div>'''
# a big card over a wide slide's picture area (a prediction or a rule before any drawing): the picture's host stays hidden
def cover(i, inner, lab):
    return f'    <div class="pcover" id="{i}" data-label="{lab}">{inner}</div>'

SPRITE = '''<svg class="sprite" aria-hidden="true" style="position:absolute;width:0;height:0;overflow:hidden"><defs>
<symbol id="ic-next" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M48 30v40l32-20Z" class="f-acc"/></symbol>
<symbol id="ic-back" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M72 30v40L40 50Z" class="f-acc"/></symbol>
<symbol id="ic-blank" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><rect x="34" y="30" width="52" height="34" rx="4" class="f-ink"/><path d="M52 74h16" class="k-ink" stroke-width="5" stroke-linecap="round"/></symbol>
<symbol id="ic-start" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M30 34v-8h10M90 34v-8H80M30 66v8h10M90 66v8H80" fill="none" class="k-acc" stroke-width="5" stroke-linecap="round"/><path d="M52 38v24l20-12Z" class="f-acc"/></symbol>
<symbol id="ic-equation" viewBox="0 0 100 100"><circle cx="14" cy="50" r="11" class="f-brickh k-ink" stroke-width="3"/><path d="M28 50h8M32 46v8" class="k-ink" stroke-width="3" stroke-linecap="round"/><circle cx="48" cy="50" r="11" class="f-bricko k-ink" stroke-width="3"/><path d="M62 50h16M72 44l6 6-6 6" fill="none" class="k-ink" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="90" cy="50" r="9" class="f-bricko k-ink" stroke-width="3"/></symbol>
<symbol id="ic-reactant" viewBox="0 0 100 100"><rect x="2" y="26" width="58" height="48" rx="10" class="f-acct k-acc" stroke-width="3"/><circle cx="18" cy="50" r="11" class="f-brickh k-ink" stroke-width="3"/><circle cx="44" cy="50" r="11" class="f-bricko k-ink" stroke-width="3"/><path d="M66 50h18M78 44l6 6-6 6" fill="none" class="k-ink" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="ic-product" viewBox="0 0 100 100"><path d="M4 50h18M16 44l6 6-6 6" fill="none" class="k-ink" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="30" y="26" width="66" height="48" rx="10" class="f-acct k-acc" stroke-width="3"/><circle cx="52" cy="50" r="13" class="f-bricko k-ink" stroke-width="3"/><circle cx="74" cy="42" r="9" class="f-brickh k-ink" stroke-width="3"/><circle cx="74" cy="60" r="9" class="f-brickh k-ink" stroke-width="3"/></symbol>
<symbol id="ic-coef" viewBox="0 0 100 100"><text x="17" y="70" text-anchor="middle" font-size="58" font-weight="700" class="f-e">2</text><text x="35" y="64" font-size="40" font-weight="700" class="f-ink">H</text><text x="64" y="78" font-size="30" font-weight="700" class="f-ink">2</text><text x="81" y="64" font-size="40" font-weight="700" class="f-ink" textLength="19" lengthAdjust="spacingAndGlyphs">O</text></symbol>
<symbol id="ic-subscript" viewBox="0 0 100 100"><text x="4" y="66" font-size="62" class="f-ink">O</text><circle cx="72" cy="70" r="20" fill="none" class="k-ink" stroke-width="5"/><text x="72" y="82" text-anchor="middle" font-size="34" class="f-ink">2</text></symbol>
<symbol id="ic-state" viewBox="0 0 100 100"><text x="50" y="64" text-anchor="middle" font-size="44" font-weight="700" class="f-muted">(aq)</text></symbol>
<symbol id="ic-balanced" viewBox="0 0 100 100"><path d="M50 22v54M18 40h64" class="k-ink" stroke-width="5" stroke-linecap="round"/><path d="M36 86h28" class="k-ink" stroke-width="6" stroke-linecap="round"/><circle cx="18" cy="56" r="11" class="f-bricko k-ink" stroke-width="3"/><circle cx="82" cy="56" r="11" class="f-bricko k-ink" stroke-width="3"/><path d="M18 40v5M82 40v5" class="k-ink" stroke-width="3"/></symbol>
<symbol id="ic-conserve" viewBox="0 0 100 100"><rect x="4" y="30" width="38" height="40" rx="8" class="f-card2 k-ink" stroke-width="3"/><rect x="58" y="30" width="38" height="40" rx="8" class="f-card2 k-ink" stroke-width="3"/><text x="23" y="57" text-anchor="middle" font-size="30" font-weight="700" class="f-warm">g</text><text x="77" y="57" text-anchor="middle" font-size="30" font-weight="700" class="f-warm">g</text><path d="M44 44h12M44 56h12" class="k-ink" stroke-width="4" stroke-linecap="round"/></symbol>
<symbol id="ic-diatomic" viewBox="0 0 100 100"><circle cx="34" cy="50" r="24" class="f-bricko k-ink" stroke-width="3"/><circle cx="66" cy="50" r="24" class="f-bricko k-ink" stroke-width="3"/><circle cx="34" cy="50" r="24" fill="none" class="k-ink" stroke-width="3"/></symbol>
<symbol id="ic-reaction" viewBox="0 0 100 100"><circle cx="14" cy="34" r="10" class="f-brickh k-ink" stroke-width="3"/><circle cx="14" cy="62" r="10" class="f-brickh k-ink" stroke-width="3"/><circle cx="38" cy="48" r="13" class="f-bricko k-ink" stroke-width="3"/><path d="M54 48h14M62 42l6 6-6 6" fill="none" class="k-ink" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="84" cy="48" r="13" class="f-bricko k-ink" stroke-width="3"/><circle cx="84" cy="26" r="9" class="f-brickh k-ink" stroke-width="3"/><circle cx="84" cy="70" r="9" class="f-brickh k-ink" stroke-width="3"/></symbol>
<symbol id="ic-cup" viewBox="0 0 120 100"><path d="M34 10h52l-6 52H40Z" class="f-card k-ink" stroke-width="3.5" stroke-linejoin="round"/><path d="M38 34h44l-3 28H41Z" class="f-water"/><path d="M34 10h52l-6 52H40Z" fill="none" class="k-ink" stroke-width="3.5" stroke-linejoin="round"/><circle cx="52" cy="26" r="4" fill="none" class="k-ink" stroke-width="2"/><circle cx="66" cy="18" r="3" fill="none" class="k-ink" stroke-width="2"/><rect x="14" y="64" width="92" height="8" rx="3" class="f-metal"/><rect x="18" y="72" width="84" height="26" rx="6" class="f-card2 k-ink" stroke-width="3"/><rect x="34" y="77" width="52" height="16" rx="3" class="f-card k-line" stroke-width="2"/></symbol>
<symbol id="ic-jar" viewBox="0 0 120 100"><rect x="34" y="4" width="52" height="10" rx="3" class="f-muted"/><rect x="36" y="14" width="48" height="48" rx="10" class="f-card k-ink" stroke-width="3.5"/><path d="M38 34h44v18a8 8 0 0 1-8 8H46a8 8 0 0 1-8-8Z" class="f-water"/><rect x="36" y="14" width="48" height="48" rx="10" fill="none" class="k-ink" stroke-width="3.5"/><circle cx="52" cy="24" r="4" fill="none" class="k-ink" stroke-width="2"/><circle cx="68" cy="28" r="3" fill="none" class="k-ink" stroke-width="2"/><rect x="14" y="64" width="92" height="8" rx="3" class="f-metal"/><rect x="18" y="72" width="84" height="26" rx="6" class="f-card2 k-ink" stroke-width="3"/><rect x="34" y="77" width="52" height="16" rx="3" class="f-card k-line" stroke-width="2"/></symbol>
<symbol id="ic-vessel" viewBox="0 0 100 100"><path d="M40 6h20v10h-4v18l24 40a10 10 0 0 1-9 16H29a10 10 0 0 1-9-16l24-40V16h-4Z" class="f-card k-ink" stroke-width="3.5" stroke-linejoin="round"/><rect x="38" y="2" width="24" height="10" rx="3" class="f-muted"/><path d="M28 78h44l4 6a4 4 0 0 1-4 4H28a4 4 0 0 1-4-4Z" class="f-metal"/></symbol>
<symbol id="ic-solid" viewBox="0 0 100 100"><g class="f-bricko k-ink" stroke-width="2.5"><circle cx="26" cy="30" r="12"/><circle cx="50" cy="30" r="12"/><circle cx="74" cy="30" r="12"/><circle cx="26" cy="54" r="12"/><circle cx="50" cy="54" r="12"/><circle cx="74" cy="54" r="12"/><circle cx="26" cy="78" r="12"/><circle cx="50" cy="78" r="12"/><circle cx="74" cy="78" r="12"/></g></symbol>
<symbol id="ic-liquid" viewBox="0 0 100 100"><path d="M50 6C38 30 20 46 20 64a30 30 0 0 0 60 0C80 46 62 30 50 6Z" class="f-liq k-ink" stroke-width="4" stroke-linejoin="round"/></symbol>
<symbol id="ic-gasb" viewBox="0 0 100 100"><g fill="none" class="k-ink" stroke-width="4"><circle cx="30" cy="70" r="14"/><circle cx="64" cy="58" r="18"/><circle cx="40" cy="30" r="10"/><circle cx="74" cy="20" r="8"/></g></symbol>
<symbol id="ic-aq" viewBox="0 0 100 100"><path d="M18 10h64M24 10v74a8 8 0 0 0 8 8h36a8 8 0 0 0 8-8V10" fill="none" class="k-ink" stroke-width="4" stroke-linecap="round"/><path d="M26 40h48v44a6 6 0 0 1-6 6H32a6 6 0 0 1-6-6Z" class="f-water"/><g class="f-ink"><circle cx="38" cy="56" r="4"/><circle cx="60" cy="50" r="4"/><circle cx="48" cy="74" r="4"/><circle cx="66" cy="76" r="4"/></g></symbol>
<symbol id="ic-ptable" viewBox="0 0 180 100"><g class="f-card2 k-line" stroke-width="2"><rect x="4" y="4" width="20" height="18"/><rect x="156" y="4" width="20" height="18"/><rect x="4" y="22" width="20" height="18"/><rect x="24" y="22" width="20" height="18"/><rect x="56" y="22" width="20" height="18"/><rect x="76" y="22" width="20" height="18"/><rect x="96" y="22" width="20" height="18"/><rect x="116" y="22" width="20" height="18"/><rect x="136" y="22" width="20" height="18"/><rect x="156" y="22" width="20" height="18"/><rect x="4" y="40" width="20" height="18"/><rect x="24" y="40" width="20" height="18"/><rect x="56" y="40" width="20" height="18"/><rect x="76" y="40" width="20" height="18"/><rect x="96" y="40" width="20" height="18"/><rect x="116" y="40" width="20" height="18"/><rect x="136" y="40" width="20" height="18"/><rect x="156" y="40" width="20" height="18"/><rect x="4" y="58" width="172" height="18"/><rect x="4" y="76" width="172" height="18"/></g><g class="f-acct k-acc" stroke-width="3"><rect x="4" y="4" width="20" height="18"/><rect x="96" y="22" width="20" height="18"/><rect x="116" y="22" width="20" height="18"/><rect x="136" y="22" width="20" height="18"/><rect x="136" y="40" width="20" height="18"/><rect x="136" y="58" width="20" height="18"/><rect x="136" y="76" width="20" height="18"/></g><path d="M106 31H146V85" fill="none" class="k-acc" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><text x="14" y="19" text-anchor="middle" font-size="15" font-weight="700" class="f-ink">H</text></symbol>
<symbol id="ic-scene" viewBox="0 0 100 100"><circle cx="30" cy="50" r="17" class="f-bricko k-ink" stroke-width="3"/><circle cx="18" cy="32" r="9" class="f-brickh k-ink" stroke-width="3"/><circle cx="18" cy="68" r="9" class="f-brickh k-ink" stroke-width="3"/><circle cx="72" cy="50" r="17" class="f-bricko k-ink" stroke-width="3"/><circle cx="84" cy="32" r="9" class="f-brickh k-ink" stroke-width="3"/><circle cx="84" cy="68" r="9" class="f-brickh k-ink" stroke-width="3"/></symbol>
<symbol id="ic-scale" viewBox="0 0 120 100"><rect x="36" y="14" width="48" height="44" rx="10" class="f-card k-ink" stroke-width="3.5"/><rect x="34" y="6" width="52" height="10" rx="3" class="f-muted"/><rect x="14" y="60" width="92" height="8" rx="3" class="f-metal"/><rect x="18" y="68" width="84" height="28" rx="6" class="f-card2 k-ink" stroke-width="3"/><rect x="30" y="76" width="60" height="12" rx="3" class="f-warm"/></symbol>
<symbol id="ic-eqtally" viewBox="0 0 120 100"><g class="f-card2 k-ink" stroke-width="3"><rect x="4" y="12" width="28" height="26" rx="6"/><rect x="38" y="12" width="22" height="26" rx="6"/><rect x="88" y="12" width="28" height="26" rx="6"/></g><path d="M64 25h18M76 18l7 7-7 7" fill="none" class="k-ink" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><rect x="14" y="50" width="42" height="34" rx="8" class="f-et k-e" stroke-width="3"/><rect x="64" y="50" width="42" height="34" rx="8" class="f-et k-e" stroke-width="3"/><path d="M25 62h20M25 72h20M75 62h20M75 72h20" class="k-okm" stroke-width="5" stroke-linecap="round"/></symbol>
<symbol id="ic-bench" viewBox="0 0 120 100"><g class="f-card k-ink" stroke-width="3"><rect x="4" y="24" width="30" height="40" rx="6"/><rect x="46" y="24" width="30" height="40" rx="6"/><rect x="86" y="24" width="30" height="40" rx="6"/></g><text x="19" y="52" text-anchor="middle" font-size="24" font-weight="700" class="f-e">2</text><path d="M36 44h8M40 40v8M78 44h6M80 40l4 4-4 4" fill="none" class="k-ink" stroke-width="3" stroke-linecap="round"/><text x="61" y="52" text-anchor="middle" font-size="22" font-weight="700" class="f-ink">?</text><text x="101" y="52" text-anchor="middle" font-size="22" font-weight="700" class="f-ink">?</text><path d="M14 78h92" class="k-okm" stroke-width="5" stroke-linecap="round"/></symbol>
<symbol id="ic-words" viewBox="0 0 120 100"><rect x="6" y="14" width="108" height="30" rx="8" class="f-card2 k-ink" stroke-width="3"/><path d="M18 29h36M64 29h40" class="k-muted" stroke-width="5" stroke-linecap="round"/><path d="M60 50v14M54 58l6 6 6-6" fill="none" class="k-ink" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><text x="60" y="92" text-anchor="middle" font-size="22" font-weight="700" class="f-ink">2Na + 2H₂O</text></symbol>
</defs></svg>'''

S = []
DQ = 'If mass is never destroyed, why does the open cup get lighter?'
# ---------- 1 cover
S.append(slide('s01','t-cover','Baking soda on a balance','Lesson 6.1','Reading §6.1',f'''    <div class="card dq reg"><p class="tag">Driving question</p><p>{DQ}</p></div>
    <div class="r800">
      <div class="key">{use('ic-next','Next button','','0 0 120 100')}<b>Next</b><span>next step</span></div>
      <div class="key">{use('ic-back','Back button','','0 0 120 100')}<b>Back</b><span>one step back</span></div>
      <div class="key">{use('ic-blank','Blank button','','0 0 120 100')}<b>Blank</b><span>zoom part by part<br>twice fast: blank</span></div>
      <div class="key">{use('ic-start','Start button','','0 0 120 100')}<b>Start</b><span>full screen</span></div>
    </div>''',
 '<b>Order.</b> Unit 6\'s first deck. The blueprint\'s order: 6.1 teaches how to read and write a balanced equation; 6.2 sorts reactions into types and balances what 6.1 taught to write. '
 '<b>Periods.</b> Two periods. Period 1 (slides 1 to 13): reading an equation, state symbols, coefficients, the open cup and the sealed jar, the fair test, why equations balance, coefficients not subscripts; the driving question is answered on slide 9 and explained on slide 11. '
 'Period 2 (slides 14 to 26): the balancing order, polyatomic units and lowest terms, equations from words, the I do, we do, you do, the checkpoints and the exit ticket. '
 '<b>Safety for the whole deck.</b> Baking soda and vinegar: a class activity with eye protection, small amounts, never a sealed glass bottle. Burning methane, propane and magnesium, and sodium in water: teacher demonstrations or simulations. Hydrogen and oxygen: simulation only. Silver nitrate: gloves and eye protection. '
 '<b>Readings.</b> The balance readings are simulated and calculated; a real open cup loses a little less, because some gas stays dissolved. '
 '<b>Models.</b> The 3D scenes are models: real reactions involve vastly more particles, and the motion is schematic, not the mechanism. Ions are drawn the size of their atoms; the water around dissolved ions is not shown. '
 '<b>Honors</b> (a fraction on the way) is in slide 16\'s notes only: never on a slide, never assessed. '
 '<b>Sources.</b> OpenStax Chemistry 2e, section 4.1; Science History Institute on Lavoisier; Le Moyne College\'s Lavoisier memoir; Crease and Shiltsev 2024 on Lomonosov; ChemPRIME 12.3 on magnesium nitride; NIST CCCBDB and PubChem for the shapes; IUPAC CIAAW atomic masses (H 1.008, C 12.011, N 14.007, O 15.999, Na 22.990, Mg 24.305). '
 'Every molar mass and sum is computed from the formula with these masses. '
 '<b>Clicker.</b> Logitech R800: Next = PageDown, Back = PageUp (while zoomed: exit the zoom), Start/stop = F5 then Escape, Blank = period. Blank zooms one part of the slide per press, animation first; '
 'the press after the last part exits; two fast presses on an unzoomed slide blank the screen. Mouse: click an option to mark it right or wrong; click the slide number or the section label for the slide list. '
 'Laptop: N notes, O overview, T theme, Ctrl+P run-sheet.',
 [dict(note='Two periods. Read the driving question aloud; students copy it. Show the four clicker buttons once, so a zoom or a blank screen is on purpose.')]))
# ---------- 2 hook
S.append(slide('s02','t-hook','Take it apart, build it again','Hook','Reading §6.1 opener',f'''    {sim('s02-sim','brickToys','A pan balance with three toys of toy bricks on the left pan and a plain block on the right; the toys come apart and are rebuilt; one brick slides off and comes back.')}
    <div class="stack card band">
      <p class="line" id="s02-l0">Three toys on a balance: 4 white bricks, 2 red.</p>
      <p class="line" id="s02-l1" data-label="predict">Predict: we take them apart and build new toys. Will the pan stay level?</p>
      <p class="line" id="s02-l2" data-label="apart">Every toy comes apart. Count: 4 white, 2 red.</p>
      <p class="line" id="s02-l3" data-label="rebuild">Two new toys, one red and two white each. Still level.</p>
      <p class="line" id="s02-l4" data-label="predict">Predict: one brick rolls off the pan. What will the beam do?</p>
      <p class="line" id="s02-l5" data-label="drop">The pan side rises. Nothing vanished: one brick left the pan.</p>
      <p class="line" id="s02-l6" data-label="back">Put it back: level again.</p>
      <p class="line" id="s02-l7" data-label="the thread">Same bricks, new toys. Count every one.</p>
    </div>''',
 'Narrative thread for 6.1: same atoms, new partners; count every one. No chemistry yet and no numbers but counts. Collect hands on both predictions. '
 'Slide 6 reveals that the bricks were H and O atoms; slide 9 returns to "a piece left the pan" (the gas that leaves the open cup).',
 [dict(show='s02-l0',stage='s02-sim:toys',note='Three toys on the left pan: two of two white bricks, one of two red bricks. A plain block on the right pan balances them. If toy bricks are at hand, hold them up.'),
  dict(hide='s02-l0',show='s02-l1',note='Prediction: we take the toys apart and build new toys. Will the pan stay level? Hands up for yes, then for no. Count the hands; do not judge. Listen for "new toys weigh more".'),
  dict(hide='s02-l1',show='s02-l2',stage='s02-sim:apart',note='Every toy comes apart into loose bricks on the pan. Count aloud with the class: 4 white, 2 red. The beam stays level.'),
  dict(hide='s02-l2',show='s02-l3',stage='s02-sim:rebuild',note='Two new toys, each a red brick with a white brick on each side. Still 4 white and 2 red; still level.'),
  dict(hide='s02-l3',show='s02-l4',note='Prediction: one brick rolls off the pan. What will the beam do? Hands up: the left pan rises, falls or stays. Listen for "it stays, the brick is still there".'),
  dict(hide='s02-l4',show='s02-l5',stage='s02-sim:drop',note='The left pan rises: one white brick is on the floor, so the pan holds less. Nothing vanished; one brick left the pan.'),
  dict(hide='s02-l5',show='s02-l6',stage='s02-sim:back',note='Put the brick back: the beam is level again.'),
  dict(hide='s02-l6',show='s02-l7',note='The thread line. Students write it at the top of the page: same bricks, new toys; count every one.')]))
# ---------- 3 launch
S.append(slide('s03','t-launch','Baking soda on a balance','Launch','Reading §6.1 opener',f'''    <div class="trio two" id="s03-trio">
      <div class="card pcard slot"><div data-b="s03-a" data-label="open cup">{use('ic-cup','Icon: an open cup on a digital balance','','0 0 120 100')}<p class="cap">Vinegar on baking soda in an open cup: it fizzes.</p>{badge('s03-ta','sim','tagb')}</div><div class="rd" data-b="s03-ca" data-label="open cup readings">{chips('Balance reading',[('before 27.20 g','g'),('after 26.68 g','g')])}</div></div>
      <div class="card pcard slot"><div data-b="s03-b" data-label="sealed jar">{use('ic-jar','Icon: a sealed, rigid jar on a digital balance','','0 0 120 100')}<p class="cap">The same amounts in a sealed, rigid jar.</p>{badge('s03-tb','sim','tagb')}</div><div class="rd" data-b="s03-cb" data-label="jar readings">{chips('Balance reading',[('before 171.20 g','g'),('after 171.20 g','g')])}</div></div>
    </div>
    <div class="srow lsafe" id="s03-safe">{badge('s03-sb','vin')}</div>
    <div class="card dq reg" id="s03-dq" data-label="driving question"><p>{DQ}</p></div>
    <div class="qrow" id="s03-st" data-label="write 60 s"><ol class="frames"><li>I think the open cup got lighter because <span class="gap"></span>.</li></ol><div class="timer"></div></div>''',
 'The reading\'s opener: vinegar on baking soda in an open cup fizzes, and the balance reading falls from 27.20 g to 26.68 g; the same amounts in a sealed, rigid jar stay at 171.20 g. '
 'The readings are simulated and calculated; a real cup loses a little less, because some gas stays dissolved (slide 9\'s notes give the numbers). '
 + SAFEN['vin'] + ' The jar must be rigid and the amounts small. The answer comes on slide 9 and again in the exit ticket.',
 [dict(show=['s03-a','s03-sb'],note='An open cup of vinegar on a digital balance; baking soda goes in and it fizzes. The badge: these readings are simulated. A class activity: everyone wears eye protection.'),
  dict(show='s03-ca',note='Balance reading: before 27.20 g, after 26.68 g. The open cup got lighter. Ask: did anyone see anything leave?'),
  dict(show=['s03-b','s03-cb'],note='The same amounts in a sealed, rigid jar: before 171.20 g, after 171.20 g. It fizzes too, but the reading does not change.'),
  dict(show='s03-dq',cls={'s03-trio':'small'},note='Read the driving question. Students copy it at the top of the notebook page.'),
  dict(show='s03-st',timer=60,note='Sixty seconds with the starter. Collect two answers; do not correct. Listen for "mass was destroyed", "gas weighs nothing" and "the bubbles are lighter".')]))
# ---------- 4 predict now
def pq(p, n, q, opts, lab, row=False):
    o = ''.join(f'<li class="opt"><b>{l}</b><span>{t}</span></li>' for l, t in zip('ABC', opts))
    return f'      <div class="card check" id="{p}" data-label="{lab}" data-mode="pick"><p class="tag">Question {n}</p><p class="q">{q}</p><ol class="opts{"" if row else " col1"}" data-lay="{"row" if row else "col"}">{o}</ol></div>'
Q1 = 'Baking soda and vinegar fizz in an open cup. Is some mass destroyed?'
Q2 = 'May you change a subscript to balance an equation?'
Q3 = 'How is oxygen gas written in an equation?'
S.append(slide('s04','t-routine pn','Predict now','Predict','Reading §6.1 Before you read',f'''    <div class="card prompt"><p>A = 1 finger, B = 2, C = 3.</p></div>
    <div class="stack top">
{pq('s04-q1',1,Q1,['Yes: some mass is destroyed.','No: a gas carries some mass away.','No: the gas makes it heavier.'],'question 1')}
{pq('s04-q2',2,Q2,['Yes, if the atoms then match.','No: a new subscript makes a new substance.','Yes, but only on the product side.'],'question 2')}
{pq('s04-q3',3,Q3,['O',O2,'2O'],'question 3',row=True)}
    </div>''',
 'No answers on this slide. Students keep their letters; slide 24 returns all three answers. The questions come from the reading\'s "Before you read" statements.',
 [dict(show='s04-q1',note='Hands up: one finger A, two B, three C. Count and write the counts on the board. Do not react. A mouse click on an option only highlights it; there is no grading on this slide. Listen for "mass is destroyed", the blueprint\'s first misconception.'),
  dict(hide='s04-q1',show='s04-q2',note='Count hands. Listen for "yes, if the atoms then match".'),
  dict(hide='s04-q2',show='s04-q3',note='Count hands. The common idea is "O". Keep the counts for slide 24.')]))
# ---------- 5 targets and words
W = [('ic-equation','chemical equation','ecuación química','formulas and an arrow that show a reaction'),
     ('ic-reactant','reactant','reactivo','a substance used up, left of the arrow'),
     ('ic-product','product','producto','a substance made, right of the arrow'),
     ('ic-coef','coefficient','coeficiente','the number in front of a formula: particles or moles'),
     ('ic-subscript','subscript','subíndice','the small number after a symbol: atoms in one molecule'),
     ('ic-state','state symbol','símbolo de estado','(s), (l), (g) or (aq) after a formula'),
     ('ic-balanced','balanced equation','ecuación balanceada','the same atoms of each element on both sides'),
     ('ic-conserve','law of conservation of mass','ley de conservación de la masa','products have the same total mass as reactants'),
     ('ic-diatomic','diatomic molecule','molécula diatómica',f'two atoms joined, such as {O2}'),
     ('ic-reaction','chemical reaction','reacción química','substances change into new substances')]
wcs = [f'        <div class="wcard" id="s05-w{k+1}">{use(i,"Icon: "+t)}<p class="t">{t} <span class="es">({es})</span></p><p class="m">{m}</p></div>' for k,(i,t,es,m) in enumerate(W)]
ICAN = [('6.1.1','read an equation: reactants, products, state symbols and coefficients.'),('6.1.2','explain with conservation of mass why an equation must balance.'),
        ('6.1.3','balance an equation by changing only coefficients, and check it.'),('6.1.4','write a balanced equation from words.')]
S.append(slide('s05','t-words','Targets and words','Targets','Reading §6.1 Vocabulary',f'''    <div class="stack">
      <div class="card" id="s05-ican" data-label="targets"><p class="tag">I can</p><ul class="ican">
''' + '\n'.join(f'        <li><b>{a}</b>{b}</li>' for a, b in ICAN) + f'''</ul></div>
      <div class="words" id="s05-wa" data-label="words 1 to 4">
{chr(10).join(wcs[:4])}
      </div>
      <div class="words" id="s05-wb" data-label="words 5 to 7">
{chr(10).join(wcs[4:7])}
      </div>
      <div class="words" id="s05-wc" data-label="words 8 to 10">
{chr(10).join(wcs[7:])}
      </div>
    </div>
    <div class="legend" id="s05-leg" data-label="color code"><span><i class="i-g">g</i>grams (mass)</span><span><i class="i-mol">mol</i>moles (amount)</span><span><i class="i-n">#</i>particles (number)</span><span><i class="i-cat">+</i>cation</span><span><i class="i-an">−</i>anion</span><span><i class="i-atom">O</i>atom (CPK color = element)</span></div>''',
 'Unit 6 color code, Unit 5\'s word for word: grams amber, moles teal, particles violet; cation red with +, anion blue with −; atoms in CPK colors with the symbol on every sphere. '
 'In this lesson coefficients and atom counts are counts, so they are violet; molar masses and balance readings are amber; moles are teal; a formula is a name, in black; the gray dashed badges are status and safety notes, not quantities. '
 'Spanish cognates from the unit glossary. "Buoyancy" and "polyatomic ion" are not word cards: they are said in plain words first on their slides ("an upward push from the air", "a group of atoms with a charge"; polyatomic ion is a Unit 4 term, ion poliatómico).',
 [dict(show='s05-ican',note='Read the four targets. Students copy 6.1.1 to 6.1.4. They rate themselves on slide 25.'),
  dict(hide='s05-ican',show='s05-wa',note='Choral reading: English term, then the Spanish cognate. Stress: reactants are used up, products are made; a coefficient counts particles or moles.'),
  dict(hide='s05-wa',show='s05-wb',note='The next three words, the same way. A subscript counts atoms inside one molecule; a state symbol follows the formula.'),
  dict(hide='s05-wb',show='s05-wc',note='The last three words. The law of conservation of mass is the reason an equation must balance; oxygen gas is a diatomic molecule, O₂.'),
  dict(show='s05-leg',note='Color code: grams amber, moles teal, particles violet; cation red with +, anion blue with −; atoms in CPK colors. Here violet also marks coefficients and atom counts.')]))
# ---------- 6 reading an equation (wide: the water scene needs the width; a side column for the rule and the check)
S.append(slide('s06','t-concept wide','Reading an equation','Reading equations','Reading §6.1.1',f'''    {sim('s06-sim','rxnAtoms','Two hydrogen molecules and one oxygen molecule in 3D; their bonds break, the atoms regroup and two water molecules form; then the equation with its parts and the baking soda equation.')}
{band('s06',2,[(f'Two {H2} molecules meet one {O2} molecule.',None),('Predict: when they react, will any atom be lost?','predict'),('Their bonds break apart.','break'),
  ('The same atoms move into new groups.','move'),('Two water molecules form. Still 4 H and 2 O.','form'),('The bricks were atoms: white H, red O.','the bricks'),
  ('The equation tells the same story with formulas.','the equation')],[[badge('s06-bd','hox')]])}
    <div class="sidecol col acc" id="s06-side">
      {badge('s06-sb','hox','side')}
{card('s06-rule','Rule','Reactants are on the left. Products are on the right. The arrow means yields.','rule','rule reg')}
{check('s06','The baking soda reaction: which substances are the products?',[f'NaCH<sub>3</sub>COO, {H2O} and {CO2}',f'NaHCO<sub>3</sub> and CH<sub>3</sub>COOH',f'{CO2} only'],True,'A. Everything right of the arrow is made.','A',
  ['Right. All three are right of the arrow.','Those are left of the arrow. They are the reactants.','CO₂ is the gas you see. Two more products form.'])}
    </div>''',
 'The reading\'s Watch the atoms (§6.1.1): two H₂ molecules and one O₂ molecule; the bonds break; the same atoms regroup; two H₂O molecules form, still 4 H and 2 O. ' + SAFEN['hox'] + ' '
 '"Schematic" (judgment call 14): the motion shows which atoms end up together, not the path they take; real reactions involve vastly more particles. '
 'The arrow is read "yields" or "produces"; the plus sign on the left means "reacts with", on the right "and". The check is the item bank\'s r1 question asked on the driving question\'s reaction (judgment call 3). Misconception: "the products are only what you can see".',
 [dict(show=['s06-row','s06-p0','s06-bd'],stage='s06-sim:water/start',focus='s06-sim',note='Two H₂ molecules and one O₂ molecule: 4 hydrogen atoms and 2 oxygen atoms. The badge: this mixture explodes when lit, so it is a simulation only.'),
  dict(hide='s06-p0',show='s06-p1',note='Prediction: when they react, will any atom be lost? Hands up for yes, then no. Count; do not judge. Listen for "the hydrogen burns away".'),
  dict(hide='s06-p1',show='s06-p2',stage='s06-sim:water/break',note='The bonds in the reactant molecules break: the H atoms part, the O atoms part.'),
  dict(hide='s06-p2',show='s06-p3',stage='s06-sim:water/move',note='The same atoms move into new groups. The motion is schematic: it shows which atoms end up together, not the path.'),
  dict(hide='s06-p3',show='s06-p4',stage='s06-sim:water/form',note='New bonds form: two water molecules. Count with the class from the tally: still 4 H and 2 O. No atom was lost.'),
  dict(hide='s06-p4',show='s06-p5',note='The hook\'s bricks were atoms: white for hydrogen, red for oxygen. The same bricks, new toys: the same atoms, new molecules.'),
  dict(hide='s06-p5',show='s06-p6',stage='s06-sim:water/parts',note='The equation tells the same story with formulas: 2H₂(g) + O₂(g) → 2H₂O(l). "yields" over the arrow; reactants (used up) on the left, products (made) on the right.'),
  dict(hide='s06-row',show=['s06-side','s06-rule','s06-sb'],note='Students copy the rule card (reading §6.1.1): reactants left, products right, the arrow means yields.'),
  dict(hide='s06-sb',show='s06-check',stage='s06-sim:vinegar/eq',note='Hands up for A, B or C. The animation shows the baking soda equation alone, with no labels.'),
  dict(show='s06-ans',stage='s06-sim:vinegar/eqparts',cls={'s06-a':'right','s06-check':'done'},note=ans_note('A','everything right of the arrow is made: NaCH₃COO, H₂O and CO₂.',[('B','NaHCO₃ and CH₃COOH','those are left of the arrow; they are the reactants.'),('C','CO₂ only','CO₂ is the gas you see; two more products form.')]))]))
# ---------- 7 state symbols (cw: the four symbol cards and the check in the column)
SY = [('s','ic-solid','solid',f'Mg(s), magnesium ribbon','a cube of particles'),('l','ic-liquid','liquid',f'{H2O}(l), liquid water','a drop'),
      ('g','ic-gasb','gas',f'{CO2}(g), carbon dioxide','bubbles'),('aq','ic-aq','dissolved in water',f'CH<sub>3</sub>COOH(aq), the acid in vinegar','a beaker with particles spread out')]
syc = '\n'.join(f'''      <div class="card symc" id="s07-{k}" data-label="({k})">{use(ic,"Icon: "+icl)}<p><b>({k})</b> {nm} · {ex}</p></div>''' for k, ic, nm, ex, icl in SY)
S.append(slide('s07','t-concept cw','State symbols','Reading equations','Reading §6.1.1',f'''    <div class="col acc" id="s07-left">
{card('s07-c0','State symbol',"A state symbol shows a substance's state. It follows the formula.",'state symbol')}
{card('s07-pred','Predict','Vinegar is acetic acid dissolved in water. Which state is that?','predict')}
{syc}
    </div>
    <div class="col acc" id="s07-right">
{card('s07-rule','Rule','(s) solid, (l) liquid, (g) gas, (aq) dissolved in water.','rule','rule reg')}
{check('s07','Baking soda is a white powder. How is it written?',['NaHCO<sub>3</sub>(s)','NaHCO<sub>3</sub>(aq)','NaHCO<sub>3</sub>(l)'],False,'A. A powder is a solid, so (s).','A',
  ['Right. A powder is a solid.','(aq) means dissolved in water. A dry powder is a solid.','(l) is for a pure liquid. A powder is a solid.'])}
    </div>
    <div class="card strip" id="s07-strip" data-label="the reaction with state symbols"><p class="tag">The baking soda reaction, with state symbols</p><p class="eqline"><span class="nw">NaHCO<sub>3</sub>(s) + CH<sub>3</sub>COOH(aq) →</span> <span class="nw">NaCH<sub>3</sub>COO(aq) + {H2O}(l) + {CO2}(g)</span></p></div>''',
 'The reading\'s table of state symbols (§6.1.1). The (s) card names magnesium ribbon, the reading\'s other solid: its own (s) example is baking soda, the check\'s answer (item 17). '
 'The item bank\'s r3, (aq) after CH₃COOH, is the warm-up on slide 14. Misconception: "(aq) means a liquid"; (l) is a pure liquid such as water, (aq) is dissolved in water.',
 [dict(show='s07-c0',note='A state symbol shows a substance\'s state and follows its formula. Read it aloud.'),
  dict(show='s07-pred',note='Prediction: vinegar is acetic acid dissolved in water. Which state is that? Students write a guess. Listen for "liquid".'),
  dict(hide=['s07-c0','s07-pred'],show='s07-s',note='(s) solid: magnesium ribbon, Mg(s). The particles sit packed in place.'),
  dict(show='s07-l',note='(l) liquid: liquid water, H₂O(l).'),
  dict(show='s07-g',note='(g) gas: carbon dioxide, CO₂(g), the bubbles in the fizz.'),
  dict(show='s07-aq',note='(aq) dissolved in water: the acid in vinegar, CH₃COOH(aq). The prediction\'s answer: (aq), not (l).'),
  dict(show='s07-rule',cls={'s07-left':'half','s07-right':'on'},note='Students copy the rule card: (s) solid, (l) liquid, (g) gas, (aq) dissolved in water.'),
  dict(show='s07-check',note='Hands up for A, B or C.'),
  dict(show='s07-ans',cls={'s07-a':'right','s07-check':'done'},note=ans_note('A','a powder is a solid, so (s).',[('B','NaHCO₃(aq)','(aq) means dissolved in water; a dry powder is a solid.'),('C','NaHCO₃(l)','(l) is for a pure liquid; a powder is a solid.')])),
  dict(hide=['s07-s','s07-l','s07-g','s07-aq','s07-rule','s07-check'],show='s07-strip',cls={'s07-left':'half','s07-right':'on'},note='The whole baking soda reaction with state symbols: NaHCO₃(s) + CH₃COOH(aq) → NaCH₃COO(aq) + H₂O(l) + CO₂(g). Read each symbol aloud.')]))
# ---------- 8 coefficients count particles (wide)
S.append(slide('s08','t-concept wide','Coefficients count particles','Reading equations','Reading §6.1.1',f'''{cover('s08-pq',f'<div class="card prompt"><p class="tag">Predict</p><p class="big">2{H2O}: how many molecules? How many H atoms?</p></div>','predict')}
    {sim('s08-sim','rxnAtoms','Two water molecules in 3D beside a large 2H2O with its coefficient and subscript labeled; the atoms in 2H2O; the water equation read in molecules and in moles; then the baking soda equation.')}
{band('s08',2,[('The 2 in front counts molecules: two water molecules.',None),('A coefficient multiplies every atom: 2 × 2 = 4 H, 2 × 1 = 2 O.','the atoms'),
  (f'A coefficient of 1 is not written. {O2} means one {O2}.','coefficient 1'),('Read it in molecules, or read it in moles.','molecules or moles')])}
    <div class="sidecol col acc" id="s08-side">
{card('s08-u5','Unit 5',f'In Unit 5, coefficient meant the 6.022 in 6.022 × 10<sup>23</sup>. Here it is the number in front of a formula.','Unit 5')}
{card('s08-rule','Rule','A coefficient counts particles or moles. It multiplies each atom in its formula.','rule','rule reg')}
{check('s08','Count the O atoms on the product side of the baking soda reaction.',['5','3','4'],False,f'A. NaCH<sub>3</sub>COO 2, {H2O} 1, {CO2} 2: 5 O atoms. Every coefficient here is 1, not written.','A',
  ['Right: 2 + 1 + 2 = 5.','That counts one O per product. Read the subscripts.','NaCH₃COO holds two O atoms. The total is 5.'])}
    </div>''',
 'The reading\'s "One word, two uses" box (§6.1.1): in Unit 5 a coefficient was the 6.022 in 6.022 × 10²³; in an equation it is the number in front of a formula. The left side of the baking soda reaction has 3 + 2 = 5 O too; slide 11 counts it. '
 'Misconceptions: "a coefficient changes the formula" (the item bank\'s r2, "two O atoms"); "a coefficient is a mass in grams" (2H₂O is two molecules or 2 mol, never 2 g). The bank files r6 under 6.1.2 (judgment call 4).',
 [dict(show='s08-pq',note='Prediction: 2H₂O, how many molecules, how many H atoms? Students write both numbers. Listen for "2 H atoms" (the subscript alone) and "2 g".'),
  dict(hide='s08-pq',show=['s08-sim','s08-row','s08-p0'],stage='s08-sim:count/2H2O',focus='s08-sim',note='The 2 in front is the coefficient: two water molecules. The subscript 2 counts the H atoms inside each molecule.'),
  dict(hide='s08-p0',show='s08-p1',stage='s08-sim:count/atoms',note='A coefficient multiplies every atom in its formula: 2 × 2 = 4 H, 2 × 1 = 2 O. The prediction\'s answers: 2 molecules, 4 H atoms.'),
  dict(hide='s08-p1',show='s08-p2',note='A coefficient of 1 is not written: O₂ in an equation means one O₂ molecule.'),
  dict(hide='s08-p2',show='s08-p3',stage='s08-sim:count/moles',note='Read 2H₂ + O₂ → 2H₂O two ways: 2 H₂ molecules + 1 O₂ molecule → 2 H₂O molecules, or 2 mol H₂ + 1 mol O₂ → 2 mol H₂O.'),
  dict(hide='s08-row',show=['s08-side','s08-u5'],note='One word, two uses: in Unit 5, coefficient meant the 6.022 in 6.022 × 10²³. Here it is the number in front of a formula.'),
  dict(show='s08-rule',note='Students copy the rule card: a coefficient counts particles or moles and multiplies every atom in its formula.'),
  dict(show='s08-check',stage='s08-sim:vinegar/eq',note='Hands up for A, B or C. The animation shows the baking soda equation alone; no counts.'),
  dict(show='s08-ans',stage='s08-sim:vinegar/eqO',cls={'s08-a':'right','s08-check':'done'},note=ans_note('A','NaCH₃COO 2, H₂O 1, CO₂ 2: 5 O atoms; every coefficient here is 1.',[('B','3','that counts one O per product; read the subscripts.'),('C','4','NaCH₃COO holds two O atoms; the total is 5.')]))]))
# ---------- 9 where did the mass go? (wide)
S.append(slide('s09','t-concept wide','Where did the mass go?','Conservation of mass','Reading §6.1.2',f'''    {sim('s09-sim','balanceCups','An open cup on a digital balance; baking soda tips in and it fizzes, the reading falls; then a sealed, rigid jar whose reading stays the same; both side by side; the gas leaving the cup.')}
{band('s09',2,[('An open cup on a balance: 27.20 g.',None),('They mix and fizz. The reading falls to 26.68 g.','fizz'),('Predict: where could the 0.52 g have gone?','predict'),
  ('The same amounts in a sealed, rigid jar: 171.20 g.','jar'),('It fizzes too. The reading stays at 171.20 g.','jar fizz')],[[badge('s09-bd','vin')]])}
    <div class="sidecol col acc" id="s09-side">
      {badge('s09-sb','vin','side')}
{check('s09','The open cup\'s reading fell by 0.52 g. Why?',['Carbon dioxide gas left the cup, carrying its mass.','Some mass was destroyed.','The bubbles made the liquid lighter.'],True,'A. The gas carried 0.52 g into the room.','A',
  ['Right. The mass is in the gas that escaped.','Mass is never destroyed. The sealed jar shows it.','The bubbles are the gas. When they leave, their mass leaves the balance.'])}
{card('s09-rule','Rule','Mass is conserved. An open cup loses only the gas that escapes.','rule','rule reg')}
    </div>''',
 'The launch already showed both readings, so the prediction asks why (judgment call 5). The hook\'s brick that left the pan: the gas is the piece that leaves. '
 'The numbers are calculated: 1.00 g of baking soda makes 0.524 g of carbon dioxide (Lesson 6.4 shows how: 1.00 g ÷ 84.01 g/mol = 0.01190 mol NaHCO₃, which gives 0.01190 mol CO₂; 0.01190 mol × 44.01 g/mol = 0.524 g), and a real cup loses a little less, because some gas stays dissolved. '
 'The item bank\'s r4 says "about 0.5 g"; the screen shows 0.52 g (item 19). r5 (the jar stays the same) is the launch\'s evidence, not a check. ' + SAFEN['vin'],
 [dict(show=['s09-row','s09-p0','s09-bd'],stage='s09-sim:open/start',focus='s09-sim',note='An open cup of vinegar on a digital balance, a dish of baking soda above it: 27.20 g. The readings are simulated. A class activity: eye protection on.'),
  dict(hide='s09-p0',show='s09-p1',stage='s09-sim:open/fizz',note='The dish tips; they mix and fizz; bubbles rise and leave the top. The reading falls to 26.68 g: change −0.52 g.'),
  dict(hide='s09-p1',show='s09-p2',note='Prediction: where could the 0.52 g have gone? Students write a guess. Listen for "it was destroyed" and "gas weighs nothing". Recall the brick that left the pan.'),
  dict(hide='s09-p2',show='s09-p3',stage='s09-sim:jar/start',note='The same amounts in a sealed, rigid jar with its lid: 171.20 g.'),
  dict(hide='s09-p3',show='s09-p4',stage='s09-sim:jar/fizz',note='It fizzes too; the bubbles stay inside under the lid. The reading stays at 171.20 g: change 0.00 g.'),
  dict(hide='s09-row',show=['s09-side','s09-check','s09-sb'],stage='s09-sim:both',note='Hands up for A, B or C. Both balances side by side at their end readings and changes; no arrows, no words about the gas.'),
  dict(show='s09-ans',stage='s09-sim:both/gas',cls={'s09-a':'right','s09-check':'done'},note=ans_note('A','the gas carried 0.52 g into the room; the jar kept it.',[('B','some mass was destroyed','mass is never destroyed; the sealed jar shows it.'),('C','the bubbles made the liquid lighter','the bubbles are the gas; when they leave, their mass leaves the balance.')])),
  dict(show='s09-rule',note='Students copy the rule card: mass is conserved; an open cup loses only the gas that escapes. This answers the driving question.')]))
# ---------- 10 a fair test (wide)
S.append(slide('s10','t-concept wide','A fair test','Conservation of mass','Reading §6.1.2',f'''    {sim('s10-sim','balanceCups','A sealed plastic bag with vinegar and baking soda on a digital balance; the bag swells and the reading falls; arrows show the air pushing up on the bag.')}
{band('s10',2,[('A sealed plastic bag on the balance: 26.20 g.',None),('Predict: nothing can escape the bag. Will the reading stay the same?','predict'),
  ('The bag swells. The reading falls about 0.3 g, to 25.86 g.','swell')],[[badge('s10-bd','vin')]])}
    <div class="sidecol col acc" id="s10-side">
      {badge('s10-sb','vin','side')}
{check('s10','Nothing escaped, yet the reading fell. Which explanation fits?',['Air pushes up on the swollen bag. No mass was lost.','Gas leaked out.','Some mass was destroyed.'],True,'A. The bag pushes air aside (buoyancy).','A',
  ['Right. Every atom is still in the bag.','A tight bag does this too. The air pushes up on it.','Mass is never destroyed. The air\'s upward push lowers the reading.'])}
{card('s10-rule','Rule','A fair test traps every product, even gases. A rigid jar does not swell.','rule','rule reg')}
      <div class="card hist" id="s10-hist" data-label="history"><p class="tag">History</p><div class="hrow">{use('ic-vessel','Icon: a sealed glass vessel')}<p>Early 1770s: Lavoisier heated tin in sealed glass vessels. The tin gained mass. The sealed vessel's mass did not change.</p></div></div>
{card('s10-lom','Lomonosov','Lomonosov saw the same in 1756. It was not published at the time.','Lomonosov')}
    </div>''',
 'The bag swells by about 0.29 L, which pushes aside about 0.34 g of air (notes only; gas volumes are Unit 7). An upward push from the air on the swollen bag (buoyancy) lowers the reading; no mass was lost. '
 'Lavoisier\'s tin gained mass from the air inside the vessel; his 1789 textbook, Traité élémentaire de chimie, made conservation of mass a working rule. '
 'Lomonosov (item 16): the blueprint\'s data notes say his 1756 result "was not published at the time"; the reading says "never published". The slide uses the data notes\' wording. SEP 2(D) and 4(B): a fair test controls what can enter or leave. ' + SAFEN['vin'],
 [dict(show=['s10-row','s10-p0','s10-bd'],stage='s10-sim:bag/start',focus='s10-sim',note='A sealed plastic bag holding vinegar and a little baking soda, flat on the balance: 26.20 g. The same class activity: eye protection.'),
  dict(hide='s10-p0',show='s10-p1',note='Prediction: nothing can escape the bag. Will the reading stay the same? Hands up for yes, then no. Listen for "it stays the same".'),
  dict(hide='s10-p1',show='s10-p2',stage='s10-sim:bag/swell',note='The bag swells and the reading falls about 0.3 g, to 25.86 g: change −0.34 g. Ask: did anything leave?'),
  dict(hide='s10-row',show=['s10-side','s10-check','s10-sb'],note='Hands up for A, B or C. The swollen bag and its reading stay on screen; no arrows yet.'),
  dict(show='s10-ans',stage='s10-sim:bag/buoy',cls={'s10-a':'right','s10-check':'done'},note=ans_note('A','the bag pushes air aside, and the air pushes up on it (buoyancy); no mass was lost.',[('B','gas leaked out','a tight bag does this too; the air pushes up on it.'),('C','mass was destroyed','mass is never destroyed; the air\'s upward push lowers the reading.')])),
  dict(hide='s10-check',show='s10-rule',note='Students copy the rule card: a fair test traps every product, even gases; a rigid jar does not swell.'),
  dict(show='s10-hist',note='Early 1770s: Lavoisier heated tin in sealed glass vessels. The tin gained mass, but the sealed vessel\'s mass did not change. The tin\'s extra mass came from the air inside.'),
  dict(show='s10-lom',note='Lomonosov saw the same in 1756; it was not published at the time. Lavoisier\'s 1789 textbook made conservation of mass a working rule.')]))
# ---------- 11 why equations balance (wide)
S.append(slide('s11','t-concept wide','Why equations balance','Conservation of mass','Reading §6.1.2',f'''    {sim('s11-sim','rxnAtoms','Acetic acid, a hydrogen carbonate ion and a sodium ion in 3D; bonds break, the atoms regroup into acetate, water and carbon dioxide; the outlined carbon ends in carbon dioxide; then the molar masses; then the water equation and its masses.')}
{band('s11',2,[(f'Acetic acid meets {HCO3} from baking soda. {NAP} waits nearby.',None),('Predict: where will the carbon in CO<sub>2</sub> come from?','predict'),
  (f'The acid gives up H<sup>+</sup>. One C–O bond of {HCO3} breaks.','break'),(f'The H<sup>+</sup> joins the OH group.','move'),
  (f'Acetate, water and carbon dioxide form. {NAP} does not change.','form'),(f'The carbon in {CO2} came from baking soda.','the carbon'),
  ('Predict: will both sides have the same mass?','predict mass'),('Add the masses: 144.06 g on each side.','the masses')],[[badge('s11-bd','vin'),capline('s11-cap')]])}
    <div class="sidecol col acc" id="s11-side">
      {badge('s11-sb','vin','side')}
      {capline('s11-cap2')}
{card('s11-rule','Rule','No atom is made or lost. Both sides have the same atoms and the same mass.','rule','rule reg')}
{check('s11',f'2{H2} + {O2} → 2{H2O}. The reactants are 36.04 g. What mass of product forms?',['36.04 g','18.02 g','34.02 g'],False,'A. 2 × 18.02 = 36.04 g. Multiply each molar mass by its coefficient.','A',
  ['Right. Mass is conserved.','That is 1 mol of water. The coefficient is 2.','That adds 2.02 + 32.00 and skips the 2 in 2H₂.'])}
    </div>''',
 'The reading\'s scene (§6.1.2): acetic acid gives up H⁺; one C–O bond of HCO₃⁻ breaks; the H⁺ joins the OH group; acetate, water and carbon dioxide form; Na⁺ does not change. The outlined carbon atom ends in CO₂: it came from baking soda (the reading\'s Try it). '
 'Every coefficient here is 1. The masses, from the CIAAW atomic masses: NaHCO₃ 84.01, CH₃COOH 60.05, NaCH₃COO 82.03, H₂O 18.02, CO₂ 44.01 g/mol; 84.01 + 60.05 = 144.06 g and 82.03 + 18.02 + 44.01 = 144.06 g. '
 'The item bank\'s r7 wrong sums: 100.04 leaves out CO₂, 126.04 leaves out water. Misconception: "every element appears on both sides, so it is balanced": H₂ + O₂ → H₂O has two O on the left and one on the right. ' + SAFEN['vin'],
 [dict(show=['s11-row','s11-p0','s11-bd','s11-cap'],stage='s11-sim:vinegar/start',focus='s11-sim',note='Acetic acid, CH₃COOH, and a hydrogen carbonate ion, HCO₃⁻, from baking soda; Na⁺ is nearby. Read the caption: atom colors show the element, not the charge; the badges show the charges.'),
  dict(hide='s11-p0',show='s11-p1',note='Prediction: where will the carbon in CO₂ come from, the acid or the baking soda? Hands up. The outlined carbon is the one to watch.'),
  dict(hide='s11-p1',show='s11-p2',stage='s11-sim:vinegar/break',note='The acid gives up its H⁺: that O–H bond breaks, and one C–O bond of HCO₃⁻ breaks.'),
  dict(hide='s11-p2',show='s11-p3',stage='s11-sim:vinegar/move',note='The H⁺ joins the OH group of the hydrogen carbonate: that will be the water.'),
  dict(hide='s11-p3',show='s11-p4',stage='s11-sim:vinegar/form',note='Products: an acetate ion, a water molecule and a carbon dioxide molecule. Na⁺ did not change. The tally: Na 1 | 1, H 5 | 5, C 3 | 3, O 5 | 5.'),
  dict(hide='s11-p4',show='s11-p5',note='The outlined carbon ended in CO₂: the carbon in carbon dioxide came from baking soda. The prediction\'s answer.'),
  dict(hide='s11-p5',show='s11-p6',note='Prediction: will both sides have the same mass? Hands up for yes, then no.'),
  dict(hide='s11-p6',show='s11-p7',stage='s11-sim:vinegar/mass',note='Add the molar masses: 84.01 + 60.05 = 144.06 g; 82.03 + 18.02 + 44.01 = 144.06 g. The same atoms, the same mass.'),
  dict(hide='s11-row',show=['s11-side','s11-rule','s11-sb','s11-cap2'],note='Students copy the rule card: no atom is made or lost; both sides have the same atoms and the same mass.'),
  dict(hide=['s11-sb','s11-cap2'],show='s11-check',stage='s11-sim:water/massgiven',note='Hands up for A, B or C. The reactants\' sum is on screen; the product\'s mass is a question mark.'),
  dict(show='s11-ans',stage='s11-sim:water/mass',cls={'s11-a':'right','s11-check':'done'},note=ans_note('A','2 × 18.02 = 36.04 g; multiply each molar mass by its coefficient.',[('B','18.02 g','that is 1 mol of water; the coefficient is 2.'),('C','34.02 g','that adds 2.02 + 32.00 and skips the 2 in 2H₂.')])+' Then ask: which equation has two O on the left and one on the right? H₂ + O₂ → H₂O: every element appears on both sides, but it is not balanced.')]))
# ---------- 12 coefficients, not subscripts (wide)
S.append(slide('s12','t-concept wide','Coefficients, not subscripts','Balancing','Reading §6.1.3',f'''{cover('s12-pq',f'<div class="card prompt"><p class="tag">Predict</p><p class="big">Water is {H2O}. Could we write {H2O2} to get more oxygen?</p></div>','predict')}
    {sim('s12-sim','rxnAtoms','Two water molecules beside one hydrogen peroxide molecule in 3D, each turning slowly; their counts and molar masses; then a student\'s equation and its fix.')}
{band('s12',1,[(f'2{H2O}: two water molecules. {H2O2}: one hydrogen peroxide molecule.',None),('Both have 2 O atoms. Only one is water.','oxygen')])}
    <div class="sidecol col acc" id="s12-side">
{card('s12-c1',H2O2,f'{H2O2} is hydrogen peroxide, a bleach. Never swallow it.','hydrogen peroxide')}
{card('s12-rule','Rule','Balance with coefficients only. A new subscript makes a new substance.','rule','rule reg')}
{check('s12',f'A student "balances" {H2} + {O2} → {H2O} this way. What went wrong?',['A subscript changed, making hydrogen peroxide.','Nothing. The atoms now match.','A coefficient was changed.'],True,f'A. Use coefficients: 2{H2} + {O2} → 2{H2O}.','A',
  ['Right. Only coefficients may change.','The atoms match, but the product is no longer water.','The 2 went inside the formula. That is a subscript.'])}
    </div>''',
 'The bench\'s "Change a subscript" demonstration: H₂O is water, 18.02 g/mol; H₂O₂ is hydrogen peroxide, 34.01 g/mol; the substance and its molar mass change. Both models are the reading\'s (NIST CCCBDB), at one scale. '
 'The item bank\'s s5 is the warm-up (slide 14). Misconception: "a subscript may be changed to balance, if the atoms then match" (r8, s5).',
 [dict(show='s12-pq',note='Prediction: water is H₂O. Could we write H₂O₂ to get more oxygen? Hands up for yes, then no. Listen for "yes, then the O atoms match".'),
  dict(hide='s12-pq',show=['s12-sim','s12-row','s12-p0'],stage='s12-sim:pair/models',focus='s12-sim',note='Two water molecules, 2H₂O, beside one hydrogen peroxide molecule, H₂O₂. Each turns slowly: look at the shapes.'),
  dict(hide='s12-p0',show='s12-p1',stage='s12-sim:pair/oxygen',note='2H₂O: 4 H and 2 O, water, 18.02 g/mol. H₂O₂: 2 H and 2 O, hydrogen peroxide, 34.01 g/mol. Both have 2 O atoms; only one is water.'),
  dict(hide='s12-row',show=['s12-side','s12-c1'],note='H₂O₂ is hydrogen peroxide, a bleach: never swallow it. A different subscript, a different substance.'),
  dict(show='s12-rule',note='Students copy the rule card: balance with coefficients only; a new subscript makes a new substance.'),
  dict(hide='s12-c1',show='s12-check',stage='s12-sim:pair/student',note='Hands up for A, B or C. The student\'s equation and its tally; no verdict.'),
  dict(show='s12-ans',stage='s12-sim:pair/fixed',cls={'s12-a':'right','s12-check':'done'},note=ans_note('A','a subscript changed, so the product is hydrogen peroxide; use coefficients: 2H₂ + O₂ → 2H₂O.',[('B','nothing','the atoms match, but the product is no longer water.'),('C','a coefficient was changed','the 2 went inside the formula; that is a subscript.')]))]))
# ---------- 13 one picture
def colh(n, ic, name, label, vb='0 0 100 100'):
    return f'      <div class="colh slot"><div class="colin" data-b="s13-c{n}" data-label="{name}">{use(ic,label,vb=vb)}<p>{name}</p></div></div>'
rows = [('What happens',['Atoms change partners. None is made or lost.','The total mass stays the same.','Both sides have the same atoms.'],'s13-r1','what happens'),
        ('Evidence',['4 H and 2 O before and after.','The sealed jar stays at 171.20 g.','144.06 g on each side.'],'s13-r2','evidence'),
        ('Watch for',['Coefficient × subscript counts the atoms.','An open cup loses the escaping gas.','Change coefficients, never subscripts.'],'s13-r3','watch for')]
rh = ''
for name, cells, b, lab in rows:
    rh += f'      <p class="rh">{name}</p>\n' + ''.join(f'      <p class="cell slot lbl"><span data-b="{b}"{" data-label=%s" % js(lab) if i==0 else ""}>{c}</span></p>\n' for i, c in enumerate(cells))
S.append(slide('s13','t-summary tfill','One picture: same atoms, new partners','Summary','Reading §6.1.1 to §6.1.3',f'''    <div class="g3">
      <span></span>
{colh(1,'ic-scene','Atoms','Icon: two water molecules, the water scene')}
{colh(2,'ic-scale','Mass','Icon: a sealed jar on a balance with its reading','0 0 120 100')}
{colh(3,'ic-eqtally','Equation','Icon: an equation and its tally, equal on both sides','0 0 120 100')}
{rh}    </div>
    <div class="acc s3b">
      <p class="line" id="s13-thread" data-label="the thread">Same atoms, new partners. Count every one.</p>
      <div class="qrow" id="s13-w" data-label="write 90 s"><div><ol class="frames"><li>The open cup got lighter because <span class="gap"></span>.</li><li>A balanced equation shows <span class="gap"></span>.</li></ol><p class="bank"><b>Word bank:</b> <span>carbon dioxide</span> <span>gas</span> <span>escape</span> <span>atoms</span> <span>rearranged</span> <span>the same mass</span> <span>coefficient</span></p></div><div class="timer"></div></div>
    </div>''',
 'One picture closes period 1. Students copy the three columns as one diagram. Period 1 ends here: collect three notebooks as a quick check before period 2.',
 [dict(note='The empty table. Ask: what three things did we learn today about a reaction?'),
  dict(show='s13-c1',note='Atoms: the water scene, the same atoms in new molecules.'),
  dict(show='s13-c2',note='Mass: the sealed jar on its balance.'),
  dict(show='s13-c3',note='Equation: the water equation with its tally.'),
  dict(show='s13-r1',note='What happens: atoms change partners, none is made or lost; the total mass stays the same; both sides have the same atoms.'),
  dict(show='s13-r2',note='Evidence: 4 H and 2 O before and after; the sealed jar stays at 171.20 g; 144.06 g on each side.'),
  dict(show='s13-r3',note='Watch for: coefficient × subscript counts the atoms; an open cup loses the escaping gas; change coefficients, never subscripts.'),
  dict(show='s13-thread',note='The thread line, said together: same atoms, new partners; count every one.'),
  dict(hide='s13-thread',show='s13-w',timer=90,note='Ninety seconds of writing with the frames and the word bank. End of period 1; collect three notebooks.')]))
# ---------- 14 warm-up
S.append(slide('s14','t-turn two','Warm-up','Warm-up','Reading §6.1.1 to §6.1.3',f'''    <div class="qrow">
      <div class="card"><p>Answer in your notebook.</p></div>
      <div class="timer"></div>
    </div>
    <table class="tbl fill wu" id="s14-tbl">
      <thead><tr><th>Question</th><th>Answer</th></tr></thead>
      <tbody>
        <tr><td>How many H atoms are on each side<br>of 2{H2} + {O2} → 2{H2O}?</td><td class="slot"><span data-b="s14-a1" data-label="answer 1">4 on each side: 2 × 2.</span></td></tr>
        <tr><td>What does (aq) after<br>CH<sub>3</sub>COOH mean?</td><td class="slot"><span data-b="s14-a2" data-label="answer 2">Dissolved in water,<br>as the acid in vinegar is.</span></td></tr>
        <tr><td>Why may you not change<br>a subscript to balance?</td><td class="slot"><span data-b="s14-a3" data-label="answer 3">A new subscript makes<br>a new substance.</span></td></tr>
      </tbody>
    </table>''',
 'Period 2 starts here. The three questions retrieve period 1: counting atoms with coefficients (6.1.1), a state symbol (the item bank\'s r3) and the subscript rule (s5).',
 [dict(note='Students read the three questions while you take attendance.'),
  dict(timer=90,label='timer 90 s',note='Ninety seconds. Students answer in the notebook.'),
  dict(show='s14-a1',note='4 H on each side: 2 × 2 on the left, 2 × 2 on the right. Misconception: "2 H atoms" (the subscript alone).'),
  dict(show='s14-a2',note='(aq): dissolved in water, as the acid in vinegar is. Misconception: "(aq) means a liquid".'),
  dict(show='s14-a3',note='A new subscript makes a new substance: H₂O is water, H₂O₂ is hydrogen peroxide.')]))
# ---------- 15 balancing step by step (wide; the rule first)
ORDER = ['Write correct formulas. Never change them.','Balance elements found in one substance per side.','Keep a polyatomic ion together.','Balance H and O last.','Use the smallest whole numbers. Count again.']
ordl = ''.join(f'<li><span class="k">{k+1}</span><span>{t}</span></li>' for k, t in enumerate(ORDER))
S.append(slide('s15','t-concept wide','Balancing step by step','Balancing','Reading §6.1.3',f'''{cover('s15-rc',f'<div class="card rule reg ordc"><p class="tag">Rule: the balancing order</p><ol class="steps ord">{ordl}</ol></div>','the balancing order')}
    {sim('s15-sim','balBench','The balancing bench: the methane equation as term boxes with its tally under it; coefficients change one at a time; then propane.')}
{band('s15',2,[(f'Methane burns: CH<sub>4</sub> + {O2} → {CO2} + {H2O}.',None),('Predict: which element should we balance first?','predict'),
  ('C: 1 on each side. Already balanced.','C'),(f'H: 4 on the left. Write 2{H2O}.','H'),(f'O: now 2 + 2 = 4 on the right. Write 2{O2}.','O'),
  ('Check: C 1 = 1, H 4 = 4, O 4 = 4.','check')],[[badge('s15-bd','fuel')]])}
    <div class="sidecol col acc" id="s15-side">
      {badge('s15-sb','fuel','side')}
{card('s15-c1','Count again','Change one coefficient, then count every atom again.','count again')}
{check('s15',f'C<sub>3</sub>H<sub>8</sub> + {O2} → {CO2} + {H2O}: which element is best left until last?',['Oxygen','Carbon','Hydrogen'],False,f'A. O is in both products. {O2} holds only oxygen, so set it last.','A',
  ['Right. Setting O₂ last upsets nothing else.','C is in one substance per side. Start with it.','H is in one substance per side here. Do it second.'])}
    </div>''',
 'The reading\'s Watch (§6.1.3): methane, CH₄ + O₂ → CO₂ + H₂O; C first (1 = 1), then H (2H₂O), then O (2O₂); check: C 1 = 1, H 4 = 4, O 4 = 4. The item bank\'s s6 (2O₂) is its answer. '
 'The propane balance is slide 19\'s I do. ' + SAFEN['fuel'] + ' Misconception: "balanced when every element appears on both sides".',
 [dict(show='s15-rc',note='The rule first: the balancing order. Read the five steps; students copy them. Every balance on this slide follows it.'),
  dict(hide='s15-rc',show=['s15-sim','s15-row','s15-p0','s15-bd'],stage='s15-sim:methane/skeleton',focus='s15-sim',note='Methane burns: CH₄ + O₂ → CO₂ + H₂O. The tally: C 1 | 1 =, H 4 | 2 ≠, O 2 | 3 ≠. A flammable fuel: a teacher demonstration or a simulation only.'),
  dict(hide='s15-p0',show='s15-p1',note='Prediction: which element should we balance first? Hands up: C, H or O. Listen for "O, it is in everything".'),
  dict(hide='s15-p1',show='s15-p2',stage='s15-sim:methane/C',note='C: 1 on each side. Already balanced. C is in one substance per side, so it comes first.'),
  dict(hide='s15-p2',show='s15-p3',stage='s15-sim:methane/H',note='H: 4 on the left, 2 on the right. Write 2H₂O: now 4 = 4.'),
  dict(hide='s15-p3',show='s15-p4',stage='s15-sim:methane/O',note='O: now 2 + 2 = 4 on the right, 2 on the left. Write 2O₂: 4 = 4.'),
  dict(hide='s15-p4',show='s15-p5',stage='s15-sim:methane/check',note='Check every element: C 1 = 1, H 4 = 4, O 4 = 4. 1, 2, 1, 2 share no factor: the smallest whole numbers.'),
  dict(hide='s15-row',show=['s15-side','s15-c1','s15-sb'],note='Change one coefficient, then count every atom again: a change can upset an element you already balanced.'),
  dict(show='s15-check',stage='s15-sim:propane/skeleton',note='Hands up for A, B or C. The propane skeleton with its tally; no coefficients, no highlight.'),
  dict(show='s15-ans',stage='s15-sim:propane/last',cls={'s15-a':'right','s15-check':'done'},note=ans_note('A','O is in both products; O₂ holds only oxygen, so set it last.',[('B','carbon','C is in one substance per side; start with it.'),('C','hydrogen','H is in one substance per side here; do it second.')]))]))
# ---------- 16 ions as units, smallest numbers (wide)
S.append(slide('s16','t-concept wide','Ions as units, smallest numbers','Balancing','Reading §6.1.3',f'''    {sim('s16-sim','balBench','The balancing bench: copper in silver nitrate with nitrate counted as one unit; then ammonia doubled and halved; then hydrogen peroxide.')}
{band('s16',2,[('Copper in silver nitrate: Cu + AgNO<sub>3</sub> → Cu(NO<sub>3</sub>)<sub>2</sub> + Ag.',None),
  ('Predict: Cu(NO<sub>3</sub>)<sub>2</sub> holds two nitrates. What goes in front of AgNO<sub>3</sub>?','predict'),
  ('Count nitrate, NO<sub>3</sub>, as one unit. Write 2AgNO<sub>3</sub>.','nitrate'),('Two Ag on the left, so write 2Ag.','silver'),
  (f'Predict: 2N<sub>2</sub> + 6{H2} → 4NH<sub>3</sub>: the atoms match. Is it finished?','predict ammonia'),
  (f'Every coefficient divides by 2: N<sub>2</sub> + 3{H2} → 2NH<sub>3</sub>.','lowest')],[[badge('s16-bd','agno3')]])}
    <div class="sidecol col acc" id="s16-side">
{card('s16-rule','Rule','Keep a polyatomic ion whole. Use the smallest whole numbers.','rule','rule reg')}
{check('s16','Hydrogen peroxide breaks down into water and oxygen. Which equation is balanced?',[f'2{H2O2} → 2{H2O} + {O2}',f'{H2O2} → {H2O} + {O2}',f'{H2O2} → {H2} + {O2}'],True,'A. 4 H and 4 O on each side.','A',
  ['Right: H 4 = 4, O 4 = 4.','Count O: 2 on the left, 3 on the right.','The products are water and oxygen, not hydrogen.'])}
    </div>''',
 'The reading\'s §6.1.3: copper in silver nitrate, Cu + 2AgNO₃ → Cu(NO₃)₂ + 2Ag, with nitrate counted as one unit; a group of atoms with a charge is a polyatomic ion (Unit 4; ion poliatómico). ' + SAFEN['agno3'] + ' '
 'The item bank\'s r9 (ammonia in lowest terms) is the ammonia frames\' content; the reading\'s §6.1.3 Finish it (N₂ + H₂ → NH₃) is answered here, so it is not a you-do row. Misconception: "balanced but not in lowest terms is finished". '
 '<b>Honors only (notes): a fraction on the way.</b> Ethane: C₂H₆ + __O₂ → 2CO₂ + 3H₂O needs 7/2 O₂ (4 + 3 = 7 O atoms on the right). Multiply every coefficient by 2: 2C₂H₆ + 7O₂ → 4CO₂ + 6H₂O (C 4 = 4, H 12 = 12, O 14 = 14).',
 [dict(show=['s16-row','s16-p0','s16-bd'],stage='s16-sim:copper/skeleton',focus='s16-sim',note='Copper in silver nitrate: Cu + AgNO₃ → Cu(NO₃)₂ + Ag. The tally counts nitrate, NO₃, as one unit: Cu 1 | 1, Ag 1 | 1, NO₃ 1 | 2. Gloves and eye protection.'),
  dict(hide='s16-p0',show='s16-p1',note='Prediction: Cu(NO₃)₂ holds two nitrates. What goes in front of AgNO₃? Students write a number. Listen for "split NO₃ into N and O".'),
  dict(hide='s16-p1',show='s16-p2',stage='s16-sim:copper/nitrate',note='Count nitrate as one unit, a group of atoms with a charge (a polyatomic ion). Write 2AgNO₃: NO₃ 2 = 2.'),
  dict(hide='s16-p2',show='s16-p3',stage='s16-sim:copper/silver',note='Now two Ag on the left, so write 2Ag. Every row reads "=".'),
  dict(hide=['s16-p3','s16-bd'],show='s16-p4',stage='s16-sim:ammonia/double',note='Prediction: 2N₂ + 6H₂ → 4NH₃; the atoms match. Is it finished? Hands up. The chip asks: every coefficient ÷ 2?'),
  dict(hide='s16-p4',show='s16-p5',stage='s16-sim:ammonia/lowest',note='Every coefficient divides by 2: N₂ + 3H₂ → 2NH₃. 1, 3 and 2 share no factor: the smallest whole numbers.'),
  dict(hide='s16-row',show=['s16-side','s16-rule'],note='Students copy the rule card: keep a polyatomic ion whole; use the smallest whole numbers.'),
  dict(show='s16-check',stage='s16-sim:peroxide/words',note='Hands up for A, B or C. Only the word equation is on the bench.'),
  dict(show='s16-ans',stage='s16-sim:peroxide/balanced',cls={'s16-a':'right','s16-check':'done'},note=ans_note('A','4 H and 4 O on each side.',[('B','H₂O₂ → H₂O + O₂','count O: 2 on the left, 3 on the right.'),('C','H₂O₂ → H₂ + O₂','the products are water and oxygen, not hydrogen.')]))]))
# ---------- 17 equations from words (wide; the rule first)
DIA = f'Seven elements come in pairs: {H2}, N<sub>2</sub>, {O2}, F<sub>2</sub>, Cl<sub>2</sub>, Br<sub>2</sub>, I<sub>2</sub>.'
S.append(slide('s17','t-concept wide','Equations from words','Equations from words','Reading §6.1.4',f'''{cover('s17-rc',f'<div class="card rule reg diac" id="s17-rule" data-label="rule">{use("ic-ptable","Picture: a periodic table outline; H and a 7 shape from N across to F and down to I","","0 0 180 100")}<div><p class="tag">Rule</p><p>{DIA}</p></div></div><div class="card" id="s17-c1" data-label="metals"><p>Metals are single atoms: Na, Mg, Al.</p></div>','the rule')}
    {sim('s17-sim','wordsToEq','A word equation for sodium and water, its formulas, the balanced equation and the reading\'s sodium scene in 3D; then hydrogen and chlorine.')}
{band('s17',3,[('Write each formula first.',None),('Predict: how do we write hydrogen gas?','predict'),(f'Hydrogen gas is {H2}. Now H is 2 on the left, 3 on the right.','skeleton'),
  (f'Double Na, {H2O} and NaOH: 2Na + 2{H2O} → 2NaOH + {H2}.','balanced'),('Follow the atoms: two Na atoms, two water molecules.','start'),
  (f'Two {NAP}, two {OHM} and one {H2} molecule form.','form')],[[badge('s17-bd','na')],[capline('s17-cap')]])}
    <div class="sidecol col acc" id="s17-side">
{check('s17',f'Hydrogen gas reacts with chlorine gas to make HCl. Which equation is correct?',[f'{H2} + Cl<sub>2</sub> → 2HCl','H + Cl → HCl',f'{H2} + Cl<sub>2</sub> → H<sub>2</sub>Cl<sub>2</sub>'],False,'A. Both gases are diatomic. 2 H and 2 Cl on each side.','A',
  ['Right. Diatomic gases first, then a coefficient.','Hydrogen and chlorine gases are H₂ and Cl₂.','The product is HCl. Use a coefficient: 2HCl.'])}
    </div>''',
 'The reading\'s Watch (§6.1.4; "Lesson 3.3 dropped sodium into water"): sodium + water → sodium hydroxide + hydrogen. NaOH is Na⁺ and OH⁻ (Unit 4 rules). Each Na atom gives one electron to become Na⁺ (Lesson 6.3 explains it; notes only). ' + SAFEN['na'] + ' '
 'The item bank\'s r11 and r13 are the slide\'s content. Misconception: "oxygen gas is written O"; seven elements are diatomic: H₂, N₂, O₂, F₂, Cl₂, Br₂, I₂.',
 [dict(show='s17-rc',note='The rule first, with the reading\'s picture: seven elements come in pairs, H₂ and the "7" from N across to F and down to I. Students copy the seven formulas.'),
  dict(show='s17-c1',note='Metals are single atoms in an equation: Na, Mg, Al.'),
  dict(hide='s17-rc',show=['s17-sim','s17-row','s17-p0','s17-bd'],stage='s17-sim:sodium/words',focus='s17-sim',note='Sodium + water → sodium hydroxide + hydrogen. Write each formula first. A teacher demonstration only: a pea-sized piece behind a screen.'),
  dict(hide='s17-p0',show='s17-p1',note='Prediction: how do we write hydrogen gas? Students write it. Listen for "H".'),
  dict(hide='s17-p1',show='s17-p2',stage='s17-sim:sodium/skeleton',note='Hydrogen gas is H₂. The skeleton: Na + H₂O → NaOH + H₂. Now H is 2 on the left, 3 on the right.'),
  dict(hide='s17-p2',show='s17-p3',stage='s17-sim:sodium/balanced',note='Double Na, H₂O and NaOH: 2Na + 2H₂O → 2NaOH + H₂. Every row reads "=".'),
  dict(hide='s17-p3',show=['s17-p4','s17-cap'],stage='s17-sim:sodium/start',note='Follow the atoms in the reading\'s scene: two Na atoms and two water molecules. Read the caption: atom colors show the element, not the charge.'),
  dict(hide='s17-p4',show='s17-p5',stage='s17-sim:sodium/form',note='Two Na⁺ ions, two OH⁻ ions and one H₂ molecule form. The tally: Na 2 | 2, H 4 | 4, O 2 | 2. Each Na atom gave one electron (Lesson 6.3).'),
  dict(hide='s17-row',show=['s17-side','s17-check'],stage='s17-sim:HCl/words',note='Hands up for A, B or C. Only the word equation is on screen.'),
  dict(show='s17-ans',stage='s17-sim:HCl/balanced',cls={'s17-a':'right','s17-check':'done'},note=ans_note('A','both gases are diatomic; 2 H and 2 Cl on each side.',[('B','H + Cl → HCl','hydrogen and chlorine gases are H₂ and Cl₂.'),('C','H₂ + Cl₂ → H₂Cl₂','the product is HCl; use a coefficient: 2HCl.')]))]))
# ---------- 18 more equations from words (wide)
S.append(slide('s18','t-concept wide','More equations from words','Equations from words','Reading §6.1.4',f'''    {sim('s18-sim','wordsToEq','A word equation for burning magnesium, its formulas and the balanced equation with the reading\'s magnesium oxide scene in 3D; then aluminum and oxygen.')}
{band('s18',3,[('Magnesium burns in air with a very bright white light.',None),(f'Predict: oxygen gas is {O2}. How many MgO can one {O2} make?','predict'),
  (f'Mg + {O2} → MgO: two O on the left, one on the right.','skeleton'),('Write 2MgO, then 2Mg.','start'),(f'2Mg + {O2} → 2MgO. Mg 2 = 2, O 2 = 2.','form'),
  (f'Air is mostly nitrogen. Burning Mg also makes some Mg<sub>3</sub>N<sub>2</sub>.','nitride')],[[badge('s18-bd','mg')],[capline('s18-cap')]])}
    <div class="sidecol col acc" id="s18-side">
      {badge('s18-sb','mg','side')}
      {capline('s18-cap2')}
{card('s18-rule','Rule','An equation shows what reacts and what forms. It does not show if it happens, or how fast.','rule','rule reg')}
{check('s18','Aluminum reacts with oxygen gas to make Al<sub>2</sub>O<sub>3</sub>. Which equation is balanced?',[f'4Al + 3{O2} → 2Al<sub>2</sub>O<sub>3</sub>','2Al + 3O → Al<sub>2</sub>O<sub>3</sub>',f'Al + {O2} → AlO<sub>2</sub>'],True,'A. 4 Al and 6 O on each side.','A',
  ['Right: Al 4 = 4, O 6 = 6.','Oxygen gas is diatomic. Write O₂.','Aluminum oxide is Al₂O₃. Never change a formula to match.'])}
    </div>''',
 'The reading\'s §6.1.4: magnesium + oxygen → magnesium oxide; Mg + O₂ → MgO has two O on the left and one on the right; write 2MgO, then 2Mg. Each Mg atom gives two electrons to an O atom (Lesson 6.3; notes only). ' + SAFEN['mg'] + ' '
 'Mg₃N₂ needs its own equation: it is slide 19\'s we do. The formula of aluminum oxide is set by Al³⁺ and O²⁻ (Unit 4). SEP 2(A): the limits of the equation as a model. Misconceptions: oxygen as single atoms, "3O" (s7); changing an ionic formula to make the atoms match, "AlO₂" (s7).',
 [dict(show=['s18-row','s18-p0','s18-bd'],stage='s18-sim:mgo/words',focus='s18-sim',note='Magnesium burns in air with a very bright white light: magnesium + oxygen → magnesium oxide. A teacher demonstration or a simulation only; never look at the flame.'),
  dict(hide='s18-p0',show='s18-p1',note='Prediction: oxygen gas is O₂. How many MgO can one O₂ make? Students write a number.'),
  dict(hide='s18-p1',show='s18-p2',stage='s18-sim:mgo/skeleton',note='The skeleton: Mg + O₂ → MgO. Two O on the left, one on the right.'),
  dict(hide='s18-p2',show=['s18-p3','s18-cap'],stage='s18-sim:mgo/start',note='Write 2MgO for the two O atoms, then 2Mg for the two Mg in 2MgO. The reading\'s scene: two Mg atoms and one O₂ molecule. Read the caption: atom colors show the element, not the charge.'),
  dict(hide='s18-p3',show='s18-p4',stage='s18-sim:mgo/form',note='2Mg + O₂ → 2MgO: Mg²⁺ and O²⁻ ions, two formula units. Mg 2 = 2, O 2 = 2. One O₂ makes two MgO: the prediction\'s answer.'),
  dict(hide='s18-p4',show='s18-p5',note='Air is mostly nitrogen, so burning magnesium also makes some magnesium nitride, Mg₃N₂. It needs its own equation: slide 19.'),
  dict(hide='s18-row',show=['s18-side','s18-rule','s18-sb','s18-cap2'],note='Students copy the rule card: an equation shows what reacts and what forms, not if it happens or how fast.'),
  dict(hide=['s18-sb','s18-cap2'],show='s18-check',stage='s18-sim:al/words',note='Hands up for A, B or C. Only the word equation is on screen.'),
  dict(show='s18-ans',stage='s18-sim:al/balanced',cls={'s18-a':'right','s18-check':'done'},note=ans_note('A','4 Al and 6 O on each side.',[('B','2Al + 3O → Al₂O₃','oxygen gas is diatomic; write O₂.'),('C','Al + O₂ → AlO₂','aluminum oxide is Al₂O₃; never change a formula to match.')]))]))
# ---------- 19 I do, we do, you do (t-example: the bench left, an accumulating column right; 5.5's slide 18 layout)
STEPS = [('Formulas','Write correct formulas. Diatomic gases get a 2.'),('Singles','Balance single elements first.'),('Ions','Keep polyatomic ions whole.'),('Last','H and O last.'),('Check','Smallest whole numbers. Count again.')]
S.append(slide('s19','t-example w58','Balancing: I do, we do, you do','Practice','Reading §6.1.3 and §6.1.4',f'''    <div class="leftcol"><div class="stack">
      {sim('s19-sim','balBench','The balancing bench: propane balanced step by step, then magnesium nitride.')}
    </div><div class="srow ex">{badge('s19-bd','fuel')}</div></div>
    <div class="col acc">
      <div class="card stepscard" id="s19-steps" data-label="steps"><p class="tag">Steps</p><ol class="steps">
''' + '\n'.join(f'        <li><span class="k">{a}</span><span>{b}</span></li>' for a, b in STEPS) + f'''</ol></div>
      <div class="card ido" id="s19-i" data-label="I do"><p class="tag">I do: propane</p><p>Propane, the fuel in a gas grill, burns.</p><ol class="isteps">
        <li id="s19-i1" data-label="I do: C">C: 3 on the left. Write 3CO<sub>2</sub>.</li>
        <li id="s19-i2" data-label="I do: H">H: 8 on the left. Write 4{H2O}.</li>
        <li id="s19-i3" data-label="I do: O">O: 6 + 4 = 10. 10 ÷ 2 = 5, so write 5{O2}.</li>
        <li id="s19-i4" data-label="I do: check">C 3 = 3, H 8 = 8, O 10 = 10.</li></ol></div>
{card('s19-w','We do: magnesium nitride','magnesium + nitrogen → magnesium nitride, Mg<sub>3</sub>N<sub>2</sub>. N: 2 = 2.','we do')}
{card('s19-w2','We do: Mg','Mg<sub>3</sub>N<sub>2</sub> holds 3 Mg. Write 3Mg.','we do: Mg')}
      <div class="qrow" id="s19-yq" data-label="you do"><div class="card"><p><b>You do:</b> three equations.</p></div><div class="timer"></div></div>
      <table class="tbl compact yd ydstack" id="s19-yd" data-label="you do table"><tbody>
        <tr><td><span class="yq">1. Balance: {H2O} → {H2} + {O2} (splitting water).</span><span class="slot ya" data-b="s19-a1" data-label="answer 1">2{H2O} → 2{H2} + {O2} · H 4 | 4, O 2 | 2</span></td></tr>
        <tr><td><span class="yq">2. Write and balance: potassium + bromine → potassium bromide (KBr).</span><span class="slot ya" data-b="s19-a2" data-label="answer 2">2K + Br<sub>2</sub> → 2KBr · K 2 | 2, Br 2 | 2</span></td></tr>
        <tr><td><span class="yq">3. Write and balance: chlorine + potassium bromide → potassium chloride (KCl) + bromine.</span><span class="slot ya" data-b="s19-a3" data-label="answer 3">Cl<sub>2</sub> + 2KBr → 2KCl + Br<sub>2</sub> · Cl 2 | 2, K 2 | 2, Br 2 | 2</span></td></tr>
      </tbody></table>
    </div>''',
 'The I do is the reading\'s On your own (§6.1.3), propane: C₃H₈ + 5O₂ → 3CO₂ + 4H₂O (C 3 = 3, H 8 = 8, O 10 = 10). The we do is the reading\'s Finish it (§6.1.4), magnesium nitride: 3Mg + N₂ → Mg₃N₂. '
 'The you do: splitting water (judgment call 8), potassium and bromine, and chlorine with potassium bromide; revision 1\'s third row, N₂ + H₂ → NH₃, is answered on slide 16 (item 22). These equations are not run in class and carry no badge. ' + SAFEN['fuel'] + ' '
 'Circulate during the timer; look for O instead of O₂ and Br instead of Br₂, a changed subscript, and coefficients that are not the smallest.',
 [dict(show='s19-steps',stage='s19-sim:propane/skeleton',focus='s19-steps',note='The steps of every balance. The bench shows propane\'s skeleton and its tally. Propane is a flammable fuel: a teacher demonstration or a simulation only.'),
  dict(show='s19-i',stage='s19-sim:propane/skeleton',focus='s19-sim',note='I do: propane, the fuel in a gas grill, burns. Think aloud: correct formulas first; C and H are each in one substance per side.'),
  dict(show='s19-i1',stage='s19-sim:propane/C',note='C: 3 on the left. Write 3CO₂: C 3 = 3.'),
  dict(show='s19-i2',stage='s19-sim:propane/H',note='H: 8 on the left. Write 4H₂O: H 8 = 8.'),
  dict(show='s19-i3',stage='s19-sim:propane/O',note='O: 3 × 2 + 4 × 1 = 6 + 4 = 10 on the right. 10 ÷ 2 = 5, so write 5O₂.'),
  dict(show='s19-i4',stage='s19-sim:propane/check',note='Check: C 3 = 3, H 8 = 8, O 10 = 10. 1, 5, 3, 4 share no factor.'),
  dict(hide=['s19-steps','s19-i','s19-bd'],show='s19-w',stage='s19-sim:nitride/skeleton',note='We do: magnesium + nitrogen → magnesium nitride. Students say each step before the press: Mg₃N₂ from the name; nitrogen gas is N₂; N: 2 = 2.'),
  dict(show='s19-w2',stage='s19-sim:nitride/balanced',note='Mg₃N₂ holds 3 Mg, so write 3Mg: 3Mg + N₂ → Mg₃N₂. Mg 3 = 3, N 2 = 2.'),
  dict(hide=['s19-w','s19-w2'],show=['s19-yq','s19-yd'],note='You do: three equations in the notebook. Read the three rows aloud.'),
  dict(timer=240,label='timer 4 min',note='Four minutes of silent work. Circulate.'),
  dict(show='s19-a1',note='2H₂O → 2H₂ + O₂: H 4 | 4, O 2 | 2. Misconception: writing H₂O₂ to match the O atoms.'),
  dict(show='s19-a2',note='2K + Br₂ → 2KBr: K 2 | 2, Br 2 | 2. Bromine is diatomic, Br₂.'),
  dict(show='s19-a3',note='Cl₂ + 2KBr → 2KCl + Br₂: Cl 2 | 2, K 2 | 2, Br 2 | 2. Both halogens are diatomic.')]))
# ---------- 20 checkpoint routine
steps = [('Think · 30 s','alone, no talking'),('Talk · 60 s','tell your partner, then listen'),('Write · 90 s','use the sentence frames'),('Self-check','tick each success criterion'),('Compare','read the sample and fix one line')]
sr = '\n'.join(f'        <li id="s20-s{k+1}"><b class="lbl">{a}</b><span>{b}</span></li>' for k,(a,b) in enumerate(steps))
S.append(slide('s20','t-routine','Checkpoint routine','Checkpoint','Objectives 6.1.1 to 6.1.4',f'''    <div class="card prompt"><p>Each checkpoint uses the same five steps.</p></div>
    {rail('s20')}
    <ol class="steprows">
{sr}
    </ol>''',
 'Routine for slides 21 to 23: think 30 s, talk 60 s, write 90 s, self-check, compare, as 5.5.',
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
GAP = '<span class="gap"></span>'
S.append(checkpoint('s21','Checkpoint 1','Objective 6.1.1',
  f'A student says the 2 in 2{H2O} means 2 grams of water. Explain the error.',
  'Read the question. What does a coefficient count?',
  [f'A coefficient counts {GAP}, not {GAP}.',f'2{H2O} means two water {GAP}, or 2 {GAP}.',f'2 mol has a mass of 2 × {GAP} = {GAP} g.'],
  ['particles','grams','molecules','mol','18.02','36.04'],
  ['a coefficient counts particles or moles?','two molecules or 2 mol?','the mass as the molar mass times the coefficient?'],
  f'A coefficient counts particles, not grams. 2{H2O} means two water molecules, or 2 mol. 2 mol has a mass of 2 × 18.02 = 36.04 g.',
  ['Read the prompt aloud. Ask: what does a coefficient count?','Compare with the sample. Reading §6.1.1: a coefficient counts particles or moles; the mass is the molar mass times the coefficient, 2 × 18.02 = 36.04 g.'],
  '"the 2 means 2 g".'))
S.append(checkpoint('s22','Checkpoint 2','Objective 6.1.3',
  f'A student balances {H2} + {O2} → {H2O} by writing {H2} + {O2} → {H2O2}. Explain the error. Then fix it.',
  'Read the question. Which number did the student change?',
  [f'A {GAP} changed, not a {GAP}.',f'{H2O2} is {GAP}.',f'Fix: {GAP}.'],
  ['subscript','coefficient','hydrogen peroxide','a new substance',f'2{H2} + {O2} → 2{H2O}'],
  ['the changed subscript?','the new substance?',f'2{H2} + {O2} → 2{H2O}?'],
  f'A subscript changed, not a coefficient. {H2O2} is hydrogen peroxide. Fix: 2{H2} + {O2} → 2{H2O}.',
  ['Read the prompt aloud. Ask: which number changed, and where is it?','Compare with the sample. Reading §6.1.3: balance with coefficients only; a new subscript makes a new substance (H₂O₂, hydrogen peroxide, 34.01 g/mol).'],
  '"the atoms match, so it is fine".'))
S.append(checkpoint('s23','Checkpoint 3','Objective 6.1.4',
  'A student writes Mg + O → MgO for burning magnesium. Explain the error. Then fix it.',
  'Read the question. How is oxygen gas written?',
  [f'Oxygen gas is {GAP}, so it is written {GAP}.',f'Balance with coefficients: {GAP}.'],
  ['diatomic',O2,'coefficient',f'2Mg + {O2} → 2MgO'],
  [f'oxygen gas is diatomic, {O2}?','coefficients only?',f'2Mg + {O2} → 2MgO?'],
  f'Oxygen gas is diatomic, so it is written {O2}. Balance with coefficients: 2Mg + {O2} → 2MgO.',
  ['Read the prompt aloud. Ask: which seven elements come in pairs?','Compare with the sample. Reading §6.1.4: oxygen gas is O₂; write 2MgO for the two O atoms, then 2Mg.'],
  '"write MgO₂".'))
# ---------- 24 predictions and exit ticket
def pa(p, n, q, letter, right, reason, lab, extra=''):
    return f'''      <div class="card check done" id="{p}" data-label="{lab}" data-mode="none"><p class="tag">Question {n}</p><p class="q">{q}</p><ol class="opts" data-lay="row"><li class="opt right"><b>{letter}</b><span>{right}</span></li></ol>{extra}<p class="reason">{reason}</p></div>'''
S.append(slide('s24','t-routine t-exit','Predictions and exit ticket','Exit ticket','Objectives 6.1.1 to 6.1.4',f'''    <div class="stack">
      <div class="phaseA" id="s24-A" data-label="answers">
        <div class="stack">
{pa('s24-p1',1,Q1,'B','No: a gas carries some mass away.','The sealed jar stayed at 171.20 g.','answer 1')}
{pa('s24-p2',2,Q2,'B','No: a new subscript makes a new substance.',f'{H2O} is water. {H2O2} is hydrogen peroxide.','answer 2')}
{pa('s24-p3',3,Q3,'B',O2,f'Oxygen gas is diatomic, like {H2}, N<sub>2</sub>, F<sub>2</sub>, Cl<sub>2</sub>, Br<sub>2</sub> and I<sub>2</sub>.','answer 3')}
        </div>
        <p class="handsup">Hands up if you predicted this.</p>
      </div>
      <div class="phaseB" id="s24-B" data-label="exit ticket">
        <div class="card prompt reg dq"><p>{DQ}</p></div>
        <ol class="rail"><li id="s24-r1">Claim</li><li id="s24-r2">Evidence</li><li id="s24-r3">Reasoning</li><li id="s24-r4">Self-check</li><li id="s24-r5">Sample</li></ol>
        <div class="rt-main">
          <div class="acc">
            <div class="card phase" id="s24-fr" data-label="claim"><p class="tag">Write</p><ol class="frames">
              <li id="s24-f1">Claim: In the open cup, the reading fell because {GAP}.</li>
              <li id="s24-f2" data-label="evidence">Evidence: In the sealed, rigid jar, the reading {GAP}.</li>
              <li id="s24-f3" data-label="reasoning">Reasoning: This shows that mass is conserved, because atoms {GAP}. A balanced equation shows this by {GAP}.</li>
            </ol>
            <p class="bank" id="s24-bank"><b>Word bank:</b> <span>reactant</span> <span>product</span> <span>carbon dioxide</span> <span>gas</span> <span>escape</span> <span>sealed</span></p><p class="bank" id="s24-bank2"><span>conservation of mass</span> <span>atom</span> <span>coefficient</span> <span>balanced equation</span></p></div>
            <div class="card" id="s24-check" data-label="self-check"><p class="tag">Self-check: did you write</p><ul class="crit"><li>the escaping carbon dioxide?</li><li>the jar's steady reading?</li><li>atoms rearranged, not made or lost?</li><li>the same atoms on both sides?</li></ul></div>
            <div class="card reg" id="s24-sample" data-label="sample: claim and evidence"><p class="tag">Sample: claim and evidence</p><p>In the open cup, the reading fell because carbon dioxide gas escaped. In the sealed, rigid jar, the reading stayed at 171.20 g.</p></div>
            <div class="card reg" id="s24-sample2" data-label="sample: reasoning"><p class="tag">Sample: reasoning</p><p>This shows that mass is conserved, because atoms are only rearranged. A balanced equation shows this by having the same atoms on both sides.</p></div>
          </div>
          <div class="timer"></div>
        </div>
      </div>
    </div>''',
 'Predictions from slide 4 come back first; students check their letters. Then the CER exit ticket on the driving question, which stays on screen while the sample shows. The reading\'s starters and word bank. Collect the exit tickets.',
 [dict(show=['s24-A','s24-p1'],note='Answer 1: B, no: a gas carries some mass away. The sealed jar stayed at 171.20 g; gas left the open cup. Hands up if you predicted it. Compare with the counts from slide 4.'),
  dict(hide='s24-p1',show='s24-p2',note='Answer 2: B, no: a new subscript makes a new substance. H₂O is water; H₂O₂ is hydrogen peroxide.'),
  dict(hide='s24-p2',show='s24-p3',note='Answer 3: B, O₂. Oxygen gas is diatomic, like H₂, N₂, F₂, Cl₂, Br₂ and I₂. "O" was the common idea.'),
  dict(hide='s24-A',show=['s24-B','s24-fr','s24-f1'],cls={'s24-r1':'now'},note='Exit ticket. Claim first: why the open cup\'s reading fell.'),
  dict(show='s24-f2',cls={'s24-r1':'done','s24-r2':'now'},note='Evidence: what the sealed, rigid jar\'s reading did.'),
  dict(show='s24-f3',cls={'s24-r2':'done','s24-r3':'now'},timer=180,label='write 3 min',note='Reasoning: why mass is conserved, and how a balanced equation shows it. Three minutes of writing.'),
  dict(show='s24-check',cls={'s24-r3':'done','s24-r4':'now'},note='Self-check with the four criteria.'),
  dict(show='s24-sample',cls={'s24-r4':'done','s24-r5':'now'},note='Compare the claim and the evidence with the sample.'),
  dict(hide=['s24-fr','s24-check'],show='s24-sample2',note='Compare the reasoning with the sample; the whole sample is on screen. Collect the tickets.')]))
# ---------- 25 rate your learning
T = [(a, b, c) for (a, b), c in zip(ICAN, ['slides 6 to 8','slides 9 to 11','slides 12, 15 and 16','slides 17 and 18'])]
rt = '\n'.join(f'        <li id="s25-t{k+1}"><span><b class="mono lbl">{a}</b> {b}</span><span class="rev small">Review: {c}</span></li>' for k,(a,b,c) in enumerate(T))
S.append(slide('s25','t-routine','Rate your learning','Reflect','All objectives',f'''    <div class="scale lbl"><span>1 finger: not yet</span><span>2 fingers: almost</span><span>3 fingers: I can teach it</span></div>
    <p class="tag">I can</p>
    <ol class="rate">
{rt}
    </ol>''',
 'Fingers 1 to 3 for each target. Students below 3 revisit the slides named on the right, then the missions.',
 [dict(note='Explain the scale: 1 not yet, 2 almost, 3 I can teach it.')]+
 [dict(cls=dict([(f's25-t{j+1}','') for j in range(k)]+[(f's25-t{k+1}','now')]),label=f'target {k+1}',note=f'Fingers for target 6.1.{k+1}. Note who shows 1 and point to the review slides.') for k in range(4)]))
# ---------- 26 next
S.append(slide('s26','t-summary tnext','Next','Next','Missions 6.1',f'''    <div class="mrow m3">
      <div class="mission card">{use('ic-eqtally','Icon: an equation and its tally, equal on both sides','','0 0 120 100')}<b>Reading equations</b><span>5 cases</span></div>
      <div class="mission card">{use('ic-bench','Icon: term boxes of an equation with a coefficient','','0 0 120 100')}<b>Balancing bench</b><span>skeleton equations</span></div>
      <div class="mission card">{use('ic-words','Icon: a word equation and the formulas under it','','0 0 120 100')}<b>Equations from words</b><span>5 cases</span></div>
    </div>
    <div class="card"><p class="big">Next: Lesson 6.2 sorts reactions into five types.</p></div>''',
 'Missions for Lesson 6.1: Reading equations (5 cases), Balancing bench (skeleton equations), Equations from words (5 cases). Lesson 6.2 sorts reactions into five types and balances what 6.1 taught to write.',
 [dict(note='Point to the three missions. Next lesson: five types of reaction.')]))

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
