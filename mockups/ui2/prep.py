#!/usr/bin/env python3
"""Lay out a scratch copy of the pages kit with one unit's source in it.

Reads units/<N>/unit.json and takes the kit and the unit from git (nothing in the repo is changed). Two kinds of unit:

  staged      (Units 8 to 11) the unit's kit source is committed on a branch: "src" is its folder there, "archive" the path
              taken from the branch (default _staging/unit-<N>). The pages are then built with `kit.py build`.
  published   (Units 1 to 7, "published": true) the published pages at SRCREF are the only source. All 74 reading and
              missions pages of Units 1 to 7 go into the scratch site, `kit.py check` must rebuild 74 of 74 byte for byte,
              `kit.py import N` writes the unit's source, and the unit's case file is imported next to it
              (casefile/casefile.json). The pages the source rebuilds must equal the published ones byte for byte,
              case file included, or nothing is written. The published pages are then the kit-built pages.

Changes made to the kit copy, never to the kit itself:
  - page names from three-digit lesson codes (101 -> reading-10-1.html); two-digit codes give the same names as before
  - any kit module the unit adds (copied to modules/js and registered in kit.py)
  - published units: the page reader accepts a lesson code of letters as well as digits ("case7", the case file), and a
    case file's code may be given in casefile.json ("lesson"; Unit 2's case file uses "case")

  python3 prep.py --unit 10 --repo REPO --srcref origin/staging/unit-10 --kitref 2c2b37c --work WORK
  python3 prep.py --unit 7 --repo REPO --srcref HEAD --kitref 2c2b37c --work WORK
"""
import argparse, io, json, shutil, subprocess, sys, tarfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
OLD = "f'{code[0]}-{code[1:]}' if len(code) == 2 else"
NEW = "f'{code[:-1]}-{code[-1]}' if code.isdigit() else"
CODE_OLD, CODE_NEW = 'window\\.U2LESSON="(\\d+)";', 'window\\.U2LESSON="(\\w+)";'
CASE_OLD, CASE_NEW = "kit.assemble('casefile', r['title'], r['desc'], r['small'], n, f'case{n}', css, js))", "kit.assemble('casefile', r['title'], r['desc'], r['small'], n, r.get('lesson', f'case{n}'), css, js))"


def archive(repo, ref, path, dest, skip=None):
    """Extract path at ref into dest; members under skip (a path prefix) are left out."""
    tar = subprocess.run(['git', '-C', str(repo), 'archive', ref, path], check=True, stdout=subprocess.PIPE).stdout
    with tarfile.open(fileobj=io.BytesIO(tar)) as t:
        t.extractall(dest, members=[m for m in t.getmembers() if not (skip and (m.name + '/').startswith(skip))])


def short(repo, ref):
    return subprocess.run(['git', '-C', str(repo), 'rev-parse', '--short', ref], check=True, stdout=subprocess.PIPE, text=True).stdout.strip()


def patch(path, old, new, what):
    s = path.read_text(encoding='utf8')
    if new not in s:
        if old not in s:
            raise SystemExit(f'{path.name}: {what} was not found; the kit has changed')
        path.write_text(s.replace(old, new), encoding='utf8')


def import_case(kit, unitbuild, unit, src):
    """Write the published unitN/casefile.html as a source folder, src/casefile/: casefile.json (its recipe) and the parts
    no unit or lesson file holds. A part equal to a unit file is named "unit:<file>", one equal to a lesson's file
    "lessons/<NN>/<file>", so the source says which models the case file shares."""
    r = kit.recipe(f'unit{unit}/casefile.html')
    known = {}
    for f in sorted(src.iterdir()):
        if f.is_file() and f.suffix in ('.js', '.css'):
            known.setdefault(f.read_text(encoding='utf-8'), 'unit:' + f.name)
    for f in sorted(src.glob('lessons/*/*')):
        if f.suffix in ('.js', '.css'):
            known.setdefault(f.read_text(encoding='utf-8'), f.relative_to(src).as_posix())
    cd = src / 'casefile'
    cd.mkdir(parents=True, exist_ok=True)
    taken, out = {}, {'title': r['title'], 'desc': r['desc'], 'small': r['small']}
    if r['lesson'] != f'case{unit}':
        out['lesson'] = r['lesson']
    for kind in ('css', 'js'):
        refs = []
        for x in r[kind]:
            if not isinstance(x, tuple):
                refs.append(x)
            elif x[1] in known:
                refs.append(known[x[1]])
            else:
                refs.append(unitbuild._name(x[1], kind, taken))
        out[kind] = refs
    for name, text in taken.items():
        (cd / name).write_text(text, encoding='utf-8')
    (cd / 'casefile.json').write_text(json.dumps(out, indent=1, ensure_ascii=False) + '\n', encoding='utf-8')
    return out


def published(A, cfg, site, kit):
    """A unit of 1 to 7: its source is imported from the published pages, and must rebuild them byte for byte."""
    tar = subprocess.run(['git', '-C', str(A.repo), 'archive', A.srcref] + [f'unit{n}' for n in range(1, 8)], check=True, stdout=subprocess.PIPE).stdout
    with tarfile.open(fileobj=io.BytesIO(tar)) as t:
        t.extractall(site, members=[m for m in t.getmembers() if not m.name.split('/')[-1].startswith('slides-') and '/old-slides/' not in m.name])
    patch(kit / 'unitbuild.py', OLD, NEW, 'the page naming line')
    patch(kit / 'kit.py', CODE_OLD, CODE_NEW, 'the lesson code pattern of the page reader')
    patch(kit / 'unitbuild.py', CASE_OLD, CASE_NEW, 'the case file line')
    sys.path.insert(0, str(kit))
    import kit as K, unitbuild as UB
    pages = K.published()
    same = sum(K.rebuild(K.recipe(p)).replace('\n', '\r\n').encode('utf-8') == (site / p).read_bytes() for p in pages)
    print(f'kit check: {same} of {len(pages)} published pages rebuilt byte-identical from the kit at {A.kitref}')
    if same != len(pages) or len(pages) != 74:
        raise SystemExit('the kit does not rebuild the published pages; nothing was imported')
    src = kit / 'src' / f'unit{A.unit}'
    UB.import_unit(A.unit, src)
    case = (site / f'unit{A.unit}' / 'casefile.html').exists()
    if case:
        import_case(K, UB, A.unit, src)
    want = sorted([p for p in pages if p.startswith(f'unit{A.unit}/')] + ([f'unit{A.unit}/casefile.html'] if case else []))
    got, bad = [], []
    for rel, text in UB.pages_of(src):
        got.append(rel)
        if text.replace('\n', '\r\n').encode('utf-8') != (site / rel).read_bytes():
            bad.append(rel)
    if bad or sorted(got) != want:
        raise SystemExit(f'unit {A.unit}: the imported source does not rebuild the published pages: differs {bad}, pages {sorted(got)} against {want}')
    print(f'unit {A.unit}: source imported from the published pages at {A.srcref} {short(A.repo, A.srcref)}; '
          f'{len(got)} of {len(want)} pages rebuilt byte-identical from it ({"case file included" if case else "no case file"})')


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
    # the kit's own copy of a unit's source (the pinned kit holds an older Unit 8) gives way to the source at SRCREF
    archive(A.repo, A.kitref, 'tools/pages-kit', site, None if cfg.get('published') else f'tools/pages-kit/src/unit{A.unit}/')
    kit = site / 'tools' / 'pages-kit'
    if cfg.get('published'):
        published(A, cfg, site, kit)
        return
    archive(A.repo, A.srcref, cfg.get('archive', f'_staging/unit-{A.unit}'), stage)
    src = stage / cfg['src']
    if not (src / 'unit.json').exists():
        raise SystemExit(f'{cfg["src"]} has no unit.json in {A.srcref}')
    shutil.copytree(src, kit / 'src' / f'unit{A.unit}')
    for c in cfg.get('copy') or []:     # files the unit's preview takes from its source ref as they are (Unit 8's blueprint)
        archive(A.repo, A.srcref, c, site)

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
