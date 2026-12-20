"""Unit 1's own reading blocks, asked only about a block the shared converter does not know.

  p.label, then ol.starters   1.6's "Respectful sentence starters": a label and a numbered list, kept as a card with the
                              label as its heading and the list in the review's own style (ui.css .starters)
"""


def block(lesson, nodes, i, sid, depth):
    T = lesson.tools
    b = nodes[i]
    nxt = nodes[i + 1] if i + 1 < len(nodes) else None
    if (b.name == 'p' and 'label' in (b.get('class') or []) and nxt is not None and nxt.name == 'ol'
            and 'starters' in (nxt.get('class') or [])):
        items = ''.join(f'<li>{T.inner(li)}</li>' for li in nxt.find_all('li', recursive=False))
        return f'      <div class="card box"><div class="kick">{T.inner(b)}</div><ol class="starters">{items}</ol></div>\n', 2
    return None
