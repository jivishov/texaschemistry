#!/usr/bin/env python3
"""Generate a unit's lesson pages in the new lesson UI from the pages kit's own sources.

The text is copied, never rewritten: reading sections come from each lesson's reading.html, the questions, answers,
tolerances and feedback from the data the kit-built pages hold (dump.js writes it as JSON), and the simulations are the
kit's own code, loaded unchanged and restyled by kit.css. An unknown block in a reading stops the build.

  python3 convert.py --unit 9 --src SRC --kit KIT --data DATA.json --out OUT
    SRC   the unit's source folder (unit.json, common.js, lessons/<NN>/reading.html, lesson.json, sims.js)
    KIT   tools/pages-kit of the branch that holds the kit (kit.py, modules/js/*.js)
  The unit's own settings are in units/<unit>/: unit.json (where its source is staged, the name of its slip module, and
  "slides", the slide deck of each lesson that has one), and, if present, unit.css (added after kit.css) and unit.js
  (added after the lesson's simulations).
    DATA  the JSON written by dump.js from the kit-built pages
    OUT   folder for lesson-<U>-<L>.html, index.html and image-manifest.json
"""
import argparse, html, json, re, sys
from pathlib import Path
from bs4 import BeautifulSoup, Tag

HERE = Path(__file__).resolve().parent
DATA_PARTS = re.compile(r'^(unit:glossary-\d+\.js|items\.js|setup\.js|missions\.js|reader|missions)$')   # data and controllers the new UI replaces
norm = lambda t: re.sub(r'\s+', ' ', t.replace('\xa0', ' ')).strip()
esc = lambda t: html.escape(t, quote=True)
read = lambda p: Path(p).read_text(encoding='utf8')
plural = lambda n, one, many=None: f'{n} {one if n == 1 else (many or one + "s")}'


def clone(tag):
    return BeautifulSoup(str(tag), 'html.parser').contents[0]


def inner(tag):
    """Inner HTML, with glossary terms in the new markup."""
    t = clone(tag)
    for b in t.select('button.term'):
        b.attrs = {'class': 'term', 'data-term': b['data-t']}
    return t.decode_contents(formatter='minimal').strip()


def between(parent, a, b):
    """HTML of the nodes of parent that sit after node a (or from the start) and before node b (or to the end)."""
    out, on = [], a is None
    for c in parent.children:
        if c is b:
            break
        if on:
            out.append(str(c))
        if c is a:
            on = True
    return ''.join(out).strip()


_EXT = {}


def load_ext(unit):
    """units/<unit>/blocks.py, if the unit has block types of its own. It defines
         block(lesson, nodes, i, sid, depth) -> (html, how many nodes it used) or None
    and is asked only about a block the shared converter does not know. It may use this module's helpers
    (inner, clone, norm, esc) through `lesson.tools`."""
    if unit not in _EXT:
        p = HERE / 'units' / unit / 'blocks.py'
        if p.exists():
            import importlib.util
            spec = importlib.util.spec_from_file_location(f'ui2_blocks_{unit}', p)
            mod = importlib.util.module_from_spec(spec)
            spec.loader.exec_module(mod)
            _EXT[unit] = mod
        else:
            _EXT[unit] = None
    return _EXT[unit]


class Tools:
    pass


class Lesson:
    def __init__(self, unit, code, src, data, lessons, cfg):
        self.cfg = cfg
        self.ext = load_ext(unit)
        self.tools = Tools()
        self.tools.inner, self.tools.clone, self.tools.norm, self.tools.esc, self.tools.between = inner, clone, norm, esc, between
        self.unit, self.code, self.no = unit, code, code[len(unit):]
        self.dir = src / 'lessons' / code
        self.D = data[self.no]
        self.LS = self.D['LESSON']
        self.soup = BeautifulSoup(read(self.dir / 'reading.html'), 'html.parser')
        self.we, self.terms, self.rail, self.sims = {}, set(), [], []
        self.lessons = lessons
        self.page = f'lesson-{unit}-{self.no}.html'
        for b in self.soup.select('button.term'):
            self.terms.add(b['data-t'])

    # ---------- blocks ----------
    def para(self, p):
        std, sim = p.select_one('.std'), p.select_one('.sim')
        assert std is not None and sim is not None, 'a dual paragraph needs both versions: ' + str(p)[:120]
        return f'      <p data-simple="{esc(inner(sim))}">{inner(std)}</p>\n'

    def table(self, t):
        return '      <div class="tw"><table class="dt">' + inner(t) + '</table></div>\n'

    def sim_card(self, d, label=None, do=None):
        name = d['data-sim']
        self.sims.append(name)
        extra = ''.join(f' {k}="{esc(v)}"' for k, v in d.attrs.items() if k.startswith('data-') and k != 'data-sim')
        head = f'<div class="kick">{label}</div>' + (f'<p class="do">{do}</p>' if do else '')
        return f'''      <div class="card model" id="sim-{name}">
        <div class="sim-top"><div>{head}</div></div>
        <div data-sim="{name}"{extra}></div>
      </div>
'''

    def parse_we(self, d):
        wid = d['id']
        weh = clone(d.select_one('.weh'))
        lvl = norm(weh.select_one('.lvl').get_text())
        weh.select_one('.lvl').decompose()
        o = {'id': wid, 'lvl': lvl, 'q': inner(weh), 'steps': []}
        chk = d.select_one('.wechk')
        o['kind'] = 'watch' if chk is None else 'practice'
        fields = d.select('input.wein, select.wesel')
        assert len(fields) == (0 if chk is None else 1), f'{self.code} {wid}: expected one answer field, found {len(fields)}'
        for li in d.select('ol.steps > li'):
            v = li.find_all('span', recursive=False)[1]
            if v.select_one('.wex, input.wein, select.wesel') is None:
                o['steps'].append([norm(li.select_one('.k').get_text()), inner(v)])
        if fields:
            f = fields[0]
            row = f.parent          # a step's value, or the row of an On your own example
            assert row.name in ('span', 'div'), f'{self.code} {wid}: the answer field is nested'
            o['pre'] = between(row, None, f)
            o['unit'] = between(row, f, row.select_one('.wechk'))
            o['aria'] = f.get('aria-label', '')
            wex, hint = d.select_one('.wex'), d.select_one('.wehint')
            assert wex is not None, f'{self.code} {wid}: no worked answer'
            o['wex'], o['hint'] = inner(wex), inner(hint) if hint is not None else ''
            if f.name == 'select':
                o['type'] = 'sel'
                o['opts'] = [[op.get('value', norm(op.get_text())), op.decode_contents().strip()] for op in f.select('option') if op.get('value', norm(op.get_text()))]   # no value attribute: the value is the text, as in HTML
                assert sum(1 for v_, _ in o['opts'] if v_ == 'ok') == 1, f'{self.code} {wid}: one option must be the answer'
            else:
                o['type'] = 'num'
                o['ans'] = float(f['data-ans'])
                o['wrong'] = [[float(a), b] for a, b in (x.split(':') for x in f.get('data-slips', '').split('|') if ':' in x)]
                if f.has_attr('data-sci'):
                    o['sci'], o['rel'] = True, float(f.get('data-rel', '0.005'))
                else:
                    o['tol'] = float(f['data-tol'])
        if chk is not None:
            o['msg'] = norm(d.get('data-msg', self.LS['weMsg']))
        self.we[wid] = o
        return o

    def blocks(self, nodes, sid, depth=0):
        """Convert a run of sibling blocks."""
        h, i, group = '', 0, []
        nodes = [n for n in nodes if isinstance(n, Tag)]

        def flush():
            nonlocal h, group
            if group:
                h += f'      <div class="card box faded" data-we="{",".join(group)}"></div>\n'
                group = []
        while i < len(nodes):
            b = nodes[i]
            cls = b.get('class') or []
            if 'we' in cls:
                w = self.parse_we(b)
                if w['kind'] == 'watch':      # a Watch example is its own card; practice examples that follow share one
                    flush(); group = [w['id']]; flush()
                else:
                    group.append(w['id'])
                i += 1
                continue
            flush()
            if b.name == 'header' and 'sech' in cls:
                secno = norm(b.select_one('.secno').get_text())
                h += f'      <h2><small>{secno}</small> {inner(b.select_one("h2"))} <button class="link" data-listen="{sid}">Listen</button></h2>\n'
            elif 'dual' in cls:
                h += self.para(b)
            elif b.name == 'table':
                h += self.table(b)
            elif 'label' in cls and i + 2 < len(nodes) and nodes[i + 2].get('data-sim'):
                assert 'do' in (nodes[i + 1].get('class') or [])
                h += self.sim_card(nodes[i + 2], inner(b), inner(nodes[i + 1]))
                i += 3
                continue
            elif b.get('data-sim'):
                assert depth, 'a simulation outside an Honors box needs its label and prompt'
                h += self.sim_card(b, 'Model')
            elif b.get('data-item'):
                h += f'      <div class="tasks" data-check="{b["data-item"]}"></div>\n'
            elif b.name == 'details' and 'honors' in cls:
                summ = clone(b.select_one('summary'))
                st = inner(summ)
                assert st.startswith('Honors · '), st
                body = self.blocks([c for c in b.children if isinstance(c, Tag) and c.name != 'summary'], sid, depth + 1)
                h += f'      <details class="card honors"><summary><span class="hchip">Honors</span><span>{st[9:]}</span></summary>\n{body}      </details>\n'
            elif b.name == 'aside' and 'key' in cls:
                ps = b.find_all('p', recursive=False)
                assert 'label' in (ps[0].get('class') or [])
                h += f'      <div class="card keybox"><div class="kick">{inner(ps[0])}</div>' + ''.join(f'<p>{inner(p)}</p>' for p in ps[1:]) + '</div>\n'
            elif 'aside-note' in cls:
                h += f'      <p class="aside">{inner(b)}</p>\n'
            elif b.name == 'p' and not cls and depth:
                h += f'      <p>{inner(b)}</p>\n'
            else:
                r = self.ext.block(self, nodes, i, sid, depth) if self.ext else None      # the unit's own block types
                if r is None:
                    raise SystemExit(f'lesson {self.code}: unhandled block in {sid}: {str(b)[:160]}')
                h += r[0]
                i += r[1]
                continue
            i += 1
        flush()
        return h

    def spread_blocks(self, art):
        out = []
        for page in art.select(':scope > .page'):
            out += [c for c in page.children if isinstance(c, Tag)]
        return out

    # ---------- the reading ----------
    def reading(self):
        arts = self.soup.select('article.spread')
        opener = arts[0]
        secs = [a for a in arts[1:] if a.get('data-sec') != 'review']
        reviews = [a for a in arts if a.get('data-sec') == 'review']
        assert len(reviews) == 2 and not opener.get('data-sec'), 'expected an opener and two review spreads'
        body = ''
        for k, a in enumerate(secs):
            sid = f'r{k + 1}'
            body += f'    <section id="{sid}" data-title="{esc(a["data-title"])}">\n' + self.blocks(self.spread_blocks(a), sid) + '    </section>\n'
            self.rail.append((sid, a['data-title']))
        ra, rb = reviews
        sid = f'r{len(secs) + 1}'
        rev = f'    <section id="{sid}" data-title="Review">\n      <h2><small>{norm(ra.select_one(".secno").get_text())}</small> {inner(ra.select_one("h2"))}</h2>\n'
        nodes, tail, i = self.spread_blocks(ra) + self.spread_blocks(rb), '', 0
        while i < len(nodes):
            b = nodes[i]
            cls = b.get('class') or []
            nxt = nodes[i + 1] if i + 1 < len(nodes) else None
            if b.name == 'header':
                pass
            elif b.name == 'table':
                rev += self.table(b)
            elif b.name == 'ul' and 'review' in cls:
                rev += '      <ul class="review">' + ''.join(f'<li>{inner(li)}</li>' for li in b.select(':scope > li')) + '</ul>\n'
            elif b.get('data-item'):
                rev += f'      <div class="tasks" data-check="{b["data-item"]}"></div>\n'
            elif 'label' in cls and nxt is not None and nxt.get('id') == 'vocab':
                rev += f'      <div class="card box"><div class="kick">{inner(b)}</div><div class="vocab" id="vocab"></div></div>\n'
                i += 1
            elif b.get('id') == 'ag-after':
                rev += f'      <div class="card box" id="agEnd" data-kick="{esc(inner(b.select_one("p.label")))}" data-do="{esc(inner(b.select_one("p.do")))}"></div>\n'
            elif 'sumup' in cls:
                rev += (f'      <div class="card box sumup"><div class="kick">{inner(b.select_one("p.label"))}</div><p class="do">{inner(b.select_one("p.do"))}</p><ol class="starters">'
                        + ''.join(f'<li>{inner(li)}</li>' for li in b.select('ol.starters > li')) + f'</ol><p class="fine wb">{inner(b.select_one("p.aside-note"))}</p></div>\n')
            elif 'next' in cls:       # the line that leads on is kept for the end of the section
                nx = clone(b.find_all('p')[1])
                for a in nx.select('a'):
                    m = re.fullmatch(r'(missions|reading)-(\d+)-(\d+)\.html', a['href'])
                    assert m, 'unexpected link: ' + a['href']
                    a.attrs = {'href': '#mission'} if m.group(1) == 'missions' and m.group(3) == self.no else {'href': f'lesson-{m.group(2)}-{m.group(3)}.html'}
                tail = f'      <p class="fine nextline"><span class="kick keep">{inner(b.find_all("p")[0])}</span> {inner(nx)}</p>\n'
            elif 'label' in cls and nxt is not None and 'src' in (nxt.get('class') or []):
                srcs = ''.join(f'<li>{inner(li)}</li>' for li in nxt.select(':scope > li'))
                rev += f'      <details class="fine srcs"><summary>{inner(b)}</summary><ul>{srcs}</ul></details>\n'
                i += 1
            else:
                raise SystemExit(f'lesson {self.code}: unhandled review block: {str(b)[:160]}')
            i += 1
        assert tail and 'id="vocab"' in rev and 'id="agEnd"' in rev and 'class="fine srcs"' in rev, f'lesson {self.code}: the review is incomplete'
        rev += tail + '    </section>\n'
        self.rail.append((sid, 'Review'))

        # the opener is written last, because it reports the counts
        n_we, n_it, n_sim = len(self.soup.select('div.we')), len(self.soup.select('[data-item]')), len(self.soup.select('[data-sim]'))
        fig = opener.select_one('figure.stm')
        # the drawing is taken from the source text as written: the parser would change the case of SVG names
        svg = re.search(r'<figure class="stm">\s*(<svg.*?</svg>)', read(self.dir / 'reading.html'), re.S).group(1)
        self.illo = {'alt': fig.select_one('svg').get('aria-label', ''), 'caption': norm(fig.select_one('figcaption').get_text())}
        objs = ''
        for li in opener.select('ol.objs > li'):
            c = clone(li)
            oid = c.select_one('.oid'); code = norm(oid.get_text()); oid.decompose()
            objs += f'<li>{inner(c)} <span class="code">{code}</span></li>'
        dq = opener.select_one('.dq').find_all('p')
        agb = opener.select_one('#ag-before')
        self.h1 = inner(opener.select_one('h1'))
        self.dq = norm(dq[1].get_text())
        top = f'''    <section id="r0" data-title="The question">
      <div class="kick keep">{inner(opener.select_one("p.label"))} · Lesson {inner(opener.select_one("p.chapno"))}</div>
      <h1>{self.h1}</h1>
      <div class="meta"><span>{plural(len(set(self.sims)), "model")} to try</span><span>{plural(n_we, "worked example")}</span><span>{plural(n_it, "quick check")}</span></div>
      <figure class="illo"><span class="im">{svg}<span class="pend">Drawing for now · photo render pending</span></span><figcaption>{inner(fig.select_one("figcaption"))}</figcaption></figure>
{self.para(opener.select_one("p.dual"))}      <div class="card dqcard"><div class="kick">{inner(dq[0])}</div><p>{inner(dq[1])}</p></div>
      <div class="card box"><div class="kick">{inner(opener.select_one(":scope > .page.right > p.label"))}</div>
        <ol class="objs">{objs}</ol><p class="code" style="margin:8px 0 0">{inner(opener.select_one("p.teksline"))}</p></div>
      <div class="card box" id="agree"><div class="kick">{inner(agb.select_one("p.label"))}</div>
        <p class="fine" style="margin:0 0 4px">{inner(agb.select_one("p.do"))}</p><div id="agRows"></div></div>
    </section>
'''
        self.rail.insert(0, ('r0', 'The question'))
        out = top + body + rev
        # nothing of the source may be dropped
        o = BeautifulSoup(out, 'html.parser')
        want = {'paragraphs': len(self.soup.select('p.dual')), 'tables': len(self.soup.select('table.sum')), 'checks': n_it, 'models': n_sim,
                'worked examples': n_we, 'honors': len(self.soup.select('details.honors')), 'key boxes': len(self.soup.select('aside.key')),
                'notes': len(self.soup.select('p.aside-note'))}
        got = {'paragraphs': len(o.select('p[data-simple]')), 'tables': len(o.select('table.dt')), 'checks': len(o.select('[data-check]')), 'models': len(o.select('[data-sim]')),
               'worked examples': sum(len(d['data-we'].split(',')) for d in o.select('[data-we]')), 'honors': len(o.select('details.honors')),
               'key boxes': len(o.select('.keybox')), 'notes': len(o.select('p.aside')) + len(o.select('p.wb'))}
        assert want == got, f'lesson {self.code}: the page differs from its source\n  source {want}\n  page   {got}'
        self.counts = dict(want, sections=len(self.rail))
        return out

    # ---------- data ----------
    def case(self, c):
        nums = []
        if c.get('num'):
            n = c['num']
            m = re.search(r'<span class="sslip"[^>]*data-slips="([^"]*)"[^>]*></span>', n['p'])
            sl = [[float(a), b] for a, b in (x.split(':') for x in m.group(1).split('|') if ':' in x)] if m else []
            q = re.sub(r'<span class="sslip".*?</span>', '', n['p'])
            assert '<span class="sciq"' not in q, 'a scientific-notation mission answer is not handled yet'
            nums.append({'q': q, 'unit': n['unit'], 'ans': n['ans'], 'tol': n['tol'], 'wrong': sl, 'why': n['why'], 'hint': n.get('hint', '')})
        ev = re.sub(r'\n\s*', '', c['ev'])
        self.msims += re.findall(r'data-sim="([^"]+)"', ev)
        return {'id': c['id'], 'obj': c.get('obj', ''), 'ctx': c.get('ctx', ''), 'title': c['title'], 'ev': ev, 'nums': nums, 'pick': c.get('pick'), 'q': c['q'], 'opts': c['opts']}

    def live(self):
        D, M = self.D, self.D['MISSIONS']
        items = {i['id']: {'q': i['q'], 'opts': i['opts'], 'obj': i['obj']} for i in D['ITEMS'] if i.get('surf') == 'reading'}
        used = {d['data-item'] for d in self.soup.select('[data-item]')}
        assert used <= set(items), f'lesson {self.code}: items missing from the bank: {sorted(used - set(items))}'
        terms = sorted(self.terms | set(D['vocab']))
        missing = [t for t in terms if t not in D['GLOSS']]
        assert not missing, missing
        self.msims = []
        tabs = {}
        for k in M['order']:
            t = M[k]
            tabs[k] = {x: t[x] for x in ('title', 'sub', 'intro', 'pickLabel', 'pickTeks', 'pickQ')}
            tabs[k]['next'] = t.get('next', '')
            tabs[k]['cases'] = [self.case(c) for c in t['cases']]
        self.ncases = sum(len(tabs[k]['cases']) for k in tabs)
        i = self.lessons.index(self.code)
        if i + 1 < len(self.lessons):
            nxt = self.lessons[i + 1][len(self.unit):]
            nx = {'href': f'lesson-{self.unit}-{nxt}.html', 'label': 'Next lesson: ' + self.all[self.lessons[i + 1]].LS['ch']}
        else:
            nx = {'href': 'index.html', 'label': f'All lessons of Unit {self.unit}'}
        return {'id': f'u{self.unit}-{self.no}', 'module': self.cfg['slip'], 'items': {k: items[k] for k in sorted(used)}, 'obj': D['OBJ'],
                'gloss': {t: [D['GLOSS'][t]['d'], D['GLOSS'][t].get('es', '')] for t in terms}, 'vocab': D['vocab'], 'ag': self.LS['ag'],
                'we': self.we, 'missions': {'order': M['order'], 'tabs': tabs}, 'next': nx}


def code_parts(kit, src, L):
    """The page's code, in the order of the lesson's own recipe (lesson.json): kit modules, the unit's files, the lesson's
    simulations. The glossary, item bank, setup and the kit's two controllers are left out: their data is in LIVE and their
    work is done by app.js. adapter.js goes after the last kit module, and the unit's own unit.js, if any, goes last."""
    mods = dict(re.findall(r"'([\w-]+)':\s*\('js',\s*'([^']+)'", read(kit / 'kit.py')))
    R = json.loads(read(L.dir / 'lesson.json'))
    want = lambda k: [p for p in R[k]['js'] if not DATA_PARTS.match(p)]
    parts = want('reading')
    if want('missions') != parts:
        raise SystemExit(f'lesson {L.code}: the missions page loads other code than the reading page: {want("missions")} against {parts}')
    last = max((i for i, p in enumerate(parts) if p in mods), default=-1)
    out = []
    for i, p in enumerate(parts):
        if p in mods:
            out.append(read(kit / 'modules' / mods[p]))
        elif p.startswith('unit:'):
            out.append(read(src / p[5:]))
        elif (L.dir / p).exists():
            out.append(read(L.dir / p))
        else:
            raise SystemExit(f'lesson {L.code}: unknown part {p!r} in lesson.json')
        if i == last:
            out.append(read(HERE / 'adapter.js'))
    own = HERE / 'units' / L.unit / 'unit.js'
    if own.exists():
        out.append(read(own))
    return '\n'.join(out)


def deck(cfg, unit, no):
    """The lesson's slide deck: units/<unit>/unit.json names it as "slides": {"10.1": "slides-10-1.html"}, a path relative
    to the built pages or a full URL. None when the unit names no deck for the lesson."""
    return (cfg.get('slides') or {}).get(f'{unit}.{no}') or None


SLIDES_IC = ('<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4.5h18M4.5 4.5v10h15v-10M12 14.5v4.5M8.5 21l3.5-2 3.5 2"/>'
             '</svg>')


def slides_bar(href):
    """Slides in the lesson's top bar, next to the Read and Missions tabs: a link out to the deck, or, with no deck, the
    unavailable state the unit pages of Units 1 to 8 use."""
    if href:
        return f'<a class="slides" href="{esc(href)}" title="This lesson\'s slide deck">{SLIDES_IC}<span>Slides</span></a>'
    return f'<a class="slides" aria-disabled="true" title="Slides unavailable">{SLIDES_IC}<span>Slides</span></a>'


def page(shell, css, app, kit, src, L, unit_line):
    body = L.reading()
    live = L.live()
    js = code_parts(kit, src, L)
    rail = ''.join(f'<a href="#{i}" data-sec="{i}">{esc(t)}</a>' for i, t in L.rail)
    parts = {'TITLE': esc(f'Lesson {L.LS["ch"]}'), 'CSS': css, 'CH': esc(L.LS['ch']), 'UNITLINE': esc(unit_line), 'NM': str(len(live['missions']['order'])),
             'SLIDES': slides_bar(deck(L.cfg, L.unit, L.no)), 'RAIL': rail, 'READ': body, 'KITJS': js.replace('</script', '<\\/script'),
             'LIVE': json.dumps(live, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/'), 'APP': app}
    out = re.sub(r'@@([A-Z]+)@@', lambda m: parts[m.group(1)], shell)
    return out, live


INDEX = '''<!doctype html>
<html lang="en" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex">
<title>@@TITLE@@</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,500;9..40,600;9..40,700&family=Charis+SIL:ital,wght@0,400;0,700;1,400&family=IBM+Plex+Mono:wght@400;500;600&display=swap" rel="stylesheet">
<style>
@@CSS@@
</style>
</head>
<body>
<header class="bar">
  <div class="brand">
    <svg class="logo" viewBox="0 0 64 64" aria-hidden="true"><path d="M32,5 L55.38,18.5 L55.38,45.5 L32,59 L8.62,45.5 L8.62,18.5Z" stroke-width="4.6"/><path class="star" d="M32,21.44 L34.73,29.29 L43.03,29.46 L36.41,34.48 L38.82,42.43 L32,37.68 L25.18,42.43 L27.59,34.48 L20.97,29.46 L29.27,29.29Z" stroke-width="1.4"/></svg>
    <div><b>@@UNITLINE@@</b><span>Texas Chemistry</span></div>
  </div>
</header>
<main class="unitpage">
  <div class="kick">@@KICK@@</div>
  <h1>@@H1@@</h1>
  <p class="lead">@@LEAD@@</p>
  <div class="lgrid">
@@CARDS@@
  </div>
</main>
<script>
(()=>{try{const t=JSON.parse(localStorage.getItem('ui2:pref:theme'));if(t)document.documentElement.dataset.theme=t}catch(e){}})();
</script>
</body>
</html>
'''


def main():
    ap = argparse.ArgumentParser()
    for a in ('unit', 'src', 'kit', 'data', 'out'):
        ap.add_argument('--' + a, required=True)
    A = ap.parse_args()
    src, kit, out = Path(A.src), Path(A.kit), Path(A.out)
    U = json.loads(read(src / 'unit.json'))
    data = json.loads(read(A.data))
    cfg = json.loads(read(HERE / 'units' / A.unit / 'unit.json'))
    css = read(HERE / 'ui.css') + '\n' + read(HERE / 'kit.css')
    own = HERE / 'units' / A.unit / 'unit.css'
    if own.exists():
        css += '\n' + read(own)
    shell, app = read(HERE / 'shell.html'), read(HERE / 'app.js')
    out.mkdir(parents=True, exist_ok=True)
    lessons = [c for c in U['lessons'] if (src / 'lessons' / c / 'reading.html').exists()]
    Ls = {c: Lesson(A.unit, c, src, data, lessons, cfg) for c in lessons}
    cards, manifest, decks = '', [], []
    unknown = sorted(set(cfg.get('slides') or {}) - {f'{A.unit}.{c[len(A.unit):]}' for c in lessons})
    if unknown:
        raise SystemExit(f'units/{A.unit}/unit.json: slides named for lessons the unit does not have: {", ".join(unknown)}')
    for c in lessons:
        L = Ls[c]
        L.all = Ls
        text, live = page(shell, css, app, kit, src, L, U['small'])
        assert '@@' not in re.sub(r'<script>.*?</script>', '', text, flags=re.S), 'a placeholder was left in the page'
        (out / L.page).write_text(text, encoding='utf8')
        n = L.counts
        sims = sorted(set(L.sims + L.msims))
        # a lesson's tile, as on the unit pages of Units 1 to 8: its title and question, then three links, Reading, Slides
        # and Missions. The tile is not a link itself, so no link sits inside another. data-secs and data-cases are for
        # the hub (hub.py), which counts a unit's sections and mission cases from them.
        href, tid = deck(cfg, A.unit, L.no), f't-{A.unit}-{L.no}'
        slides = f'<a href="{esc(href)}">Slides</a>' if href else '<a aria-disabled="true" title="Slides unavailable">Slides</a>'
        if href:
            decks.append(href)
        cards += f'''    <div class="card lcard" data-secs="{n['sections']}" data-cases="{L.ncases}">
      <span class="no">Lesson {A.unit}.{L.no}</span><h2 id="{tid}">{L.h1}</h2><p>{esc(L.dq)}</p>
      <span class="links" role="group" aria-labelledby="{tid}"><a href="{L.page}#read">Reading</a>{slides}<a href="{L.page}#mission">Missions</a></span></div>
'''
        manifest.append({'id': f'u{A.unit}{L.no}-opener', 'page': L.page, 'slot': 'reading opener', 'kind': 'object', 'subject': L.illo['alt'].replace('Illustration: ', ''),
                         'shot': 'to be written with the scene script', 'must_show': [L.illo['caption']], 'must_not_show': ['answer values', 'any text not given in the lesson'],
                         'givens': [], 'size': [1520, 760], 'budget_kb': 90, 'alt': L.illo['alt'].replace('Illustration: ', ''), 'method': 'path-traced', 'script': None, 'script_sha': None,
                         'file': None, 'file_sha': None, 'source': 'generated', 'review': 'pending', 'status': 'drawing in place until the render exists'})
        words = len(norm(BeautifulSoup(re.search(r'<article>(.*?)<nav class="pager"', text, re.S).group(1), 'html.parser').get_text()).split())
        print(f'lesson {A.unit}.{L.no}: {n["sections"]} sections, {words} words, {n["worked examples"]} worked examples, {n["checks"]} checks, models {", ".join(sims)}, '
              f'{L.ncases} mission cases, {len(text) // 1024} KB')
    case = U.get('case') or {}
    if case.get('case_title'):
        cards += f'''    <div class="card lcard off"><span class="no">Case file</span><h2>{esc(case['case_title'])}</h2><p>{esc(case.get('case_q', ''))}</p>
      <p class="soon">Not staged yet. Planned for the unit's second phase.</p></div>
'''
    for h in decks:     # a deck given as a path should be there once the pages are published; a missing one is reported
        if not re.match(r'^[a-z]+:|^/', h) and not (out / h.split('#')[0]).exists():
            print(f'note: the slide deck {h} is not next to the pages in {out}; the Slides link will not open until it is')
    name = U['small'].split(' · ', 1)[-1]
    parts = {'TITLE': esc(U['small']), 'CSS': css, 'UNITLINE': esc(U['small']), 'KICK': f'Unit {A.unit}', 'H1': esc(name),
             'LEAD': f'{plural(len(lessons), "lesson")}. Each one has a reading with models and worked examples, then missions with one case and one task on screen at a time.', 'CARDS': cards}
    (out / 'index.html').write_text(re.sub(r'@@([A-Z0-9]+)@@', lambda m: parts[m.group(1)], INDEX), encoding='utf8')
    (out / 'image-manifest.json').write_text(json.dumps(manifest, ensure_ascii=False, indent=1) + '\n', encoding='utf8')
    print(f'wrote {len(lessons)} lesson pages, index.html and image-manifest.json to {out}')


if __name__ == '__main__':
    main()
