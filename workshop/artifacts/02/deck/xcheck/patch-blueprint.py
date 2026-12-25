"""Writes the scratch blueprint with plan 3.3 section 5's lines (brief 02 P3 item 9). Reads the repo blueprint, never writes it."""
import sys
src = '/home/user/texaschemistry/unit3/blueprint.html'
dst = sys.argv[1]
s = open(src, encoding='utf-8').read()
R = [
    ('<td>3.3.1</td>', '<td>5 to 8</td></tr>', '<td>6 to 9</td></tr>'),
    ('<td>3.3.2</td>', '<td>9 to 11</td></tr>', '<td>10, 11</td></tr>'),
    ('<td>3.3.3</td>', '<td>12, 13</td></tr>', '<td>14, 15</td></tr>'),
    ('<td>3.3.4</td>', '<td>14 to 17</td></tr>', '<td>16, 17</td></tr>'),
]
for key, a, b in R:
    i = s.index('<tr>' + key)
    j = s.index('</tr>', i) + len('</tr>')
    row = s[i:j]
    assert row.count(a) == 1, (key, row)
    s = s[:i] + row.replace(a, b) + s[j:]
P = [
    ('Deck: 24 slides. Checkpoints 18 to 21, predictions revisited 22, CER exit ticket 23, self-rating 24.',
     'Deck: 25 slides. Checkpoints 19 to 22, predictions revisited 23, CER exit ticket 23, self-rating 24.'),
    ('Deck 3.2, slides 14 to 17; Deck 3.3, slides 9 to 13', 'Deck 3.2, slides 14 to 17; Deck 3.3, slides 11, 14, 15'),
    ('<td>Deck 3.3, slides 5 to 8</td>', '<td>Deck 3.3, slides 6 to 9</td>'),
    ('<td>Deck 3.3, slides 9 to 17</td>', '<td>Deck 3.3, slides 10, 11, 14 to 17</td>'),
]
for a, b in P:
    assert s.count(a) == 1, a
    s = s.replace(a, b)
open(dst, 'w', encoding='utf-8').write(s)
print('wrote', dst)
