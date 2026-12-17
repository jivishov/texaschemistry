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
import argparse, json, re, sys
from collections import Counter
from pathlib import Path
from bs4 import BeautifulSoup, Comment, NavigableString, Tag

INLINE = {'b', 'i', 'em', 'strong', 'sub', 'sup', 'span', 'a', 'small', 'code', 'abbr', 'u', 'mark', 'button', 'var', 'q', 'cite', 's', 'wbr', 'br', 'label'}
SKIP = {'script', 'style', 'svg', 'template'}
# selector in the source reading -> why its text is not expected on the new page
IGNORE = {
    'button.wechk': 'the Check button of a worked example; the new UI has its own',
    'select.wesel option[value=""]': 'the empty first line of a choice list; the new UI shows buttons',
    '.pageno, .folio': 'page numbers of the book layout',
}
ATTRS = ('data-simple', 'alt', 'data-msg')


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


def audit(unit, no, src, D, page_path, show):
    R = {'blocks': 0, 'missing': [], 'moved': [], 'numbers': 0, 'keys': 0, 'source': []}
    hay = Hay(page_path.read_text(encoding='utf8'))
    L = hay.live
    bad = R['missing'].append
    soup = BeautifulSoup((src / 'lessons' / f'{unit}{no}' / 'reading.html').read_text(encoding='utf8'), 'html.parser')

    # ---- numbers and keys of the worked examples, read from the source before anything is ignored ----
    for we in soup.select('.we'):
        wid, w = we.get('id'), L['we'].get(we.get('id'))
        f = we.select_one('input.wein, select.wesel')
        if w is None:
            bad(f'worked example {wid}: not on the page'); continue
        if f is None:
            continue
        R['numbers'] += 1
        if f.name == 'select':
            val = lambda o: o.get('value', re.sub(r'\s+', ' ', o.get_text('').replace('\xa0', ' ')).strip())     # no value attribute: the value is the text, as in HTML
            want = [[val(o), squash(o.get_text(''))] for o in f.select('option') if val(o)]
            got = [[v, squash(text_of(t))] for v, t in w.get('opts', [])]
            if want != got:
                bad(f'worked example {wid}: the choices differ\n      source {want}\n      page   {got}')
        else:
            want = {'ans': float(f['data-ans']), 'wrong': slips_of(f.get('data-slips'))}
            if f.has_attr('data-sci'):
                want.update(sci=True, rel=float(f.get('data-rel', '0.005')))
            else:
                want['tol'] = float(f['data-tol'])
            got = {k: w.get(k) for k in want}
            if want != got:
                bad(f'worked example {wid}: the answer data differs\n      source {want}\n      page   {got}')
    own_msgs = all(w.has_attr('data-msg') for w in soup.select('.we') if w.select_one('.wechk'))
    src_items = [d['data-item'] for d in soup.select('[data-item]')]
    page_items = [d['data-check'] for d in hay.soup.select('[data-check]')]
    if sorted(src_items) != sorted(page_items):
        bad(f'checks differ: source {sorted(src_items)} page {sorted(page_items)}')
    src_sims = sorted(d['data-sim'] for d in soup.select('[data-sim]'))
    page_sims = sorted(d['data-sim'] for d in hay.soup.select('article [data-sim], main [data-sim]'))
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
    data = [('missions ' + k, [text_of(s)]) for k in M['order'] for s in strings(M[k])]
    items = {i['id']: i for i in D['ITEMS']}
    data += [('check ' + i, [text_of(s)]) for i in src_items for s in strings({k: items[i][k] for k in ('q', 'opts')})]
    terms = sorted({b['data-t'] for b in soup.select('button.term')} | set(D['vocab']))
    data += [('glossary ' + t, [text_of(s)]) for t in terms for s in strings({k: D['GLOSS'][t].get(k, '') for k in ('d', 'es')})]
    lesson = dict(D['LESSON'])
    if own_msgs:
        lesson.pop('weMsg', None)      # the default message is never shown: every worked example carries its own
    data += [('lesson text', [text_of(s)]) for s in strings(lesson)]
    check_text('data', data, hay, R)

    # ---- numbers and keys of the missions ----
    for k in M['order']:
        cases = L['missions']['tabs'][k]['cases']
        if [c['id'] for c in M[k]['cases']] != [c['id'] for c in cases]:
            bad(f'missions {k}: the cases differ'); continue
        for c, pc in zip(M[k]['cases'], cases):
            who = f'mission case {c["id"]}'
            R['keys'] += 1
            if [[text_of(o[0]) if isinstance(o, list) else o] for o in c['opts']] != [[text_of(o[0]) if isinstance(o, list) else o] for o in pc['opts']] or json.dumps(c['opts'], sort_keys=True) != json.dumps(pc['opts'], sort_keys=True):
                bad(f'{who}: the Decide options differ')
            if json.dumps(c.get('pick'), sort_keys=True) != json.dumps(pc.get('pick'), sort_keys=True):
                bad(f'{who}: the pick differs')
            n = c.get('num')
            if not n:
                if pc['nums']:
                    bad(f'{who}: the page has a number task the source does not')
                continue
            R['numbers'] += 1
            if not pc['nums']:
                bad(f'{who}: the number task is not on the page'); continue
            pn = pc['nums'][0]
            m = re.search(r'<span class="sslip"[^>]*>', n['p'])
            at = dict(re.findall(r'(data-[a-z]+)="([^"]*)"', m.group(0))) if m else {}
            want = {'ans': n['ans'], 'tol': n['tol'], 'unit': n['unit'], 'wrong': slips_of(at.get('data-slips'))}
            got = {x: pn.get(x) for x in want}
            if want != got:
                bad(f'{who}: the answer data differs\n      source {want}\n      page   {got}')
            if m and (float(at.get('data-ans', 'nan')) != n['ans'] or float(at.get('data-tol', 'nan')) != n['tol']):
                R['source'].append(f'{who}: the slip marker says answer {at.get("data-ans")} ± {at.get("data-tol")}, the task says {n["ans"]} ± {n["tol"]}')

    print(f'lesson {unit}.{no}: {R["blocks"]} text blocks, {len(R["moved"])} moved, {len(R["missing"])} MISSING; '
          f'{R["numbers"]} answer sets and {R["keys"]} mission keys compared' + (f'; {R["symbols"]} symbols compared' if R.get('symbols') else '')
          + (f'; {len(R["source"])} source inconsistencies' if R['source'] else ''))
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
    ap.add_argument('--show-moved', action='store_true')
    A = ap.parse_args()
    data = json.loads(Path(A.data).read_text(encoding='utf8'))
    bad = 0
    for no in sorted(data):
        if A.lesson and no != A.lesson:
            continue
        p = Path(A.pages) / f'lesson-{A.unit}-{no}.html'
        if not p.exists():
            print(f'lesson {A.unit}.{no}: no page yet')
            bad += 1
            continue
        bad += audit(A.unit, no, Path(A.src), data[no], p, A.show_moved)
    print('audit ' + ('FAILED' if bad else 'passed'))
    sys.exit(1 if bad else 0)


if __name__ == '__main__':
    main()
