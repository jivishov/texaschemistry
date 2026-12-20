"""Unit 4's own reading blocks, asked only about a block the shared converter does not know.

  div.nameparts   4.2's picture of a Stock name, iron(III) chloride: the name's parts, each with its meaning, and the formula
                  they give. Copied as written, with its own class, role and screen-reader label (the lesson's reading
                  styles draw it), in a card.
"""


def block(lesson, nodes, i, sid, depth):
    T = lesson.tools
    b = nodes[i]
    cls = b.get('class') or []
    if b.name == 'div' and 'nameparts' in cls:
        attrs = ''.join(f' {k}="{T.esc(" ".join(v) if isinstance(v, list) else v)}"' for k, v in b.attrs.items())
        return f'      <div class="card box"><div{attrs}>{T.inner(b)}</div></div>\n', 1
    return None
