"""Unit 7's own reading blocks, asked only about a block the shared converter does not know.

  ol.u71post   the five postulates of the kinetic molecular theory, quoted from OpenStax (7.1): a numbered list, kept as
               it is, with the lesson's own class
"""


def block(lesson, nodes, i, sid, depth):
    T = lesson.tools
    b = nodes[i]
    if b.name == 'ol' and 'u71post' in (b.get('class') or []):
        return '      <ol class="card u71post">' + ''.join(f'<li>{T.inner(li)}</li>' for li in b.find_all('li', recursive=False)) + '</ol>\n', 1
    return None
