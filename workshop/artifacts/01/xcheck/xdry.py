#!/usr/bin/env python3
"""Dry runs of xcheck for the baselines and proofs (run from anywhere; runs node in tools/slides-kit).
  xdry.py all   -> every registered entry whose form has a dry run (unit5, unit6, unit2), XCHECK built as suite.py builds it
                   (blueprint path relative to the kit, as the README examples)
  xdry.py 21    -> the README's 2.1 example, exactly
  xdry.py 25    -> the 2.2, 2.3, 2.4, 2.5 entries (plan section 10 item 3; 2.2 as brief B9)
  xdry.py 22    -> the 2.2 entry alone
  xdry.py 2345  -> the 2.3, 2.4, 2.5 entries
"""
import json, os, subprocess, sys
KIT = '/home/user/texaschemistry/tools/slides-kit'
def reg():
    return json.load(open(os.path.join(KIT, 'registry.json'), encoding='utf-8'))['decks']
def run(lst):
    env = dict(os.environ, XCHECK=json.dumps(lst, ensure_ascii=False))
    env.pop('OUT', None)
    r = subprocess.run(['node', 'audits/xcheck.js', '--dry'], cwd=KIT, env=env, capture_output=True, text=True)
    sys.stdout.write(r.stdout + (('--- stderr ---\n' + r.stderr) if r.stderr.strip() else '') + f'exit {r.returncode}\n')
def u2(lesson, teks, periods):
    obs = [o for v in teks.values() for o in v]
    return {"lesson": lesson, "blueprint": "../../unit2/blueprint.html", "section": "l25", "next": "case", "form": "unit2",
            "teks_rows": teks, "objectives": list(dict.fromkeys(obs)), "periods": periods}
E22 = u2("2.2", {"C.6(B)": ["2.2.1", "2.2.2", "2.2.3", "2.2.4", "2.2.5"]}, [[1, 13], [14, 22]])
E23 = u2("2.3", {"C.6(D)": ["2.3.1", "2.3.2", "2.3.3"]}, [[1, 21]])
E24 = u2("2.4", {"C.6(C)": ["2.4.1", "2.4.2", "2.4.3", "2.4.4", "2.4.5", "2.4.6"]}, [[1, 13], [14, 25]])
E25 = u2("2.5", {"C.6(E)": ["2.5.1", "2.5.2", "2.5.3", "2.5.4"], "C.5(B)": ["2.5.5", "2.5.6"]}, [[1, 12], [13, 23]])
w = sys.argv[1]
if w == 'all':
    lst = []
    for d in reg():
        f = d['blueprint'].get('form', 'unit4')
        if f not in ('unit5', 'unit6', 'unit2'):
            continue
        if d.get('built', True) is False or (d['unit'], d['lesson']) == (2, 2):
            continue  # the baseline set: the entries registered before step 01 (2.2 is proved by mode 22)
        lst.append({'lesson': f"{d['unit']}.{d['lesson']}", 'blueprint': f"../../unit{d['unit']}/blueprint.html",
                    'section': d['blueprint']['section'], 'next': d['blueprint']['next'], 'objectives': d['matrix'],
                    'form': f, 'teks_rows': d['blueprint'].get('teks_rows'), 'checks': d['checks'], 'periods': d['periods']})
    run(lst)
elif w == '21':
    run([{"lesson": "2.1", "blueprint": "../../unit2/blueprint.html", "section": "l21", "next": "l25", "form": "unit2",
          "teks_rows": {"C.6(A)": ["2.1.1", "2.1.2", "2.1.3", "2.1.4", "2.1.5", "2.1.6"]},
          "objectives": ["2.1.1", "2.1.2", "2.1.3", "2.1.4", "2.1.5", "2.1.6"]}])
elif w == '25':
    run([E22, E23, E24, E25])
elif w == '22':
    run([E22])
elif w == '2345':
    run([E23, E24, E25])
