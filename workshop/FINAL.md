# FINAL: Unit 5, Lesson 5.5 deck (Empirical and molecular formulas)

Workshop on branch `claude/loving-cori-8ru907` over `main` (bd0ff46), in-session lean mode, run per `workshop/ORCHESTRATOR.md`. Pull request: https://github.com/jivishov/texaschemistry/pull/6, merged into `main` on the teacher's word ("fix the note, then merge"). Status: **done**.

## What is on the branch
- **The deck, `unit5/slides-5-5.html`.**
  - 25 slides and 179 frames.
  - 10 graded checks (slides 6 to 12 and 15 to 17) and 3 Predict-now questions.
  - Period 1 is slides 1 to 13 (43.25 min); period 2 is slides 14 to 25 (41.5 min).
  - The extension is slides 15 to 17; the Honors combustion analysis is in slide 17's notes.
  - Built by `python3 tools/slides-kit/build.py 5 5`, never hand-edited.
  - **md5 `4c00c2f2362c353084281678d3145498` (284,502 bytes, 2,614 lines)**, reproduced by the orchestrator's own rebuild.
- **The lesson parts, `tools/slides-kit/parts/lessons/5-5/`.**
  - Five animations with 72 stages in `sims.html`: `beadBags`, `reduceFormula`, `molFamily`, `multipleK` and `pctToFormula`.
  - The deck generator `gen_slides.py` and `budget.json`.
  - `chem.js` (352 checks), with its independent recomputation `facts.js`.
  - `zoomchecks.js` (25 rows) and `zoomparts.js`.
  - `css.css` (`css-55`).
  - The bench: `gen_scratch.py` and `scratch-check.js` (506 assertions).
- **`unit5/blueprint.html`:** the 5.5 numbers only, in five lines.
  - The three Slides cells.
  - The deck line: "Deck: 25 slides, extension 15 to 17, Honors combustion analysis 17. Checkpoints 19 to 22, predictions revisited 23, CER exit ticket 23, self-rating 24."
  - The C.8(D) matrix cell.

  md5 `8ed6515e177707561b424babb5819c98`.
- **`unit5/old-slides/slides-5-5.html`:** the rejected deck, byte for byte (`1e8c6d78…`, 842,699 bytes). It is named on the last line of `unit5/old-slides/README.md` and was never read.
- **Kit records.**
  - `tools/slides-kit/registry.json`: the 5.5 entry (built).
  - The README: 5.5 wherever 5.4 is listed.
  - `docs/handoff-5-5.md`: deck facts, timers, animations and stages, the molecules, the bar model, the color code with 5.5's additions, limitations, blueprint form.
- **One audit change:** `tools/slides-kit/audits/xcheck.js` reads the optional "; extension A to B" group in a Unit 5 matrix row (step 01, B10; two lines in `parse5`). The orchestrator dry-ran the parser on the blueprint for 5.1 to 5.5: every item is found.
- **Unchanged throughout.**
  - The six reference decks are byte-identical: 4.1 `ebd342f1ee0e11c47157141cf3b2a59b`, 4.2 `c3fa219a806963f9a66c3baf643153f4`, 5.1 `f5bdd830591d8d23583af5409ad4dc98`, 5.2 `6e65af0fa5ac3dd4cd087b23cb0120f8`, 5.3 `44876806ce72dfde1cc9639f00d621d2`, 5.4 `adb1eab7fade3e6f2f0b30fe42d89e43`.
  - No shared part, `build.py` or `suite.py` changed.
- **Workshop record.**
  - `ASSIGNMENT.md`, `lessons/5-5.md`, `plan/5-5.md` (revision 3).
  - Briefs 01, 01a, 02, 02a and 02b, with their reports and reviews, and `log.md`.
  - The step artifacts (`artifacts/01`, `/01a`, `/02` and `/02a`, with the final sheets in both themes in `artifacts/02a/sheets/`) were removed before the merge. They stay in the branch history at `8e8c220`.
- **The Unit 5 page, `unit5/index.html`:** the 5.5 Slides link is switched on, in the same form as 5.4's (one line).

## Suite summary
**Deck `c0eb99ba…` (02a), both themes:**
- `suite.py 5 5 --theme both` gives **23 of 23 PASS**:
  - walk: 179 states per theme, max empty 25%;
  - back: 179 forward and 179 back;
  - fonts, keys (48), readability, print (25 slides, 14 pages), render3d, extras;
  - chem: 352 checks;
  - timing: 43.25 and 41.5 min;
  - supgap: 150 pairs;
  - zoom: 979 zoomed states per theme, min fill 62%, the lesson's 25 rows;
  - click: 10 checks, 3 Predict-now, 51 assertions;
  - layout: **0 intersections in both themes, no baseline**, 12 of 12 animations instrumented;
  - xcheck: 56 of 56;
  - contact and zoom sheets in both themes.
- The lesson's zoom rows:
  - zoomparts: 421 sub-units, 0 cut, 0 outside the view;
  - no sliced neighbor shares a line with a unit's own text;
  - no footer on two lines in any zoomed state.

**The zoom matrix** ran once, in step 02 (`suite.py 5 5 --theme both --matrix`, 23 of 23): **12 of 12 viewport and scale combinations per theme, 0 fails**. Fix round 02a moves nothing at the viewport level.

**The dark theme** passed every lesson audit before any change, so no part changed for it.

**The final deck `4c00c2f2…` (02b)** differs from `c0eb99ba…` only in slide 13's frame 2 note. Its light suite: **17 of 17 PASS** (chem 352, xcheck 56 of 56, overlap 0).

**The orchestrator's own checks:**
- rebuilt every deck (same md5s);
- re-ran the light suite after step 02 (17 of 17) and the touched audits after 02a;
- measured the four 02a fixes;
- read the slide 10 to 13 and 25 frames and the dark sheets.

## Judgment calls for the teacher (all made; say the word to change any)
1. **The bar model, on your question "What do the thick bars represent?"**
   - Each bar says what it is, "molar mass · 60.05 g/mol", inside the bar.
   - The blocks hang directly under the bar, flush, and k of them end at its right end. The mass of one block is the chip under the label line.
   - The dashed dividers the orchestrator first proposed were dropped, because a dashed line would cut the label at k = 2. Say "dividers" to have them anyway; the label then moves.
   - Acetylene's bar is too short for its label, so the label sits just past the bar's end.
2. **The icons.**
   - "Finding the multiple": six blocks under a bar.
   - "From percent to formula": g → mol → ratio, in the finder's colors.
   - "From lab masses": the crucible on a balance reading 0.403 g, 5.4's careful run.
   - Slide 13's "Empirical formula" header: one black, two white and one red bead, the hook's 1 : 2 : 1 mix. The old CH₂O tiles icon rendered its letters at 22 px there.
3. **25 slides, not the blueprint's 22.** RULES 6's shape and three objectives give 25.
   - Period 1 holds 5.5.1 and 5.5.2, which is all of C.8(D)'s wording, and answers the driving question.
   - Period 2 is the extension, the mixed practice and the routines.
   - The blueprint's numbers now point at this deck.
4. **The extension and Honors.** Slides 15 to 17 carry the section label "Extension" (shortened in step 02 so the footer stays on one line when zoomed). Combustion analysis and a hydrate's formula are in slide 17's notes. Say "an Honors slide" to put them on screen.
5. **The hook's beads** use the CPK colors of carbon, hydrogen and oxygen, and slide 6 names them. Say "plain colors" to unlink them from CPK.
6. **Slide 9, salt.** The check is the lattice's first appearance, after the rule card. The answer frame picks out one Na⁺ and Cl⁻ pair as a formula unit: "a ratio, not a separate particle".
7. **Values the 5.5 reading does not print** are computed from its data and asserted by `chem.js`:
   - glucose from its percents;
   - magnetite from 5.4's percents ("1.33 × 3 = 3.99 ≈ 4", "3 : 3.99, which is 3 : 4 within rounding");
   - burning magnesium from 5.4's runs, badged "simulated run, Lesson 5.4";
   - checkpoint 3's "2.67 × 3 = 8.01".
8. **Glucose's still view** is [−25°, 46°] instead of the reading's [−36°, 35°], so that no hydrogen hides more than a quarter. The driving question opens with "A gas, an acid and a sugar share one percent composition.", a condensed form of the blueprint's own.
9. **Fe and Mg keep 5.4's colors.** They sit close to the grams amber and `--ok`, but a disc always carries its symbol.
10. **Slide 14's footer** reads "Warm-up · Reading §5.5.1, §5.5.2". "Warm-up, period 2" wrapped the footer when zoomed.

## The teacher's last change
- **Slide 13, frame 2's note** named the CH₂O tiles icon that 02a replaced. On "fix the note" (brief 02b) it reads "The empirical formula: the bead mix, 1 black, 2 white, 1 red, as in CH₂O."

## Left for later (not in this branch)
None of these blocks this deck.
- **Kit-round items:**
  - Slide 13's summary table zooms by column, not by row; this is a runtime limit.
  - The white hydrogen spheres use the runtime's stroke; a `--line` outline would be a shared change.
  - The shared CPK carbon `#50565c` reads 2.24:1 on the dark animation panel. It is mitigated by an outline and its symbol.
  - The runtime's zoom cue is longer than the frame cue; 5.5 shortened its own footer labels instead.
  - The layout audit does not look for a line that holds only punctuation. 5.5 asserts it in `chem.js`; a shared audit could do it for every deck.
- **Content:** the reading's finder labels its N₂O₄ sample "A brown gas", while pure N₂O₄ is colorless. The deck calls only NO₂ brown. A fix to the reading is outside this workshop.

## Merge instruction
1. The teacher says **"merge"**, or asks for changes first ("fix the note", or any other). A change reopens a fix brief.
2. On "merge":
   - the implementer makes one last commit on `claude/loving-cori-8ru907` that removes `workshop/artifacts/` and switches on the 5.5 Slides link in `unit5/index.html`, and nothing else;
   - the orchestrator checks that `main` has not moved (or merges it and re-runs the rebuild check), then pushes.
3. The teacher merges the branch into `main` through a pull request, which the orchestrator opens only on the teacher's word. Nobody but the teacher merges or pushes to `main`.

**Done 2026-12-04.** The teacher said "fix the note, then merge". Brief 02b fixed slide 13's frame 2 note, switched on the 5.5 Slides link on the Unit 5 page and removed `workshop/artifacts/`. `main` had not moved since the branch started (`bd0ff46`), so no reconciliation was needed. Pull request 6 was opened and merged on the teacher's word.
