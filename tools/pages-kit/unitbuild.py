"""Unit sources: build a unit's reading and missions pages from a source folder, or import a published unit into one.

Layout of a unit source folder (tools/pages-kit/src/unitN/):

  unit.json                 {"unit": "8", "small": "Unit 8 · ...", "case": {...} or null, "lessons": ["81", ...]}
  <unit files>              files every lesson can use: glossary parts, the unit's shared code, the missions stylesheet
  lessons/<NN>/lesson.json  {"reading": {title, desc, css, js}, "missions": {title, desc, small, css, js}}
  lessons/<NN>/reading.html the reading body: everything inside <main id="book" class="book">
  lessons/<NN>/<files>      the lesson's own parts: item bank, simulations, reading setup, missions data, CSS additions
  casefile/casefile.json    optional: {"title", "desc", "small", "css", "js"}, built as unit<N>/casefile.html. In its recipe
                            "lessons/<NN>/<file>" names a lesson's file (to reuse its models); other names are as below.

In a recipe (css, js lists) a bare name is a kit module (modules/), "unit:<file>" is a unit file and any other "<file>"
is a lesson file. "missions" is the missions controller, filled with unit.json's case strings.
"""
import json
import sys
import pathlib
import re

import kit


def _load(path):
    return json.loads(pathlib.Path(path).read_text(encoding='utf-8'))


def _part(ref, unit_dir, lesson_dir, case):
    if ref == 'missions':
        return kit.missions_js(case)
    if ref in kit.MODULES:
        return kit.mod_text(ref)
    if ref.startswith('unit:'):
        return kit.read(unit_dir / ref[5:])
    if ref.startswith('lessons/'):
        return kit.read(unit_dir / ref)
    return kit.read(lesson_dir / ref)


def pages_of(src):
    """Yield (relative page path, LF text) for every reading and missions page of a unit source folder."""
    src = pathlib.Path(src)
    u = _load(src / 'unit.json')
    n = u['unit']
    for code in u['lessons']:
        ld = src / 'lessons' / code
        if not (ld / 'lesson.json').exists():  # a unit in progress lists lessons not written yet
            print(f'lesson {code}: no lesson.json yet, skipped', file=sys.stderr)
            continue
        lj = _load(ld / 'lesson.json')
        lesson = f'{code[0]}-{code[1:]}' if len(code) == 2 else code.replace('.', '-')
        for kind in ('reading', 'missions'):
            r = lj.get(kind)
            if not r:
                continue
            css = [_part(x, src, ld, u.get('case')) for x in r['css']]
            js = [_part(x, src, ld, u.get('case')) for x in r['js']]
            body = kit.read(ld / 'reading.html') if kind == 'reading' else ''
            small = r.get('small', u['small'])
            yield (f'unit{n}/{kind}-{lesson}.html',
                   kit.assemble(kind, r['title'], r['desc'], small, n, code, css, js, body))
    cd = src / 'casefile'
    if (cd / 'casefile.json').exists():
        r = _load(cd / 'casefile.json')
        css = [_part(x, src, cd, u.get('case')) for x in r['css']]
        js = [_part(x, src, cd, u.get('case')) for x in r['js']]
        yield (f'unit{n}/casefile.html',
               kit.assemble('casefile', r['title'], r['desc'], r['small'], n, f'case{n}', css, js))


def build(unit, out=None):
    """Write unit<unit>'s pages. Units 1 to 7 are published from their own history: write them only to another folder."""
    src = kit.KIT / 'src' / f'unit{unit}'
    out = pathlib.Path(out) if out else kit.ROOT
    if out.resolve() == kit.ROOT and int(unit) <= 7:
        raise SystemExit('Units 1 to 7 are never rebuilt in place; pass an output folder.')
    n = 0
    for rel, text in pages_of(src):
        dest = out / rel
        dest.parent.mkdir(parents=True, exist_ok=True)
        kit.write_page(dest, text)
        n += 1
    print(f'unit {unit}: {n} pages written under {out}')
    return True


# ---------- importing a published unit (Units 1 to 7) into the source layout ----------

NAMES = [  # first-line pattern -> file name ({k} is the glossary part number)
    (r'/\* Unit \d+ glossary, part (\d+)', 'glossary-{k}.js'),
    (r'/\* Unit \d+ missions stylesheet', 'missions.css'),
    (r'/\* ===== Unit \d+ shared', 'common.js'),
    (r'/\* (Lesson|Unit) \d+(\.\d+)? item bank', 'items.js'),
    (r'/\* Lesson \d+\.\d+ reading setup', 'setup.js'),
    (r'/\* Lesson \d+\.\d+ reading additions', 'reading.css'),
    (r'/\* Lesson \d+\.\d+ missions additions', 'missions-extra.css'),
    (r'/\* Lesson \d+\.\d+ missions\.', 'missions.js'),
    (r'/\* =+ ?Lesson \d+\.\d+ (simulation|models|code)', 'sims.js'),
]


def _name(text, ext, taken):
    first = text.split('\n', 1)[0]
    base = None
    for pat, name in NAMES:
        m = re.match(pat, first)
        if m:
            base = name.format(k=m.group(1) if m.groups() else '')
            break
    base = base or f'part.{ext}'
    stem, dot, e = base.rpartition('.')
    cand, i = base, 1
    while cand in taken and taken[cand] != text:
        i += 1
        cand = f'{stem}-{i}.{e}'
    taken[cand] = text
    return cand


def import_unit(unit, dest):
    """Write a published unit as a source folder, so it can be edited and rebuilt elsewhere."""
    dest = pathlib.Path(dest)
    pages = [p for p in kit.published() if p.startswith(f'unit{unit}/')]
    recs = [kit.recipe(p) for p in pages]
    # a local part used by more than one lesson belongs to the unit
    users = {}
    for r in recs:
        for kind in ('css', 'js'):
            for x in r[kind]:
                if isinstance(x, tuple):
                    users.setdefault(x[1], set()).add(r['lesson'])
    unit_files, lesson_files = {}, {}
    smalls = {r['small'] for r in recs if r['kind'] == 'reading'}
    case = next((r['case'] for r in recs if r['case']), None)
    lessons = sorted({r['lesson'] for r in recs})
    meta = {code: {} for code in lessons}
    for r in recs:
        ld = dest / 'lessons' / r['lesson']
        taken = lesson_files.setdefault(r['lesson'], {})
        out = {'title': r['title'], 'desc': r['desc']}
        if r['kind'] == 'missions' or r['small'] not in smalls or len(smalls) > 1:
            out['small'] = r['small']
        for kind in ('css', 'js'):
            refs = []
            for x in r[kind]:
                if not isinstance(x, tuple):
                    refs.append(x)
                    continue
                text = x[1]
                if len(users[x[1]]) > 1:
                    refs.append('unit:' + _name(text, kind, unit_files))
                else:
                    refs.append(_name(text, kind, taken))
            out[kind] = refs
        meta[r['lesson']][r['kind']] = out
        if r['body']:
            ld.mkdir(parents=True, exist_ok=True)
            (ld / 'reading.html').write_text(r['body'], encoding='utf-8')
    dest.mkdir(parents=True, exist_ok=True)
    for name, text in unit_files.items():
        (dest / name).write_text(text, encoding='utf-8')
    for code, files in lesson_files.items():
        ld = dest / 'lessons' / code
        ld.mkdir(parents=True, exist_ok=True)
        for name, text in files.items():
            (ld / name).write_text(text, encoding='utf-8')
        (ld / 'lesson.json').write_text(json.dumps(meta[code], indent=1, ensure_ascii=False) + '\n', encoding='utf-8')
    u = {'unit': str(unit), 'small': sorted(smalls)[0] if len(smalls) == 1 else None, 'case': case, 'lessons': lessons}
    (dest / 'unit.json').write_text(json.dumps(u, indent=1, ensure_ascii=False) + '\n', encoding='utf-8')
    return pages


def roundtrip(tmp):
    """Import Units 1 to 7 into tmp, build them from there, and compare with the published bytes."""
    tmp = pathlib.Path(tmp)
    total = same = 0
    for unit in range(1, 8):
        import_unit(unit, tmp / f'unit{unit}')
        for rel, text in pages_of(tmp / f'unit{unit}'):
            total += 1
            ok = text.replace('\n', '\r\n').encode('utf-8') == (kit.ROOT / rel).read_bytes()
            same += ok
            if not ok:
                print('DIFFERS', rel)
    print(f'{same} of {total} pages rebuilt byte-identical through the source layout')
    return same == total == len(kit.published())
