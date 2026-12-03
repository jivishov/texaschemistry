# Brief 02: Final step for deck 5.5 (the teacher's remark, zoom grouping, zoomed footer, blueprint numbers, both themes, zoom matrix, README, handoff)

Step: 02 (last) · Kind: final · Lesson: 5.5 · Effort: extra-high · Time box: items 1 to 11 only, about 4 hours including suite runs · Implementer: a new in-session agent

## Goal
Finish deck 5.5 as accepted after fix round 01a (`5d2292a8c1f7d27f4590896961b37e82`, 179 frames). Item 1 is the teacher's remark from the review round; items 2 and 3 are review 01a's F7 and F8.
- The bars of the k animation say what they are.
- The deck's icons match what the animations draw.
- Zoomed sub-units read cleanly.
- Every footer fits one line, zoomed or not.
- The blueprint carries the 5.5 numbers.
- The suite passes in both themes with the zoom matrix once.
- The kit README and `docs/handoff-5-5.md` are written.

Beyond items 1 to 3, change a lesson part only if a dark-theme or matrix audit fails, and say so. Done means every audit passes in both themes (xcheck now 58 of 58 or the new total), the new assertions pass, the six other registered decks rebuild byte-identical, and report 02 is written.

## Read first
1. `workshop/reviews/01a-fixes-5-5.md` (F7, F8, the audit table) and `workshop/reviews/01-deck-5-5.md` (deviations and open questions as decided).
2. `workshop/plan/5-5.md` revision 3:
   - section 3 (color);
   - section 4, `multipleK` and `pctToFormula`;
   - section 5, slides 10 to 13 and 25, with the "Blueprint alignment" paragraph after slide 25;
   - sections 9 to 11.
3. RULES.md 2 (sizes, no overlap), 4 (zoom), 11 (suites); KIT.md; `workshop/IMPLEMENTER.md` ("Suites per step", "Never").
4. Your parts: `tools/slides-kit/parts/lessons/5-5/` (`sims.html` section 4 `multipleK` and section 5 `pctToFormula`, `gen_slides.py` with the `ic-*` symbols and slides 10 to 17 and 25, `chem.js`, `zoomchecks.js`, `zoomparts.js`, `gen_scratch.py`, `scratch-check.js`, `css.css`, `budget.json`); `workshop/reports/01-deck-5-5.md` and `01a-fixes-5-5.md`; `workshop/artifacts/01a/zoomparts-sliced-neighbours.txt`.
5. For items 6 to 8: `unit5/blueprint.html` section `l55` and section `matrix`; `tools/slides-kit/README.md`; `tools/slides-kit/docs/handoff-5-4.md` (the model for the 5.5 handoff).

## Build
1. **The teacher's remark: the bar says what it is** (`multipleK`, slides 10 to 12; then the icons). The teacher asked "What do the thick bars represent?" Today the molar mass sits as a chip on the row above, the bar is blank, and the blocks sit in a separate row under a label line. The screen never says that the bar is the molar mass; only slide 10's notes do. Fix it with the bar model that students know from math, whole on top and equal parts under it.
   - a. **The bar names itself.**
     - The label "molar mass · 60.05 g/mol" (each compound's own value) is drawn inside the bar, centered, in `--ink`, at least 36 px, with at least 12 px of padding. It replaces the chip and the "Molar mass" word on the row above. The row above keeps only the compound's name (no name on `styrene/given`, as now).
     - On `half/given` and `half` the label is "molar mass", because the student's illustration has no value.
     - On `CH/two` (slide 12), benzene's bar holds its label. Acetylene's bar is too short, so its label sits just past the bar's right end: at most 12 px away, centered on the bar's height, never touching the k chip.
     - Raise the bar's height only if the label needs it.
   - b. **The blocks sit directly under the bar.** The blocks touch the bar (a gap of 0 to 4 px), left edges aligned to 1 px. When the blocks fill the bar, their edges divide it visibly into k equal parts, and the last block ends at the bar's right end within 2 px.
     - The label line "empirical formula mass (mass of CH₂O)" moves under the blocks. The k line, tiles, check lines and results follow, and the rows reflow inside the room.
     - This replaces the dashed dividers proposed to the teacher. A dashed line across the bar would cut the label: at k = 2 it falls in the bar's middle, where the label sits. The orchestrator reports this change to the teacher.
   - c. **Checks stay fair.** The `given` stages (`acetic/given`, `glucose/given`, `benzene/given`, `styrene/given`) still show the bar and one block, with no count, no k and no division marks. `half/given` still shows two and a half blocks and no verdict.
   - d. **One zoom unit.** The bar, its blocks and the label line under them form one zoom unit, "the bar and the blocks", on every stage. Its box encloses everything those parts draw (01a's assertion (a)). On `CH/two`, each compound's name, bar, label and blocks stay one unit, as now.
   - e. **Icons, the same model.**
     - `ic-sixblocks` (slide 13's third column and slide 25's "Finding the multiple"): six blocks directly under the bar, touching it, edges aligned, spanning its width.
     - `ic-ladder` ("From percent to formula") is three empty outlined boxes today, which say nothing. Give each row its step as the finder draws it, in the finder's colors: "g" (`--warm`), "mol" (`--accent`), "ratio" (`--e`), top to bottom. Small down arrows between rows if they fit.
     - `ic-crucible` ("From lab masses") reads as a cup. Keep the crucible: slide 16's lab masses come from 5.4's crucible experiment. Set it on a balance with a readout in `--warm` showing "0.403 g" (slide 16's product mass), or "g" if the value cannot meet the size floor.
     - Change only the 5.5 copies of these symbols in `gen_slides.py`. 5.4's parts stay untouched.
     - Every text in an icon renders at 34 px or more at 1600 × 900, the student-facing floor (RULES 2). `ic-empirical` stays.
     - Update the aria-labels to describe the new drawings.
   - f. **Assertions** (`chem.js` or `zoomchecks.js`, lesson-local), with counts in the report:
     - every `multipleK` stage with a bar draws its label's text box inside the bar (acetylene: beside it, as in a);
     - the label reads "molar mass · M g/mol" with the bar's own M, or "molar mass" on `half`;
     - the blocks' top edge is 0 to 4 px under the bar's bottom edge, and their left edges are aligned;
     - k blocks end within 2 px of the bar's right end;
     - no `given` stage draws more than one block.
     - Text-on-fill contrast: the bar's label on the bar's fill and the blocks' text on the blocks' fill, at least 4.5 : 1 in both themes.
   - g. Update `meta()`, `chem.js`, `scratch-check.js` and the bench (`gen_scratch.py`) to the new drawing. Re-run the bench and report its count, with no assertion dropped. Slide text, cards, notes, timing and frame counts do not change.
2. **F7, zoom grouping** (review 01a).
   - In a ladder whose columns are not separable, the column units give way to row units, as 01a already does on five `pctToFormula` stages. Not separable means a neighbor column's text box shares a line with the unit's own text. The case in point is slide 18's glucose I do (`C6H12O6/formula`, `C6H12O6/k`): the zoomed carbon column shows "40.00 ÷ 12.011 = 6.7…" on its own line.
   - `Fe2O3/round`: the struck badge "round to 1 : 2?" and its explanation "a different compound" form one unit.
   - New assertion in `zoomchecks.js`: in every zoomed state, no neighbor text box that is sliced at the view's edge overlaps a line of the unit's own text by more than half that line's height.
   - Re-count the sliced neighbors (01a: 209 distinct, in 77 sub-units) and list them again.
3. **F8, the zoomed footer.** While zoomed, the runtime's cue wraps the footer's left text to two lines on slides 14 to 17. Shorten the lesson's section labels or references so that every footer fits one line, zoomed or not, on every frame and every zoomed state.
   - Slides 15 to 17: the section label "Extension: percent to formula" becomes "Extension" (slide 16 covers lab masses too).
   - Slide 14: first change the reference "Reading §5.5.1 and §5.5.2" to "Reading §5.5.1, §5.5.2". If the footer still wraps, the section label "Warm-up, period 2" becomes "Warm-up". Say which you needed.
   - xcheck and `chem.js` must still map each slide to the same objectives.
   - Extend 01a's footer assertion to the zoomed states (`zoomchecks.js`). No shared change.
4. **Rebuild.** `python3 tools/slides-kit/build.py 5 5`; the md5 and size of the new deck.
5. **Blueprint, numbers only** (`unit5/blueprint.html`; five lines, nothing else):
   - section `l55`, objectives table, the Slides cell of each row:
     - 5.5.1 "5 to 8" → "6 to 9";
     - 5.5.2 "9 to 11" → "10 to 12";
     - 5.5.3 "12 to 15" → "15 to 17".
   - section `l55`, card "Slides and missions (`formula`)", the first list item becomes: "Deck: 25 slides, extension 15 to 17, Honors combustion analysis 17. Checkpoints 19 to 22, predictions revisited 23, CER exit ticket 23, self-rating 24." The rest of the item stays.
   - section `matrix`, row C.8(D), the deck cell: "Deck 5.5, slides 6 to 12; extension 15 to 17". The other cells stay.
   - `git diff --stat unit5/blueprint.html` shows 5 changed lines; give the new md5. Save the diff as `artifacts/02/blueprint-diff.txt`.
6. **xcheck**: `suite.py 5 5 --only xcheck`: every row passes (58 of 58 or the new total).
7. **Dark theme**: run `suite.py 5 5 --theme dark` first. Fix only what fails, and only in lesson parts (`css-55`, `sims-55`).
   - Check by eye on the dark sheets:
     - the `--e` violet `#cc99ff` rule copied from `css-51`;
     - the black bead and its outline, and the CPK carbon on the dark animation panel (the shared `#50565c`: record the ratio and the outline and symbol mitigation, as 5.4 did);
     - Fe and Mg discs;
     - the NaCl lattice's ions;
     - the bar, its label and the blocks (item 1);
     - struck values;
     - the "illustration" and "simulated run" badges;
     - the k tiles;
     - the three changed icons.
   - Record dark ratios in `artifacts/02/contrast-dark.txt`: the same rows as `artifacts/01/measurements/contrast.txt`, plus the bar label and block text rows, in both themes.
8. **Final suite**: `suite.py 5 5 --theme both --matrix --out <scratch>`.
   - Every audit passes in both themes.
   - The zoom matrix: 12 of 12 viewport and scale combinations per theme, 0 fails.
   - Layout overlap: 0 in both themes, no baseline.
   - No shared part changes, so the reference decks need only `build.py --all` byte-identity:
     - 4.1 `ebd342f1ee0e11c47157141cf3b2a59b`
     - 4.2 `c3fa219a806963f9a66c3baf643153f4`
     - 5.1 `f5bdd830591d8d23583af5409ad4dc98`
     - 5.2 `6e65af0fa5ac3dd4cd087b23cb0120f8`
     - 5.3 `44876806ce72dfde1cc9639f00d621d2`
     - 5.4 `adb1eab7fade3e6f2f0b30fe42d89e43`
9. **README** (`tools/slides-kit/README.md`): add 5.5 wherever 5.4 is listed:
   - the opening deck list;
   - the handoff sentence and the docs table row `docs/handoff-5-5.md`;
   - the `gen_scratch.py` row;
   - the build command example;
   - the Build markers paragraph: "Lesson 5.5 (built, `unit5/slides-5-5.html`): `01-head-55`, `02-runtime`, `02b-shared`, `sims-55`, `slides-55`, and the CSS marker `css-55`";
   - the xcheck dry-run example, with the 5.5 configuration from the registry.

   Keep every existing line; no other edits.
10. **Handoff** `tools/slides-kit/docs/handoff-5-5.md`, in the structure and length of `handoff-5-4.md`:
    - **Deck facts:** 25 slides, the frame count, 10 checks on slides 6 to 12 and 15 to 17, periods 1 to 13 (43.25 min) and 14 to 25 (41.5 min), the build and suite commands, the markers.
    - **Timers.**
    - **The five animations:** their stages and slides, with live stages and reduced motion.
    - **The molecules:** one scale of 0.968 px per pm, Cordero radii, carbon by its bond orders, glucose's still view [−25°, 46°] and why.
    - **The bar model of item 1.**
    - **The Unit 5 color code with 5.5's additions,** in light and dark: the beads, Fe and Mg in 5.4's colors.
    - **Known limitations,** as decided in reviews 01 and 01a:
      - slide 13's rows are not zoom units;
      - the H-sphere `--line` outline is for a later kit round;
      - CPK carbon on the dark panel;
      - Fe against the grams amber, and Mg against `--ok`;
      - neighbors sliced at a zoomed view's edge;
      - the runtime's zoom cue length.
    - **The blueprint form for 5.5:** the five places of item 5.
11. **Registry**: `built` stays true. Change the 5.5 entry only if a test needs it (say why), e.g. a `mentions` count after item 3.

## Verify
- The full frames at 1600 × 900 under `artifacts/02/frames/`:
  - slide 10, every frame;
  - slide 11 at `glycol/result`;
  - slide 12 at `CH/two` and `half`;
  - slide 13's last frame;
  - slide 25;
  - one zoomed state each of `the bar and the blocks` (slides 10 and 12), slide 18's glucose rows, and `Fe2O3/round`;
  - slide 16 zoomed (the footer);
  - the same slide 10 and 25 frames in the dark theme.
- The zoomparts sheet again (`artifacts/02/zoomparts-light-*.jpg`) and the sliced-neighbor list.
- Final contact and zoom sheets in both themes (`artifacts/02/sheets/`), the matrix summary, every audit's log, and `suite-run.txt`. JPEG only, each 800 KB or less, no PNG, no per-press folders.
- In the report, with the verdict lines:
  - the suite's `==` summary line and each audit's line per theme, plus the zoom matrix per theme;
  - the bench count;
  - the new assertion counts (items 1f, 2 and 3);
  - the md5 and size of `unit5/slides-5-5.html` and `unit5/blueprint.html`;
  - the six reference md5s from `build.py --all`;
  - `grep -c "…" unit5/slides-5-5.html` = 0;
  - `git status --short`. It should show only:
    - `unit5/blueprint.html`;
    - `tools/slides-kit/README.md`;
    - `tools/slides-kit/docs/handoff-5-5.md`;
    - files under `tools/slides-kit/parts/lessons/5-5/`;
    - the 5.5 registry entry, if item 11 needed it;
    - `unit5/slides-5-5.html`;
    - `workshop/reports/02-final-5-5.md`;
    - `workshop/artifacts/02/`.

## Constraints
- **Files allowed to change:** only those in the `git status` list above.
- **No shared changes:** no shared part, audit, `build.py` or `suite.py` change. If one seems needed, stop and report instead.
- **Blueprint:** numbers only, five lines.
- **Git:** no git state changes; the orchestrator commits.
- **Rejected decks:** never read them (anything under `unit5/old-slides/` except its README).
- **Rules:** never loosen a gate or skip a failing audit; never truncate text to fit.
- **Scratch work outside the repo:** `/tmp/claude-0/-home-user-texaschemistry/062790e8-acc2-53c2-9d45-898e60b5037b/scratchpad/impl02`.

## Report
Write `workshop/reports/02-final-5-5.md` with `templates/report.md`:
- each item 1 to 11, done or not, with the evidence;
- the verification above;
- the repo state;
- deviations with reasons;
- open questions.

Stop and report. The orchestrator reviews, writes `workshop/FINAL.md` and commits.
