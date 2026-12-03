# Review 02: Final step for deck 5.5

Step: 02 · Report: `reports/02-final-5-5.md` (in-session agent run of brief 02, extra-high effort, about 1 h 46 min) · Verdict: **fix round 02a**.
- Items 1 to 11 are done and verified here: the teacher's bar model, the three icons, F7, F8, the blueprint, the dark theme, the zoom matrix, the README and the handoff.
- Four small findings remain, F9 to F12, all on slides 11 to 13. None is a suite failure, and the suite cannot see three of them. Each is a lesson-local fix.
- FINAL.md waits for 02a.

## Verified by the orchestrator (not from the report)
1. **No stray processes.** None of the agent's background work was running at review time.
2. **Working tree.** `git status --short` matches the report's list exactly:
   - nine lesson parts, the README, the blueprint and the deck;
   - the new handoff, the report and `workshop/artifacts/02/` (13 MB; JPEG and text only, no PNG, no file over 800 KB);
   - `registry.json`, `gen_scratch.py` and `budget.json` unchanged.
3. **Rebuild.**
   - `gen_slides.py` re-run here: `slides.html` keeps its md5 (`6a8c99d9…`).
   - `build.py <U> <L> --out` to the scratchpad, for all seven decks. 5.5 rebuilds to the report's `5c8b55927b54468ff28aafa9c5d2f88a`.
   - The six others are byte-identical: 4.1 `ebd342f1…`, 4.2 `c3fa219a…`, 5.1 `f5bdd830…`, 5.2 `6e65af0f…`, 5.3 `44876806…`, 5.4 `adb1eab7…`.
4. **Blueprint.** The diff is the five lines of item 5 and nothing else (`8ed6515e…`).
5. **README.** The diff only adds 5.5 next to 5.4: the deck list, the handoff sentence, the docs row, the `gen_scratch.py` row, the build example, the markers and the xcheck dry run.
6. **Slide text.** I diffed the generated markup against `5133a2c`. Only these changed:
   - slide 14's footer ("Warm-up" · "Reading §5.5.1, §5.5.2");
   - the footers of slides 15 to 17 ("Extension");
   - the icons' aria-labels on slides 13 and 25.

   Cards, notes and frame counts are unchanged.
7. **Assertions read.** I read `barModel()` in `facts.js`, its calls in `chem.js` and the `zoomchecks.js` diff.
   - `barModel()` checks everything brief item 1f lists.
   - The `zoomchecks.js` rows were rewritten for the new units, and none was weakened. The new rows are zoomparts (c), (d) and "the bar and the blocks" on 21 frames.
8. **Frames.** Opened at 1600 × 900:
   - slide 10 f0, f3 and f9 (light and dark);
   - slide 11 f3, plus f2 and f7, which I regenerated here;
   - slide 12 f0, f1 and f6;
   - slide 13 f8 and slide 25 (light and dark);
   - the zoomed frames `s10f9z2`, `s17f3z7` and `s18f2z4`;
   - the dark contact sheet of slides 8 to 14.

   The bar model reads as the brief meant. The label sits inside the bar in `--ink`, and the blocks hang flush from the bar and end at its right end. The check frames show one block and no k. The dark bar and blocks read well.
9. **Measured here, on every `multipleK` frame:**
   - the gap from the lowest block to the label line;
   - the rendered size of every icon text, on every frame where an icon shows;
   - every write-frame blank followed by punctuation, in decks 5.3, 5.4 and 5.5.

   See F9 to F11.
10. **Audits re-run here** (light theme): see the table under "Audit re-run" below.

## Findings
- **F9 (slide 13 f8, a lone period; the report's open question 2).**
  - The first write frame, "Formaldehyde and glucose share the same percents because ____.", wraps after the blank. Its final period then stands alone on a line.
  - It is the only case in the deck. Decks 5.3 and 5.4 have none.
  - It has been there since step 01; reviews 01 and 01a missed it. The layout audit does not look for a line that holds only punctuation.
- **F10 (slide 13's header icon under the floor; the report's open question 1).**
  - `ic-empirical` sits in a 64 px column header. Its letters and digits render at 22 px, below the 34 px floor that brief 02 item 1e set for icon text.
  - It is the only icon text under 34 px in the deck: slide 5 renders at 41 px, slide 25 at 36 px or more, and slide 13's other icons have no text.
  - 5.4's header icons (`ic-tray`, `ic-sample`, `ic-twin`) carry no text.
  - The brief told the implementer to keep `ic-empirical` as it is, so this is the orchestrator's miss, not the build's.
- **F11 (slide 12 f1 to f4, `CH/two`: the label line is crowded).**
  - The label "empirical formula mass (mass of CH)" sits 4.0 px under benzene's blocks and 4.0 px under its "k = 6" chip. On the other 19 frames with a label line it sits 12.0 px under the blocks.
  - On the frame, the parenthesis nearly touches the chip. The layout audit passes it, because nothing intersects.
- **F12 (slide 11 f3 to f5, `glycol/result`: the mass moves into the blocks).**
  - `blocks()` writes the mass inside a block only when the text fits. Acetic acid's and glycol's blocks are both 355 px wide.
  - "CH₃O · 31.03 g/mol" fits and "CH₂O · 30.03 g/mol" does not. So glycol's blocks hold the mass, while acetic acid's two blocks (slide 10) hold only "CH₂O", with the chip "30.03 g/mol" under the label line.
  - On glycol the chip row stays empty: a blank band of about 80 px between the label line and the k line.
  - Two frames of the same kind then look different for a one-pixel reason. Every other stage shows the mass as the chip.

Fix brief 02a:
- **F9:** keep each blank together with the punctuation after it.
- **F10:** a text-free icon in slide 13's header. One black, two white and one red bead, the 1 : 2 : 1 mix of the hook's bags; slide 6 says what the beads stand for.
- **F11:** a 12 px gap on `CH/two`, as on every other stage.
- **F12:** the blocks hold only the empirical formula, and the mass is always the chip under the label line.

Each fix gets a new lesson-local assertion. The suites then run in both themes.

Not findings:
- The table subscripts on slide 13 stay at 34 px (the shared `max(.78em,34px)` floor).
- The sliced neighbors in zoomed views are clear fragments (188 distinct, listed).

## Deviations (report 02)
1. **The bar is 64 px high.** Accepted: the label's 12 px of padding inside the 3 px stroke needs it, and the brief allowed raising the height.
2. **`reduceFormula`'s ÷ bridges became one row unit, "the division".** Accepted: the same defect as F7, fixed by item 2's own rule and caught by the new assertion.
3. **xcheck runs with the walk, and totals 56.** Accepted: a dark-only run writes no `walk-light.json`, and the new numbers list one slide fewer in the objectives row and one fewer in the matrix row.
4. **The handoff is about 1,440 words.** Accepted: it adds the molecules and the bar model.
5. **Extra rows in `contrast-dark.txt`.** Accepted.

## Decisions on the open questions
1. `ic-empirical` at 22 px: F10, brief 02a.
2. Slide 13's lone period: F9, brief 02a.
3. The dashed dividers became the bar model: reported to the teacher with this review.

## Audit re-run
Light theme, the orchestrator's run (1,096 s), identical to the report:

| Audit | Result |
|---|---|
| walk | 179 states, max empty 25% (s13f8) |
| back | 179 forward, 179 back |
| fonts, keys | PASS, 48 checks |
| readability, print, render3d, extras | PASS |
| chem | 347 checks |
| timing | 43.25 / 41.5 min |
| supgap | 150 pairs |
| zoom | 979 zoomed states, min fill 62%, the lesson's 26 rows all PASS: zoomparts (a) 421 sub-units, 0 cut; (b) 0 outside; (c) 462 sliced text boxes, 0 sharing a line; (d) 979 zoomed states, 0 footers on two lines |
| click | 51 assertions |
| layout | 179 frames, 26 option lists (11 stacked, 15 in a row), 0 clipped, **overlap: 0 intersections on 0 frames, no baseline**, 5,575 boxes, 12 of 12 animations instrumented |
| xcheck | 56 of 56 |
| sheets | contact and zoom sheets |

The dark theme and the zoom matrix were not re-run here. The report's dark lines and `matrix-summary.txt` were checked against the dark frames and the dark contact sheet opened above.

## Next
Commit the implementer's step 02 files and this review, then push. Send the teacher the bar-model frames and the slide 25 icons, with the note on the dividers, and ask for the go on brief 02a. After 02a: review 02a, write FINAL.md, then turn: teacher.
