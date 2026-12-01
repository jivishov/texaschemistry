# Brief 01d: One bench line on slide 12, clean guide lines on slide 2, padded group outlines on slide 10

Step: 01d · Kind: fix (follows the teacher's alignment remark) · Lesson: 5.2 · Effort: high · Time box: these 3 items only, positions and sizes only, no rewording beyond the one scale-bar label, no refactoring

## Goal
Review 01c (`workshop/reviews/01c-drawings-inside-boxes.md`) accepted step 01c, with three items left:
- **F2:** slide 12's samples must stand on one bench line.
- **F3:** slide 2's guide lines must cross no fruit.
- **F4:** slide 10's dashed outlines need the padding rule.

Done means all three are fixed, the inside-the-borders check of 01c still passes everywhere, and nothing else changes. 4.1, 4.2 and 5.1 stay byte-identical.

## Read first
1. `workshop/reviews/01c-drawings-inside-boxes.md` (F2 to F4) and your report `workshop/reports/01c-drawings-inside-boxes.md` (item 3, deviation 1, open questions 3 and 4).
2. The crops `workshop/artifacts/01c/crops/s12-f3.jpg`, `s12-f7.jpg` and `crops/item5/s02-f4.jpg`, `s10-f1.jpg`.
3. In `tools/slides-kit/parts/lessons/5-2/sims.html`: `moleBench` (all stages), `dozenScale` `one`, and the `polyIon` outline (`PPAD`). Also the `insideCheck` rules in `facts.js`.

## Build
1. **F2: slide 12, one bench line (every `moleBench` stage).**
   - All five samples stand on the same bench line: copper, aluminum, sodium chloride, sucrose, and water in its beaker. The five names go in one row under that line.
   - Remove the 20 cm ruler from under the bench. In its place, draw a 10 cm scale bar with 1 cm marks and the labels "0", "5" and "10 cm". Draw it at exactly the drawing's scale, in the free space above the copper and aluminum samples, below the chip rows. Put "drawn at true relative size" beside it or just under it.
   - Keep the chips and the `size` and `sugar` stage lines where 01c put them, if they still fit. Keep every size floor (labels 36 px or more, the copper cube 64 px or more) and the drawn-to-scale check within 2%. Keep M and P of the 01c check. Update `units()` so "the ruler" unit frames the scale bar.
   - `meta()` and `facts.js`: one base line for all five samples, and the scale bar's length equal to 10 cm at the drawing scale, within 1%. Replace the ruler facts.
   - Room: by the 01c report's numbers, the chips (116), the sucrose cube with its top face (234.6), the names (36), the margins (32) and the gaps fit the 445 px panel once the ruler leaves the bottom. If they do not, say so in the report and stop; do not invent another layout.
2. **F3: slide 2, `dozenScale` `one` (frame 4).** Each lifted fruit gets a short dashed line from the top of its own pile to the fruit. The line must not cross a fruit, the caption or the "12" chips, and it stays inside the panel by M. If a clean line is not possible, draw no lines, and say so.
3. **F4: slide 10, the dashed group outlines (`NH4SO4/group`, `CaOH2/formula`).** Give every outline the 01c padding P (10 px or more) around its spheres. Keep the badges outside the outlines and everything inside the panel by M. Add the outlines to the boxes `insideCheck` tests.

Then rebuild with `python3 tools/slides-kit/build.py 5 2` and regenerate the scratch bench.

## Verify
1. **Bench:** `scratch-check.js` passes, including the inside-the-borders check. Walk, fonts and layout on the scratch build (light) pass with 0 overlaps.
2. **Deck:** `python3 tools/slides-kit/suite.py 5 2 --theme light` (matrix off). Every audit passes except xcheck, which still fails only on the blueprint's old 5.2 numbers. Layout shows 0 intersections and no baseline. Zoom passes.
3. **Reference decks:** after `python3 tools/slides-kit/build.py --all`, 4.1 `ebd342f1ee0e11c47157141cf3b2a59b`, 4.2 `c3fa219a806963f9a66c3baf643153f4` and 5.1 `f5bdd830591d8d23583af5409ad4dc98` are unchanged.
4. **Artifacts** under `workshop/artifacts/01d/`: JPEG only, each at most 800 KB, no PNG.
   - The deck's contact sheets and zoom sheet from this suite run, in JPEG parts.
   - Full-frame crops at 1920 × 1080 of slide 12, frames 0, 3, 4, 5 and 7; slide 2, frame 4; and slide 10, frames 1 and 7.
   - Every log of this run.

## Constraints
- **Files allowed to change:** in `tools/slides-kit/parts/lessons/5-2/`, `sims.html`, `facts.js`, `chem.js`, `scratch-check.js` and `zoomchecks.js` (only if a unit rect moves). Also `unit5/slides-5-2.html` (by `build.py` only), `workshop/artifacts/01d/` and `workshop/reports/01d-bench-line-and-guides.md`.
- **Off limits:** `gen_slides.py`, `css.css`, any shared part, audit, `build.py`, `suite.py`, `registry.json` and the blueprint.
- **Git:** no git state changes; the orchestrator commits.
- **Old decks:** never open `unit5/old-slides/slides-*.html` or `unit4/old-slides/*`.
- **Scope:** no wording, color, timing or stage change, except the scale bar's labels. Anything else you notice goes under open questions.

## Report
Write `workshop/reports/01d-bench-line-and-guides.md` per `workshop/templates/report.md`. Include:
- what changed per item, with px figures from the logs;
- the verdict line of every audit;
- the new md5 and size of `unit5/slides-5-2.html`;
- the three reference md5s;
- `git status --short`.

Stop and report.
