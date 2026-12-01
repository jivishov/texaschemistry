# Report 01: The 5.2 animations and the 5.2 deck

Step: 01 · Lesson: 5.2 · Commit: none by the implementer (in-session agent; the orchestrator commits). The orchestrator's checkpoint commit 054251d holds a mid-step state of the parts; the working tree below is the finished step.

## Done
- **Kit check (step 0).** Before any change, `build.py --all`: 4.1 `ebd342f1ee0e11c47157141cf3b2a59b`, 4.2 `c3fa219a806963f9a66c3baf643153f4`, 5.1 `f5bdd830591d8d23583af5409ad4dc98`, identical before and after, `git status --short` clean (`artifacts/01/kitcheck-before.txt`). After the step: same three md5s (Repo state).
- **Bench (A), `tools/slides-kit/parts/lessons/5-2/`.** `sims.html` (`sims-52`): the seven animations of plan section 4 with exactly its stage names, 76 stages: `dozenScale` 4, `tableCell` 6, `molarBuilder` 22, `naclUnit` 6, `moleBench` 5, `atomToMole` 8, `massMap` 25. Each is a `Deck.sim` over `Deck.canvasSim` (3D through `Deck.spheres`), params per stage, tweens 600 to 900 ms, no live stage, `units()` and `meta()` on every stage. Lesson data at the top only from the lesson sheet's "Data the deck may use": the ten atomic masses as strings; every molar mass computed from its formula in integer thousandths and printed by the display rule (`Mshow`: an element alone as the table prints it, a compound or diatomic element to two decimals); 1.6605 × 10⁻²⁴ g; 6.022 × 10²³; the five bench densities; drawing data (Cordero, NIST, Shannon, the 4.1 atom radii, 564 pm) never printed. Code adapted from `sims-51` (helpers, `naclCrystal`, `atomCounter`, `moleMap`, the flask, `ISO_DK`), 4.1 `ionHop` (Na 186 pm and Cl 99 pm atoms with outer-shell dots, the hop from the Na atom to the Cl atom, Na⁺ 102 and Cl⁻ 181 pm, badges) and 4.2 `polyIons` (positions, radii, view yaw 0.5 pitch 0.45, dashed group outline, one badge per group); no import from another lesson. `gen_scratch.py` → `scratch.html` (`scratch-52`, one scratch slide per stage, each in the template and host size the deck uses); `scratch-check.js` (554 assertions); `facts.js` (the per-stage `meta()` facts, recomputed from the lesson sheet; shared by `scratch-check.js` on every bench stage and by `chem.js` on every placed instance, so both assert the same facts).
- **Deck (B).** `unit5/slides-5-2.html` moved with a plain `mv` to `unit5/old-slides/slides-5-2.html` (never opened). Last line of `unit5/old-slides/README.md`: "The active decks live in `unit5/` (`unit5/slides-5-1.html`, `unit5/slides-5-2.html`)." New parts: `gen_slides.py` → `slides.html` (`slides-52`), `css.css` (`css-52`: the dark `--e` rule, the option-badge spacing, chip and legend classes, the fruit tokens `--grape` and `--orange` in both themes, and the template rules the slides use), `budget.json`, `chem.js`, `zoomchecks.js`. Registry entry (unit 5, lesson 2) with every B9 field; `built` false for the bench and true as the last change before `python3 tools/slides-kit/build.py 5 2`. No shared part, audit, `build.py` or `suite.py` changed.
- **Deck content.** 26 slides, ids `s01` to `s26`, `data-period` 1 for 1 to 13 and 2 for 14 to 26, 181 frames, 11 checks on slides 6, 7, 8, 9, 10, 11, 12, 15, 16, 17, 18 (check frames re-stage: 6 `cell`; 7 `O2/seven`; 8 `H2O/mult`; 9 `CO2/formula`, answer `CO2/add`; 10 `CaOH2/formula`, answer `CaOH2/add`; 11 `pair`; 12 `count`; 15 `u`; 16 `one`; 17 `CaCO3/given`, answer `CaCO3/result`; 18 `H2Om/given`, answer `H2Om/result`). Predict now (slide 4, `data-mode="pick"`) with the answers on slide 24 ("Hands up if you predicted this."); words slide with the three "I can" lines, eight `wcard`s with inline sprite icons as B5 lists, Spanish in `.es`, the Unit 5 legend; captions "Atom colors show the element, not the charge" on slides 10 and 11 outside the canvas at 34 px; timers 3 (60 s), 13 (90 s), 14 (90 s on frame 1), 19 (180 s), 21 to 23 (30, 60, 90 s), 24 (180 s), each with a `.timer` slot; slide 12 on `t-concept wide` with the `.ptrow` band; slide 19 on `t-example` with the steps card first. Notes on every frame (minutes, what to say or ask, the prediction, the misconception, feedback per wrong option on answer frames); cover notes as plan slide 1; Honors only in slide 16's notes. Period 1 41.5 min, period 2 45.75 min.

### The 26 slides
| # | Title | Template | Frames | Min | Check | Animation instances (stages) |
|---|---|---|---|---|---|---|
| 1 | Molar mass | t-cover | 1 | 0.5 | no | none |
| 2 | A dozen of each | t-hook | 6 | 2.5 | no | dozenScale (pans, grapes, oranges, one) |
| 3 | One mole of copper, one mole of sugar | t-launch | 5 | 3 | no | none |
| 4 | Predict now | t-routine pn | 3 | 2 | no (pick) | none |
| 5 | Targets and words | t-words | 3 | 2.5 | no | none |
| 6 | The molar mass of an element | t-concept cw | 10 | 4 | yes (one row) | tableCell (cell, labels, mole, wrong, isotopes, metals) |
| 7 | Diatomic elements | t-concept cw | 8 | 3.5 | yes (one row) | molarBuilder (O2/atom, O2/molecule, O2/seven, O2/name) |
| 8 | The molar mass of a compound | t-concept cw | 9 | 3.5 | yes (stacked) | molarBuilder (H2O/formula, count, mult, add, wrong) |
| 9 | Build a molar mass | t-concept cw | 8 | 4 | yes (one row) | molarBuilder (glu/formula, count, mult, add; CO2/formula, CO2/add) |
| 10 | Parentheses multiply the group | t-concept cw | 9 | 4 | yes (stacked) | molarBuilder (NH4SO4/formula, group, count, add, wrong; CaOH2/formula, CaOH2/add) |
| 11 | Formula units in a crystal | t-concept cw | 10 | 4.5 | yes (stacked) | naclUnit (crystal, pair, six, atoms, hop, mass) |
| 12 | The one-mole bench | t-concept wide | 9 | 4 | yes (stacked) | moleBench (bench, count, mass, size, sugar) |
| 13 | One picture: four kinds of molar mass | t-summary s4 | 7 | 3.5 | no | none |
| 14 | Warm-up | t-turn two | 5 | 2.5 | no | none |
| 15 | The mass of one atom | t-concept cw | 8 | 3.5 | yes (one row) | atomToMole (one, u, gram, avogadro) |
| 16 | From one atom to one mole | t-concept cw | 10 | 4 | yes (one row) | atomToMole (one, dozen, mole, grams, match) |
| 17 | Grams to moles | t-concept cw | 10 | 4 | yes (one row) | massMap (map, H2O/factors, H2O/given, setup, cancel, result, CaCO3/given, CaCO3/result) |
| 18 | Moles to grams | t-concept cw | 11 | 4 | yes (one row) | massMap (NaClm/given, setup, cancel, result, O2m/setup, O2m/result, one, H2Om/given, H2Om/result) |
| 19 | Convert: I do, we do, you do | t-example x52 | 12 | 5.75 | no | massMap (CO2g/given, setup, cancel, result; glu/given, setup, cancel, result) |
| 20 | Checkpoint routine | t-routine | 6 | 1 | no | none |
| 21 | Checkpoint 1 | t-routine | 6 | 4.5 | no | none |
| 22 | Checkpoint 2 | t-routine | 6 | 4.5 | no | none |
| 23 | Checkpoint 3 | t-routine | 6 | 4.5 | no | none |
| 24 | Predictions and exit ticket | t-routine t-exit | 8 | 5.5 | no | none |
| 25 | Rate your learning | t-routine | 4 | 1.5 | no | none |
| 26 | Next | t-summary tnext | 1 | 0.5 | no | none |

### Wording as built where it differs from the plan (all tightened to pass a gate; quoted)
- Slide 2 band, predict frame: "Predict: a dozen oranges go on the right. Which side goes down?" (the plan's sentence with 5.1's "Predict:" lead).
- Slide 4 Q2 option C: "every atom" (plan "every atom in the formula"; frame 1 had 37 words of prose, budget 35).
- Slide 5: tag "I can" (no ellipsis). Meanings: "the table's average over isotopes" (plan "the table's mass, an average over isotopes") and "u, 1/12 of a carbon-12 atom's mass" (plan "u, one twelfth of a carbon-12 atom's mass"), shortened to fit their word cards. The other six meanings are the plan's.
- Slide 7 rule: "Seven elements form two-atom molecules, like O₂. For them, double the atomic mass. Always name the particle." (plan "such as O₂. For these molecules, …"; register grade 8.6 → 7.4).
- Slide 8 options: A "the table's average atomic masses", B "the mass numbers of common isotopes", C "the atomic numbers" (plan A "the average atomic masses on the periodic table", B "the mass numbers of the most common isotopes"; the slide's busiest frame now has 33 words of prose, and the plan's options add 5, over the 35-word budget).
- Slide 10 rule: "A subscript after a parenthesis multiplies the group. Count each atom in it that many times." (plan "A subscript after a parenthesis multiplies everything inside it.", register grade 14.1; this text 6.0; it is longer than the plan's, the one place a line grew). Option A "O and H: two hydroxide ions" (plan "the O and the H: two hydroxide ions"); answer "A. 1 Ca, 2 O and 2 H: 74.09 g/mol." (plan "Ca(OH)₂ has 1 Ca, 2 O and 2 H: 74.09 g/mol."): with the caption on screen the busiest frame now has 34 words of prose, so the plan's longer option would pass 35.
- Slide 11: stem "What does NaCl's molar mass, 58.44 g/mol, describe?" (plan "Sodium chloride has no molecules. What does its molar mass, 58.44 g/mol, describe?"); options "one mole of formula units, each Na⁺ and Cl⁻" / "one mole of NaCl molecules" / "one Na⁺ plus one Cl⁻, in grams" (plan A "…, each one Na⁺ and one Cl⁻", C "one Na⁺ ion plus one Cl⁻ ion, in grams"); answer "A. Per mole of formula units." (plan "Molar mass works for formula units just as for molecules."): the busiest frame now has 34 words of prose, and the plan's stem alone adds 5. Feedback lines are the plan's.
- Slide 12: option C "the same mass, since each is one mole" (plan "they all have the same mass, because each is one mole"), shortened so the check fits the 236 px band beside its answer. Rule lines "The masses differ because the particles differ." "The sizes also depend on density." (plan without "The"; register 8.1 → 7.4).
- Slide 23 sample: "… = 0.0292 mol. Far less than one mole, as a 10 g spoonful should be." (plan "That is far less than one mole, …"; frame 5 had 37 words of prose, budget 35).
- Slide 24 word bank: the same eight words on two lines (one line was read as one 16-word sentence).
- Slide 26: "Lesson 5.3 joins grams, moles and particles in one problem." (plan "… in one calculation.", grade 8.9 → 6.3; the notes keep the reading's words).
- Canvas: `tableCell` `wrong` shows each wrong value as a label line then a struck chip ("the atomic number counts protons" / "6 g/mol"; "only carbon-12" / "12 g/mol"); `metals` heads its boxes "Molar mass, read from the table"; `massMap` NaClm check line "a quarter of a mole: about a quarter of 58 g"; `molarBuilder` labels "glucose, a sugar", "C and O carry most of the mass", "Wrong totals", "Name the particle."; `atomToMole` readout labels "Atoms counted", "Mass in u", "Mass in grams", "One gram", "The same number:". All other check stems, options, answers, feedback lines and rule cards are the plan's words.

## Verification
### Bench (scratch build `scratch52.html`, md5 `e7a8a7f16e0ff4e3aeccea330bf6174b`, light theme)
| Animation | Stages | walk, back, fonts, zoom, layout | Reduced motion | scratch-check | Overlaps |
|---|---|---|---|---|---|
| dozenScale | 4 | PASS | still frames, walk PASS | 28 of 28 | 0 |
| tableCell | 6 | PASS | still frames, walk PASS | 36 of 36 | 0 |
| molarBuilder | 22 | PASS | still frames, walk PASS | 152 of 152 | 0 |
| naclUnit | 6 | PASS | fixed three-quarter view, walk PASS | 42 of 42 | 0 |
| moleBench | 5 | PASS | still frames, walk PASS | 50 of 50 | 0 |
| atomToMole | 8 | PASS | still frames, walk PASS | 48 of 48 | 0 |
| massMap | 25 | PASS | still frames, walk PASS | 175 of 175 | 0 |

Suite on the bench (`--only walk,back,fonts,layout,render3d,extras,zoom --theme light`): walk 76 states PASS; back 76/76 PASS; fonts PASS; render3d PASS; zoom 402 zoomed states, min fill 82% PASS; layout 76 frames, overlap 0 intersections (2818 boxes: 531 DOM, 1107 canvas labels, 1180 canvas shapes), 76 of 76 canvases instrumented, PASS; extras PASS (run by hand with the bench's `extras_cfg`, see Deviations). Reduced-motion walk 76 states PASS. scratch-check 554 of 554 (23 global: the lesson sheet's eleven molar masses and six wrong values from their formulas, 76 still frames under reduced motion, 76 still at rest with motion on, a tween crystal → pair, every animation tweened through all its stages in order with motion on with no page error, 76 slides, no console errors). Every stage: labels 36 px or more, primary shapes 60 px or more, nothing cut at the canvas edge, not live. Sheets: `artifacts/01/bench/bench-sheet-1.jpg` to `-4.jpg` (one labeled frame per stage, 351 to 414 KB).

### Deck (`unit5/slides-5-2.html`, light theme, matrix off: `suite.py 5 2 --theme light`)
| Audit | Result | Verdict line |
|---|---|---|
| walk | PASS | walk light: 181 states, max empty 21% (s1f0), PASS |
| back | PASS | back: 181 forward, 181 back, PASS |
| fonts | PASS | fonts: PASS |
| keys | PASS | keys: PASS 48 checks |
| readability | PASS | readability: PASS |
| print | PASS | print: PASS stage hidden=true, 26 slides, 181 frame lines, 12 PDF page(s) |
| render3d | PASS | render3d: PASS |
| extras | PASS | extras: PASS |
| chem | PASS | chem52 (deck): PASS 263 checks |
| timing | PASS | timing: period 1 41.5 min, period 2 45.75 min, PASS |
| supgap | PASS | supgap: 88 symbol+charge pairs checked, PASS |
| zoom | PASS | zoom light: 1034 zoomed states over 181 frames (re-flow 417, transform 617), prompt 35, r800 1, animation 120, part 472, card 194, frames 2, check 28, wcard 16, legend 1, rule 10, caption 14, caprow 6, p 3, column 25, line 1, bank 1, row 27, rail 29, li 42, handsup 3, scale 4; min fill 71%; Back tests 26; PASS (16 zoom checks PASS) |
| click | PASS | click: 11 graded checks, 3 Predict-now questions, 55 assertions, PASS |
| layout | PASS | layout light: 181 frames, 28 visible option lists (row 8, stacked 20), max empty 21% (s1f0), gate 33%, clipped or ellipsized text: 0, overlap: 0 intersections on 0 frames, no baseline (5965 boxes (2411 DOM boxes, 1632 canvas labels, 1922 canvas shapes), 8 covered canvas labels, 43 spheres scenes (live moments included), 13 of 13 canvas animations instrumented), live: 0 frames at two moments, PASS |
| xcheck | FAIL (expected) | xcheck: 35 of 49 pass, 14 FAIL (below) |
| contact | PASS | contact sheets light: contact-light-1.png (101 shots, 3710 px tall), contact-light-2.png (80 shots, 3065 px tall) (copied as JPEG halves) |
| zoomsheet | PASS | zoom sheet light: zoomsheet-light-1.png (100 shots, 3710 px tall) (copied as JPEG halves) |

Readability: FK 8 or less on every `.reg` block, no sentence over 14 words, at most 35 prose words per frame (table in `deck/logs/readability.log`). Timing table in `deck/logs/timing.log`. chem.js (263 checks): floors and every `facts.js` fact on each placed stage (77 slide-stage pairs, 152 `meta()` facts), each `massMap` result reproduced from its printed division (7), the check and answer frames' stages (11), slide 6 unlabeled on its `cell` frames (0, 1, 8, 9), the electron from the Na atom to the Cl atom, the warm-up, you-do, summary, review-line, slide-24 and checkpoint-sample text, the eight cognates against `unit5/reading-5-2.html`'s glossary, the legend, both captions, the driving question on the cover, launch and exit ticket, element and compound molar masses by the display rule, every printed division or product in the slides' text reproducing its result (4 found), no ellipsis, the check list and periods against the registry, the Unit 5 colors in both themes, no console errors. `grep "…" unit5/slides-5-2.html`: 0 occurrences in the whole file.

### xcheck
Dry run (`artifacts/01/xcheck-dry.txt`), what it reads for 5.2: deck line "Deck: 22 slides. Checkpoints 16 to 19, predictions revisited 20, CER exit ticket 21, self-rating 22."; objective cells 5.2.1 "5 to 10, 15", 5.2.2 "11, 12", 5.2.3 "13, 14"; matrix: one row, "C.8(A) molar mass and grams" (objectives cell "§5.2.1 to §5.2.3, §5.3.1"), slides "5 to 15"; "every item found".
Failing lines in the suite run (14), each reading the blueprint's old 5.2 numbers (step 02 updates them): "Deck: 22 slides" (deck has 26); "Checkpoints 16 to 19"; "predictions revisited 20, CER exit ticket 21"; "self-rating 22"; 5.2.1 → slides 5 and 15; 5.2.2 → slides 11 and 12; 5.2.3 → slides 13 and 14 (the cells "5 to 10, 15", "11, 12", "13, 14"); C.8(A) → slide 5 (the cell "Deck 5.2, slides 5 to 15"); the rate slide's three review lines checked against those old cells. Passing lines (35): the deck line found; registry checks 11 on slides 6, 7, 8, 9, 10, 11, 12, 15, 16, 17, 18; both period lines; the three objective rows found; the slides of those rows that happen to carry the objective; the one C.8(A) row found with its objectives; its other slides; its union; all 9 "slide N" mentions and "every listed mention was found"; footer cues: 25 cues, each names the next slide. Full log `deck/logs/xcheck.log`.

Logs and sheets: `workshop/artifacts/01/` (`kitcheck-before.txt`, `kitcheck-after.txt`, `xcheck-dry.txt`; `bench/`: four sheets, every bench log and JSON, `suite-bench.log`; `deck/`: `sheets/` contact 1 and 2 and zoom sheet, each in two JPEG parts of 462 to 576 KB, `runsheet.pdf`, every audit's log under `logs/` and JSON, `suite-deck.log`, `build-deck.txt`). No PNG, no per-press folder; 5.8 MB.

## Repo state
- `unit5/slides-5-2.html`: md5 `2cfbb827916f2fac2000d8a749564eb9`, 251,216 bytes, 2,419 lines (the file the final suite audited).
- Reference decks after `build.py --all` (`artifacts/01/kitcheck-after.txt`): 4.1 `ebd342f1ee0e11c47157141cf3b2a59b`, 4.2 `c3fa219a806963f9a66c3baf643153f4`, 5.1 `f5bdd830591d8d23583af5409ad4dc98`, unchanged.
- `git status --short`:
```
 M tools/slides-kit/parts/lessons/5-2/css.css
 M tools/slides-kit/parts/lessons/5-2/gen_slides.py
 M tools/slides-kit/parts/lessons/5-2/scratch-check.js
 M tools/slides-kit/parts/lessons/5-2/sims.html
 M tools/slides-kit/parts/lessons/5-2/slides.html
 M tools/slides-kit/parts/lessons/5-2/zoomchecks.js
 M tools/slides-kit/registry.json
 M unit5/old-slides/README.md
 M unit5/slides-5-2.html
?? unit5/old-slides/slides-5-2.html
?? workshop/artifacts/
?? workshop/reports/01-animations-and-deck.md
```
("M" is measured against the orchestrator's checkpoint 054251d. `unit5/slides-5-2.html` is the new deck in place of the moved one. `facts.js`, `chem.js`, `budget.json`, `gen_scratch.py` and `scratch.html` are tracked in 054251d and unchanged since, so they are not listed.)

## Deviations
1. **Polyatomic ions** keep 4.2's ball-and-stick, positions, radii and view, but the dashed group outline is a rounded rectangle hugging each group instead of a circle, and the projection is orthographic, so that with every H at 60 px or more the three groups of (NH₄)₂SO₄ fit the host side by side; orthographic keeps every sphere its size, so no far H drops below the floor.
2. **`O2/seven`**: the shared `ptLayout` outline at this host width has 40 px cells, too small for "Cl₂" at 36 px; the seven cells are lit in the outline and their formulas H₂ … I₂ stand in seven boxes beneath it (the outline cells are context and are not counted as primary shapes).
3. **No live stage**: the NaCl crystal's "slow turn" is a turn during each stage tween (yaw per stage), holding a fixed three-quarter view at rest and under reduced motion, as "no live stages" requires.
4. **`molarBuilder` and `massMap`** cross-fade whole stages when the family or example changes (found by the deck walk: a half-tweened stage of one family drawn as another raised a page error). The bench gained a motion-on test that tweens every animation through all its stages; it passes.
5. **Slide 19** splits 52/48 (`.t-example.x52` in `css-52`) so the three-station map has the width it has on slides 17 and 18; the you-do card and table are tightened to fit.
6. **Slide 12** band check: question across the band, stacked options on the left, answer and feedback on the right (`.checkrow.side` in `css-52`), in the shared 236 px band.
7. **Slide 13**: a four-column grid (`.g4`): each column a zoom unit, plus the row labels as one unit (the only unit of the empty first frame). Rows are not separate zoom units (open question 1).
8. **Timing**: slides 16 and 17 4.0 min (plan 4.25), 18 4.0 (plan 3.75), 19 5.75 (plan 5.5): at 0.25 per reveal and 1 per check, slide 18's 11 frames need 4.0 and slide 19's 12 frames with a 3-minute timer need 5.75; the I-do steps card shows with the first I-do frame, and the you-do table with its timer. Period totals are the plan's: 41.5 and 45.75.
9. **Slide 11 caption** shows on the frames where the inset draws neutral Na and Cl atoms beside ions (frames 3 to 7) and is hidden on the crystal-only frames and from the check on; slide 10's is on every frame.
10. **Molar mass values (g/mol)** are drawn in `--muted` everywhere (a conversion factor, plan section 3); masses in g and u in `--warm`, moles `--accent`, counts `--e`.
11. **Registry `extras_cfg`** pointed at the bench's crystal slide (`#33.0`, `#x33-sim canvas`) during the bench (the suite gives extras no other way to aim at a scratch deck), then at the deck (`#11.0`, `#s11-sim canvas`, `s11-c1`, 26). The second bench run read the deck values, so its extras line fails on the scratch file; extras was re-run by hand with the bench values: PASS (`bench/logs/extras.log`, note in `bench/suite-bench.log`).
12. **`facts.js`** is a new lesson file (not in the brief's list) holding the `meta()` facts that `scratch-check.js` and `chem.js` both assert.
13. **Hook**: the beam tips toward the grapes on `grapes` (one loaded pan) and toward the oranges on `oranges`; no numbers other than the two "12" chips.

## Open questions
1. Slide 13 rows as zoom units (V3 asks for each column and row): the runtime zooms `.g3` by three columns and `.tbl` by rows; a four-column table can have column units or row units, not both, without a runtime option.
2. Are the gate-driven wording changes above acceptable, in particular slide 10's two-sentence rule card (longer than the plan's sentence) and the shortened slide 11 check?
3. The carbon-13 atom on slide 6 follows `ISO_DK` (40% toward black) on CPK carbon, which is already dark; it is labeled with an arrow, but the shade difference is modest on a projector. Keep, or add a marker (for example a ring) in a later round?
4. Slide minutes 16 to 19 differ from the plan's targets (deviation 8); periods are unchanged.
5. xcheck needs only the blueprint's numbers in step 02: deck line "Deck: 26 slides. Checkpoints 20 to 23, predictions revisited 24, CER exit ticket 24, self-rating 25.", cells 5.2.1 "6 to 13", 5.2.2 "15, 16", 5.2.3 "17 to 19", matrix "Deck 5.2, slides 6 to 13, 15 to 19"; the dry run shows the parser already finds the one C.8(A) row.
