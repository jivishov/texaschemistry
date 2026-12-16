# Unit 6 deck 6.4: handoff

**Deck.** `unit6/slides-6-4.html`, Lesson 6.4 Mole ratios and mass relationships (TEKS C.9(C)): 26 slides, 175 frames, 11 checks
(slides 6 to 12 and 15 to 18, answer letters B, C, A, C, B, A, C, A, B, C, A) and 3 Predict-now questions on slide 4 (A, C, B; revisited
on slide 24); period 1 = slides 1 to 13 (45.75 min), period 2 = 14 to 26 (44.25 min), per-slide minutes in `parts/lessons/6-4/budget.json`
(period 1: 0.5, 2.5, 3.5, 2, 2.5, 4.5, 4.25, 4, 4.5, 5, 4.5, 4.5, 3.5; period 2: 2, 4.5, 5, 4.5, 4, 6, 1, 3.25, 3.25, 3.25, 5.5, 1.5, 0.5).
Built by `python3 build.py 6 4` from `parts/shared/` and `parts/lessons/6-4/` (markers `01-head-64`, `css-64`, `02-runtime`,
`02b-shared`, `sims-64`, `slides-64`); audited by `python3 suite.py 6 4 --theme both` (add `--matrix` once per workshop). The rejected
older deck is `unit6/old-slides/slides-6-4.html` (md5 ee60ae002384949241335d42ad06362d) and was never read; `unit6/old-slides/README.md`
ends with the active-deck line "The active decks live in `unit6/` (`unit6/slides-6-1.html`, `unit6/slides-6-2.html`,
`unit6/slides-6-3.html`, `unit6/slides-6-4.html`). The 6.5 and 6.6 decks in `unit6/` are still the earlier versions and move here when
they are rebuilt." Decks 6.5 and 6.6 start from this file and from `docs/handoff-6-1.md`, `docs/handoff-6-2.md` and `docs/handoff-6-3.md`
(engine, templates, the equation painter, the bench, the motion rules, the scene rules, the badges, the Unit 6 color code).

**Running it and the clicker map.** Exactly as `docs/handoff-4-1-4-2.md` ("Run a deck", "Clicker map"): the same runtime and keys.
In 6.4 the timers are on slides 3 (60 s, the launch's starter), 9 (60 s, "Work alone." on the check frame, so students work on the
question itself), 13 (90 s, the write step), 14 (90 s, the warm-up), 19 (4 min, the you-do), 21 to 23 (30, 60 and 90 s each: think,
talk, write) and 24 (3 min, the exit ticket).

**Animations** (`parts/lessons/6-4/sims.html`; the bench is `gen_scratch.py`, 65 scratch slides, 80 frames with the rooms the deck gives
each stage, checked by `scratch-check.js` (645 assertions, report 01; bench suite walk, back, fonts, render3d, layout and zoom 6 of 6);
`chem.js` (286 checks; it opens the theme given as its first argument, but `suite.py` runs it once with none, so a suite run checks it
light and `DECK=<deck> OUT=<folder> node parts/lessons/6-4/chem.js dark` runs it dark; 286 in both themes in step 02) checks every placed stage against the independent
recomputation in `facts.js`, which reads the reading's own data from `unit6/reading-6-4.html` (the element table, `MOLS`, `RX.methane`,
`PATHS`, the gallon and EPA's figure, the glossary) with its own formula parser, its own molar-mass sum by the display rule and its own
path arithmetic). Five animations, 64 stages:

| Animation | Stages | Slides |
|---|---|---|
| snacks (8) | kit/start, kit/make, ten, scale/start, scale/tip, add/start, add/tip, all (the hook, no chemistry and no mass in numbers: one apple and two grapes beside an empty cup, the recipe line "1 apple + 2 grapes → 1 snack cup", ten cups, a pan balance that tips 12°, the three end pictures with "count the pieces", "pieces differ in mass", "the grapes add mass") | 2 |
| gallon (8) | fuel, epa, x3, o2, prod, s17/ask, vsepa, s18/ask (the reading's "A gallon on a mass scale": a kg axis 0 to 12, ticks every 2 kg, a Reactants and a Products row of `--warm` bars, EPA's dashed outline bar) | 3, 17, 18 |
| rxnScenes (5) | methane/start, /break, /move, /form, methane/count (6.2's `methane` scene as accepted, plus the molecule row) | 8 |
| molView (3) | four, oct, mm (the four molecules of the octane equation; octane alone, turning; the molar-mass chips) | 11 |
| stoichMap (40) | read: eq, molec, moles, ratio; mole to mole: m1/given, /ratio, /result; m2/given, /wrong, /result; m3/given, /result; nh3/eq, nh3/ratio; grams to grams: g1/given, /s1, /s2, /s3, /check; cmp; wrong paths: wp/right, /upside, /noratio, /coef, /twice, /asmoles; map; practice: p1/given, /s1, /s2, /s3; eth/result; the gallon: gal/vol, gal/co2, gal/o2, gal/h2o; I do and we do: w1/given, /result, w2/given, /result | 6, 7, 9, 10, 11, 12, 13, 15, 16, 17, 19 |

Every molar mass, mole ratio, amount, cancelled unit, total and wrong-path value is computed in `sims-64` from the formulas, the
course's atomic masses and the given amounts (the reading's `U2.chem` and `U2.rxn` rules, adapted); only the givens are typed in.
`facts.js` recomputes each one with its own engine, and `chem.js` runs the reading's own `U2.chem.mmText` (9 molar masses) and
`U2.rxn.massToMass` (every grams-to-grams path) in the reading's page: 0 disagreements. Four significant figures in the middle, the
result rounded as the reading prints it (3.08 g, 1.42 g, 17.0 g, 39.9 g, 87.9 g, 8202 g). The check frames stage the subject without
its answer (`eq` for slides 6, 9 and 16; `nh3/eq` for slide 7; `g1/given` for slide 10; `s17/ask` and `s18/ask` for slides 17 and 18;
slide 8's, 12's and 15's checks stand alone, their subjects written in the question; slide 11's subject is an HTML chip row "Molar
mass" then "CH₄ 16.04 g/mol", "O₂ 32.00 g/mol"); `chem.js` asserts that no answer is on the canvas or in the DOM before its answer frame.
Every equation in the HTML text is wrapped by `gen_slides.py` `eqwrap` (6.2's) into `.nw.eql` and `.nw.eqr`, so it stands on one line or
breaks once, right after its arrow; the canvas painter splits only after the arrow. One equation per frame (6.3's fix rounds): slide 4
draws the octane equation once above Q1 and Q2; a stage whose caption writes its equation does not draw it again.

**Live stage, reduced motion and the motion rules.** One live stage: `molView` `oct`, octane alone turning about its long axis, one turn
in 24 s (`TURN_S`), from its own view (yaw −18°, pitch 24°, the chain spun 60° about its long axis: the view with the fewest covered
symbols); reduced motion shows that view still (`scratch-check.js`: the canvas changes in 0.6 s with motion on and not under reduced
motion). Every other stage that moves opens at rest on its own frame and plays on the next press (brief 02c of 6.2): `kit/start` before
`kit/make`, `scale/start` before `scale/tip`, `add/start` before `add/tip`, each scene key before the next; `chem.js` checks every
animation that enters a frame at rest (its drawing equal at 150 ms, 1100 ms and 3 s after the press, 20 entries). Tweens: `snacks` 900
ms for the three plays (the cup filling, the two tips) and 700 ms otherwise, `gallon`, `molView` and `stoichMap` 700 ms (new parts fade
in; parts already on screen stay), each eased to a still picture. The methane regroups keep 6.1's and 6.2's rules (each key segment 1.0 s
or more, peak 400 px/s or less, curved paths where a straight one would cross a sphere, atoms at rest at every key, a press during a
regroup finishes the motion, rests 0.3 s, then goes on). Measured on the bench at 60 Hz (report 01): break 1000 ms (peak 91.8 px/s),
move 1550 ms (377.4 px/s, curved), form 1000 ms (67 px/s); presses during a regroup rest 272 to 288 ms, 0 jumps, 0 snaps; the waters are
mirror-symmetric (0 px, 0°). `methane/count` is no regroup: its molecule row fades in over 700 ms over the form picture. Under reduced
motion every stage is its end state, the scene shows each key without a glide, octane holds its view, and Back restores the state exactly.
The glides themselves are checked on the bench: `scratch-check.js` stops every stage change with motion on at 20%, 40%, 60%, 75% and 90% of
its length and runs the layout audit's own overlap check there (with the 12 px margin, labels 36 px and no text cut), since the layout
audit's motion-on pass samples live stages only (Known limitations).

**The methane scene** (slide 8; plan call 9). `sims-64` copies 6.2's `methane` exactly as accepted: the reading's `RX.methane` entry
(places, atom map, `say` lines), `MOLS` (CH₄, O₂, CO₂, H₂O from NIST CCCBDB), the turns (CH₄ 132°, 196°, 76°; each water −14.2°, 0, 0), the
bends, the motion clock, 6.2's `facts.js` `FLOOR_EXC` (the two back H of CH₄ at `start`, floor 0.76: 0.766 and 0.769 of their discs, no H
over the C face), the 85% visible-disc measure, `thirdPass` and `unitPass`. The reading's view {yaw −10°, pitch 14°}, four keys (start,
break, move, form), no perspective, no sticks, Cordero 2008 covalent radii (H 31, C by bond order, O 66 pm).
- **Scale and room.** The deck's scale, 0.968 px per pm (a hydrogen sphere 60 px across; C 147.1 and 141.3 px, O 127.8 px), in 6.3's
  `sceneRoom`: the picture area left of the 691 px side column's place and above the caption band (717 × 511 px; the band `b3`, 144 px),
  less the 12 px panel margin, so the scene never moves when the column comes in. Extents (px): start 681 × 265, break 681 × 333, move
  435 × 428, form 375 × 414; smallest gaps 99.7 (start), 16.3 (break, move; built in), 66.3 (form); smallest disc 0.895 at form.
- **`methane/count`** (new in 6.4, from the reading's "Then count the molecules."): the `form` picture with, under the tally
  "Atoms (left | right)", the row "Molecules (left | right)" and the `--e` count chip "3 | 3". At `form` and `count`, while the side column
  is hidden, the column's place holds the equation "CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(g)" (states as the reading writes them, 44 px), the
  tally and the molecule row, top-aligned. On frames 6 to 8 the side column's cards come in and the scene stays at `count` with every atom,
  its equation, tally and row giving way to the cards (6.2's `sceneRoom`; review 01 F1). The card on frame 6 carries both counts: label
  "Methane and octane", then "Methane: 3 molecules in, 3 out." and "Octane: 2 + 25 = 27 mol in, 16 + 18 = 34 mol out." (the second line
  breaks only after "in,"; judgment call 22).
- **Captions** (the HTML band, 34 to 44 px): the reading's `say` lines as 6.2 cut them ("Every bond in the reactants breaks.", "C and H
  atoms move to O atoms.", "Complete combustion: one CO₂ and two H₂O molecules."), slide 8's own lines ("Methane, CH₄, and two O₂
  molecules.", "Count the molecules: 3 before, 3 after."), and the model caption "A model: real reactions involve vastly more particles.
  The motion is schematic." The safety badge "Fuels burn only in a lab burner or a teacher demonstration." (the 6.2 reading's fuel line)
  is an HTML `.sbadge` in the band on every scene frame (9 frame-badges), and the reading's full line is in the first frame's notes.

**The conversion map** (`stoichMap`; the reading's "Build the calculation", the look of 5.3's `convMap`, revision 2a of plan section 3).
- **Stations.** "Grams of A", "Moles of A", "Moles of B", "Grams of B" (A and B by formula), each a rounded box with a 4 px outline in its
  quantity's color and a tint `mix(color, --card, .86)`: the gram stations `--warm`, the mole stations `--accent`; the name (36 px) and the
  value (40 px, 36 px narrow) in that color; "?" until its step. A mole-to-mole path shows only the two mole stations (240 px apart wide).
- **Arrows and factors.** An arc between each pair of stations, 4 px `--muted` with its head; the factor on it in `--muted` text, no chip
  ("÷ 114.23 g/mol", "× 16/2", "× 44.01 g/mol"): only the factor on an arrow is `--muted` (5.3's bridges; also the "× 6.022 × 10²³" bridge
  of the read stages and the molar-mass chips of `molView`).
- **The setup line** under the map, the reading's one-line form ("1.00 g C₈H₁₈ × 1 mol C₈H₁₈ / 114.23 g C₈H₁₈ × 16 mol CO₂ / 2 mol C₈H₁₈ ×
  44.01 g CO₂ / 1 mol CO₂ = 3.08 g CO₂"): fractions stacked on an `--ink` bar, each part in its quantity's color (grams `--warm`, moles
  `--accent`), a mole ratio's two numbers bold `--e` (they are coefficients), "×" and "=" `--ink`; each factor appears with its step.
  Each cancelled unit is struck with a 3 px `--bad` line on the press it cancels (a line, never color alone; both units of the pair); the
  one unit left at the end is ringed (4 px, its quantity's color). **Wrap rule:** 40 px on one line if it fits the room, else 36 px on
  one line, else it wraps after a "×" (rows 12 px apart), never inside a fraction. Rows that show nothing yet take no room, and a group of
  stages is laid out at its tallest stage's height, so nothing on screen moves when a factor comes in.
- **Layouts.** Wide room (the band rooms, 1436 × 531 px over the `d1` caption band of two 44 px lines; 1436 × 593 on slide 11): four
  stations in a row (gaps 64 px or more), the arcs above. Narrow room (beside the 691 px side column, 713 × 655 px, and slide 19's picture,
  799 × 655 px): a two-by-two loop (the first arc above, the second down the right, the third under the bottom row). Where the map and the
  setup line together are taller than a narrow room, the setup line stands alone with the equation over it (`facts.mapDropped`). The bare
  map (`map`, slide 13's column) is a chain down the room with words on its arrows ("÷ molar mass of A", "× mole ratio, B over A", "×
  molar mass of B").
- **The wrong paths** (slide 12; plan calls 7 and 20). Each is the setup line with the faulty factor outlined 3 px in `--bad`, its word
  under the line in `--bad` ("upside down", "no mole ratio", "grams by coefficients", "coefficient used twice", "grams as moles"), and
  the number it gives struck 3 px in `--bad` (5.5's struck wrong
  values: the word tells a wrong value from a cancelled unit). `wp/right` 3.08 g; `wp/upside` "× 2 mol C₈H₁₈ / 16 mol CO₂", 0.0482 g;
  `wp/noratio` no middle factor (an empty slot), 0.385 g; `wp/coef` "1.00 g × 16/2", 8.00 g; `wp/twice` "× 16 × 44.01 g/mol", 49.3 g (call
  7: the reading names this path without a number); `wp/asmoles` "1.00 × 16/2 × 44.01", 352 g, shown only on the answer frame of slide 12's
  check. The reading prints 8.00 g and 352 g; 0.0482 g and 0.385 g are computed from the reading's named setups (call 20), and `chem.js`
  recomputes all five from their faulty setups. `m2/wrong` (slide 7) does the same for a mole ratio upside down ("upside down: nothing cancels", 0.0400 struck).
- `meta()` reports per stage the path, every factor, the shown factors, the struck and left units, the ring, the wrong path and its
  value, the stations and bridges, and whether the setup fit.

**The gallon scale** (`gallon`; the reading's "A gallon on a mass scale", plan call 14). Every number comes from 2661 g: 3.785 L ×
1000 mL/L × 0.703 g/mL (octane at 20 °C) = 2660.855 g, shown as 2661 g = 2.66 kg; 23.30 mol of octane; × 16/2 → 186.4 mol CO₂ = 8202 g
(8.20 kg); × 25/2 → 291.2 mol O₂ = 9318 g (9.32 kg); × 18/2 → 209.7 mol H₂O = 3778 g (3.78 kg); both sides 11.98 kg; 8202 g ÷ 2661 g =
3.08; the model's 8.20 kg is 7.7% below EPA's 8,887 g for gasoline ((8.887 − 8.20) ÷ 8.887; EPA is about 8.4% above the model),
shown as "The model is about 8% lower" (call 8; the 7.7% in slide 18's notes, and slide 24's "about 8% more" compares EPA with the
model). Bars are 92 px high, a
`--warm` tint (`mix(--warm, --card, .55)`, .6 in the dark) with a 3 px edge `mix(--warm, black, .15)`, each labeled inside in `--ink` 36
px with formula and mass ("C₈H₁₈ 2.66 kg", on two lines where one does not fit); the row totals in `--warm` bold right of the rows (40 px
wide, 36 px beside the side column, where each row has a name line above it and the total ends 14 px left of the dashed line); the
equal sums a dashed 4 px `--ok` line at 11.98 kg through both rows with the "=" mark (a mark, never color alone); the axis `--ink`, 36 px
labels "0" to "12 kg". Rooms: the launch room (slide 3, 1440 × 474, all of it used), the band room (slides 17 and 18, 1440 × 531; 430 and
406 px used), the side room (717 × 655; 454 to 588 px used).
- **EPA's bar** is an outline only (3 px dashed `--ink`, no fill: a figure for a different fuel) labeled inside "EPA, gasoline: 8.887 kg
  CO₂" (on two lines in the side room). It is drawn on `epa`, `x3`, `vsepa` and `s18/ask` only, never on `o2` or `prod` (review 01 F3,
  call 21: a dim bar's label read about 2.2 : 1; the wide rooms other than slide 3's lay out its row only for slide 18's stages). Its
  bottom edge, dashes included, ends 14.5 px above the tops of the axis ticks in every room (`EGAP` 22; review 01 F4); `chem.js` asserts 12
  px or more on every gallon frame and that the bar is laid out on exactly those four stages, from `meta().facts.box`. The `x3` bracket
  (three lengths of the fuel bar, "×1" to "×3" in `--muted`, "about 3 times") stands 21.5 px clear of the fuel bar and of EPA's bar, asserted
  at 12 px or more; slide 3's launch room pays for the 12 px with its row gaps (20 → 15 px).
- **The check subjects** `s17/ask` (the octane bar and the CO₂ bar only: no oxygen bar, no totals) and `s18/ask` (the CO₂ bar and EPA's bar
  with their numbers, no gap label) do not give their answers away.
- **The badge and the caption.** The canvas safety badge "Calculations only: gasoline and octane are flammable." (the 6.4 reading's line,
  cut; a dashed `--muted` tag with a gauge icon) on every gallon stage of slides 3, 17 and 18 and on every `gal/*` map stage; the host class
  `nb` leaves it off the check and answer frames of slides 16 to 18, where the frame before showed it; slide 16's cover card carries the
  same line as an HTML `.sbadge`. Under the axis the `--muted` caption "A drawn scale: masses calculated for pure octane." (the blueprint's
  data note). `chem.js` checks that every frame shows exactly the badges of what it shows, once (31 frames carry one).

**The octane view** (`molView`, slide 11; plan call 10). At the deck's 0.968 px per pm a hydrogen sphere stays 60 px across (the floor;
`chem.js` asserts every sphere 60 px or more), so octane is about 1070 × 350 px, too long for the picture area beside a side column:
slide 11 gives the molecules a full-width band (1440 × 593 px) over a one-line caption band (`e1`, 62 px), then the side column takes the
cards and the check. `four`: octane on its own line with its formula beside it, O₂, CO₂ and H₂O on the line under it, each formula under
its molecule (O₂ and H₂O turned a quarter in the screen plane so they lie flat); `oct`: octane alone, turning, "C₈H₁₈: 8 C + 18 H = 26
atoms" under it; `mm`: `four` with the label line "Molar mass" and a `--muted` chip beside each formula, "114.23 g/mol", "32.00 g/mol",
"44.01 g/mol", "18.02 g/mol" (never on a sphere). The reading's `MOLS` (octane PubChem CID 356; O₂, CO₂, H₂O NIST CCCBDB), CPK colors,
the symbol on every sphere (44 px). Slide 11 also hosts `stoichMap` `cmp` over the same band (a second host, `.sim.over`):
"2 mol C₈H₁₈ = 228.46 g", "16 mol CO₂ = 704.16 g", "moles: 8 to 1", "mass: about 3 to 1".

**Safety badges** (plan section 7; 6.2's rule): on every frame that shows the reaction as a scene, a drawing, a card or a check
subject; none on bare equations (ammonia, ethanol, the methane problems), check options, the summary, Predict now, the warm-up or the
checkpoints. The gallon (slides 3, 16, 17, 18 and the `gal/*` stages) "Calculations only: gasoline and octane are flammable."; the methane
scene (slide 8) "Fuels burn only in a lab burner or a teacher demonstration.". The reading's full safety box is in the notes of each
first frame (slides 3, 16, 17, 18; the 6.2 reading's fuel line on slide 8) and in the cover notes.

**Unit 6 color code as 6.4 uses it** (plan section 3, revision 2a; `docs/handoff-6-1.md` has the full code). 6.4 is the first Unit 6 deck
with moles and conversion factors, so it draws them exactly as 5.2 and 5.3 did. The legend on slide 5 prints four of Unit 5's entries,
word for word: "g grams (mass)", "mol moles (amount)", "# particles (number)", "O atom (CPK color = element)" ("moles (amount)" joins
Unit 6 here; no ion entries, no ions in 6.4).

| Token | Light | Dark | 6.4 uses |
|---|---|---|---|
| `--warm` (grams) | `#835811` | `#e6bd6c` | gram stations and setup parts, gram chips, the gallon's bar tint and its totals, the ring on a gram unit left |
| `--accent` (moles) | `#0b5951` | `#73c7b4` | mole stations and setup parts, mole chips, the ring on a mole unit left, the Predict-now picked option |
| `--e` (particles, coefficients) | `#7a2fc0` | `#cc99ff` (6.1's dark rule, copied into `css-64`) | coefficients (bold), a mole ratio's two numbers, the count chips ("2 molecules", "3 \| 3"), the ratio's leaders, the tally counts |
| `--muted` | `#4b5c57` | `#a9bab3` | the factor on each arrow and the arrows, the "× 6.022 × 10²³" bridge, the molar-mass chips, state symbols, label lines, captions, the status badges |
| `--bad` | `#a8402f` | `#f39886` | the 3 px strike on a cancelled unit, a wrong factor's 3 px outline and its word, a struck wrong result, a wrong option |
| `--ok` | `#1f6e4f` | `#7fd1a6` | the gallon's dashed equal line and "=", the tally's "=", a right option |
| `--ink` | `#1b302e` | `#e8f0ec` | formulas, labels, fraction bars, "×", "=", the bar labels, the axis, EPA's dashed outline and label, the x3 bracket, the token outlines |

The panel is `mix(--card, --slide, .5)`: `#fefefe` light, `#16201e` dark. Atoms use the CPK colors in both themes (H `#f4f4f4`, C
`#50565c`, O `#e3332a`, the shared table), the symbol on every sphere, the renderer picking white or dark ink. The hook's apple, grape and
cup are lesson tokens in `css-64` (`--apple` `#ffb4a2` / `#9c3b2b`, `--grape` `#cdeaa6` / `#4f7a2a`, `--cup` `#d6e4f0` / `#3b5468`, light /
dark), each with an `--ink` outline, named in words, never a quantity color; the balance is `--muted` lines on a `--muted` tint. The
picked option (`css-64`, copied from `css-61`): in Predict now the picked option is filled solid `--accent` with `--slide` text, its letter
badge inverted, the other options at 0.4, no ✓ or ✗; graded checks keep the shared green and red style.

Contrast, measured on the final deck in both themes (`workshop/artifacts/02/contrast.txt`, step 02; WCAG ratio; text 4.5:1, sphere
symbols 3:1 as large bold text, shapes 3:1 or an outline that does). Light / dark:
- Canvas text: labels, formulas, EPA's label, the axis labels `--ink` on the panel 13.80 / 14.38; the factors on the arrows, captions and
  the x3 labels `--muted` 7.02 / 8.23; coefficients `--e` 6.95 / 7.60; gram parts and the gallon totals `--warm` 6.18 / 9.42; mole parts
  `--accent` 8.13 / 8.38; the mistake's word `--bad` 6.05 / 7.66; "=" `--ok` 6.12 / 9.19.
- On fills: a gram station's text on its tint 5.12 / 6.50, a mole station's 6.55 / 5.85; the count chips ("3 | 3", "2 molecules") `--e` on
  their tint 5.60 / 5.48; mole chips 6.55 / 5.85; gram chips 5.12 / 6.50; the molar-mass chips `--muted` 5.75 / 5.77; the canvas status
  badge 6.13 / 6.30; a bar label `--ink` on the `--warm` bar 6.88 / 5.23 (the lowest canvas text in the dark).
- Marks: the 3 px `--bad` strike, a wrong factor's outline and a struck result 6.05 / 7.66 on the panel; the ring 6.18 (`--warm`) and 8.13
  (`--accent`) light, 9.42 and 8.38 dark; station outlines the same; arrows `--muted` 7.02 / 8.23; EPA's dashed outline, the axis and ticks
  and the x3 bracket `--ink` 13.80 / 14.38; the dashed `--ok` equal line 6.12 / 9.19; a bar's edge 7.74 / 6.83 (its tint, 2.01 / 2.75, is a
  background the edge carries); the token outlines `--ink` 13.80 / 14.38 on the panel and 8.15 to 10.75 / 4.36 to 6.82 on their tints (the
  tints 1.28 to 1.69 / 2.11 to 3.29 on the panel are backgrounds the outlines carry).
- DOM: the safety badges 6.94 / 7.70 at their lowest; slide 6's graded options, a wrong pick's text on its fill 11.55 / 13.12 with its
  feedback line 6.11 / 7.17, the right pick's 11.60 / 12.19 with 6.17 / 8.60; the Predict-now picked option 8.04 / 8.91 (the unpicked
  ones, and the unpicked options of every answered check, dimmed to 0.4 by the shared style: 2.28 / 3.42 and 2.48 for a dimmed letter
  badge in the dark, a dimming, not text the class reads at that moment); the legend 13.65 / 15.28; slide 8's methane-and-octane card
  13.92 / 13.46. Every text block at full opacity on every frame reads 4.5:1 or more in both themes (the sweep in `contrast.txt`), but
  the legend's atom icon "O" (white on the CPK O, 34 px bold, the shared legend of Unit 5 and 6.1 to 6.3): 4.40 in both themes, a sphere
  symbol read at 3:1 as large bold text, like the canvas O.
- Spheres: every symbol 3:1 or more in both themes with fog 0 to 0.12 (the lowest O at fog 0.12, 3.85, light; O 4.40, dark). In the light
  theme H, C and O read 3:1 or more on the panel by fill or outline (the lowest H at fog 0.12, 4.20); in the dark O reads by its fill
  (3.15 at fog 0.12, 3.79 at 0) and H by fill and outline; C does not (Known limitations).

**Moles and Unit 5.** The teacher's answer of 2026-12-16, "Unit 5 comes first": the class finishes Unit 5 before 6.4, so deck 6.4 uses
moles, molar masses, the Avogadro constant (as a bridge and in slide 10's Honors note), conversion factors and dimensional analysis as the
reading does, with the words "as in Unit 5" where they help (slide 10's caption "Factors in one line let units cancel. This is dimensional
analysis, as in Unit 5."; slide 5's word cards say which five words come from Unit 5 and Lesson 6.1). Every molar mass is printed as a
given factor on every problem, as the reading's worked examples do, and slide 11 states the reading's display rule once ("Molar masses in
this unit: an element as the table prints it. A compound or a diatomic element: two decimals."). Decks 6.1 to 6.3 did not use moles (their
"no moles" rule, `docs/handoff-6-3.md`); 6.4 is the first Unit 6 deck that does, so 6.5 and 6.6 may assume moles, molar masses and the
grams-to-grams path, from 6.4.

**Answer letters.** Varied on the teacher's word (call 15): the checks are answered A 4 times (slides 8, 11, 15, 18), B 3 times (6, 10,
16) and C 4 times (7, 9, 12, 17): B, C, A, C, B, A, C, A, B, C, A in slide order; Predict now A, C, B (Q1 ag1, Q2 ag4, Q3 ag5; call 18).
Slide 11's check has four options (A to D). `click` grades all 11 checks and the 3 Predict-now questions (56 assertions).

**Readability.** The 35-word gate (at most 35 words of prose visible per frame; no sentence over 14 words; FK 8 or less on every `.reg`
block): slides 8 (frame 10), 10 (frame 9) and 19 (frame 0) stand at 35. Setup lines and equations are formulas, not prose. Slide 19's step
5 has a history: the plan's "Check that only the wanted unit is left." put frame 0 at 39 words; step 01 cut it to "Check the units.";
review 01 F6 asked for the plan's point (only the wanted unit is left); fix round 01a built "Only wanted unit left?" (review 01a deviation
1: correct, but the only step that is not an instruction); the teacher chose "Check the unit left." (4 words, an instruction like steps 1
to 4; brief 01b), with frame 0 at 35 words. The frame 0 note keeps the plan's full sentence.

**Known limitations** (reviews 01, 01a and 01b and the judgment calls 1 to 23, all confirmed by the teacher; the 6.3, 6.2, 6.1, 5.5, 5.1
and 4.1/4.2 limitations also apply):
- Calls 1 and 2: the deck assumes Unit 5 (above) and has 26 slides, the 6.1 to 6.3 shape, not the blueprint's old 21 (its numbers changed
  in step 02).
- Call 3: the driving question is cut to 14 words, "How can burning a gallon of fuel make three times its mass of CO₂?"; the reading's
  16-word form and the blueprint's long form are in the cover notes.
- Call 4: the hook is a snack recipe with no masses in numbers; revision 2 weighs the apple and two grapes against the apple alone, so only
  the grapes differ (no cup on the scale).
- Calls 5 and 19: the checks are the eight slide items and `u64-r2`, `r6`, `r10`; `r7` (why O₂ is 32.00 g/mol) is said aloud in slide 11's
  notes, not asked, because deck 5.2's Predict now asked it; `s4` is kept although deck 5.2 asked a near question.
- Calls 6 and 23: slide 19's I do is the reading's ammonia path, the we do `u64-r12`, the you do `r1`, `r3` and `r8` as open problems; row
  3's answer keeps the item bank's "87.89 g" beside slide 15's "87.9 g".
- Calls 7 and 20: three wrong-path numbers (0.0482, 0.385 and 49.3 g) are computed from the reading's named setups, not printed by it.
- Call 8: "about 8% lower" on screen, 7.7% in the notes.
- Call 10: octane takes a full-width band at the deck's scale.
- Calls 11 and 12: four legend entries; seven word cards (stoichiometry and mole ratio new; five from Unit 5 and 6.1).
- Calls 13 and 16: the period split after slide 13; the gallon from 2661 g, totals 11.98 kg on both sides at two decimals.
- Call 14: every bar is a `--warm` tint told apart by its label, not the reading's four substance hues.
- Call 17: "100. mol" in slide 9's check, as the reading writes it.
- Call 21: EPA's bar leaves slide 17's conservation frames (`o2`, `prod`) instead of staying dim; slide 17's wide room then lays out no EPA
  row (review 01a deviation 2).
- Call 22: slide 8's card names both counts; the scene keeps every atom and no tally beside the side column (frames 6 to 8).
- In the dark theme a carbon sphere reads under 3:1 on the panel by fill or outline (the renderer's edge is `mix(color, black, .5)`): C
  2.24 (2.11 at fog 0.06, 2.00 at 0.12); its lit side reads 9.04 (8.73 at fog 0.12) and its symbol 7.43 or more. It keeps the CPK color
  and the renderer is unchanged (6.1's and 6.2's named limitation; C in CH₄ and CO₂ on slide 8, and in C₈H₁₈ and CO₂ on slide
  11). O passes by its fill (3.15 or more) and H by fill and outline.
- The layout audit's motion-on pass samples live stages only: on 6.4 it measures slide 11's two `oct` frames at two moments each. The
  one-shot transitions (the methane regroups, the snack plays, the map's fade-ins) are covered on the bench by `scratch-check.js` at five
  moments of every stage change. A shared-audit change to sample transitions was not made.
- Dark theme (step 02): no audit failed in the dark and no lesson part changed. The layout audit counts 12 covered canvas labels in
  both themes, all of them H symbols of octane's back atoms at the two live moments of slide 11's `oct` frames (hidden behind front
  spheres as the chain turns; not tested, not a failure); in the still views a front H covers part of a few C symbols. A zoomed
  station (the zoom unit of one map box, slides 9, 13 and 19) shows the end of the neighbouring arc at its edge, in both themes.
- The walk audit waits 1100 ms after each press, so its shots (and the contact sheets) can catch a regroup in motion; the settled keys are
  checked by layout (reduced motion), chem (at rest 3 s after the press), zoom and the bench.
- Wording cuts (report 01, 16 items, each reported with its reason: the 35-word and FK 8 gates, one equation per frame, a one-line
  footer): among them slide 6's rule card in two sentences ("A mole
  ratio compares two coefficients. It is a conversion factor."), the stems of slides 7, 10, 12, 17 and 18 (their numbers or equation on
  the canvas beside them), slide 12's option C ("Grams of octane were used as moles."), slide 20's self-check row ("tick each criterion;
  one-line setup, units crossed out?") and the checkpoint prompts of slides 21 and 23. The reading's or the plan's wording is in the notes.
- Slide 6 frame 0's short caption ("Octane burns.") is out of the zoom cycle (`data-zoom="none"`; zoomed it filled 39%). Zoomed you-do rows
  re-flow within the 60 px margins (`.zflow .tbl.ydstack`).
- The ✓ badge of a right option sits across the option card's top-right corner on row-layout checks and on slide 24's answers (the shared
  style, accepted in 6.3; the layout audit counts no intersection).
- The footer cues of slides 10 and 14's last frames name the next slide by its first words ("slide 11: Why coefficients", "slide 15:
  Practice"), so the footer stays on one line; slide 8's octane card keeps `data-label="octane"`, so its cue reads "Next ▶ octane".

**For 6.5.** Slide 26's line: "Next: Lesson 6.5 asks what happens when one reactant runs out first." (the reading's Next; its notes add
"(limiting reactants)" and the three missions). The cover notes give the unit's order: "6.1 balanced equations, 6.2 sorted reactions by
pattern, 6.3 by what moves; 6.4 adds the mole ratio and the grams-to-grams path. 6.5 (limiting reactants) and 6.6 (gas volumes, percent
yield) build on that path." No other note points to 6.5 or 6.6; limiting reactants, gas volumes and percent yield stay out of 6.4. The
6.5 and 6.6 decks in `unit6/` are the earlier versions: each moves to `unit6/old-slides/` (and the README's active-deck line gains it)
when it is rebuilt, and is never read. Their blueprint cards still read "Deck: 21 slides. Checkpoint 15 to 18, predictions revisited 19,
CER exit ticket 20, self-rating 21." and their objective and matrix cells the old numbers; each changes with its own deck (the matrix row
"C.9(C) mass relationships" keeps "Deck 6.5, slides 11 to 13" until 6.5 is rebuilt). 6.5 can reuse 6.4's map, setup line and colors as
they are here: a grams-to-grams path with the limiting reactant on the bottom of the ratio.

**Blueprint form** (`unit6/blueprint.html`, registry `blueprint.form` `"unit6"`: read as `"unit5"`, except that the deck line reads
"Checkpoint", the Unit 6 blueprint's singular). Only numbers change, in seven lines (brief 02 item 1): in section `l64`, the Slides cells
of the objectives table (6.4.1 "6 to 9"; 6.4.2 "10 to 12, 15"; 6.4.3 "16 to 18"; the objective wording stays) and the first item of the
card "Slides and missions": "Deck: 26 slides. Checkpoint 20 to 23, predictions revisited 24, CER exit ticket 24, self-rating 25." (the 6.5
and 6.6 cards keep their old lines); in section `matrix`, row "C.9(C) mass relationships": "Deck 6.4, slides 6 to 12, 15 to 18; Deck 6.5,
slides 11 to 13", the union of the three objective cells (the 6.5 part and the other cells stay); in section `package`, "Teacher deck of 21
slides (26 in Lesson 6.1, 26 in Lesson 6.2, 26 in Lesson 6.3, 26 in Lesson 6.4)."; in section `assess`, "The three predictions from slide 3
(slide 4 in deck 6.1, slide 4 in deck 6.2, slide 4 in deck 6.3, slide 4 in deck 6.4) are revisited on slide 19 (slide 24 in deck 6.1,
slide 24 in deck 6.2, slide 24 in deck 6.3, slide 24 in deck 6.4)". Three rows of the matrix start "C.9(C)" (mass, gas volumes, percent
yield); xcheck takes the one that names "Deck 6.4". Slides 5 (Vocabulary), 13 (Review), 14 (the warm-up) and 19 (I do, we do, you do) are
not in the objective cells, as the plan's blueprint alignment sets them; slides 13 and 19 still teach C.9(C) (review and practice; brief 02
call 3), and slide 25's review lines name the same ranges. The blueprint prints no check count or period split: xcheck asserts those
against the registry and the deck (123 of 123). The dry run for `l64` is the README's 6.4 example.
