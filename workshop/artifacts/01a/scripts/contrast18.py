# Slide 18's soap sketch in water (brief 01a): WCAG 2 ratios of the pairs it draws, both themes. Tokens from the built deck.
def lum(h):
    v = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    v = [c / 12.92 if c <= .04045 else ((c + .055) / 1.055) ** 2.4 for c in v]
    return .2126 * v[0] + .7152 * v[1] + .0722 * v[2]
def cr(a, b):
    x, y = lum(a), lum(b); return (max(x, y) + .05) / (min(x, y) + .05)
def mix(a, b, t):  # D.mix(a, b, t): t of b
    A = [int(a[i:i + 2], 16) for i in (1, 3, 5)]; B = [int(b[i:i + 2], 16) for i in (1, 3, 5)]
    return '#' + ''.join('%02x' % round(x + (y - x) * t) for x, y in zip(A, B))
T = {'light': dict(ink='#1b302e', solvent='#d6eaf6', ppt='#7a7a7a', an='#2b55b8', cat='#c0391b', card='#ffffff', muted='#4b5c57'),
     'dark': dict(ink='#e8f0ec', solvent='#1d3f52', ppt='#808080', an='#8fb3ff', cat='#ff8a6c', card='#1a2623', muted='#a9bab3')}
NA, CA, LD, LW = '#9b5ce0', '#c9a227', '#10201c', '#ffffff'
lab = lambda c: LD if lum(c) > .3 else LW
for th, t in T.items():
    head = mix(t['an'], t['card'], .82)
    chip = mix(t['muted'], t['card'], .9)
    rows = [('--ppt patch on --solvent', cr(t['ppt'], t['solvent'])), ('--ink edge of the patch on --solvent', cr(t['ink'], t['solvent'])),
            ('--ink edge on --ppt', cr(t['ink'], t['ppt'])), ('"−" (--ink) on --ppt (hard)', cr(t['ink'], t['ppt'])), ('"−" (--ink) on --solvent (soft, hard/still)', cr(t['ink'], t['solvent'])),
            ('--ink water edge on the panel', cr(t['ink'], mix(t['card'], '#fcfdfc' if th == 'light' else '#111a18', .5))),
            ('Na+ label %s on EL.Na' % lab(NA), cr(lab(NA), NA)), ('Ca2+ label %s on EL.Ca' % lab(CA), cr(lab(CA), CA)),
            ('--cat ring on --solvent (Na+, Ca2+)', cr(t['cat'], t['solvent'])), ('--an ring on --solvent (head)', cr(t['an'], t['solvent'])),
            ('--an ring on --ppt (head, hard)', cr(t['an'], t['ppt'])), ('--cat ring on --ppt (Ca2+, hard)', cr(t['cat'], t['ppt'])),
            ('tail (--ink) on --solvent', cr(t['ink'], t['solvent'])), ('chip text (--ink) on its fill %s' % chip, cr(t['ink'], chip))]
    for n, v in rows: print('%-5s %-48s %5.2f' % (th, n, v))
