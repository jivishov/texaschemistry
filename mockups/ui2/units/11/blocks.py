"""Unit 11's own reading block types. convert.py asks block(lesson, nodes, i, sid, depth) only about a block it does not
know; the answer is (html, how many nodes it used) or None.

  p.label + [data-sim]      a model with a label and no prompt line (11.1 "Three ways off the band")
  p.u11eq                   a nuclear equation on its own line; its nuclide symbols are drawn by the unit's renderIso
  p.label + table.sum       a table with a label of its own (11.2 "What each decay does to the nucleus")
  figure.stm                a drawing inside a section (11.3 decay curve); not an opener picture, so nothing is pending
"""
import re


def _raw_figures(lesson):
    """The figures of the reading as written in the source: the parser would change the case of SVG names."""
    src = (lesson.dir / 'reading.html').read_text(encoding='utf8')
    return re.findall(r'<figure class="stm">\s*(<svg.*?</svg>)', src, re.S)


def block(lesson, nodes, i, sid, depth):
    T = lesson.tools
    b = nodes[i]
    cls = b.get('class') or []
    nxt = nodes[i + 1] if i + 1 < len(nodes) else None
    if 'label' in cls and nxt is not None and nxt.get('data-sim'):
        return lesson.sim_card(nxt, T.inner(b)), 2
    if b.name == 'p' and 'u11eq' in cls:
        return f'      <p class="u11eq">{T.inner(b)}</p>\n', 1
    if 'label' in cls and nxt is not None and nxt.name == 'table' and 'sum' in (nxt.get('class') or []):
        return f'      <div class="tw"><table class="dt"><caption>{T.inner(b)}</caption>' + T.inner(nxt) + '</table></div>\n', 2
    if b.name == 'figure' and 'stm' in cls:
        all_ = lesson.soup.select('figure.stm')
        k = next((j for j, f in enumerate(all_) if f is b), None)
        figs = _raw_figures(lesson)
        assert k is not None and len(figs) == len(all_), f'lesson {lesson.code}: cannot match the figure in {sid}'
        cap = b.select_one('figcaption')
        return f'      <figure class="illo u11fig"><span class="im">{figs[k]}</span><figcaption>{T.inner(cap)}</figcaption></figure>\n', 1
    return None
