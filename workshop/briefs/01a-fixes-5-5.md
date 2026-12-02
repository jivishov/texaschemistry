# Brief 01a: Fixes to deck 5.5 from review 01

Step: 01a · Kind: fix · Lesson: 5.5 · Effort: high · Time box: items 1 to 6 only

## Goal
The 5.5 deck of step 01 with the five findings of `reviews/01-deck-5-5.md` fixed: slide 9's check no longer follows two frames that state its answer; every printed product reproduces from its printed factors; every zoom sub-unit of the five animations encloses everything it draws; the footers of slides 15 to 17 fit one line; seven wording repairs. Done means: the light-theme suite passes as in report 01 (xcheck's 13 old-blueprint rows excepted, which step 02 writes), the new assertions pass, the six other registered decks rebuild byte-identical, and report 01a is written.

## Read first
1. `workshop/reviews/01-deck-5-5.md` (the findings and why).
2. `workshop/plan/5-5.md` revision 3 (the note at the top; slide 9 in section 5; the magnetite `times` stage in section 4; slide 18; checkpoint 3; section 6 items 11 and 31) and `workshop/lessons/5-5.md` "Data the deck may use" (the corrected products).
3. Your own step-01 files: `tools/slides-kit/parts/lessons/5-5/` (`gen_slides.py`, `sims.html`, `facts.js`, `chem.js`, `zoomchecks.js`, `budget.json`), `tools/slides-kit/registry.json` (the 5.5 entry), and `workshop/reports/01-deck-5-5.md`.

## Build
1. **Slide 9, new frame order** (plan revision 3; six frames, 4.25 min):
   - f0 `simplest`, card "No common factor": "Water, carbon dioxide, methane: no common factor. Each is already simplest." (0.25)
   - f1 predict "Ethanol is C₂H₆O. Can you divide it by 2?" (0.25)
   - f2 card "Ethanol": "No: ÷ 2 would leave half an O atom. C₂H₆O is already simplest." (0.25)
   - f3 rule card, wording unchanged: "If no factor is shared, the formula is already empirical. An ionic formula gives a ratio of ions." The canvas stays `simplest`. (1)
   - f4 check on `NaCl/cell` (the lattice's first appearance), stem, options, stacking and feedback unchanged. (1)
   - f5 answer A on `NaCl`, answer line unchanged ("A. NaCl gives the ratio of ions in a formula unit."). (1.5) Note: salt is a crystal of ions with no molecules; one Na⁺ for each Cl⁻; the picked pair is one formula unit, a ratio, not a separate particle; then B's and C's feedback as now.
   - Delete the salt prediction ("Table salt is NaCl. Is salt made of NaCl molecules?") and the cards "Salt" and "Ionic formulas": their sentences were the check's answer.
   - Update `TIMES`, `budget.json` (s09 4.25; period 1 43.25 min), the cues, and the registry's `extras_cfg` if its `block` id no longer exists. `chem.js`: replace the slide 9 "by name" test. No frame before the check shows the lattice, the pair or the words "ion" or "crystal" in a card, except the rule card's general sentence. The check frame shows the lattice alone. The answer frame shows the picked pair.
2. **Products from printed factors.**
   - `Fe3O4/times` prints "1.33 × 3 = 3.99 ≈ 4" for oxygen ("1 × 3 = 3" for iron) and the formula Fe₃O₄.
   - Slide 18's card at that frame reads "× 3 gives 3 : 3.99, which is 3 : 4 within rounding. Fe₃O₄ is ionic: no molecular formula."
   - Checkpoint 3's compare-frame note reads "… 18.14 ÷ 6.803 = 2.67; 2.67 × 3 = 8.01, which is 3 : 8 within rounding: C₃H₈ …".
   - Look for any other printed "a × n = b" on canvas, slides, notes or feedback whose b does not follow from the printed a and n at b's decimals, and fix it the same way. `Fe2O3`'s 1.50 × 2 = 3 is exact; `third/times` prints no equation and stays.
   - `chem.js`: every printed product "a × n = b", in canvas text, slide text, notes and feedback, is reproduced from its printed factors at b's decimals. A product with "≈" is reproduced up to the "≈", and the whole number after it is that product's nearest integer.
3. **Zoom sub-units enclose what they draw.** The zoom sheet of step 01 shows two kinds of failure:
   - `pctToFormula`'s element columns ("carbon column", "iron column", slides 15 to 18) cut their own percent chip at the bottom of the zoomed view.
   - `reduceFormula`'s "the formula with its tiles" (slides 6 and 7) cuts its label "Subscripts (atoms in one molecule)" at the right.

   The zoom audit passed both because it tests only the declared box. For every animation, at every stage, `units()` must return boxes that enclose every label and shape the painter draws for that part.

   Add to `zoomchecks.js` (lesson-local):
   - (a) On every frame with an animation, every painter-recorded label or shape box whose center lies inside a sub-unit's box lies wholly inside that box (2 px tolerance).
   - (b) After the zoom settles, every such box lies inside the visible area: the panel's clip, the slide, and above the footer.

   Report the counts. A neighbor's text sliced at the edge of a zoomed view is allowed (the runtime does not mask neighbors). Count those cases and list them in the report.

   Add a sheet `workshop/artifacts/01a/zoomparts-light-*.jpg`. It shows every sub-unit of every animation instance, zoomed, on the last frame where that instance is on screen, captioned slide, frame and unit name.
4. **Footers of slides 15 to 17.** Their reference becomes "Reading §5.5.3". The section label "Extension: percent to formula" keeps the word. Every footer of the deck must fit one line at 1600 × 900; assert it in `chem.js` (the footer's left text is one line high on every frame).
5. **Wording** (on screen unless marked; each sentence 14 words or fewer, readability gates as before):
   - a. Slide 10 f0 card "Acetic acid": "Acetic acid: empirical formula CH₂O, 30.03 g/mol." f1 card "Empirical formula mass": "The mass of CH₂O: 12.011 + 2 × 1.008 + 15.999 = 30.03 g/mol." (The old "Its mass is 30.03 g/mol" could be read as acetic acid's mass. `chem.js` reproduces the sum: 30.026, printed 30.03.)
   - b. Slide 11 f3 card: "… the molar mass 62.07 g/mol …" (the unit was missing).
   - c. Checkpoint 1: the sample completes its own write frames word for word, with no ratio followed by a colon (now "1 : 2 : 1: CH₂O"). Keep both frames if the compare frame stays within 35 visible prose words: "The student divided by 2, but the greatest common factor is 6. The simplest ratio is 1 : 2 : 1, so the empirical formula is CH₂O." Otherwise drop the ratio from the second frame, the bank and the sample.
   - d. Checkpoint 2: "k = 26.04 ÷ 13.02 = 2.00" in the sample, "2.00" in the word bank and "k = 2.00?" in the self-check, as every other k on the deck.
   - e. Checkpoint 3: the second frame "Multiply both by ____ to get ____, so the empirical formula is ____." and the sample "… so the empirical formula is C₃H₈." (a ratio gives the empirical formula).
   - f. Slide 25: "Then open the case file: Checking a fertilizer label."
   - g. Cover notes (not on screen): "…, so that every atom shows." in place of "so that no atom hides behind another" (several hydrogens are partly behind other atoms, as the quarter rule allows).
6. **Plan and record.** Change nothing else on the deck. Update the slide 9 and slide 18 text in your report's "text as built" list.

## Verify
- `python3 tools/slides-kit/build.py 5 5`, then the full light suite as in step 01: `python3 tools/slides-kit/suite.py 5 5 --theme light`, matrix off.
- `python3 tools/slides-kit/build.py --all`: the six other decks keep their md5s (4.1 `ebd342f1ee0e11c47157141cf3b2a59b`, 4.2 `c3fa219a806963f9a66c3baf643153f4`, 5.1 `f5bdd830591d8d23583af5409ad4dc98`, 5.2 `6e65af0fa5ac3dd4cd087b23cb0120f8`, 5.3 `44876806ce72dfde1cc9639f00d621d2`, 5.4 `adb1eab7fade3e6f2f0b30fe42d89e43`).
- Sheets under `workshop/artifacts/01a/`, JPEG under 800 KB each:
  - the walk contact sheets (all frames);
  - the zoom sheet;
  - the new zoomparts sheet;
  - full frames at 1600 × 900 of slide 9 (all six), slide 10 f0 and f1, slide 18 f5, the compare frames of checkpoints 1 to 3, slide 17 f4 (the footer) and slide 25.
- Logs and JSON as in step 01.

## Constraints
- Files allowed to change: `tools/slides-kit/parts/lessons/5-5/*`, the 5.5 entry of `tools/slides-kit/registry.json`, `unit5/slides-5-5.html` (built only by `build.py`), `workshop/reports/01a-fixes-5-5.md`, `workshop/artifacts/01a/`.
- No shared part, audit, `build.py`, `suite.py` or other deck changes.
- No git state changes: the orchestrator commits.
- Never read `unit5/old-slides/slides-5-5.html`.
- Scratch work outside the repo: `/tmp/claude-0/-home-user-texaschemistry/062790e8-acc2-53c2-9d45-898e60b5037b/scratchpad/impl01a`.

## Report
Write `workshop/reports/01a-fixes-5-5.md` with `templates/report.md`: each item 1 to 6 done or not, with the evidence; the suite verdict lines; the new assertion counts; the md5s; `git status --short`; deviations and open questions. Stop and report.
