# Brief 02: Final step for deck 5.3 (the cell view, blueprint numbers, both themes, the zoom matrix, records)

Step: 02 · Kind: final · Lesson: 5.3 · Effort: extra-high · Time box: the items below only; no other change

## Goal
Deck 5.3 is final: the teacher's choice for the diamond cell is in, two cosmetic items carried from review 01a are fixed, the blueprint carries the deck's numbers (numbers only), the whole suite passes in both themes with the zoom viewport matrix, xcheck passes for 5.3 and still passes for 5.1, and the kit records (README, handoff) describe 5.3. 4.1, 4.2 and 5.1 stay byte-identical.

## Read first
`workshop/reviews/01a-teacher-fixes.md` (item 4 and "Carried to step 02"), `workshop/reports/01a-teacher-fixes.md`, `workshop/RULES.md` sections 4, 8, 10 and 11, `workshop/plan/5-3.md` section 5's "Blueprint alignment" paragraph and section 9, `tools/slides-kit/README.md` (the Unit 5 xcheck form, `--matrix`), `tools/slides-kit/docs/handoff-5-1.md` (the pattern for the handoff), the 5.3 parts.

## Items
1. **The diamond cell at an angle (teacher's choice B, 2026-12-01).** In `diamondStone` `cell` and `across`, go back to a three-quarter view in which the cell reads plainly as a cube (step 01's view direction, or close to it: the cube's three visible faces and its depth must be obvious), and keep everything else 01a gave these stages: only the 18 atoms that touch the cell, the 16 bonds inside it, the 12 cube edges, no ghost atoms, no thick rings, spheres 60 px or more, the edge bar and the chips and lines unchanged, `across` with the stone's top view beside the cell. The symbol stays on every sphere; a back atom's "C" may be partly hidden by a sphere in front (the teacher accepts that), but the "C" of every atom in the front half by depth stays fully visible, and no label is hidden by a ring, a bond drawn in front, or a chip. Update `meta()` (report the covered labels by count and which atoms) and the `four`/`cell`/`across` assertions in `scratch-check.js` and `chem.js` to that rule; the 12 px panel-margin assertion stays as it is. `four` does not change.
2. **Exponents in check options** (review 01a, carried): options whose text holds a `sup` get enough top padding that the exponent clears the option's border by at least 4 px (slide 15's option A sits at −3 px now), with the same lesson-CSS approach as 01a's chip padding.
3. **Slide 2's footer** (review 01a, carried): shorten slide 2's `data-ref` (for example "Reading §5.3 opener") so the footer section label stays on one line on every frame.
4. **Blueprint numbers** (`unit5/blueprint.html`, numbers only, nothing else in the file):
   - line 246: "Deck: 21 slides. Checkpoints 15 to 18, predictions revisited 19, CER exit ticket 20, self-rating 21." becomes "Deck: 25 slides. Checkpoints 19 to 22, predictions revisited 23, CER exit ticket 23, self-rating 24.";
   - the objectives table of section `l53`: the Slides cell of 5.3.1 "5 to 8" becomes "6 to 10, 18"; of 5.3.2 "9 to 11" becomes "11, 14, 15"; of 5.3.3 "12 to 14" becomes "16 to 18";
   - line 338 (row "C.8(A) molar mass and grams"): only its "Deck 5.3, slides 5 to 8" becomes "Deck 5.3, slides 6 to 10, 18";
   - line 339 (row "C.8(B)"): only its "Deck 5.3, slides 5 to 14" becomes "Deck 5.3, slides 6 to 11, 14 to 18".
   Show `git diff unit5/blueprint.html` in the report: exactly these seven changes, digits and the words "to" and commas only. If the deck's slide numbers differ from these after item 1, stop and report instead of changing the plan's numbers.
5. **Kit records**: `tools/slides-kit/README.md`: the deck list and the per-lesson lines name `unit5/slides-5-3.html` and lesson 5.3 as they name 5.1 (no other README change); a new `tools/slides-kit/docs/handoff-5-3.md` in the pattern of `handoff-5-1.md` (clicker map, the 25 slides by period, the six animations and their stages, the Unit 5 color code and the lesson tokens, the lesson's own checks (the panel-margin assertion), the known limitations from reports 01 and 01a and this report: the `.zflow` dependency, the 250 × 130 px zoom-unit minimum, the table zoomed by column, covered back labels on the crystal and the cell). `registry.json` changes only if a value is now wrong; say which.

## Verify
- Bench (items 1 and 2 touch an animation and CSS): `build.py 5 3 --scratch`, the bench suite (light) and `scratch-check.js`: PASS, 0 overlaps.
- Deck: `build.py 5 3`, then `python3 tools/slides-kit/suite.py 5 3 --theme both --matrix --out <scratch>/kit-out-53-final`: every audit PASS in both themes, xcheck included (no failing line), the layout overlap check at 0 intersections in both themes with no baseline, the zoom matrix PASS in both themes; then `python3 tools/slides-kit/suite.py 5 1 --only xcheck --out <scratch>/kit-out-51-xcheck`: PASS (the C.8(B) row also holds 5.1's part).
- `build.py --all`: 4.1 ebd342f1ee0e11c47157141cf3b2a59b, 4.2 c3fa219a806963f9a66c3baf643153f4, 5.1 f5bdd830591d8d23583af5409ad4dc98 unchanged.
- Readability, layout and an ellipsis grep in both themes as in step 01 V6.
- Artifacts under `workshop/artifacts/02/`: the final contact and zoom sheets in both themes (JPEG, at most 800 KB each), the run-sheet PDF, the text logs and JSON of the final suite (both themes, the matrix summary), the 5.1 xcheck log, crops of `cell` and `across` (item 1), slide 15's option A (item 2) and slide 2's footer (item 3).

## Constraints
- Files allowed to change: `tools/slides-kit/parts/lessons/5-3/**`, `unit5/slides-5-3.html` (by `build.py` only), `unit5/blueprint.html` (item 4 only), `tools/slides-kit/README.md` (item 5 only), `tools/slides-kit/docs/handoff-5-3.md` (new), `tools/slides-kit/registry.json` (the 5.3 entry, only if a value is wrong), `workshop/reports/02-final.md`, `workshop/artifacts/02/**`. No shared part, no audit, no `build.py` or `suite.py`, no index (the 5.3 Slides link is switched on at the merge, on the teacher's word), no other deck.
- No git state changes (the orchestrator commits). Never read the rejected decks. Never loosen an audit or a check to pass. Nothing beyond the five items.
- Playwright and Chromium are present; never run "playwright install". Scratch output in `/tmp/claude-0/-home-user-texaschemistry/689191ef-4543-53f1-a29e-f72925446fc7/scratchpad/impl02`.

## Report
`workshop/templates/report.md` → `workshop/reports/02-final.md`: per item what changed with its crop; the blueprint diff; the suite table per audit and theme with the matrix summary (viewports and scales, zoomed states, minimum fill, fails); the 5.1 xcheck line; the deck's final md5, size and line count; the md5s of 4.1, 4.2, 5.1 and of `unit5/blueprint.html`; `git status --short`; deviations; open questions. Stop and report.
