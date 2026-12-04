# Report 01a: Fixes to deck 5.5 from review 01

Step: 01a · Lesson: 5.5 · Commit: none by the implementer (in-session agent). While this step ran, the orchestrator committed a work-in-progress snapshot, `847aa75`. The final state differs from it in `sims.html` (the rule for when columns give way to rows), `zoomchecks.js` (the frame count) and the deck.

## Done

Files changed: `tools/slides-kit/parts/lessons/5-5/` (`gen_slides.py`, `slides.html` as generated, `sims.html`, `facts.js`, `chem.js`, `zoomchecks.js`, `budget.json`, new `zoomparts.js`), and `unit5/slides-5-5.html`, built only with `build.py 5 5`. `registry.json` is unchanged: `extras_cfg.block` `s09-c0` still exists. No shared part, audit, `build.py`, `suite.py` or other deck changed. I never opened `unit5/old-slides/slides-5-5.html`.

**Item 1, slide 9 (done).** Six frames, 4.25 min (`TIMES` `[0.25,0.25,0.25,1,1,1.5]`; `budget.json` s09 4.25; period 1 43.25 min):
- f0 `simplest`, card "No common factor": "Water, carbon dioxide, methane: no common factor. Each is already simplest."
- f1 predict: "Ethanol is C₂H₆O. Can you divide it by 2?"
- f2 card "Ethanol": "No: ÷ 2 would leave half an O atom. C₂H₆O is already simplest."
- f3 rule card, wording unchanged; the canvas stays `simplest`.
- f4 check on `NaCl/cell`, the lattice's first appearance. The stem, options, stacking and feedback are unchanged.
- f5 answer A on `NaCl`: "A. NaCl gives the ratio of ions in a formula unit." Its note reads "A is right: salt is a crystal of ions with no molecules; one Na⁺ for each Cl⁻; the picked pair is one formula unit, a ratio, not a separate particle; NaCl gives the ratio of ions in a formula unit." B's and C's feedback follow as before.

The salt prediction and the cards "Salt" and "Ionic formulas" are deleted. The cues follow from the frames. `chem.js` drops the old slide 9 "by name" test and adds three:
- the six frames in order, with only the cards c0, p1, c1 and the rule;
- no frame before the check shows the lattice or the pair, and no card but the rule card says "ion" or "crystal";
- the check frame shows the lattice alone (no picked pair, no "formula unit"), and the answer frame shows the picked pair, "formula unit" and "1 Na⁺ : 1 Cl⁻".

`zoomchecks.js`: slide 9 has 6 frames; the rule is at frame 3, the lattice alone at frame 4, the lattice with the formula unit at frame 5.

**Item 2, products from printed factors (done).**
- `pctToFormula` (`pcalc`) computes every `× n` cell from the printed ratio. `Fe3O4/times` prints "1 × 3 = 3" and "1.33 × 3 = 3.99 ≈ 4", then Fe₃O₄. `Fe2O3/times` prints "1 × 2 = 2" and "1.50 × 2 = 3", the same as before. `third/times` prints no equation and stays "3 : 4".
- On a times row the chips drop from 40 to 36 px when a cell would not fit its column. This happens only at `Fe3O4/times`.
- `meta().products` lists the drawn products, and `facts.js` asserts them for both runs.
- Slide 18 f5 card: "× 3 gives 3 : 3.99, which is 3 : 4 within rounding. Fe₃O₄ is ionic: no molecular formula."
- Slide 18's slide note now reads "1.728 ÷ 1.296 = 1.33; 1.33 × 3 = 3.99, which is 3 : 4 within rounding: Fe₃O₄". Its f5 note reads "× 3: 1 × 3 = 3 and 1.33 × 3 = 3.99, which is 3 : 4 within rounding: Fe₃O₄. …". Both replace "3 : 4.00".
- Checkpoint 3 compare note: "… 18.14 ÷ 6.803 = 2.67; 2.67 × 3 = 8.01, which is 3 : 8 within rounding: C₃H₈ (k = 44.10 ÷ 44.10 = 1)."
- No other printed "a × n = b" in canvas text, slides, notes or feedback is false: the scan finds 7 distinct products, all reproduce.
- `chem.js` reproduces every product, canvas products included, from its printed factors at the result's decimals. With "≈", the whole number must be the nearest integer. It requires the six key products: 1.33 × 3 = 3.99 ≈ 4, 1 × 3 = 3, 1.50 × 2 = 3, 2.67 × 3 = 8.01, 1.33 × 3 = 3.99 and 2 × 30.03 = 60.06.
- `chem.js` also reproduces every printed sum: 12.011 + 2 × 1.008 + 15.999 = 30.026, printed 30.03.

**Item 3, zoom sub-units enclose what they draw (done).** In `sims.html`:
- `unit()` grows a box only when it is both narrower than 250 px and lower than 130 px, which the 60% fill at 4x needs. It then grows about its centre, along the side that needs less. The old rule padded every unit right and down, into the next part.
- `drawn()` re-renders the stage on a detached canvas, as `bounds()` does, and records label and shape boxes exactly as the layout instrument does. `enclose()` then grows each unit until every drawn box whose centre lies inside it is wholly inside, 4 px clear. All five animations' `units()` run through it.
- The `pctToFormula` element columns now run from the disc down to the last row shown. The old box stopped about 60 px under the disc.
- In three places a line that spans the ladder stands inside the columns' strip: CO₂'s struck percent division once the moles are under it, and the oxygen subtraction of both lab runs. There the columns give way to rows, and a new row unit "the elements" holds the discs (deviation 3).

`zoomchecks.js` runs the lesson-local `zoomparts.js` in a child process on the same deck and theme. It asserts (a) and (b), and writes the sheet `zoomparts-light-1…7.jpg`. Each shot is a sub-unit of a placed instance (slide and stage), zoomed on the last frame where that instance is on screen, captioned with slide, frame, stage and unit.

Before the fix, the same measurement on the step-01 deck found 232 of 473 sub-unit boxes cutting their own content, in 44 distinct (slide, unit) pairs: every `pctToFormula` column, "the formula with its tiles", every bridge, multipleK's blocks, and others.

**Item 4, footers (done).**
- Slides 15 to 17 now give "Reading §5.5.3"; the section label "Extension: percent to formula" keeps the word.
- With the runtime's cue "Next ▶ slide N: <whole title>", the footer's left text still wrapped on five last frames, so I shortened those cues to the next slide's number and the first word of its title (deviation 4):
  - slide 14: "slide 15: Extension";
  - slide 15: "slide 16: Extension";
  - slide 16: "slide 17: Extension";
  - slide 17: "slide 18: Formulas";
  - slide 22: "slide 23: Predictions".
- `chem.js` asserts that the footer's left text is one line high on all 179 frames at 1600 × 900 (`#sec` range rects on one line, height under 1.5 line heights), and that slides 15 to 17 read "Extension: percent to formula · Reading §5.5.3".

**Item 5, wording.**
- a (done). Slide 10 f0 "Acetic acid": "Acetic acid: empirical formula CH₂O, 30.03 g/mol." f1 "Empirical formula mass": "The mass of CH₂O: 12.011 + 2 × 1.008 + 15.999 = 30.03 g/mol." `chem.js` reproduces the sum.
- b (done). Slide 11 f3: "Antifreeze: CH₃O is 31.03 g/mol, the molar mass 62.07 g/mol. k = 2.00: C₂H₆O₂."
- c (done, using the item's fallback). With the ratio, the compare frame had 38 visible prose words (budget 35). The ratio is dropped from the second frame, the bank and the sample:
  - frames "The student divided by ____, but the greatest common factor is ____." / "So the empirical formula is ____.";
  - bank 2, 6, CH₂O, greatest common factor;
  - sample "The student divided by 2, but the greatest common factor is 6. So the empirical formula is CH₂O."
  - No ratio is followed by a colon. `chem.js` asserts that each checkpoint's sample completes its own frames word for word.
- d (done). Checkpoint 2: sample "… k = 26.04 ÷ 13.02 = 2.00, so the molecular formula is C₂H₂.", bank "2.00", self-check "k = 2.00?".
- e (done, with one prompt word cut). Frame "Multiply both by ____ to get ____, so the empirical formula is ____."; sample "… so the empirical formula is C₃H₈." This made the compare frame 36 visible prose words, so the prompt reads "A fuel gas gives the ratio 1 C : 2.67 H. …" in place of "gives a ratio of" (deviation 2).
- f (done, with one sentence added). Slide 25: "Then open the case file: Checking a fertilizer label." Alone it has prose FK 8.9 (gate 8), so the reading's clause follows as a second sentence: "It uses every lesson in this unit." (deviation 1).
- g (done). Cover notes: "…, so that every atom shows."

**Item 6, record (done).** Only items 1 to 5 changed on the deck, plus the deviations below. Text as built where it differs from the plan or from report 01's list, replacing that list's slide 9, 18, 20 to 22 and 25 entries:
- Slide 9 frames: as under item 1. Rule card "If no factor is shared, the formula is already empirical. An ionic formula gives a ratio of ions." and option A "Salt is a crystal of ions." are as in report 01. No salt prediction and no cards "Salt" or "Ionic formulas".
- Slide 18 we-do card f5: "× 3 gives 3 : 3.99, which is 3 : 4 within rounding. Fe₃O₄ is ionic: no molecular formula." Canvas: "1 × 3 = 3", "1.33 × 3 = 3.99 ≈ 4", Fe₃O₄, "ionic: no molecular formula".
- Slide 20 frames, bank and sample as under item 5c; slide 21 as 5d; slide 22 as 5e with the prompt "A fuel gas gives the ratio 1 C : 2.67 H. A student rounds it to CH₃. Explain the error."
- Slide 25: "Then open the case file: Checking a fertilizer label. It uses every lesson in this unit."
- The last-frame cues of slides 14 to 17 and 22, as under item 4.

## Verification

**Deck suite**: `python3 tools/slides-kit/suite.py 5 5 --theme light`, matrix off. Logs are in `artifacts/01a/deck/logs/`, JSON in `deck/json/`.

| Audit | Verdict line |
|---|---|
| walk light | PASS · walk light: 179 states, max empty 25% (s13f8), PASS |
| back light | PASS · back: 179 forward, 179 back, PASS |
| fonts light | PASS · fonts: PASS |
| keys | PASS · keys: PASS 48 checks |
| readability | PASS · readability: PASS |
| print | PASS · print: PASS stage hidden=true, 25 slides, 179 frame lines, 14 PDF page(s) |
| render3d | PASS · render3d: PASS |
| extras | PASS · extras: PASS |
| chem | PASS · chem55 (deck): PASS 319 checks |
| timing | PASS · timing: period 1 43.25 min, period 2 41.5 min, PASS |
| supgap | PASS · supgap: 150 symbol+charge pairs checked, PASS (151 before: the "Salt" card's Na⁺ and Cl⁻ are gone) |
| zoom light | PASS · zoom light: 1019 zoomed states over 179 frames (re-flow 422, transform 597) …, part 461 …; min fill 62%; Back tests 25; PASS |
| click | PASS · click: 10 graded checks, 3 Predict-now questions, 51 assertions, PASS |
| layout light | PASS · layout light: 179 frames, 26 visible option lists (stacked 11, row 15), max empty 25% (s13f8), gate 33%, clipped or ellipsized text: 0, overlap: 0 intersections on 0 frames, no baseline (5627 boxes …), 8 covered canvas labels, 44 spheres scenes, 12 of 12 canvas animations instrumented, live: 2 frames at two moments, PASS |
| xcheck | FAIL · xcheck: 45 of 58 pass, 13 FAIL. These are the same 13 old-blueprint rows as report 01 (deck size, checkpoints, predictions, self-rating, the objective and matrix rows, the three rate-slide rows); step 02 writes them. |
| contact light | PASS · contact-light-1.png (99 shots), contact-light-2.png (80 shots) |
| zoomsheet light | PASS · zoomsheet-light-1.png (99 shots) |

**The new zoom assertions** (in the zoom log; full data in `deck/json/zoomparts-light.json` and `deck/logs/zoomparts-light.log`):
- (a) PASS: on 114 frames with an animation, 461 sub-unit boxes hold the 3711 painter boxes whose centre lies inside them (2 px). Sub-units that cut their own content: 0.
- (b) PASS: 461 sub-units zoomed through the Blank cycle and settled. Their 3711 own boxes are inside the zoom's clip, the slide and above the footer; 0 are outside.
- Sliced neighbours (allowed): 996 boxes over all zoomed states, 209 distinct (slide, sub-unit, box kind and text), in 77 sub-units. By kind: 520 text, 356 rounded rectangles (chips, tiles, blocks), 120 circles (spheres, discs, beads). The full list is in `artifacts/01a/zoomparts-sliced-neighbours.txt`. Typically a neighbouring element letter at a bridge's edge, the top of the next row's chips, or a sphere of the next molecule.
- Sheet: 284 shots of all 74 placed instances.

**chem.js (319 checks, PASS)** adds:
- slide 9 by name (3 checks);
- products with "≈" and the canvas products (7 distinct, 4 drawn);
- sums (1);
- the checkpoint frames completed word for word;
- the item 5 wordings;
- the footer one line high on 179 frames, and slides 15 to 17's reference;
- the updated computed values for magnetite (1.33 × 3 = 3.99 ≈ 4) and the fuel gas (2.67 × 3 = 8.01, 3 : 8).

**Bench**: `build.py 5 5 --scratch --out <scratch>` and `scratch-check.js` give PASS 489 assertions with the new `facts.js` rows (`artifacts/01a/bench/scratch-check.log`).

**Sheets** (JPEG, each under 800 KB; no PNG):
- `artifacts/01a/deck/contact-light-1-a/-b.jpg`, `contact-light-2-a/-b.jpg`: all frames;
- `deck/zoomsheet-light-1-a/-b.jpg`;
- `artifacts/01a/zoomparts-light-1.jpg` to `-7.jpg`;
- `frames/` at 1600 × 900: slide 9 f0 to f5, slide 10 f0 and f1, slide 18 f5, the compare frames s20f5, s21f5 and s22f5, slide 17 f4 (the footer) and slide 25;
- run sheet `deck/runsheet.pdf`.

## Repo state

- `unit5/slides-5-5.html`: md5 `5d2292a8c1f7d27f4590896961b37e82`, 276,441 bytes, 2,557 lines, 25 slides, 179 frames.
- `build.py --all`: 4.1 `ebd342f1ee0e11c47157141cf3b2a59b`, 4.2 `c3fa219a806963f9a66c3baf643153f4`, 5.1 `f5bdd830591d8d23583af5409ad4dc98`, 5.2 `6e65af0fa5ac3dd4cd087b23cb0120f8`, 5.3 `44876806ce72dfde1cc9639f00d621d2`, 5.4 `adb1eab7fade3e6f2f0b30fe42d89e43`. All are unchanged.
- `git status --short`, against the orchestrator's snapshot `847aa75`; before it, every file listed under Done showed as changed:
```
 M tools/slides-kit/parts/lessons/5-5/sims.html
 M tools/slides-kit/parts/lessons/5-5/zoomchecks.js
 M unit5/slides-5-5.html
?? workshop/artifacts/01a/
?? workshop/reports/01a-fixes-5-5.md
```

## Deviations

1. **Slide 25 (item 5f).** "Then open the case file: Checking a fertilizer label." alone has prose FK 8.9, over the gate of 8. The reading's own clause follows as a second sentence, "It uses every lesson in this unit." (the lesson sheet's "the case file, which uses every lesson in this unit"). This brings the slide under the gate.
2. **Checkpoint 3 prompt (item 5e).** With "the empirical formula" in the sample, the compare frame had 36 visible prose words (budget 35). Sentence frames are not counted, so only the sample's added word mattered. To keep item 5e word for word, the prompt reads "gives the ratio 1 C : 2.67 H" instead of "gives a ratio of 1 C : 2.67 H".
3. **`pctToFormula` columns give way to rows in three places (item 3).** The places are CO₂ once its moles are under the struck line (`CO2/moles`, `CO2/ratio`), `MgO/oxygen` and `MgO/result`, and `run/answer`.
   - Holding the ladder-wide line inside the first column would widen it far past its strip. On slide 16 the "magnesium column" would become the whole ladder: [14, 699] of 732 px.
   - There the rows are the units, which meets RULES 4's "each row or column", and a new row unit "the elements" holds the discs.
   - Every other run keeps its columns. A column that holds its row labels may reach a little past its strip, for example glucose's carbon column on slide 18: 319 px against 266.
4. **Five last-frame cues (item 4).** With the full title in the cue, the footer's left text wrapped on the last frames of slides 14, 15, 16, 17 and 22. Slide 14's "Warm-up, period 2 · Reading §5.5.1 and §5.5.2" and slide 22's "Checkpoint · Objective 5.5.3, Extension" wrapped as well as the three extension slides. The frames' `cue` gives the next slide's number and its title's first word instead. xcheck's "slide N: title" rows still pass, because the title starts with the word.
5. **Magnetite's times row at 36 px.** The chips are 36 px instead of 40 at `Fe3O4/times` only, so "1.33 × 3 = 3.99 ≈ 4" fits its column inside the panel's 12 px margin (item 2).
6. **The zoom assertions run in a child process.** `zoomchecks.js` is synchronous, so it runs `zoomparts.js` with `spawnSync` and reads its JSON. Both files are lesson-local, and the zoom audit itself is unchanged.

## Open questions

1. **The footer wraps while zoomed.** It fits one line on every frame. While zoomed, though, the runtime's cue "Zoom i of n · Blank ▶ next · Back ▶ exit" (about 560 px) wraps the footer's left text to two lines on slides 14 to 17. On slides 12, 20 and 22 it stays on one line. Fixing this needs a shared change (the footer grid or the zoom cue's length), or shorter section labels than the brief allows.
2. **Slide 9 f3 shows two cards.** The rule card stays beside the "Ethanol" card; the check frame then hides both. The brief gave no hide for f3, so the frame follows the accumulating-column pattern of the other concept slides.
