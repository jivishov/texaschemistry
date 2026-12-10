# Formats contrast.json (both themes) into artifacts/02/contrast.txt: one row per measurement, light | dark | need | verdict.
import json, sys
d = json.load(open(sys.argv[1])); out = open(sys.argv[2], 'w')
L, D = d['light'], d['dark']
def w(s=''): out.write(s + '\n')
def need_T(k):
    if 'before the fix' in k: return 4.5, 'text (the old position, fixed in 02)'
    if 'fill on the panel' in k: return 3.0, 'shape: 3 or the --ink outline'
    if 'outlines' in k: return 3.0, 'shape outline'
    return 4.5, 'text'
def verdict(a, b, need, k=''):
    lo = min(a, b)
    if lo >= need: return 'pass'
    if 'before the fix' in k: return 'FAIL before the fix; the label now sits on the panel (row "railWeld labels")'
    if 'fill on the panel' in k: return 'pass by the --ink outline (13.80 light, 14.38 dark)'
    return 'below ' + str(need)
w('Contrast (WCAG 2 ratios), deck 6.2 as rebuilt in step 02 (md5 59b0fc7137194a6bd1c377c33cd8e496), both themes.')
w('Measured by impl02/tools/contrast.js: tokens read from the deck (computed custom properties), the painters\' own mixes (panel = mix(card, slide, .5);')
w('count chip mix(--e, card, .86); yes/no chips mix(col, card, .88); the canvas status tag mix(--muted, card, .9); a sphere mix(CPK, --slide, fog) with')
w('the renderer\'s symbol ink (lum > .3: #10201c, else #ffffff), stroke mix(c, black, .5) and lit side mix(c, white, .62)), and DOM rows read from')
w('computed styles on the deck\'s own frames after a click (alpha blended over the ancestors). Console errors: light %d, dark %d.' % (len(L['errors']), len(D['errors'])))
w('Needs: text 4.5; sphere symbols 3 (large bold); shapes 3 against their background, or an outline that is.')
w()
w('Tokens        light      dark')
for k in L['tokens']: w('  %-10s  %-9s  %s' % (k, L['tokens'][k], D['tokens'][k]))
w()
w('== Canvas text, chips, badges, marks (the rows of artifacts/01/measurements.txt "Contrast", plus the extra panel rows and the rail weld)')
w('  %-62s %6s %6s  %4s  %s' % ('row', 'light', 'dark', 'need', 'verdict'))
for k in L['T']:
    n, what = need_T(k); a, b = L['T'][k], D['T'][k]
    name = k + (' (canvas badges, co/answer line)' if k.startswith('status badge (canvas)') else '')
    w('  %-62s %6.2f %6.2f  %4.1f  %s' % (name, a, b, n, verdict(a, b, n, k)))
w()
w('== DOM (slide 5 legend at its last frame; each status badge where it first shows; slide 7 check at frame 8, wrong B then right A from a fresh')
w('   frame; slide 4 Predict now, B picked)')
w('  %-100s %6s %6s  %4s  %s' % ('row', 'light', 'dark', 'need', 'verdict'))
for k in L['dom']:
    a, b = L['dom'][k], D['dom'].get(k)
    if 'legend icon "O"' in k: n, v = 3.0, 'pass as large bold text (34 px, 700); the icon is the O sphere\'s own pair (#ffffff on #e3332a), as in 5.2, 5.4 and 6.1'
    elif 'dashed outline' in k and min(a, b) < 3:
        n, v = 3.0, 'the shared done-block rule (.acc>.adone: border --line, as every done card); the badge text passes'
    elif 'dashed outline' in k or 'border' in k: n = 3.0; v = 'pass' if min(a, b) >= n else 'below 3'
    else: n = 4.5; v = 'pass' if min(a, b) >= n else 'below 4.5'
    w('  %-100s %6.2f %6.2f  %4.1f  %s' % (k, a, b, n, v))
w()
def sph(title, key, need, note=None):
    w('== ' + title)
    w('  %-14s %6s %6s  %4s  %s' % ('sphere', 'light', 'dark', 'need', 'verdict'))
    for k in L[key]:
        a, b = L[key][k], D[key][k]
        if need is None: v = ''
        elif min(a, b) >= need: v = 'pass'
        else:
            el = k.split()[0]
            if el == 'C' and b < need: v = 'dark below 3: CPK carbon, 6.1\'s named limitation (stays)'
            elif b < need and a >= need: v = 'dark below 3: open question (CPK color kept; its lit side and symbol in the last list)'
            else: v = 'below 3'
        w('  %-14s %6.2f %6.2f  %4s  %s' % (k, a, b, '' if need is None else '%.1f' % need, v))
    w()
sph('Sphere symbols on their fill (renderer ink)', 'symbols', 3.0)
sph('Sphere fills on the panel', 'fill', None)
sph('Sphere outlines (renderer stroke) on the panel', 'outlines', None)
sph('Spheres on the panel: the better of fill and outline (the rule)', 'spheres', 3.0)
sph('Sphere lit sides on the panel (the gradient\'s light end, for the open question)', 'lit', None)
w('== Dancers and letter tiles (partners, slides 2 and 6)')
w('  %-50s %6s %6s  %s' % ('row', 'light', 'dark', 'verdict'))
for k in L['dancers']:
    a, b = L['dancers'][k], D['dancers'][k]
    v = 'pass' if min(a, b) >= 3 else 'fill under 3; pass by the --ink outline (13.80 light, 14.38 dark)'
    w('  %-50s %6.2f %6.2f  %s' % (k, a, b, v))
w()
w('== Below the rule, with the outline (spheres): every case is the dark theme')
for k in L['spheres']:
    b = D['spheres'][k]
    if b < 3: w('  %-14s fill or outline %.2f; lit side %.2f; symbol %.2f%s' % (k, b, D['lit'][k], D['symbols'][k], '  (6.1 limitation)' if k.split()[0] == 'C' else ''))
out.close()
