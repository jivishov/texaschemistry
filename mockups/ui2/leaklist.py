"""The teacher's list of mission answers that a model of the reading shows, written from the data the gate reads:
     python3 leaklist.py UNIT ...        writes units/<UNIT>/answers-shown.md from answers-shown.json and guards.json
answers-shown.json holds every match the scan finds with the guards off (leaks.js), each classified (read off, give-away,
coincidence) and, for a give-away, how it is closed (a guard, a preset) or why it stays (residual). guards.json holds
the guards, the presets and the held sentences. The build's gate (leaks.js --gate) checks the page against both."""
import json, sys, re
from pathlib import Path
from collections import OrderedDict

HERE = Path(__file__).resolve().parent
CLOSED = {'guard': 'guard', 'preset': 'preset', 'residual': 'residual', None: ''}


def num(v):
    if isinstance(v, (int, float)):
        s = f'{v:.4g}' if abs(v) < 1e5 else f'{v:,.0f}'
        return s.replace('e', ' × 10^')
    return str(v)


def where(m):
    r = m['readout']
    if r == '*':
        return f'`{m["model"]}` any readout (its particles move)'
    if r in ('other', 'canvas text', 'svg text', 'input'):
        r = {'other': 'its text', 'canvas text': 'its drawing (canvas)', 'svg text': 'its drawing (svg)', 'input': 'a number box'}[r]
    elif re.match(r'^[a-z0-9]+(\.[\w-]+)?$', r):
        r = {'p.say': 'its message line', 'p.simnote': 'its source note', 'td': 'its table', 'button': 'a button', 'option': 'a list option'}.get(r, f'`{r}`')
    else:
        r = f'readout "{r}"'
    return f'`{m["model"]}` {r}'


def main(unit):
    U = HERE / 'units' / str(unit)
    D = json.loads((U / 'answers-shown.json').read_text())
    G = json.loads((U / 'guards.json').read_text()) if (U / 'guards.json').exists() else {}
    gid = {(g['lesson'], g['closes']): g for g in G.get('models', [])}
    ms = D['matches']
    units = {(m['lesson'], m['task']): m['unit'] for m in ms}
    val = lambda a, u: f'{num(a)} {u}'.strip()
    notes = D.get('notes', {})
    # one row per task, class, closure and reason
    rows = OrderedDict()
    for m in ms:
        k = (m['lesson'], m['task'], m['class'], m['closed'], m['why'])
        r = rows.setdefault(k, {'m': m, 'where': [], 'shown': [], 'first': set(), 'hand': False})
        r['where'].append(where(m)); r['shown'].append(m['shown'].split(';')[0]); r['first'].add(m.get('first') or '')
        r['hand'] |= m.get('found') == 'by hand'
    order = lambda k: (int(k[0].split('.')[1]), k[1])
    out = [f'# Unit {unit}: mission answers that a model of the reading shows', '',
           'Decision (taken in the teacher\'s place; it replaces D5, "carried over unchanged, list only"): every mission question',
           'stays as it is. A model of the reading does not show a mission\'s answer while the student has not solved that task.',
           'The fix is display only and lives in the lesson page (guard.js, with this unit\'s `guards.json`): no question, given',
           'value, answer, tolerance, reading text or model code is changed.', '',
           'How the list is made: `leaks.js` drives every model of the lesson\'s reading the way a student can (each button, each',
           'list option, each slider to its ends and between, then each number the lesson\'s missions give dialed in) with the',
           'guards off, and compares every number the model shows (readouts, text, number boxes, and the text it draws into a',
           'canvas or svg) with every number answer of the missions. A match: the answer would be accepted, and the two are one',
           'number to the coarser of their precisions. Whole numbers under 10 are left out. The data is `answers-shown.json`; this',
           'page is written from it (`leaklist.py`). The build fails when a match is not classified there, or when a closed one',
           'is still on screen (`leaks.js --gate`, run by `build.sh`).', '',
           'Classes: **read off** the task sends the student to the model on purpose; **give-away** the model shows the value the',
           'task asks the student to work out; **coincidence** the same digits, a different quantity. Closed: **guard** the',
           'readout (and any canvas label) shows a note in place of the number until that task is solved, naming the task',
           '("Solve Launch day, task 3 first") where that fits on one line, else "Solve the mission first" with the name as its tooltip;',
           '**preset** the model opens on another of its own presets; **residual** left as it is, reason given.', '']
    out += ['| Lesson | Models driven | Numbers shown | Number answers | Matched |', '|---|---|---|---|---|']
    for L, v in sorted(D['lessons'].items(), key=lambda x: int(x[0].split('.')[1])):
        out.append(f'| {v["title"]} | {v["models"]} | {v["numbers"]} | {v["answers"]} | {v["matched"]} |')
    out += ['', '| Lesson | Task | Answer | Shown by | First sort | Class | Closed |', '|---|---|---|---|---|---|---|']
    for k in sorted(rows, key=order):
        r = rows[k]; m = r['m']
        g = gid.get((m['lesson'], m['task'])) if m['closed'] == 'guard' else None
        closed = {'guard': f'guard `{g["id"]}`' if g else 'guard', 'preset': 'preset', 'residual': 'residual', None: 'not needed'}[m['closed']]
        shown = '; '.join(dict.fromkeys(f'{w}, {s}' for w, s in zip(r['where'], r['shown'])))
        first = ', '.join(sorted(f for f in r['first'] if f)) or ('found by hand' if r['hand'] else '')
        cls = f'**{m["class"]}**: {m["why"]}'
        out.append(f'| {m["lesson"]} | {m["task"]} | {val(m["answer"], m["unit"])} | {shown} | {first} | {cls} | {closed} |')
    # the guards
    if G.get('models') or G.get('presets'):
        out += ['', '## Closed', '', '| Guard | Lesson | Model | Masks | Until solved |', '|---|---|---|---|---|']
        for g in G.get('models', []):
            ro = ', '.join(f'readout "{x["ro"]}"' if 'ro' in x else f'`{x["sel"]}`' for x in g['readouts']) or 'its canvas text only'
            t = g['task']; until = f'case {t["case"]} task {t["num"] + 1}' if 'case' in t else f'activity task {t["i"] + 1} (`{t["act"]}`)'
            out.append(f'| `{g["id"]}` | {g["lesson"]} | `{g["model"]}` | {ro}, and any number it draws into its canvas, when it shows {val(g["answer"], units.get((g["lesson"], g["closes"]), ""))} | {until} ({g["closes"]}) |')
        for p in G.get('presets', []):
            out.append(f'| preset | {p["lesson"]} | `{p["model"]}` | opens with {", ".join(f"{k}={v}" for k, v in p["attrs"].items())}: {p["why"]} | always |')
    if G.get('holds'):
        out += ['', '## Held sentences', '',
                'A wrong-answer message of an earlier step that states the key of a later step. While the earlier step is on screen',
                'and the later one is unsolved, that one sentence is not shown (guard.js, span.ui2held); the rest of the message is.',
                'Since the earlier step always comes first, the sentence is in effect held for the case\'s first run.', '',
                '| Lesson | Case | Step | Sentence held | Until | Why |', '|---|---|---|---|---|---|']
        for h in G['holds']:
            out.append(f'| {h["lesson"]} | {h["case"]} | {h["step"]} | {h["sentence"]} | {h["reveals"]} is solved | {h.get("why", "")} |')
    # residual, in plain words
    res = [rows[k] for k in sorted(rows, key=order) if k[3] == 'residual']
    out += ['', '## Residual', '']
    if res:
        out.append('Give-aways left as they are, each with its reason. Most often the reading\'s own text states the value, so a guard would close nothing.')
        out.append('')
        for r in res:
            m = r['m']; out.append(f'- {m["lesson"]} {m["task"]} ({val(m["answer"], m["unit"])}): {m["why"]}.')
    if notes.get('residual'):
        if res: out.append('')
        out.append('Also left as they are:' if res else 'Left as they are:'); out.append('')
        out += [f'- {n}' for n in notes['residual']]
    if not res and not notes.get('residual'):
        out.append('None.')
    if notes.get('also'):
        out += ['', '## Masked with it', '', 'The match rule compares numbers of the same quantity, so a guard also masks another state of the same model that shows the same value. Accepted:', '']
        out += [f'- {n}' for n in notes['also']]
    # in short
    c = lambda f: sum(1 for m in ms if f(m))
    out += ['', f'## Unit {unit} in short', '',
            f'{len(ms)} matches (one per task, model and place it shows the number): {c(lambda m: m["class"] == "give-away")} give-away, '
            f'{c(lambda m: m["class"] == "read off")} read off, {c(lambda m: m["class"] == "coincidence")} coincidence. Of the give-aways, '
            f'{c(lambda m: m["closed"] == "guard")} closed by {len(G.get("models", []))} guard{"" if len(G.get("models", [])) == 1 else "s"}, {c(lambda m: m["closed"] == "preset")} by a preset, '
            f'{c(lambda m: m["closed"] == "residual")} residual.'
            + (f' {len(G["holds"])} sentences held.' if G.get('holds') else '')]
    (U / 'answers-shown.md').write_text('\n'.join(out) + '\n')
    print(f'units/{unit}/answers-shown.md: {len(rows)} rows from {len(ms)} matches')


if __name__ == '__main__':
    for u in sys.argv[1:] or [p.name for p in (HERE / 'units').iterdir() if (p / 'answers-shown.json').exists()]:
        main(u)
