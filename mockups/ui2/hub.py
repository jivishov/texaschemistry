#!/usr/bin/env python3
"""Write mockups/index.html: one card per unit that has been built in the new lesson UI.

  python3 mockups/ui2/hub.py                  # every built unit
  python3 mockups/ui2/hub.py --units 5-11     # only these (a hub for the units of one commit)

It reads each mockups/unit<N>/index.html (the unit's name and its lesson tiles) and, for each unit's picture, badge, TEKS
line and question, the tile of that unit on the published front page (index.html at the repository's root, all eleven
units). It uses the unit page's own frame and tile styles.
"""
import re, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import convert  # noqa: E402  (the unit page template and helpers)

MOCK = HERE.parent
plural = convert.plural


ARROW = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4.5 12h14.5M13 6l6 6-6 6"/></svg>'


def front():
    """{unit number: its tile on the published front page} with photo (the img tag's src), no, sym, teks, q"""
    s = (MOCK.parent / 'index.html').read_text(encoding='utf8')
    tiles = {}
    for m in re.finditer(r'<li><(?:a|div) class="unit[^"]*"[^>]*>(.*?)</(?:a|div)></li>', s, re.S):
        t = m.group(1)
        g = lambda pat: re.search(pat, t, re.S).group(1)
        n = int(g(r'<span class="over"><span>Unit (\d+)</span>'))
        tiles[n] = {'photo': g(r'<img class="photo" src="([^"]+)"'), 'no': g(r'<span class="no">(.*?)</span>'), 'sym': g(r'<span class="sym">(.*?)</span>'),
                    'teks': g(r'<span class="over"><span>Unit \d+</span><span>(.*?)</span>'), 'q': g(r'<span class="q">(.*?)</span>')}
    return tiles


def main():
    cards = ''
    units = sorted((int(p.name[4:]), p) for p in MOCK.glob('unit*') if p.name[4:].isdigit() and (p / 'index.html').exists())
    if '--units' in sys.argv:
        want = set()
        for part in sys.argv[sys.argv.index('--units') + 1].split(','):
            a, _, b = part.partition('-')
            want.update(range(int(a), int(b or a) + 1))
        units = [u for u in units if u[0] in want]
    tiles = front()
    for n, p in units:
        s = (p / 'index.html').read_text(encoding='utf8')
        name = re.search(r'<main class="unitpage">.*?<h1>(.*?)</h1>', s, re.S).group(1)
        lessons = re.findall(r'<div class="card ltile" data-secs="(\d+)" data-cases="(\d+)">', s)
        has_case = 'class="card ltile part case"' in s
        assert lessons, f'{p.name}/index.html: no lesson tiles found'
        assert n in tiles, f'the published front page has no tile for Unit {n}'
        t = tiles[n]
        cards += f'''    <a class="card ltile" href="{p.name}/index.html" aria-labelledby="u-{n}">
      <img class="photo" src="{t["photo"]}" alt="" width="640" height="240" decoding="async">
      <span class="tile" aria-hidden="true"><span class="no">{t["no"]}</span><span class="sym">{t["sym"]}</span></span>
      <span class="over"><span>Unit {n}</span><span>{t["teks"]}</span></span>
      <h2 id="u-{n}">{name}</h2><p class="q">{t["q"]}</p>
      <span class="foot"><span>{plural(len(lessons), "lesson")}{" · case file" if has_case else ""}</span><span class="open">Open unit{ARROW}</span></span></a>
'''
    css = '\n'.join(convert.read(HERE / f) for f in ('ui.css', 'kit.css', 'index.css'))
    parts = {'TITLE': 'Texas Chemistry · new lesson design', 'CSS': css, 'UNITLINE': 'Course map', 'KICK': f'Preview · {plural(len(units), "unit")}',
             'H1': 'Chemistry, unit by unit', 'CARDS': cards,
             'LEAD': 'A preview of the new lesson design. Open a unit to see its lessons, missions and case file.'}
    out = re.sub(r'@@([A-Z0-9]+)@@', lambda m: parts[m.group(1)], convert.INDEX)
    (MOCK / 'index.html').write_text(out, encoding='utf8')
    print(f'wrote {MOCK / "index.html"} with {len(units)} units')


if __name__ == '__main__':
    main()
