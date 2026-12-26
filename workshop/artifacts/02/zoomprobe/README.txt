Step 02 item 7: tools/slides-kit/parts/lessons/1-2/zoomprobe.js (review 01a's zorph01a.js; first comment line and require path changed).
Run from tools/slides-kit: DECK=<repo>/unit1/<deck> OUT=<scratch>/zp node parts/lessons/1-2/zoomprobe.js <theme> 480
Each output is the probe's own stdout and stderr, unchanged; each equals the orchestrator's ref/zorph-*.txt byte for byte (diff empty).

| Output | Deck | Theme | Result | Run time |
|---|---|---|---|---|
| zorph-1-2-light.txt | unit1/slides-1-2.html (7a25f0d1) | light | 813 zoomed states, 2 findings (the cover's key row: 'one step back', 'full screen', s1f0u2) | 479 s |
| zorph-1-2-dark.txt | unit1/slides-1-2.html (7a25f0d1) | dark | 813 zoomed states, 2 findings (the same two) | 479 s |
| zorph-1-1-light.txt | unit1/slides-1-1.html (d14ff7e5, unchanged) | light | 1139 zoomed states, 56 findings | 643 s |

After the runs, python3 tools/slides-kit/build.py 1 2 gave md5 7a25f0d10558a0a11cfa0a82c3cc5f5e (336379 bytes, 2906 lines), as before:
build.py does not read zoomprobe.js (no marker names it; the deck holds no 'zoomprobe' or 'zorph'), and git status showed no deck change.
