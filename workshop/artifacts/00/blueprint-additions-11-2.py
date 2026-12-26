"""Write a scratch copy of unit11/blueprint.html with the 11.2 lines the final step will add (plan/11-2.md section 9).

Usage: python3 -I blueprint-additions-11-2.py <repo>/unit11/blueprint.html <out.html>
Only the scratch copy is written; the repo blueprint is not touched. The slide numbers are the plan's
(revision 2); the final step writes the same lines into the real blueprint.
"""
import sys

SRC, OUT = sys.argv[1], sys.argv[2]
s = open(SRC, encoding='utf-8').read()
CELLS = {'11.2.1': '6 to 9', '11.2.2': '10, 11', '11.2.3': '14 to 16', '11.2.4': '17, 18'}
DECK = 'Deck: 25 slides. Checkpoint 19 to 22, predictions revisited 23, CER exit ticket 23, self-rating 24.'
MATRIX = {'§11.2.1': 'Deck 11.2, slides 6 to 9', '§11.2.2': 'Deck 11.2, slides 10, 11',
          '§11.2.3': 'Deck 11.2, slides 14 to 16', '§11.2.4': 'Deck 11.2, slides 17, 18'}


def once(text, old, new):
    assert text.count(old) == 1, (old, text.count(old))
    return text.replace(old, new)


a = s.index('<section id="l112">')
b = s.index('<section id="l113">')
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
