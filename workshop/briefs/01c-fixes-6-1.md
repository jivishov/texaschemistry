# Brief 01c: No moles, curved regrouping, and review 01b's two findings

The teacher's answers to review 01b (2026-12-08):
- moles and molar mass (slides 5, 8, 11, 12): "Remove the Unit 5 issue." The class meets Unit 6 before Unit 5, so the deck must not use moles or molar mass anywhere;
- slide 6's crossing atoms: "Curve the atoms around.";
- no other remarks on deck 01b;
- "Continue with 01c."

Step: 01c · Kind: fix (teacher answers and review 01b) · Lesson: 6.1 · Effort: high · Time box: items 1 to 6 only, no refactoring

## Goal
Start from the 6.1 deck of step 01b (`unit6/slides-6-1.html`, md5 `199baa7542e4704ce7e051f497189360`). Produce that deck with:
- no mole or molar mass anywhere;
- regrouping atoms that curve around each other instead of passing through;
- review 01b's F1 (the vinegar start floor) and F2 (a press during a regroup);
- slide 12's stale "turning" wording fixed.

Done means:
- the light-theme suite passes. The only failures allowed are xcheck's 17 old-blueprint rows, which step 02 writes. chem now passes too;
- the bench passes, `scratch-check.js` included;
- the new assertions pass on this deck and fail on step 01b's deck (negative test);
- the seven other registered decks rebuild byte-identical;
- report 01c is written.

## Read first
1. `workshop/reviews/01b-teacher-6-1.md` (F1, F2, "Also seen, for the teacher") and your report `workshop/reports/01b-teacher-6-1.md` (items 5 and 6, open questions 1 and 2).
2. `workshop/plan/6-1.md` revision 5 (the note at the top; section 6 items 39 to 44).
3. `workshop/artifacts/01b/motion/strip-s06-move.jpg`. From 657 to 986 ms, two H atoms pass through each other.
4. Your lesson files in `tools/slides-kit/parts/lessons/6-1/`.

## Build
1. **No moles or molar mass** (the teacher's answer). The deck must not say or show "mol", "mole(s)", "molar", "g/mol", "Avogadro" or "6.022". This covers visible text, canvas text, aria labels, titles, slide notes, frame notes and the run-sheet. The deck also shows no molar mass and no molar-mass sum. Everything below is the wording to build. Frame counts and every slide's minutes stay as they are, so `budget.json` and the period totals (44.5 and 45.0 min) do not change.
   - **Cover notes.** Remove the sentence "Every molar mass and sum is computed from the formula with these masses." The sources line stays.
   - **Slide 5.**
     - The coefficient word card's meaning becomes "the number in front of a formula: how many particles".
     - The legend loses "moles (amount)" and keeps five entries: "grams (mass)", "particles (number)", "+ cation", "− anion", "atom (CPK color = element)".
     - In the slide note, "grams amber, moles teal, particles violet" becomes "grams amber, particles violet". "molar masses and balance readings are amber; moles are teal;" becomes "masses and balance readings are amber;".
     - Frame 2's note ends "a coefficient counts particles.".
     - Frame 5's note starts "Color code: grams amber, particles violet;".
   - **Slide 8.**
     - Rename the stage `count/moles` to `count/molecules`. It keeps the water equation and the line "2 H₂ molecules + 1 O₂ molecule → 2 H₂O molecules" (`--e`) and drops the mole line.
       - The drawing still fills its column under RULES 3. The equation and the line may grow, up to 56 px, if the frame would otherwise be more than a third empty.
       - Its zoom units are "the equation" and "in molecules".
     - Frame 4's band line becomes "Read the whole equation in molecules." Its band label becomes "in molecules".
     - Frame 4's note: "Read 2H₂ + O₂ → 2H₂O in molecules: 2 H₂ molecules + 1 O₂ molecule → 2 H₂O molecules. The 1 in front of O₂ is not written."
     - Rule card: "A coefficient counts particles, such as molecules. It multiplies each atom in its formula."
     - Frame 5's note: "Students copy the rule card: a coefficient counts particles, such as molecules, and multiplies every atom in its formula."
     - Slide note: "(2H₂O is two molecules or 2 mol, never 2 g)" becomes "(2H₂O is two molecules, never 2 g)".
     - The animation's aria label ends "…the water equation read in molecules; then the baking soda equation."
   - **Slide 9's slide note.** Remove the parenthesis "(Lesson 6.4 shows how: 1.00 g ÷ 84.01 g/mol = … = 0.524 g)" and replace it with "(Lesson 6.4 shows how)". The rest of the note stays.
   - **Slide 11.**
     - **Stage `vinegar/mass`** (frame 7) shows no 3D. It draws:
       - the baking soda equation, 44 px;
       - its tally under "Atoms (left | right)": "Na 1 | 1", "H 5 | 5", "C 3 | 3", "O 5 | 5", each with its `--ok` "=", using the tally painter the scenes use;
       - the label line "Balance reading, sealed jar" (`--warm`), then the chips "before 171.20 g" and "after 171.20 g" (`--warm`);
       - the status badge "simulated readings", drawn as `balanceCups` draws it.

       Its zoom units are "the equation", "the tally" and "the readings".
     - Frame 7's band line: "Same atoms, same mass: the sealed jar stayed at 171.20 g." Its band label: "same mass".
     - Frame 7's note: "Same atoms on both sides, so the same mass. The tally: Na 1 | 1, H 5 | 5, C 3 | 3, O 5 | 5. The evidence is the sealed jar on slide 9: 171.20 g before and after."
     - **The check** is the item bank's s8, asked without molar masses. It stays answered C (the answer letters of brief 01a item 6 stay).
       - Stem: "2H₂ + O₂ → 2H₂O. The reactants are 36.04 g. What mass of water forms?"
       - Options: A "Less than 36.04 g", B "More than 36.04 g", C "Exactly 36.04 g". Use one row if they fit the side column; otherwise stack them (never 2 + 1).
       - Answer line: "C. Every H and O atom ends up in water: 36.04 g."
       - Feedback A: "No atom is lost. Every H and O ends up in water."
       - Feedback B: "No atom is made. The 2 counts molecules, not grams."
       - Feedback C: "Right. Same atoms, same mass."
     - **Stage `water/massgiven`** (the check's subject) draws:
       - the water equation, 44 px;
       - the label line "Total mass" (`--warm`);
       - "Reactants" with the chip "36.04 g", and "Product" with the chip "? g" (`--warm`).

       No 3D and no tally.
     - **Stage `water/mass`** (the answer) draws the same with the product chip "36.04 g", and under it the tally "Atoms (left | right)": "H 4 | 4", "O 2 | 2", each with its "=".
     - Frame 9's note: "Hands up for A, B or C. The reactants' mass is on screen; the product's mass is a question mark."
     - Frame 10's note, with `ans_note`:
       - right: "every H and O atom ends up in water, so 36.04 g of water forms.";
       - A "less than 36.04 g": "no atom is lost; every H and O ends up in water.";
       - B "more than 36.04 g": "no atom is made; the 2 counts molecules, not grams.";
       - then the present tail, unchanged ("Then ask: which equation has two O on the left …").
     - Slide note: the sentences from "The masses, from the CIAAW atomic masses: …" through "… 126.04 leaves out water." become "Same atoms, same mass: the sealed jar on slide 9 stayed at 171.20 g. The check is the item bank's s8, asked without molar masses." The rest stays.
     - The animation's aria label: "…the outlined carbon ends in carbon dioxide; then the atom tally and the sealed jar's readings; then the water equation and its masses."
   - **Slide 12.**
     - `pair/oxygen` draws each label line ("2H₂O · water", "H₂O₂ · hydrogen peroxide") with its count chip only ("4 H, 2 O", "2 H, 2 O"). No g/mol chip.
     - Frame 2's note: "2H₂O: 4 H and 2 O, water. H₂O₂: 2 H and 2 O, hydrogen peroxide. Both have 2 O atoms; only one is water."
     - Slide note: "H₂O is water, 18.02 g/mol; H₂O₂ is hydrogen peroxide, 34.01 g/mol; the substance and its molar mass change." becomes "H₂O is water; H₂O₂ is hydrogen peroxide; the substance changes."
     - The aria label's "their counts and molar masses" becomes "their atom counts". Item 4 changes the same label.
   - **Slide 13.**
     - The Evidence row's Equation cell "144.06 g on each side." becomes "The tally: H 4 | 4, O 2 | 2."
     - Frame 5's note ends "the tally reads H 4 | 4, O 2 | 2."
   - **Slide 21 (checkpoint 1).** The question stays: "A student says the 2 in 2H₂O means 2 grams of water. Explain the error."
     - Sentence frames:
       - "A coefficient counts ____, not ____."
       - "2H₂O means two water ____."
       - "So 2H₂O holds ____ H atoms and ____ O atoms."
     - Word bank: "particles", "grams", "molecules", "4", "2".
     - Self-check: "a coefficient counts particles, not grams?", "two water molecules?", "4 H atoms and 2 O atoms?".
     - Sample: "A coefficient counts particles, not grams. 2H₂O means two water molecules. So 2H₂O holds 4 H atoms and 2 O atoms."
     - The compare note: "Compare with the sample. Reading §6.1.1: a coefficient counts particles and multiplies every atom in its formula: 2 × 2 = 4 H, 2 × 1 = 2 O."
     - The rest is unchanged.
   - **Slide 22's compare note.** "(H₂O₂, hydrogen peroxide, 34.01 g/mol)" becomes "(H₂O₂, hydrogen peroxide)".
   - **Anything else** your search finds by the same terms gets the same treatment. List it in the report.
   - Code that only fed the removed drawings (the mole line, the molar-mass sums, the g/mol chips) may go. Refactor nothing else.
   - **Assertions in `chem.js`:**
     - none of the terms above, case ignored, in the visible text, canvas text (the painter's record), aria labels, titles or notes of any frame, or in the run-sheet;
     - none of these numbers anywhere: 84.01, 60.05, 82.03, 44.01, 18.02, 34.01, 34.02, 2.02, 32.00, 144.06, 100.04, 126.04;
     - 36.04 only on slide 11's check frames and their notes;
     - the legend has exactly the five entries above.

     Every assertion that checked the removed content changes with it. `facts.js` recomputes the new tallies and the readings: 171.20, and 36.04 = 36.04.
2. **Regrouping atoms curve around each other** (the teacher's answer on slide 6). The rule covers every regroup tween and its bench stages:
   - slides 6 and 11 (`rxnAtoms` water and vinegar, each key segment);
   - slides 17 and 18 (`wordsToEq` sodium and mgo, the three segments of each glide).

   Slide 6's break → move is the known case.
   - **Rule, on screen, at every 16 ms sample of every segment, for every pair of spheres:**
     - let overlap(t) = r₁ + r₂ − d(t), where d is the on-screen distance between the centres and r₁ and r₂ are the drawn radii in px;
     - then overlap(t) ≤ max(0, the overlap at the segment's start key, the overlap at its end key) + 1 px.

     In words, two atoms that do not touch or overlap at either key never meet on the way. Atoms that do (a bond that breaks or forms, or a sphere partly behind another at a key) never overlap more than they do at that key.
   - **Method:**
     - Any atom whose straight path breaks the rule follows a curved path between the same two key positions instead, for example a quadratic Bézier.
     - Bend the path in the plane of the screen, just enough to keep the rule with a visible gap. A path that keeps the rule straight may stay straight.
     - Atoms that keep their bonds through a segment still move together as one rigid group.
   - **Keep:**
     - every key position;
     - each segment easing in and out on its own (atoms rest at every key);
     - peak speed 400 px/s or less, measured along the curved path;
     - each segment 1.0 s or longer, with its duration set from its own path length as in step 01b;
     - the glides' 0.3 s rests;
     - the badges' cross-fade;
     - reduced motion (end states) and Back (exact replay of the stage).
   - **Assert** in `scratch-check.js` and `chem.js`, with the 01b sampler:
     - the overlap rule at every sample;
     - 01b's motion rules (peak speed, zero speed at the keys, durations) on the new paths.
   - **Report a table:** scene, segment, longest path (px, curved), duration, peak px/s, the pairs that broke the rule before (with their worst overlap) and the worst overlap excess after.
3. **A press during a regroup** (review 01b F2). Today a press while a regroup runs starts the runtime's 1.0 s cubic from where the atoms are. On the bench that peaks at 2480 px/s.
   - **New rule.** After the press, each atom carries on from where it is drawn, along its own path:
     - it finishes the running segment and rests at that key;
     - then it runs each remaining segment to the new stage's key.

     Each segment eases in and out, keeps 400 px/s or less on item 2's curved paths, and keeps item 2's overlap rule. There is no jump, no snap and no sudden change of direction. A second press during the catch-up works the same way.
   - **Preferred:** the running segment goes on at its own pace, then the next segments follow as scheduled. Another approach that meets every measurement is fine; say which you chose.
   - **Unchanged:**
     - Back (the exact state at once);
     - reduced motion;
     - a press to a stage that is not a key of the same scene (it fades, as now).
   - **Lesson files only.** If this needs a shared-runtime change, stop on this item and report what it would take.
   - **Bench test in `scratch-check.js`:** presses at 0.3 s, 0.7 s and 1.5 s into water break → move, one press during vinegar start → break, and a double press during water break → move.
     - Each test asserts the peak speed, zero speed at the keys, no jump between frames beyond that frame's speed, and the overlap rule.
     - Report the table.
4. **Slide 12's models rock, they do not turn** (orchestrator, found while preparing this brief). Step 01b made both models rock, but the words still say they turn.
   - The aria label's "each turning slowly" becomes "each rocking gently".
   - Frame 1's note "Each turns slowly: look at the shapes." becomes "Each rocks gently: look at the shapes."
5. **The vinegar start floor** (review 01b F1). Make one named exception in `facts.js` `sceneCheck`; `scratch-check.js` and `chem.js` read it from there.
   - The exception: acetic acid's acidic H (atom 0.7) at `vinegar/start` needs 0.78 of its disc and all of its symbol's ink.
   - It is a list of one entry that cites this brief. It is not a lower floor for the scene or the molecule.
   - Every other sphere at every key keeps 85% of its disc and 100% of its ink.
   - Item 2 does not move the keys, so the measured 0.788 should stand. Report it.
6. **Record.** Change nothing else on the deck. `text-record.txt` lists every changed text as built, old → new: visible, canvas, aria and notes. The report lists the changed drawings and the renamed stage.

## Verify
1. **Bench.** Run `gen_scratch.py` and the bench suite on the scratch deck, as in step 01b. `scratch-check.js` must pass with no failure left by design.
   The bench sheet shows:
   - `count/molecules`, `vinegar/mass`, `water/massgiven`, `water/mass` and `pair/oxygen`;
   - the water, vinegar, sodium and mgo scene keys.
2. **Build:** `python3 tools/slides-kit/build.py 6 1`.
3. **Suite:** the full light suite as in step 01b, `python3 tools/slides-kit/suite.py 6 1 --theme light`, matrix off. chem must pass. xcheck must fail on the same 17 rows and no others.
4. **Other decks:** `python3 tools/slides-kit/build.py --all`. The seven other decks keep their md5s:
   - 4.1 `ebd342f1ee0e11c47157141cf3b2a59b`
   - 4.2 `c3fa219a806963f9a66c3baf643153f4`
   - 5.1 `f5bdd830591d8d23583af5409ad4dc98`
   - 5.2 `6e65af0fa5ac3dd4cd087b23cb0120f8`
   - 5.3 `44876806ce72dfde1cc9639f00d621d2`
   - 5.4 `adb1eab7fade3e6f2f0b30fe42d89e43`
   - 5.5 `4c00c2f2362c353084281678d3145498`
5. **Negative test.**
   - Run `chem.js` on step 01b's deck (rebuild it from `git show HEAD:` copies into your scratch folder). The moles assertions and the overlap rule must fail there.
   - Run the press tests and the overlap tests on step 01b's bench.
   - Say which assertion does not fail on its target, and why.
6. **Sheets** under `workshop/artifacts/01c/`, each JPEG 800 KB or less:
   - the walk contact sheets (all frames) and the zoom sheet;
   - the bench sheet;
   - full frames at 1600 × 900:
     - slide 5's legend frame;
     - slide 8 frames 4 and 5;
     - slide 11 frames 7, 9 and 10, plus frame 10 with option A clicked;
     - slide 12 frame 2;
     - slide 13's last frame;
     - slide 21's sample frame;
   - **motion strips**, 8 evenly spaced moments of the tween in one row:
     - slide 6 move (with a moment inside 657 to 986 ms);
     - slide 11 move;
     - slides 17 and 18, the glide;
     - one press during water break → move.
7. **Logs:** logs and JSON as in step 01b, and `text-record.txt`.

## Constraints
- **Files allowed to change:**
  - `tools/slides-kit/parts/lessons/6-1/*`;
  - the 6.1 entry of `tools/slides-kit/registry.json`, only if an id it names changes;
  - `unit6/slides-6-1.html`, built only by `build.py`;
  - `workshop/reports/01c-fixes-6-1.md`;
  - `workshop/artifacts/01c/`.
- **No changes to:**
  - shared parts (`parts/shared/*`);
  - audits, `build.py` or `suite.py`;
  - other decks;
  - `unit6/reading-6-1.html`, the blueprint, the plan, the lesson sheet.
- No git state changes. The orchestrator commits.
- Never open `unit6/old-slides/*`, or `unit6/slides-6-2.html` to `unit6/slides-6-6.html`.
- Work outside the repo in your scratch folder: `/tmp/claude-0/s/355203317655/scratchpad/impl01c`.
- **Time box.** If an item cannot meet its rule without a refactor or a shared change, stop on that item. Report what you measured and what it would take, then finish the other items.

## Report
Write `workshop/reports/01c-fixes-6-1.md` from `templates/report.md`. It holds:
- items 1 to 6, each done or not, with its evidence and the tables asked for;
- the suite verdict lines;
- the new assertion counts and the negative test;
- the deck md5 and the other seven md5s;
- `git status --short`;
- deviations and open questions.

Stop and report.
