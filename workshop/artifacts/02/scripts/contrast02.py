# The 8.5 contrast record for workshop/artifacts/02/contrast.txt: the final deck, both themes.
# Tokens and DOM colours measured in Chromium on the built deck (domcontrast.js -> tokens.json); EL read from parts/lessons/8-5/sims.html;
# canvas pairs are the token pairs the painters draw (sims.html), mixed as D.mix does. WCAG 2 ratios; CIE76 and CIEDE2000 from 01's colors.py.
# usage: python3 contrast02.py tokens.json sims.html colors.py
import json, re, sys, math, colorsys
tok = json.load(open(sys.argv[1], encoding='utf-8'))
sims = open(sys.argv[2], encoding='utf-8').read()
exec(open(sys.argv[3]).read().split('\nT = ')[0])  # rgb, lin, lum, cr, lab, de76, de00, hue
EL = dict(re.findall(r"(\w+):'(#[0-9a-f]{6})'", re.search(r"const EL=\{([^}]*)\}", sims).group(1)))
LD = '#10201c'
labc = lambda c: LD if lum(c) > .3 else '#ffffff'
def mix(a, b, t):  # D.mix(a, b, t): t of b
    A = [int(a[i:i + 2], 16) for i in (1, 3, 5)]; B = [int(b[i:i + 2], 16) for i in (1, 3, 5)]
    return '#' + ''.join('%02x' % round(x + (y - x) * t) for x, y in zip(A, B))
out = []
P = out.append
P('# Deck 8.5, final (step 02): contrast in both themes (WCAG 2). Text needs 4.5 : 1 (large text, 24 px and up or 18.7 px bold, 3 : 1);')
P('# shapes need 3 : 1, or an outline that reaches it. Tokens measured in Chromium on unit8/slides-8-5.html (getComputedStyle), not copied.')
for th in ('light', 'dark'):
    t = tok[th]['tok']
    P('\n## tokens, %s: ' % th + ', '.join('--%s %s' % (k, v) for k, v in t.items()))
rows = []
def R(th, name, a, b, need):
    r = cr(a, b); rows.append((th, name, r, need))
for th in ('light', 'dark'):
    t = tok[th]['tok']; panel = mix(t['card'], t['slide'], .5); chipm = mix(t['muted'], t['card'], .9)
    # the rows of artifacts/01/contrast-8-5.txt
    R(th, '--ink %s edge of a solid vs --solvent %s' % (t['ink'], t['solvent']), t['ink'], t['solvent'], '>= 3 (shape)')
    R(th, '--ppt %s fill vs --solvent %s (solid in water)' % (t['ppt'], t['solvent']), t['ppt'], t['solvent'], 'the --ink edge carries it')
    R(th, '--ppt %s fill vs --card %s (well, paper)' % (t['ppt'], t['card']), t['ppt'], t['card'], '>= 3 (shape)')
    R(th, '--ink %s edge on --ppt %s' % (t['ink'], t['ppt']), t['ink'], t['ppt'], '>= 3 (shape)')
    R(th, '--pbi2 %s fill vs --solvent %s' % (t['pbi2'], t['solvent']), t['pbi2'], t['solvent'], 'fill or edge >= 3')
    R(th, '--ink %s edge on --pbi2 %s' % (t['ink'], t['pbi2']), t['ink'], t['pbi2'], 'fill or edge >= 3')
    R(th, '--temp %s text on --card %s' % (t['temp'], t['card']), t['temp'], t['card'], '>= 4.5 (text)')
    R(th, '--temp %s text on --slide %s' % (t['temp'], t['slide']), t['temp'], t['slide'], '>= 4.5 (text)')
    # the 01a soap-sketch rows (slide 18)
    head = mix(t['an'], t['card'], .82)
    R(th, 's18 --ppt patch on --solvent', t['ppt'], t['solvent'], 'the --ink edge carries it')
    R(th, 's18 --ink edge of the patch on --solvent', t['ink'], t['solvent'], '>= 3 (shape)')
    R(th, 's18 "-" (--ink, 44 px) in its 6 px --solvent halo, on a --ppt patch (hard; step 02)', t['ink'], t['solvent'], '>= 4.5 (text)')
    R(th, '   (without the halo, as at 01a: --ink on --ppt)', t['ink'], t['ppt'], 'replaced by the halo')
    R(th, 's18 "-" (--ink, 44 px) on --solvent (soft, hard/still)', t['ink'], t['solvent'], '>= 4.5 (text)')
    R(th, 's18 --ink water edge on the panel %s' % panel, t['ink'], panel, '>= 3 (shape)')
    R(th, 's18 --solvent water on the panel', t['solvent'], panel, 'the --ink edge carries it')
    R(th, 's18 --cat ring on --solvent (Na+, Ca2+)', t['cat'], t['solvent'], '>= 3 (shape)')
    R(th, 's18 --an ring on --solvent (head)', t['an'], t['solvent'], '>= 3 (shape)')
    R(th, 's18 head fill %s on --solvent' % head, head, t['solvent'], 'the --an ring carries it')
    R(th, 's18 --an ring on --ppt (head, hard)', t['an'], t['ppt'], 'the head fill and its ring on the patch: the patch edge and the head fill carry it')
    R(th, 's18 --cat ring on --ppt (Ca2+, hard)', t['cat'], t['ppt'], 'EL.Ca disc on --ppt carries it (below)')
    R(th, 's18 EL.Ca %s disc on --ppt' % EL['Ca'], EL['Ca'], t['ppt'], '>= 3 (shape)')
    R(th, 's18 tail (--ink) on --solvent', t['ink'], t['solvent'], '>= 3 (shape)')
    R(th, 's18 head fill %s on --ppt (hard)' % head, head, t['ppt'], '>= 3 (shape), or its ring')
    # ions on the solid's patch in mix (solid, spect: slides 10, 13, 15)
    R(th, 'mix: EL.Ag %s disc on --ppt (the AgCl block)' % EL['Ag'], EL['Ag'], t['ppt'], '>= 3 (shape), or its ring')
    R(th, 'mix: --cat ring on --ppt (Ag+)', t['cat'], t['ppt'], '>= 3 (shape)')
    R(th, 'mix: EL.Cl %s disc on --ppt' % EL['Cl'], EL['Cl'], t['ppt'], '>= 3 (shape), or its ring')
    R(th, 'mix: --an ring on --ppt (Cl-)', t['an'], t['ppt'], '>= 3 (shape)')
    # canvas chips and labels (every animation)
    R(th, 'chip text --ink on the chip fill %s' % chipm, t['ink'], chipm, '>= 4.5 (text)')
    R(th, 'chip value --warm (g) on the chip fill', t['warm'], chipm, '>= 4.5 (text)')
    R(th, 'chip value --accent (mol) on the chip fill', t['accent'], chipm, '>= 4.5 (text)')
    R(th, 'chip "25 °C" --temp on its --card fill (step 02)', t['temp'], t['card'], '>= 4.5 (text)')
    R(th, '   (its 01a fill, 10%% --temp on --card, %s)' % mix(t['temp'], t['card'], .9), t['temp'], mix(t['temp'], t['card'], .9), 'replaced by --card')
    R(th, 'chip edge --muted on the panel', t['muted'], panel, '>= 3 (shape)')
    R(th, 'canvas label --ink on the panel', t['ink'], panel, '>= 4.5 (text)')
    R(th, 'canvas label --muted on the panel', t['muted'], panel, '>= 4.5 (text)')
    R(th, 'balance display "? g" --warm on --card (mass)', t['warm'], t['card'], '>= 4.5 (text)')
    # ride, home, hard's heater, mass apparatus
    rider = mix(t['muted'], t['card'], .62); stairs = mix(t['metal'], t['card'], .55)
    R(th, 'ride: rider tint %s on the panel' % rider, rider, panel, 'the --ink edge carries it')
    R(th, 'ride: --ink edge on the rider tint', t['ink'], rider, '>= 3 (shape)')
    R(th, 'ride: stairs %s on the panel' % stairs, stairs, panel, 'the --ink edge carries it')
    R(th, 'ride: --metal post on the panel', t['metal'], panel, '>= 3 (shape)')
    R(th, 'ride: sign text --ink on --card', t['ink'], t['card'], '>= 4.5 (text)')
    R(th, 'home, hard: tank --card2 on the panel', t['card2'], panel, 'the --ink edge carries it')
    R(th, 'home, hard: --ink edge on --card2', t['ink'], t['card2'], '>= 3 (shape)')
    R(th, 'home, hard: heater water --solvent on --card2', t['solvent'], t['card2'], 'the --ink edge carries it')
    R(th, 'home, hard: --metal element and pipes on --solvent', t['metal'], t['solvent'], '>= 3 (shape)')
    R(th, 'home, hard: scale --ppt on --solvent, --ink edge', t['ppt'], t['solvent'], 'the --ink edge carries it')
    R(th, 'mass: --metal balance on the panel', t['metal'], panel, '>= 3 (shape)')
    R(th, 'tubes, mix, mass: glass --ink on the panel', t['ink'], panel, '>= 3 (shape)')
    R(th, 'tubes, mix: water --solvent on the panel', t['solvent'], panel, 'the glass edge carries it')
    R(th, 'plate: --card plate on the panel, --ink edge', t['ink'], panel, '>= 3 (shape)')
    R(th, 'plate: clear well --solvent on --card', t['solvent'], t['card'], 'its --ink ring carries it')
    R(th, 'plate: --ink well ring on --card', t['ink'], t['card'], '>= 3 (shape)')
    R(th, 'plate: --ppt speckles on --solvent (cloudy well)', t['ppt'], t['solvent'], '>= 3 or edge (see the --ppt rows)')
    R(th, 'plate: --pbi2 speckles on --solvent (PbI2 well)', t['pbi2'], t['solvent'], 'fill or edge >= 3')
    # DOM: Table 4.1, the legend's icons, the strike lines, highlights
    R(th, 'Table 4.1: cell outline --line on --card (a separator)', t['line'], t['card'], 'decorative; the text carries the table (kit token, all decks)')
    R(th, 'Table 4.1: highlight outline --accent on --card', t['accent'], t['card'], '>= 3 (shape)')
    hlc = mix(t['card'], t['accent'], .16)
    R(th, 'Table 4.1: highlighted cell text --ink on %s' % hlc, t['ink'], hlc, '>= 4.5 (text)')
    R(th, 'slide 15: strike line --muted through --ink text, on --card', t['muted'], t['card'], '>= 3 (shape)')
    R(th, 'slide 5 icons: water --solvent on --card', t['solvent'], t['card'], 'the --ink glass carries it')
    R(th, 'slide 5 icons: glass --ink on --card', t['ink'], t['card'], '>= 3 (shape)')
    R(th, 'slide 5 icons: solid --ppt squares on --solvent, --ink edge', t['ink'], t['ppt'], '>= 3 (shape)')
P('\n%-6s %-74s %6s  %s' % ('theme', 'pair', 'ratio', 'needs'))
for th, n, r, need in rows:
    P('%-6s %-74s %6.2f  %s' % (th, n, r, need))
P('\nelement discs (the same fill in both themes; the label colour by luminance > 0.3, 8.2\'s rule; labels 36 to 44 px bold, large text):')
for n in ('Ag', 'K', 'Na', 'Ca', 'Cl', 'N', 'O', 'C'):
    c = EL[n]; lc = labc(c)
    P('  EL.%-2s %s  luminance %.3f  label %s  label contrast %.2f%s' % (n, c, lum(c), lc, cr(c, lc), '' if n in ('Ag', 'K', 'Na', 'Ca', 'Cl') else '  (no label on this disc)'))
for th in ('light', 'dark'):
    t = tok[th]['tok']
    P('  %s: --cat ring on the discs: ' % th + ', '.join('%s %.2f' % (n, cr(t['cat'], EL[n])) for n in ('Ag', 'K', 'Na', 'Ca')) + '; --an ring on Cl %.2f; rings on --solvent: --cat %.2f, --an %.2f'
      % (cr(t['an'], EL['Cl']), cr(t['cat'], t['solvent']), cr(t['an'], t['solvent'])))
P('\n--ppt against EL.Ag (a gray solid and a gray silver ion must not be confused):')
for th in ('light', 'dark'):
    c = tok[th]['tok']['ppt']; P('  %-5s %s vs %s  dE76 %.1f  dE00 %.1f' % (th, c, EL['Ag'], de76(c, EL['Ag']), de00(c, EL['Ag'])))
P('\ndiscs on a --ppt patch (mix: the AgCl block; hard: the clumps), below 3 : 1 by luminance: their colour difference from the patch (CIEDE2000):')
for th in ('light', 'dark'):
    t = tok[th]['tok']; head = mix(t['an'], t['card'], .82)
    P('  %-5s ' % th + ', '.join('%s %.1f' % (n, de00(c, t['ppt'])) for n, c in (('EL.Ag', EL['Ag']), ('EL.Cl', EL['Cl']), ('EL.Ca', EL['Ca']), ('--cat ring', t['cat']), ('--an ring', t['an']), ('head fill', head))))
P('EL.K hue %.1f, EL.Na hue %.1f: %.1f degrees apart' % (hue(EL['K']), hue(EL['Na']), abs(hue(EL['K']) - hue(EL['Na']))))
P('\nDOM text, measured: every visible element with its own text on the last frame of every slide (and the footer), its colour times its')
P('opacity against the composited background of its ancestors.')
for th in ('light', 'dark'):
    T = tok[th]['text']; full = [x for x in T if x['o'] >= .99]; dim = [x for x in T if x['o'] < .99]
    lo = min(full, key=lambda x: x['r'])
    P('  %s: %d text elements; at full opacity the lowest is %.2f (slide %d, "%s", %s on %s, %g px); below 4.5 at full opacity: %d'
      % (th, len(T), lo['r'], lo['s'], lo['txt'], lo['fg'], lo['bg'], lo['px'], sum(1 for x in full if x['r'] < 4.5)))
    pairs = {}
    for x in full:
        k = (x['fg'], x['bg']); pairs.setdefault(k, [x['r'], 0, x['txt']]); pairs[k][1] += 1
    for (fg, bg), (r, n, s) in sorted(pairs.items(), key=lambda kv: kv[1][0])[:12]:
        P('    %s on %s  %5.2f  (%d elements, e.g. "%s")' % (fg, bg, r, n, s))
    if dim:
        P('    dimmed at opacity %s: %d elements, the not-chosen options on answer frames (the kit\'s shared .opt style; lowest %.2f, slide %d "%s")'
          % (sorted(set(x['o'] for x in dim)), len(dim), min(x['r'] for x in dim), min(dim, key=lambda x: x['r'])['s'], min(dim, key=lambda x: x['r'])['txt']))
    B = tok[th]['borders']
    P('    table cell borders: ' + ', '.join('%s on %s %.2f (%d)' % (c, b, r, sum(1 for y in B if (y['col'], y['bg']) == (c, b))) for c, b, r in sorted(set((x['col'], x['bg'], x['r']) for x in B))))
print('\n'.join(out))
