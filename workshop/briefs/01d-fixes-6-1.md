# Brief 01d: Review 01c's three findings

Step: 01d · Kind: fix (review 01c) · Lesson: 6.1 · Effort: high · Time box: items 1 to 4 only, no refactoring

## Goal
Start from the 6.1 deck of step 01c (`unit6/slides-6-1.html`, md5 `1382bc6d984f87c9d35723375a7495ca`). Produce that deck with review 01c's three findings fixed:
- F1: slide 8's rule card passes the readability gate;
- F2: the slide 11 notes' new "slide 9" mention is listed for xcheck;
- F3: slide 8 frame 4 fills its panel with the molecules it reads.

Done means:
- the light-theme suite passes. The only failures allowed are xcheck's 17 old-blueprint rows, which step 02 writes;
- the bench passes, `scratch-check.js` included;
- the seven other registered decks rebuild byte-identical;
- report 01d is written.

## Read first
1. `workshop/reviews/01c-fixes-6-1.md` (F1 to F3).
2. `workshop/artifacts/01c/frames/frame-s08f4.jpg`: two lines of text in a full-width panel.
3. Your report 01c, open questions 1 to 3.

## Build
1. **Slide 8's rule card** (F1). It becomes "A coefficient counts how many particles there are. It multiplies each atom in its formula."
   - This grades 7.00 with the readability audit's own formula, and it matches the word card's "how many particles".
   - Frame 5's note: "Students copy the rule card: a coefficient counts how many particles there are and multiplies every atom in its formula."
   - Update `chem.js` wherever it quotes the card.
2. **The "slide 9" mention** (F2). Add `"s11:9": "Where did the mass go?"` to the `mentions` of the 6.1 entry in `tools/slides-kit/registry.json`.
   - `suite.py` passes the registry's mentions to `xcheck.js`, so this is not a shared-audit change.
   - Change nothing else in the registry. The notes keep "on slide 9".
3. **Slide 8 frame 4 shows the molecules it reads** (F3). The walk audit counts the canvas host as filled, so it measured this frame 8.3% empty. On screen, the drawing covers about a fifth of its panel. RULES 3 asks an animation to fill its column.
   - **In the wide room** (frame 4, no side column), `count/molecules` adds a row of 3D models under its reading line:
     - two H₂ molecules under "2 H₂ molecules";
     - one O₂ molecule under "1 O₂ molecule";
     - two H₂O molecules under "2 H₂O molecules".
   - **The models:**
     - Each is held at the still view (mode `hold`, as `count/2H2O` draws its two waters), at the deck's one scale (0.968 px per pm, H 60 px across), from the lesson's data. H₂ and O₂ are the reading's water-scene reactants.
     - The waters follow item 33's mirror rule, with the O on top.
     - Every sphere shows 85% of its disc and all of its symbol.
   - **The layout:**
     - Each group sits under its own term, or the row keeps the line's order with a "+" and "→" between the groups.
     - The equation and the line may grow, up to 56 px, if they fit.
     - Nothing overlaps (the layout audit and the canvas painter's boxes), and the 12 px panel margin holds.
     - The models are a zoom unit, "the molecules", in `zoomchecks.js`.
   - **In the narrow room** (frame 5, beside the rule card), the stage keeps its two text lines only, as now.
   - **Aria label:** "…the water equation read in molecules, with two H₂, one O₂ and two H₂O molecules in 3D; then the baking soda equation."
   - Assert the models (count per formula, the scale, the mirror rule, 85%) in `facts.js` (the bench row), and so in `scratch-check.js` and `chem.js`.
4. **Record.** Change nothing else. `text-record.txt` lists the changed texts, old (01c) → new.

## Verify
1. **Bench.** Run `gen_scratch.py` and the bench suite, as in step 01c. `scratch-check.js` must pass. The bench sheet shows `count/molecules` in the wide and the narrow room.
2. **Build:** `python3 tools/slides-kit/build.py 6 1`.
3. **Suite:** the full light suite, `python3 tools/slides-kit/suite.py 6 1 --theme light`, matrix off.
   - readability, chem and layout must pass;
   - xcheck must fail on the 17 old-blueprint rows and no others.
4. **Other decks:** `python3 tools/slides-kit/build.py --all`. The seven other decks keep their md5s:
   - 4.1 `ebd342f1ee0e11c47157141cf3b2a59b`
   - 4.2 `c3fa219a806963f9a66c3baf643153f4`
   - 5.1 `f5bdd830591d8d23583af5409ad4dc98`
   - 5.2 `6e65af0fa5ac3dd4cd087b23cb0120f8`
   - 5.3 `44876806ce72dfde1cc9639f00d621d2`
   - 5.4 `adb1eab7fade3e6f2f0b30fe42d89e43`
   - 5.5 `4c00c2f2362c353084281678d3145498`
5. **Negative test.** The new models assertion fails on step 01c's deck.
6. **Sheets** under `workshop/artifacts/01d/`, each JPEG 800 KB or less:
   - the walk contact sheets and the zoom sheet;
   - the bench sheet;
   - full frames at 1600 × 900 of slide 8 frames 4 and 5.
7. **Logs:** logs and JSON as in step 01c, and `text-record.txt`.

## Constraints
- **Files allowed to change:**
  - `tools/slides-kit/parts/lessons/6-1/*`;
  - the 6.1 entry of `tools/slides-kit/registry.json`, its `mentions` only, as item 2 says;
  - `unit6/slides-6-1.html`, built only by `build.py`;
  - `workshop/reports/01d-fixes-6-1.md`;
  - `workshop/artifacts/01d/`.
- **No changes to:**
  - shared parts;
  - audits, `build.py` or `suite.py`;
  - other decks;
  - the reading, the blueprint, the plan, the lesson sheet.
- No git state changes. The orchestrator commits.
- Never open `unit6/old-slides/*`, or `unit6/slides-6-2.html` to `unit6/slides-6-6.html`.
- Scratch folder: `/tmp/claude-0/s/355203317655/scratchpad/impl01d`.
- **Time box.** If item 3 cannot meet its rules without a refactor, stop on it. Report what you measured, and finish items 1, 2 and 4.

## Report
Write `workshop/reports/01d-fixes-6-1.md` from `templates/report.md`, short. It holds:
- items 1 to 4, each done or not, with its evidence;
- the suite verdict lines;
- the new assertion and the negative test;
- the deck md5 and the other seven md5s;
- `git status --short`;
- deviations and open questions.

Stop and report.
