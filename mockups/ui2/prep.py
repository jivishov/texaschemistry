#!/usr/bin/env python3
"""Lay out a scratch copy of the pages kit with one staged unit in it, ready for `kit.py build`.

Reads units/<N>/unit.json, takes the kit and the staged unit from git (nothing in the repo is changed), and makes the
changes to the kit copy that the staged units' own READMEs call for:
  - page names from three-digit lesson codes (101 -> reading-10-1.html); two-digit codes give the same names as before
  - any kit module the unit adds (copied to modules/js and registered in kit.py)

  python3 prep.py --unit 10 --repo REPO --srcref origin/staging/unit-10 --kitref origin/claude/cool-dijkstra-7gok8j --work WORK
"""
import argparse, io, json, shutil, subprocess, tarfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
OLD = "f'{code[0]}-{code[1:]}' if len(code) == 2 else"
NEW = "f'{code[:-1]}-{code[-1]}' if code.isdigit() else"


def archive(repo, ref, path, dest):
    tar = subprocess.run(['git', '-C', str(repo), 'archive', ref, path], check=True, stdout=subprocess.PIPE).stdout
    with tarfile.open(fileobj=io.BytesIO(tar)) as t:
        t.extractall(dest)


def short(repo, ref):
    return subprocess.run(['git', '-C', str(repo), 'rev-parse', '--short', ref], check=True, stdout=subprocess.PIPE, text=True).stdout.strip()


def main():
    ap = argparse.ArgumentParser()
    for a in ('unit', 'repo', 'srcref', 'kitref', 'work'):
        ap.add_argument('--' + a, required=True)
    A = ap.parse_args()
    cfg = json.loads((HERE / 'units' / A.unit / 'unit.json').read_text(encoding='utf8'))
    work = Path(A.work)
    site, stage = work / 'site', work / 'stage'
    site.mkdir(parents=True, exist_ok=True)
    stage.mkdir(parents=True, exist_ok=True)
    archive(A.repo, A.kitref, 'tools/pages-kit', site)
    archive(A.repo, A.srcref, f'_staging/unit-{A.unit}', stage)
    kit = site / 'tools' / 'pages-kit'
    src = stage / cfg['src']
    if not (src / 'unit.json').exists():
        raise SystemExit(f'{cfg["src"]} has no unit.json in {A.srcref}')
    shutil.copytree(src, kit / 'src' / f'unit{A.unit}')

    ub = kit / 'unitbuild.py'
    s = ub.read_text(encoding='utf8')
    if NEW not in s:
        if OLD not in s:
            raise SystemExit('unitbuild.py: the page naming line was not found; the kit has changed')
        ub.write_text(s.replace(OLD, NEW), encoding='utf8')

    for m in cfg.get('modules', []):
        text = (stage / m['file']).read_text(encoding='utf8')
        if not text.startswith(m['prefix']):
            raise SystemExit(f'{m["file"]} does not start with {m["prefix"]!r}')
        (kit / 'modules' / 'js' / (m['name'] + '.js')).write_text(text, encoding='utf8')
        kp = kit / 'kit.py'
        k = kp.read_text(encoding='utf8')
        if f"'{m['name']}':" not in k:
            anchor = "    'soln':"
            i = k.index(anchor)
            j = k.index('\n', i) + 1
            line = f"    '{m['name']}': ('js', 'js/{m['name']}.js', None, {m['prefix']!r}),\n"
            kp.write_text(k[:j] + line + k[j:], encoding='utf8')
    print(f'source {A.srcref} {short(A.repo, A.srcref)}, kit {A.kitref} {short(A.repo, A.kitref)}, slip module U2.{cfg["slip"]}')


if __name__ == '__main__':
    main()
