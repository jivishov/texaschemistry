#!/usr/bin/env python3
"""Generate a unit's lesson pages in the new lesson UI from the pages kit's own sources.

The text is copied, never rewritten: reading sections come from each lesson's reading.html, the questions, answers,
tolerances and feedback from the data the kit-built pages hold (dump.js writes it as JSON), and the simulations are the
kit's own code, loaded unchanged and restyled by kit.css. An unknown block in a reading stops the build.

  python3 convert.py --unit 9 --src SRC --kit KIT --data DATA.json --out OUT
    SRC   the unit's source folder (unit.json, common.js, lessons/<NN>/reading.html, lesson.json, sims.js)
    KIT   tools/pages-kit of the branch that holds the kit (kit.py, modules/js/*.js)
  The unit's own settings are in units/<unit>/: unit.json (where its source is staged, the name of its slip module,
  "slides", the slide deck of each lesson that has one, and "tiles", each unit-page tile's badge symbol, picture subject
  and optional photo), tiles/*.svg (the drawn placeholder pictures), and, if present, unit.css (added after kit.css) and
  unit.js (added after the lesson's simulations).
    DATA  the JSON written by dump.js from the kit-built pages
    OUT   folder for lesson-<U>-<L>.html, index.html and image-manifest.json
"""
import base64
import argparse, base64, hashlib, html, json, re, sys
from pathlib import Path
from bs4 import BeautifulSoup, Tag

# Unit 1's worked examples: with data-sig the answer must also have that many significant figures (the unit's own check,
# U2.U1 sigWatch, with U2.meas.judge); these say what the right rounding is and which slips have their own message
SIGATTRS = (('data-text', 'stext'), ('data-alt', 'alt'), ('data-altkind', 'altkind'), ('data-early', 'early'))
# the shared kit components the new page restyles (kit.css, ui.css): inside an activity their published rules give way. Every
# other shared component (checks, check sets, timeline cards, mass tables, the model builder) keeps its published rules there.
RESTYLED = re.compile(r'(\*|\.(seg|term|sim|ros|ro|simnote|say|chem)\b)')
# the kit model components ui.css restyles on purpose (those above and the controls row, its groups, buttons, icons and
# monospace text). Every other ui.css class rule is fenced out of the models (cssscope.mfence): a model's own .box, .task or
# .eq is not the lesson UI's
MODEL_KEEP = ('seg', 'term', 'sim', 'ros', 'ro', 'simnote', 'say', 'chem', 'ctl', 'grp', 'btn', 'ic', 'mono')
HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import cssscope  # noqa: E402
import view3d_plus  # noqa: E402
import patches  # noqa: E402

PUNIT = None   # the unit being built: a unit's own model code is read with its declared replacements (patches.py)


def rp(path):
    return patches.apply(PUNIT, read(path))
DATA_PARTS = re.compile(r'^(unit:glossary-\d+\.js|items\.js|setup\.js|missions\.js|reader|missions)$')   # data and controllers the new UI replaces
norm = lambda t: re.sub(r'\s+', ' ', t.replace('\xa0', ' ')).strip()
esc = lambda t: html.escape(t, quote=True)
read = lambda p: Path(p).read_text(encoding='utf8')
plural = lambda n, one, many=None: f'{n} {one if n == 1 else (many or one + "s")}'


def clone(tag):
    return BeautifulSoup(str(tag), 'html.parser').contents[0]


# Drawings are copied as written. The HTML parser lowercases SVG names (viewBox, linearGradient, refX), which breaks them,
# so before a reading is parsed each <svg>...</svg> is kept aside and left in the text as an empty <svg data-raw="N">
# with the same attributes (its label stays readable to the converter). restore() puts the drawing back, in markup and in
# markup kept escaped in an attribute (the simpler-language text).
RAW = []
_SVG = re.compile(r'<svg\b([^>]*)>.*?</svg>', re.S)
# the parser writes attributes in alphabetical order, so data-raw may come after the drawing's label
_PH = re.compile(r'<svg\b(?:[^>"]|"[^"]*")*?\bdata-raw="(\d+)"(?:[^>"]|"[^"]*")*>\s*</svg>')
_PH_ESC = re.compile(r'&lt;svg\b(?:(?!&gt;).)*?\bdata-raw=&quot;(\d+)&quot;(?:(?!&gt;).)*&gt;\s*&lt;/svg&gt;', re.S)


def keep_svgs(text):
    def one(m):
        if '<svg' in m.group(0)[4:]:
            raise SystemExit('a drawing holds another drawing; the converter cannot keep it as written')
        RAW.append(m.group(0))
        return f'<svg data-raw="{len(RAW) - 1}"{m.group(1)}></svg>'
    return _SVG.sub(one, text)


def restore(s):
    return _PH_ESC.sub(lambda m: esc(RAW[int(m.group(1))]), _PH.sub(lambda m: RAW[int(m.group(1))], s))


def inner(tag):
    """Inner HTML, with glossary terms in the new markup and drawings as written."""
    t = clone(tag)
    for b in t.select('button.term'):
        b.attrs = {'class': 'term', 'data-term': b['data-t']}
    return restore(t.decode_contents(formatter='minimal').strip())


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
    return restore(''.join(out).strip())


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
        M = self.D['MISSIONS']
        # missions tabs that run the lesson's own activity; 2.1's model builder (targets) is one too, its glue in units/2/unit.js
        self.acts = [k for k in M['order'] if M[k].get('mount') or M[k].get('build')]
        self.soup = BeautifulSoup(keep_svgs(read(self.dir / 'reading.html')), 'html.parser')
        self.we, self.terms, self.rail, self.sims, self.figs = {}, set(), [], [], []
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
        own = [c for c in (t.get('class') or []) if c != 'sum']      # a table's own class keeps the lesson's styles for it
        return f'      <div class="tw"><table class="{" ".join(["dt"] + own)}">' + inner(t) + '</table></div>\n'

    def figure(self, f, sid):
        """A drawing in a section (figure.fig, figure.fig.wide, figure.stm), copied as written, with its caption. Each is a
        declared picture slot in the image manifest."""
        cls = f.get('class') or []
        cap = f.select_one('figcaption')
        body = clone(f)
        if body.select_one('figcaption'):
            body.select_one('figcaption').decompose()
        # a table in a figure (6.3's sorting table, 3.1's) scrolls inside its card when it is wider than the column, as
        # every other table does (div.tw), instead of widening the page
        for t in body.find_all('table'):
            if not t.find_parent(class_='tw'):
                t.wrap(BeautifulSoup('', 'html.parser').new_tag('div', attrs={'class': 'tw'}))
        svg = f.select_one('svg')
        self.figs.append({'sid': sid, 'cls': cls, 'alt': svg.get('aria-label', '') if svg is not None else '', 'caption': norm(cap.get_text()) if cap else ''})
        kind = ' '.join(['dfig'] + [c for c in cls if c in ('wide', 'stm')])
        # a figure the lesson's own setup code draws (Unit 2: data-model, data-atom, data-fig) keeps its data attributes on
        # the drawing area, so the drawing goes where the published page puts it: first, above the caption
        own = ''.join(f' {k}="{esc(v)}"' for k, v in f.attrs.items() if k.startswith('data-'))
        return (f'      <figure class="card {kind}" id="fig-{sid}-{len(self.figs)}"{patches.fin(f"{self.unit}.{self.no}", len(self.figs))}><div class="im"{own}>{inner(body)}</div>'
                + (f'<figcaption>{inner(cap)}</figcaption>' if cap else '') + '</figure>\n')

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
        sim = d.select_one(':scope > [data-sim]')
        if sim is not None:
            # 6.2: an example whose task is a model of the lesson's own (U2.balIn: coefficient boxes with their own Check and
            # message); it has no steps and no answer fields. The model goes into the example as written, then the
            # paragraphs after it (6.2's hint lines), each with its own class
            assert chk is None and not d.select('ol.steps, input.wein, select.wesel'), f'{self.code} {wid}: a model with steps or fields'
            kids = [c for c in d.find_all(recursive=False) if c is not weh and 'weh' not in (c.get('class') or [])]
            assert kids[0] is sim and all(c.name == 'p' for c in kids[1:]), f'{self.code} {wid}: unexpected blocks after the model'
            o['kind'], o['sim'] = 'model', {k: v for k, v in sim.attrs.items() if k.startswith('data-')}
            o['after'] = [[' '.join(c.get('class') or []), inner(c)] for c in kids[1:]]
            self.sims.append(sim['data-sim'])
            self.we[wid] = o
            return o
        fields = d.select('input.wein, select.wesel')
        assert bool(fields) == (chk is not None), f'{self.code} {wid}: a Check button needs answer fields, and answer fields a Check button'
        keys = {}       # the label of the step that holds an answer field or the worked answer: shown with it (app.js)
        for li in d.select('ol.steps > li'):
            v = li.find_all('span', recursive=False)[1]
            k = norm(li.select_one('.k').get_text())
            if v.select_one('.wex, input.wein, select.wesel') is None:
                o['steps'].append([k, inner(v)])
            for f in v.select('input.wein, select.wesel'):
                keys[id(f)] = k
            if v.select_one('.wex') is not None:
                o['xkey'] = k
        if fields:
            wex, hint = d.select_one('.wex'), d.select_one('.wehint')
            parts = []
            # a field written as a power of ten (2.4: × 10<sup><input></sup>) stands where its <sup> stands in the row
            at = lambda x: x.parent if x.parent.name == 'sup' else x
            for k, f in enumerate(fields):
                row = at(f).parent          # a step's value, or the row of an On your own example
                assert row.name in ('span', 'div'), f'{self.code} {wid}: the answer field is nested'
                prev = next((at(x) for x in reversed(fields[:k]) if at(x).parent is row), None)
                nxt = next((at(x) for x in fields[k + 1:] if at(x).parent is row), None) or row.select_one('.wechk')
                p = {'pre': between(row, prev, at(f)), 'unit': between(row, at(f), nxt), 'aria': f.get('aria-label', '')}
                if nxt is not None and 'wechk' in (nxt.get('class') or []) and between(row, nxt, None):
                    p['post'] = between(row, nxt, None)     # text after the Check button in the same step (4.1 we5)
                if id(f) in keys:
                    p['key'] = keys[id(f)]
                if f.name == 'select':
                    p['type'] = 'sel'
                    p['opts'] = [[op.get('value', norm(op.get_text())), restore(op.decode_contents().strip())] for op in f.select('option') if op.get('value', norm(op.get_text()))]   # no value attribute: the value is the text, as in HTML
                    assert sum(1 for v_, _ in p['opts'] if v_ == 'ok') == 1, f'{self.code} {wid}: one option must be the answer'
                else:
                    p['type'] = 'num'
                    p['ans'] = float(f['data-ans'])
                    p['wrong'] = [[float(a), b] for a, b in (x.split(':') for x in f.get('data-slips', '').split('|') if ':' in x)]
                    if f.get('data-wrong'):     # wrong values the lesson's own tests use (Units 1, 5, 6); no message of their own
                        p['vals'] = [float(x) for x in f['data-wrong'].split(',') if x.strip()]
                    if f.has_attr('data-sci'):
                        p['sci'], p['rel'] = True, float(f.get('data-rel', '0.005'))
                        if f.has_attr('data-unit'):     # the unit of the kit's "In scientific notation" line (6.4: "CO₂ molecules")
                            p['sunit'] = f['data-unit']
                    else:
                        p['tol'] = float(f['data-tol'])
                    if f.has_attr('data-sig'):      # Unit 1: the figures the answer must have, judged by the unit's own rule
                        p['sig'] = int(f['data-sig'])
                        for a, k in SIGATTRS:
                            if f.has_attr(a):
                                p[k] = f[a]
                parts.append(p)
            one = parts[0] if len(parts) == 1 else {}
            o.update({k: one[k] for k in ('pre', 'unit', 'aria', 'key') if k in one})
            o['wex'] = inner(wex) if wex is not None else ''       # 6.3 we3 has none: a right answer then only clears the message
            o['hint'] = inner(hint) if hint is not None else ''
            if one:
                o.update({k: v for k, v in one.items() if k not in ('pre', 'unit', 'aria', 'key')})
            else:       # two or more answer fields: one task with a part per field, checked in turn (app.js)
                o['type'], o['parts'] = 'multi', parts
        if chk is not None:     # the kit's reader: the example's own message, else the lesson's, else its default
            o['msg'] = norm(d.get('data-msg') or self.LS.get('weMsg') or 'Not yet. Check each step against the worked example, then try again.')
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
                # a Watch example is its own card; practice examples that follow share one. 6.2's examples with a model are
                # each a card of their own, as on the published page (two of them share the label "3 · On your own")
                if w['kind'] in ('watch', 'model'):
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
            elif b.get('data-sim') and depth:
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
                # a key box's paragraphs; one with a standard and a simpler version (1.5's Archimedes box) keeps both, as
                # every dual paragraph does
                h += f'      <div class="card keybox"><div class="kick">{inner(ps[0])}</div>' + ''.join(
                    self.para(p).strip() if 'dual' in (p.get('class') or []) else f'<p>{inner(p)}</p>' for p in ps[1:]) + '</div>\n'
            elif 'aside-note' in cls:
                h += f'      <p class="aside">{inner(b)}</p>\n'
            elif b.name == 'p' and not cls and depth:
                h += f'      <p>{inner(b)}</p>\n'
            else:
                # the unit's own block types first (units/<N>/blocks.py), then the shared types added for Units 1 to 8, so a
                # unit that already handles one of them in its own way (Unit 10's equation lines) keeps its pages
                r = self.ext.block(self, nodes, i, sid, depth) if self.ext else None
                if r is None:
                    r = self.more(nodes, i, sid, depth)
                if r is None:
                    raise SystemExit(f'lesson {self.code}: unhandled block in {sid}: {str(b)[:160]}')
                h += r[0]
                i += r[1]
                continue
            i += 1
        flush()
        return h

    EQ = {'eqn', 'u6eq', 'u7eq', 'eqline'}

    @staticmethod
    def eq_in_p(b):
        kids = [c for c in b.children if isinstance(c, Tag) or str(c).strip()]
        return (b.name == 'p' and not b.get('class') and len(kids) == 1 and isinstance(kids[0], Tag) and kids[0].name == 'span'
                and 'eqn' in (kids[0].get('class') or []))

    def more(self, nodes, i, sid, depth):
        """Block types of Units 1 to 8 (returns (html, nodes used) or None):
             figure.fig, figure.fig.wide, figure.stm   a drawing in a section, copied as written
             p.eqn, p.u6eq, p.u7eq, p.eqline           an equation on its own line (the lesson's own class is kept)
             p.label, then a model                     a model with a label and no prompt line
             a model alone                             a model with neither, outside an Honors box too
             p.label, p.do, then a model inside a div  (none so far)"""
        b = nodes[i]
        cls = b.get('class') or []
        nxt = nodes[i + 1] if i + 1 < len(nodes) else None
        if b.name == 'figure' and ({'fig', 'stm'} & set(cls)):
            return self.figure(b, sid), 1
        if b.name == 'p' and (self.EQ & set(cls)):
            return f'      <p class="{" ".join(["eqline"] + [c for c in cls if c != "eqline"])}">{inner(b)}</p>\n', 1
        if self.eq_in_p(b):      # 5.2: an equation as the only thing in a plain paragraph
            return f'      <p class="eqline eqn">{inner(b.find("span"))}</p>\n', 1
        if b.name == 'p' and 'label' in cls and nxt is not None and nxt.get('data-sim'):
            return self.sim_card(nxt, inner(b)), 2
        if b.get('data-sim'):
            return self.sim_card(b, 'Model'), 1
        return None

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
        # the review is one spread or two (Units 1 and 3 to 11: two; Unit 2: one, except 2.5); one Review section either way
        assert len(reviews) in (1, 2) and not opener.get('data-sec'), 'expected an opener and one or two review spreads'
        body = ''
        for k, a in enumerate(secs):
            sid = f'r{k + 1}'
            body += f'    <section id="{sid}" data-title="{esc(a["data-title"])}">\n' + self.blocks(self.spread_blocks(a), sid) + '    </section>\n'
            self.rail.append((sid, a['data-title']))
        ra = reviews[0]
        sid = f'r{len(secs) + 1}'
        rev = f'    <section id="{sid}" data-title="Review">\n      <h2><small>{norm(ra.select_one(".secno").get_text())}</small> {inner(ra.select_one("h2"))}</h2>\n'
        nodes, tail, i = [n for r in reviews for n in self.spread_blocks(r)], '', 0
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
                        + ''.join(f'<li>{inner(li)}</li>' for li in b.select('ol.starters > li')) + '</ol>'
                        + (f'<p class="fine wb">{inner(b.select_one("p.aside-note"))}</p>' if b.select_one('p.aside-note') else '') + '</div>\n')   # Unit 2: no note line
            elif 'next' in cls:       # the line that leads on is kept for the end of the section
                nx = clone(b.find_all('p')[1])
                for a in nx.select('a'):
                    if a['href'] == 'casefile.html':        # the unit's case file, a page of its own next to the lessons
                        a.attrs = {'href': 'casefile.html'}
                        continue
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
        fig = opener.select_one('figure')      # figure.stm; in 4.3 to 4.5 figure.fig.wide; in 2.2 and 2.3 figure.fig.hook
        assert fig is not None, f'lesson {self.code}: the opener has no figure'
        self.illo = {'caption': norm(fig.select_one('figcaption').get_text())}
        if fig.select_one('svg') is not None:
            # the drawing as written (keep_svgs): the parser would change the case of SVG names
            art = '<span class="im">' + RAW[int(fig.select_one('svg')['data-raw'])]
            self.illo['alt'] = fig.select_one('svg').get('aria-label', '')
            # a redraw of this drawing (units/<N>/img/u<N><M>-opener.svg: the same scene drawn again in SVG, with the
            # same description, the same frame and every word of the drawing, which audit.py checks) takes its place
            redraw = HERE / 'units' / str(self.unit) / 'img' / f'u{self.unit}{self.no}-opener.svg'
            if redraw.exists():
                art = '<span class="im">' + read(redraw).strip()
                self.illo['redraw'] = redraw.name
        else:
            # 2.3: the opener is a periodic-table tile the lesson's setup code draws (span[data-tile]) beside three lines of
            # text; the figure's content goes in as written, with the figure's own class (part-2.css styles .hook)
            hook = clone(fig)
            hook.select_one('figcaption').decompose()
            art = f'<span class="im {" ".join(c for c in fig.get("class") or [] if c != "fig")}">' + inner(hook)
            self.illo.update(alt='', subject=self.illo['caption'])     # no drawing to name the slot: its caption does
        # a rendered picture for this slot (units/<N>/img/u<N><M>-opener.webp with its .json: alt text and the labels the
        # page draws over it) takes the drawing's place. The labels carry the drawing's own words, so nothing is lost
        pend = ''   # a drawing carries no mark; a rendered picture says that it is one
        shot = HERE / 'units' / str(self.unit) / 'img' / f'u{self.unit}{self.no}-opener.webp'
        self.illo['file'] = None
        if shot.exists():
            meta = json.loads(read(shot.with_suffix('.json')))
            def _tag(t):   # a label hangs below its anchor; "up" sets it above, "nudge" moves it by percent of the picture
                x, y = meta['anchors'][t['at']]; dx, dy = t.get('nudge', (0, 0)); up = t.get('up')
                return f'<span class="ptag{" up" if up else ""}" style="left:{100 * x + dx:.2f}%;top:{100 * y + dy:.2f}%">{t["html"]}</span>'
            tags = ''.join(_tag(t) for t in meta.get('labels', []))
            art = (f'<span class="im"><img src="data:image/webp;base64,{base64.b64encode(shot.read_bytes()).decode()}" alt="{esc(meta.get("alt") or self.illo["alt"])}" width="{meta["size"][0]}" height="{meta["size"][1]}" decoding="async">' + tags)
            pend = '<span class="pend rendered">Rendered image</span>'
            self.illo.update(alt=self.illo['alt'] or meta.get('alt', ''), file=shot.name, script=meta.get('script'), photo=True)
            fig_cls = 'illo photo'
        else:
            fig_cls = 'illo redraw' if self.illo.get('redraw') else 'illo'   # a redraw carries its own light: no finish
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
      <figure class="{fig_cls}"{patches.fin(f"{self.unit}.{self.no}", 0, fig_cls != "illo")}>{art}{pend}</span><figcaption>{inner(fig.select_one("figcaption"))}</figcaption></figure>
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
        want = {'paragraphs': len(self.soup.select('p.dual')), 'tables': len([t for t in self.soup.select('table') if not t.find_parent(class_='we') and not t.find_parent('figure')]), 'checks': n_it, 'models': n_sim,
                'worked examples': n_we, 'honors': len(self.soup.select('details.honors')), 'key boxes': len(self.soup.select('aside.key')),
                'notes': len(self.soup.select('p.aside-note')), 'figures': len(self.soup.select('figure')) - 1,
                'equations': len([p for p in self.soup.select('p') if self.EQ & set(p.get('class') or []) or self.eq_in_p(p)])}
        got = {'paragraphs': len(o.select('p[data-simple]')), 'tables': len(o.select('table.dt')), 'checks': len(o.select('[data-check]')),
               'models': len(o.select('[data-sim]')) + sum(1 for w in self.we.values() if w.get('sim')),     # 6.2: models inside examples
               'worked examples': sum(len(d['data-we'].split(',')) for d in o.select('[data-we]')), 'honors': len(o.select('details.honors')),
               'key boxes': len(o.select('.keybox')), 'notes': len(o.select('p.aside')) + len(o.select('p.wb')), 'figures': len(o.select('figure')) - 1,
               'equations': len(o.select('p.eqline')) + len(o.select('p.u10eqn'))}
        assert want == got, f'lesson {self.code}: the page differs from its source\n  source {want}\n  page   {got}'
        self.counts = dict(want, sections=len(self.rail))
        return out

    # ---------- data ----------
    def case(self, c):
        nums = []
        for n in ([] if not c.get('num') else c['num'] if isinstance(c['num'], list) else [c['num']]):   # one task or a list
            # a named wrong path rides in the prompt as a hidden marker: span.sslip (Units 8 to 11) or span.gslip (Unit 7)
            m = re.search(r'<span class="[sg]slip"[^>]*data-slips="([^"]*)"[^>]*></span>', n['p'])
            sl = [[float(a), b] for a, b in (x.split(':') for x in m.group(1).split('|') if ':' in x)] if m else []
            q = re.sub(r'<span class="[sg]slip".*?</span>', '', n['p'])
            o = {'q': q, 'unit': n['unit'], 'ans': n['ans'], 'tol': n['tol'], 'wrong': sl, 'why': n['why'], 'hint': n.get('hint', '')}
            # an answer in scientific notation (Unit 5): span.sciq in the prompt asks for the kit's notation box; the task's
            # own tolerance still decides right or wrong, and data-rel the kit's notation slips (app.js)
            sq = re.search(r'<span class="sciq"[^>]*></span>', q)
            if sq:
                at = dict(re.findall(r'(data-[a-z]+)="([^"]*)"', sq.group(0)))
                o['q'] = q.replace(sq.group(0), '')
                o['sci'], o['rel'] = True, float(at.get('data-rel', '0.005'))
            if isinstance(n.get('wrong'), list) and n['wrong'] and not isinstance(n['wrong'][0], list):
                o['vals'] = n['wrong']      # the wrong values the lesson's own tests use (no message of their own): kept with the task
            nums.append(o)
        ev = re.sub(r'\n\s*', '', c['ev'])
        self.msims += re.findall(r'data-sim="([^"]+)"', ev)
        # 2.1 names the model of a case in short (model, modelWhy); the kit's controller reads it as the pick {ans, why}
        pick = c.get('pick') or ({'ans': c['model'], 'why': c['modelWhy']} if c.get('model') else None)
        return {'id': c['id'], 'obj': c.get('obj', ''), 'ctx': c.get('ctx', ''), 'title': c['title'], 'ev': ev, 'nums': nums, 'pick': pick, 'q': c['q'], 'opts': c['opts']}

    def tab(self, k, t, picks):
        """A missions tab: its cases, or (an activity) the data its own code shows. Fields a tab leaves out are left out."""
        out = {x: t[x] for x in ('title', 'sub', 'intro', 'pickLabel', 'pickTeks', 'pickQ', 'pickNo') if x in t}
        out['next'] = t.get('next', '')
        if t.get('mount') or t.get('build'):      # an activity: the lesson's own code draws it (app.js), and reports how many of its total are done
            out['act'] = True
            out['total'] = len(t['targets']) if t.get('build') else t.get('total') or 0     # 2.1's builder: one per model
            out['cases'] = []
            return out
        out['cases'] = [self.case(c) for c in t['cases']]
        # the "name the idea" task of a case without its own options uses the tab's set, else the lesson's (window.PICKS, or
        # 2.1's models with their icons, as the kit's controller makes them from window.MODELS: dump.js)
        if any(x['pick'] and not x['pick'].get('opts') for x in out['cases']):
            out['picks'] = t.get('picks') or picks
            assert out['picks'], f'lesson {self.code} tab {k}: a pick without options and no set to choose from'
        return out

    def live(self):
        D, M = self.D, self.D['MISSIONS']
        items = {i['id']: {'q': i['q'], 'opts': i['opts'], 'obj': i['obj']} for i in D['ITEMS'] if i.get('surf') == 'reading'}
        used = {d['data-item'] for d in self.soup.select('[data-item]')}
        assert used <= set(items), f'lesson {self.code}: items missing from the bank: {sorted(used - set(items))}'
        terms = sorted(self.terms | set(D['vocab']))
        # the glossary guard: a term with no glossary entry is not offered (6.1 and 6.2 list a vocabulary term "undefined",
        # a defect of the published page, which shows it as a button that reads "undefined")
        self.noterm = [t for t in terms if t not in D['GLOSS']]
        if self.noterm:
            print(f'note: lesson {self.unit}.{self.no}: no glossary entry for {self.noterm}; left out of the vocabulary list')
        terms = [t for t in terms if t in D['GLOSS']]
        self.msims = []
        tabs = {k: self.tab(k, M[k], D.get('PICKS') or D.get('MPICKS')) for k in M['order']}
        self.ncases = sum(len(tabs[k]['cases']) for k in tabs)
        i = self.lessons.index(self.code)
        if i + 1 < len(self.lessons):
            nxt = self.lessons[i + 1][len(self.unit):]
            nx = {'href': f'lesson-{self.unit}-{nxt}.html', 'label': 'Next lesson: ' + self.all[self.lessons[i + 1]].LS['ch']}
        else:
            nx = {'href': 'index.html', 'label': f'All lessons of Unit {self.unit}'}
        out = {'id': f'u{self.unit}-{self.no}', 'module': self.cfg['slip'], 'items': {k: items[k] for k in sorted(used)}, 'obj': D['OBJ'],
               'gloss': {t: [D['GLOSS'][t]['d'], D['GLOSS'][t].get('es', '')] for t in terms}, 'vocab': [t for t in D['vocab'] if t in D['GLOSS']], 'ag': self.LS['ag'],
               'we': self.we, 'missions': {'order': M['order'], 'tabs': tabs}, 'next': nx}
        if self.cfg.get('legacy'):
            # Units 1 to 8 give feedback as their published pages do: every one of the kit's notation slips, the value in
            # scientific notation after a right answer (app.js); the kit's lesson code keys the saved-work import (A8)
            out['legacy'] = self.code
        return out


def code_parts(kit, src, L):
    """The page's code, in the order of the lesson's own recipe (lesson.json): kit modules, the unit's files, the lesson's
    simulations. The glossary, item bank, setup and the kit's two controllers are left out: their data is in LIVE and their
    work is done by app.js. finish2d.js goes right after the kit module that defines U2.fit, adapter.js after the last kit
    module, and the unit's own unit.js, if any, goes last.
    A lesson with a missions activity also loads its item bank and its missions data, unchanged and in the missions page's
    order: the activity's own code (mount) is in the missions data and may read the item bank. A unit of Units 1 to 8
    ("legacy" in its settings) names the kit's lesson code first (window.U2LESSON), so the kit's store keeps the keys the
    published pages use and saved work carries over."""
    mods = dict(re.findall(r"'([\w-]+)':\s*\('js',\s*'([^']+)'", read(kit / 'kit.py')))
    R = json.loads(read(L.dir / 'lesson.json'))
    want = lambda k: [p for p in R[k]['js'] if not DATA_PARTS.match(p)]
    parts = want('reading')
    if want('missions') != parts:
        raise SystemExit(f'lesson {L.code}: the missions page loads other code than the reading page: {want("missions")} against {parts}')
    if L.acts:
        parts = [p for p in R['missions']['js'] if p in ('items.js', 'missions.js') or not DATA_PARTS.match(p)]
    last = max((i for i, p in enumerate(parts) if p in mods), default=-1)
    out = [f'window.U2LESSON="{L.code}";'] if L.cfg.get('legacy') else []
    L.code_files = []
    for i, p in enumerate(parts):
        if p in mods:
            out.append(read(kit / 'modules' / mods[p]))
            if 'U2.fit=fit' in out[-1]:   # the drawing finish for canvases wraps U2.fit before any other module takes it
                out.append(read(HERE / 'finish2d.js'))
            if p == 'view3d':   # the kit's viewer stays word for word; the page runs the one made from it (view3d_plus.py)
                out.append(view3d_plus.plus(read(kit / 'modules' / mods[p])))
        elif p.startswith('unit:'):
            out.append(rp(src / p[5:]))
        elif (L.dir / p).exists():
            out.append(rp(L.dir / p))
        else:
            raise SystemExit(f'lesson {L.code}: unknown part {p!r} in lesson.json')
        L.code_files.append(p)
        if i == last:
            out.append(read(HERE / 'adapter.js'))
    if read(HERE / 'finish2d.js') not in out:
        raise SystemExit(f'lesson {L.code}: no kit module defines U2.fit, so finish2d.js has no place (convert.py)')
    if L.cfg.get('setup'):
        # a unit whose readings draw their figures with the lesson's setup code (Unit 2: LESSON.init, run by units/2/unit.js
        # as the kit's reader runs it) loads that code word for word; the rest of the file is the lesson's data, also in LIVE
        out.append(read(L.dir / 'setup.js'))
        L.code_files.append('setup.js')
    own = HERE / 'units' / L.unit / 'unit.js'
    if own.exists():
        out.append(read(own))
    return '\n'.join(out)


NOINDEX = '<meta name="robots" content="noindex">'


def head(text, desc, up='../'):
    """The head lines of a page on the site, in place of the template's noindex line: icons, a description and the sharing
    card, as the site's pages have had them. The title is the page's own <title>; up leads to the site's root."""
    assert text.count(NOINDEX) == 1, 'the page template has no noindex line to replace'
    title = re.search(r'<title>(.*?)</title>', text, re.S).group(1)
    d = esc(html.unescape(desc))
    return text.replace(NOINDEX, f'<meta name="description" content="{d}">\n'
        f'<link rel="icon" href="{up}favicon.ico" sizes="32x32"><link rel="icon" href="{up}favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="{up}apple-touch-icon.png">\n'
        f'<meta property="og:type" content="website"><meta property="og:site_name" content="Chemistry Case Files"><meta property="og:title" content="{title}"><meta property="og:description" content="{d}">\n'
        '<meta property="og:image" content="https://texaschemistry.app/og-image.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">'
        '<meta property="og:image:alt" content="A benzene ring around the Texas star, beside the name Chemistry Case Files"><meta name="twitter:card" content="summary_large_image">')


def deck(cfg, unit, no):
    """The lesson's slide deck: units/<unit>/unit.json names it as "slides": {"10.1": "slides-10-1.html"}, a path relative
    to the built pages or a full URL. None when the unit names no deck for the lesson."""
    return (cfg.get('slides') or {}).get(f'{unit}.{no}') or None


# The three parts of a lesson, one icon each, the same on the unit page's tiles and in the lesson's top bar: an open book
# for the reading, a projector screen for the slides, a flag for the missions. Line icons on a 24 px grid, in the family of
# the models' Reset icon (adapter.js).
_ic = lambda d: f'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="{d}"/></svg>'
ICON = {'read': _ic('M12 6.6C10 5.1 7.1 4.6 3.5 5v13.2c3.6-.4 6.5.1 8.5 1.6 2-1.5 4.9-2 8.5-1.6V5c-3.6-.4-6.5.1-8.5 1.6zM12 6.6v13.2'),
        'slides': _ic('M3 4.5h18M4.5 4.5v10h15v-10M12 14.5v4.5M8.5 21l3.5-2 3.5 2'),
        'missions': _ic('M5.5 21V3.8M5.5 4.5h12l-2.8 4.6 2.8 4.6h-12'),
        'case': _ic('M3 6.2h6.2l2 2.4H21v10.9H3zM3 10.5h18'),
        'plan': _ic('M8.5 4h7v3h-7zM8.5 5.5H5.5v15h13v-15h-3M8.5 11h7M8.5 14.5h7M8.5 18h4')}


def slides_bar(href):
    """Slides in the lesson's top bar, next to the Read and Missions tabs: a link out to the deck, or, with no deck, a quiet
    label marked unavailable, as on the unit page."""
    if href:
        return f'<a class="slides" href="{esc(href)}" title="This lesson\'s slide deck">{ICON["slides"]}<span>Slides</span></a>'
    return f'<a class="slides" aria-disabled="true" title="Slides unavailable">{ICON["slides"]}<span>Slides</span></a>'


TEKS = re.compile(r'C\.\d+\([A-Z]\)')


def lesson_codes(L):
    """The lesson's TEKS codes as its own lesson.json gives them (the missions page's subtitle names them, "TEKS C.13(B)
    C.13(D)"; failing that, a page description). An empty list when the source names none."""
    R = json.loads(read(L.dir / 'lesson.json'))
    for part, key in (('missions', 'small'), ('reading', 'small'), ('reading', 'desc'), ('missions', 'desc')):
        codes = TEKS.findall((R.get(part) or {}).get(key) or '')
        if codes:
            return list(dict.fromkeys(codes))
    return []


MIME = {'.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.avif': 'image/avif'}


def picture(unit, key, t):
    """The picture band of a tile on the unit page, as a data URL (the page stays one file, as the unit pages of Units 1 to
    8 are). A real image named in the unit's settings, "tiles": {"10.1": {"photo": "tiles/10-1.webp"}} (a path in
    units/<unit>/), is used when there is one; otherwise the drawn placeholder units/<unit>/tiles/<10-1|case>.svg.
    Returns (data URL, file, 'photo' or 'placeholder')."""
    base = HERE / 'units' / unit
    p, kind = (base / t['photo'], 'photo') if t.get('photo') else (base / 'tiles' / (key.replace('.', '-') + '.svg'), 'placeholder')
    if not p.exists():
        raise SystemExit(f'units/{unit}: the {kind} of tile {key} is missing: {p.relative_to(HERE)}')
    if p.suffix.lower() not in MIME:
        raise SystemExit(f'units/{unit}: tile {key}: {p.name} is not an image type the page can hold ({", ".join(MIME)})')
    return f'data:{MIME[p.suffix.lower()]};base64,{base64.b64encode(p.read_bytes()).decode()}', p, kind


def tile_slot(unit, key, t, pic):
    """The manifest entry of a tile's picture band: a declared slot, like the reading opener's, so the imagery track can
    put a render in its place (by naming it as the tile's "photo") without touching the generator."""
    url, p, kind = pic
    rel = lambda q: str(q.relative_to(HERE.parent.parent))
    ph = HERE / 'units' / unit / 'tiles' / (key.replace('.', '-') + '.svg')
    return {'id': f'u{unit}{key.split(".")[1]}-tile' if '.' in key else f'u{unit}-{key}-tile', 'page': 'index.html', 'slot': 'unit page tile',
            'kind': 'object', 'subject': t['subject'], 'shot': 'to be written with the scene script', 'must_show': [t['subject']],
            'must_not_show': ['any text or label', 'answer values'], 'givens': [], 'size': [640, 240], 'budget_kb': 32, 'alt': '',
            'crop': 'shown 92 px tall across the whole tile, 300 to 360 px wide: about the middle two thirds of the height is seen, '
                    'and the badge covers the lower left fifth, so the subject sits right of centre',
            'method': 'path-traced', 'script': None, 'script_sha': None,
            'file': rel(p) if kind == 'photo' else None, 'file_sha': hashlib.sha256(p.read_bytes()).hexdigest() if kind == 'photo' else None,
            'placeholder': rel(ph) if ph.exists() else None, 'source': t.get('source', 'generated'), 'review': 'pending',
            'status': 'photo in place' if kind == 'photo' else 'drawn placeholder in place until the render exists'}


def part_tile(pic, no, sym, over, title, q, focus, href, go, icon, kind):
    """The tile of the unit's blueprint or case file, as on the live unit page: picture band, badge, its line, title,
    question (the case file also its first sentence) and one way in."""
    tid = f't-{kind}'
    return (f'''    <div class="card ltile part {kind}">
      {tile_head(pic, no, sym, over)}      <h2 id="{tid}">{title}</h2><p class="q">{q}</p>''' + (f'<p class="focus">{focus}</p>' if focus else '')
            + f'''
      <span class="links" role="group" aria-labelledby="{tid}"><a class="go-part" href="{esc(href)}">{icon}<span>{go}</span></a></span></div>
''')


def tile_head(pic, no, sym, over):
    """The top of a tile, as on the unit pages of Units 1 to 8: the picture band (decorative, so alt=""), the element-style
    badge over its lower edge (the lesson's number over its two-letter symbol), then the line with the lesson and its code."""
    return (f'<img class="photo" src="{pic[0]}" alt="" width="640" height="240" decoding="async">\n'
            f'      <span class="tile" aria-hidden="true"><span class="no">{no}</span><span class="sym">{esc(sym)}</span></span>\n'
            f'      <span class="over">{"".join(f"<span>{x}</span>" for x in over)}</span>\n')


def lesson_css(kit, src, L, recipe):
    """CSS of a lesson's own recipe that is not a kit module: the lesson's reading additions (and a unit's)."""
    mods = dict(re.findall(r"'([\w-]+)':\s*\('css',\s*'([^']+)'", read(kit / 'kit.py')))
    out = []
    for p in json.loads(read(L.dir / 'lesson.json'))[recipe]['css']:
        if p in mods:
            out.append((p, read(kit / 'modules' / mods[p])))
        elif p.startswith('unit:'):
            out.append((p, rp(src / p[5:])))
        else:
            out.append((p, rp(L.dir / p)))
    return out


def page_css(C, kit, src, L):
    """The page's styles. Units 9 to 11: the lesson UI, kit.css and the unit's unit.css. Units 1 to 8 ("legacy") add the
    lesson's own reading stylesheet after kit.css (its tables, figures and model details). A lesson with a missions
    activity gets the activity's stylesheets (the kit's components and missions styles, the unit's and the lesson's)
    scoped to the activity host, and the lesson UI's own class rules fenced out of it (cssscope.py), then act.css."""
    ui = cssscope.mfence(C['ui'], MODEL_KEEP)
    ui = cssscope.fence(ui) if L.acts else ui
    out = [ui, C['kit']]
    if L.cfg.get('legacy'):
        out += [t for p, t in lesson_css(kit, src, L, 'reading') if p not in ('tokens', 'kit-reading', 'book')]
    if C['unit']:
        out.append(C['unit'])
    if L.acts:
        kr = read(kit / 'modules' / 'css' / 'kit-reading.css')
        for p, t in lesson_css(kit, src, L, 'missions'):
            out.append(cssscope.scope(cssscope.drop(t, kr, RESTYLED) if p == 'kit-missions' else t))
        out.append(C['act'])
    return '\n'.join(out)


def presets_for(G, L, body):
    """A model of the reading whose opening state is a mission's answer, and whose numbers the reading's text does not cite,
    opens on another of its own presets (units/<unit>/guards.json "presets": the model's data- attributes, which its code
    reads). Only the reading's model is changed; one that is not there, or already has the attribute, stops the build."""
    for p in (G or {}).get('presets', []):
        if p['lesson'] != f'{L.unit}.{L.no}':
            continue
        tag = f'<div data-sim="{p["model"]}">'
        if body.count(tag) != 1:
            raise SystemExit(f'units/{L.unit}/guards.json: the preset for {p["model"]} needs one {tag} in the reading of {p["lesson"]}, found {body.count(tag)}')
        body = body.replace(tag, f'<div data-sim="{p["model"]}"' + ''.join(f' {k}="{esc(v)}"' for k, v in p['attrs'].items()) + '>')
    return body


def guards_for(G, L, live, js=''):
    """The lesson's guards (units/<unit>/guards.json, read by guard.js): its model guards and its held sentences, with
    guard.js after them, put after app.js. A lesson with none gets nothing, so its page is as before. A guard on a model
    the reading does not have, or a hold on a case or step the missions do not have, stops the build."""
    if not G:
        return ''
    key = f'{L.unit}.{L.no}'
    ms = [g for g in G.get('models', []) if g['lesson'] == key]
    hs = [h for h in G.get('holds', []) if h['lesson'] == key]
    if not ms and not hs:
        return ''
    cases = {c['id']: c for t in live['missions']['tabs'].values() for c in t.get('cases') or []}
    for g in ms:
        if g['model'] not in L.sims:
            raise SystemExit(f'units/{L.unit}/guards.json: guard {g["id"]} names the model {g["model"]}, which the reading of {key} does not have')
    steps = lambda c: [f'n{j + 1}' for j in range(len(c['nums']))] + (['pick'] if c.get('pick') else []) + ['decide']
    for h in hs:
        c = cases.get(h['case'])
        if not c or h['step'] not in steps(c) or h['reveals'] not in steps(c) or steps(c).index(h['reveals']) <= steps(c).index(h['step']):
            raise SystemExit(f'units/{L.unit}/guards.json: the hold on {key} {h["case"]} {h["step"]} names a case or step the missions do not have')
        if h['sentence'] not in json.dumps(c, ensure_ascii=False) and h['sentence'] not in js:
            raise SystemExit(f'units/{L.unit}/guards.json: the held sentence of {key} {h["case"]} {h["step"]} is in neither the case nor the unit\'s messages')
    # the task a guard closes, by the names a student sees (guard.js puts it in the mask's note): the mission's name from
    # "closes", and the activity's task number or the case's number on that mission's path
    tabs, plain = live['missions']['tabs'], lambda t: re.sub(r'<[^>]+>', '', t or '').strip()
    def named(g):
        mis, t = str(g.get('closes', '')).split(' · ')[0].strip(), g.get('task') or {}
        if t.get('act'):
            return f'Solve {mis}, task {t.get("i", 0) + 1} first' if mis and any(v.get('act') for v in tabs.values()) else ''
        hit = [(plain(v.get('title')), [c['id'] for c in v.get('cases') or []].index(t.get('case')) + 1)
               for v in tabs.values() if t.get('case') in [c['id'] for c in v.get('cases') or []]]
        hit = [h for h in hit if h[0] == mis] or (hit if len(hit) == 1 else [])
        return f'Solve {mis or hit[0][0]}, case {hit[0][1]} first' if hit else ''
    for g in ms:
        g['name'] = named(g)
        if not g['name']:
            raise SystemExit(f'units/{L.unit}/guards.json: guard {g["id"]} closes "{g.get("closes")}", a task the missions of {key} do not have')
    data = {'models': [{k: g[k] for k in ('id', 'model', 'readouts', 'task', 'name', 'answer', 'tol', 'unit', 'note') if k in g} for g in ms],
            'holds': [{k: h[k] for k in ('case', 'step', 'sentence', 'reveals')} for h in hs]}
    return 'window.UI2GUARDS=' + json.dumps(data, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/') + ';\n' + read(HERE / 'guard.js')


def page(shell, C, app, kit, src, L, unit_line):
    body = presets_for(C.get('guards'), L, L.reading())
    live = L.live()
    js = code_parts(kit, src, L)
    guard = guards_for(C.get('guards'), L, live, js)
    if guard:
        app = app + '\n' + guard
    css = page_css(C, kit, src, L)
    rail = ''.join(f'<a href="#{i}" data-sec="{i}">{esc(t)}</a>' for i, t in L.rail)
    parts = {'TITLE': esc(f'Lesson {L.LS["ch"]}'), 'CSS': css, 'CH': esc(L.LS['ch']), 'UNITLINE': esc(unit_line), 'NM': str(len(live['missions']['order'])),
             'SLIDES': slides_bar(deck(L.cfg, L.unit, L.no)), 'ICREAD': ICON['read'], 'ICMISSION': ICON['missions'], 'RAIL': rail, 'READ': body, 'KITJS': js.replace('</script', '<\\/script'),
             'LIVE': json.dumps(live, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/'), 'APP': app}
    out = re.sub(r'@@([A-Z]+)@@', lambda m: parts[m.group(1)], shell)
    return mbody(out, L.cfg), live


def mbody(text, cfg):
    """Units 1 to 8: the missions area is also the element the kit's own code watches, <section id="mbody">, as on the
    published missions page. The lessons' and case files' code mounts the models it puts in a case's evidence (and the kit's
    hooks look for their markers) by watching it; without it those models stay empty."""
    if not cfg.get('legacy'):
        return text
    assert text.count('<div id="mCases"></div>') == 1
    return text.replace('<div id="mCases"></div>', '<section id="mbody"><div id="mCases"></div></section>')


# ---------- the case file: one page per unit (decision D7) ----------

ICON_BACK = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>'


class Case(Lesson):
    """The unit's case file, as one page: its briefing and its recommendation are activities (their own code, through the
    activity host), its six evidence files are cases (the case engine). Its source is the case file the kit imported
    (src/casefile/casefile.json and its parts) and the data dump.js read from the published case file."""
    def __init__(self, unit, src, data, cfg, U):
        self.cfg, self.unit, self.U = cfg, unit, U
        self.dir = src / 'casefile'
        self.R = json.loads(read(self.dir / 'casefile.json'))
        self.code = self.R.get('lesson', f'case{unit}')
        self.no = 'case'
        self.D = data['case']
        M = self.D['MISSIONS']
        self.acts = [k for k in M['order'] if M[k].get('mount') or M[k].get('build')]
        self.ext, self.we, self.msims, self.sims = None, {}, [], []
        self.page = 'casefile.html'

    def live(self, code_text):
        M, G = self.D['MISSIONS'], self.D.get('GLOSS') or {}
        tabs = {k: self.tab(k, M[k], self.D.get('PICKS')) for k in M['order']}
        self.ncases = sum(len(t['cases']) for t in tabs.values())
        # glossary terms the case file's text and its own code use (data-t)
        terms = sorted(set(re.findall(r'data-t="([^"]+)"', json.dumps(tabs, ensure_ascii=False).replace('\\"', '"') + code_text)) & set(G))
        case = self.U.get('case') or {}
        out = {'id': f'u{self.unit}-case', 'page': 'case', 'module': self.cfg['slip'], 'items': {}, 'obj': self.D.get('OBJ') or {},
               'gloss': {t: [G[t]['d'], G[t].get('es', '')] for t in terms}, 'vocab': [], 'ag': [], 'we': {},
               'missions': {'order': M['order'], 'tabs': tabs}, 'next': {'href': 'index.html', 'label': f'All lessons of Unit {self.unit}'},
               'kick': f'Unit {self.unit} case file · {case.get("case_title", "")}'}
        if self.cfg.get('legacy'):
            out['legacy'] = self.code
        return out


def case_code(kit, src, C):
    """The case file's code in its own recipe's order: kit modules, the unit's files, the lessons' models it reuses and its
    own code (which holds its data and the briefing's and recommendation's mount), all unchanged. Its glossary parts and
    the kit's missions controller are left out."""
    mods = dict(re.findall(r"'([\w-]+)':\s*\('js',\s*'([^']+)'", read(kit / 'kit.py')))
    parts = [p for p in C.R['js'] if not re.match(r'^(unit:glossary-\d+\.js|missions)$', p)]
    last = max((i for i, p in enumerate(parts) if p in mods), default=-1)
    out = [f'window.U2LESSON="{C.code}";'] if C.cfg.get('legacy') else []
    C.code_files = []
    for i, p in enumerate(parts):
        if p in mods:
            out.append(read(kit / 'modules' / mods[p]))
            if 'U2.fit=fit' in out[-1]:   # the drawing finish for canvases wraps U2.fit before any other module takes it
                out.append(read(HERE / 'finish2d.js'))
            if p == 'view3d':   # the kit's viewer stays word for word; the page runs the one made from it (view3d_plus.py)
                out.append(view3d_plus.plus(read(kit / 'modules' / mods[p])))
        elif p.startswith('unit:'):
            out.append(rp(src / p[5:]))
        elif p.startswith('lessons/'):
            out.append(rp(src / p))
        else:
            out.append(rp(C.dir / p))
        C.code_files.append(p)
        if i == last:
            out.append(read(HERE / 'adapter.js'))
    if read(HERE / 'finish2d.js') not in out:
        raise SystemExit(f'case file of Unit {C.unit}: no kit module defines U2.fit, so finish2d.js has no place (convert.py)')
    own = HERE / 'units' / C.unit / 'unit.js'
    if own.exists():
        out.append(read(own))
    return '\n'.join(out)


def case_page(tpl, C_css, app, kit, src, CF, U):
    js = case_code(kit, src, CF)
    live = CF.live(js)
    kr = read(kit / 'modules' / 'css' / 'kit-reading.css')
    mods = dict(re.findall(r"'([\w-]+)':\s*\('css',\s*'([^']+)'", read(kit / 'kit.py')))
    css = [cssscope.fence(cssscope.mfence(C_css['ui'], MODEL_KEEP)), C_css['kit']] + ([C_css['unit']] if C_css['unit'] else [])
    for p in CF.R['css']:
        t = read(kit / 'modules' / mods[p]) if p in mods else rp(src / p[5:]) if p.startswith('unit:') else rp(src / p) if p.startswith('lessons/') else read(CF.dir / p)
        css.append(cssscope.scope(cssscope.drop(t, kr, RESTYLED) if p == 'kit-missions' else t))
    css.append(C_css['act'])
    case = U.get('case') or {}
    parts = {'TITLE': esc(f'Case file: {case.get("case_title", "")}'), 'CSS': '\n'.join(css), 'CH': esc(f'Case file · {case.get("case_title", "")}'),
             'UNITLINE': esc(U['small']), 'ICBACK': ICON_BACK, 'KITJS': js.replace('</script', '<\\/script'),
             'LIVE': json.dumps(live, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/'), 'APP': app}
    return mbody(re.sub(r'@@([A-Z]+)@@', lambda m: parts[m.group(1)], tpl), CF.cfg), live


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
  <a class="brand" href="../index.html" title="All units">
    <svg class="logo" viewBox="0 0 64 64" aria-hidden="true"><path d="M32,5 L55.38,18.5 L55.38,45.5 L32,59 L8.62,45.5 L8.62,18.5Z" stroke-width="4.6"/><path class="star" d="M32,21.44 L34.73,29.29 L43.03,29.46 L36.41,34.48 L38.82,42.43 L32,37.68 L25.18,42.43 L27.59,34.48 L20.97,29.46 L29.27,29.29Z" stroke-width="1.4"/></svg>
    <div><b>@@UNITLINE@@</b><span>Texas Chemistry</span></div>
  </a>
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
(()=>{try{const t=JSON.parse(localStorage.getItem('ui2:pref:theme'))||JSON.parse(localStorage.getItem('u2:theme'));if(t)document.documentElement.dataset.theme=t}catch(e){}})();
</script>
</body>
</html>
'''


def main():
    ap = argparse.ArgumentParser()
    for a in ('unit', 'src', 'kit', 'data', 'out'):
        ap.add_argument('--' + a, required=True)
    A = ap.parse_args()
    global PUNIT
    PUNIT = A.unit
    src, kit, out = Path(A.src), Path(A.kit), Path(A.out)
    U = json.loads(read(src / 'unit.json'))
    # the kit writes the unit's line into its pages as HTML (Unit 2: "Atomic Structure &amp; Theory"); the new pages escape it
    U['small'] = html.unescape(U['small'])
    # and the case file's title into a quoted script string (Unit 2: "The Sun\'s element"), which the published page shows
    # unescaped ("The Sun's element")
    if (U.get('case') or {}).get('case_title'):
        U['case']['case_title'] = re.sub(r'\\(.)', r'\1', U['case']['case_title'])
    data = json.loads(read(A.data))
    cfg = json.loads(read(HERE / 'units' / A.unit / 'unit.json'))
    own = HERE / 'units' / A.unit / 'unit.css'
    C = {'ui': read(HERE / 'ui.css'), 'kit': read(HERE / 'kit.css'), 'unit': read(own) if own.exists() else '', 'act': read(HERE / 'act.css')}
    gfile = HERE / 'units' / A.unit / 'guards.json'      # mission answers a model would show, and sentences held back (guard.js)
    C['guards'] = json.loads(read(gfile)) if gfile.exists() else None
    css = '\n'.join(x for x in (C['ui'], C['kit'], C['unit']) if x)
    shell, app = read(HERE / 'shell.html'), read(HERE / 'app.js')
    out.mkdir(parents=True, exist_ok=True)
    lessons = [c for c in U['lessons'] if (src / 'lessons' / c / 'reading.html').exists()]
    Ls = {c: Lesson(A.unit, c, src, data, lessons, cfg) for c in lessons}
    cards, manifest, decks, slots = '', [], [], []
    keys = {f'{A.unit}.{c[len(A.unit):]}' for c in lessons}
    unknown = sorted(set(cfg.get('slides') or {}) - keys)
    if unknown:
        raise SystemExit(f'units/{A.unit}/unit.json: slides named for lessons the unit does not have: {", ".join(unknown)}')
    # each tile's badge symbol and the subject of its picture, from the unit's settings ("tiles"), so they can be changed there
    tiles = cfg.get('tiles') or {}
    want = keys | ({'case'} if (U.get('case') or {}).get('case_title') else set())
    bad = sorted(set(tiles) - want - {'blueprint'}) + [f'{k} (no entry)' for k in sorted(want - set(tiles))]
    bad += [f'{k} (symbol {tiles[k].get("sym")!r})' for k in sorted(want & set(tiles)) if not re.fullmatch(r'[A-Z][a-z]{0,2}', tiles[k].get('sym') or '')]
    bad += [f'{k} (no subject)' for k in sorted(want & set(tiles)) if not (tiles[k].get('subject') or '').strip()]
    if bad:
        raise SystemExit(f'units/{A.unit}/unit.json: "tiles" needs one entry per lesson and the case file, each with "sym" and "subject": {", ".join(bad)}')
    index_css = css + '\n' + read(HERE / 'index.css')
    for c in lessons:
        L = Ls[c]
        L.all = Ls
        text, live = page(shell, C, app, kit, src, L, U['small'])
        assert '@@' not in re.sub(r'<script>.*?</script>', '', text, flags=re.S), 'a placeholder was left in the page'
        text = head(text, f'{U["small"]}, Lesson {A.unit}.{L.no}: a reading with interactive models and worked examples, then missions.')
        (out / L.page).write_text(text, encoding='utf8')
        n = L.counts
        sims = sorted(set(L.sims + L.msims))
        # a lesson's tile, as on the unit pages of Units 1 to 8: picture band, badge, the lesson and its TEKS code, title and
        # question, then the footer: Reading, Slides and Missions, one row across the bottom of the tile. The tile is not a
        # link itself, so no link sits inside another. data-secs and data-cases are for the hub (hub.py), which counts a
        # unit's sections and mission cases from them.
        key = f'{A.unit}.{L.no}'
        href, tid, t, pic, codes = deck(cfg, A.unit, L.no), f't-{A.unit}-{L.no}', tiles[key], picture(A.unit, key, tiles[key]), lesson_codes(L)
        slides = (f'<a class="go-slides" href="{esc(href)}">{ICON["slides"]}<span>Slides</span></a>' if href
                  else f'<a class="go-slides" aria-disabled="true" title="Slides unavailable">{ICON["slides"]}<span>Slides</span></a>')
        if href:
            decks.append(href)
        cards += f'''    <div class="card ltile" data-secs="{n['sections']}" data-cases="{L.ncases}">
      {tile_head(pic, key, t['sym'], [f'Lesson {key}'] + ([' · '.join(codes)] if codes else []))}      <h2 id="{tid}">{L.h1}</h2><p class="q">{esc(L.dq)}</p>
      <span class="links" role="group" aria-labelledby="{tid}"><a class="go-read" href="{L.page}#read">{ICON["read"]}<span>Reading</span></a>{slides}<a class="go-miss" href="{L.page}#mission">{ICON["missions"]}<span>Missions</span></a></span></div>
'''
        slots.append(tile_slot(A.unit, key, t, pic))
        manifest.append({'id': f'u{A.unit}{L.no}-opener', 'page': L.page, 'slot': 'reading opener', 'kind': 'object', 'subject': L.illo.get('subject', L.illo['alt'].replace('Illustration: ', '')),
                         'shot': 'to be written with the scene script', 'must_show': [L.illo['caption']], 'must_not_show': ['answer values', 'any text not given in the lesson'],
                         'givens': [], 'size': [1520, 760], 'budget_kb': 90, 'alt': L.illo['alt'].replace('Illustration: ', ''), 'method': 'path-traced', 'script': L.illo.get('script'), 'script_sha': None,
                         'file': L.illo.get('file'), 'file_sha': None, 'source': 'generated', 'review': 'pending',
                         'status': 'render in place, awaiting review' if L.illo.get('file') else 'redrawn in SVG (' + L.illo['redraw'] + '), in place' if L.illo.get('redraw') else 'drawing in place'})
        words = len(norm(BeautifulSoup(re.search(r'<article>(.*?)<nav class="pager"', text, re.S).group(1), 'html.parser').get_text()).split())
        print(f'lesson {A.unit}.{L.no}: {n["sections"]} sections, {words} words, {n["worked examples"]} worked examples, {n["checks"]} checks, models {", ".join(sims)}, '
              f'{L.ncases} mission cases, {len(text) // 1024} KB')
    case = U.get('case') or {}
    cpage = None
    if case.get('case_title') and (src / 'casefile' / 'casefile.json').exists() and 'case' in data:
        # the case file, one page (D7): written next to the lessons, and its tile, as on the live unit page
        CF = Case(A.unit, src, data, cfg, U)
        text, clive = case_page(read(HERE / 'case.html'), C, app, kit, src, CF, U)
        assert '@@' not in re.sub(r'<script>.*?</script>', '', text, flags=re.S), 'a placeholder was left in the case file'
        text = head(text, f'{U["small"]}: the case file, {case["case_title"]}.')
        (out / CF.page).write_text(text, encoding='utf8')
        cpage = CF
        print(f'case file: {", ".join(MIS["title"] for MIS in clive["missions"]["tabs"].values())}; {CF.ncases} evidence cases, '
              f'{len(CF.acts)} activities, {len(text) // 1024} KB')
        t = tiles['case']
        pic = picture(A.unit, 'case', t)
        lv = t.get('live') or {}
        cards += part_tile(pic, 'Case', t['sym'], lv.get('over') or ['Case file'], lv.get('title') or esc(case['case_title']), lv.get('q') or esc(case.get('case_q', '')),
                           lv.get('focus'), CF.page, lv.get('go') or 'Open the case file', ICON['case'], 'case')
        slots.append(tile_slot(A.unit, 'case', t, pic))
    elif case.get('case_title'):     # planned, as Unit 8 shows a part not ready yet; the source names no TEKS code for it
        pic = picture(A.unit, 'case', tiles['case'])
        cards += f'''    <div class="card ltile planned">
      {tile_head(pic, 'Case', tiles['case']['sym'], ['Case file'])}      <h2>{esc(case['case_title'])}</h2><p class="q">{esc(case.get('case_q', ''))}</p>
      <p class="soon">Not staged yet. Planned for the unit's second phase.</p></div>
'''
        slots.append(tile_slot(A.unit, 'case', tiles['case'], pic))
    for c in cfg.get('copy') or []:     # files a unit not on the site yet brings along, as they are (Unit 8's blueprint)
        f = kit.parent.parent / c
        if not f.exists():
            raise SystemExit(f'units/{A.unit}/unit.json: "copy" names {c}, which is not in the source')
        (out / f.name).write_bytes(f.read_bytes())
        print(f'copied {c} as it is ({f.stat().st_size // 1024} KB)')
    if 'blueprint' in tiles:
        # the teacher blueprint, first, as on the unit pages before: the file next to the pages (Units 1 to 7 have had
        # theirs in the unit's folder all along; Unit 8 copies its blueprint there, "copy" in its settings)
        t = tiles['blueprint']
        lv = t.get('live') or {}
        href = cfg.get('blueprint') or 'blueprint.html'
        if not re.match(r'^[a-z]+:|^/', href) and not (out / href).exists():
            print(f'note: the blueprint {href} is not there from {out}')
        pic = picture(A.unit, 'blueprint', t)
        cards = part_tile(pic, 'Plan', t['sym'], lv.get('over') or ['For teachers', 'Unit plan'], lv.get('title') or 'Blueprint', lv.get('q') or '', None, href,
                          lv.get('go') or 'Open the blueprint', ICON['plan'], 'blueprint') + cards
        slots.insert(0, tile_slot(A.unit, 'blueprint', t, pic))
    for h in decks:     # a deck given as a path should be there once the pages are published; a missing one is reported
        if not re.match(r'^[a-z]+:|^/', h) and not (out / h.split('#')[0]).exists():
            print(f'note: the slide deck {h} is not next to the pages in {out}; the Slides link will not open until it is')
    name = U['small'].split(' · ', 1)[-1]
    parts = {'TITLE': esc(U['small']), 'CSS': index_css, 'UNITLINE': esc(U['small']), 'KICK': f'Unit {A.unit}', 'H1': esc(name),
             'LEAD': f'{plural(len(lessons), "lesson")}. Each one has a reading with models and worked examples, then missions with one case and one task on screen at a time.', 'CARDS': cards}
    (out / 'index.html').write_text(head(re.sub(r'@@([A-Z0-9]+)@@', lambda m: parts[m.group(1)], INDEX),
                                         f'{U["small"]}: readings, slide decks, missions and the case file.'), encoding='utf8')
    (out / 'image-manifest.json').write_text(json.dumps(manifest + slots, ensure_ascii=False, indent=1) + '\n', encoding='utf8')
    print(f'wrote {len(lessons)} lesson pages, index.html and image-manifest.json to {out}; tile pictures: '
          + ', '.join(f"{x['id']} {'photo' if x['file'] else 'placeholder'}" for x in slots))


if __name__ == '__main__':
    main()
    _n = patches.check(PUNIT)
    if _n:
        print(f'{_n} declared replacements in the unit\'s model code (patches.py)')
