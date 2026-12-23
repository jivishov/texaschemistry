# Unit 6 deck 6.5: handoff

**Deck.** `unit6/slides-6-5.html`, Lesson 6.5 Four balloons: limiting reactants (TEKS C.9(C), C.9(D)): 26 slides, 168 frames, 11 checks
(slides 6 to 12 and 15 to 18, answer letters C, A, B, A, C, B, A, C, B, A, C) and 3 Predict-now questions on slide 4 (B, C, A; revisited
on slide 24); period 1 = slides 1 to 13 (44.5 min), period 2 = 14 to 26 (45.75 min), per-slide minutes in `parts/lessons/6-5/budget.json`
(period 1: 0.5, 2.5, 3.5, 2, 2.5, 4.25, 4.5, 4, 4.75, 4.25, 4.25, 4, 3.5; period 2: 2.5, 5, 4.5, 4.5, 4, 7, 1, 3.25, 3.25, 3.25, 5.5, 1.5, 0.5).
Built by `python3 build.py 6 5` from `parts/shared/` and `parts/lessons/6-5/` (markers `01-head-65`, `css-65`, `02-runtime`,
`02b-shared`, `sims-65`, `slides-65`); audited by `python3 suite.py 6 5 --theme both` (add `--matrix` once per workshop; step 02's run
with it: 23 of 23, the zoom matrix 12 of 12 viewport and scale combinations in each theme, 3,636 zoomed states each, 0 fails). The
rejected older deck is `unit6/old-slides/slides-6-5.html` (md5 eb61aa8670d2cdc00c5125a96c9afb43) and was never read;
`unit6/old-slides/README.md` ends with the active-deck line "The active decks live in `unit6/` (`unit6/slides-6-1.html`, `unit6/slides-6-2.html`,
`unit6/slides-6-3.html`, `unit6/slides-6-4.html`, `unit6/slides-6-5.html`). The 6.6 deck in `unit6/` is still the earlier version and
moves here when it is rebuilt." Deck 6.6 starts from this file and from `docs/handoff-6-1.md` to `docs/handoff-6-4.md` (engine,
templates, the equation painter, the bench, the motion and scene rules, the badges, the conversion map, the Unit 6 color code).

**Running it and the clicker map.** Exactly as `docs/handoff-4-1-4-2.md` ("Run a deck", "Clicker map"): the same runtime and keys.
In 6.5 the timers are on slides 3 (60 s, the launch's starter "Adding more magnesium does not help because ____."), 12 (90 s, "Work
alone." on the check frame, so students work on the question itself), 13 (90 s, the write step), 14 (90 s, the warm-up), 19 (4 min, the
you-do), 21 to 23 (30, 60 and 90 s each: think, talk, write) and 24 (3 min, the exit ticket).

**Animations** (`parts/lessons/6-5/sims.html`; the bench is `gen_scratch.py`, 58 scratch slides of one frame each, every stage in the
room the deck gives it, checked by `scratch-check.js` (521 assertions in light and dark, reduced motion and motion on; report 01; bench
suite walk, back, fonts, extras, zoom and layout 6 of 6); `chem.js` (235 checks; it opens the theme given as its first argument, but
`suite.py` runs it once with none, so a suite run checks it light and `DECK=<deck> OUT=<folder> node parts/lessons/6-5/chem.js dark`
runs it dark: 235 of 235 in each theme in step 02) checks every placed stage against the independent recomputation in `facts.js`,
which reads the reading's own data from `unit6/reading-6-5.html` (the element table, `FL`, `HCL`, `PER`, `VM`, `SIZE`, `PARTS`, `EQS`,
the glossary) with its own formula parser, its own molar-mass sum by the display rule and its own limiting-reactant, product, excess and
volume arithmetic, and runs the reading's own `U2.chem.mmText` (9 molar masses) and `U2.rxn.limitingMass` (13 cases) in the reading's
page: 0 disagreements). Five animations, 57 stages:

| Animation | Stages | Slides |
|---|---|---|
| sandwich (4) | start, one, five, all (the hook, no chemistry: ten bread slices and eight cheese slices in two piles, the recipe line "2 bread + 1 cheese → 1 sandwich", one sandwich, five, the empty bread pile, the chips "bread: used up first" and "cheese: left over") | 2 |
| flasks (6) | start, b2, b4, b6, left, vol (the reading's four flasks: balloons, ribbons, status chips, volumes) | 3, 6, 18 |
| batches (8) | f4/start, f4/b1, f4/b6, f4/tally, r3/start, r3/end, s7/ask, s7/end (the particle model of flask 4, slide 8's we do and slide 8's check flask) | 7, 8 |
| limitBars (17) | flask 2: fl2/given, /mol, /div, /check; fuel cell: fc/given, /mol, /div; trap: trap/ask, /div; flask 4: fl4/given, /mol, /div; equal moles: eq/ask, /div; burner: burn/ask, /div; sum | 9, 10, 11, 12, 13 |
| stoichMap (22) | product: h2/given, /s1, /s2, /s3, /wrong; fuel cell: wat/given, /s1, /s2, /s3; burner: co2/result; excess: ex/given, /react, /left, /grams; ch4/result; volume: vol/f4, /f1, /f2; I do and we do: mgo/given, /result, meth/given, /result | 15, 16, 17, 18, 19 |

Every molar mass, amount, batch count, limiting reactant, product, excess, volume, balloon radius and ribbon length is computed in
`sims-65` from the formulas, the course's atomic masses and the given amounts; only the givens are typed in. Four significant figures in
the middle, the result rounded as the reading prints it (0.1201, 0.0601 and 0.06007 where the reading prints each; 0.3125 and 0.1875 as
printed). The check frames stage the subject without its answer (`trap/ask` for slide 10, `eq/ask` for slide 11, `burn/ask` for slide
12); slides 6 to 9 and 15 to 18 stand alone, their subjects in the question or on the frame before (slide 8's `s7/ask` flask is shown at
rest on frame 3, before the check); `chem.js` asserts that no answer is on the canvas or in the DOM before its answer frame and no
outcome on a prediction frame. Every equation in the HTML text is wrapped by `gen_slides.py` `eqwrap` (6.2's); one equation per frame
(6.3's fix rounds): slide 19's map draws no equation, because the I do and we do cards write it.

**Motion, reduced motion.** No live stage in 6.5. Every stage that moves opens at rest on its own frame and plays on the next press
(brief 02c of 6.2); `chem.js` checks every animation that enters a frame at rest (its drawing equal at 150 ms, 1100 ms and 3 s after the
press). Tweens: `sandwich` and `flasks` 900 ms for their plays (`one`, `five`; `b2`, `b4`, `b6`) and 700 ms otherwise; `limitBars` and
`stoichMap` 700 ms (new parts fade in; parts already on screen stay). The particle plays of `batches` keep 6.1's and 6.2's regroup rules,
copied from `parts/lessons/6-2/`: four eased segments per batch (the HCl pair to the staging lane, the Mg to it, the regroup, the products
to their slots), each 1008 to 2768 ms long, rests of 0.3 s between segments (272 to 288 ms as sampled every 16 ms), peak 379.8 px/s (gate
400; the controller's limit 380), 7.9 px/s or less at the keys, curved paths where a straight one would cross a disc. `f4/start` →
`f4/b1` runs 6.75 s; `f4/b1` → `f4/b6` and `r3/start` → `r3/end` run 39.8 s each (five batches one after another, the batch chip stepping
"2 batches" to "6 batches"); `s7/ask` → `s7/end` runs 30.65 s (four batches). The frame minutes cover the plays: slide 7's `f4/b6` frame
0.75 min, slide 8's `r3/end` frame 0.7 min and `s7/end` frame 0.6 min. A press during a play lets the running segment reach its key and
rest, then plays on to the new stage (0 jumps, 0 snaps); Back shows the earlier key at once. Under reduced motion every stage is its end
state (one jump, no glide), and Back restores the state exactly. The glides are checked on the bench: `scratch-check.js` stops every
stage change with motion on at five moments of its length and runs the layout audit's overlap check there (0 overlaps), since the layout
audit's motion-on pass samples live stages only.

**The particle model** (`batches`, slides 7 and 8; the reading's "Build the batches"; plan call 8, review 01 deviation 11).
- **Sizes.** Flat discs as the reading draws them, the symbol on every disc (36 px bold, the fixed ink `#10201c`), a 3 px `--ink`
  outline: Mg 66 px, Cl 62 px, H 60 px across. The reading's `SIZE` ratios (Mg 1.15, Cl 1, H 0.62) with H at the 60 px floor make Cl 97 px
  and Mg 111 px; flask 4's five reactant rows (two of Mg, three of HCl) then need 561 px of height with 12 px gaps, and the model's room
  is 1436 × 427 px (a 36 px header inside). So Mg and Cl shrink toward H with the order kept (Mg > Cl > H): at 66 and 62 px the rows need
  366 px. Mg stays at 66 px because its symbol (51.5 px wide) needs a radius of 32.5 px or more to sit inside the disc; Cl's symbol is
  34.6 px wide, H's 24.4 px. The differences are small (2 to 6 px; accepted and reported to the teacher). Covalent radii are not used: at
  the 60 px floor Cordero radii make Mg 273 px. The cover notes and slide 7's notes say the sizes are schematic.
- **Bonds** (centre to centre): H–Cl 50 px, Cl–Mg 60 px in MgCl₂, H–H 52 px.
- **Rows.** Reactants left under "Reactants left", products right under "Products made", a 3 px `--line` divider between. Mg in two rows
  of 6; HCl in three rows of 4 (each H–Cl unit level); MgCl₂ in one row (each Cl–Mg–Cl upright) above the H₂ row (each H–H upright), six
  slots each. Each row has its count label ("Mg: 12", "HCl: 12", "MgCl₂: 0", "H₂: 0"; the formula `--ink`, the count `--e`). The batch chip
  ("1 batch" to "6 batches", `--e` on its tint) over the products from the first batch. Smallest gap between discs 12 px at every key; no
  disc covers another's symbol (closest 1.2 px, a Cl under its own H). Every product atom is one of the reactants' atoms (the atom map is
  checked at every key).
- **Counts.** f4: 12 Mg and 12 HCl (each particle 0.0100 mol); `f4/b1` 11, 10, 1, 1; `f4/b6` and `f4/tally` 6, 0, 6, 6 (the lower Mg row
  consumed right to left). r3: 5 Mg and 12 HCl → 0, 2, 5, 5. s7: 6 Mg and 8 HCl → 2, 0, 4, 4.
- **The atom tally** "Atoms in the flask" with the chips "Mg 12", "H 12", "Cl 12" (`--e` counts on their tint) under the products, on
  the `f4` stages only, the same at every batch; `f4/tally` rings it (4 px `--ink`).
- **The caption band** (HTML `.simcap`, `--muted`, 34 px; outside the 35-word prose budget as in 6.2 to 6.4): the course's model caption
  "A model: real reactions involve vastly more particles. The motion is schematic." on every `batches` frame; the rounding line "Each
  particle stands for 0.0100 mol. So 0.0601 mol is drawn as 0.0600 mol." on the `f4` stages only (slide 7; the `r3` and `s7` counts are
  exact); the reading's caption, split for the 14-word limit, "In a real flask, particles are not lined up. They do not react one batch
  at a time." on every `batches` frame. Then the eye-protection badge. Bands `p5` (220 px, slide 7) and `p4` (178 px, slide 8).

**The flasks** (`flasks`, slides 3, 6 and 18; the reading's "The four flasks", plan call 19).
- Four flasks in a row: the glass `--ink` 4 px, the acid the lesson tint `--acid` (a pale neutral, named in words; never a quantity
  color), labels "Flask 1" to "Flask 4" (`--ink`, 36 px), the magnesium masses under them ("0.486 g Mg", "0.972 g Mg", "1.94 g Mg", "2.92
  g Mg", `--warm`, 36 px), the header "4.38 g HCl in every flask" (`--warm`, 40 px). No amount in moles on a flask stage.
- **The ribbon**: `--metal` with a 2 px `--ink` edge on the bottom of the acid, its length Mg moles × 3100 px/mol, coiled in rows of up to
  0.0401 mol (124.3 px): 62.0, 124.0, 247.4, 372.4 px at the start; 0, 0, 61.2, 186.2 px at the end (0.0198 and 0.0601 mol left in flasks
  3 and 4).
- **The balloon scale**: the balloon (`--balloon` with a 3 px `--ink` outline, on a neck band) has radius Rb × cube root (V ÷ 1.47 L), Rb 51
  px in the deck's rooms (slides 3, 6 and 18; the room sets Rb, 56 px at most); a flat balloon is 30 px. At `b6`: 35.3, 44.5, 51.0, 51.0 px
  for 0.490, 0.980, 1.47, 1.47 L (V = moles of H₂ × 24.5 L/mol; volume ratios 1 : 2 : 3 : 3, radius ratios 0.693, 0.873, 1, 1). Bubbles
  (`--ink` outlines) only while a play runs.
- **Stages.** `start` balloons flat; `b2` every flask reacts its first 0.0200 mol (flask 1 stops); `b4` to 0.0400 mol (flask 2 stops); `b6`
  to 0.0601 mol (flasks 3 and 4 stop with equal balloons, ribbon left in both); `left` the status chips under each flask ("Mg used up" and
  "HCl left over" under flasks 1 and 2; "HCl used up" and "Mg left over" under 3 and 4; `--ink` on `--card2`, 2 px `--line`) and the
  leftover ribbon ringed (4 px `--ink`); `vol` the `b6` picture with "0.490 L", "0.980 L", "1.47 L", "1.47 L" (`--ink`, 40 px) under the
  flasks and "at 25 °C and 1 atm" (`--muted`) at the header's right.
- **The caption and the badge** (HTML, in the band `f3` or slide 3's band): "A simulation: balloon sizes are calculated for 25 °C and 1
  atm." (`--muted`; the blueprint's flasks are "drawn diagrams with calculated readings, labeled as simulations"; call 19) and the badge
  "Teacher demonstration: eye protection on, no flames near the hydrogen." on every flasks frame.

**The bars** (`limitBars`, slides 9 to 13; the reading's "Amount ÷ coefficient", plan call 11).
- The equation on one line at the top (formulas `--ink`, coefficients bold `--e`). Under it the table, a `--card` box with a 2 px `--line`
  outline: "Reactant", "Mass" (`--warm`), "Molar mass" (`--muted`), "Amount" (`--accent`), "÷ coefficient" (the divisor `--e`, the result
  `--accent`); a cell shows "?" until its step. On `fl4/mol` an `--ink` bracket and the chip "equal" join the two amounts (0.1201 mol each).
- Under the table one bar per reactant, 60 px high, a tint `mix(color, --card, .78)` with a 3 px edge in its color, the value at its end
  (36 px, in its color); 720 px at most in a wide room. After step 2 the shorter batch bar (`--accent`, an amount in moles divided by a
  number) gets a 4 px `--ink` outline and the status chip "runs out first", the other "left over" (`--ink` on `--card2`). The reading's
  red limiting bar is not used: `--bad` marks wrong values and cancelled units in Units 5 and 6.
- **Mass bars** (`--warm`, the deck's addition) on the fuel cell and the trap (`fc/*`, `trap/*`): O₂'s five times H₂'s, kept over the
  batch bars, so the longer mass bar sits over the shorter batch bar.
- `fl2/check` adds the line "0.0400 mol Mg needs 0.0800 mol HCl. There is 0.1201 mol, so HCl is left over." `sum` is flask 2's finished
  table with the reading's numbered heads "1. Moles", "2. Batches" and the bars' group "3. Compare".

**The map** (`stoichMap`, slides 15 to 19): 6.4's map and setup line, copied (`docs/handoff-6-4.md`, "The conversion map": stations,
arcs with `--muted` factors, the one-line setup with each part in its quantity's color, a mole ratio's numbers bold `--e`, the 3 px
`--bad` strike on each cancelled unit on the press it cancels, the ring on the unit left, the wrap rule, the wide and narrow layouts), with
the limiting reactant always on the left. 6.5 grows it in four ways:
- **From the limit.** `h2/*`: "Grams of HCl" → "Moles of HCl" → "Moles of H₂" → "Grams of H₂", starting at "4.38 g HCl, the limiting
  reactant": ÷ 36.46 g/mol = 0.1201 mol, × 1 mol H₂ / 2 mol HCl = 0.06007 mol, × 2.02 g/mol = 0.121 g. `wat/*` the fuel cell's water
  (10.0 g O₂ → 0.3125 mol → × 2/1 → 0.625 mol → 11.3 g H₂O); `co2/result` and `ch4/result` start from 0.500 mol O₂ (11.0 g CO₂; 4.01 g CH₄
  reacts).
- **The wrong start** (`h2/wrong`, slide 15): the same path from flask 4's 2.92 g Mg (× 1 mol H₂ / 1 mol Mg), its given outlined 3 px in
  `--bad` with the word "from the excess reactant" (`--bad`) and its result 0.243 g struck 3 px in `--bad`. 0.243 g is computed (2.92 ÷
  24.305 = 0.1201 mol Mg; × 2.02 g/mol), twice the true 0.121 g; checkpoint 3 reuses it.
- **The subtract rows** (`ex/*`, slide 17; `ch4/result`; slide 19's `meth/result`): stations "Moles of HCl (limiting)" → "Moles of Mg
  that react" with the label "Mg at start: 0.1201 mol"; × 1 mol Mg / 2 mol HCl = 0.0601 mol; then one row per press under the map:
  "0.1201 mol − 0.0601 mol = 0.0600 mol Mg left" (`--accent`), "0.0600 mol × 24.305 g/mol = 1.46 g Mg left" (the molar mass `--muted`, the
  grams `--warm`); the burner's "8.00 g − 4.01 g = 3.99 g CH₄ left" and the other burner's "10.0 − 4.01 = 5.99 g" in `--warm`.
- **The liters station** (`vol/*`, slide 18; plan call 12): "Moles of H₂" → "Liters of H₂", the liters station `--ink` text on `--card2`
  with a 4 px `--ink` outline (gas volume is `--ink` with its unit, no legend entry), the arrow "× 24.5 L/mol" (`--muted`) with "25 °C and
  1 atm" (`--muted`) under it: `vol/f4` 0.0601 mol → 1.47 L, `vol/f1` 0.0200 → 0.490 L, `vol/f2` 0.0400 → 0.980 L (slide 18's answer; its
  check stands alone, because the arrow would show the operation). "STP" and "22.4" never appear; `chem.js` asserts every 24.5 L/mol with
  "25 °C and 1 atm" in the same picture or line.
- **I do and we do** (slide 19, the picture left, an accumulating column right, as 6.4): `mgo` 0.0200 mol Mg (limiting) × 2 mol MgO / 2
  mol Mg × 40.30 g/mol = 0.806 g MgO; `meth` 16.0 g O₂ → 0.500 mol × 1 mol CH₄ / 2 mol O₂ = 0.250 mol CH₄ = 4.01 g reacts; 10.0 − 4.01 =
  5.99 g left.

**The sandwich hook** (`sandwich`, slide 2; plan call 4). Lesson tokens `--bread` and `--cheese` (`css-65`), each slice with a 3 px
`--ink` outline, named in words, never a quantity color: bread slices 128 × 80 px, cheese 120 × 74 px, a sandwich 120 px tall; the pile
labels "10 bread", "8 cheese" (counts `--e`), the recipe line "2 bread + 1 cheese → 1 sandwich" (counts `--e`). `one` and `five` play (900
ms); at `five` the empty bread pile keeps a dashed `--line` outline and the chips "5 sandwiches" and "3 cheese left"; `all` the chips
"bread: used up first" and "cheese: left over". The card "An analogy": "It is only partly like a reaction. Particles are not packaged into
kits. They react in the ratio of the coefficients." No chemistry and no badge on slide 2.

**Safety badges** (plan section 7, 6.2's rule): on every frame that shows the reaction as a scene, a drawing, a card or a check subject;
none on bare equations, check options, summaries, Predict now, the warm-up or the checkpoints; a check frame and its answer frame carry
none when the subject showed its badge earlier on the same slide. Four lines (the lesson sheet's safety lines; an HTML `.sbadge` in the
bands and on cards, a canvas badge on the bars and the map, as 6.4 drew them; 76 frames carry one):
- Mg and HCl (the flasks, the particle model and the flask problems: slides 3, 6, 7, 8, 9, 11, 15, 17, 18 and slide 19's you do, whose
  rows 1 and 3 are flasks): "Teacher demonstration: eye protection on, no flames near the hydrogen." (the reading's safety box, cut).
- The burner (slides 12, 16, 17 and 19's we do): "Fuels burn only in a lab burner or a teacher demonstration." (6.2's).
- Burning magnesium (slide 19's I do): "Teacher demonstration only: do not stare at the light." (6.2's).
- The fuel cell (slides 10 and 16; `fc/*`, `trap/*`, `wat/*`): "Simulation only." (the standing word for a reaction the reading gives
  no lab line; call 10).
The reading's full safety box is in the notes of each reaction's first frame and in the cover notes. `chem.js` checks that every frame
shows exactly the badges of what it shows, once (B7).

**Unit 6 color code as 6.5 uses it** (plan section 3; `docs/handoff-6-1.md` has the full code, `docs/handoff-6-4.md` the conversion
colors). The legend on slide 5 prints 6.4's four entries, word for word: "grams (mass)", "moles (amount)", "particles (number)", "atom (CPK
color = element)"; gas volume is `--ink` text with its unit and has no legend entry (call 12).

| Token | Light | Dark | 6.5 uses |
|---|---|---|---|
| `--warm` (grams) | `#835811` | `#e6bd6c` | given and found masses, the flasks' masses and header, gram stations and setup parts, the mass bars and their values, the table's Mass column, the ring on a gram unit |
| `--accent` (moles) | `#0b5951` | `#73c7b4` | amounts in mol, mole stations and setup parts, the batch bars and their values, the table's Amount column, the subtract rows in mol, the Predict-now picked option |
| `--e` (particles, coefficients) | `#7a2fc0` | `#cc99ff` (6.1's dark rule, copied into `css-65`) | coefficients (bold), a mole ratio's two numbers, particle counts ("Mg: 12"), the batch chip, the tally counts, the "÷ 2" divisors, the recipe counts |
| `--muted` | `#4b5c57` | `#a9bab3` | the factor on each arrow and the arrows, "25 °C and 1 atm", the molar-mass column, label lines, captions, the status badges |
| `--bad` | `#a8402f` | `#f39886` | the 3 px strike on a cancelled unit, the wrong start's outline, its word and its struck result, a wrong option |
| `--ok` | `#1f6e4f` | `#7fd1a6` | a right option, the answer line |
| `--ink` | `#1b302e` | `#e8f0ec` | formulas, labels, the flasks' glass, the disc and token outlines, the liters station and its values, the status chips' text, the limiting bar's outline, the rings around the leftover ribbon and the tally, the "equal" bracket |
| `--acid` (lesson) | `#e3e7ea` | `#3c4549` | the acid in the flasks |
| `--balloon` (lesson) | `#f7b9c9` | `#8e3f58` | the balloons |
| `--bread`, `--cheese` (lesson) | `#f2d49c`, `#ffe37a` | `#7d5f2c`, `#7c6a16` | the hook's slices |
| `--metal` (shared) | `#68707a` | `#aab2ad` | the magnesium ribbon |

The panel is `mix(--card, --slide, .5)`: `#fefefe` light, `#16201e` dark. Atoms use the CPK colors in both themes (H `#f4f4f4`, Mg 5.4's
`#86b81e`, Cl `#35c635` as 6.3 drew it), the symbol on every disc in the fixed ink `#10201c`. The picked option (`css-65`, copied from
`css-61`): in Predict now the picked option is filled solid `--accent` with `--slide` text, its letter badge inverted, the other options at
0.4, no ✓ or ✗; graded checks keep the shared green and red style. The `--acid` tint is a pale neutral (light `#e3e7ea`, dark `#3c4549`),
not a hue of `--accent`, `--warm` or `--e`, so it never reads as a quantity; the ribbon and the glass outline carry the flask on it.

Contrast, measured on the final deck in both themes (`workshop/artifacts/02/contrast.txt`, step 02; WCAG ratio; text 4.5:1, disc
symbols 3:1 as large bold text, shapes 3:1 or an outline that does). Light / dark:
- Canvas text on the panel: labels, formulas, flask and volume labels `--ink` 13.80 / 14.38; factors, captions, the bar labels ("Mass",
  "Batches"), the model's headers and "25 °C and 1 atm" `--muted` 7.02 / 8.23; coefficients and counts `--e` 6.95 / 7.60; masses
  `--warm` 6.18 / 9.42; amounts `--accent` 8.13 / 8.38; the mistake's word `--bad` 6.05 / 7.66.
- On fills: a gram station's text on its tint 5.12 / 6.50, a mole station's 6.55 / 5.85, the liters station's `--ink` on `--card2` 12.65 /
  14.25; the status chips ("used up", "left over", "runs out first", "equal") 12.65 / 14.25; the tally and batch chips `--e` on their tint
  5.60 / 5.48; the canvas status badge 6.13 / 6.30; the bars table on `--card`: heads and molar masses 7.08 / 7.70, formulas 13.92 / 13.46,
  masses 6.23 / 8.82, amounts 8.20 / 7.85, coefficients 7.01 / 7.11.
- Marks: the 3 px `--bad` strike, the wrong start's outline and the struck result 6.05 / 7.66 on the panel; the ring 6.18 (`--warm`), 8.13
  (`--accent`) and 13.80 (`--ink`) light, 9.42, 8.38 and 14.38 dark; station outlines the same; arrows `--muted` 7.02 / 8.23; bar edges
  6.18 / 9.42 (mass) and 8.13 / 8.38 (batch), the limiting bar's `--ink` 13.80 / 14.38 (the bar tints, 1.37 to 1.43 / 1.71 to 1.76, are
  backgrounds their edges carry); disc outlines, the glass and the balloon's outline `--ink` 13.80 / 14.38 on the panel, the balloon's
  outline 8.44 / 6.03 on its tint; the ribbon `--metal` 4.03 / 4.52 on the acid and 4.97 / 7.69 on the panel, its `--ink` edge 11.19 / 8.46
  on the acid; the bread and cheese outlines 9.72 and 10.95 / 5.11 and 4.61 on their tints. The tints themselves (balloon 1.63 / 2.38,
  acid 1.23 / 1.70, bread 1.42 / 2.81, cheese 1.26 / 3.12 on the panel) are backgrounds their outlines carry. The `--line` divider of the
  particle model, the table rules and the empty bread pile's dashed outline are separators at 1.54 / 1.78 (the headers and labels name
  what they separate; every card border of the kit uses the same token).
- Discs: every symbol 7.14 or more on its fill (Mg 7.14, Cl 7.45, H 15.33; the same in both themes: fixed colors). On the light panel Mg
  (2.34) and Cl (2.24) read by their 3 px `--ink` outline (13.80), H (1.09) the same; on the dark panel all three read by their fill
  (Mg 7.06, Cl 7.37, H 15.16) and outline (14.38).
- DOM (every visible text element on every frame, 1,899 per theme, 1,852 at full opacity): 0 under 4.5; lowest 5.61 light (slide 19's
  you-do answer, `--ok` on `--card2`) and 6.96 dark (slide 19's word bank, `--muted` on its chip); the `.sbadge` and `.simcap` lines 6.94 /
  7.70; the footer 6.94 / 8.75. The 47 dimmed elements (the unpicked options at 0.4 on an answer frame and in Predict now, the shared
  style) are a dimming, not text the class reads at that moment (2.27 / 2.47 blended).
- Picked options (slide 6's check): a wrong pick's text on its fill 11.55 / 13.12 with its feedback line 6.11 / 7.17 (36 px), the right
  pick's 11.60 / 12.19 with 6.17 / 8.60; the Predict-now picked option 8.04 / 8.91 (the unpicked ones dimmed to 0.4 by the shared style, a
  dimming, not text the class reads at that moment).

**Moles and Unit 5.** As 6.4 (the teacher's "Unit 5 comes first"): the deck uses moles, molar masses, the grams-to-grams path of 6.4 and
dimensional analysis as the reading does, and prints every molar mass as a given factor on every problem (Mg as the table prints it,
compounds and diatomic elements to two decimals). 6.6 may assume moles, the grams-to-grams path, limiting reactants and the liters
station from 6.4 and 6.5.

**Answer letters.** Varied on the teacher's word (call 14): the checks are answered A 4 times (slides 7, 9, 12, 17), B 3 times (8, 11,
16) and C 4 times (6, 10, 15, 18), never twice in a row: C, A, B, A, C, B, A, C, B, A, C in slide order; Predict now B, C, A (Q1 ag2, Q2
ag5, Q3 ag4; call 9). `click` grades all 11 checks and the 3 Predict-now questions (55 assertions).

**Readability.** The 35-word gate (at most 35 words of prose visible per frame; no sentence over 14 words; FK 8 or less on every `.reg`
block): slides 8 (frame 5), 15 (frame 2), 21 (frame 5) and 23 (frame 5) stand at 35. Setup lines, tables and equations are formulas, not
prose. The prose cuts of report 01 (review 01 deviation 7, accepted; meaning and every bank word kept): the particle model's real-flask
caption split in two ("In a real flask, particles are not lined up. They do not react one batch at a time."); slide 6's card "remains"
→ "is left"; slide 20's prompt "Each checkpoint uses five steps."; checkpoint 1's frames and sample ("The ____ ran out first."; "So ____ is
the limiting reactant. The extra ____ is left over."); checkpoint 3's prompt in one sentence ("A student starts from flask 4's 2.92 g of
Mg and gets 0.243 g of H₂. Explain the error."); slide 26's "experiment" → "lab". Slides 10 and 11's stems step back on their answer
frames (deviation 6), and slide 12's method box shrinks to the chip "1. Moles · 2. Batches · 3. Compare" on the check frame.

**Zoom crops and re-flow.** Brief 04, items 1 and 2, by 6.6's method (`docs/handoff-6-6.md`, "Zoom crops and re-flow", has it in
full). Every animation's `units` is `fitCrops(apart(enclose(regrow(plan units, B, I), B)), B, host)` with `B = drawn(draw, p, I)`:
- *The recording.* `drawn()` records every label at the context's `fillText` (its ink box: a formula's runs, a disc's symbol, a badge's
  lines) and every other fill and stroke as a path box; `enclose()` grows a unit to hold each box whose centre lies inside it as planned.
- *Attached labels.* The sandwiches hold "Sandwiches" (slide 2). Slide 10 draws a reactant's formula once, between its mass bar and its
  batch bar: the mass bar's unit reaches past it, and once the batch bars show, the two bars are one unit, "the bars of H2"
  (`zoomchecks.js` follows). "Batches" in a column left of the batch bars (slides 9 and 11) names both, so each bar's unit starts
  right of it. Slide 18: the map's "× 24.5 L/mol" holds "25 °C and 1 atm"; the flasks' "at 25 °C and 1 atm" (frame 7) is a unit, "the
  conditions". `regrow()` (6.5's own): a part `unit()` grew to 250 x 130 px grows, on the canvas, where nothing else is drawn (about its
  centre, else slid, else into the room between its neighbours if that still fills 60% at 4x), so a bridge's factor grows between the
  other factors, not into the badge.
- *The crop.* `fitCrops()` and `pad` as 6.6; no crop slices a label or takes in a neighbour's. Rule C leftovers (a bridge's factor over
  its arc, a station under its arc's head, slide 17's ring under "Mg at start", slide 7's batch chip between two discs) are listed in
  `workshop/artifacts/04/crops/after-shapes.txt`.
- *Re-flow* (`css.css`, `.zflow` only): a safety badge and a several-column check's option wrap inside their card; a check card is never
  narrower than its options' row (`min-width: min-content`; a value with its unit is one word), so the zoom size keeps the row inside.
- *The check.* `audits/zoom.js` checks neither, so two scratch scans are the check (`workshop/artifacts/04/crops/scan.js`): every zoom
  state of every frame, light at 1600 x 900, 1024 x 768 and 1920 x 1080 (x 1.5), dark at 1600 x 900; brief 04's counts (0 sliced
  labels, 0 overlaps, 0 past a border) are in `workshop/artifacts/04/crops/` and `reflow/`.

**Known limitations** (review 01 and the judgment calls 1 to 25, all accepted; the 6.4, 6.3, 6.2, 6.1, 5.5, 5.1 and 4.1/4.2 limitations
also apply):
- Calls 1 and 2: the deck assumes Unit 5 and 6.4 and has 26 slides, the 6.1 to 6.4 shape, not the blueprint's old 21 (its numbers
  changed in step 02).
- Slides 7 and 8 (deviations 1 and 2): the particle model needs the slide's full width at the 60 px floor, so their checks stand alone
  with the picture hidden; slide 8 has three frames more than the plan (the check's flask at rest before the check, again after the
  answer, then its batches on their own press).
- Cards after a wide picture (deviation 3: slide 6 "In the flasks", 11's recall, 15's excess-reactant card, 16's water card, 17's "In
  flask 4", 18's "Unit 7") are full-width with the picture hidden; the zoom treats each card as the unit.
- Text roles under the 44 px body size, all 34 px or more (deviation 5): side-column check stems 40 px with stacked options 36 px; word-card
  terms and Spanish 36 px; slide 2's analogy card 40 px; slide 6's predict caption 40 px; slide 12's stem 36 px; slide 13's column cards 40
  px; slide 19's cards and you-do table 36 px; the checkpoint frames 40 px.
- The bank's rounded distractors are kept (review 01 open question 3): slide 15's option A "0.0600 mol" (0.06007 is 0.0601 at three
  figures) and slide 18's option A "612 L" (24.5 ÷ 0.0400 = 612.5); the notes give the computed values.
- The particle sizes (above): Mg 66, Cl 62, H 60 px, the order kept, the differences small.
- xcheck reads footers only: a slide carries an objective by its footer reference (`covers()`), not by the bank tag of its check. Slide 8's
  counting is the reading's §6.5.1 and its check `u65-s7` a §6.5.2 item, and the plan puts it under 6.5.2 (8 to 12); so its footer names
  both, "Reading §6.5.1, §6.5.2" (R1 of review 01, step 02), in the comma form of 5.3 and 5.5 (fix round 02a), which keeps it on one line.
- Frame minutes under 0.25 per reveal where the plan's slide totals leave less (deviation 12): slide 8's reveals around its plays 0.15,
  slide 14's answers 0.15 to 0.2, slide 20's phase reveals 0.1, the checkpoints' self-check and sample frames 0.025; each slide total
  equals the plan's.
- The walk audit waits 1100 ms after each press, so its shots (and the contact sheets) can catch a particle play or a balloon play in
  motion; the settled keys are checked by layout (reduced motion), chem (at rest 3 s after the press), zoom and the bench.
- The dark theme (step 02): the first dark run passed every audit (xcheck needs the light walk, so it runs in a `--theme both` run), and
  nothing changed for it; the colors above were checked by eye on the dark sheets and frames. The light panel's discs (Mg 2.34, Cl 2.24,
  H 1.09) read by their 3 px `--ink` outline (13.80), as step 01 allowed; on the dark panel the fills read by themselves.

**For 6.6.**
- Slide 26's line: "Next: Lesson 6.6 compares the calculated product with what a real lab collects." (the reading's Next, "experiment"
  cut to "lab"; the blueprint's 6.6 names "the yield lab"). Slide 15's notes carry the reading's pointer "The next lesson calls this amount
  the theoretical yield." (said, not shown; call 16); "theoretical yield" and percent yield stay out of 6.5's slides.
- Slide 18's liters station and its card "Unit 7 explains where this molar volume comes from." (the reading's words), which 6.6's gas
  volumes build on: "Moles of H₂" → "Liters of H₂", `--ink` on `--card2` with a 4 px `--ink` outline, "× 24.5 L/mol" with "25 °C and 1 atm"
  under it, never "STP" or 22.4 (NIST CODATA's R gives 24.47 L/mol; the pages use 24.5, the blueprint's data note). 6.6 inherits the
  volume station and its colors (plan section 3).
- The matrix row "C.9(C) gas volume relationships" now reads "Deck 6.5, slide 18; Deck 6.6, slides 5 to 10, 14"; its 6.6 part changes
  with the 6.6 deck. The 6.6 deck in `unit6/` is the earlier version: it moves to `unit6/old-slides/` (and the README's active-deck line
  gains it) when it is rebuilt, and is never read. The blueprint's `l66` card still prints 6.5's old deck line ("Deck: 21 slides.
  Checkpoint 15 to 18, predictions revisited 19, CER exit ticket 20, self-rating 21.", file line 336) until then.
- xcheck's several-rows rule (step 02 item 3): when several matrix rows carry one TEKS code and name the deck, their slide lists, first
  cells and objectives cells are read together. 6.6's C.9(C) rows (gas volumes, percent yield) will use it if both name "Deck 6.6".
- The particle model, the flasks and the bars are 6.5's own; 6.6 may copy them (lessons never import each other).

**Blueprint form** (`unit6/blueprint.html`, registry `blueprint.form` `"unit6"`: read as `"unit5"`, except that the deck line reads
"Checkpoint", the Unit 6 blueprint's singular). Only numbers change, ten edits on nine lines (brief 02 item 2; `git diff --numstat` 9 9):
in section `l65`, the Slides cells of the objectives table (6.5.1 "6 to 7"; 6.5.2 "8 to 12"; 6.5.3 "15 to 18"; the objective wording
stays) and the first item of the card "Slides and missions": "Deck: 26 slides. Checkpoint 20 to 23, predictions revisited 24, CER exit
ticket 24, self-rating 25." (the 6.6 card keeps its old line); in section `matrix`, three cells' 6.5 parts: row "C.9(C) mass
relationships" "Deck 6.4, slides 6 to 12, 15 to 18; Deck 6.5, slides 15 to 17", row "C.9(C) gas volume relationships" "Deck 6.5, slide
18; Deck 6.6, slides 5 to 10, 14", row "C.9(D)" "Deck 6.5, slides 6 to 12"; in section `package`, "Teacher deck of 21 slides (26 in Lesson
6.1, 26 in Lesson 6.2, 26 in Lesson 6.3, 26 in Lesson 6.4, 26 in Lesson 6.5)."; in section `assess`, "(slide 4 in deck 6.1, … slide 4 in
deck 6.5)" and "(slide 24 in deck 6.1, … slide 24 in deck 6.5)". The registry's `teks_rows` is `{"C.9(D)": ["6.5.1", "6.5.2"], "C.9(C)":
["6.5.3"]}`: C.9(D) is the union of 6.5.1 and 6.5.2 (6 to 12); C.9(C) has two rows that name Deck 6.5, the mass row (15 to 17) and the gas
volume row (18), and xcheck reads them together (step 02 item 3: their slide lists joined, "15 to 17, 18", equal the union of 6.5.3, 15
to 18; their objectives cells together name 6.5.3). Slides 5 (Vocabulary), 13 (Review), 14 (the warm-up) and 19 (I do, we do, you do) are
not in the objective cells, as the plan's blueprint alignment sets them; slide 25's review lines name the same ranges (6.5.1 "slides 6
and 7", 6.5.2 "8 to 12", 6.5.3 "15 to 18"). The blueprint prints no check count or period split: xcheck asserts those against the
registry and the deck (131 of 131). The dry run for `l65` is the README's 6.5 example.
