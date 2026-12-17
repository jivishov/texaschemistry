#!/usr/bin/env python3
"""Pages kit: builds the reading and missions pages of a unit from shared modules and the unit's own sources.

The original generator (kit/build.py) was never committed. This kit was rebuilt from the 74 published reading and
missions pages of Units 1 to 7, and `check` proves that it reproduces every one of them byte for byte.

  python3 tools/pages-kit/kit.py check              rebuild every Unit 1-7 reading and missions page in memory, compare bytes
  python3 tools/pages-kit/kit.py extract PAGE DIR   write one published page's own parts (head, body, local CSS and JS) to DIR
  python3 tools/pages-kit/kit.py build UNIT [OUT]   build unitUNIT/reading-*.html and missions-*.html from tools/pages-kit/src/unitUNIT
  python3 tools/pages-kit/kit.py import UNIT DIR    write a published unit (1-7) as a source folder in DIR
  python3 tools/pages-kit/kit.py roundtrip DIR      import Units 1-7 into DIR, build them from there, compare bytes
  python3 tools/pages-kit/kit.py harvest            re-copy the shared modules from the published pages (only after a kit change)

A page is: head template; CSS parts, each followed by a blank line, then the brand rule; chrome template (with the reading
body); the lesson code line; JS parts, each followed by a blank line; tail. Every part file ends with one newline. Pages are
written with CRLF line endings, as published.
"""
import hashlib
import json
import pathlib
import re
import sys

KIT = pathlib.Path(__file__).resolve().parent
ROOT = KIT.parent.parent
MOD = KIT / 'modules'
TPL = KIT / 'templates'
BRAND = 'a.brand{color:inherit;text-decoration:none}\n'
TAIL = '</script>\n</body>\n</html>\n'
BOOK_OPEN = '<main id="book" class="book">\n'
BOOK_CLOSE = '</main>\n'

# Kit modules: name -> (kind, file, canonical page, first line prefix). The reader is a banner and the controller body.
MODULES = {
    'tokens':       ('css', 'css/tokens.css',       'unit7/reading-7-1.html',  '/* ===== shared tokens and components'),
    'kit-reading':  ('css', 'css/kit-reading.css',  'unit7/reading-7-1.html',  '/* ===== Unit 2 component kit'),
    'kit-missions': ('css', 'css/kit-missions.css', 'unit7/missions-7-1.html', '/* ===== Unit 2 component kit'),
    'book':         ('css', 'css/book.css',         'unit7/reading-7-1.html',  '/* ===== Reading chapter: compact book'),
    'simkit':       ('js',  'js/simkit.js',         'unit7/reading-7-1.html',  '/* ===== Unit 2 simulation kit'),
    'keepcase':     ('js',  'js/keepcase.js',       'unit7/reading-7-1.html',  '/* ===== Keep symbols in their case'),
    'elements':     ('js',  'js/elements.js',       'unit7/reading-7-1.html',  '/* ===== Unit 3 shared element data'),
    'three':        ('js',  'js/three-r184.js',     'unit7/reading-7-1.html',  '/* Three.js r184'),
    'view3d':       ('js',  'js/view3d.js',         'unit7/reading-7-1.html',  '/* ===== Kit 3D viewer'),
    'anim3d':       ('js',  'js/anim3d.js',         'unit6/reading-6-1.html',  '/* ===== Reactions as moving atoms'),
    'chem':         ('js',  'js/chem.js',           'unit7/reading-7-1.html',  '/* ===== Chemistry arithmetic shared'),
    'markup':       ('js',  'js/markup.js',         'unit7/reading-7-1.html',  '/* ===== Sub- and superscripts'),
    'sci':          ('js',  'js/sci.js',            'unit7/reading-7-1.html',  '/* ===== The scientific-notation answer box'),
    'rxn':          ('js',  'js/rxn.js',            'unit6/reading-6-1.html',  '/* ===== Arithmetic for chemical equations'),
    'gas':          ('js',  'js/gas.js',            'unit7/reading-7-1.html',  '/* ===== Gas arithmetic'),
    'gasbox':       ('js',  'js/gasbox.js',         'unit7/reading-7-1.html',  '/* ===== A particle model of a gas'),
    'meas':         ('js',  'js/meas.js',           'unit1/reading-1-1.html',  '/* ===== Kit measurement arithmetic'),
    'reader':       ('js',  'js/reader.js',         'unit7/reading-7-1.html',  '/* ===== Reading chapter controller'),
    # source-only modules: no published page holds them yet, so harvest leaves them alone
    'soln':         ('js',  'js/soln.js',           None,                      '/* ===== Solution arithmetic'),
}
# The missions controller is one template per site; only these four strings change by unit.
MISSIONS_TPL = 'js/missions.tpl.js'
CASE_KEYS = ('unit', 'case_title', 'case_q', 'case_blurb')

CSS_CUT = re.compile(r'(?m)^(?=/\* (=====|Unit \d+ missions stylesheet|Lesson \d+\.\d+ (reading|missions)))')
JS_CUT = re.compile(r'(?m)^(?=window\.U2LESSON=|/\* Unit \d+ glossary|/\* Lesson \d+\.\d+ glossary|/\* (Lesson|Unit) \d+(\.\d+)? item bank'
                    r'|/\* =====|/\* Three\.js|/\* Lesson \d+\.\d+ (simulations|reading setup|missions|ranking|Mystery|Name|Find|Jar)'
                    r'|\(function\(\)\{\nconst \$=\(s,r=document\))')


def read(p):
    return pathlib.Path(p).read_text(encoding='utf-8')


def mod_text(name):
    return read(MOD / MODULES[name][1])


def lf(path):
    """Read a published page and return it with LF endings; refuse mixed endings."""
    s = pathlib.Path(path).read_bytes().decode('utf-8')
    if '\n' in s.replace('\r\n', '') or '\r' in s.replace('\r\n', ''):
        raise SystemExit(f'{path}: mixed line endings')
    return s.replace('\r\n', '\n')


def tpl(name, **kw):
    s = read(TPL / name)
    for k, v in kw.items():
        s = s.replace('{{' + k + '}}', v)
    if '{{' in s:
        raise SystemExit(f'{name}: unfilled placeholder {s[s.index("{{"):s.index("{{") + 20]}')
    return s


def missions_js(case):
    s = read(MOD / MISSIONS_TPL)
    for k in CASE_KEYS:
        s = s.replace('%%' + k.upper() + '%%', str(case[k]))
    return s


def assemble(kind, title, desc, small, unit, lesson, css, js, body=''):
    """kind: reading | missions | casefile; lesson: '71' for 7.1; css, js: lists of part texts. Returns the page with LF endings.
    A case file is a missions page whose top bar names its sections (templates/casefile-chrome.html, as Unit 7's case file)."""
    for p in css + js:
        if not p.endswith('\n') or p.endswith('\n\n'):
            raise SystemExit(f'a part must end with exactly one newline: {p[:60]!r}')
    head = tpl('head.html', TITLE=title, DESC=desc)
    if kind == 'reading':
        chrome = tpl('reading-chrome.html', SMALL=small, UNIT=str(unit), BODY=body)
    elif kind == 'casefile':
        chrome = tpl('casefile-chrome.html', SMALL=small, UNIT=str(unit))
    else:
        chrome = tpl('missions-chrome.html', SMALL=small, UNIT=str(unit))
    return (head + ''.join(p + '\n' for p in css) + BRAND + chrome + f'window.U2LESSON="{lesson}";\n'
            + ''.join(p + '\n' for p in js) + TAIL)


def write_page(path, text):
    pathlib.Path(path).write_bytes(text.replace('\n', '\r\n').encode('utf-8'))


# ---------- reading a published page back into a recipe ----------

def _walk(text, cut, names, case=None):
    """Split text into parts, each followed by one blank line. Kit modules are recognized by their exact text; the rest is
    local. A local part runs from one cut point to a later one where it ends in a blank line."""
    marks = sorted({m.start() for m in cut.finditer(text)} | {len(text)})
    mods = sorted(((n, mod_text(n) + '\n') for n in names), key=lambda x: -len(x[1]))
    if case:
        mods.append(('missions', case[1] + '\n'))
    out, pos = [], 0
    while pos < len(text):
        hit = next(((n, t) for n, t in mods if text.startswith(t, pos)), None)
        if hit:
            out.append(hit[0])
            pos += len(hit[1])
            continue
        nxt = next(m for m in marks if m > pos)
        while not text[pos:nxt].endswith('\n\n'):
            nxt = next(m for m in marks if m > nxt)
        out.append(('local', text[pos:nxt - 1]))
        pos = nxt
    return out


def _case_of(js):
    """The unit's case-file strings, read from its missions controller."""
    m = re.search(r"Unit (\d+) capstone';\$\('#mtitle'\)\.textContent='Case file: (.*?)';\$\('#mintro'\)", js)
    q = re.search(r'<p class="label">Unit \d+ case file</p><h2>(.*?)</h2><p>(.*?)\$\{M\.caseNote', js)
    if not (m and q):
        return None
    case = dict(unit=m.group(1), case_title=m.group(2), case_q=q.group(1), case_blurb=q.group(2))
    return case, missions_js(case)


def recipe(path):
    s = lf(ROOT / path)
    kind = 'reading' if '/reading-' in path else 'missions'
    a = s.index('<style>\n') + 8
    b = s.index('</style>\n', a)
    c = s.index('<script>\n', b) + 9
    d = s.rindex(TAIL)
    head, css, mid, js = s[:a], s[a:b], s[b:c], s[c:d]
    title = re.search(r'<title>(.*?)</title>', head).group(1)
    desc = re.search(r'<meta name="description" content="(.*?)">', head).group(1)
    small = re.search(r'<small>(.*?)</small>', mid).group(1)
    unit = re.search(r'title="Unit (\d+) home"', mid).group(1)
    body = ''
    if kind == 'reading':
        i = mid.index(BOOK_OPEN) + len(BOOK_OPEN)
        body = mid[i:mid.rindex(BOOK_CLOSE)]
    if not css.endswith(BRAND):
        raise SystemExit(f'{path}: CSS does not end with the brand line')
    css = css[:-len(BRAND)]
    lesson = re.match(r'window\.U2LESSON="(\d+)";\n', js)
    js = js[lesson.end():]
    names = [n for n, v in MODULES.items() if v[0] == 'css']
    jsn = [n for n, v in MODULES.items() if v[0] == 'js']
    case = _case_of(js) if kind == 'missions' else None
    return dict(page=path, kind=kind, title=title, desc=desc, small=small, unit=unit, lesson=lesson.group(1), body=body,
                case=case[0] if case else None,
                css=_walk(css, CSS_CUT, names), js=_walk(js, JS_CUT, jsn, case))


def rebuild(r):
    def text(parts, case):
        return [p[1] if isinstance(p, tuple) else (missions_js(case) if p == 'missions' else mod_text(p)) for p in parts]
    return assemble(r['kind'], r['title'], r['desc'], r['small'], r['unit'], r['lesson'], text(r['css'], r['case']),
                    text(r['js'], r['case']), r['body'])


def published():
    pages = sorted(p.relative_to(ROOT).as_posix() for p in ROOT.glob('unit[1-7]/*.html')
                   if re.match(r'(reading|missions)-\d+-\d+\.html$', p.name))
    return pages


def cmd_check():
    reg, bad = [], 0
    for p in published():
        r = recipe(p)
        want = (ROOT / p).read_bytes()
        got = rebuild(r).replace('\n', '\r\n').encode('utf-8')
        ok = got == want
        bad += not ok
        reg.append(dict(page=p, ok=ok, md5=hashlib.md5(want).hexdigest(),
                        css=[x if isinstance(x, str) else 'local' for x in r['css']],
                        js=[x if isinstance(x, str) else 'local' for x in r['js']]))
        if not ok:
            print('DIFFERS', p)
    (KIT / 'registry.json').write_text(json.dumps(reg, indent=1, ensure_ascii=False) + '\n', encoding='utf-8')
    print(f'{len(reg) - bad} of {len(reg)} published pages rebuilt byte-identical from the kit')
    return bad == 0


def cmd_extract(page, out):
    r = recipe(page)
    out = pathlib.Path(out)
    out.mkdir(parents=True, exist_ok=True)
    meta = {k: r[k] for k in ('kind', 'title', 'desc', 'small', 'unit', 'lesson', 'case')}
    n = 0
    for kind in ('css', 'js'):
        meta[kind] = []
        for x in r[kind]:
            if isinstance(x, tuple):
                n += 1
                f = f'{kind}-{n:02d}.{kind}'
                (out / f).write_text(x[1], encoding='utf-8')
                meta[kind].append('@' + f)
            else:
                meta[kind].append(x)
    if r['body']:
        (out / 'body.html').write_text(r['body'], encoding='utf-8')
    (out / 'page.json').write_text(json.dumps(meta, indent=1, ensure_ascii=False) + '\n', encoding='utf-8')
    print(f'{page}: {n} local parts written to {out}')


def cmd_harvest():
    for name, (kind, f, page, prefix) in MODULES.items():
        if page is None:
            continue
        s = lf(ROOT / page)
        a = s.index('<style>\n') + 8
        b = s.index('</style>\n', a)
        c = s.index('<script>\n', b) + 9
        d = s.rindex(TAIL)
        text = s[a:b][:-len(BRAND)] if kind == 'css' else s[c:d]
        text = text if kind == 'css' else text[re.match(r'window\.U2LESSON="\d+";\n', text).end():]
        cut = CSS_CUT if kind == 'css' else JS_CUT
        marks = sorted({m.start() for m in cut.finditer(text)} | {len(text)})
        i = next(m for m in marks if text.startswith(prefix, m))
        j = next(m for m in marks if m > i)
        if name == 'reader':  # banner, then the controller body
            j = next(m for m in marks if m > j)
        seg = text[i:j]
        assert seg.endswith('\n\n'), name
        seg = seg[:-1]
        (MOD / f).parent.mkdir(parents=True, exist_ok=True)
        (MOD / f).write_text(seg, encoding='utf-8')
        print(f'{name:13s} {len(seg):7d}  {hashlib.md5(seg.encode()).hexdigest()[:8]}  from {page}')


if __name__ == '__main__':
    a = sys.argv[1:]
    if a[:1] == ['check']:
        sys.exit(0 if cmd_check() else 1)
    elif a[:1] == ['extract'] and len(a) == 3:
        cmd_extract(a[1], a[2])
    elif a[:1] == ['harvest']:
        cmd_harvest()
    elif a[:1] == ['build'] and len(a) in (2, 3):
        import unitbuild
        sys.exit(0 if unitbuild.build(a[1], a[2] if len(a) == 3 else None) else 1)
    elif a[:1] == ['import'] and len(a) == 3:
        import unitbuild
        print(len(unitbuild.import_unit(a[1], a[2])), 'pages imported to', a[2])
    elif a[:1] == ['roundtrip'] and len(a) == 2:
        import unitbuild
        sys.exit(0 if unitbuild.roundtrip(a[1]) else 1)
    else:
        print(__doc__)
