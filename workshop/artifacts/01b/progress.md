# Step 01b (fix 1.2) progress

Implementer: in-session agent, brief `workshop/briefs/01b-fix-1-2.md`. Scratch: `/tmp/claude-0/s/312394076707/scratchpad/impl01b/`.
Started 20:49 UTC. Time box 1 h (to about 21:49 UTC).

- 20:49 baseline: the 01a deck (e9ac2d99) saved to `<scratch>/d01a.html`; its 193 frames at rest, light, shot to `<scratch>/f01a/`.
- Item 3 done: `gen_slides.py` slide 12's answer-frame note now begins "The stem steps back for the answer."
- Items 1 and 2 in `css.css` (end of the file, scoped to `.zflow`): a zoomed bank is a grid, the label across, chips in
  ceil(n/2) columns (5 chips 3 + 2, 4 chips 2 + 2, 7 chips 4 + 3); slide 22 keeps flex with the label on its own row (its five chips
  fit one row); slide 25's zoomed row is one column (review line under the objective).
- Filtered probe `<scratch>/zq.js` (zorph01a with a frame filter and row printout): 13.9 u9, 14.1 u1, 21.3 u3, 23.3 u3 now 3 + 2 with
  the label above; 22.3 to 22.5 one row of 5 under the label; 25.0 and 25.3 no one-word line.
- Deck bf13173500be0c9819edde59b61c7d76 (copy `<scratch>/d01b.html`).
- zorph01a light and dark: 813 states each, 2 findings each, both 1.0 u2 ("one step back", "full screen"), out of scope.
- Frames at rest: `fcmp.py f01a f01b`: 192 of 193 identical; s13-f9 1 px (1631, 897), the timer border pixel; a reshoot of 13.9
  of both decks is identical, and two shots of the 01a deck differ by that pixel: shot noise. Log `frames-at-rest.txt`.
- rebuild27: 27 of 27 ok. Zoom shots in `zoom/` (8), looked at full size: nothing printed over, cut or past a box.
- 21:35 the first suite (`<scratch>/suite`) failed zoom light: slide 19's bank is a zoom unit of its own and 2 + 2 filled 39 %
  (< 60 %). Suite stopped. Fixes: slide 19 keeps the flex row of four under the label (with slide 22); slide 24's 7-chip exit bank
  runs 2 + 2 + 3 (a 6-track grid, chips span 3 or 2; 4 + 3 had dropped its zoom from 2.10 to 1.23); zoomed chips nowrap.
  Final deck 246e4ac5673ff6e13181698c3f071418. `<scratch>/run2.sh` (frames, zorph light and dark, suite2, orphan12x, nowrap12)
  started about 21:44; its log `<scratch>/run2.txt`. Then `arts.sh sheets` (point it at suite2), xc12 on suite2, report.
- Checkpoint 2 pushed (3dde454b). On 246e4ac5: frames 193 of 193 (13.9's pixel is shot noise; `fcmp2.txt`); zorph light and dark
  2 findings each, only 1.0 u2; rebuild27 27 of 27. 21:56 suite2 running.
- 22:35 final: suite2 22 of 23 (xcheck the same 18 lines), xc12 100 of 100, orphan12x 0 of 1120, nowrap12 no flag; zoom shots of
  the final deck (11) in `zoom/`, zoom sheets in `deck/`; report `workshop/reports/01b-fix-1-2.md`. State: done, final commit next.
- (earlier) 21:15 checkpoint commit; suite running to `<scratch>/suite` (started about 21:13). Next: xc12 on its walk, orphan12x, nowrap12,
  `arts.sh sheets`, report.
