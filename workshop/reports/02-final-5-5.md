# Report 02: Final step for deck 5.5

Step: 02 · Lesson: 5.5 · Commit: none by the implementer (in-session agent; the working tree is over `5133a2c`, uncommitted, for the orchestrator to review and commit).

## Done

Files changed: `tools/slides-kit/parts/lessons/5-5/` (`sims.html`, `gen_slides.py`, `slides.html` as generated, `css.css`, `facts.js`, `chem.js`, `scratch-check.js`, `zoomchecks.js`, `zoomparts.js`), `unit5/slides-5-5.html` (built only with `build.py`), `unit5/blueprint.html` (five lines), `tools/slides-kit/README.md`, new `tools/slides-kit/docs/handoff-5-5.md`, this report and `workshop/artifacts/02/`. No shared part, audit, `build.py`, `suite.py` or `registry.json` change. `gen_scratch.py` and `budget.json` are unchanged (item 1g: the bench's stages and the deck's timing do not change).

**Item 1, the teacher's remark: the bar says what it is (done).** `multipleK` in `sims.html`:
- a. The bar draws its own label, "molar mass · M g/mol" with the compound's own M (60.05, 180.16, 78.11, 62.07, 104.15), centered, in `--ink`, 36 px. The chip and the word "Molar mass" on the row above are gone; that row keeps only the name ("acetic acid", "glucose", "benzene", "ethylene glycol (car antifreeze)"; none on `styrene/given`). `half/given` and `half` read "molar mass". On `CH/two` benzene's label is inside its bar; acetylene's bar (about 186 px) is too short, so its label starts 12 px past the bar's right end, centered on the bar's height; the k chip stays where it was, beside the blocks, 16 px below the label. The bar is 64 px high (was 60): at 60 the 36 px label would have exactly 12 px to the bar's outer edge but 10.5 px inside its 3 px stroke; at 64 it has 14 px (deviation 1).
- b. The blocks hang from the bar: 2 px under its bottom edge, the first block at the bar's left edge, each next one where the last ends (0.00 px on every frame), k of them ending at the bar's right end (within 0.12 px on every full frame). The label line "empirical formula mass (mass of CH₂O)" (CH, CH₃O) and its chip follow under the blocks, then the k line, the tiles, the check and the result, reflowed in the room (`geo()`); no dashed dividers.
- c. `acetic/given`, `glucose/given`, `benzene/given`, `styrene/given` draw the bar and one block, with no count, k or division; `half/given` draws two and a half blocks under "molar mass" with "k = 2.5?" and "illustration" and no verdict. The check frames' "no answer on the slide or canvas" assertions of `chem.js` still pass (slides 10, 11, 12).
- d. One unit "the bar and the blocks" on every stage but `CH/two`: the name, the bar, its label, the blocks, the label line and its chip (`half`: from the bar to the chip "k = 2.5?"). `CH/two` keeps "acetylene", "benzene", "empirical formula mass", "the caption".
- e. Icons (5.5 copies in `gen_slides.py` only; tints in `css-55`): `ic-sixblocks` is a bar in the canvas's bar tint with six blocks directly under it, touching, spanning its width; `ic-ladder` has three rows "g" (`--warm`), "mol" (`--accent`), "ratio" (`--e`), each in a 14% tint of its color, with two small muted down arrows; `ic-crucible` is 5.4's crucible on a balance pan whose readout shows "0.403 g" in `--warm`. On slide 25 (180 px icons) every icon text renders at 36 px; `ic-sixblocks` has no text. The aria-labels: "Icon: a molar mass bar with six equal blocks under it that fill it" (slides 13 and 25), "Icon: the finder's steps, g, then mol, then ratio", "Icon: a crucible on a balance that reads 0.403 g". `ic-empirical` is unchanged.
- f. Assertions. `facts.js` gains `barModel(meta, instrument boxes, units)` and `contrast()`. `barModel` checks: the label text with the bar's own M (recomputed from the formula) or "molar mass"; the label's box recorded by the layout instrument where `meta()` says; inside the bar with 12 px or more of padding and centered to 1 px (acetylene: 0 to 12 px past the end, centered on the height to 1 px, 4 px or more from every k chip); the bar and every block recorded by the instrument; blocks 0 to 4 px under the bar, left edges at the bar's edge and at the previous block's end to 1 px; k blocks ending within 2 px of the bar's right end (two and a half on `half`); one block on every `given` stage; the label line under the blocks; no "Molar mass" word or old molar mass chip; one unit "the bar and the blocks" holding the bar, its label, the blocks and the label line. Counts:
  - `chem.js` (deck): 25 new checks, one per `multipleK` frame (slides 10, 11, 12), plus 2 contrast checks (bar label and block text against their fills on all 25 frames, light and dark: lowest 6.88 and 10.07:1 light, 5.23 and 8.17:1 dark) and 1 icon check (text 34 px or more, the aria-labels, the ladder's three words, the readout, six blocks under a bar). 319 → 347 checks.
  - `scratch-check.js` (bench): 15 new assertions, one per `multipleK` stage, plus the same 2 contrast assertions over every stage. 489 → 506; none dropped.
  - `zoomchecks.js`: the `multipleK` row now expects "the bar and the blocks"; one new row: "the bar and the blocks" is a unit on all 21 non-`CH/two` frames of slides 10 to 12, and no unit "the bar" or "the blocks" remains.
- g. `meta()` gains `barModel` (every bar with its label text, box, fill and ink; every block with its rect, text, fill and ink; the k chips) and `barLabels`. The bar fill starts from the old bar's tint (45% `--warm`) and is lightened toward the card only as far as `--ink` needs for 5:1 (45% in light, unchanged; 40% in dark); the blocks are a 22% tint. Bench: `build.py 5 5 --scratch`, `scratch-check.js`: "scratch-check 5.5: PASS 506 assertions" (01a: 489). Slide text, cards, notes, timing and frame counts are unchanged: the DOM text of every frame, extracted from the deck at `5133a2c` and from the new deck, differs only in the footers of slides 14 to 17 (item 3); the canvas texts differ only on slides 10 to 12 (the old "Molar mass" and its chip, the new bar labels); every slide keeps its frame count.

**Item 2, F7 zoom grouping (done).**
- `sharesLine(unit, boxes)` in `sims.html`: a neighbor's label box that the unit's 12 px clip would cut and that overlaps one of the unit's own labels vertically by more than half its height. Where any element column shares a line, `pctToFormula`'s columns give way to row units and "the elements" (01a's rule, now also for this case). Slide 18's glucose I do (`C6H12O6/pct`, `/formula`, `/k`) now zooms by row: "the elements", "percent by mass", "moles", "÷ smallest", "the empirical formula", "the k line".
- The same test found the case on slides 6 and 7: `reduceFormula`'s ÷ bridge columns showed the next column's element letter sliced on their own line (34 hits, e.g. "C bridge" with the neighbor "H"). Where the bridges share a line, they give way to one row unit, "the division" (the bridges and the new tiles), on all seven stages with bridges (deviation 2).
- `Fe2O3/round`: the row "round to 1 : 2?" is 114 px high (was 62) and holds the struck badge and "a different compound". The zoomed frame (`artifacts/02/frames/s17f3z7-light.jpg`) shows both; no sliced neighbor of that unit is "a different compound" (asserted in `zoomchecks.js`).
- New assertion in `zoomparts.js` (c), reported as a new `zoomchecks.js` row: in every zoomed state, no sliced neighbor text box overlaps a line of the unit's own text by more than half that line's height. Light: 462 sliced text boxes over 421 zoomed sub-units, 0 share a line (before the two fixes: 34 on slides 6 and 7).
- Sliced neighbors re-counted: 941 boxes over the zoomed states, 188 distinct, in 70 sub-units (01a: 209 in 77), listed in `artifacts/02/zoomparts-sliced-neighbours.txt`.

**Item 3, F8 the zoomed footer (done).** Slides 15 to 17: section label "Extension" (footer "Extension · Reading §5.5.3"). Slide 14: the reference "Reading §5.5.1, §5.5.2" alone still wrapped in 20 zoomed states (its longest cues), so the section label also became "Warm-up" (footer "Warm-up · Reading §5.5.1, §5.5.2"); both changes were needed. `zoomparts.js` (d), a new `zoomchecks.js` row: every frame at 1600 × 900, every unit of the Blank cycle zoomed in turn with the runtime's own `Deck.dot()`, the footer's left text one line: 979 zoomed states over 179 frames, 0 on two lines. `chem.js`'s footer check now expects "Extension · Reading §5.5.3" on slides 15 to 17 and "Warm-up · Reading §5.5.1, §5.5.2" on slide 14 (same count). xcheck maps every slide to the same objectives (it reads "Reading §5.5.x" from the footer; slides 15 to 17 still carry 5.5.3).

**Item 4, rebuild (done).** `python3 tools/slides-kit/build.py 5 5`: `unit5/slides-5-5.html` 282,870 bytes, 2,603 lines, md5 `5c8b55927b54468ff28aafa9c5d2f88a`.

**Item 5, blueprint (done).** Five lines in `unit5/blueprint.html`: the objectives table's Slides cells (5.5.1 "6 to 9", 5.5.2 "10 to 12", 5.5.3 "15 to 17"); the card's first item "Deck: 25 slides, extension 15 to 17, Honors combustion analysis 17. Checkpoints 19 to 22, predictions revisited 23, CER exit ticket 23, self-rating 24." (the rest of the item unchanged); the matrix row C.8(D) deck cell "Deck 5.5, slides 6 to 12; extension 15 to 17". `git diff --stat unit5/blueprint.html`: "1 file changed, 5 insertions(+), 5 deletions(-)". md5 `8ed6515e177707561b424babb5819c98`, 57,986 bytes. Diff in `artifacts/02/blueprint-diff.txt`.

**Item 6, xcheck (done).** "xcheck: 56 of 56 pass". The total is 56, not 58: the objective and matrix rows are one per listed slide, and the new numbers list 10 slides where the old listed 11 (5 to 8, 9 to 11, 12 to 15 → 6 to 9, 10 to 12, 15 to 17), once for the objectives and once for the matrix row. xcheck reads the walk's JSON, so it ran as `suite.py 5 5 --only walk,xcheck --theme light` (`--only xcheck` alone stops at the missing `walk-light.json`).

**Item 7, dark theme (done).** `suite.py 5 5 --theme dark` ran first (`artifacts/02/dark-first-run.txt`): "== 5.5: 16 of 17 pass, 1 fail, 1087.0 s". Every lesson audit passed in dark at the first run (walk, back, fonts, keys, readability, print, render3d, extras, chem 347, timing, supgap, zoom with the lesson's 26 rows, click, layout with overlap 0, contact, zoomsheet), so no lesson part needed a dark fix. The one FAIL is xcheck, which reads `walk-light.json` and a dark-only run writes none (`ENOENT … walk-light.json`); it passes in the light and both-theme runs (items 6 and 8). Eye checks in dark, at 1600 × 900 (`artifacts/02/frames/*-dark.jpg` and the dark sheets):
- `--e` #cc99ff: the k chips, the k tiles, "k (units in one molecule)", the "÷ smallest" rows and the ratio tiles read violet, distinct from the amber `--warm`.
- The black bead (`--bead-c` #50565c) on the dark panel: 2.24:1, mitigated by its `--ink` outline (14.38:1); the white and red beads 15.16 and 3.79:1, outlined the same. CPK carbon (#50565c): 2.24:1, mitigated by the sphere's outline and the white symbol (7.43:1); slide 8's benzene and acetylene read clearly.
- Fe and Mg discs (slides 16 to 18): symbols white on Fe (4.45:1), dark on Mg (7.14:1); NaCl's ions (slide 9) with their charges.
- The bar and its label: 5.23:1 (the dark bar tint is 40% `--warm`, set by the 5:1 rule); the blocks' text 8.17:1; acetylene's label on the panel 14.38:1.
- Struck values (`--bad` #f39886) with their strike line; the "illustration" and "simulated run, Lesson 5.4" badges in `--muted`; the three icons (ladder text 6.5, 5.85, 5.48:1 on their tints; the readout 6.5:1).
- `artifacts/02/contrast-dark.txt`: the rows of `artifacts/01/measurements/contrast.txt` in both themes, plus the bar label, acetylene's label, the block text and the icons' text.

**Item 8, final suite (done).** `suite.py 5 5 --theme both --matrix --out <scratch>/final`: "== 5.5: 23 of 23 pass, 0 fail, 3314.9 s" (`artifacts/02/suite-run.txt`). Zoom matrix 12 of 12 per theme, 0 fails (below). Layout overlap 0 intersections on 0 frames in both themes, no baseline. `build.py --all`: the six reference decks byte-identical (md5s under Repo state).

**Item 9, README (done).** `tools/slides-kit/README.md`, 9 lines added or extended, none removed: the opening deck list (`unit5/slides-5-5.html`), the handoff sentence (`docs/handoff-5-5.md` for 5.5), the docs table row, the `gen_scratch.py` row ("4.2, 5.1, 5.2, 5.3, 5.4 and 5.5 have one"), the build example `python3 build.py 5 5`, the Build markers sentence "Lesson 5.5 (built, `unit5/slides-5-5.html`): `01-head-55`, `02-runtime`, `02b-shared`, `sims-55`, `slides-55`, and the CSS marker `css-55` (it has a `css.css`).", and the xcheck dry run with the registry's 5.5 configuration (run: "xcheck --dry: every item found").

**Item 10, handoff (done).** `tools/slides-kit/docs/handoff-5-5.md` in the structure of `handoff-5-4.md`: deck facts, timers, the five animations with stages and slides, live stages and reduced motion, the molecules, the bar model, the Unit 5 color code with 5.5's additions in light and dark, the known limitations of reviews 01 and 01a, the blueprint form (the five places of item 5). It is longer than 5.4's (about 1,440 words against 1,110) because it adds the molecules and the bar model sections.

**Item 11, registry (done).** Unchanged: `built` stays true, and no test needed a change (the `mentions` row for slide 14 targets its title "Warm-up", which did not change).

## Verification

Final run, `suite.py 5 5 --theme both --matrix` (logs in `artifacts/02/logs/`, the run in `artifacts/02/suite-run.txt`):

| Audit | Verdict line |
|---|---|
| walk light | PASS · walk light: 179 states, max empty 25% (s13f8), PASS |
| walk dark | PASS · walk dark: 179 states, max empty 25% (s13f8), PASS |
| back light | PASS · back: 179 forward, 179 back, PASS |
| back dark | PASS · back: 179 forward, 179 back, PASS |
| fonts light | PASS · fonts: PASS |
| keys | PASS · keys: PASS 48 checks |
| readability | PASS · readability: PASS |
| print | PASS · print: PASS stage hidden=true, 25 slides, 179 frame lines, 14 PDF page(s) |
| render3d | PASS · render3d: PASS |
| extras | PASS · extras: PASS |
| chem | PASS · chem55 (deck): PASS 347 checks |
| timing | PASS · timing: period 1 43.25 min, period 2 41.5 min, PASS |
| supgap | PASS · supgap: 150 symbol+charge pairs checked, PASS |
| zoom light | PASS · zoom light: 979 zoomed states over 179 frames (re-flow 422, transform 557), … animation 114, part 421, … column 21, … row 30, …; min fill 62%; Back tests 25; PASS |
| zoom dark | PASS · zoom dark: the same counts; min fill 62%; Back tests 25; PASS |
| click | PASS · click: 10 graded checks, 3 Predict-now questions, 51 assertions, PASS |
| layout light | PASS · layout light: 179 frames, 26 visible option lists (stacked 11, row 15), max empty 25% (s13f8), gate 33%, clipped or ellipsized text: 0, overlap: 0 intersections on 0 frames, no baseline (5575 boxes (2331 DOM boxes, 1819 canvas labels, 1425 canvas shapes), 8 covered canvas labels, 44 spheres scenes (live moments included), 12 of 12 canvas animations instrumented), live: 2 frames at two moments, PASS |
| layout dark | PASS · layout dark: the same counts, overlap: 0 intersections on 0 frames, no baseline, PASS |
| xcheck | PASS · xcheck: 56 of 56 pass |
| contact light | PASS · contact-light-1.png (99 shots), contact-light-2.png (80 shots) |
| contact dark | PASS · contact-dark-1.png (99 shots), contact-dark-2.png (80 shots) |
| zoomsheet light | PASS · zoom sheet light: zoomsheet-light-1.png (99 shots) |
| zoomsheet dark | PASS · zoom sheet dark: zoomsheet-dark-1.png (99 shots) |

Summary: "== 5.5: 23 of 23 pass, 0 fail, 3314.9 s".

**Zoom matrix** (`artifacts/02/matrix-summary.txt`): light 12 of 12 (1024×768, 1366×768, 1536×864, 1920×1080, each at ×1, ×1.25, ×1.5; 289 zoomed states measured each), 0 fails; dark 12 of 12, the same, 0 fails.

**The lesson's zoom checks** (`zoomchecks.js`, 26 rows, all PASS in both themes; 01a had 23): zoomparts (a) 114 frames, 421 sub-unit boxes, 3,616 painter boxes, 0 cut; (b) 421 zoomed, 0 outside; sliced neighbors 941 boxes, 188 distinct, in 70 sub-units; (c) 462 sliced text boxes, 0 sharing a line; (d) 979 zoomed states over 179 frames, 0 footers on two lines. 421 sub-units against 01a's 461, and 979 zoomed states against 1,019: "the bar" and "the blocks" became one unit on 21 frames, the ÷ bridges one row on 11 frames, and slide 18's glucose columns gave way to rows.

**Bench:** `scratch-check.js` on `build.py 5 5 --scratch`: "scratch-check 5.5: PASS 506 assertions" (01a: 489; +15 bar model, +2 contrast; none dropped). Log: `artifacts/02/bench/scratch-check.log`.

**New assertion counts:**
- item 1f: `chem.js` +28 (25 bar model frames, 2 contrast, 1 icons): 319 → 347; bench +17: 489 → 506; `zoomchecks.js` +1 row ("the bar and the blocks" on 21 frames), and the `multipleK` row rewritten.
- item 2: `zoomchecks.js` +1 row (zoomparts (c), 462 sliced text boxes tested over 421 zoomed sub-units per theme); the `reduceFormula` and `pctToFormula` rows rewritten (row units "the division", slide 18's glucose rows, and no "a different compound" sliced from "round to 1 : 2?").
- item 3: `zoomchecks.js` +1 row (zoomparts (d), 979 zoomed states per theme); `chem.js`'s footer check rewritten for the new labels (count unchanged).

**Dark first run** (item 7): `artifacts/02/dark-first-run.txt`, 16 of 17 (xcheck needs the light walk; see item 7).

**Artifacts** (`workshop/artifacts/02/`, JPEG and text only, each file 800 KB or less, 13 MB):
- `frames/`: slide 10 every frame (light and dark), slide 11 `glycol/result` (f3), slide 12 `CH/two` (f1) and `half` (f6), slide 13's last frame (f8), slide 25 (light and dark); zoomed: "the bar and the blocks" on slides 10 (`s10f9z2`) and 12 (`s12f6z2`), slide 12's "acetylene" (`s12f1z2`), slide 18's glucose "moles" row (`s18f2z4`), `Fe2O3/round`'s "round to 1 : 2?" (`s17f3z7`), slide 16 zoomed with its footer (`s16f9z4`).
- `zoomparts-light-1.jpg` to `-6.jpg` (257 shots of 74 instances), `zoomparts-sliced-neighbours.txt`.
- `sheets/`: contact and zoom sheets in both themes, each PNG converted to JPEG and split in two halves (`-a`, `-b`) to stay under 800 KB.
- `matrix-summary.txt`, `logs/` (every audit's log, the zoomparts logs of both themes, and `xcheck-item6.log`), `suite-run.txt`, `dark-first-run.txt`, `contrast-dark.txt`, `blueprint-diff.txt`, `bench/scratch-check.log`.

## Repo state

- `unit5/slides-5-5.html`: md5 `5c8b55927b54468ff28aafa9c5d2f88a`, 282,870 bytes (01a: `5d2292a8c1f7d27f4590896961b37e82`, 276,441 bytes).
- `unit5/blueprint.html`: md5 `8ed6515e177707561b424babb5819c98`, 57,986 bytes.
- `build.py --all`, the six reference decks unchanged: 4.1 `ebd342f1ee0e11c47157141cf3b2a59b`, 4.2 `c3fa219a806963f9a66c3baf643153f4`, 5.1 `f5bdd830591d8d23583af5409ad4dc98`, 5.2 `6e65af0fa5ac3dd4cd087b23cb0120f8`, 5.3 `44876806ce72dfde1cc9639f00d621d2`, 5.4 `adb1eab7fade3e6f2f0b30fe42d89e43`; 5.5 rebuilds to the same `5c8b5592…`.
- `grep -c "…" unit5/slides-5-5.html`: 0.
- `git status --short`:
```
 M tools/slides-kit/README.md
 M tools/slides-kit/parts/lessons/5-5/chem.js
 M tools/slides-kit/parts/lessons/5-5/css.css
 M tools/slides-kit/parts/lessons/5-5/facts.js
 M tools/slides-kit/parts/lessons/5-5/gen_slides.py
 M tools/slides-kit/parts/lessons/5-5/scratch-check.js
 M tools/slides-kit/parts/lessons/5-5/sims.html
 M tools/slides-kit/parts/lessons/5-5/slides.html
 M tools/slides-kit/parts/lessons/5-5/zoomchecks.js
 M tools/slides-kit/parts/lessons/5-5/zoomparts.js
 M unit5/blueprint.html
 M unit5/slides-5-5.html
?? tools/slides-kit/docs/handoff-5-5.md
?? workshop/artifacts/02/
?? workshop/reports/02-final-5-5.md
```
No background process is left running.

## Deviations

1. **The bar is 64 px high, not 60** (item 1a allows raising it only if the label needs it). A 36 px label with 12 px above and below needs 60 px measured to the bar's outer edge, but the bar has a 3 px stroke, so at 60 px only 10.5 px would be clear inside it. At 64 px the label has 14 px to the edge, 12.5 px inside the stroke. The blocks stay 60 px.
2. **`reduceFormula`'s ÷ bridges became one row unit, "the division"** (slides 6 and 7, all seven stages with bridges). Item 2 names the `pctToFormula` ladders, but the new assertion (c) found the same defect on the bridges: each bridge column showed the next column's element letter sliced on its own line (34 hits). The fix is the item's own rule (columns that are not separable give way to rows), applied by the same `sharesLine` test.
3. **xcheck runs with the walk.** `suite.py 5 5 --only xcheck` alone fails before any row (`ENOENT … walk-light.json`), so item 6 ran `--only walk,xcheck --theme light`. Its total is 56, not 58: the new blueprint numbers list one slide fewer for the objectives table and one fewer for the matrix row (10 against 11 each).
4. **The handoff is about 30% longer than 5.4's** (1,440 words against 1,110): item 10 adds the molecules and the bar model, which 5.4's handoff does not have.
5. **`contrast-dark.txt` has extra rows** for the icons' text and acetylene's label beside its bar, besides the rows item 7 lists.

## Open questions

1. **`ic-empirical` on slide 13 renders its letters at about 22 px** (its font size 34 in a 64 px high icon, scale 0.64), below the 34 px floor that item 1e states for icon text; on slide 25 the same icon renders at 61 px. Item 1e says `ic-empirical` stays, so it is unchanged. The same 64 px header icons hold `ic-glumodel` and the new `ic-sixblocks`, which have no text.
2. **Slide 13's last frame** (unchanged since 01a) breaks the first write frame "Formaldehyde and glucose share the same percents because ____." before its final period, which then stands alone on the next line (`artifacts/02/frames/s13f8-light.jpg`). Slide text could not change in this step.
3. The dashed dividers proposed to the teacher were replaced by blocks hanging from the bar (item 1b); the orchestrator reports this to the teacher, as the brief says.
