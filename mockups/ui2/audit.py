#!/usr/bin/env python3
"""Fidelity audit: is everything the staged lesson says, asks and accepts on the new page, unchanged?

For each lesson it compares the built page with the unit's own source (reading.html) and with the data read from the
kit-built pages (missions, items, glossary, objectives, lesson texts):

  text     every block of text in the source must be on the page, as many times as in the source
           (in the article, in an attribute such as the simpler-language text, or in the page's data)
  numbers  every worked-example and mission answer, tolerance, unit and named wrong path must be equal
  keys     every choice must have the same options, the same key and the same feedback
  source   a mission's hidden slip marker must carry the same answer and tolerance as the task itself

  python3 audit.py --unit 10 --src SRC --data DATA.json --pages OUT [--lesson 3] [--show-moved]
    SRC    the unit's source folder (lessons/<NN>/reading.html)
    DATA   the JSON written by dump.js
    OUT    the folder with lesson-<U>-<L>.html

"moved" means the block's words are all on the page but not as one run (a label split into a chip and a title, say).
That is allowed and counted; --show-moved lists them for a reading by eye. "MISSING" fails the audit (exit code 1).
Text that belongs to the kit's own page frame and has no place in the new UI is listed in IGNORE, each with its reason.
"""
import argparse, hashlib, json, re, sys
from collections import Counter
from pathlib import Path
from bs4 import BeautifulSoup, Comment, NavigableString, Tag
import patches

INLINE = {'b', 'i', 'em', 'strong', 'sub', 'sup', 'span', 'a', 'small', 'code', 'abbr', 'u', 'mark', 'button', 'var', 'q', 'cite', 's', 'wbr', 'br', 'label'}
SKIP = {'script', 'style', 'svg', 'template'}
# selector in the source reading -> why its text is not expected on the new page
IGNORE = {
    'button.wechk': 'the Check button of a worked example; the new UI has its own',
    'select.wesel option[value=""]': 'the empty first line of a choice list; the new UI shows buttons',
    '.pageno, .folio': 'page numbers of the book layout',
}
ATTRS = ('data-simple', 'alt', 'data-msg')


# the data attributes of a worked example's answer field that the page reads
FIELD_ATTRS = {'data-ans', 'data-tol', 'data-slips', 'data-wrong', 'data-sci', 'data-rel', 'data-unit',
               'data-sig', 'data-text', 'data-alt', 'data-altkind', 'data-early'}

def squash(t):
    return re.sub(r'\s+', '', t.replace('\xa0', ' ').replace('\u2009', ' ').replace('\u202f', ' '))


def text_of(s):
    """Plain text of a string that may hold HTML."""
    return BeautifulSoup(s, 'html.parser').get_text('') if ('<' in s or '&' in s) else s


def strings(v):
    if isinstance(v, str):
        yield v
    elif isinstance(v, dict):
        for x in v.values():
            yield from strings(x)
    elif isinstance(v, list):
        for x in v:
            yield from strings(x)


def blocks_of(soup):
    """[(where, [strings])] for every text-bearing block of a parsed document."""
    groups, order = {}, []
    for s in soup.find_all(string=True):
        if isinstance(s, Comment) or not s.strip():
            continue
        p = s.parent
        if any(a.name in SKIP for a in [p] + list(p.parents)):
            continue
        while p is not None and p.name in INLINE:
            p = p.parent
        if p is None:
            continue
        if id(p) not in groups:
            groups[id(p)] = (p, [])
            order.append(id(p))
        groups[id(p)][1].append(str(s))
    out = []
    for k in order:
        p, ss = groups[k]
        sec = p.find_parent(lambda t: isinstance(t, Tag) and t.get('id') and (t.name in ('article', 'section') or 'we' in (t.get('class') or [])))
        out.append(((sec.get('id') if sec else '?') + ' <' + p.name + ('.' + '.'.join(p.get('class')) if p.get('class') else '') + '>', ss))
    return out


class Hay:
    def __init__(self, page_html):
        m = re.search(r'window\.LIVE=(\{.*?\});?\s*</script>', page_html, re.S)
        self.live = json.loads(m.group(1))
        soup = BeautifulSoup(page_html, 'html.parser')
        for t in soup.find_all(list(SKIP)):
            t.decompose()
        parts = [squash(soup.body.get_text(''))]
        for a in ATTRS + ('aria-label', 'title', 'data-title', 'data-kick', 'data-do'):     # data-kick and data-do: label and prompt of the second round of predictions
            parts += [squash(text_of(t[a])) for t in soup.find_all(attrs={a: True})]
        parts += [squash(text_of(s)) for s in strings(self.live)]
        self.hay = '\n'.join(parts)
        self.soup = soup

    def count(self, t):
        return self.hay.count(t)

    def has(self, t):
        return t in self.hay


def check_text(name, groups, hay, R):
    """groups: [(where, [strings])]. Each block must be on the page as often as the source has it."""
    seen = Counter()
    for where, ss in groups:
        whole = squash(''.join(ss))
        if len(whole) < 2:
            continue
        R['blocks'] += 1
        seen[whole] += 1
        n = hay.count(whole)
        if n >= seen[whole]:
            continue
        pieces = [squash(x) for s in ss for x in re.split(r'[·]', s)]
        lost = [x for x in pieces if len(x) >= 2 and not hay.has(x)]
        if lost or (n and len(whole) >= 40):
            why = f'{len(lost)} part(s) not on the page: ' + ' | '.join(x[:90] for x in lost[:4]) if lost else f'in the source {seen[whole]} times, on the page {n}'
            R['missing'].append(f'{name} {where}: {why}\n      block: {"".join(ss).strip()[:200]}')
        else:
            R['moved'].append(f'{name} {where}: {"".join(ss).strip()[:160]}')


def slips_of(s):
    return [[float(a), b] for a, b in (x.split(':') for x in (s or '').split('|') if ':' in x)]


KIT = None      # tools/pages-kit of the scratch site (--kit), for the code check


def code_check(unit, no, src, D, raw_page, R):
    """Models and activities keep their code: every code file the lesson's own recipe names (kit modules, the unit's
    files, the lesson's models; with an activity also its item bank and its missions data, which holds the activity's code)
    must be in the page's script word for word. Each file's sha256 is recorded."""
    if KIT is None:
        return
    mods = dict(re.findall(r"'([\w-]+)':\s*\('js',\s*'([^']+)'", (KIT / 'kit.py').read_text(encoding='utf8')))
    R0 = json.loads((src / 'lessons' / f'{unit}{no}' / 'lesson.json').read_text(encoding='utf8'))
    acts = [k for k in D['MISSIONS']['order'] if D['MISSIONS'][k].get('mount') or D['MISSIONS'][k].get('build')]
    skip = re.compile(r'^(unit:glossary-\d+\.js|setup\.js|reader|missions)$' if acts else r'^(unit:glossary-\d+\.js|items\.js|setup\.js|missions\.js|reader|missions)$')
    parts = [x for x in (R0['missions'] if acts else R0['reading'])['js'] if not skip.match(x)]
    # a unit whose readings draw their figures with the lesson's setup code ("setup" in its unit.json: Unit 2) has it too
    cfg = json.loads((Path(__file__).parent / 'units' / unit / 'unit.json').read_text(encoding='utf8'))
    if cfg.get('setup') and 'setup.js' in R0['reading']['js']:
        parts.append('setup.js')
    R['code'], R['hashes'] = 0, {}
    for x in parts:
        f = KIT / 'modules' / mods[x] if x in mods else src / x[5:] if x.startswith('unit:') else src / 'lessons' / f'{unit}{no}' / x
        t = patches.apply(unit, f.read_text(encoding='utf8'))   # with the unit's declared replacements (patches.py)
        if t.replace('</script', '<\\/script') not in raw_page:
            R['missing'].append(f'code {x}: not in the page word for word')
        else:
            R['code'] += 1
            R['hashes'][x] = hashlib.sha256(t.encode('utf8')).hexdigest()


def missions_check(M, L, R, bad):
    """Numbers and keys of the missions: every tab's fields, every case's Decide options, pick, number tasks with their
    answers, tolerances, units, why, hint, named wrong paths, listed wrong values and notation; activities are on the page."""
    for k in M['order']:
        pt = L['missions']['tabs'].get(k)
        if pt is None:
            bad(f'missions {k}: the tab is not on the page'); continue
        for x in ('title', 'sub', 'intro', 'pickLabel', 'pickTeks', 'pickQ', 'pickNo', 'picks'):
            if x in M[k] and json.dumps(M[k][x], sort_keys=True) != json.dumps(pt.get(x), sort_keys=True):
                bad(f'missions {k}: the tab\'s {x} differs')
        if M[k].get('mount') or M[k].get('build'):       # an activity (2.1's model builder too): its data is in its code
            if not pt.get('act'):
                bad(f'missions {k}: the activity is not on the page')
            elif M[k].get('build') and pt.get('total') != len(M[k]['targets']):
                bad(f'missions {k}: {len(M[k]["targets"])} models to build in the source, {pt.get("total")} on the page')
            continue
        cases = pt['cases']
        if [c['id'] for c in M[k]['cases']] != [c['id'] for c in cases]:
            bad(f'missions {k}: the cases differ'); continue
        for c, pc in zip(M[k]['cases'], cases):
            who = f'mission case {c["id"]}'
            R['keys'] += 1
            if [[text_of(o[0]) if isinstance(o, list) else o] for o in c['opts']] != [[text_of(o[0]) if isinstance(o, list) else o] for o in pc['opts']] or json.dumps(c['opts'], sort_keys=True) != json.dumps(pc['opts'], sort_keys=True):
                bad(f'{who}: the Decide options differ')
            # 2.1 names the model in short (model, modelWhy), read by the kit's controller as {ans, why}
            pk = c.get('pick') or ({'ans': c['model'], 'why': c.get('modelWhy')} if c.get('model') else None)
            if json.dumps(pk, sort_keys=True) != json.dumps(pc.get('pick'), sort_keys=True):
                bad(f'{who}: the pick differs')
            ns = [] if not c.get('num') else c['num'] if isinstance(c['num'], list) else [c['num']]     # one number task or a list
            if len(ns) != len(pc['nums']):
                bad(f'{who}: {len(ns)} number tasks in the source, {len(pc["nums"])} on the page'); continue
            for j, (n, pn) in enumerate(zip(ns, pc['nums'])):
                w2 = who + (f' number task {j + 1}' if len(ns) > 1 else '')
                R['numbers'] += 1
                m = re.search(r'<span class="[sg]slip"[^>]*>', n['p'])      # the named wrong paths: span.sslip (Units 8 to 11), span.gslip (Unit 7)
                at = dict(re.findall(r'(data-[a-z]+)="([^"]*)"', m.group(0))) if m else {}
                want = {'ans': n['ans'], 'tol': n['tol'], 'unit': n['unit'], 'wrong': slips_of(at.get('data-slips')), 'why': n['why'], 'hint': n.get('hint', '')}
                if isinstance(n.get('wrong'), list) and n['wrong'] and not isinstance(n['wrong'][0], list):
                    want['vals'] = n['wrong']       # the wrong values the lesson's own tests use
                sq = re.search(r'<span class="sciq"[^>]*>', n['p'])        # an answer in scientific notation (Unit 5)
                if sq:
                    want.update(sci=True, rel=float(dict(re.findall(r'(data-[a-z]+)="([^"]*)"', sq.group(0))).get('data-rel', '0.005')))
                got = {x: pn.get(x) for x in want}
                if want != got:
                    bad(f'{w2}: the answer data differs\n      source {want}\n      page   {got}')
                if m and (float(at.get('data-ans', 'nan')) != n['ans'] or float(at.get('data-tol', 'nan')) != n['tol']):
                    R['source'].append(f'{w2}: the slip marker says answer {at.get("data-ans")} ± {at.get("data-tol")}, the task says {n["ans"]} ± {n["tol"]}')


def audit(unit, no, src, D, page_path, show):
    R = {'blocks': 0, 'missing': [], 'moved': [], 'numbers': 0, 'keys': 0, 'source': []}
    hay = Hay(page_path.read_text(encoding='utf8'))
    L = hay.live
    bad = R['missing'].append
    soup = BeautifulSoup((src / 'lessons' / f'{unit}{no}' / 'reading.html').read_text(encoding='utf8'), 'html.parser')

    # ---- numbers and keys of the worked examples, read from the source before anything is ignored ----
    for we in soup.select('.we'):
        wid, w = we.get('id'), L['we'].get(we.get('id'))
        fields = we.select('input.wein, select.wesel')
        if w is None:
            bad(f'worked example {wid}: not on the page'); continue
        sim = we.select_one(':scope > [data-sim]')      # 6.2: the example's task is a model of the lesson's own
        if sim is not None:
            want = {k: v for k, v in sim.attrs.items() if k.startswith('data-')}
            if w.get('kind') != 'model' or w.get('sim') != want:
                bad(f'worked example {wid}: its model differs\n      source {want}\n      page   {w.get("sim")}')
        if not fields:
            continue
        # every answer field: one on the example itself, or two and more as its parts, in the source's order
        parts = w.get('parts') if w.get('type') == 'multi' else [w]
        if len(parts or []) != len(fields):
            bad(f'worked example {wid}: {len(fields)} answer fields in the source, {len(parts or [])} on the page'); continue
        if (w.get('wex') or '') and we.select_one('.wex') is None or (we.select_one('.wex') is not None and not w.get('wex')):
            bad(f'worked example {wid}: the worked answer differs')
        for k, (f, pw) in enumerate(zip(fields, parts)):
            who = f'worked example {wid}' + (f' part {k + 1}' if len(fields) > 1 else '')
            R['numbers'] += 1
            if (f.get('aria-label') or '') != (pw.get('aria') or ''):
                bad(f'{who}: the field\'s label differs')
            if f.name == 'select':
                val = lambda o: o.get('value', re.sub(r'\s+', ' ', o.get_text('').replace('\xa0', ' ')).strip())     # no value attribute: the value is the text, as in HTML
                want = [[val(o), squash(o.get_text(''))] for o in f.select('option') if val(o)]
                got = [[v, squash(text_of(t))] for v, t in pw.get('opts', [])]
                if want != got or pw.get('type') != 'sel':
                    bad(f'{who}: the choices differ\n      source {want}\n      page   {got}')
            else:
                want = {'type': 'num', 'ans': float(f['data-ans']), 'wrong': slips_of(f.get('data-slips'))}
                if f.get('data-wrong'):     # the wrong values the lesson's own tests use (Units 1, 5, 6)
                    want['vals'] = [float(x) for x in f['data-wrong'].split(',') if x.strip()]
                if f.has_attr('data-sci'):
                    want.update(sci=True, rel=float(f.get('data-rel', '0.005')))
                    if f.has_attr('data-unit'):
                        want['sunit'] = f['data-unit']
                else:
                    want['tol'] = float(f['data-tol'])
                if f.has_attr('data-sig'):      # Unit 1's significant-figure check
                    want['sig'] = int(f['data-sig'])
                    want.update({k: f[a] for a, k in (('data-text', 'stext'), ('data-alt', 'alt'), ('data-altkind', 'altkind'), ('data-early', 'early')) if f.has_attr(a)})
                # an answer field's data the page does not read is a loss (data-sig went unread until Unit 1's comparison)
                extra = sorted(a for a in f.attrs if a.startswith('data-') and a not in FIELD_ATTRS)
                if extra:
                    bad(f'{who}: the field carries {", ".join(extra)}, which the page does not read')
                got = {x: pw.get(x) for x in want}
                if want != got:
                    bad(f'{who}: the answer data differs\n      source {want}\n      page   {got}')
    own_msgs = all(w.has_attr('data-msg') for w in soup.select('.we') if w.select_one('.wechk'))
    src_items = [d['data-item'] for d in soup.select('[data-item]')]
    page_items = [d['data-check'] for d in hay.soup.select('[data-check]')]
    if sorted(src_items) != sorted(page_items):
        bad(f'checks differ: source {sorted(src_items)} page {sorted(page_items)}')
    src_sims = sorted(d['data-sim'] for d in soup.select('[data-sim]'))
    page_sims = sorted([d['data-sim'] for d in hay.soup.select('article [data-sim], main [data-sim]')]
                       + [w['sim']['data-sim'] for w in L['we'].values() if w.get('sim')])     # models inside examples (6.2)
    if src_sims != page_sims:
        bad(f'models differ: source {src_sims} page {page_sims}')

    # ---- symbols drawn on the page from an empty element (Unit 11's nuclide notation, data-iso): no text to compare ----
    want = Counter(t['data-iso'] for t in soup.select('[data-iso]'))
    if want:
        got = Counter(t['data-iso'] for t in hay.soup.select('[data-iso]'))
        for s in [t['data-simple'] for t in hay.soup.select('[data-simple]')] + [s for s in strings(L) if 'data-iso' in s]:
            got.update(t['data-iso'] for t in BeautifulSoup(s, 'html.parser').select('[data-iso]'))
        R['symbols'] = sum(want.values())
        for k in sorted(want):
            if got[k] < want[k]:
                bad(f'nuclide symbol {k}: in the source {want[k]} times, on the page {got[k]}')

    # ---- drawings: every <svg> of the source is on the page as written, byte for byte ----
    raw_page = page_path.read_text(encoding='utf8')
    svgs = Counter(re.findall(r'<svg\b.*?</svg>', (src / 'lessons' / f'{unit}{no}' / 'reading.html').read_text(encoding='utf8'), re.S))
    R['drawings'] = sum(svgs.values())
    # A drawing may give way to a rendered picture (figure.illo.photo) on two conditions, both checked here: the picture's
    # alt text is the drawing's own description, and every word the drawing showed is on a label over the picture
    def lines(t):  # a label's lines: each <small> is one line, what is left is the first (a formula's subscripts stay in it)
        out = [squash(x.extract().get_text()) for x in t.find_all('small')]
        return [x for x in [squash(t.get_text())] + out if x]
    photos = [(f.img.get('alt', ''), Counter(x for t in f.select('.ptag') for x in lines(t)))
              for f in BeautifulSoup(raw_page, 'html.parser').select('figure.illo.photo') if f.img]
    # An opener drawing may also give way to a redraw (figure.illo.redraw: the scene drawn again in SVG) on three
    # conditions, checked here: the same description, the same frame (viewBox), and every word of the drawing in it
    redraws = [(squash(d.get('aria-label', '')), d.get('viewbox', ''), Counter(squash(t.get_text()) for t in d.find_all('text')))
               for d in BeautifulSoup(raw_page, 'html.parser').select('figure.illo.redraw svg[data-redraw]')]
    R['photos'] = 0; R['redraws'] = 0
    for sv, n in svgs.items():
        if raw_page.count(sv) < n:
            name = re.search(r'aria-label=.(.{0,60})', sv).group(1) if 'aria-label' in sv else sv[:60]
            d = BeautifulSoup(sv, 'html.parser').svg
            words = Counter(squash(t.get_text()) for t in d.find_all('text'))
            words.pop('', None)
            same = [w for alt, vb, w in redraws if alt == squash(d.get('aria-label', '')) and alt]
            if same:
                frame = [w for alt, vb, w in redraws if alt == squash(d.get('aria-label', '')) and vb == d.get('viewbox', '')]
                lost = sorted((words - (frame or same)[0]).elements())
                if not frame:
                    bad(f'drawing {name!r}: its redraw has another frame (viewBox)')
                elif lost:
                    bad(f'drawing {name!r}: its redraw does not show its words {lost}')
                else:
                    R['redraws'] += 1; R['drawings'] -= n
                continue
            words.pop('ILLUSTRATION', None)
            hit = [lab for alt, lab in photos if squash(alt) == squash(d.get('aria-label', ''))]
            if not hit:
                bad(f'drawing {name!r}: not on the page as written, and no rendered picture carries its description')
                continue
            lost = sorted((words - hit[0]).elements())
            if lost:
                bad(f'drawing {name!r}: replaced by a rendered picture that does not show its words {lost}')
                continue
            R['photos'] += 1; R['drawings'] -= n

    # ---- text of the reading ----
    for sel in IGNORE:
        for t in soup.select(sel):
            t.decompose()
    groups = blocks_of(soup)
    for a in ATTRS:
        groups += [(f'attribute {a}', [text_of(t[a])]) for t in soup.find_all(attrs={a: True})]
    check_text('reading', groups, hay, R)

    # ---- text of the data: missions, the reading's checks, glossary, objectives, lesson texts ----
    M = D['MISSIONS']
    code_check(unit, no, src, D, raw_page, R)
    # an activity's data is made by its own code (the lesson's missions data, checked word for word above), so its text is
    # covered by that code; its title, subtitle and brief are shown by the page and compared here
    acts = [k for k in M['order'] if M[k].get('mount') or M[k].get('build')]
    R['acts'] = len(acts)
    data = [('missions ' + k, [text_of(s)]) for k in M['order'] for s in strings({x: M[k][x] for x in ('title', 'sub', 'intro')} if k in acts else M[k])]
    items = {i['id']: i for i in D['ITEMS']}
    data += [('check ' + i, [text_of(s)]) for i in src_items for s in strings({k: items[i][k] for k in ('q', 'opts')})]
    terms = sorted({b['data-t'] for b in soup.select('button.term')} | set(D['vocab']))
    for t in [t for t in terms if t not in D['GLOSS']]:      # a defect of the published page (6.1, 6.2: "undefined"), not text
        R['source'].append(f'glossary: the term {t!r} has no entry; the published page shows it as a button reading {t!r}')
    terms = [t for t in terms if t in D['GLOSS']]
    data += [('glossary ' + t, [text_of(s)]) for t in terms for s in strings({k: D['GLOSS'][t].get(k, '') for k in ('d', 'es')})]
    lesson = dict(D['LESSON'])
    if own_msgs:
        lesson.pop('weMsg', None)      # the default message is never shown: every worked example carries its own
    data += [('lesson text', [text_of(s)]) for s in strings(lesson)]
    check_text('data', data, hay, R)

    missions_check(M, L, R, bad)
    # the set a "name the idea" task offers when its case has no options of its own: the tab's, else the lesson's
    # (window.PICKS, or 2.1's models with the icons the kit's controller draws for them, MPICKS)
    for k in M['order']:
        pt = L['missions']['tabs'].get(k) or {}
        if any(c['pick'] and not c['pick'].get('opts') for c in pt.get('cases', [])):
            want = M[k].get('picks') or D.get('PICKS') or D.get('MPICKS')
            if json.dumps(want, sort_keys=True) != json.dumps(pt.get('picks'), sort_keys=True):
                bad(f'missions {k}: the set of choices for naming the idea differs')
    # the review's vocabulary: the published reading lists every term it uses (its own code: each term button's word, sorted,
    # without repeats). The new page lists the same words, less a term with no glossary entry (above). A list read from the
    # first of the book's pages only (the dump before Unit 2) fails here
    if soup.select_one('#vocab') is not None:
        used = sorted({b['data-t'] for b in soup.select('button.term') if b.get('data-t')})
        if [t for t in used if t in D['GLOSS']] != L.get('vocab'):
            gone = [t for t in used if t in D['GLOSS'] and t not in (L.get('vocab') or [])]
            bad(f'vocabulary: {len(L.get("vocab") or [])} words listed, the published reading uses {len(used)}' + (f'; not listed: {", ".join(gone[:8])}' if gone else ''))

    print(f'lesson {unit}.{no}: {R["blocks"]} text blocks, {len(R["moved"])} moved, {len(R["missing"])} MISSING; '
          f'{R["numbers"]} answer sets and {R["keys"]} mission keys compared' + (f'; {R["drawings"]} drawings as written' if R.get('drawings') else '') + (f'; {R["photos"]} drawing replaced by a rendered picture with its description and words' if R.get('photos') else '')+ (f'; {R["redraws"]} drawing redrawn with its description, frame and words' if R.get('redraws') else '')
          + (f'; {R["code"]} code files word for word' if R.get('code') is not None else '') + (f' ({R["acts"]} activities, their data covered by their code: missions.js {R["hashes"].get("missions.js", "?")[:12]})' if R.get('acts') else '') + (f'; {R["symbols"]} symbols compared' if R.get('symbols') else '')
          + (f'; {len(R["source"])} source inconsistencies' if R['source'] else ''))
    for x in R['missing']:
        print('   MISSING ' + x)
    for x in R['source']:
        print('   SOURCE  ' + x)
    if show:
        for x in R['moved']:
            print('   moved   ' + x)
    return len(R['missing'])


def audit_case(unit, src, D, page_path, show):
    """The case file page against the published case file: its missions (briefing and recommendation as activities, the six
    evidence files as cases), the text of everything it shows, and its code word for word (its recipe, casefile.json)."""
    R = {'blocks': 0, 'missing': [], 'moved': [], 'numbers': 0, 'keys': 0, 'source': []}
    raw = page_path.read_text(encoding='utf8')
    hay = Hay(raw)
    L = hay.live
    bad = R['missing'].append
    M = D['MISSIONS']
    if KIT is not None:
        mods = dict(re.findall(r"'([\w-]+)':\s*\('js',\s*'([^']+)'", (KIT / 'kit.py').read_text(encoding='utf8')))
        rec = json.loads((src / 'casefile' / 'casefile.json').read_text(encoding='utf8'))
        R['code'], R['hashes'] = 0, {}
        for x in rec['js']:
            if re.match(r'^(unit:glossary-\d+\.js|missions)$', x):
                continue
            f = KIT / 'modules' / mods[x] if x in mods else src / x[5:] if x.startswith('unit:') else src / x if x.startswith('lessons/') else src / 'casefile' / x
            t = patches.apply(unit, f.read_text(encoding='utf8'))   # with the unit's declared replacements (patches.py)
            if t.replace('</script', '<\\/script') not in raw:
                bad(f'code {x}: not in the page word for word')
            else:
                R['code'] += 1
                R['hashes'][x] = hashlib.sha256(t.encode('utf8')).hexdigest()
    acts = [k for k in M['order'] if M[k].get('mount')]
    data = [('case file ' + k, [text_of(s)]) for k in M['order'] for s in strings({x: M[k][x] for x in ('title', 'sub', 'intro')} if k in acts else M[k])]
    check_text('data', data, hay, R)
    missions_check(M, L, R, bad)
    own = [x for x in R.get('hashes', {}) if not x.startswith('unit:') and not x.startswith('lessons/') and '/' not in x and not re.match(r'^[a-z0-9]+$', x)]
    print(f'case file {unit}: {R["blocks"]} text blocks, {len(R["moved"])} moved, {len(R["missing"])} MISSING; {R["numbers"]} answer sets and {R["keys"]} '
          f'evidence keys compared; {len(acts)} activities, their data covered by their code' + (f'; {R["code"]} code files word for word ('
          + ', '.join(f'{x} {R["hashes"][x][:12]}' for x in own) + ')' if R.get('code') is not None else '') + (f'; {len(R["source"])} source inconsistencies' if R['source'] else ''))
    for x in R['missing']:
        print('   MISSING ' + x)
    for x in R['source']:
        print('   SOURCE  ' + x)
    if show:
        for x in R['moved']:
            print('   moved   ' + x)
    return len(R['missing'])


def main():
    ap = argparse.ArgumentParser()
    for a in ('unit', 'src', 'data', 'pages'):
        ap.add_argument('--' + a, required=True)
    ap.add_argument('--lesson')
    ap.add_argument('--kit', help='tools/pages-kit of the scratch site: the code check compares the kit modules with the page')
    ap.add_argument('--show-moved', action='store_true')
    A = ap.parse_args()
    global KIT
    KIT = Path(A.kit) if A.kit else None
    data = json.loads(Path(A.data).read_text(encoding='utf8'))
    bad = 0
    for no in sorted(k for k in data if k != 'case'):      # the case file has its own page and its own audit (casefile)
        if A.lesson and no != A.lesson:
            continue
        p = Path(A.pages) / f'lesson-{A.unit}-{no}.html'
        if not p.exists():
            print(f'lesson {A.unit}.{no}: no page yet')
            bad += 1
            continue
        bad += audit(A.unit, no, Path(A.src), data[no], p, A.show_moved)
    cp = Path(A.pages) / 'casefile.html'
    if 'case' in data and (Path(A.src) / 'casefile' / 'casefile.json').exists() and not A.lesson:
        if not cp.exists():
            print(f'case file {A.unit}: no page yet')
            bad += 1
        else:
            bad += audit_case(A.unit, Path(A.src), data['case'], cp, A.show_moved)
    print('audit ' + ('FAILED' if bad else 'passed'))
    sys.exit(1 if bad else 0)


if __name__ == '__main__':
    main()
