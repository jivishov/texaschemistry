# Writes (or rewrites) the Lesson 9.2 entry of registry.json, the last entry of "decks", in the file's own compact style; the other
# entries' text is left byte for byte. The mentions come from slides.html (every "slide N" in the frames' notes, the slide notes and
# the slide text, the rate slide excepted, as audits/xcheck-unit9.js reads them). Run by hand after gen_slides.py:
#   python3 parts/lessons/9-2/registry_entry.py [--built]
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__))
REG = os.path.join(HERE, '..', '..', '..', 'registry.json')
SL = os.path.join(HERE, 'slides.html')
built = '--built' in sys.argv

def mentions():
    if not os.path.exists(SL):
        return {}
    h = open(SL, encoding='utf-8').read()
    secs = re.findall(r'<section class="slide [^"]*" id="(s\d\d)"[^>]*data-title="([^"]*)"[\s\S]*?</section>', h)
    titles = {int(s[1:]): t for s, t in secs}
    out = {}
    for m in re.finditer(r'<section class="slide [^"]*" id="(s\d\d)"[^>]*data-title="([^"]*)"([\s\S]*?)</section>', h):
        sid, title, body = m.group(1), m.group(2), m.group(3)
        if title == 'Rate your learning':
            continue
        notes = re.findall(r'note:"((?:[^"\\]|\\.)*)"', body)
        aside = re.findall(r'<aside class="notes">([\s\S]*?)</aside>', body)
        text = re.sub(r'<aside[\s\S]*?</aside>|<script[\s\S]*?</script>', '', body)
        text = re.sub(r'<[^>]+>', ' ', text)
        for t in notes + aside + [text]:
            t = json.loads('"' + t + '"') if t in notes else t
            t = re.sub(r'<[^>]+>', '', t)
            for mm in re.finditer(r'\b[Ss]lides?\s+(\d+(?:\s*(?:to|and|,)\s*\d+)*)', t):
                spec = mm.group(1).replace(' and ', ', ')
                for part in spec.split(','):
                    a = re.match(r'\s*(\d+)(?:\s+to\s+(\d+))?', part)
                    lo, hi = int(a.group(1)), int(a.group(2) or a.group(1))
                    for k in range(lo, hi + 1):
                        out[f'{sid}:{k}'] = titles.get(k, '?')
    return out

E = {
    "unit": 9, "lesson": 2, "built": built, "file": "unit9/slides-9-2.html",
    "title": "Naming Acids and Bases Slides",
    "description": "Unit 9, Lesson 9.2 projector slides: Naming acids and bases (TEKS C.12(A)).",
    "periods": [[1, 13], [14, 26]], "checks": 11,
    "markers": ["01-head-92", "02-runtime", "02b-shared", "sims-92", "slides-92"], "css": "css-92",
    "keys_cfg": {"cr": "s19", "sim": "s19-sim", "card": "s19-i", "tm": "s14", "ex": "s03", "hk": "s02", "notes": ["s08", 0]},
    "extras_cfg": {"hash": "#9.4", "canvas": "#s09-sim canvas", "block": "s09-p2", "slides": 26},
    "budget": "parts/lessons/9-2/budget.json", "chem": "parts/lessons/9-2/chem.js", "zoom_checks": "parts/lessons/9-2/zoomchecks.js",
    "blueprint": {"section": "l92", "next": "l93", "form": "unit9", "script": "audits/xcheck-unit9.js",
                  "teks_rows": {"C.12(A)": ["9.2.1", "9.2.2", "9.2.3", "9.2.4"]}},
    "matrix": ["9.2.1", "9.2.2", "9.2.3", "9.2.4"],
    "mentions": mentions(), "extra_audits": [], "extra_slides": None,
}
j = lambda v: json.dumps(v, ensure_ascii=False)
lines = ['    {']
keys = list(E.keys())
for i, k in enumerate(keys):
    v = E[k]
    if k == 'mentions':
        items = [f'{j(a)}: {j(b)}' for a, b in v.items()]
        rows = [', '.join(items[n:n + 4]) for n in range(0, len(items), 4)]
        body = ('{\n        ' + ',\n        '.join(rows) + '\n      }') if items else '{}'
        s = f'      "mentions": {body}'
    else:
        s = f'      {j(k)}: {j(v)}'
    lines.append(s + (',' if i < len(keys) - 1 else ''))
lines.append('    }')
entry = '\n'.join(lines)
txt = open(REG, encoding='utf-8').read()
i = txt.find('    {\n      "unit": 9,\n      "lesson": 2,')
if i >= 0:
    head = txt[:i]
    assert head.endswith(',\n'), 'the 9.2 entry must be the last'
    txt = head + entry + '\n  ]\n}\n'
else:
    assert txt.endswith('    }\n  ]\n}\n')
    txt = txt[:-len('\n  ]\n}\n')] + ',\n' + entry + '\n  ]\n}\n'
json.loads(txt)
open(REG, 'w', encoding='utf-8').write(txt)
print('registry: 9.2 entry written,', 'built' if built else 'built false,', len(E['mentions']), 'mentions')
