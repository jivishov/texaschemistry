#!/usr/bin/env python3
"""Render, develop and place the studio pictures listed in shots.json.

    python make.py [id ...]            # all, or the ones named; run with the Python that has bpy
    python make.py --size 760 380 --spp 48 --out /tmp/x u52-opener     # a quick look, not placed
    python make.py --relabel [id ...]  # labels changed in shots.json: write them into the placed .json, no render (any Python)

Each picture goes to mockups/ui2/units/<unit>/img/<id>.webp with <id>.json beside it: its size, the scene script, and the
labels with the points they sit at (fractions of the frame, written by the scene script). The page builder reads both."""
import json, subprocess, sys, shutil
from pathlib import Path
HERE = Path(__file__).resolve().parent
A = sys.argv[1:]
def opt(name, n, default):
    if name in A:
        i = A.index(name); v = A[i + 1:i + 1 + n]; del A[i:i + 1 + n]; return v
    return default
relabel = '--relabel' in A
if relabel: A.remove('--relabel')
sized = '--size' in A; W0, H0 = map(int, opt('--size', 2, (1520, 760))); W, H = W0, H0; spp = opt('--spp', 1, [None])[0]; out = opt('--out', 1, [None])[0]
shots = {k: v for k, v in json.loads((HERE / 'shots.json').read_text(encoding='utf8')).items() if not k.startswith('_')}
work = Path(out) if out else HERE / '_work'; work.mkdir(parents=True, exist_ok=True)
for sid in (A or shots):
    s = shots[sid]; exr = work / f'{sid}.exr'
    if relabel:  # the labels changed in shots.json and the picture did not: write them into the placed .json
        pj = HERE.parent / 'ui2' / 'units' / str(s['unit']) / 'img' / f'{sid}.json'
        if pj.exists():
            meta = json.loads(pj.read_text(encoding='utf8')); meta['labels'] = s.get('labels', [])
            for l in meta['labels']: assert l['at'] in meta['anchors'], f'{sid}: no anchor {l["at"]}'
            pj.write_text(json.dumps(meta, ensure_ascii=False, indent=1) + '\n', encoding='utf8'); print(sid, 'labels written')
        continue
    W, H = (W0, H0) if sized else s.get('size', (W0, H0))   # a picture may name its own size in shots.json; --size overrides it
    subprocess.run([sys.executable, str(HERE / s['scene']), str(exr), str(W), str(H), str(spp or s['spp'])], check=True, stdout=subprocess.DEVNULL)
    e, q, c = s['tone']; webp = work / f'{sid}.webp'
    subprocess.run([sys.executable, str(HERE / 'tone.py'), str(exr), str(webp), str(e), str(q), str(c)], check=True, stdout=subprocess.DEVNULL)
    subprocess.run([sys.executable, str(HERE / 'tone.py'), str(exr), str(work / f'{sid}.png'), str(e), str(q), str(c)], check=True, stdout=subprocess.DEVNULL)
    anchors = json.loads((work / f'{sid}.anchors.json').read_text())
    meta = {'id': sid, 'size': [W, H], 'script': 'mockups/render/' + s['scene'], 'method': 'path-traced', 'source': 'generated', 'anchors': anchors, 'labels': s.get('labels', [])}
    for l in meta['labels']: assert l['at'] in anchors, f'{sid}: no anchor {l["at"]}'
    if not out:
        dst = HERE.parent / 'ui2' / 'units' / str(s['unit']) / 'img'; dst.mkdir(parents=True, exist_ok=True)
        shutil.copy(webp, dst / f'{sid}.webp'); (dst / f'{sid}.json').write_text(json.dumps(meta, ensure_ascii=False, indent=1) + '\n', encoding='utf8')
    print(sid, f'{webp.stat().st_size // 1024} KB', 'placed' if not out else 'in ' + str(work))
