# Unit 6 deck 6.6: handoff

**Deck.** `unit6/slides-6-6.html`, Lesson 6.6 Splitting water: gas volumes and percent yield (TEKS C.9(C)): 26 slides, 176 frames, 11
checks (slides 6 to 12 and 15 to 18, answer letters B, C, A, B, A, C, B, A, C, B, A) and 3 Predict-now questions on slide 4 (A, C, B;
revisited on slide 24); period 1 = slides 1 to 13 (46.25 min), period 2 = 14 to 26 (46.5 min), per-slide minutes in
`parts/lessons/6-6/budget.json` (period 1: 0.5, 2.5, 3.5, 2, 2.5, 5, 4, 4.25, 4.75, 4.75, 4, 5, 3.5; period 2: 2.5, 5.5, 4.5, 4.25, 4.5, 7,
1, 3.25, 3.25, 3.25, 5.5, 1.5, 0.5). Built by `python3 build.py 6 6` from `parts/shared/` and `parts/lessons/6-6/` (markers `01-head-66`,
`css-66`, `02-runtime`, `02b-shared`, `sims-66`, `slides-66`); audited by `python3 suite.py 6 6 --theme both` (add `--matrix` once per
workshop; step 02's run with it: 23 of 23 audits pass, the zoom matrix 12 runs per theme, 287 zoomed states each, 0 fails). The rejected
older deck is `unit6/old-slides/slides-6-6.html` (md5 bddeeaabe772f1886c36a31e4eaceca6, 938,863 bytes) and was never read;
`unit6/old-slides/README.md` ends with the active-deck line "The active decks live in `unit6/` (`unit6/slides-6-1.html`,
`unit6/slides-6-2.html`, `unit6/slides-6-3.html`, `unit6/slides-6-4.html`, `unit6/slides-6-5.html`, `unit6/slides-6-6.html`)." All six Unit
6 decks are built. The Unit 6 case file and Unit 7 (gases) start from this file and from `docs/handoff-6-1.md` to `docs/handoff-6-5.md`
(engine, templates, the equation painter, the bench, the motion and scene rules, the badges, the conversion map and its liters station, the
Unit 6 color code).

**Running it and the clicker map.** Exactly as `docs/handoff-4-1-4-2.md` ("Run a deck", "Clicker map"): the same runtime and keys.
In 6.6 the timers are on slides 3 (60 s, the launch's starter "I think the hydrogen tube fills faster because ____."), 6 (60 s, the talk
"A real apparatus can differ a little from 2 : 1 because ____." with its bank), 12 (90 s, "Work alone." on the check frame, so students
work on the question itself), 13 (90 s, the write step), 14 (90 s, the warm-up), 19 (4 min, the you-do), 21 to 23 (30, 60 and 90 s each:
think, talk, write) and 24 (3 min, the exit ticket).

**Animations** (`parts/lessons/6-6/sims.html`; the bench is `gen_scratch.py`, 54 scratch slides of one frame each, one per stage in the
room the deck gives it, plus `ratio` again in slide 6's room, checked by `scratch-check.js` (519 assertions in light and dark, reduced
motion and motion on; report 01; bench suite walk, back, fonts, render3d, zoom and layout 6 of 6, extras by hand, below). `chem.js` (218
checks; it opens the theme given as its first argument, but `suite.py` runs it once with none, so a suite run checks it light, and
`DECK=<deck> OUT=<folder> node parts/lessons/6-6/chem.js dark` runs it dark: 218 checks in each theme in step 02) checks every placed
stage against the independent recomputation in `facts.js`, which reads the reading's own data from `unit6/reading-6-6.html` (its element
table, its 6.6 constants `CAP`, the yield lab's `EQ`, `RUNS` and `MASSES`, the `MOLS` bond lengths, the molar-volume table with its
conditions) with its own formula parser, its own molar-mass sum by the display rule and its own volume-ratio, molar-volume,
grams-to-liters, theoretical-yield and percent-yield arithmetic; `chem.js` also runs the reading's own `U2.chem.mmText` (14 molar masses),
`U2.rxn.massToMass`, `U2.rxn.percentYield` and `U2.rxn.gasVolume` in the reading's page (17 printed values agree). Six animations, 53
stages (the plan's and brief 01's "51" was an addition slip; their own lists name 53, review 01):

| Animation | Stages | Slides |
|---|---|---|
| pump (4) | start, one, three, same (the hook, no chemistry: a hand pump, its stroke counter, three balloons, the recipe chip "10 pumps fill one balloon", the rings and the chip "same size, same amount of air") | 2 |
| hofmann (5) | start, h10, h20, h40, ratio (the reading's Hofmann apparatus: two graduated tubes, the solution, the electrodes, the supply; `ratio` adds the readings and "2 : 1 by volume") | 3, 6 |
| rxnScenes (4) | split/start, split/end, split/count (the reading's `RX.electrolysis` in 3D), mols (the four molecules of the reading's molecule viewer) | 9, 10 |
| gasBoxes (10) | H₂ + Cl₂: hcl/start, hcl/end, hcl/ml; propane: prop/given, prop/o2, prop/co2; Avogadro: avo/water; molar volume: mol/three, mol/cold; summary: sum | 7, 8, 9, 10, 13 |
| stoichMap (19) | moles and liters: mv/given, mv/l, mv/back, n2/result; grams to liters: w2o/given, w2o/s1, w2o/s2, w2o/s3, pero25/result; theoretical yield: ty/given, ty/s1, ty/s2, ty/s3; percent: pct/given, pct/result; I do and we do: l2g/given, l2g/result, pero/given, pero/result | 11, 12, 15, 16, 19 |
| yieldLab (11) | mix, pour, filter, weigh, bars; still wet: wet/weigh, wet/bars, wet/why; torn filter: torn/filter, torn/weigh, torn/bars | 15, 16, 17, 18 |

The deck places all 53 stages (`chem.js`: "placed stages: 53 instances ... of the 53 stages", none left out). Every molar mass, amount,
volume, volume ratio, box count, theoretical yield, actual yield of a run, percent yield and bar length is computed in `sims-66` from the
formulas, the course's atomic masses and the givens; only the givens are typed in. Four significant figures in the middle, the result
rounded as the reading prints it (0.05549, 0.02775, 0.04082, 0.02000, 0.05001 and 2.002 where the reading prints each). The check frames
stand alone, their subjects in the stem (slides 6 to 12 and 15 to 18); slides 11 and 12 show the answer's picture beside the side column on
the answer frame (`n2/result`, `pero25/result`); `chem.js` asserts that no answer is on the canvas or in the DOM before its answer frame
and no outcome on a prediction frame (13 predictions, the footer cue included). Every equation in the HTML text is wrapped by
`gen_slides.py` `eqwrap`; one equation per frame (6.3's fix rounds): slide 8's boxes hide for the we do and the check, and slide 19's map
draws no equation, because the I do and we do cards write it.

**Motion, reduced motion.** No live stage in 6.6. Every stage that moves opens at rest on its own frame and plays on the next press
(brief 02c of 6.2); `chem.js` checks the 23 animation entries reached by PageDown with motion on (the drawing equal at 150 ms, 1100 ms
and 3 s after the press). Tweens: `pump` 900 ms for its plays (`one`, `three`), `hofmann` 1.4 s for the tube fills (`h10`, `h20`, `h40`),
`gasBoxes` 900 ms for its plays (`hcl/end`, `prop/o2`, `prop/co2`), `yieldLab` 1.6 s for the pour, 700 ms otherwise; `stoichMap` 700 ms
(new parts fade in; parts already on screen stay). The 3D regroup of `split/end` keeps 6.1's to 6.4's rules (copied from
`parts/lessons/6-4/`): three key segments (start → break → move → form) of 1000 ms each (measured 1006, 1008 and 1024 ms), rests of
0.3 s (272 and 288 ms as sampled), peaks 28.6, 106.8 and 22.6 px/s (gate 400), 2.1 px/s or less at the keys, curved paths where a straight
one would cross a sphere; a press at 0.5 s, at 1.15 s or a double press lets the play reach its key and go on (0 jumps, 0 snaps, 0
overlap excess). Under reduced motion every stage is its end state (`split/end` one jump of 67.2 px, no glide), and Back restores the
state exactly. The glides are checked on the bench: `scratch-check.js` stops every stage change with motion on at five moments of its
length and runs the layout audit's overlap check there (0 overlaps), since the layout audit's motion-on pass samples live stages only.
The hofmann's reduced-motion pass is the deck's `extras` audit (registry `extras_cfg` `#3.2`, `#s03-sim canvas`, block `s03-l3`).

**The Hofmann tubes** (`hofmann`, slides 3 and 6; the reading's "A Hofmann apparatus", plan call 11).
- Two side tubes 64 px wide, glass outlined 4 px `--ink`, joined at the bottom to a middle reservoir 60 px wide with its bulb, all holding
  the solution `--sol`; the stopcocks on top (`--card`, `--ink` outline). The labels "Hydrogen, H₂" over the left tube and "Oxygen, O₂"
  over the right (36 px `--ink`); graduations every 10 mL from 0 at the stopcock to 50 (labels 36 px `--muted`, ticks outside the glass).
- **The scale** is the same px per mL on both tubes: 4.1 px per mL in the launch room (slide 3), 4.25 px per mL in slide 6's band room;
  `chem.js` asserts equal scales and hydrogen = 2 × oxygen at every stage (10 and 5, 20 and 10, 40 and 20 mL; the oxygen computed from the
  coefficients of 2H₂O → 2H₂ + O₂, the hydrogen the reading's 10, 20 and its `CAP` of 40 mL).
- **The gas tokens**: the columns `--h2gas` and `--o2gas` (light, pale neutral tints) with a 3 px `--ink` edge at each level; the reservoir's
  level rises as the gas pushes the solution up. The electrodes `--metal` with a 2 px `--ink` edge, "−" (left) and "+" (right) 44 px; the
  supply "6 V DC" 40 px `--ink` on `--card` with its wires; "sodium sulfate solution" 36 px `--muted` (in the tall room with a `--line`
  leader to the tube's foot). Bubbles (`--ink` outlines, six on the hydrogen side, three on the oxygen side) only while a fill plays.
- `ratio` adds the readings "40 mL" and "20 mL" (`--ink`, 40 px) beside the levels and the chip "2 : 1 by volume" (`--e` numbers on
  `--card2`, 2 px `--line`). The readings of `h10` to `h40` are in slide 3's launch lines ("Hydrogen 10 mL, oxygen 5 mL." and so on), after
  the prediction "Will the hydrogen stay twice the oxygen all the way up?".
- **The caption and the badge** are HTML on every frame that shows the apparatus: the simulation caption "A simulation: the volumes are
  calculated, at room temperature and pressure." (`.simcap`, `--muted`, 34 px; plan call 11) and the `.sbadge` "Teacher demonstration:
  6 V supply, eye protection, no flames near the hydrogen."

**The volume boxes** (`gasBoxes`, slides 7, 8, 9, 10 and 13; the reading's "Equal boxes are equal volumes").
- Each gas volume is a square box outlined 4 px `--ink` on `--card2`, its formula on the box (40 px `--ink`) and its volume under it
  (36 px `--ink`); "+" and "→" between the groups; the reading's figure label "same temperature and pressure" (`--muted`) over every box
  group. The number of boxes of a gas is its coefficient; every volume is the given × the volume ratio, computed.
- **Box sides**: an empty box 180 px; on `avo/water` 289 px (band 1440 × 593 px), on `mol/three` 217 px (band 1440
  × 531 px). The discs are schematic (H 60 px, O 68 px, Cl 76 px; not covalent radii), CPK colored, the symbol on every disc in a fixed
  ink chosen by the fill's luminance (`#10201c` on H and Cl, white on O), with a 3 px `--ink` outline.
- **Molecule placement**: `avo/water` four diatomic molecules per box at the four quarter points ((78, 86), (211, 86), (78, 203), (211,
  203) in the H₂ boxes; (76, 85) to (213, 204) in the O₂ box), 12 px or more apart and from the inner edge; the count chips "4 H₂",
  "4 H₂", "4 O₂" and the totals "8 H₂ : 4 O₂ = 2 : 1" (`--e`). `mol/three` two molecules per box, far apart on a diagonal:
  "1 mol H₂", "1 mol O₂", "1 mol Cl₂" (`--accent`), "24.5 L" (`--ink`), the mass chips "2.02 g", "32.00 g", "70.90 g" (`--warm`), and
  "at 25 °C and 1 atm" (`--muted`) under the row.
- **`mol/cold`**: three boxes of equal width (240 px), heights in proportion to the volume, 320, 296.6 and 292.7 px for 24.5, 22.71 and
  22.41 L (so the 9% difference shows), each with its conditions under it ("25 °C and 1 atm", "0 °C and 100 kPa", "0 °C and 101.325 kPa").
- **`hcl/start`** shows the word equation "hydrogen + chlorine → hydrogen chloride" (no formula, no coefficient: the prediction asks how
  many volumes form), one H₂ and one Cl₂ box "1 volume", and the product side a dashed `--muted` outline with "?"; `hcl/end` slides in
  two HCl boxes and the balanced equation replaces the word equation; `hcl/ml` 50, 50 and 100 mL.
- **Propane**: the 4H₂O(l) term marked "liquid: no gas volume" (`--muted`); five O₂ boxes and three CO₂ boxes, each total with its setup
  line (6.5's painter: "L C₃H₈" struck, "L O₂" or "L CO₂" ringed; one setup line per frame).
- `sum` (slide 13): the Avogadro row, "1 mol = 24.5 L" under each box, the conditions line, and the chips "volume ratio = coefficients"
  and "liters = moles × molar volume".

**The 3D electrolysis** (`rxnScenes`, slides 9 and 10; 6.4's scene engine on the shared sphere renderer, copied).
- Ball-and-stick with Cordero covalent radii (H 31, O 66, Cl 102 pm) at one scale, 1.935 px of sphere diameter per pm of radius (0.968 px
  per pm), so H is 60 px across (the floor) and O 127.8 px; sticks 16 pm thick; the reading's NIST CCCBDB geometries (its `MOLS`): H₂
  74.14, O₂ 120.8, Cl₂ 198.79, HCl 127.46 pm, H₂O 95.8 pm and 104.4°. Radii never set bond lengths. The reading's view (yaw −10°, pitch
  14°), a fixed three-quarter view on every frame and under reduced motion.
- **`split/*`**: the reading's `RX.electrolysis` (two waters → two H₂ and one O₂), the equation 2H₂O(l) → 2H₂(g) + O₂(g) over the scene,
  the tally "Atoms in the scene" with the chips "H 4", "O 2" (`--e` counts), the same at every key; every product atom is a reactant's
  (atom map checked at every key). Gaps between particles: start 122, break 16.4 (the smallest), move 16.2, form 79.5 px (rule 12 px);
  the smallest visible share of a disc 0.948 (rule 0.85). `split/count` adds "2 H₂", "1 O₂" and "2 : 1, the same as the tubes" (`--e`).
- **`mols`**: H₂, O₂, Cl₂ and HCl side by side at one scale (each laid across), each with its formula and its molar-mass chip "2.02 g/mol",
  "32.00 g/mol", "70.90 g/mol", "36.46 g/mol" (`--muted`); the row 1308 px in 1440. A fixed view (review 01 ruling 3): the reading's
  "slow turn" adds nothing to a size and mass comparison, and 6.6 has no live stage.
- **The caption** (drawn on the canvas, `--muted`, 36 px) on the `split` stages and on `avo/water`: "A model: real reactions involve vastly
  more particles. The motion is schematic, not the mechanism." (the blueprint's data note in full; plan call 24: in the real apparatus the
  gases form at two separate electrodes). The Hofmann badge on the `split` stages; `mols`
  shows no reaction and carries none.
- render3d: near spheres closer, projected sizes 75, 79, 60, 72 and 81 px, 0 errors, in both themes.

**The map** (`stoichMap`, slides 11, 12, 15, 16 and 19): 6.5's map and setup line with its liters station, copied
(`docs/handoff-6-5.md`, "The map"; `docs/handoff-6-4.md`, "The conversion map": stations, arcs with `--muted` factors, the one-line setup
with each part in its quantity's color, a mole ratio's numbers bold `--e`, the 3 px `--bad` strike on each cancelled unit on the press it
cancels, the ring on the unit left, the wrap rule). 6.6 grows it for liters and yield:
- **The liters paths**: `mv/*` (slide 11) "Moles of H₂" → "Liters of H₂" from Lesson 6.5's balloon (the label "Lesson 6.5's balloon:
  0.0601 mol H₂", its flask 4; × 24.5 L/mol = 1.47 L); `mv/back` reverses the arrow ("÷ 24.5 L/mol": 1.00 L → 0.04082 mol); `n2/result`
  2.00 mol N₂ × 22.71 L/mol = 45.4 L. `w2o/*` (slide 12, the reading's Watch) "Grams of H₂O" → "Moles of H₂O" → "Moles of O₂" → "Liters of
  O₂": 1.00 g ÷ 18.02 g/mol = 0.05549 mol, × 1/2 = 0.02775 mol, × 24.5 L/mol = 0.680 L (step 3's caption line adds "The hydrogen would be
  1.36 L."); `pero25/result` 3.40 g H₂O₂ → 1.22 L O₂ at 25 °C and 1 atm; `l2g/*` (slide 19's I do) liters to grams, 1.00 L H₂ → 0.04082 mol
  → 0.04082 mol H₂O → 0.736 g; `pero/*` (the we do) 3.40 g H₂O₂ → 0.1000 mol H₂O₂ → half as many moles of O₂ → 1.14 L at 0 °C and 100 kPa
  (its given "3.40 g H₂O₂ (34.01 g/mol), at 0 °C and 100 kPa").
- **The conditions under every molar volume**: each "× 24.5 L/mol" or "× 22.71 L/mol" arrow carries its conditions ("25 °C and 1 atm",
  "0 °C and 100 kPa", `--muted`) under it, and a given in liters or the peroxide's mass carries them in its label ("1.00 L H₂ at 25 °C and
  1 atm", "3.40 g H₂O₂ at 25 °C and 1 atm"). The liters station is `--ink` on `--card2` with a 4 px `--ink` outline. "STP" and "22.4"
  never appear; `chem.js` finds 102 visible molar volumes, each with its conditions in its line, card or picture.
- **The theoretical yield** (`ty/*`, slide 15): "Grams of CaCl₂" with the tag "(limiting)" over its top left corner (a station of the
  four-station map is too narrow for the name and the word together; review 01 ruling 8) → "Moles of CaCl₂" → "Moles of CaCO₃" → "Grams of
  CaCO₃": 2.22 g ÷ 110.98 g/mol = 0.02000 mol, × 1/1, × 100.09 g/mol = 2.002 g, with the chip "theoretical yield: 2.00 g" (`--warm`).
- **The yield row** (`pct/*`, slide 16; 6.5's subtract row, new use): the finished `ty` map with a row under it, "Actual yield 1.85 g;
  theoretical yield 2.002 g", then "1.85 g ÷ 2.002 g × 100% = 92.4%" (the grams `--warm`, struck as they cancel; the percent `--ink`
  bold), and the `--muted` line "The percent step uses the unrounded 2.002 g." No setup line on `pct/*`.
- Badges on the canvas: the Hofmann line on `w2o` and `l2g`, "Simulation only." on `pero25` and `pero`, the class-activity line on `ty`
  and `pct`, none on `mv` and `n2` (no reaction on screen).

**The yield lab** (`yieldLab`, slides 15 to 18; the reading's "Run the precipitation lab", at 2.22 g of CaCl₂).
- The equation CaCl₂(aq) + Na₂CO₃(aq) → CaCO₃(s) + 2NaCl(aq) on one line over the picture (host class `noeq` where a card writes it);
  beakers and funnel `--ink` glass, the solutions `--sol`, the precipitate `--ppt` and the filter paper `--paper2` with `--ink` outlines;
  the drops on a wet solid `--sol` with an `--ink` outline.
- **The three runs**, one theoretical yield (2.002 g, from the limiting CaCl₂):
  - run 1, 1.85 g (92.4%), is the given of the reading's worked example 7, which slide 16 teaches (review 01 ruling 5);
  - run 2, still wet, 2.31 g (115.4%), and run 3, lost through the filter, 1.62 g (80.9%), are the reading's `RUNS` (f 1.153 and 0.81) as
    its lab computes them, `+(th*f).toFixed(2)`;
  - the reading's own "Careful work" run (f 0.96, 1.92 g) is not drawn: two "careful" numbers would confuse (plan call 16, review 01).
  Every percent uses the unrounded theoretical yield, as the reading's `percentYield` does.
- **The balance**: its body `--card2`, its readout a fixed dark panel `#1d2a22` with fixed light digits `#7cf29a` (48 px) in both themes,
  as the reading draws it; "mass of solid, paper subtracted".
- **The bars** (6.4's gallon look): one scale for every run (the largest mass sets it), the label lines above each bar ("theoretical
  yield" `--ink`, the mass `--warm`), the bars a `--warm` tint with a darker `--warm` edge, the 100% mark a 3 px dashed `--ink` line at
  the theoretical bar's end, the percent `--ink` (44 px) beside the actual bar. The reading's red bar above 100% is not used (plan
  call 12).
- **The direction chips** "too high" (`wet/why`) and "too low" (`torn/bars`): `--ink` on `--card2` with a 2 px `--line`, never `--bad`.
- **Plain stages first** (plan revision 2): `wet/weigh` draws the solid as in `weigh` (no drops, no label) and `wet/bars` the bar past the
  mark with no chip, so slide 17's second prediction ("Where could the extra 0.31 g come from?") stands before `wet/why` shows the drops,
  "solid still wet" and the chip.
- The caption (canvas, `--muted`) "A simulation: the masses are made up. Each error moves the yield as a real one would." and the badge
  "Class activity: eye protection on. Wash your hands after the lab." on every stage. The pour plays 1.6 s.

**The pump hook** (`pump`, slide 2; plan call 4). The pump `--metal` with a 3 px `--ink` outline, its stroke counter under it ("0 pumps",
the count `--e`, 44 px); three balloons `--balloon` (6.5's token) with a 3 px `--ink` outline, a limp oval (60 × 84 px) until filled, 150 px
across when full (radius 75 px × the cube root of its share of one pump-load, 6.5's rule; equal radii); the recipe chip "10 pumps fill one
balloon" (`--e` count on `--card2`). `one` plays 10 strokes and fills one balloon, `three` 20 more and two more (900 ms each); `same` rings
the three balloons (4 px `--accent`) and adds the chip "same size, same amount of air". The card "An everyday model": "It uses one gas,
air, from one pump." No chemistry and no badge on slide 2.

**Safety badges** (plan section 7, 6.2's rule): on every frame that shows the reaction as a scene, a drawing, a card or a check subject;
none on bare equations, check options, summaries, Predict now, the warm-up or the checkpoints; a check frame and its answer frame carry
none when the subject showed its badge earlier on the same slide. Five lines (an HTML `.sbadge` in the bands, on cards and on checks; a
canvas badge on the boxes, the 3D scene, the map and the yield lab; 69 frames carry one):
- Splitting water (slides 3, 6, 9, 12's Watch, 19's I do and you-do row 1): "Teacher demonstration: 6 V supply, eye protection, no flames
  near the hydrogen." (the reading's safety box, cut).
- H₂ + Cl₂ (slide 7, slide 8's we do): "On paper only: chlorine is toxic." (the reading: "this reaction appears only on paper and in
  models").
- Propane and methane (slide 8): "Fuels burn only in a lab burner or a teacher demonstration." (6.2's). Slide 8's methane check carries
  it: methane is a new reaction on the slide (review 01 ruling 6).
- Hydrogen peroxide (slide 12's check and answer, slide 19's we do): "Simulation only." (the teacher's standing word; the reading gives no
  line; plan call 10).
- The precipitation lab (slides 15 to 18, slide 19's you-do row 3): "Class activity: eye protection on. Wash your hands after the lab."
  (the reading's box, cut).
The pump, the molecule row and the molar-volume boxes show no reaction and carry none. The reading's full safety boxes are in the notes
of each reaction's first frame on every slide that shows it and in the cover notes; `chem.js` checks that every frame shows exactly the
badges of what it shows, once (B7).

**Unit 6 color code as 6.6 uses it** (plan section 3; `docs/handoff-6-1.md` has the full code, `docs/handoff-6-4.md` the conversion
colors, `docs/handoff-6-5.md` the liters station). The legend on slide 5 prints 6.4's four entries, word for word: "grams (mass)", "moles
(amount)", "particles (number)", "atom (CPK color = element)"; gas volume is `--ink` text with its unit and the outlined box or station,
and has no legend entry (call 13).

| Token | Light | Dark | 6.6 uses |
|---|---|---|---|
| `--warm` (grams) | `#835811` | `#e6bd6c` | given and found masses, gram stations and setup parts, the mass chips on `mol/three`, the theoretical-yield chip, the yield bars and the masses over them, the ring on a gram unit |
| `--accent` (moles) | `#0b5951` | `#73c7b4` | amounts in mol, mole stations and setup parts, "1 mol" on the molar-volume boxes, the pump's rings, the Predict-now picked option |
| `--e` (particles, coefficients) | `#7a2fc0` | `#cc99ff` (6.1's dark rule, copied into `css-66`) | coefficients (bold), a volume or mole ratio's numbers, molecule counts ("4 H₂"), the tally counts, the pump's counts |
| `--muted` | `#4b5c57` | `#a9bab3` | the factors on the arrows, every molar volume's conditions, the molar-mass chips, the graduations, label lines, captions, the status badges, "liquid: no gas volume" |
| `--bad` | `#a8402f` | `#f39886` | the 3 px strike on a cancelled unit, a wrong option |
| `--ok` | `#1f6e4f` | `#7fd1a6` | a right option, the answer line |
| `--ink` | `#1b302e` | `#e8f0ec` | formulas, labels, volumes and the liters station, box and glass outlines, the gas levels' edges, the disc and token outlines, the percent yield, the 100% mark, the word chips' text |
| `--sol` (lesson) | `#d9e6ee` | `#1f3a45` | the sodium sulfate solution, the yield lab's solutions and drops |
| `--h2gas`, `--o2gas` (lesson) | `#fbfbf2`, `#fde9e4` | `#3b3b30`, `#45302d` | the hydrogen and oxygen columns |
| `--ppt`, `--paper2` (lesson) | `#f4f4ef`, `#f6f1e2` | `#5d625c`, `#4a463a` | the precipitate, the filter paper |
| `--balloon` (lesson) | `#f7b9c9` | `#8e3f58` | the hook's balloons |
| `--metal` (shared, written out in `css-66`) | `#68707a` | `#aab2ad` | the pump, the electrodes, the balance's pan |

The panel is `mix(--card, --slide, .5)`: `#fefefe` light, `#16201e` dark. Atoms use the CPK colors in both themes (H `#f4f4f4`, O
`#e3332a`, Cl `#35c635`), the symbol on every disc in a fixed ink chosen by the fill's luminance (`#10201c` on H and Cl,
white on O). The lesson tints are pale neutrals in the light theme and deep tints in the dark one (its `--ink` is light), never a hue of
`--accent`, `--warm` or `--e`, so they never read as a quantity; their `--ink` outlines and edges carry them. The picked option (`css-66`,
copied from `css-65`): in Predict now the picked option is filled solid `--accent` with `--slide` text, its letter badge inverted, the
other options at 0.4, no ✓ or ✗; graded checks keep the shared green and red style.

Contrast, measured on the final deck in both themes (`workshop/artifacts/02/contrast.txt`, step 02; WCAG ratio; text 4.5:1, disc symbols
3:1 as large bold text, shapes 3:1 or an outline that does). Light / dark:
- Text (4.5:1): on the panel `--ink` 13.80 / 14.38, `--muted` 7.02 / 8.23, `--e` 6.95 / 7.60, `--warm` 6.18 / 9.42, `--accent` 8.13 /
  8.38; a gram station 5.12 / 6.50, a mole station 6.55 / 5.85; the liters station, box labels and word chips `--ink` on `--card2` 12.65 /
  14.25, chip counts `--e` on `--card2` 6.37 / 7.53; count chips 5.60 / 5.48, mass chips 5.12 / 6.50, molar-mass chips 5.75 / 5.77; the
  canvas badge 6.13 / 6.30 and the DOM `.sbadge` 6.94 / 7.70; "6 V DC" 13.92 / 13.46; the balance digits 10.68 in both; picked options:
  wrong 11.55 / 13.12, right 11.60 / 12.19, Predict now 8.04 / 8.91. The DOM sweep of all 176 frames finds no text under 4.5:1 (lowest
  5.61 / 6.96).
- Disc symbols (3:1): H 15.33, O 4.40, Cl 7.45 in both themes.
- Marks (3:1): the `--bad` strike 6.05 / 7.66 on the panel, 5.01 / 5.28 and 4.88 / 5.34 on the station fills; the level edges on
  `--h2gas` 13.38 / 9.76, on `--o2gas` 11.90 / 10.57, on `--sol` 10.94 / 10.35; the outlines on `--ppt` 12.61 / 5.38, on `--paper2`
  12.33 / 8.13, on `--balloon` 8.44 / 6.03; the pump `--metal` 4.97 / 7.69; an electrode on `--sol` 3.94 / 5.53; the bar edge 7.74 / 6.83;
  the 100% mark on the bar tint 6.88 / 5.23.
- Reported, carried by an outline, an edge or their text: the H disc 1.09 / 15.16, the O disc 4.36 / 3.79, the Cl disc 2.24 / 7.37 on the
  panel; the lesson tints 1.0 to 2.8 on the panel. The options dimmed to 0.4 on answer frames (the shared rule) and in Predict now
  (`css-66`, copied from `css-65`) read 2.41 / 3.30: a shared style, the same in every deck.

**Moles, Unit 5, 6.4 and 6.5.** As 6.5 (the teacher's "Unit 5 comes first"): the deck uses moles, molar masses, 6.4's grams-to-grams
path, 6.5's limiting reactant and 6.5's liters station as the reading does, and prints every molar mass and every molar volume, with its
conditions, as a given factor on every problem. Slide 11 recalls 6.5's flask 4 (0.0601 mol → 1.47 L; plan call 20).

**Answer letters.** Varied on the teacher's word (call 14): the checks are answered A 4 times (slides 8, 10, 15, 18), B 4 times (6, 9, 12,
17) and C 3 times (7, 11, 16), never twice in a row: B, C, A, B, A, C, B, A, C, B, A in slide order; Predict now A, C, B (Q1 ag2, Q2 ag3,
Q3 ag4; call 9). `click` grades all 11 checks and the 3 Predict-now questions (55 assertions).

**Readability.** The 35-word gate (at most 35 words of prose visible per frame; no sentence over 14 words; the rule, prompt and
sample lines read at grade 8 or less): slides 4 (frame 1), 7 (6), 8 (6), 10 (7), 17 (6), 18 (5), 19 (4) and 23 (4) stand at 35, slides
9 (8) and 20 (0) at 34. Setup lines, tables and equations are formulas, not prose. The prose cuts of report 01 (review 01 ruling 1
and its list, accepted; meaning and every bank word kept):
- **The five answer-line cuts.** On the answer frames of slides 7, 9, 10, 17 and 18 the stem steps back and all three options stay (the
  zoom gate: a zoomed check shows its options), so the plan's answer line is cut to fit 35 words: slide 7 "C. Compare volumes only under
  the same conditions."; slide 9 "B. Volume ratios are molecule ratios."; slide 10 "A. 24.5 L/mol at 25 °C, 1 atm; 22.71 L/mol at 0 °C,
  100 kPa." (step 02's F1 gave 22.71 its unit, with commas for "and"); slide 17 "B. A real yield cannot be above 100%."; slide 18 "A. Lost
  product makes the yield too small.". The full reason is the right option's click feedback ("Right. " and the plan's line, `data-fb`)
  and the answer frame's notes ("say the full reason").
- Slide 8's check stem without the states (g) and (l); slide 15's option A "possible" for "that can form"; slide 24 without slide 4's
  stems (each answer names its question and shows the full right option); slide 19's I-do question and the checkpoints' prompts step back
  for their answers and samples.
- Captions: slide 3's "Bubbles rise from both electrodes." went to the notes; slide 7's `hcl/end` caption does not repeat the drawn
  equation; slide 9's `avo/water` caption drops "Two H₂ boxes and one O₂ box:".

**Zoom crops and re-flow** (brief 03, items 1 and 2). A canvas part zooms as its rect plus the runtime's clip pad (`02-runtime.html`
lines 245 to 260: `b.pad` in screen px, divided by the zoom; else 12 canvas px), so the rect and the pad decide what the crop shows.
Every animation's `units` is `fitCrops(apart(enclose(plan units, B)), B, host)` with `B = drawn(draw, p, I)` (`sims.html`):
- *The recording.* `drawn()` paints the stage dry on an offscreen canvas and records every label at the context's `fillText`, with the
  font in use and the transform applied (its ink box), so a formula's runs and subscripts, a tick's number and a badge's lines each have
  a box; every other fill and stroke is recorded as a path box. `enclose()` grows a unit to hold each box whose centre lies inside the
  unit as planned (one pass, so a grown unit does not go on to take in a neighbour's).
- *Its own labels.* A unit's own boxes are those whose centre lies inside its planned rect, so a unit plans its tags and readings in:
  the station "Grams of CaCl₂" holds its tag "(limiting)" (slides 15 and 16), each Hofmann tube its label and, on the ratio stage, its
  reading (slides 3 and 6), each beaker its two-line label (slide 15). Where two units' texts would share a crop, the layout parts them:
  a bridge next to a tagged station rises `TAGLIFT` (22 px) and the map unit holds its bridges; slide 15's theoretical-yield chip stands
  right of the whole setup line, the pair centred on every stage of the group (`SL.xs`); the percent yield and its chip (slides 16 to 18)
  are two units 130 px tall side by side, each filling 60% by its height.
- *The crop.* `fitCrops()`: a label an edge cuts is left out by moving one edge in, where the unit keeps its own labels (and, first
  choice, its own shapes, which include each path it holds whole as laid out, such as a balloon on slide 2) and the 242 x 126 px it
  needs to fill 60% at 4x; a label that is nobody's is taken in whole; a neighbour's
  label that cannot be left out is taken in whole and listed on the unit as `cut` (in 6.6 only on slide 12, frames 2 to 5: "the
  given" takes in the "×" after it and "the result" the "=" before it, signs shared with the next part, since leaving them out
  would leave the part too small to fill 60%). A neighbour's shape an edge cuts is left out the same way
  where it can be, never taken in (rule C; the ones left are listed in `workshop/artifacts/03/crops/`). Then the pad: up to 12 host px,
  stopping CL px before the nearest label outside (CL = 2 screen px at the smallest canvas scale, at least 2 host px, plus 0.5) and at
  the nearest shape outside, given times the zoom the runtime will use (its formula, z = min(4, (SW - 48 - 2 pad) / w, (SH - 48 - 2
  pad) / h), so the clip pad comes out exact). A label of its own in a rounded corner (16 px) moves the edge 8 px out. Last, no two units
  start at one corner (`sameUnit`, 2 px): one moves an edge 3 px. `apart()`'s 6 px growth runs before `fitCrops()`, which checks every
  label again, so the growth cannot leave a neighbour's label sliced.
- *Re-flow* (`css.css`, rules under `.zflow` only): slide 18's `s18-bx` chips wrap inside their column; a safety badge (`.sbadge`) and an
  option of a several-column check wrap inside their card instead of running into its border.
- *The check.* `audits/zoom.js` checks neither the canvas crops nor the re-flow overlaps, so two scratch scans are the check (the script
  is `workshop/artifacts/03/crops/scan.js`): every zoom state of every frame, light at 1600 x 900, 1024 x 768 and 1920 x 1080 (x 1.5),
  dark at 1600 x 900. The crop scan logs every `fillText` of the latest paint (the log resets at each full-canvas `clearRect`), maps it
  through the clip and the stage and counts a label neither wholly inside nor wholly outside, 2 px clear, as sliced; the re-flow scan
  counts two text boxes, chips or badges of the clone overlapping by more than 2 px, and a box more than 2 screen px into or past its
  card's border. Brief 03's counts (0 sliced labels, 0 overlaps, 0 past a border) are in `workshop/artifacts/03/crops/` and `reflow/`.

**Known limitations** (review 01 and the plan's judgment calls 1 to 26; the teacher ran step 02 with no remarks on the deck; the 6.5,
6.4, 6.3, 6.2, 6.1, 5.5, 5.1 and 4.1/4.2 limitations also apply):
- Calls 1 and 2: the deck assumes Unit 5, 6.4 and 6.5 and has 26 slides, the 6.1 to 6.5 shape, not the blueprint's old 21 (its numbers
  changed in step 02).
- Cards replace the picture on card frames (review 01 ruling 9, 6.5's pattern): on `t-concept wide` slides a card, a rule card, a
  prediction with no picture, a talk step or a check covers the picture area, one at a time; the zoom treats each card as the
  unit.
- Text roles under the 44 px body size, all 34 px or more: side-column check stems 40 px with stacked options 36 px; the checkpoints'
  checks (slides 21 and 22) 40 px with options 36 px; the words slide's meanings 40 px and Spanish 36 px; slide 2's model card 40 px;
  caption rows 40 px where marked; the badges and the simulation caption 34 px; slide 12's work-alone card 40 px; slide 13's rule strips 34
  px and write frames 36 px; slide 14's table 36 px and frames 38 px; slide 19's steps and cards 36 px and you-do table 34 px; the exit
  ticket's rail, frames and bank 34 px; the word banks 34 px.
- `mols` is a fixed view (review 01 ruling 3), not the reading's slow turn.
- The peroxide moles: the reading prints 0.1000 mol H₂O₂ and 0.05000 mol O₂ (3.40 ÷ 34.01 = 0.09997 and 0.04999); the deck follows the
  reading on slides 12 and 19. The volumes (1.22 L, 1.14 L) are the same either way. A rounding slip in the reading, outside the deck
  (review 01).
- The bench extras run by hand (review 01 ruling 4): the registry's `extras_cfg` names deck ids (`#s03-sim canvas`), which do not exist on
  the bench, so the suite's bench `extras` run fails on configuration alone; the hand runs used `#12.0` / `#x12-sim canvas` / `x12-d1`
  (`split/end`) and `#45.0` / `#x45-sim canvas` / `x45-d1` (the pour), 7 of 7 each. The deck's own `extras` passes.
- xcheck reads footers only: a slide carries an objective by its footer reference, as in 6.5. Slides 5 (Vocabulary), 13 (Review), 14
  (the warm-up) and 19 (I do, we do, you do) are not in the objective cells, as the plan's blueprint alignment sets them.
- The walk audit waits 1100 ms after each press, so its shots (and the contact sheets) can catch a tube fill, the pour or the 3D regroup
  in motion; the settled keys are checked by layout (reduced motion), chem (at rest 3 s after the press), zoom and the bench.
- The dark theme (step 02): no lesson change was needed. The dark suite (step 02, matrix off) passed every audit except xcheck, which
  reads the light walk's JSON and has none in a dark-only run (brief 02 expected it); the dark contact and zoom sheets, 17 full dark frames
  and the picked options were read by eye; the final suite and the contrast table cover both themes.

**For the next work** (the Unit 6 case file, then Unit 7, gases).
- Slide 26's line: "Next: the Unit 6 case file uses every lesson in the unit."; the three mission cards Gas volumes, Molar volume and
  Percent yield (4 cases each, the reading's missions, listed in the notes).
- Slide 10's notes give the reading's table of three molar volumes, each with its conditions: 22.41 L/mol at 0 °C, 101.325 kPa (1 atm)
  and 22.71 L/mol at 0 °C, 100 kPa (both CODATA 2022, NIST), 24.5 L/mol at 25 °C, 1 atm (calculated from the gas constant, 24.47; the
  course's value), then "The values differ by up to 9%." and "Unit 7 explains where the numbers come from." Unit 7 builds on these and
  on 6.6's rule that a molar volume never appears without its conditions (never "STP", never 22.4 alone; `chem.js` checks every line,
  card and picture).
- All six Unit 6 decks now have 26 slides. The blueprint's "Teacher deck of 21 slides (26 in Lesson 6.1, … 26 in Lesson 6.6)" keeps its
  list form (plan call 19): "Teacher deck of 26 slides" would be a wording change, for the teacher to ask for.
- xcheck's `next` for the last lesson section is `"case"`, the blueprint's case-file section `id="case"`, which follows `l66` (xcheck slices
  a lesson's section from its id to the `next` id). A case-file deck, if one is made, needs its own form or reads to the following section.
- The hook pump, the Hofmann tubes, the volume boxes, the 3D electrolysis, the map with its liters paths and yield row, and the yield lab
  are 6.6's own; later decks may copy them (lessons never import each other).

**Blueprint form** (`unit6/blueprint.html`, registry `blueprint.form` `"unit6"`: read as `"unit5"`, except that the deck line reads
"Checkpoint", the Unit 6 blueprint's singular). Only numbers change, nine edits on eight lines (brief 02 item 2; `git diff --numstat` 8 8):
in section `l66`, the Slides cells of the objectives table (6.6.1 "6 to 9"; 6.6.2 "10 to 12"; 6.6.3 "15 to 18"; the objective wording
stays) and the first item of the card "Slides and missions": "Deck: 26 slides. Checkpoint 20 to 23, predictions revisited 24, CER exit
ticket 24, self-rating 25."; in section `matrix`, two cells' 6.6 parts: row "C.9(C) gas volume relationships" "Deck 6.5, slide 18; Deck
6.6, slides 6 to 12" and row "C.9(C) percent yield" "Deck 6.6, slides 15 to 18"; in section `package`, "Teacher deck of 21 slides (26 in
Lesson 6.1, … 26 in Lesson 6.5, 26 in Lesson 6.6)."; in section `assess`, "(slide 4 in deck 6.1, … slide 4 in deck 6.6)" and "(slide 24
in deck 6.1, … slide 24 in deck 6.6)". No xcheck change: the registry's `teks_rows` is `{"C.9(C)": ["6.6.1", "6.6.2", "6.6.3"]}`, and
6.5's several-rows rule reads the two C.9(C) rows that name Deck 6.6 together (their slide lists joined, "6 to 12, 15 to 18", equal the
union of 6.6.1 to 6.6.3; their objectives cells together, "§6.6.1, §6.6.2; §6.6.3", name the three objectives). The gas row also names
Deck 6.5 (slide 18), which 6.5's own C.9(C) line reads with its mass row. Slide 25's review lines name the same ranges (6.6.1 "6 to 9",
6.6.2 "10 to 12", 6.6.3 "15 to 18"). The blueprint prints no check count or period split: xcheck asserts those against the registry and
the deck (117 of 117). The dry run for `l66` is the README's 6.6 example.
