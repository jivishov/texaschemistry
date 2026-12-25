# xcheck dry runs of the other built Unit 8 decks on a scratch blueprint: its 8.5 lines must not change how 8.1 to 8.3 read.
# usage: python3 xcdry.py <blueprint>
import json, os, subprocess, sys
KIT = '/home/user/texaschemistry/tools/slides-kit'
REPO = '/home/user/texaschemistry'
bp = sys.argv[1]
r = json.load(open(os.path.join(KIT, 'registry.json'), encoding='utf-8'))
for d in [x for x in r['decks'] if x['unit'] == 8 and x.get('built')]:
    L = '%d.%d' % (d['unit'], d['lesson'])
    X = [{'lesson': L, 'deck': os.path.join(REPO, d['file']), 'blueprint': bp,
          'section': d['blueprint']['section'], 'next': d['blueprint']['next'], 'objectives': d['matrix'],
          'mentions': d['mentions'], 'walk': '/nonexistent/walk-light.json',
          'form': d['blueprint'].get('form', 'unit4'), 'teks_rows': d['blueprint'].get('teks_rows'),
          'checks': d['checks'], 'periods': d['periods']}]
    env = dict(os.environ, XCHECK=json.dumps(X, ensure_ascii=False), XCHECK_DRY='1')
    p = subprocess.run(['node', 'audits/xcheck.js'], cwd=KIT, env=env, capture_output=True, text=True)
    print(p.stdout.strip())
    if p.stderr.strip():
        print('--- stderr ---\n' + p.stderr.strip())
    print('exit', p.returncode)
