#!/usr/bin/env python3
"""Write mockups/index.html: one card per unit that has been built in the new lesson UI.

  python3 mockups/ui2/hub.py                  # every built unit
  python3 mockups/ui2/hub.py --units 5-11     # only these (a hub for the units of one commit)

It reads each mockups/unit<N>/index.html (the unit's name and its lesson cards) and uses the unit page's own frame and
styles, so the hub needs no styles of its own.
"""
import re, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import convert  # noqa: E402  (the unit page template and helpers)

MOCK = HERE.parent
plural = convert.plural


def which(ns, many, one, sep=''):
    """'Units 1 and 3 to 7 from their published pages' for the unit numbers ns; '' for none"""
    if not ns:
        return ''
    runs, start = [], ns[0]
    for a, b in zip(ns, ns[1:] + [None]):
        if b != a + 1:
            runs.append(str(start) if start == a else f'{start} to {a}'); start = b
    names = runs[0] if len(runs) == 1 else ', '.join(runs[:-1]) + ' and ' + runs[-1]
    return f'{sep}{"Units" if len(ns) > 1 else "Unit"} {names} {many if len(ns) > 1 else one}'


def main():
    cards = ''
    units = sorted((int(p.name[4:]), p) for p in MOCK.glob('unit*') if p.name[4:].isdigit() and (p / 'index.html').exists())
    if '--units' in sys.argv:
        want = set()
        for part in sys.argv[sys.argv.index('--units') + 1].split(','):
            a, _, b = part.partition('-')
            want.update(range(int(a), int(b or a) + 1))
        units = [u for u in units if u[0] in want]
    for n, p in units:
        s = (p / 'index.html').read_text(encoding='utf8')
        name = re.search(r'<main class="unitpage">.*?<h1>(.*?)</h1>', s, re.S).group(1)
        lessons = re.findall(r'<div class="card ltile" data-secs="(\d+)" data-cases="(\d+)">', s)
        has_case = 'class="card ltile part case"' in s
        assert lessons, f'{p.name}/index.html: no lesson tiles found'
        titles = re.findall(r'<h2 id="t-[\d-]+">(.*?)</h2>', s)
        secs, cases = sum(int(a) for a, _ in lessons), sum(int(b) for _, b in lessons)
        cards += f'''    <a class="card lcard" href="{p.name}/index.html">
      <span class="no">Unit {n}</span><h2>{name}</h2><p>{"; ".join(titles)}.</p>
      <span class="cnt"><span>{plural(len(lessons), "lesson")}</span><span>{plural(secs, "section")}</span><span>{plural(cases, "mission case")}</span>{"<span>case file</span>" if has_case else ""}</span></a>
'''
    if (MOCK / 'lesson-ui-mock.html').exists():
        cards += '''    <a class="card lcard" href="lesson-ui-mock.html">
      <span class="no">First mock</span><h2>Lesson 7.5 with its case file</h2><p>The hand-built proposal the unit pages grew from, with its case file as a lesson tab (the built units have one case file page each).</p>
      <span class="cnt"><span>1 lesson</span><span>3 missions</span><span>6 case files</span></span></a>
'''
    css = '\n'.join(convert.read(HERE / f) for f in ('ui.css', 'kit.css', 'index.css'))
    parts = {'TITLE': 'Texas Chemistry in the new lesson UI', 'CSS': css, 'UNITLINE': 'New lesson UI', 'KICK': 'Preview',
             'H1': 'Units in the new lesson UI', 'CARDS': cards,
             'LEAD': f'{plural(len(units), "unit")} built from the lessons\' own sources: {which([n for n, _ in units if n <= 7], "from their published pages", "from its published pages")}{which([n for n, _ in units if n == 8], "", "from its kit source", ", ")}{which([n for n, _ in units if n >= 9], "from their staged sources", "from its staged source", ", ")}. The text, answers and models are the lessons\' own; the frame, the controls and the task flow are new.'}
    out = re.sub(r'@@([A-Z0-9]+)@@', lambda m: parts[m.group(1)], convert.INDEX)
    (MOCK / 'index.html').write_text(out, encoding='utf8')
    print(f'wrote {MOCK / "index.html"} with {len(units)} units')


if __name__ == '__main__':
    main()
