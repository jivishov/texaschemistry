"""Unit 2's own reading blocks, asked only about a block the shared converter does not know.

  h3                    a heading inside a section (each spread that continues a section starts with one), as written
  ol.laws               2.1's three mass laws: each law's name, who stated it and when, and its statement, which has a
                        simpler version (span.dual). Kept as a numbered list with the lesson's own class
  ol.post               2.1's postulates of Dalton (with their examples, span.ex) and of Bohr: a numbered list, as written
  p.label, then ol.post 2.3's "Check every answer three ways": the label heads its list, in a card
  ul.obs                observations and uses (2.1 to 2.4): a list, as written; an item's statement with a simpler version
                        (span.dual) keeps both
  blockquote            2.1's quotation of Rutherford, as written
  div.checkpair         2.3's notebook task (its label and prompt) in a card, as a key box is
  div.swatch            2.5's pigments: a list of colour samples with their names, copied as written with its role and
                        screen-reader label (the lesson's reading styles draw it), in a card
  p.do, then a model    2.4's calculator: the prompt line goes with the model, as the label and prompt of other models do
  p.label               any other label ("Worked examples · ...") heads the blocks after it, as written

A statement with a simpler version is written as one span that holds the standard text, with the simpler text in its
data-simple attribute: the page's simpler-language switch swaps every [data-simple] element (app.js), as it does the
dual paragraphs.
"""
import copy

from bs4 import BeautifulSoup, NavigableString, Tag


def rich(T, el):
    """Inner HTML of el, each span.dual in it written as one span with its simpler version in data-simple."""
    out = []
    for ch in list(el.children):
        if isinstance(ch, Tag) and ch.name == 'span' and 'dual' in (ch.get('class') or []):
            std, sim = ch.select_one(':scope > .std'), ch.select_one(':scope > .sim')
            assert std is not None and sim is not None, 'a dual statement needs both versions: ' + str(ch)[:120]
            out.append(f'<span class="dual" data-simple="{T.esc(T.inner(sim))}">{T.inner(std)}</span>')
        else:
            w = BeautifulSoup('<div></div>', 'html.parser').div
            w.append(copy.copy(ch))
            h = T.inner(w)
            # inner() trims; a text node keeps its spaces at either end ("Some were " before a term button)
            if isinstance(ch, NavigableString):
                h = (' ' if ch[:1].isspace() else '') + h + (' ' if ch[-1:].isspace() and h else '')
            out.append(h)
    return ''.join(out).strip()


def items(T, lst):
    return ''.join(f'<li>{rich(T, li)}</li>' for li in lst.find_all('li', recursive=False))


def block(lesson, nodes, i, sid, depth):
    T = lesson.tools
    b = nodes[i]
    cls = b.get('class') or []
    nxt = nodes[i + 1] if i + 1 < len(nodes) else None
    if b.name == 'h3':
        return f'      <h3 class="u2h3">{T.inner(b)}</h3>\n', 1
    if b.name == 'ol' and ('laws' in cls or 'post' in cls):
        return f'      <ol class="u2list {" ".join(cls)}">{items(T, b)}</ol>\n', 1
    if b.name == 'ul' and 'obs' in cls:
        return f'      <ul class="u2list obs">{items(T, b)}</ul>\n', 1
    if b.name == 'blockquote':
        return f'      <blockquote class="u2quote">{T.inner(b)}</blockquote>\n', 1
    if b.name == 'div' and 'checkpair' in cls:
        ps = b.find_all('p', recursive=False)
        assert [p.get('class') for p in ps] == [['label'], ['do']], f'lesson {lesson.code}: unexpected notebook task'
        return f'      <div class="card box u2task"><div class="kick">{T.inner(ps[0])}</div><p>{T.inner(ps[1])}</p></div>\n', 1
    if b.name == 'div' and 'swatch' in cls:
        attrs = ''.join(f' {k}="{T.esc(" ".join(v) if isinstance(v, list) else v)}"' for k, v in b.attrs.items())
        return f'      <div class="card box"><div{attrs}>{T.inner(b)}</div></div>\n', 1
    if b.name == 'p' and 'do' in cls and nxt is not None and nxt.get('data-sim'):
        return lesson.sim_card(nxt, 'Model', T.inner(b)), 2
    if b.name == 'p' and 'label' in cls and not (nxt is not None and nxt.get('data-sim')):     # a model's label: the shared converter's
        if nxt is not None and nxt.name == 'ol' and 'post' in (nxt.get('class') or []):
            return f'      <div class="card box"><div class="kick">{T.inner(b)}</div><ol class="u2list post">{items(T, nxt)}</ol></div>\n', 2
        return f'      <p class="kick keep u2lab">{T.inner(b)}</p>\n', 1
    return None
