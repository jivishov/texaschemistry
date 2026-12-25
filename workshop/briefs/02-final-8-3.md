# Brief 02: final step for deck 8.3 (blueprint lines, dark theme, zoom matrix, final suites, README, handoff)

Step: 02 · Kind: final · Lesson: 8.3 · Effort: as spawned (the step 01 agent, resumed) · Time box: none, but no refactoring and no new features

## Goal
Finish deck 8.3 for the merge. The teacher accepted the deck at the gate on 2026-12-25: "Deck accepted, go on with step 02; leave 8.1 as is". The accepted deck is 6dcb65fb, md5 27d7f5a58bda9ee656e469aee07c72a5.

This step:
- gives `unit8/blueprint.html` the planned 8.3 lines, so xcheck passes in full in the repo;
- proves the dark theme and the zoom matrix;
- runs the final suites;
- adds 8.3 to the kit README;
- brings `docs/handoff-8-3.md` to its final state.

**Done** means:
- the final suite, with both themes and the matrix, passes every audit, xcheck included;
- the 22 reference decks stay byte-identical, and 8.1's walk and xcheck still pass in full on the edited blueprint;
- the report `reports/02-final-8-3.md` and the artifacts under `artifacts/02/` are committed and pushed.

## Read first
1. `workshop/reviews/01-deck-8-3.md` and `workshop/reviews/01a-fix-8-3.md`.
2. `workshop/ASSIGNMENT.md`, note 7 (small screens waived).
3. `workshop/artifacts/01/deck-xcheck-scratch-blueprint.txt`, the last part: your own scratch blueprint's lines.
4. `tools/slides-kit/docs/handoff-8-1.md`, "Blueprint" and the lines each lesson adds.

## Build
**1. Blueprint, `unit8/blueprint.html`.** Make exactly the edits in this table, which are your scratch copy's diff, and nothing else.
- Keep the line endings (LF, no CR).
- The objective wording stays.
- The 8.2 workshop edits the same shared lines (a, e) on its own branch, and the orchestrator joins them at the merge. Write only 8.3's part.

| | Where | Old | New |
|---|---|---|---|
| a | the Teach line (line 114) | "Teacher deck of 26 slides in Lesson 8.1;" | "Teacher deck of 26 slides in Lessons 8.1 and 8.3;" |
| b | section `l83`, the objectives table's head (line 234) | `…<th style="width:12%">Reading</th></tr>` | `…<th style="width:12%">Reading</th><th style="width:12%">Slides</th></tr>` |
| c | section `l83`, objective rows 8.3.1 to 8.3.4 (lines 236 to 239) | each row ends `<td>§8.3.k</td></tr>` | add a last cell: `<td>6, 7, 12</td>`, `<td>8 to 12, 15</td>`, `<td>16</td>`, `<td>17, 18</td>` |
| d | section `l83`, the "Models and missions" card (line 256) | its list ends `<li>Item bank: 20 items (12 reading, 8 slides)</li></ul>` | add `<li>Deck: 26 slides. Checkpoint 20 to 23, predictions revisited 24, CER exit ticket 24, self-rating 25.</li>` before `</ul>` |
| e | the matrix, three rows (lines 380 to 382) | each 8.3 row ends with its case-file cell | add a last cell: "Deck 8.3, slides 6, 7, 12, 16" (C.11(B) unsaturated, saturated, supersaturated); "Deck 8.3, slides 8 to 12, 15" (C.11(C) solid solubility); "Deck 8.3, slides 17, 18" (C.11(C) gas solubility) |
| f | the note under the matrix (line 390) | "(Lesson 8.1 so far)" | "(Lessons 8.1 and 8.3 so far)" |

Save the result's diff as `artifacts/02/blueprint-edits.diff`, and give it in the report.

**2. xcheck, unchanged.**
- Before step 1, run `XCHECK_DRY=1` on every registered deck that uses xcheck, against the current blueprint. Save it as `artifacts/02/xcheck-dry-before.txt`.
- After step 1, run it again into `artifacts/02/xcheck-dry-after.txt`. Every other deck's lines must be byte-identical. Only the `l83` block changes, and it reads the new cells.
- Run `suite.py 8 3 --only walk,xcheck --theme light`. Every line must pass; give the count, which should be the scratch run's 106.
- Run `suite.py 8 1 --only walk,xcheck --theme light`. 8.1 shares the blueprint, so give its count; it should be 107 of 107, as at 8.1's merge.

**3. Dark theme.**
- Run `suite.py 8 3 --theme dark` (matrix off) first. Fix only what fails, and only in `parts/lessons/8-3/`.
- Then check by eye on the dark contact and zoom sheets, at full size where a tile raises a question:
  - **`bus`:** the bus body and windows, the riders' heads in both tints, the "bus stop" sign, the two people waiting, and the chips.
  - **`pond`:**
    - the water, the earth banks and the grass;
    - the sun and the moon;
    - the fish, the plants and the bubbles;
    - the oxygen bar in `--e`, with "oxygen", "more" and "less";
    - the "fish, algae and plants still use oxygen" label.
  - **`sat`:**
    - the beaker, the spoon and the sugar bowl;
    - the `--solute` particles and the solid's squares;
    - the zoom circle and its leader line;
    - the outlined particles and squares on `close`;
    - the two counters and the "dissolved: still 12" chip.
  - **`seed`:** the three beakers and the A, B, C letters; the crystals; the "join" and "leave" arrows; the stage labels.
  - **`curves`:**
    - the axes, ticks and gridlines;
    - the axis titles in `--temp` and `--warm`;
    - all seven curve tints and their names, and the halo on a highlighted curve;
    - the dashed guides and the hollow rings on `flat/q`;
    - the points, the chips and the brackets;
    - the two insets on `above/two`, and the `cool` beaker with its "crystals" leader;
    - the `sum` labels.
  - **`warmer`:** the pouch and its seam, the disc, the crystals, the `--temp` chips, the pot, the tongs and the bubbles.
  - **`gas`:**
    - the `--e` axis title, the points, the line and the chips;
    - the O₂ molecules (O discs with letters) and their motion lines;
    - the cold and warm panels;
    - the glass, its bubbles and the chips.
  - **The rest:**
    - slide 5's legend and word-card icons;
    - slide 7's table and slide 14's warm-up table;
    - the word-bank chips, the routine rails and the timers;
    - the self-rating rows;
    - the Next cards;
    - the picked-option style: click a wrong option, then the right one, on one check.
- Record the ratios in `artifacts/02/contrast.txt`, measured on the final deck in both themes. Cover the rows of `artifacts/01/contrast.txt`.
  - Text needs 4.5 : 1 at least.
  - Shapes and strokes need 3 : 1 against their background, or an outline that reaches it.

**4. Final suite:** `suite.py 8 3 --theme both --matrix --out <scratchpad>/final`.
- Every audit passes in both themes, and xcheck passes every line.
- The zoom matrix passes every viewport and scale combination per theme; give the counts per theme.
- Layout overlap is 0 in both themes, with no baseline.
- `chem.js` passes. Also run it on its own in the dark theme, and give both counts.
- **The teacher's note 7.** A fail only in a phone-size or tablet-size cell of the matrix or the layout audit is not fixed. List it in the report under "Small screen, waived by the teacher's rule", with the audit, the cell and the slide.
  - Fails at laptop or projector sizes are fixed as before.
  - Never make the projected slide worse (smaller type, cramped pictures) to satisfy a small screen.
- **The 2.2-zoom nowrap check by hand** (teacher's note 5). If a dark-theme or matrix fix changed any frame's layout, run your `nowrap.js` scan again on those frames and give the result.
- **Run time.** Start the long run with the Bash tool's `run_in_background` and a `timeout` of 7200000 ms, or run it in parts with `--only` in the foreground, each part under 600000 ms. Never report a cut-off run's partial log as a pass.

**5. Rebuild check.**
- Give the text diff of every frame against the 01a deck (`27d7f5a5…`), taken from the walk logs' frame texts. Expect none, unless a dark fix changed text.
- Build every registered deck with `--out` to the scratchpad. The 22 reference md5s must be those in `plan/8-3.md` section 9. Save the list as `artifacts/02/build-all.txt`.

**6. README, `tools/slides-kit/README.md`.** Add 8.3 wherever 8.1 is listed, as new text only, and do not reflow other lines. Where 8.1 has a line of its own, give 8.3 a line of its own right after it, so that the merge with 8.2's lines stays simple.
- **Line 11:** a sentence for deck 8.3 (`unit8/slides-8-3.html`, lesson text `unit8/lesson-8-3.html`, no reading file, handoff `docs/handoff-8-3.md`), on its own line after 8.1's.
- **The `gen_scratch.py` row (line 32):** "as do 7.4 and 8.1" becomes "as do 7.4, 8.1 and 8.3".
- **The docs table:** a row for `docs/handoff-8-3.md`, after 8.1's (line 59). It lists the deck facts, timers, the seven animations and their 46 stages, the color code additions (`--temp`, the seven curve tints) with contrast in both themes, the data and its sources, the bench, the blueprint lines, and the layout lessons.
- **The build examples:** `python3 build.py 8 3                                   # 8.3 -> unit8/slides-8-3.html`, after 8.1's (line 84).
- **The Build markers paragraph:** "Lesson 8.3 (built, `unit8/slides-8-3.html`): `01-head-83`, `02-runtime`, `02b-shared`, `sims-83`, `slides-83`, and the CSS marker `css-83` (it has a `css.css`).", after 8.1's (line 127).
- **The xcheck section:** the dry-run example for 8.3, after 8.1's (lines 326 to 328): `"lesson": "8.3"`, `"section": "l83"`, `"next": "l84"`, `"form": "unit6"`, `"teks_rows": {"C.11(B)": ["8.3.1", "8.3.3"], "C.11(C)": ["8.3.2", "8.3.4"]}`, and the four objectives.

Save the diff as `artifacts/02/readme.diff`.

**7. Handoff, `tools/slides-kit/docs/handoff-8-3.md`.** Bring it to its final state:
- the state line with the final md5 and size;
- the contrast table with both themes, as measured in step 3;
- the blueprint lines this lesson added;
- what 8.4 to 8.6 copy from 8.3 and what they replace:
  - the `sim83` contract;
  - the graph painter `curves` and its curve tints;
  - the crop fix in `fitCrops` (the chip box marked as a label);
  - the `--temp` caution next to `--dplus`;
- the layout lessons, the 01a crystals leader included.

**8. Registry:** no change. If a field must change, stop and report it instead.

## Verify
This is in Build, items 2 to 5. Artifacts go under `workshop/artifacts/02/`:
- the dark contact and zoom sheets, and the final light contact and zoom sheets, all as JPEG under 800 KB;
- the matrix summary per theme;
- `contrast.txt`, `blueprint-edits.diff`, `readme.diff`;
- the two xcheck dry runs and `build-all.txt`;
- the final suite log.

## Constraints
- **Files allowed to change:**
  - `tools/slides-kit/parts/lessons/8-3/**`;
  - `unit8/slides-8-3.html`, by `build.py` only;
  - `unit8/blueprint.html`, the edits a to f only;
  - `tools/slides-kit/README.md`, the lines in item 6 only;
  - `tools/slides-kit/docs/handoff-8-3.md`;
  - `workshop/reports/02-final-8-3.md`;
  - `workshop/artifacts/02/**`.
- **Not allowed:**
  - `parts/shared`, any audit, `build.py`, `suite.py` or `registry.json`;
  - another lesson's parts, 8.1 included: the teacher said "leave 8.1 as is";
  - the unit and lesson pages. The 8.3 Slides links are switched on at merge prep, by the orchestrator.
- **Commits:** checkpoint commits "[implementer] 02 checkpoint: …", pushed, at least after item 2 and after the dark run. The last commit is "[implementer] 02: final step for deck 8.3 (blueprint, dark theme, zoom matrix, README, handoff); final suite <N> of <M>".
  - Stage named paths only, never `git add -A`.
  - Push with `git push -u origin claude/workshop-unit8-8-3` only.
  - Never push to `main`.
- No `send_message`, no `send_later`.

## Report
`workshop/reports/02-final-8-3.md`, from `templates/report.md`. It gives:
- the final deck md5 and size;
- the final suite tally per audit and per theme;
- the zoom matrix counts per theme;
- the xcheck counts for 8.3 and 8.1;
- the bench and chem counts;
- the dark-theme fixes, if any;
- the waived small-screen fails, if any;
- the blueprint and README diffs.

Then a final message of under 400 words.
