# xcheck for 8.5 on the scratch blueprint (bp85.py): the dry run, then the run with the repo deck.
# 01a variant: the scratch blueprint bp3/ (bp85b.py: 8.5.4 slides 17 to 19, C.11(D) 6 to 12, 15 to 19, C.9(C) 17 to 19); MENTIONS85=<json> overrides the registry's mentions
# usage: python3 xc85.py dry|run <out folder holding walk-light.json> [blueprint]
import json, os, subprocess, sys
KIT = '/home/user/texaschemistry/tools/slides-kit'
REPO = '/home/user/texaschemistry'
mode, out = sys.argv[1], sys.argv[2]
bp = sys.argv[3] if len(sys.argv) > 3 else '/tmp/claude-0/s/848849661017/scratchpad/impl85/bp3/unit8/blueprint.html'
r = json.load(open(os.path.join(KIT, 'registry.json'), encoding='utf-8'))
d = [x for x in r['decks'] if x['unit'] == 8 and x['lesson'] == 5][0]
M = json.load(open(os.environ['MENTIONS85'], encoding='utf-8')) if os.environ.get('MENTIONS85') else d['mentions']  # step 01a: the deck's mentions (s18:15 added), a scratch file; the registry is unchanged
X = [{'lesson': '8.5', 'deck': os.path.join(REPO, d['file']), 'blueprint': bp,
      'section': d['blueprint']['section'], 'next': d['blueprint']['next'], 'objectives': d['matrix'],
      'mentions': M, 'walk': os.path.join(out, 'walk-light.json'),
      'form': d['blueprint'].get('form', 'unit4'), 'teks_rows': d['blueprint'].get('teks_rows'),
      'checks': d['checks'], 'periods': d['periods']}]
env = dict(os.environ, XCHECK=json.dumps(X, ensure_ascii=False), OUT=out)
if mode == 'dry':
    env['XCHECK_DRY'] = '1'
p = subprocess.run(['node', 'audits/xcheck.js'], cwd=KIT, env=env, capture_output=True, text=True)
print(p.stdout)
if p.stderr.strip():
    print('--- stderr ---')
    print(p.stderr)
print('exit', p.returncode)
