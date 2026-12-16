# Review 02a: The 6.3 deck, fix round (dark-theme beaker marks, `chem.js` reads the theme)

Report: `workshop/reports/02a-deck-6-3-fix.md` (commit 0cb7c04, the implementer's own cloud session at high effort). Verdict: **accepted**. Review 02's F1 and F2 are fixed; the one deviation is the brief's error, not the implementer's.

## Verified here (not from the report)
- **Tree.** Commit 0cb7c04 changes the lesson's `sims.html` and `chem.js`, the deck, `docs/handoff-6-3.md`, the report, `artifacts/02a/` (no PNG), `status.md` and `log.md`, as the brief allows. No shared part, audit, `build.py`, `suite.py`, registry, README, blueprint or `unit6/index.html` changed.
- **Rebuild.** All ten decks rebuilt here: the nine reference md5s unchanged; 6.3 `5a2509cce625d89cd171bbe7ccbf23be`, equal to the committed deck. The deck's diff against step 02 (19097b01) is the `sims-63` part only (19 lines in, 9 out). No ellipsis.
- **Code read in full** (`sims.html` `beakers()`, `chem.js` 15d and the theme argument):
  - The fixed ink `INKD` (`#1b302e`) applies only to the marks inside a liquid: the crystals, the wire's rim under the surface, the settled solid and its specks, the settled powder, and the bubbles whose centre is under the surface. The glass, the spoon, the pouring beaker and the marks above the surface keep `--ink`.
  - In the light theme `--ink` equals `INKD`, so the wire takes the one-stroke path as before.
  - 15d reads the drawn device pixels at each mark's outline points and its liquid, fails on a missing `meta().inside`, and fails if fewer than 10 beaker frames are checked.
- **Light theme pixel identity, re-run here** (the implementer's `pixid.js`, read first; step 02's deck from git against the 02a deck, 1920 × 1080, reduced motion): **18 of 18 frames identical** on slides 3 and 6.
- **Dark frames opened**: slide 3 frame 3 (beaker 2 after) and slide 6 frame 5 (all three, kinds labeled). The specks, the settled solid, the crystals, the wire in the blue solution and the bubbles in the vinegar now read clearly. The wire changes from a light rim to a dark one at the surface with no visible seam.
- **`chem.js` in the dark theme, run here directly** (`node chem.js dark`, the 02a deck): **PASS 300 checks**; the 15d line reads "theme dark (217 marks on 13 beaker frames of slides 3 and 6, from the drawn pixels; lowest 3.62 : 1, s03 f1 beaker 1 wire)".
- **Suite re-run here**, `suite.py 6 3 --theme both --only walk,layout,chem,xcheck,timing` on the 02a deck: **7 of 7 PASS** (608.4 s): walk 186 states per theme, max empty 32% (s12 f4); chem 300 (light, its 15d lowest 4.79 : 1); timing 45 and 46 min; layout 0 intersections on 0 frames in both themes, no baseline, 0 clipped; xcheck **111 of 111**.
- **Trial merge with today's `main`** (in memory, `git merge-tree`). `main` moved after this branch began: 6.2's fix round 02d, deck `d6bab391`, 201 frames. Only 6.2's own lesson parts and deck and the workshop record changed there.
  - Building the merged tree in scratch gives all ten decks equal to their files there (6.2 `d6bab391`, 6.3 `5a2509cc`, the other eight unchanged).
  - The conflicts are in the workshop record only: `status.md`, `log.md`, and `plan/6-2.md`, which this branch removed at setup and `main` edited. `FINAL.md` will also conflict once it is written.
  - On that tree `suite.py 6 1` and `6 2 --only walk,xcheck` give 6.1: walk 188 states, **xcheck 84 of 84**, and 6.2: walk 201 states, **xcheck 103 of 103**, so 6.3's blueprint edits leave the 6.1 and 6.2 rows passing against `main`'s 6.2 deck.

## What is good
- The fix is the smallest that works. Only the marks inside a liquid change ink. The liquids keep the reading's colors, and the light theme stays byte-for-byte the same on screen.
- The new check measures what students see, the drawn pixels, not the tokens. The negative test fails it twice:
  - on the step 02 deck, because the list of marks is missing;
  - on a copy that draws exactly step 02's dark pixels, at 1.07 : 1.

  The second test shows the measure itself can fail.
- The handoff's lines were rewritten to the new state, with no link to step 02's test-time wrapper. Citing `artifacts/02a/contrast.txt` follows the earlier handoffs, which cite their step's `contrast.txt` in the branch history.

## Findings
None.

## Deviations of the report, ruled
1. **`suite.py` passes no theme to `chem`**: accepted. The brief was wrong, not the implementer.
   - Brief item 2 said `suite.py 6 3 --theme dark --only chem` would report the dark theme. It relied on report 02's open question 4 without reading `suite.py`: line 32's `THEMED` set and lines 101 to 110 give `chem` no argument.
   - `chem.js` now reads the theme as the shared audits do, and the dark run was made directly: PASS 300, theme dark, here and in the report.
   - Making the suite pass the theme is a change to the shared `suite.py`. It is listed for a kit round (open question 1).
2. **300 checks, not 299**: accepted. Item 1 asked for a new check, so the light run has step 02's 299 lines, unchanged, plus 15d.
3. **The negative test run twice**: accepted. The second run is the one that tests the measure.
4. **The wire's rim in two clipped strokes; the bubbles switch ink by their centre while they rise**: accepted.
   - At rest, and with reduced motion, every bubble is wholly on one side of the surface.
   - With motion on, a rising bubble's top shows dark ink above the surface for part of an 800 ms tween. That is only while it moves, never on a resting frame.
5. **Scratch tools in `artifacts/02a/tools/`**: accepted, as for step 02. They leave with the artifacts at the merge.

## Open questions of the report, ruled
1. **`suite.py` and the lesson `chem` audits' theme**: for a kit round, in the teacher's order with the other kit items. It is not a 6.3 fix.
   - Adding `chem` to `THEMED` makes every `--theme both` run check the chemistry twice.
   - Lessons whose `chem.js` ignores the argument would run in light twice until they read it.
   - Every registered deck's suite would be re-run.

   Until then, the 6.3 handoff names the direct dark run.
2. **Beaker fills under 3 : 1, carried by their dark outlines**: accepted, the shape rule's "or an outline that does", as in step 02.

## Judgment calls for the teacher
1 to 6 as in reviews 01, 01a and 02. Call 6 is done: the marks inside a liquid use the fixed dark ink in both themes.

Next: `workshop/FINAL.md` and `turn: teacher`. The merge or "commit and push" is the teacher's word, as are the 6.3 Slides link on the Unit 6 page and the conflict rules for the workshop record (FINAL.md, "Merge instruction").
