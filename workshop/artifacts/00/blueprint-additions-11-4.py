"""Write a scratch copy of unit11/blueprint.html with the 11.4 lines the final step will add (plan/11-4.md section 9).

Usage: python3 -I blueprint-additions-11-4.py <repo>/unit11/blueprint.html <out.html>
Only the scratch copy is written; the repo blueprint is not touched. The slide numbers are the plan's; the final step
writes the same lines into the real blueprint (with the matrix note, the lesson map's periods, the Teach line and the pill).
"""
import sys

SRC, OUT = sys.argv[1], sys.argv[2]
s = open(SRC, encoding='utf-8').read()
CELLS = {'11.4.1': '6 to 10', '11.4.2': '11, 12', '11.4.3': '15, 16', '11.4.4': '17 to 19'}
DECK = 'Deck: 27 slides. Checkpoint 21 to 24, predictions revisited 25, CER exit ticket 25, self-rating 26.'
MATRIX = {'§11.4.1': 'Deck 11.4, slides 6 to 10', '§11.4.2': 'Deck 11.4, slides 11, 12',
          '§11.4.3': 'Deck 11.4, slides 15, 16', '§11.4.4': 'Deck 11.4, slides 17 to 19'}


def once(text, old, new):
    assert text.count(old) == 1, (old, text.count(old))
    return text.replace(old, new)


a = s.index('<section id="l114">')
b = s.index('<section id="case">')
sec = s[a:b]
sec = once(sec, '<th style="width:12%">Reading</th></tr>',
           '<th style="width:12%">Reading</th><th style="width:12%">Slides</th></tr>')
for ob, cell in CELLS.items():
    k = sec.index('<tr><td>%s</td>' % ob)
    e = sec.index('</tr>', k)
    sec = sec[:e] + '<td>%s</td>' % cell + sec[e:]
sec = once(sec, '<li>Item bank: 12 items (all reading; the lesson page holds no slide items)</li>',
           '<li>Item bank: 12 items (all reading; the lesson page holds no slide items)</li><li>%s</li>' % DECK)
s = s[:a] + sec + s[b:]
m = s.index('<section id="matrix">')
for rd, cell in MATRIX.items():
    k = s.index('<td>%s</td>' % rd, m)
    old_end = s.index('<td>No deck yet</td>', k)
    assert old_end < s.index('</tr>', k)
    s = s[:old_end] + '<td>%s</td>' % cell + s[old_end + len('<td>No deck yet</td>'):]
open(OUT, 'w', encoding='utf-8').write(s)
print('wrote', OUT)
