# Generates slides.html: the 25 slides of Lesson 5.5, Empirical and molecular formulas (workshop/plan/5-5.md revision 3, section 5).
# Run by build.py 5 5.
import json, os, re, html as H
OUT = os.path.join(os.path.dirname(__file__), 'slides.html')
def js(v): return json.dumps(v, ensure_ascii=False)
# minutes per frame (RULES 9: 0.25 per reveal, 1 per check with its answer, 1 per rule card, timers at least their minutes); budget.json holds the sums
TIMES = {
 's01':[0.5], 's02':[0.25,0.25,0.5,0.25,0.25,0.5,0.25,0.25], 's03':[0.5,0.5,0.5,0.25,0.25,1], 's04':[0.75,0.5,0.75], 's05':[0.75,0.75,0.5,0.5],
 's06':[0.25,0.25,0.25,0.25,0.25,0.25,0.25,0.25,1,1,0.5], 's07':[0.25,0.25,0.25,0.25,0.25,0.25,0.25,1,1,0.25],
 's08':[0.25,0.25,0.25,0.25,0.25,0.25,1,0.25,0.25,1,1], 's09':[0.25,0.25,0.25,1,1,1.5],
 's10':[0.25,0.25,0.5,0.25,0.25,0.25,0.25,1,1,0.5], 's11':[0.25,0.25,0.25,0.25,0.25,1,1,0.25], 's12':[0.25,0.25,0.25,0.25,1,1,0.5],
 's13':[0.25,0.25,0.25,0.25,0.25,0.25,0.25,0.25,1.5],
 's14':[0.1,1.5,0.1,0.15,0.15], 's15':[0.25,0.5,0.25,0.25,0.25,0.25,0.25,0.25,1,1,0.75], 's16':[0.25,0.25,0.25,0.25,0.25,0.25,0.25,0.25,0.25,1,1,0.75],
 's17':[0.25,0.25,0.25,0.25,0.25,0.25,1,1,1], 's18':[0.25,0.25,0.25,0.25,0.25,0.25,0.2,4,0.1,0.1,0.1],
 's19':[0.5,0.1,0.1,0.1,0.1,0.1], 's20':[0.2,0.5,1,1.5,0.15,0.15], 's21':[0.2,0.5,1,1.5,0.15,0.15], 's22':[0.2,0.5,1,1.5,0.15,0.15],
 's23':[0.5,0.25,0.25,0.5,0.25,3,0.25,0.5], 's24':[0.3,0.4,0.4,0.4], 's25':[0.5]}
# every footer fits one line at 1600 x 900 (brief 01a item 4): on these last frames the runtime's cue "slide N: <whole title>" would
# leave the section label and reference less than their width, so the cue names the next slide by its number and its title's first word
LASTCUE = {'s14': 'slide 15: Extension', 's15': 'slide 16: Extension', 's16': 'slide 17: Extension', 's17': 'slide 18: Formulas', 's22': 'slide 23: Predictions'}
def frames(sid, fr):
    assert len(TIMES[sid]) == len(fr), (sid, len(TIMES[sid]), len(fr))
    for f, t in zip(fr, TIMES[sid]): f['t'] = t
    if sid in LASTCUE: fr[-1]['cue'] = LASTCUE[sid]
    rows = ['{' + ','.join(f"{k}:{js(f[k])}" for k in ['show','hide','stage','cls','timer','focus','label','cue','t','note'] if k in f) + '}' for f in fr]
    return f"<script>Deck.frames('{sid}',[\n    " + ',\n    '.join(rows) + "\n  ]);</script>"
# a quantity never breaks across lines on screen (5.4's review 01 F2): in every text node of a slide body (not notes, scripts or icons)
# and every feedback line, a number and its unit, "÷ 100", "molar mass" and a ratio "1 : 2 : 1" are joined with non-breaking spaces
import re as _re
def nb_text(t):
    t = _re.sub(r'(\d\.?) (g/mol|kg|mg|g|mol|u|min|s|pm)(?![\w/])', r'\1&nbsp;\2', t)
    t = _re.sub(r'(\d|<sub>\d+</sub>|[A-Z]) : (?=\d|[A-Z])', r'\1&nbsp;:&nbsp;', t)
    t = _re.sub(r'(\S) ([÷×]) (\d)', r'\1&nbsp;\2&nbsp;\3', t)
    return t.replace('molar mass', 'molar&nbsp;mass')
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
# a write-frame blank keeps its punctuation (brief 02a item 1, review 02 F9): every blank followed by . , ; : ? ! or ) is wrapped
# with that punctuation in one span that does not break (css-55 .gapk), so the mark never starts a line of its own
def gapkeep(h):
    return re.sub(r'<span class="gap"></span>([.,;:?!)])', r'<span class="gapk"><span class="gap"></span>\1</span>', h)
H2 = {}  # titles with the word "Extension" styled (slides 15 to 17); filled after EXT
def slide(sid, cls, title, sec, ref, body, notes, fr, h2=None):
    per = '1' if int(sid[1:]) <= 13 else '2'
    h2 = h2 or H2.get(sid)
    body = gapkeep(nb_html(body))
    return f'''<section class="slide {cls}" id="{sid}" data-period="{per}" data-title="{title}" data-sec="{sec}" data-ref="{ref}">
  <h2>{h2 or title}</h2>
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
def F(s):
    # a formula with its subscripts: C6H12O6 -> C<sub>6</sub>H<sub>12</sub>O<sub>6</sub>
    return re.sub(r'([A-Z][a-z]?|\))(\d+(?:\.\d+)?)', r'\1<sub>\2</sub>', s)
GLU, CH2O, ACE, H2O2, H2O, NO2, N2O4, C2H2, C6H6 = F('C6H12O6'), F('CH2O'), F('C2H4O2'), F('H2O2'), F('H2O'), F('NO2'), F('N2O4'), F('C2H2'), F('C6H6')
NAP, CLM = 'Na<sup>+</sup>', 'Cl<sup>−</sup>'
EXT = '<span class="ext">Extension:</span>'
H2.update({'s15': EXT + ' from percent to formula', 's16': EXT + ' moles, not percents', 's17': EXT + ' ratios that are not whole'})

SPRITE = '''<svg class="sprite" aria-hidden="true" style="position:absolute;width:0;height:0;overflow:hidden"><defs>
<symbol id="ic-next" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M48 30v40l32-20Z" class="f-acc"/></symbol>
<symbol id="ic-back" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M72 30v40L40 50Z" class="f-acc"/></symbol>
<symbol id="ic-blank" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><rect x="34" y="30" width="52" height="34" rx="4" class="f-ink"/><path d="M52 74h16" class="k-ink" stroke-width="5" stroke-linecap="round"/></symbol>
<symbol id="ic-start" viewBox="0 0 120 100"><rect x="6" y="10" width="108" height="80" rx="22" class="f-card2 k-ink" stroke-width="3"/><path d="M30 34v-8h10M90 34v-8H80M30 66v8h10M90 66v8H80" fill="none" class="k-acc" stroke-width="5" stroke-linecap="round"/><path d="M52 38v24l20-12Z" class="f-acc"/></symbol>
<symbol id="ic-gas" viewBox="0 0 100 100"><path d="M18 74a16 16 0 0 1 2-31 20 20 0 0 1 36-12 16 16 0 0 1 28 10 14 14 0 0 1-2 33Z" fill="#dfe7e4" class="k-ink" stroke-width="4" stroke-linejoin="round"/><path d="M30 22l6-8 6 8 6-8 6 8M58 14l6-8 6 8 6-8" fill="none" class="k-ink" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="ic-vinegar" viewBox="0 0 100 100"><path d="M40 6h20v18l10 14v54H30V38l10-14Z" fill="#f5f2ea" class="k-ink" stroke-width="4" stroke-linejoin="round"/><path d="M32 52h36v38H32Z" fill="#c8963c"/><path d="M40 6h20v18l10 14v54H30V38l10-14Z" fill="none" class="k-ink" stroke-width="4" stroke-linejoin="round"/><rect x="38" y="2" width="24" height="10" rx="3" class="f-ink"/></symbol>
<symbol id="ic-drop" viewBox="0 0 100 100"><path d="M50 6C38 30 20 46 20 64a30 30 0 0 0 60 0C80 46 62 30 50 6Z" fill="#c0392b" class="k-ink" stroke-width="4" stroke-linejoin="round"/><path d="M36 62a14 14 0 0 0 10 16" fill="none" stroke="#f3b7ae" stroke-width="5" stroke-linecap="round"/></symbol>
<symbol id="ic-empirical" viewBox="0 0 100 100"><g class="f-ink" font-size="34" font-weight="700" text-anchor="middle"><text x="16" y="36">C</text><text x="50" y="36">H</text><text x="84" y="36">O</text></g><g class="f-card2 k-e" stroke-width="3"><rect x="2" y="48" width="28" height="46" rx="6"/><rect x="36" y="48" width="28" height="46" rx="6"/><rect x="70" y="48" width="28" height="46" rx="6"/></g><g class="f-e" font-size="34" font-weight="700" text-anchor="middle"><text x="16" y="84">1</text><text x="50" y="84">2</text><text x="84" y="84">1</text></g></symbol>
<symbol id="ic-molecular" viewBox="0 0 100 100"><g class="f-ink" font-size="34" font-weight="700" text-anchor="middle"><text x="16" y="36">C</text><text x="50" y="36">H</text><text x="84" y="36">O</text></g><g class="f-card2 k-e" stroke-width="3"><rect x="2" y="48" width="28" height="46" rx="6"/><rect x="34" y="48" width="32" height="46" rx="6"/><rect x="70" y="48" width="28" height="46" rx="6"/></g><g class="f-e" font-size="34" font-weight="700" text-anchor="middle"><text x="16" y="84">6</text><text x="50" y="84" textLength="28" lengthAdjust="spacingAndGlyphs">12</text><text x="84" y="84">6</text></g></symbol>
<symbol id="ic-formula" viewBox="0 0 100 100"><text x="2" y="62" font-size="40" class="f-ink">H</text><circle cx="48" cy="66" r="16" fill="none" class="k-ink" stroke-width="4"/><text x="48" y="78" text-anchor="middle" font-size="34" class="f-ink">2</text><text x="66" y="62" font-size="40" class="f-ink">O</text></symbol>
<symbol id="ic-subscript" viewBox="0 0 100 100"><text x="4" y="66" font-size="62" class="f-ink">O</text><circle cx="72" cy="70" r="20" fill="none" class="k-ink" stroke-width="5"/><text x="72" y="82" text-anchor="middle" font-size="34" class="f-ink">2</text></symbol>
<symbol id="ic-molecule" viewBox="0 0 100 100"><path d="M50 46 22 70M50 46l28 24" class="k-ink" stroke-width="7" stroke-linecap="round"/><circle cx="50" cy="44" r="24" class="f-nm"/><circle cx="20" cy="72" r="14" class="f-nms k-nm" stroke-width="3"/><circle cx="80" cy="72" r="14" class="f-nms k-nm" stroke-width="3"/></symbol>
<symbol id="ic-funit" viewBox="0 0 100 100"><circle cx="30" cy="52" r="22" class="f-cat"/><circle cx="68" cy="52" r="30" class="f-an"/><path d="M20 52h20M30 42v20M56 52h24" class="k-on" stroke-width="6" stroke-linecap="round"/></symbol>
<symbol id="ic-molarmass" viewBox="0 0 100 100"><path d="M10 48h80l-10 16H20Z" class="f-metal k-ink" stroke-width="3" stroke-linejoin="round"/><path d="M50 64v12M28 80h44" class="k-ink" stroke-width="5" stroke-linecap="round"/><text x="50" y="36" text-anchor="middle" font-size="34" textLength="92" lengthAdjust="spacingAndGlyphs" class="f-warm">g/mol</text></symbol>
<symbol id="ic-pctcomp" viewBox="0 0 100 100"><rect x="6" y="34" width="40" height="32" fill="#50565c"/><rect x="46" y="34" width="10" height="32" fill="#f4f4f4"/><rect x="56" y="34" width="38" height="32" fill="#e3332a"/><rect x="6" y="34" width="88" height="32" rx="6" fill="none" class="k-ink" stroke-width="4"/></symbol>
<symbol id="ic-glumodel" viewBox="0 0 100 100"><circle cx="30" cy="40" r="16" fill="#f4f4f4" class="k-ink" stroke-width="3"/><circle cx="72" cy="34" r="18" fill="#e3332a" class="k-ink" stroke-width="3"/><circle cx="50" cy="58" r="22" fill="#50565c" class="k-ink" stroke-width="3"/><circle cx="24" cy="78" r="14" fill="#f4f4f4" class="k-ink" stroke-width="3"/><circle cx="78" cy="74" r="16" fill="#e3332a" class="k-ink" stroke-width="3"/></symbol>
<symbol id="ic-sixblocks" viewBox="0 0 100 100"><rect x="4" y="26" width="92" height="24" rx="5" class="f-warmbar k-warm" stroke-width="3"/><g class="f-warmblk k-warm" stroke-width="3"><rect x="4" y="50" width="15.33" height="24" rx="3"/><rect x="19.33" y="50" width="15.33" height="24" rx="3"/><rect x="34.67" y="50" width="15.33" height="24" rx="3"/><rect x="50" y="50" width="15.33" height="24" rx="3"/><rect x="65.33" y="50" width="15.33" height="24" rx="3"/><rect x="80.67" y="50" width="15.33" height="24" rx="3"/></g></symbol>
<symbol id="ic-ladder" viewBox="0 0 100 100"><rect x="12" y="2" width="76" height="24" rx="9" class="f-warmt k-warm" stroke-width="3"/><text x="50" y="12.5" dominant-baseline="central" text-anchor="middle" font-size="20" font-weight="700" class="f-warm">g</text><rect x="12" y="38" width="76" height="24" rx="9" class="f-acct k-acc" stroke-width="3"/><text x="50" y="49" dominant-baseline="central" text-anchor="middle" font-size="20" font-weight="700" class="f-acc">mol</text><rect x="12" y="74" width="76" height="24" rx="9" class="f-et k-e" stroke-width="3"/><text x="50" y="85.5" dominant-baseline="central" text-anchor="middle" font-size="20" font-weight="700" class="f-e">ratio</text><path d="M50 28v8M46 32l4 4 4-4" fill="none" class="k-muted" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M50 64v8M46 68l4 4 4-4" fill="none" class="k-muted" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="ic-crucible" viewBox="0 0 100 100"><path d="M34 12h32l-5 28H39Z" fill="#f5f2ea" class="k-ink" stroke-width="3.5" stroke-linejoin="round"/><ellipse cx="50" cy="12" rx="18" ry="5" fill="#f5f2ea" class="k-ink" stroke-width="3.5"/><rect x="18" y="41" width="64" height="7" rx="3" class="f-muted"/><rect x="45" y="48" width="10" height="6" class="f-muted"/><rect x="2" y="54" width="96" height="44" rx="9" class="f-card2 k-ink" stroke-width="3"/><rect x="8" y="60" width="84" height="32" rx="5" class="f-warmt k-warm" stroke-width="2.5"/><text x="50" y="76" dominant-baseline="central" text-anchor="middle" font-size="20" font-weight="700" class="f-warm">0.403 g</text></symbol>
<symbol id="ic-beadmix" viewBox="0 0 172 100"><g class="k-ink" stroke-width="4"><circle cx="26" cy="40" r="22" class="f-beadc"/><circle cx="66" cy="62" r="22" class="f-beadh"/><circle cx="106" cy="40" r="22" class="f-beadh"/><circle cx="146" cy="62" r="22" class="f-beado"/></g></symbol>
</defs></svg>'''

S = []
DQ = 'A gas, an acid and a sugar share one percent composition. How can different substances have the same percent composition?'
# ---------- 1 cover
S.append(slide('s01','t-cover','Empirical and molecular formulas','Lesson 5.5','Reading §5.5',f'''    <div class="card dq reg"><p class="tag">Driving question</p><p>{DQ}</p></div>
    <div class="r800">
      <div class="key">{use('ic-next','Next button','','0 0 120 100')}<b>Next</b><span>next step</span></div>
      <div class="key">{use('ic-back','Back button','','0 0 120 100')}<b>Back</b><span>one step back</span></div>
      <div class="key">{use('ic-blank','Blank button','','0 0 120 100')}<b>Blank</b><span>zoom part by part<br>twice fast: blank</span></div>
      <div class="key">{use('ic-start','Start button','','0 0 120 100')}<b>Start</b><span>full screen</span></div>
    </div>''',
 '<b>Order.</b> Teach after Lesson 5.4, as the blueprint orders the lessons: the launch on slide 3 recalls 5.4\'s formaldehyde and glucose, both 40.00% carbon. '
 '<b>Periods.</b> Two periods. Period 1 ends with the one-picture summary: objectives 5.5.1 and 5.5.2, everything TEKS C.8(D) names, and the driving question answered on slide 8. '
 'Period 2 opens with the warm-up and teaches the extension, 5.5.3, beyond the exact words of C.8(D) (taught, practiced and checked), then the mixed practice, the checkpoints and the exit ticket. '
 '<b>Honors</b> (combustion analysis, the formula of a hydrate) is in the notes of slide 17 only: never on a slide, never assessed. '
 '<b>The driving question, the blueprint\'s form:</b> Formaldehyde, acetic acid and glucose: a sharp-smelling gas, the acid in vinegar and the sugar in blood are all 40.00% carbon, 6.71% hydrogen and 53.28% oxygen by mass. How can different substances have the same percent composition? '
 '<b>Data and sources.</b> OpenStax Chemistry 2e, section 3.2; IUPAC CIAAW abridged atomic masses (H 1.008, C 12.011, N 14.007, O 15.999, Na 22.990, Mg 24.305, Cl 35.45, Fe 55.845); '
 'NIST CCCBDB measured shapes (water, carbon dioxide, methane, formaldehyde, acetylene, benzene, nitrogen dioxide, dinitrogen tetraoxide); PubChem computed shapes of acetic acid and glucose, formulas and molar masses; '
 'IUPAC Nomenclature of Inorganic Chemistry for "dinitrogen tetraoxide". Every molar mass, percent and mole amount is computed from the formula with these masses. '
 '<b>Models.</b> The molecules are drawn at their measured or computed shapes, every one at the same scale; ball sizes are the covalent radii (Cordero 2008), so the sizes compare. '
 'Glucose is turned 11° and tilted 11° from the reading\'s start view, so that every atom shows. '
 '<b>Clicker.</b> Logitech R800: Next = PageDown, Back = PageUp (while zoomed: exit the zoom), Start/stop = F5 then Escape, Blank = period. Blank zooms one part of the slide per press, animation first; '
 'the press after the last part exits; two fast presses on an unzoomed slide blank the screen. Mouse: click an option to mark it right or wrong; click the slide number or the section label for the slide list. '
 'Laptop: N notes, O overview, T theme, Ctrl+P run-sheet.',
 [dict(note='Two periods. Read the driving question aloud; students copy it. Show the four clicker buttons once, so a zoom or a blank screen is on purpose.')]))
# ---------- 2 hook
S.append(slide('s02','t-hook','Same mix, different size?','Hook','Reading §5.5 opener',f'''    {sim('s02-sim','beadBags','Three mesh bags of beads, small, middle and big; the beads sorted into rows by color; the sets and the shared mix; the share bars; a pan balance with six small bags against the big one.')}
    <div class="stack card band">
      <p class="line" id="s02-l0">Three bags of beads: small, middle and big.</p>
      <p class="line" id="s02-l1" data-label="pour">Pour them out. Sort each bag by color.</p>
      <p class="line" id="s02-l2" data-label="predict">Predict: do the three bags have the same mix?</p>
      <p class="line" id="s02-l3" data-label="the mix">Each bag repeats one mix: one black, two white, one red.</p>
      <p class="line" id="s02-l4" data-label="the shares">So the shares match: a quarter black, half white, a quarter red.</p>
      <p class="line" id="s02-l5" data-label="predict">Predict: mix one bag's beads in a cup. Can the mix tell which bag?</p>
      <p class="line" id="s02-l6" data-label="the balance">No. Weighing a whole bag can: six small bags balance the big one.</p>
      <p class="line" id="s02-l7" data-label="the thread">Same mix, different size.</p>
    </div>''',
 'Narrative thread for 5.5: same ratio, different size; the molar mass tells which. No chemistry yet and no numbers but counts. Collect hands on both predictions. '
 'Slide 6 reveals what the bead colors stand for (carbon, hydrogen and oxygen); slide 10 returns to the balance (six small bags balance one big bag: the multiple k).',
 [dict(show='s02-l0',stage='s02-sim:bags',note='Three closed mesh bags: small, middle and big. If real bags of beads are at hand, hold them up.'),
  dict(hide='s02-l0',show='s02-l1',stage='s02-sim:pour',note='Pour each bag out and sort it by color: rows of black, white, white and red. Count aloud: 4 beads, 8 beads, 24 beads.'),
  dict(hide='s02-l1',show='s02-l2',note='Prediction: do the three bags have the same mix? Hands up for yes, then for no. Count the hands; do not judge. Listen for "the big bag has more black, so a different mix".'),
  dict(hide='s02-l2',show='s02-l3',stage='s02-sim:ratio',note='Each column is one set: one black, two white, one red. Bag 1 holds 1 set, bag 2 holds 2 sets, bag 3 holds 6 sets. One mix in every bag.'),
  dict(hide='s02-l3',show='s02-l4',stage='s02-sim:share',note='The share bars: a quarter black, half white, a quarter red, the same for all three bags. The same mix gives the same shares.'),
  dict(hide='s02-l4',show='s02-l5',note='Prediction: tip one bag\'s beads into a cup. Can the mix tell which bag they came from? Hands up. Listen for "yes, the big bag has more beads" (the count, not the mix).'),
  dict(hide='s02-l5',show='s02-l6',stage='s02-sim:weigh',note='No: every bag has the same mix. Weighing a whole bag tells them apart: six small bags balance the big one. The beam is level; no mass is drawn.'),
  dict(hide='s02-l6',show='s02-l7',note='The thread line. Students write it at the top of the page: same mix, different size.')]))
# ---------- 3 launch
S.append(slide('s03','t-launch','One recipe, three substances','Launch','Reading §5.5 opener',f'''    <div class="trio" id="s03-trio">
      <div class="card pcard slot"><div data-b="s03-a" data-label="formaldehyde">{use('ic-gas','Icon: a gas cloud with a sharp smell')}<p class="nm lbl">formaldehyde</p><p class="cap">Formaldehyde, {CH2O}: a gas with a sharp smell.</p></div></div>
      <div class="card pcard slot"><div data-b="s03-b" data-label="acetic acid">{use('ic-vinegar','Icon: a bottle of vinegar')}<p class="nm lbl">acetic acid</p><p class="cap">Acetic acid, {ACE}: it makes vinegar sour.</p></div></div>
      <div class="card pcard slot"><div data-b="s03-c" data-label="glucose">{use('ic-drop','Icon: a drop of blood')}<p class="nm lbl">glucose</p><p class="cap">Glucose, {GLU}: the sugar carried in blood.</p></div></div>
    </div>
    <div class="pchips" id="s03-pc" data-label="percent by mass" data-zoom="chips">{chips('Percent by mass, all three',[('40.00% C','g'),('6.71% H','g'),('53.28% O','g')])}</div>
    <div class="card dq reg" id="s03-dq" data-label="driving question"><p>{DQ}</p></div>
    <div class="qrow" id="s03-st" data-label="write 60 s"><ol class="frames"><li>I think they share percents because <span class="gap"></span>.</li></ol><div class="timer"></div></div>''',
 'The reading\'s opener: formaldehyde is a gas with a sharp smell, acetic acid gives vinegar its sour taste, glucose is the sugar carried in blood; analysis gives all three the same result, 40.00% C, 6.71% H, 53.28% O. '
 'Lesson 5.4 showed that formaldehyde and glucose share 40.00% carbon. The drop is blood (glucose is the sugar in blood); a sugar cube would be sucrose. The answer comes on slide 8 and again in the exit ticket.',
 [dict(show='s03-a',note='Formaldehyde, CH₂O: a gas with a sharp smell.'),
  dict(show='s03-b',note='Acetic acid, C₂H₄O₂: the acid that makes vinegar sour.'),
  dict(show='s03-c',note='Glucose, C₆H₁₂O₆: the sugar carried in blood.'),
  dict(show='s03-pc',note='Percent by mass, all three: 40.00% C, 6.71% H, 53.28% O. The same numbers for a gas, a liquid and a solid.'),
  dict(show='s03-dq',cls={'s03-trio':'small'},note='Read the driving question. Students copy it at the top of the notebook page.'),
  dict(show='s03-st',timer=60,note='Sixty seconds with the starter. Collect two answers; do not correct yet. Listen for "they are the same substance" (the blueprint\'s first misconception) and "it is a coincidence".')]))
# ---------- 4 predict now
def pq(p, n, q, opts, lab, row=False):
    o = ''.join(f'<li class="opt"><b>{l}</b><span>{t}</span></li>' for l, t in zip('ABC', opts))
    return f'      <div class="card check" id="{p}" data-label="{lab}" data-mode="pick"><p class="tag">Question {n}</p><p class="q">{q}</p><ol class="opts{"" if row else " col1"}" data-lay="{"row" if row else "col"}">{o}</ol></div>'
Q1 = 'Formaldehyde and glucose share a percent composition. Are they one substance?'
Q2 = 'Does every compound have a molecular formula?'
Q3 = 'A mole ratio comes out 1 : 1.5. What should you do?'
S.append(slide('s04','t-routine pn','Predict now','Predict','Reading §5.5 Before you read',f'''    <div class="card prompt"><p>One finger for A, two for B, three for C.</p></div>
    <div class="stack top">
{pq('s04-q1',1,Q1,['Yes: the same substance.','No: they are different substances.','Only when both are gases.'],'question 1')}
{pq('s04-q2',2,Q2,['No: an ionic compound has none.','Yes: every compound has one.','Only compounds with carbon.'],'question 2')}
{pq('s04-q3',3,Q3,['Round it to 1 : 2.','Drop the half: 1 : 1.','Multiply both by 2: 2 : 3.'],'question 3')}
    </div>''',
 'No answers on this slide. Students keep their letters; slide 23 returns all three answers. The questions come from the reading\'s "Before you read" statements.',
 [dict(show='s04-q1',note='Count hands for A, B, C and write the counts on the board. Do not react. A mouse click on an option only highlights it; there is no grading on this slide. Many choose A: the same percents.'),
  dict(hide='s04-q1',show='s04-q2',note='Count hands. Listen for "every compound has one": salt has no molecules.'),
  dict(hide='s04-q2',show='s04-q3',note='Count hands. The common idea is "round it". Keep the counts for slide 23.')]))
# ---------- 5 targets and words
W = [('ic-empirical','empirical formula','fórmula empírica','the simplest whole-number ratio of the atoms'),
     ('ic-molecular','molecular formula','fórmula molecular','the real number of each atom in one molecule'),
     ('ic-formula','chemical formula','fórmula química','which atoms, and how many of each'),
     ('ic-subscript','subscript','subíndice','the small number after a symbol'),
     ('ic-molecule','molecule','molécula','a neutral group of atoms joined by covalent bonds'),
     ('ic-funit','formula unit','unidad fórmula',f'one set of ions, such as one {NAP} and one {CLM}'),
     ('ic-molarmass','molar mass','masa molar','the mass of one mole, in g/mol'),
     ('ic-pctcomp','percent composition','composición porcentual',"each element's percent of a compound's mass")]
wcs = [f'        <div class="wcard" id="s05-w{k+1}">{use(i,"Icon: "+t)}<p class="t">{t} <span class="es">({es})</span></p><p class="m">{m}</p></div>' for k,(i,t,es,m) in enumerate(W)]
WA, WB = '\n'.join(wcs[:4]), '\n'.join(wcs[4:])
ICAN = [('5.5.1','tell an empirical formula from a molecular formula, and reduce one'),('5.5.2','find a molecular formula from an empirical formula and a molar mass'),
        ('5.5.3','Extension: find an empirical formula from percents or lab masses')]
S.append(slide('s05','t-words','Targets and words','Targets','Reading §5.5 Vocabulary',f'''    <div class="stack">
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
 'Unit 5 color code, the same in every Unit 5 deck: grams amber, moles teal, particles violet; cation red with +, anion blue with −; atoms in CPK colors with the symbol on every sphere. '
 'In this lesson subscripts, atom counts, mole ratios and k are counts, so they are violet; molar masses and percents by mass are amber; moles in the finder are teal; a formula is a name, in black. '
 'Spanish cognates from the unit glossary. "Greatest common factor" and "empirical formula mass" are not glossary terms: they are said in plain words first on their slides.',
 [dict(show='s05-ican',note='Read the three targets. Students copy 5.5.1 to 5.5.3; 5.5.3 is the extension, taught in period 2. They rate themselves on slide 24.'),
  dict(hide='s05-ican',show='s05-wa',note='Choral reading: English term, then the Spanish cognate. Stress: the empirical formula is a ratio; the molecular formula counts the atoms in one molecule.'),
  dict(hide='s05-wa',show='s05-wb',note='The next four words, the same way: English, then Spanish. A formula unit is one set of ions, not a molecule; molar mass is Lesson 5.2\'s word, percent composition 5.4\'s.'),
  dict(show='s05-leg',note='Color code: grams amber, moles teal, particles violet; cation red with +, anion blue with −; atoms in CPK colors. Here violet also marks subscripts and k.')]))
# ---------- 6 two kinds of formula (wide: the glucose model and its counts need the width; a side column for the rule and the check)
S.append(slide('s06','t-concept wide','Two kinds of formula','Two kinds of formula','Reading §5.5.1',f'''    {sim('s06-sim','reduceFormula','One glucose molecule in 3D with its counts; its subscripts as tiles, divided by 6; the empirical formula CH2O; then hydrogen peroxide.')}
    <div class="ptrow slim" id="s06-row" data-label="caption"><div class="stack">
      <p class="caprow" id="s06-p0">One glucose molecule: 6 C, 12 H and 6 O atoms.</p>
      <p class="caprow" id="s06-p1" data-label="molecular formula">Molecular formula: the real count in one molecule, {GLU}.</p>
      <p class="caprow" id="s06-p2" data-label="predict">Predict: what is the simplest ratio of C to H to O?</p>
      <p class="caprow" id="s06-p3" data-label="the subscripts">Write the subscripts: C 6, H 12, O 6.</p>
      <p class="caprow" id="s06-p4" data-label="the factor">6 divides 6, 12 and 6 exactly.</p>
      <p class="caprow" id="s06-p5" data-label="divide">Divide each by 6: 1, 2 and 1.</p>
      <p class="caprow" id="s06-p6" data-label="the empirical formula">{CH2O}: 1 : 2 : 1 shares no factor. This is the empirical formula.</p>
      <p class="caprow" id="s06-p7" data-label="the beads">The beads were C, H and O: black, white, red.</p>
    </div></div>
    <div class="sidecol col acc" id="s06-side">
{card('s06-rule','Rule','A molecular formula counts the atoms in one molecule. An empirical formula gives their simplest ratio. Its numbers are whole and as small as they can be.','rule','rule reg')}
{check('s06',f'Hydrogen peroxide is {H2O2}. What is its empirical formula?',['HO',H2O,H2O2],False,'A. Both subscripts divide by 2: HO.','A',
  ['2 and 2 share 2. Divide both: HO.','H₂O is water, a different compound with a different ratio.','2 : 2 can be reduced to 1 : 1.'])}
    </div>''',
 'The reading\'s Watch (§5.5.1): glucose, C₆H₁₂O₆; 6 divides 6, 12 and 6; 6 ÷ 6 = 1, 12 ÷ 6 = 2, 6 ÷ 6 = 1: CH₂O; 1 : 2 : 1 shares no factor. Misconception: "the empirical formula is the formula of the molecule". '
 'The hook\'s small bag was CH₂O and the big bag C₆H₁₂O₆, but the bags are only a picture: glucose is not built from formaldehyde molecules, and CH₂O is a ratio, not a building block. '
 'The model is the β ring form, the most common form in solution (the reading\'s note); crystals of ordinary glucose hold the α form, which differs only in how one OH group points at one carbon. Both are C₆H₁₂O₆, so the slide says "one glucose molecule" and never "in water" or "in the solid". '
 'The model is seen 11° turned and 11° higher than the reading\'s start view, so every atom shows; it holds still (a turn of glucose does not fit the slide).',
 [dict(show=['s06-row','s06-p0'],stage='s06-sim:C6H12O6/model',focus='s06-sim',note='One glucose molecule at the deck\'s scale: 6 C, 12 H and 6 O atoms. Count a few aloud with the class; the chips give the totals.'),
  dict(hide='s06-p0',show='s06-p1',note='The molecular formula, C₆H₁₂O₆: the real count of each atom in one molecule.'),
  dict(hide='s06-p1',show='s06-p2',note='Prediction: what is the simplest ratio of C to H to O? Students write a guess. Listen for "6 : 12 : 6 is already the ratio".'),
  dict(hide='s06-p2',show='s06-p3',stage='s06-sim:C6H12O6/tiles',note='The subscripts as tiles: C 6, H 12, O 6. The model stays beside them.'),
  dict(hide='s06-p3',show='s06-p4',stage='s06-sim:C6H12O6/factor',note='6 divides 6, 12 and 6 exactly: the largest number that does (the greatest common factor; slide 7 names it).'),
  dict(hide='s06-p4',show='s06-p5',stage='s06-sim:C6H12O6/divide',note='Divide each subscript by 6: 1, 2 and 1. Read ÷ as "divided by".'),
  dict(hide='s06-p5',show='s06-p6',stage='s06-sim:C6H12O6/result',note='CH₂O: 1 : 2 : 1 ("one to two to one") shares no factor, so it is the simplest ratio, the empirical formula.'),
  dict(hide='s06-p6',show='s06-p7',note='The hook\'s bead colors were the atom colors: black carbon, white hydrogen, red oxygen. The bags are only a picture: a molecule is not built from smaller molecules.'),
  dict(hide='s06-row',show=['s06-side','s06-rule'],note='Students copy the rule card (reading §5.5.1). The model gives way to the tiles.'),
  dict(show='s06-check',stage='s06-sim:H2O2/tiles',note='Hands up for A, B or C. The animation shows hydrogen peroxide\'s tiles, 2 and 2; no division and no result.'),
  dict(show='s06-ans',stage='s06-sim:H2O2/result',cls={'s06-a':'right','s06-check':'done'},note=ans_note('A','both subscripts divide by 2: HO.',[('B','H₂O','H₂O is water, a different compound with a different ratio.'),('C','H₂O₂','2 : 2 can be reduced to 1 : 1.')]))]))
# ---------- 7 the greatest factor
S.append(slide('s07','t-concept cw','The greatest factor','Two kinds of formula','Reading §5.5.1',f'''    {sim('s07-sim','reduceFormula','Glucose’s subscript tiles divided by 2; hexane’s tiles divided by 6 and by 2; then butane.')}
    <div class="col acc">
{card('s07-pred','Predict',"Could you divide glucose's subscripts by 2 instead?",'predict')}
{card('s07-c0','÷ 2',f'÷ 2 gives {F("C3H6O3")}. Smaller, but 3, 6 and 3 still share 3.','÷ 2')}
{card('s07-c1','Greatest common factor','Use the largest number that divides every subscript (greatest common factor).','greatest common factor')}
{card('s07-c2','Hexane',f'Hexane, {F("C6H14")}, is a liquid in gasoline.','hexane')}
{card('s07-p2','Predict','Divide hexane by 6, or by 2?','predict hexane')}
{card('s07-c3','÷ 6','14 ÷ 6 = 2.33. Not a whole number, so not 6.','÷ 6')}
{card('s07-c4','÷ 2',f'Divide by 2: {F("C3H7")}. 3 and 7 share no factor.','÷ 2 for hexane')}
{card('s07-rule','Rule','Divide each subscript by the greatest common factor. Each result must be a whole number.','rule','rule reg')}
{check('s07',f'Butane is {F("C4H10")}. What is its empirical formula?',[F('C2H5'),'CH<sub>2.5</sub>',F('C4H10')],False,f'A. 4 and 10 share 2: {F("C2H5")}.','A',
  ['Both subscripts divide by 2: C₂H₅.','An empirical formula uses whole numbers. Divide by 2, not 4.','4 and 10 share a factor of 2. Reduce it.'])}
    </div>''',
 'The blueprint\'s misconception: "any common factor gives the empirical formula" (C₆H₁₂O₆ ÷ 2 gives C₃H₆O₃, smaller but not simplest). The reading\'s Finish it: hexane, C₆H₁₄, and its hint: "An empirical formula keeps whole numbers. Do not divide by 6." '
 'Octane, C₈H₁₈ → C₄H₉, is the you-do on slide 18 ("C₄H₉ is not a stable molecule; an empirical formula is a ratio").',
 [dict(show='s07-pred',stage='s07-sim:C6H12O6/tiles',focus='s07-sim',note='Glucose\'s tiles again. Prediction: could you divide by 2 instead of 6? Hands up for yes, no.'),
  dict(hide='s07-pred',show='s07-c0',stage='s07-sim:C6H12O6/half',note='÷ 2 gives C₃H₆O₃: smaller, but 3, 6 and 3 still share 3, so it is not the simplest ratio. Misconception: "any common factor gives the empirical formula".'),
  dict(show='s07-c1',note='Use the largest number that divides every subscript: the greatest common factor. For glucose it is 6.'),
  dict(hide=['s07-c0','s07-c1'],show='s07-c2',stage='s07-sim:C6H14/tiles',note='Hexane, C₆H₁₄, a liquid in gasoline. Its tiles: 6 and 14.'),
  dict(show='s07-p2',note='Prediction: divide hexane by 6, or by 2? Hands up. Listen for "6, the first subscript".'),
  dict(hide=['s07-c2','s07-p2'],show='s07-c3',stage='s07-sim:C6H14/six',note='14 ÷ 6 = 2.33: not a whole number, so 6 does not divide every subscript. The reading\'s hint: do not divide by 6.'),
  dict(show='s07-c4',stage='s07-sim:C6H14/result',note='Divide by 2: C₃H₇. 3 and 7 share no factor, so C₃H₇ is the empirical formula.'),
  dict(hide='s07-c3',show='s07-rule',note='Students copy the rule card: divide by the greatest common factor; every result must be a whole number.'),
  dict(hide=['s07-c4','s07-rule'],show='s07-check',stage='s07-sim:C4H10/tiles',note='Hands up for A, B or C. The animation shows butane\'s tiles, 4 and 10; no result.'),
  dict(show='s07-ans',stage='s07-sim:C4H10/result',cls={'s07-a':'right','s07-check':'done'},note=ans_note('A','4 and 10 share 2: C₂H₅.',[('B','CH₂.₅','an empirical formula uses whole numbers; divide by 2, not 4.'),('C','C₄H₁₀','4 and 10 share a factor of 2; reduce it.')]))]))
# ---------- 8 formula families (wide: the CH2O row needs the width; a side column for the rule and the check)
PCT = chips('Percent by mass, all three',[('40.00% C','g'),('6.71% H','g'),('53.28% O','g')])
S.append(slide('s08','t-concept wide','Formula families','Formula families','Reading §5.5.1',f'''    {sim('s08-sim','molFamily','Formaldehyde, acetic acid and glucose at one scale, each with its formulas; their percents by mass; nitrogen dioxide and dinitrogen tetraoxide; three pairs of formulas; acetylene and benzene.')}
    <div class="ptrow slim" id="s08-row" data-label="caption"><div class="stack">
      <p class="caprow" id="s08-p0">Formaldehyde, {CH2O}, is a gas. Its formula is already simplest.</p>
      <p class="caprow" id="s08-p1" data-label="predict">Predict: acetic acid is {ACE}. What does it reduce to?</p>
      <p class="caprow" id="s08-p2" data-label="acetic acid">Acetic acid, a liquid, reduces to {CH2O} too.</p>
      <p class="caprow" id="s08-p3" data-label="predict">Predict: glucose reduces to {CH2O} too. Is it the same substance?</p>
      <p class="caprow" id="s08-p4" data-label="glucose">No. Glucose is a solid sugar, with a much bigger molecule.</p>
      <div class="caprow pctrow" id="s08-p5" data-label="percent by mass">{PCT}</div>
      <p class="caprow" id="s08-p6" data-label="predict">Predict: {N2O4} reduces to {NO2}. Can {NO2} be a real molecule too?</p>
      <p class="caprow" id="s08-p7" data-label="nitrogen dioxide">Yes. Nitrogen dioxide, {NO2}, is a brown gas of its own.</p>
    </div></div>
    <div class="sidecol col acc" id="s08-side">
{card('s08-rule','Rule','Compounds with one empirical formula have the same percents. They can still be different substances.','rule','rule reg')}
{check('s08','Which pair has the same empirical formula?',[f'{C2H2} and {C6H6}',f'{H2O} and {H2O2}',f'CO and {F("CO2")}'],True,
  'A. Both reduce to CH: one C for each H.','A',['2 : 2 and 6 : 6 both reduce to 1 : 1.','H₂O is 2 : 1. H₂O₂ reduces to HO, 1 : 1.','CO is 1 : 1 and CO₂ is 1 : 2. Both are already simplest.'])}
    </div>''',
 'This slide answers the driving question (the item bank\'s r13): formaldehyde, acetic acid and glucose share the empirical formula CH₂O, so they share one percent composition; they are a gas, a liquid and a solid, with molecules of different sizes. '
 'The three bags of the hook on slide 2 were these three molecules; the exit ticket on slide 23 argues the same answer. The models stand at one scale, so the sizes compare; with glucose the three do not fit side by side, so glucose stands alone and the first two become formula cards. '
 'The reading\'s name is "dinitrogen tetraoxide"; many textbooks spell it "tetroxide": both name the same compound. Pure N₂O₄ is colorless; the brown is NO₂, so the deck calls only NO₂ a brown gas. '
 'Misconception: "NO₂ can only be an empirical formula" (nitrogen dioxide is a real molecule).',
 [dict(show=['s08-row','s08-p0'],stage='s08-sim:CH2O/one',focus='s08-sim',note='Formaldehyde, CH₂O, a gas. 1 : 2 : 1 shares no factor, so its formula is already the empirical formula.'),
  dict(hide='s08-p0',show='s08-p1',note='Prediction: acetic acid is C₂H₄O₂. What does it reduce to? Students write it. Listen for "C₁H₂O₁" (the 1s are not written).'),
  dict(hide='s08-p1',show='s08-p2',stage='s08-sim:CH2O/two',note='Acetic acid, a liquid: 2, 4 and 2 share 2, so it reduces to CH₂O too. The two models stand at one scale.'),
  dict(hide='s08-p2',show='s08-p3',note='Prediction: glucose reduces to CH₂O too. Is it the same substance? Hands up for yes, no. Misconception: "same percent composition means the same substance".'),
  dict(hide='s08-p3',show='s08-p4',stage='s08-sim:CH2O/six',note='No. Glucose is a solid sugar with a much bigger molecule. At the deck\'s scale glucose fills the left of the slide; the first two stand as formula cards.'),
  dict(hide='s08-p4',show='s08-p5',note='All three: 40.00% C, 6.71% H, 53.28% O. The same ratio of atoms gives the same percents by mass (Lesson 5.4).'),
  dict(hide='s08-row',show=['s08-side','s08-rule'],note='Students copy the rule card. The driving question is answered: one empirical formula, one percent composition, still different substances.'),
  dict(hide=['s08-side','s08-p5'],show=['s08-row','s08-p6'],note='Prediction: N₂O₄ reduces to NO₂. Can NO₂ be a real molecule too? Hands up. Misconception: "NO₂ can only be an empirical formula".'),
  dict(hide='s08-p6',show='s08-p7',stage='s08-sim:NO2',note='Yes: nitrogen dioxide, NO₂, is a brown gas with molecules of its own. N₂O₄ reduces to NO₂, and NO₂ is also a molecule. Many textbooks spell the name "tetroxide".'),
  dict(hide='s08-row',show=['s08-side','s08-check'],stage='s08-sim:pairs',note='Hands up for A, B or C. The animation shows the three pairs as formulas only; no reductions.'),
  dict(show='s08-ans',stage='s08-sim:CH',cls={'s08-a':'right','s08-check':'done'},note=ans_note('A','both reduce to CH, one C for each H: 2 : 2 and 6 : 6 are both 1 : 1. The two models turn slowly.',[('B','water and hydrogen peroxide','H₂O is 2 : 1; H₂O₂ reduces to HO, 1 : 1.'),('C','carbon monoxide and carbon dioxide','CO is 1 : 1 and CO₂ is 1 : 2; both are already simplest.')]))]))
# ---------- 9 already the simplest ratio
S.append(slide('s09','t-concept cw','Already the simplest ratio','Formula families','Reading §5.5.1',f'''    <div class="leftcol">{sim('s09-sim','molFamily','Water, carbon dioxide and methane, each already simplest; the sodium chloride lattice; one sodium ion and one chloride ion picked out.')}<p class="simcap lbl blk" id="s09-cap" data-zoom="caption">{CAP}</p></div>
    <div class="col acc">
{card('s09-c0','No common factor','Water, carbon dioxide, methane: no common factor. Each is already simplest.','no common factor')}
{card('s09-p1','Predict',f'Ethanol is {F("C2H6O")}. Can you divide it by 2?','predict ethanol')}
{card('s09-c1','Ethanol',f'No: ÷ 2 would leave half an O atom. {F("C2H6O")} is already simplest.','ethanol')}
{card('s09-rule','Rule','If no factor is shared, the formula is already empirical. An ionic formula gives a ratio of ions.','rule','rule reg')}
{check('s09','Why does sodium chloride have no molecular formula?',['Salt is a crystal of ions.','Its formula cannot be reduced.','Its molar mass is unknown.'],True,
  'A. NaCl gives the ratio of ions in a formula unit.','A',['Right. A molecular formula counts the atoms in one molecule. Salt has none.','Being already reduced is not the reason. Salt has no molecules to count.','Its molar mass is 58.44 g/mol. The reason is that salt has no molecules.'])}
    </div>''',
 'The reading\'s table: water H₂O / H₂O; methane CH₄ / CH₄; ethanol C₂H₆O / C₂H₆O; hydrogen peroxide H₂O₂ / HO; benzene C₆H₆ / CH; sodium chloride (ionic): no molecular formula, NaCl. '
 'The ionic formulas of this unit, NaCl, MgO, Fe₂O₃ and CaCO₃, are simplest ratios. <b>Teacher warning</b> (blueprint): a few ionic formulas are not, such as sodium peroxide, Na₂O₂, whose peroxide ion holds two oxygen atoms, and Hg₂Cl₂. '
 'Misconception: "NaCl is the molecular formula of salt" (the item bank\'s r5; Predict now, question 2). The formula unit is Unit 4\'s word: a ratio, not a separate particle. '
 'The item bank\'s r4 (water: molecular = empirical, k = 1) is the warm-up\'s second question on slide 14.',
 [dict(show=['s09-c0','s09-cap'],stage='s09-sim:simplest',focus='s09-sim',note='Water, carbon dioxide and methane: the subscripts share no factor, so each molecular formula is also the empirical formula. Read the caption: atom colors show the element, not the charge.'),
  dict(show='s09-p1',note='Prediction: ethanol is C₂H₆O. Can you divide it by 2? Hands up. Listen for "2 and 6 are even, so yes".'),
  dict(hide=['s09-c0','s09-p1'],show='s09-c1',note='No: the factor must divide every subscript. ÷ 2 would leave half an O atom, so C₂H₆O is already simplest.'),
  dict(show='s09-rule',note='Students copy the rule card (reading §5.5.1). The picture still shows water, carbon dioxide and methane.'),
  dict(hide=['s09-c1','s09-rule'],show='s09-check',stage='s09-sim:NaCl/cell',note='Hands up for A, B or C. The animation shows the lattice alone, its first appearance: ions with their charges, nothing else. Misconception: "NaCl is the molecular formula of salt".'),
  dict(show='s09-ans',stage='s09-sim:NaCl',cls={'s09-a':'right','s09-check':'done'},note=ans_note('A','salt is a crystal of ions with no molecules; one Na⁺ for each Cl⁻; the picked pair is one formula unit, a ratio, not a separate particle; NaCl gives the ratio of ions in a formula unit.',[('B','its formula cannot be reduced','being already reduced is not the reason; salt has no molecules to count.'),('C','its molar mass is unknown','its molar mass is 58.44 g/mol; the reason is that salt has no molecules.')]))]))
# ---------- 10 finding the multiple
S.append(slide('s10','t-concept cw','Finding the multiple','The multiple k','Reading §5.5.2',f'''    {sim('s10-sim','multipleK','A bar for the molar mass of acetic acid and blocks of its empirical formula mass, CH2O; k = 2; every subscript times 2; then glucose.')}
    <div class="col acc">
{card('s10-c0','Acetic acid',f'Acetic acid: empirical formula {CH2O}, 30.03 g/mol.','acetic acid')}
{card('s10-c1','Empirical formula mass',f'The mass of {CH2O}: 12.011 + 2 × 1.008 + 15.999 = 30.03 g/mol.','empirical formula mass')}
{card('s10-pred','Predict',f'Its molar mass is 60.05 g/mol. How many {CH2O} units fit?','predict')}
{card('s10-c2','Fit','Two blocks of 30.03 g/mol fill the bar.','fit')}
{card('s10-c3','Divide','k = 60.05 ÷ 30.03 = 2.00.','divide')}
{card('s10-c4','Multiply',f'Multiply every subscript by 2: {ACE}.','multiply')}
{card('s10-c5','Check','Check: 2 × 30.03 = 60.06. That matches 60.05 within rounding.','check line')}
{card('s10-rule','Rule','k = molar mass ÷ empirical formula mass. Multiply each subscript by k.','rule','rule reg')}
{check('s10',f'Glucose: {CH2O} is 30.03 g/mol. Its molar mass is 180.16 g/mol. What is k?',['6','0.167','150'],False,f'A. 180.16 ÷ 30.03 = 6.00, so glucose is {GLU}.','A',
  ['Molar mass ÷ empirical formula mass = 6.00.','That divides the wrong way: 30.03 ÷ 180.16.','That subtracts. Divide 180.16 by 30.03.'])}
    </div>''',
 'The reading\'s Watch (§5.5.2): acetic acid, empirical formula CH₂O, molar mass 60.05 g/mol; the empirical formula mass 12.011 + 2 × 1.008 + 15.999 = 30.03 g/mol; k = 60.05 ÷ 30.03 = 2.00; (CH₂O) × 2 = C₂H₄O₂; check: 2 × 30.03 = 60.06, which matches 60.05 within rounding. '
 'The hook\'s balance, six small bags against one big bag, is k = 6: glucose holds six CH₂O units. The molar mass is measured; the empirical formula mass is added up from the formula. '
 'Misconception: "the multiple is the empirical formula mass ÷ the molar mass" (upside down gives 0.200 for a k of 5).',
 [dict(show='s10-c0',stage='s10-sim:acetic/given',focus='s10-sim',note='Acetic acid: empirical formula CH₂O. The bar is its molar mass; one block is the mass of CH₂O, 30.03 g/mol.'),
  dict(show='s10-c1',stage='s10-sim:acetic/given',note='That is the empirical formula mass, the mass of the simplest formula: 12.011 + 2 × 1.008 + 15.999 = 30.03 g/mol (Lesson 5.2\'s molar mass of CH₂O).'),
  dict(hide=['s10-c0','s10-c1'],show='s10-pred',stage='s10-sim:acetic/given',note='Prediction: the molar mass is 60.05 g/mol. How many CH₂O units fit? Students write a number.'),
  dict(hide='s10-pred',show='s10-c2',stage='s10-sim:acetic/fit',note='Two blocks of 30.03 g/mol fill the bar: the molecule holds two CH₂O units.'),
  dict(show='s10-c3',stage='s10-sim:acetic/divide',note='k = 60.05 ÷ 30.03 = 2.00. k is the number of empirical units in one molecule, a count, so violet.'),
  dict(hide='s10-c2',show='s10-c4',stage='s10-sim:acetic/multiply',note='Multiply every subscript of CH₂O by 2: C₂H₄O₂, the molecular formula.'),
  dict(hide='s10-c3',show='s10-c5',stage='s10-sim:acetic/check',note='Check: 2 × 30.03 = 60.06. That matches 60.05 within rounding (each mass was rounded).'),
  dict(hide='s10-c4',show='s10-rule',note='Students copy the rule card (the reading\'s box).'),
  dict(hide=['s10-c5','s10-rule'],show='s10-check',stage='s10-sim:glucose/given',note='Hands up for A, B or C. The animation shows glucose\'s bar, 180.16 g/mol, and one CH₂O block; no k, no count of blocks.'),
  dict(show='s10-ans',stage='s10-sim:glucose/result',cls={'s10-a':'right','s10-check':'done'},note=ans_note('A','180.16 ÷ 30.03 = 6.00: six blocks fill the bar, so glucose is C₆H₁₂O₆.',[('B','0.167','that divides the wrong way: 30.03 ÷ 180.16.'),('C','150','that subtracts; divide 180.16 by 30.03.')]))]))
# ---------- 11 one rule for every family
S.append(slide('s11','t-concept cw','One rule for every family','The multiple k','Reading §5.5.2',f'''    {sim('s11-sim','multipleK','Benzene’s bar and CH blocks, k = 6; ethylene glycol’s bar and CH3O blocks, k = 2; then a compound of 104.15 g/mol.')}
    <div class="col acc">
{card('s11-c0','Benzene','Benzene: empirical formula CH, 13.02 g/mol. Molar mass 78.11 g/mol.','benzene')}
{card('s11-pred','Predict','Is k about 6, or about 78?','predict')}
{card('s11-c1','Benzene, k',f'78.11 ÷ 13.02 = 6.00. (CH) × 6 = {C6H6}.','benzene, k')}
{card('s11-c2','Antifreeze',f'Antifreeze: {F("CH3O")} is 31.03 g/mol, the molar mass 62.07 g/mol. k = 2.00: {F("C2H6O2")}.','antifreeze')}
{card('s11-c3','Larger ÷ smaller','Divide the larger mass by the smaller. k is 1 or more.','larger ÷ smaller')}
{card('s11-rule','Rule','Multiply every subscript by k, not just one.','rule','rule reg')}
{check('s11','Empirical formula CH, 13.02 g/mol. Molar mass 104.15 g/mol. Which compound is it?',[F('C8H8'),C6H6,F('C4H4')],False,f'A. 104.15 ÷ 13.02 = 8.00: {F("C8H8")}, styrene.','A',
  ['k = 8.00, so multiply CH by 8.','C₆H₆ is 78.11 g/mol. Divide 104.15 by 13.02.','C₄H₄ is 52.08 g/mol, half the molar mass.'])}
    </div>''',
 'The reading\'s Finish it (benzene: CH, 13.02 g/mol, molar mass 78.11 g/mol; k = 6.00; hint: "Divide the larger mass by the smaller: k is at least 1") and On your own (ethylene glycol, used in car antifreeze: CH₃O, 31.03 g/mol, molar mass 62.07 g/mol; k = 2.00; C₂H₆O₂). '
 'Styrene, C₈H₈, is used to make polystyrene (the item bank\'s s8). Errors from the bank: C₂H₂O₂ for (CH₂O) × 2, the hydrogen not multiplied (s4); N₄O₂ for (NO₂) × 2, one subscript multiplied (s3).',
 [dict(show='s11-c0',stage='s11-sim:benzene/given',focus='s11-sim',note='Benzene: empirical formula CH, 13.02 g/mol; molar mass 78.11 g/mol. One CH block under the bar.'),
  dict(show='s11-pred',note='Prediction: is k about 6, or about 78? Hands up. Listen for "78, the molar mass".'),
  dict(hide=['s11-c0','s11-pred'],show='s11-c1',stage='s11-sim:benzene/result',note='78.11 ÷ 13.02 = 6.00: six CH blocks fill the bar. (CH) × 6 = C₆H₆.'),
  dict(show='s11-c2',stage='s11-sim:glycol/result',note='Ethylene glycol, car antifreeze: CH₃O is 31.03 g/mol, the molar mass 62.07 g/mol. k = 2.00: C₂H₆O₂.'),
  dict(hide='s11-c1',show='s11-c3',note='The reading\'s hint: divide the larger mass by the smaller, so k is 1 or more.'),
  dict(hide='s11-c2',show='s11-rule',note='Students copy the rule card. Errors to watch: C₂H₂O₂ (the hydrogen not multiplied) and N₄O₂ (one subscript multiplied).'),
  dict(hide=['s11-c3','s11-rule'],show='s11-check',stage='s11-sim:styrene/given',note='Hands up for A, B or C. The animation shows the bar of 104.15 g/mol and one CH block; no k and no name.'),
  dict(show='s11-ans',stage='s11-sim:styrene/result',cls={'s11-a':'right','s11-check':'done'},note=ans_note('A','104.15 ÷ 13.02 = 8.00: C₈H₈, styrene, used to make polystyrene.',[('B','C₆H₆','C₆H₆ is 78.11 g/mol; divide 104.15 by 13.02.'),('C','C₄H₄','C₄H₄ is 52.08 g/mol, half the molar mass.')]))]))
# ---------- 12 k is a whole number
S.append(slide('s12','t-concept cw','k is a whole number','The multiple k','Reading §5.5.2',f'''    {sim('s12-sim','multipleK','Two bars to one scale, acetylene and benzene, both CH: k = 2 and k = 6; then a student’s k = 2.5.')}
    <div class="col acc">
{card('s12-pred','Predict','Acetylene and benzene are both CH. What can tell them apart?','predict')}
{card('s12-c0','Two bars','Acetylene, 26.04 g/mol: k = 2. Benzene, 78.11 g/mol: k = 6.','two bars')}
{card('s12-c1','Same percents','Same empirical formula, same percents. The molar mass tells which.','same percents')}
{card('s12-c2','In the lab','The molar mass is measured in a lab, often with a mass spectrometer.','in the lab')}
{card('s12-rule','Rule','k is always a whole number, 1 or more. A molecule holds only whole units.','rule','rule reg')}
{check('s12','A student finds k = 2.5. What does that show?',['A mistake: k must be a whole number.','The molecule holds half an atom of one element.','The compound is ionic.'],True,
  'A. Half a unit is impossible.','A',['Right. A molecule holds whole empirical units.','A molecule cannot hold half an atom.','An ionic compound has no molecular formula at all.'])}
    </div>''',
 'The item bank\'s s5: the percents cannot tell acetylene from benzene; the molar mass can (acetylene 26.04 g/mol, k = 2; benzene 78.11 g/mol, k = 6). Acetylene is a welding gas and benzene a liquid (the reading\'s family model). '
 'The reading: "A result such as 2.5 points to an error in a molar mass or in the empirical formula." The molar mass itself is measured in a laboratory, often with a mass spectrometer (no more about the instrument).',
 [dict(show='s12-pred',stage='s12-sim:benzene/given',focus='s12-sim',note='Prediction: acetylene and benzene are both CH. What can tell them apart? Hands up for "the percents", "the molar mass", "nothing".'),
  dict(hide='s12-pred',show='s12-c0',stage='s12-sim:CH/two',note='Two bars to one scale. Acetylene, 26.04 g/mol: two CH blocks, k = 2. Benzene, 78.11 g/mol: six CH blocks, k = 6.'),
  dict(show='s12-c1',note='Same empirical formula, so the same percents (92.26% C). Only the molar mass tells which.'),
  dict(hide='s12-c0',show='s12-c2',note='The molar mass is measured in a lab, often with a mass spectrometer.'),
  dict(hide='s12-c1',show='s12-rule',note='Students copy the rule card: k is always a whole number, 1 or more; a molecule holds only whole units.'),
  dict(hide=['s12-c2','s12-rule'],show='s12-check',stage='s12-sim:half/given',note='Hands up for A, B or C. The animation shows a student\'s result: two and a half CH₂O blocks and "k = 2.5?", an illustration; no verdict.'),
  dict(show='s12-ans',stage='s12-sim:half',cls={'s12-a':'right','s12-check':'done'},note=ans_note('A','half a unit is impossible; a result such as 2.5 points to an error in a molar mass or in the empirical formula.',[('B','half an atom','a molecule cannot hold half an atom.'),('C','ionic','an ionic compound has no molecular formula at all.')]))]))
# ---------- 13 one picture
def colh(n, ic, name, label, vb='0 0 100 100'):
    return f'      <div class="colh slot"><div class="colin" data-b="s13-c{n}" data-label="{name}">{use(ic,label,vb=vb)}<p>{name}</p></div></div>'
rows = [('What it tells',['the atoms in one molecule','the simplest whole-number ratio','how many empirical units in one molecule'],'s13-r1','what it tells'),
        ('Example',[f'glucose, {GLU}',CH2O,'180.16 ÷ 30.03 = 6.00'],'s13-r2','example'),
        ('Check',['ionic compounds have none','divide by the greatest factor','k is a whole number'],'s13-r3','check')]
rh = ''
for name, cells, b, lab in rows:
    rh += f'      <p class="rh">{name}</p>\n' + ''.join(f'      <p class="cell slot lbl"><span data-b="{b}"{" data-label=%s" % js(lab) if i==0 else ""}>{c}</span></p>\n' for i, c in enumerate(cells))
S.append(slide('s13','t-summary tfill','One picture: same ratio, different size','Summary','Reading §5.5.1 and §5.5.2',f'''    <div class="g3">
      <span></span>
{colh(1,'ic-glumodel','Molecular formula','Icon: a glucose model')}
{colh(2,'ic-beadmix','Empirical formula','Icon: one black, two white and one red bead, a 1 : 2 : 1 mix','0 0 172 100')}
{colh(3,'ic-sixblocks','The multiple k','Icon: a molar mass bar with six equal blocks under it that fill it')}
{rh}    </div>
    <div class="acc s3b">
      <p class="line" id="s13-thread" data-label="the thread">Same ratio, different size. The molar mass tells which.</p>
      <div class="qrow" id="s13-w" data-label="write 90 s"><div><ol class="frames"><li>Formaldehyde and glucose share the same percents because <span class="gap"></span>.</li><li>To find glucose's molecular formula, <span class="gap"></span>.</li></ol><p class="bank"><b>Word bank:</b> <span>empirical formula</span> <span>simplest whole-number ratio</span> <span>molar mass</span> <span>k</span> <span>multiply every subscript</span></p></div><div class="timer"></div></div>
    </div>''',
 'One picture closes period 1. Students copy the three columns as one diagram. Period 1 ends here: collect three notebooks as a quick check before period 2.',
 [dict(note='The empty table. Ask: what three things did we learn about a formula today?'),
  dict(show='s13-c1',note='The molecular formula: the glucose model.'),
  dict(show='s13-c2',note='The empirical formula: the bead mix, 1 black, 2 white, 1 red, as in CH₂O.'),
  dict(show='s13-c3',note='The multiple k: six blocks fill the bar.'),
  dict(show='s13-r1',note='What each tells: the atoms in one molecule; the simplest whole-number ratio; how many empirical units are in one molecule.'),
  dict(show='s13-r2',note='Examples: glucose, C₆H₁₂O₆; CH₂O; 180.16 ÷ 30.03 = 6.00.'),
  dict(show='s13-r3',note='Checks: ionic compounds have no molecular formula; divide by the greatest factor; k is a whole number.'),
  dict(show='s13-thread',note='The thread line, said together: same ratio, different size; the molar mass tells which.'),
  dict(hide='s13-thread',show='s13-w',timer=90,note='Ninety seconds of writing with the frames and the word bank. End of period 1; collect three notebooks.')]))
# ---------- 14 warm-up
S.append(slide('s14','t-turn two','Warm-up','Warm-up','Reading §5.5.1, §5.5.2','''    <div class="qrow">
      <div class="card"><p>Answer in your notebook.</p></div>
      <div class="timer"></div>
    </div>
    <table class="tbl fill wu" id="s14-tbl">
      <thead><tr><th>Question</th><th>Answer</th></tr></thead>
      <tbody>
        <tr><td>What is the empirical formula<br>of benzene, C<sub>6</sub>H<sub>6</sub>?</td><td class="slot"><span data-b="s14-a1" data-label="answer 1">CH: both subscripts<br>divide by 6.</span></td></tr>
        <tr><td>Water, H<sub>2</sub>O, or hydrogen peroxide, H<sub>2</sub>O<sub>2</sub>:<br>which formula is already empirical?</td><td class="slot"><span data-b="s14-a2" data-label="answer 2">Water: 2 : 1 cannot be reduced.<br>H<sub>2</sub>O<sub>2</sub> reduces to HO.</span></td></tr>
        <tr><td>Two compounds are both CH.<br>What tells them apart?</td><td class="slot"><span data-b="s14-a3" data-label="answer 3">Their molar masses: acetylene<br>26.04, benzene 78.11 g/mol.</span></td></tr>
      </tbody>
    </table>''',
 'Period 2 starts here. The three questions retrieve 5.5.1 and 5.5.2 from period 1: reducing a formula, a formula already in simplest form (the item bank\'s r4), and the molar mass as the tie-breaker.',
 [dict(note='Students read the questions while you take attendance.'),
  dict(timer=90,label='timer 90 s',note='Ninety seconds. Students answer in the notebook.'),
  dict(show='s14-a1',note='CH: 6 and 6 share 6. Misconception: "the empirical formula is the formula of the molecule".'),
  dict(show='s14-a2',note='Water: 2 : 1 cannot be reduced, so its molecular formula is also its empirical formula (k = 1). H₂O₂ reduces to HO (k = 2).'),
  dict(show='s14-a3',note='Their molar masses: acetylene 26.04 g/mol (k = 2), benzene 78.11 g/mol (k = 6). The percents are the same.')]))
# ---------- 15 extension: from percent to formula
S.append(slide('s15','t-concept cw','Extension: from percent to formula','Extension','Reading §5.5.3',f'''    {sim('s15-sim','pctToFormula','The finder as a ladder for a gas that ripens fruit: percent by mass, grams in 100 g, moles, divided by the smallest, the empirical formula and k; then a compound of nitrogen and oxygen.')}
    <div class="col acc">
{card('s15-c0','A gas','A gas that ripens fruit is 85.63% C and 14.37% H.','a gas')}
{card('s15-pred','Predict','Imagine exactly 100 g of the gas. How many grams of carbon?','predict')}
{card('s15-c1','100 g','In 100 g, each percent becomes grams: 85.63 g C, 14.37 g H.','100 g')}
{card('s15-c2','Moles','Change grams to moles: 7.129 mol C, 14.26 mol H.','moles')}
{card('s15-c3','÷ smallest','Divide both by the smallest, 7.129: 1 C to 2 H.','÷ smallest')}
{card('s15-c4','Empirical formula',f'The empirical formula is {F("CH2")}, 14.03 g/mol.','empirical formula')}
{card('s15-p2','Predict',f"The gas's molar mass is 28.05 g/mol. Is the gas {F('CH2')}?",'predict k')}
{card('s15-c5','k',f'No: k = 28.05 ÷ 14.03 = 2.00. The gas is {F("C2H4")}, ethene.','k')}
{card('s15-rule','Rule','Percent → grams in 100 g → moles → ÷ smallest → whole numbers.','rule','rule reg')}
{check('s15','A compound is 30.45% N and 69.55% O by mass. What is its empirical formula?',[NO2,F('N3O7'),F('N2O')],False,'A. 2.174 mol N, 4.347 mol O. Divide by 2.174: 1 : 2.00.','A',
  ['Moles first, then divide by the smallest: 1 : 2.','That reads the percents as atom counts. Change to moles first.','That flips the ratio. O has about twice the moles of N.'])}
    </div>''',
 'Extension (objective 5.5.3): beyond the exact words of C.8(D), taught and practiced. The reading\'s Watch (§5.5.3): a gas that ripens fruit, 85.63% C and 14.37% H, molar mass 28.05 g/mol; in 100 g, 85.63 g C and 14.37 g H; '
 '85.63 ÷ 12.011 = 7.129 mol C; 14.37 ÷ 1.008 = 14.26 mol H; ÷ 7.129: 1.000 C : 2.000 H, so CH₂ (14.03 g/mol); k = 28.05 ÷ 14.03 = 2.00: C₂H₄, ethene. '
 'Why 100 g (the item bank\'s r11): any mass gives the same ratio; exactly 100 g makes each percent a mass in grams.',
 [dict(show='s15-c0',stage='s15-sim:C2H4/pct',focus='s15-sim',note='A gas that ripens fruit: 85.63% C and 14.37% H by mass. The molar mass, 28.05 g/mol, waits at the bottom.'),
  dict(show='s15-pred',note='Prediction: imagine exactly 100 g of the gas. How many grams of carbon? Students write it.'),
  dict(hide=['s15-c0','s15-pred'],show='s15-c1',stage='s15-sim:C2H4/grams',note='In 100 g, each percent becomes grams: 85.63 g C, 14.37 g H. Any mass gives the same ratio; 100 g is the easy one.'),
  dict(show='s15-c2',stage='s15-sim:C2H4/moles',note='Grams to moles with each molar mass: 85.63 ÷ 12.011 = 7.129 mol C; 14.37 ÷ 1.008 = 14.26 mol H.'),
  dict(hide='s15-c1',show='s15-c3',stage='s15-sim:C2H4/ratio',note='Divide both by the smallest, 7.129: 1.000 C to 2.000 H.'),
  dict(hide='s15-c2',show='s15-c4',stage='s15-sim:C2H4/formula',note='The empirical formula is CH₂, 14.03 g/mol.'),
  dict(show='s15-p2',note='Prediction: the gas\'s molar mass is 28.05 g/mol. Is the gas CH₂? Hands up for yes, no.'),
  dict(hide=['s15-c3','s15-c4','s15-p2'],show='s15-c5',stage='s15-sim:C2H4/k',note='No: k = 28.05 ÷ 14.03 = 2.00, so the gas is C₂H₄, ethene (slide 10\'s rule).'),
  dict(hide='s15-c5',show='s15-rule',note='Students copy the rule card: percent, grams in 100 g, moles, divide by the smallest, whole numbers.'),
  dict(hide='s15-rule',show='s15-check',stage='s15-sim:NO2/pct',note='Hands up for A, B or C. The animation shows the percents only: 30.45% N, 69.55% O.'),
  dict(show='s15-ans',stage='s15-sim:NO2/result',cls={'s15-a':'right','s15-check':'done'},note=ans_note('A','30.45 ÷ 14.007 = 2.174 mol N; 69.55 ÷ 15.999 = 4.347 mol O; ÷ 2.174: 1 : 2.00, NO₂.',[('B','N₃O₇','that reads the percents as atom counts; change to moles first.'),('C','N₂O','that flips the ratio; O has about twice the moles of N.')]))]))
# ---------- 16 extension: moles, not percents
S.append(slide('s16','t-concept cw','Extension: moles, not percents','Extension','Reading §5.5.3',f'''    <div class="leftcol">{sim('s16-sim','pctToFormula','The ladder for carbon dioxide, with the wrong division of percents struck; then burning magnesium from lab masses; then a sample of carbon and hydrogen.')}<p class="simcap lbl blk" id="s16-cap" data-zoom="caption">{CAP}</p></div>
    <div class="col acc">
{card('s16-c0','A gas','A gas is 27.29% C and 72.71% O by mass.','a gas')}
{card('s16-pred','Predict','Is the ratio of O to C just 72.71 ÷ 27.29?','predict')}
{card('s16-c1','Percents','That gives 2.66. But percents are not moles.','percents')}
{card('s16-c2','Moles','Moles: 2.272 mol C and 4.545 mol O.','moles')}
{card('s16-c3',F('CO2'),f'4.545 ÷ 2.272 = 2.00. The formula is {F("CO2")}.','carbon dioxide')}
{card('s16-c4','From a lab','From a lab: 0.243 g of magnesium burned to 0.403 g of product.','from a lab')}
{card('s16-p2','Predict','How many grams of oxygen joined the magnesium?','predict oxygen')}
{card('s16-c5','Oxygen','0.403 − 0.243 = 0.160 g of oxygen. Lab masses are grams already.','oxygen')}
{card('s16-c6','MgO','0.0100 mol Mg and 0.0100 mol O: 1 : 1, MgO.','magnesium oxide')}
{card('s16-rule','Rule','Divide moles by moles, not percents by percents.','rule','rule reg')}
{check('s16','A sample holds 0.0300 mol C and 0.0600 mol H. What is its empirical formula?',[F('CH2'),F('C3H6'),F('C2H')],False,f'A. Divide both by 0.0300: 1 : 2, {F("CH2")}.','A',
  ['Divide by the smaller amount: 1 : 2.','3 : 6 reduces further, to 1 : 2.','That flips the ratio. There are more moles of H.'])}
    </div>''',
 'The reading\'s Finish it (§5.5.3): a gas 27.29% C and 72.71% O; 27.29 ÷ 12.011 = 2.272 mol C; 72.71 ÷ 15.999 = 4.545 mol O; 4.545 ÷ 2.272 = 2.00: CO₂; its hint: "Divide moles by moles, not percents by percents." '
 '72.71 ÷ 27.29 = 2.66 is a ratio of masses: an O atom is heavier than a C atom, so it overstates the oxygen (Lesson 5.4: mass, not atoms). It is not a two-thirds ratio to multiply. '
 '"Or from masses" (objective 5.5.3): the magnesium run is Lesson 5.4\'s simulated careful run (its check on burning magnesium), so the badge says "simulated run". Moles from lab masses keep three significant figures, as the masses have. The mission "Burning magnesium again" practises it.',
 [dict(show='s16-c0',stage='s16-sim:CO2/pct',focus='s16-sim',note='A gas: 27.29% C and 72.71% O by mass.'),
  dict(show='s16-pred',note='Prediction: is the ratio of O to C just 72.71 ÷ 27.29? Hands up for yes, no.'),
  dict(hide=['s16-c0','s16-pred'],show='s16-c1',stage='s16-sim:CO2/wrong',note='That gives 2.66, a ratio of masses. Percents are not moles: an O atom is heavier than a C atom.'),
  dict(show='s16-c2',stage='s16-sim:CO2/moles',note='Moles: 27.29 ÷ 12.011 = 2.272 mol C; 72.71 ÷ 15.999 = 4.545 mol O.'),
  dict(hide='s16-c1',show='s16-c3',stage='s16-sim:CO2/ratio',note='4.545 ÷ 2.272 = 2.00: CO₂. Divide moles by moles.'),
  dict(hide=['s16-c2','s16-c3'],show=['s16-c4','s16-cap'],stage='s16-sim:MgO/grams',note='From a lab, a simulated run of Lesson 5.4: 0.243 g of magnesium burned to 0.403 g of product. Read the caption: atom colors show the element, not the charge.'),
  dict(show='s16-p2',note='Prediction: how many grams of oxygen joined the magnesium? Students write it. Misconception: forgetting to subtract.'),
  dict(hide=['s16-c4','s16-p2'],show='s16-c5',stage='s16-sim:MgO/oxygen',note='0.403 − 0.243 = 0.160 g of oxygen. Lab masses are grams already, so there is no 100 g step.'),
  dict(show='s16-c6',stage='s16-sim:MgO/result',note='0.243 ÷ 24.305 = 0.0100 mol Mg; 0.160 ÷ 15.999 = 0.0100 mol O: 1 : 1, MgO.'),
  dict(hide='s16-c5',show='s16-rule',note='Students copy the rule card: divide moles by moles, never percents by percents.'),
  dict(hide=['s16-c6','s16-rule'],show='s16-check',stage='s16-sim:CH2/moles',note='Hands up for A, B or C. The animation shows the moles only: 0.0300 mol C, 0.0600 mol H.'),
  dict(show='s16-ans',stage='s16-sim:CH2/result',cls={'s16-a':'right','s16-check':'done'},note=ans_note('A','divide both by 0.0300: 1 : 2, CH₂.',[('B','C₃H₆','3 : 6 reduces further, to 1 : 2.'),('C','C₂H','that flips the ratio; there are more moles of H.')]))]))
# ---------- 17 extension: ratios that are not whole
S.append(slide('s17','t-concept cw','Extension: ratios that are not whole','Extension','Reading §5.5.3',f'''    <div class="leftcol">{sim('s17-sim','pctToFormula','The ladder for hematite: grams in 100 g, moles, divided by the smallest, 1 to 1.50; rounding struck; times 2; then a ratio of 1 to 1.33.')}<p class="simcap lbl blk" id="s17-cap" data-zoom="caption">{CAP}</p></div>
    <div class="col acc">
{card('s17-c0','Hematite','Hematite: 100 g holds 1.252 mol Fe and 1.879 mol O.','hematite')}
{card('s17-c1','÷ smallest','Divide by 1.252: 1 Fe to 1.50 O.','÷ smallest')}
{card('s17-pred','Predict','Should you round 1.50 up to 2?','predict')}
{card('s17-c2','Rounding',f'Rounding gives {F("FeO2")}, a different compound.','rounding')}
{card('s17-c3','× 2',f'Multiply both by 2: 2 : 3. The formula is {F("Fe2O3")}.','× 2')}
{card('s17-c4','Which number','Use 2 for a half, 4 for a quarter. Use 3 for a third or two thirds.','which number')}
{card('s17-rule','Rule','Never round a ratio near 1.5, 1.33 or 2.67. Multiply every ratio to whole numbers.','rule','rule reg')}
{check('s17','A ratio comes out 1 : 1.33. Multiply both numbers by what?',['3, giving 3 : 4','2, giving 2 : 2.66','Nothing: round to 1 : 1'],True,'A. 0.33 means thirds. × 3 gives 3 : 4.','A',
  ['Thirds need 3: 3 : 4.','2.66 is still not whole. Thirds need 3.','0.33 is too far from a whole number to round away.'])}
    </div>''',
 'The reading (§5.5.3, ratios that are not whole): a ratio near 1.5, 1.33 or 2.67 must never be rounded; multiply by 2 for a half, 3 for a third or two thirds, 4 for a quarter. Hematite: a 100 g sample holds 69.94 g of iron (1.252 mol) and 30.06 g of oxygen (1.879 mol); '
 '÷ 1.252: 1 Fe : 1.50 O; × 2: 2 : 3, Fe₂O₃. Hematite\'s percents are Lesson 5.4\'s (69.94% Fe). Hematite is ionic, so the formula unit Fe₂O₃ is its empirical formula and it has no molecular formula and no k. The item bank\'s r10: FeO and FeO₂ both round. '
 '<b>Honors (notes only, never assessed).</b> <b>Combustion analysis:</b> a compound of carbon, hydrogen and oxygen is burned completely in pure oxygen; mass of carbon = mass of CO₂ × 12.011 ÷ 44.009; mass of hydrogen = mass of H₂O × 2.016 ÷ 18.015; '
 'oxygen by difference. The finder\'s sample burns 0.2000 g of ethanol and gives 0.3821 g of CO₂ and 0.2346 g of H₂O. <b>The formula of a hydrate:</b> 2.500 g of blue copper(II) sulfate crystals heated to constant mass leave 1.598 g of white CuSO₄, so 0.902 g of water; '
 '0.902 ÷ 18.02 = 0.05006 mol of water and 1.598 ÷ 159.60 = 0.01001 mol of CuSO₄; 0.05006 ÷ 0.01001 = 5.00: CuSO₄·5H₂O.',
 [dict(show=['s17-c0','s17-cap'],stage='s17-sim:Fe2O3/moles',focus='s17-sim',note='Hematite, 69.94% Fe and 30.06% O: in 100 g, 69.94 ÷ 55.845 = 1.252 mol Fe and 30.06 ÷ 15.999 = 1.879 mol O. Read the caption: atom colors show the element, not the charge.'),
  dict(show='s17-c1',stage='s17-sim:Fe2O3/ratio',note='Divide by the smallest, 1.252: 1 Fe to 1.50 O.'),
  dict(show='s17-pred',note='Prediction: should you round 1.50 up to 2? Hands up for yes, no. Misconception: "a ratio of 1.5 can be rounded to 2".'),
  dict(hide=['s17-c0','s17-pred'],show='s17-c2',stage='s17-sim:Fe2O3/round',note='Rounding gives FeO₂, a different compound. Never round a ratio like 1.50.'),
  dict(hide='s17-c1',show='s17-c3',stage='s17-sim:Fe2O3/times',note='Multiply both by 2: 2 : 3. The formula is Fe₂O₃.'),
  dict(hide='s17-c2',show='s17-c4',note='Which number: 2 for a half, 4 for a quarter, 3 for a third or two thirds (1.33 or 2.67).'),
  dict(hide='s17-c3',show='s17-rule',note='Students copy the rule card.'),
  dict(hide=['s17-c4','s17-rule'],show='s17-check',stage='s17-sim:third/ratio',note='Hands up for A, B or C. The animation shows the ratio only: 1 : 1.33.'),
  dict(show='s17-ans',stage='s17-sim:third/times',cls={'s17-a':'right','s17-check':'done'},note=ans_note('A','0.33 means thirds; × 3 gives 3 : 4.',[('B','2, giving 2 : 2.66','2.66 is still not whole; thirds need 3.'),('C','round to 1 : 1','0.33 is too far from a whole number to round away.')]))]))
# ---------- 18 I do, we do, you do
S.append(slide('s18','t-example w58','Formulas: I do, we do, you do','Practice','Reading §5.5.1 to §5.5.3',f'''    <div class="leftcol"><div class="stack">
      {sim('s18-sim','pctToFormula','The ladder for glucose from its percents, then magnetite, then a magnesium run.')}
    </div><p class="simcap lbl blk" id="s18-cap" data-zoom="caption">{CAP}</p></div>
    <div class="acc">
      <div class="card stepscard" id="s18-steps" data-label="steps"><p class="tag">Steps</p><ol class="steps">
        <li><span class="k">Reduce</span><span>divide every subscript by the greatest common factor.</span></li>
        <li><span class="k">Find k</span><span>molar mass ÷ empirical formula mass.</span></li>
        <li><span class="k">Extension</span><span>percent → grams in 100 g → moles → ÷ smallest.</span></li>
        <li><span class="k">Check</span><span>whole numbers. Never round 1.5 or 1.33.</span></li></ol></div>
{card('s18-i','I do: glucose from its percents',f'Moles: 3.330 C, 6.657 H, 3.330 O. Ratio 1 : 2.00 : 1, so {CH2O}.','I do')}
{card('s18-i2','I do: k',f'180.16 ÷ 30.03 = 6.00: {GLU}. The percents alone gave only {CH2O}.','I do: k')}
{card('s18-w','We do: magnetite','Magnetite is 72.36% Fe and 27.64% O.','we do')}
{card('s18-w2','We do: the ratio','1.296 mol Fe, 1.728 mol O: 1 : 1.33.','we do: the ratio')}
{card('s18-w3','We do: × 3',f'× 3 gives 3 : 3.99, which is 3 : 4 within rounding. {F("Fe3O4")} is ionic: no molecular formula.','we do: × 3')}
      <div class="qrow" id="s18-yq" data-label="you do"><div class="card"><p><b>You do:</b> three problems.</p></div><div class="timer"></div></div>
      <table class="tbl compact yd ydstack" id="s18-yd" data-label="you do table"><tbody>
        <tr><td><span class="yq">1. Octane, {F("C8H18")}: empirical formula?</span><span class="slot ya" data-b="s18-a1" data-label="answer 1">{F("C4H9")}: divide both by 2. A ratio, not a molecule.</span></td></tr>
        <tr><td><span class="yq">2. Empirical formula {NO2} (46.01 g/mol), molar mass 92.01 g/mol: molecular formula?</span><span class="slot ya" data-b="s18-a2" data-label="answer 2">k = 92.01 ÷ 46.01 = 2.00: {N2O4}.</span></td></tr>
        <tr><td><span class="yq">3. Extension. 0.300 g of Mg gave 0.496 g of product: empirical formula?</span><span class="slot ya" data-b="s18-a3" data-label="answer 3">Oxygen 0.196 g. 0.0123 mol of each: 1 : 1, MgO.</span></td></tr>
      </tbody></table>
    </div>''',
 'Calculators out. The I do is the driving question again: the percents give CH₂O for all three substances; the molar mass picks glucose. The we do is magnetite from Lesson 5.4\'s percents (72.36% Fe), the mission "A magnetic iron ore": 72.36 ÷ 55.845 = 1.296 mol Fe, 27.64 ÷ 15.999 = 1.728 mol O, '
 '1.728 ÷ 1.296 = 1.33; 1.33 × 3 = 3.99, which is 3 : 4 within rounding: Fe₃O₄; it is ionic, so it has no molecular formula. Row 3 of the you-do is Lesson 5.4\'s worked example (0.300 g of Mg, 0.496 g of product): oxygen 0.496 − 0.300 = 0.196 g; 0.300 ÷ 24.305 = 0.0123 mol Mg; 0.196 ÷ 15.999 = 0.0123 mol O. '
 'Circulate during the timer; look for dividing by any common factor, k upside down, percents divided by percents, rounding 1.33, and (row 3) the subtraction for oxygen forgotten.',
 [dict(show='s18-steps',stage='s18-sim:C6H12O6/pct',focus='s18-steps',note='The steps of every formula problem: reduce, find k, the extension\'s ladder, and the check. The ladder shows glucose\'s percents and its molar mass, 180.16 g/mol.'),
  dict(show='s18-i',stage='s18-sim:C6H12O6/formula',focus='s18-sim',note='I do: glucose from its percents. Think aloud: 40.00 ÷ 12.011 = 3.330 mol C; 6.71 ÷ 1.008 = 6.657 mol H; 53.28 ÷ 15.999 = 3.330 mol O; divide by 3.330: 1 : 2.00 : 1, CH₂O.'),
  dict(show='s18-i2',stage='s18-sim:C6H12O6/k',note='k = 180.16 ÷ 30.03 = 6.00, so C₆H₁₂O₆. The percents alone gave only CH₂O: formaldehyde and acetic acid have the same.'),
  dict(hide=['s18-steps','s18-i','s18-i2'],show=['s18-w','s18-cap'],stage='s18-sim:Fe3O4/pct',note='We do: magnetite, 72.36% Fe and 27.64% O. Students say each step before the press: moles first. Read the caption: atom colors show the element, not the charge.'),
  dict(show='s18-w2',stage='s18-sim:Fe3O4/ratio',note='1.296 mol Fe, 1.728 mol O; divide by 1.296: 1 : 1.33. Ask: round it? No: thirds.'),
  dict(show='s18-w3',stage='s18-sim:Fe3O4/times',note='× 3: 1 × 3 = 3 and 1.33 × 3 = 3.99, which is 3 : 4 within rounding: Fe₃O₄. Magnetite is ionic: no molecular formula, no k.'),
  dict(hide=['s18-w','s18-w2','s18-w3'],show=['s18-yq','s18-yd'],note='You do: three problems in the notebook. Read the three rows aloud.'),
  dict(timer=240,label='timer 4 min',note='Four minutes of silent work. Circulate.'),
  dict(show='s18-a1',note='Octane, C₈H₁₈: 8 and 18 share 2, so C₄H₉. C₄H₉ is not a stable molecule: an empirical formula is a ratio.'),
  dict(show='s18-a2',note='k = 92.01 ÷ 46.01 = 2.00: (NO₂) × 2 = N₂O₄. Misconception: N₄O₂, one subscript multiplied.'),
  dict(show='s18-a3',stage='s18-sim:run/answer',note='Oxygen: 0.496 − 0.300 = 0.196 g; 0.0123 mol Mg and 0.0123 mol O: 1 : 1, MgO. Misconception: forgetting to subtract for oxygen.')]))
# ---------- 19 checkpoint routine
steps = [('Think · 30 s','alone, no talking'),('Talk · 60 s','tell your partner, then listen'),('Write · 90 s','use the sentence frames'),('Self-check','tick each success criterion'),('Compare','read the sample and fix one line')]
sr = '\n'.join(f'        <li id="s19-s{k+1}"><b class="lbl">{a}</b><span>{b}</span></li>' for k,(a,b) in enumerate(steps))
S.append(slide('s19','t-routine','Checkpoint routine','Checkpoint','Objectives 5.5.1 to 5.5.3',f'''    <div class="card prompt"><p>Each checkpoint uses the same five steps.</p></div>
    {rail('s19')}
    <ol class="steprows">
{sr}
    </ol>''',
 'Routine for slides 20 to 22: think 30 s, talk 60 s, write 90 s, self-check, compare.',
 [dict(note='Explain that the routine repeats for each question.')]+
 [dict(cls=dict([(f's19-r{j+1}','done') for j in range(k)]+[(f's19-s{j+1}','') for j in range(k)]+[(f's19-r{k+1}','now'),(f's19-s{k+1}','now')]),label=['think','talk','write','self-check','compare'][k],note=n) for k,n in enumerate(['Think: silent, no pencils.','Talk: partner A first, then partner B.','Write: the sentence frames and word bank stay on screen.','Self-check: tick each criterion you met.','Compare: read the sample answer and fix one line.'])]))
# ---------- 20 to 22 checkpoints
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
S.append(checkpoint('s20','Checkpoint 1','Objective 5.5.1',
  f'A student says glucose, {GLU}, has the empirical formula {F("C3H6O3")}. Explain the error.',
  'Read the question. Which number did the student divide by?',
  [f'The student divided by {GAP}, but the greatest common factor is {GAP}.',f'So the empirical formula is {GAP}.'],
  ['2','6',CH2O,'greatest common factor'],
  ['the division by 2?','the factor 6?',f'{CH2O}?'],
  f'The student divided by 2, but the greatest common factor is 6. So the empirical formula is {CH2O}.',
  ['Read the prompt aloud. Ask: which number did the student divide by?','Compare with the sample. Reading §5.5.1: divide every subscript by the greatest common factor; C₆H₁₂O₆ ÷ 2 gives C₃H₆O₃, smaller but not simplest, because 3, 6 and 3 still share 3.'],
  '"C₃H₆O₃ is smaller, so it is simpler".'))
S.append(checkpoint('s21','Checkpoint 2','Objective 5.5.2',
  'Acetylene: empirical formula CH (13.02 g/mol), molar mass 26.04 g/mol. A student finds k = 0.500. Explain the error.',
  'Read the question. Which mass did the student divide by which?',
  [f'The student divided {GAP} by {GAP}.',f'k = {GAP} ÷ {GAP} = {GAP}, so the molecular formula is {GAP}.'],
  ['13.02','26.04','2.00',C2H2,'molar mass','empirical formula mass'],
  ['the upside-down division?','k = 2.00?',f'{C2H2}?'],
  f'The student divided 13.02 by 26.04. k = 26.04 ÷ 13.02 = 2.00, so the molecular formula is {C2H2}.',
  ['Read the prompt aloud. Ask: which way does the division go?','Compare with the sample. Reading §5.5.2: k = molar mass ÷ empirical formula mass, always a whole number of 1 or more; 13.02 ÷ 26.04 = 0.500 is upside down.'],
  '"k can be a decimal".'))
S.append(checkpoint('s22','Checkpoint 3','Objective 5.5.3, Extension',
  f'A fuel gas gives the ratio 1 C : 2.67 H. A student rounds it to {F("CH3")}. Explain the error.',
  'Read the question. What fraction is 0.67?',
  [f'2.67 is about {GAP}, not a whole number.',f'Multiply both by {GAP} to get {GAP}, so the empirical formula is {GAP}.'],
  ['2⅔','thirds','3','3 : 8',F('C3H8'),'never round'],
  ['2.67 is two and two thirds?','multiply by 3?',f'{F("C3H8")}?'],
  f'2.67 is about 2⅔, not a whole number. Multiply both by 3 to get 3 : 8, so the empirical formula is {F("C3H8")}.',
  ['Read the prompt aloud. Ask: is 2.67 close to a whole number?','Compare with the sample. Reading §5.5.3: never round a ratio near 2.67; multiply by 3 for a third or two thirds. The fuel gas is the finder\'s sample: 81.71% C and 18.29% H; 81.71 ÷ 12.011 = 6.803 mol C, 18.29 ÷ 1.008 = 18.14 mol H; 18.14 ÷ 6.803 = 2.67; 2.67 × 3 = 8.01, which is 3 : 8 within rounding: C₃H₈ (k = 44.10 ÷ 44.10 = 1).'],
  '"2.67 is close enough to 3".'))
# ---------- 23 predictions and exit ticket
def pa(p, n, q, letter, right, reason, lab, extra=''):
    return f'''      <div class="card check done" id="{p}" data-label="{lab}" data-mode="none"><p class="tag">Question {n}</p><p class="q">{q}</p><ol class="opts" data-lay="row"><li class="opt right"><b>{letter}</b><span>{right}</span></li></ol>{extra}<p class="reason">{reason}</p></div>'''
S.append(slide('s23','t-routine t-exit','Predictions and exit ticket','Exit ticket','Objectives 5.5.1 to 5.5.3',f'''    <div class="stack">
      <div class="phaseA" id="s23-A" data-label="answers">
        <div class="stack">
{pa('s23-p1',1,Q1,'B','No: they are different substances.','Same ratio, same percents. A gas, a liquid and a solid: different molecules.','answer 1')}
{pa('s23-p2',2,Q2,'A','No: an ionic compound has none.','Salt has no molecules. NaCl gives the ratio of ions.','answer 2')}
{pa('s23-p3',3,Q3,'C','Multiply both by 2: 2 : 3.',f"Rounding changes the compound. Hematite's 1 : 1.50 became {F('Fe2O3')}.",'answer 3')}
        </div>
        <p class="handsup">Hands up if you predicted this.</p>
      </div>
      <div class="phaseB" id="s23-B" data-label="exit ticket">
        <div class="card prompt reg dq"><p>{DQ}</p></div>
        <ol class="rail"><li id="s23-r1">Claim</li><li id="s23-r2">Evidence</li><li id="s23-r3">Reasoning</li><li id="s23-r4">Self-check</li><li id="s23-r5">Sample</li></ol>
        <div class="rt-main">
          <div class="acc">
            <div class="card phase" id="s23-fr" data-label="claim"><p class="tag">Write</p><ol class="frames">
              <li id="s23-f1">Claim: Formaldehyde, acetic acid and glucose all have the empirical formula {GAP}.</li>
              <li id="s23-f2" data-label="evidence">Evidence: Each reduces to {GAP}. Their molar masses are {GAP}, {GAP} and {GAP} g/mol.</li>
              <li id="s23-f3" data-label="reasoning">Reasoning: Percent composition depends only on {GAP}. They are different substances because {GAP}. To tell them apart, you need {GAP}.</li>
            </ol>
            <p class="bank" id="s23-bank"><b>Word bank:</b> <span>empirical formula</span> <span>molecular formula</span> <span>simplest whole-number ratio</span> <span>subscript</span> <span>molar mass</span> <span>multiple</span> <span>30.03</span> <span>60.05</span> <span>180.16</span></p></div>
            <div class="card" id="s23-check" data-label="self-check"><p class="tag">Self-check: did you write</p><ul class="crit"><li>{CH2O} as the empirical formula?</li><li>the 1 : 2 : 1 ratio and the three molar masses?</li><li>the ratio, the size of the molecules and the molar mass?</li></ul></div>
            <div class="card reg" id="s23-sample" data-label="sample answer"><p class="tag">Sample answer</p><p>All three have the empirical formula {CH2O}. Percent composition depends only on that ratio. They are different substances because their molecules differ in size. To tell them apart, you need the molar mass.</p></div>
          </div>
          <div class="timer"></div>
        </div>
      </div>
    </div>''',
 'Predictions from slide 4 come back first; students check their letters. Then the CER exit ticket on the driving question, which stays on screen while the sample shows. The reading\'s starters; the molar masses 30.03, 60.05 and 180.16 g/mol. Collect the exit tickets.',
 [dict(show=['s23-A','s23-p1'],note='Answer 1: B, they are different substances: same ratio, same percents; a gas, a liquid and a solid with different molecules. Hands up if you predicted it. Compare with the counts from slide 4.'),
  dict(hide='s23-p1',show='s23-p2',note='Answer 2: A, an ionic compound has no molecular formula: salt has no molecules; NaCl gives the ratio of ions.'),
  dict(hide='s23-p2',show='s23-p3',note='Answer 3: C, multiply both by 2: 2 : 3. Rounding changes the compound: hematite\'s 1 : 1.50 became Fe₂O₃. "Round it" was the common idea.'),
  dict(hide='s23-A',show=['s23-B','s23-fr','s23-f1'],cls={'s23-r1':'now'},note='Exit ticket. Claim first: the empirical formula the three share.'),
  dict(show='s23-f2',cls={'s23-r1':'done','s23-r2':'now'},note='Evidence: each reduces to 1 : 2 : 1; their molar masses 30.03, 60.05 and 180.16 g/mol.'),
  dict(show='s23-f3',cls={'s23-r2':'done','s23-r3':'now'},timer=180,label='write 3 min',note='Reasoning: what percent composition depends on, why they are different substances, and what tells them apart. Three minutes of writing.'),
  dict(show='s23-check',cls={'s23-r3':'done','s23-r4':'now'},note='Self-check with the three criteria.'),
  dict(show='s23-sample',cls={'s23-r4':'done','s23-r5':'now'},note='Compare with the sample. Collect the tickets.')]))
# ---------- 24 rate your learning
T = [(a, b, c) for (a, b), c in zip(ICAN, ['slides 6 to 9','slides 10 to 12','slides 15 to 17'])]
rt = '\n'.join(f'        <li id="s24-t{k+1}"><span><b class="mono lbl">{a}</b> {b}</span><span class="rev small">Review: {c}</span></li>' for k,(a,b,c) in enumerate(T))
S.append(slide('s24','t-routine','Rate your learning','Reflect','All objectives',f'''    <div class="scale lbl"><span>1 finger: not yet</span><span>2 fingers: almost</span><span>3 fingers: I can teach it</span></div>
    <p class="tag">I can</p>
    <ol class="rate">
{rt}
    </ol>''',
 'Fingers 1 to 3 for each target. Students below 3 revisit the slides named on the right, then the missions.',
 [dict(note='Explain the scale: 1 not yet, 2 almost, 3 I can teach it.')]+
 [dict(cls=dict([(f's24-t{j+1}','') for j in range(k)]+[(f's24-t{k+1}','now')]),label=f'target {k+1}',note=f'Fingers for target 5.5.{k+1}. Note who shows 1 and point to the review slides.') for k in range(3)]))
# ---------- 25 next
S.append(slide('s25','t-summary tnext','Next','Next','Missions 5.5','''    <div class="mrow">
      <div class="mission card"><svg viewBox="0 0 100 100" role="img" aria-label="Icon: CH2O tiles"><use href="#ic-empirical"/></svg><b>Empirical formulas</b><span>4 cases</span></div>
      <div class="mission card"><svg viewBox="0 0 100 100" role="img" aria-label="Icon: a molar mass bar with six equal blocks under it that fill it"><use href="#ic-sixblocks"/></svg><b>Finding the multiple</b><span>4 cases</span></div>
      <div class="mission card"><svg viewBox="0 0 100 100" role="img" aria-label="Icon: the finder's steps, g, then mol, then ratio"><use href="#ic-ladder"/></svg><b>From percent to formula</b><span>4 cases</span></div>
      <div class="mission card"><svg viewBox="0 0 100 100" role="img" aria-label="Icon: a crucible on a balance that reads 0.403 g"><use href="#ic-crucible"/></svg><b>From lab masses</b><span>4 cases</span></div>
    </div>
    <div class="card"><p class="big">Then open the case file: Checking a fertilizer label. It uses every lesson in this unit.</p></div>''',
 'Missions for Lesson 5.5: Empirical formulas (4 cases), Finding the multiple (4 cases), From percent to formula (4 cases), From lab masses (4 cases). Then the case file, which uses every lesson in this unit: Checking a fertilizer label.',
 [dict(note='Point to the four missions, then the case file: Checking a fertilizer label.')]))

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
