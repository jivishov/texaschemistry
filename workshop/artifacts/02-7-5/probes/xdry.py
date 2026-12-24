#!/usr/bin/env python3
"""xcheck --dry for every registered deck (forms unit5/unit6/unit2), one deck per run, outputs concatenated.
Usage: xdry.py OUTFILE [--only U.L]"""
import json, os, subprocess, sys
KIT = '/home/user/texaschemistry/tools/slides-kit'
REPO = '/home/user/texaschemistry'
out = sys.argv[1]
only = sys.argv[sys.argv.index('--only')+1] if '--only' in sys.argv else None
reg = json.load(open(os.path.join(KIT, 'registry.json')))['decks']
buf = []
for d in reg:
    L = f"{d['unit']}.{d['lesson']}"
    if only and L != only: continue
    form = d['blueprint'].get('form', 'unit4')
    x = [{'lesson': L, 'blueprint': os.path.join('../..', f"unit{d['unit']}", 'blueprint.html'),
          'section': d['blueprint']['section'], 'next': d['blueprint']['next'], 'form': form,
          'teks_rows': d['blueprint'].get('teks_rows'), 'objectives': d['matrix']}]
    r = subprocess.run(['node', 'audits/xcheck.js', '--dry'], cwd=KIT, env=dict(os.environ, XCHECK=json.dumps(x, ensure_ascii=False)), capture_output=True, text=True)
    buf.append(f"### {L} (form {form}, built {d.get('built', True)}) exit {r.returncode}\n{r.stdout}{r.stderr}")
open(out, 'w').write('\n'.join(buf))
print('\n'.join(buf))
