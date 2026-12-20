"""Unit 10's own reading blocks, asked only about a block the shared converter does not know.

  ol.steps outside a worked example   the procedure of the 10.3 student investigation: one row per step, its key word first
  p.eqn                               a thermochemical equation on its own line (10.5)
  p.label, then a model               a model with a label and no prompt line (10.5, the Honors model after the Honors box)
  p.label, then anything else         a label that heads the paragraphs after it (10.3, "Record in your notebook", "Analyze")
"""


def block(lesson, nodes, i, sid, depth):
    T = lesson.tools
    b = nodes[i]
    cls = b.get('class') or []
    nxt = nodes[i + 1] if i + 1 < len(nodes) else None
    if b.name == 'ol' and 'steps' in cls:
        rows = ''
        for n, li in enumerate(b.find_all('li', recursive=False), 1):
            k = li.select_one(':scope > .k')
            spans = li.find_all('span', recursive=False)
            assert k is not None and len(spans) == 2, f'lesson {lesson.code}: a step needs its key word and its text'
            rows += f'<li><span class="n">{n}</span><b>{T.inner(k)}</b><span>{T.inner(spans[1])}</span></li>'
        return f'      <ol class="card u10steps">{rows}</ol>\n', 1
    if b.name == 'p' and 'eqn' in cls:
        return f'      <p class="u10eqn">{T.inner(b)}</p>\n', 1
    if b.name == 'p' and 'label' in cls:
        if nxt is not None and nxt.get('data-sim'):
            return lesson.sim_card(nxt, T.inner(b)), 2
        return f'      <p class="kick keep u10lab">{T.inner(b)}</p>\n', 1
    return None
