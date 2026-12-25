# A scratch copy of unit8/blueprint.html with plan 8-5 section 9's lines added (never the repo's blueprint).
# 01a variant: the step 02 values (8.5.4 slides 17 to 19; C.11(D) slides 6 to 12, 15 to 19; C.9(C) slides 17 to 19), written to bp3/
# Writes /tmp/claude-0/s/848849661017/scratchpad/impl85/bp/unit8/blueprint.html and the diff beside it.
import os, difflib
SRC = '/home/user/texaschemistry/unit8/blueprint.html'
import sys
C9 = sys.argv[1] if len(sys.argv) > 1 else '17 to 19'
DST = sys.argv[2] if len(sys.argv) > 2 else '/tmp/claude-0/s/848849661017/scratchpad/impl85/bp3/unit8/blueprint.html'
t = open(SRC, encoding='utf-8').read()
orig = t
def rep(a, b, n=1):
    global t
    assert t.count(a) == n, (a[:80], t.count(a))
    t = t.replace(a, b)
s = t.index('<section id="l85">'); e = t.index('</section>', s)
sec = t[s:e]
o = sec
# the objectives table: a Slides header cell and one cell a row (plan section 5, slide 25; section 9)
sec = sec.replace('<th style="width:12%">Reading</th></tr></thead>', '<th style="width:12%">Reading</th><th style="width:12%">Slides</th></tr></thead>', 1)
cells = {'8.5.1': '6 to 9', '8.5.2': '10 to 12', '8.5.3': '15, 16', '8.5.4': '17 to 19'}
for k, v in cells.items():
    i = sec.index('<tr><td>' + k + '</td>'); j = sec.index('</tr>', i)
    sec = sec[:j] + '<td>' + v + '</td>' + sec[j:]
# the deck line after the item-bank line
a = '<li>Item bank: 20 items (12 reading, 8 slides)</li>'
assert sec.count(a) == 1
sec = sec.replace(a, a + '\n<li>Deck: 26 slides. Checkpoint 20 to 23, predictions revisited 24, CER exit ticket 24, self-rating 25.</li>', 1)
assert sec != o
t = t[:s] + sec + t[e:]
# the matrix cells
rep('<td>8.5: all three tabs</td><td>File 4</td></tr>', '<td>8.5: all three tabs</td><td>File 4</td><td>Deck 8.5, slides 6 to 12, 15 to 19</td></tr>')
rep('<td>8.5: Will it precipitate</td><td>File 4</td></tr>', '<td>8.5: Will it precipitate</td><td>File 4</td><td>Deck 8.5, slides ' + C9 + '</td></tr>')
# the Teach line and the note under the matrix
rep('Teacher decks of 26 slides in Lessons 8.1, 8.2 and 8.3;', 'Teacher decks of 26 slides in Lessons 8.1, 8.2, 8.3 and 8.5;')
rep('(Lessons 8.1, 8.2 and 8.3 so far)', '(Lessons 8.1, 8.2, 8.3 and 8.5 so far)')
os.makedirs(os.path.dirname(DST), exist_ok=True)
open(DST, 'w', encoding='utf-8').write(t)
d = ''.join(difflib.unified_diff(orig.splitlines(True), t.splitlines(True), 'unit8/blueprint.html', 'scratch/unit8/blueprint.html', n=0))
open(DST + '.diff', 'w', encoding='utf-8').write(d)
print('ok', DST, len(d.splitlines()), 'diff lines')
