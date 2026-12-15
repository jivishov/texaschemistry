#!/usr/bin/env python3
# Teacher notes of a deck, one line per slide note (aside.notes) and per frame note (Deck.frames note:"...").
# python3 notes.py <deck.html> <out.txt>
import html, json, re, sys
src = open(sys.argv[1], encoding='utf-8').read()
out = []
for n, m in enumerate(re.finditer(r'<section class="slide[^"]*" id="(s\d+)"(.*?)</section>', src, re.S), 1):
    sid, body = m.group(1), m.group(2)
    for a in re.findall(r'<aside class="notes">(.*?)</aside>', body, re.S):
        t = re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', '', a))).strip()
        out.append(f's{n} slide-notes: {t}')
    fr = re.search(r"Deck\.frames\('" + sid + r"',\[(.*?)\]\);</script>", body, re.S)
    if fr:
        for f, line in enumerate(l for l in fr.group(1).split('\n') if l.strip().startswith('{')):
            nm = re.search(r'note:("(?:[^"\\]|\\.)*")', line)
            out.append(f's{n}f{f} note: ' + (json.loads(nm.group(1)) if nm else '(none)'))
open(sys.argv[2], 'w', encoding='utf-8').write('\n'.join(out) + '\n')
print(len(out), 'lines')
