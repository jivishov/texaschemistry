# Unit 8 deck 8.1: handoff

Deck `unit8/slides-8-1.html`, "Water as a solvent", Lesson 8.1, TEKS C.11(A). 26 slides, 181 frames, two periods (slides 1 to 13, 46.5 min; slides 14 to 26, 46.25 min), 11 checks, 9 animations with 45 stages. The first Unit 8 deck: it sets the Unit 8 color code below. The lesson has no reading file; the text it follows is inside `unit8/lesson-8-1.html`.

**State on 24 December 2026: written without a browser, then rendered and tested in a cloud session (step 01, two fix rounds).** "Rendered" at the end says what was seen and what changed. The parts are in `parts/lessons/8-1/`, the settings in `registry.json`.

## Slides

| slides | what | animation |
|---|---|---|
| 1 | cover, the driving question | |
| 2 | hook: a car in the mud (the deck's own everyday model: many small pulls) | `haul` |
| 3 | launch: the rock salt under Grand Saline, a spoonful in water | `mine` |
| 4 | Predict now: three questions, answered on slide 24 | |
| 5 | targets, eight words with Spanish cognates, the color legend | |
| 6, 7 | solvent, solute, aqueous; solutions that are not liquids (table) | `bench` (parts) |
| 8, 9 | polar bonds and the bent shape; water against carbon dioxide | `mol` |
| 10 | hydrogen bonds: ice four, the liquid about 3.3 on average | `hbond` |
| 11, 12 | water around Na⁺ and around Cl⁻ | `crystal`, `shell` |
| 13 | period 1's summary: the chain in five steps | `crystal sum` |
| 14 | warm-up | |
| 15 | sugar: whole molecules, eight O–H groups | `sugar` |
| 16 | like dissolves like | `tubes` |
| 17, 18 | masses add; volumes may not | `bench` (mass), `bench` (vol) |
| 19 | I do, we do, you do: the mass of a solution | `bench` (ex) |
| 20 to 26 | routine, three checkpoints, exit ticket, rating, next | |

Check letters: 6 B, 7 A, 8 C, 9 B, 10 C, 11 A, 12 C, 15 B, 16 C, 17 A, 18 B. Predict now: C, A, B.
Timers: slide 3, 60 s; 13 and 14, 90 s; 19, 4 min; 21 to 23, 30, 60 and 90 s; 24, 3 min.
Objectives: 8.1.1 slides 6, 7; 8.1.2 slides 8 to 10; 8.1.3 slides 11, 12, 15; 8.1.4 slides 16 to 18.

## The animations, stage by stage

No stage runs live: every stage is a still picture, and a change of stage is one eased tween (0.5 to 1.6 s; with reduced motion the new picture stands at once). So `pbox` is not used and not copied. Each `meta()` returns the facts that `facts.js` checks.

**`haul`** (slide 2, no caption)
- `one/still`: a car in a mud pit at the left, one person beside it, the rope slack.
- `one`: the person leans back, the rope is straight; the car has not moved.
- `many/still`: eight people in a row on one slack rope.
- `many`: all eight lean back; the car rolls out of the pit to the right, about 130 px, and stands on the ground.

**`mine`** (slide 3; caption "Illustration. Not to scale.")
- `ground`: the ground cut open: soil, rock, a tall white salt body with three dark rooms and a shaft, a zigzag break across it. Three labels with lines: about 213 ft, about 700 ft, nearly 4 miles.
- `glass`: the same, and a glass of water at the right with white grains on its bottom and a spoon.
- `gone`: the grains shrink away; the water is clear.

**`bench`** (slides 6, 17, 18, 19; caption only on the balance: "The balance was set to zero with the empty beaker.")
- `parts/apart`: a beaker, "water"; a spoon heaped with grains, "salt".
- `parts/mixed`: the beaker, "salt water", clear; the spoon empty.
- `parts/named`: the spoon gone; two chips with lines into the beaker: "solvent: water" on the solvent fill, "solute: salt" on the solute fill.
- `mass/apart`: the beaker on a balance that reads 100.0 g; a dish of grains, "salt 10.0 g".
- `mass/mixed`: the dish empty; the balance reads 110.0 g.
- `mass/dry`: no water; white grains in the beaker; the balance reads 10.0 g.
- `vol/two`: three cylinders: ethanol 50.0 mL, water 50.0 mL, an empty one with a dashed 100 mL mark.
- `vol/mixed`: the first two empty; the third filled to just under the mark, chip 96.5 mL.
- `ex/ido`: a beaker on the balance, the display "?"; three chips: beaker 85.20 g, water 150.0 g, sugar 12.5 g.
- `ex/wedo`: a jug, "seawater 1,000 g"; chips "salts 35 g" and "water ?".

**`mol`** (slides 8 and 9; caption "A ball-and-stick model. Colors are a code.")
- `shape`: one large water molecule, bent, the 104.5° arc, the chip 95.8 pm.
- `en`: the electronegativity chips are added, O 3.44 and H 2.20.
- `pull`: an arrow beside each bond, pointing toward O.
- `delta`: badges, δ− at O and δ+ at each H; the words "O end" and "H ends".
- `pair`: water at the left, carbon dioxide (straight, double bonds) at the right, on one scale, with their arrows and badges.
- `pair/net`: a large arrow just right of water, up toward its O end, labeled "net pull"; "pulls add: polar" under water, "pulls cancel: nonpolar" under carbon dioxide.

**`hbond`** (slide 10)
- `two`: two flat molecules; a dashed line from an H of the left one to the O of the right one, "hydrogen bond, between molecules"; "covalent bond, inside" points at a stick.
- `ice`: five molecules, the middle one ringed, four dashed lines; chip "4 hydrogen bonds".
- `liq/still`: the same picture; "liquid water, one moment", chip "4 hydrogen bonds now".
- `liq`: the lower left neighbor turns and moves off, its dashed line goes; chip "3 hydrogen bonds now".

**`crystal`** (slides 11, 12 and 13; a two-line caption under it: "A flat sketch, not to scale. Real crystals and water fill all three dimensions. Atom colors show the element, not the charge.")
- `dry`: four Na⁺ and four Cl⁻ in two rows of four, neighbors opposite, a key at the upper left, "a salt crystal, NaCl".
- `wet`: three water molecules at the upper right, pointing every way.
- `naTurn`: they come to the corner Na⁺ and turn: three O ends toward it, dashed lines.
- `naOut`: the Na⁺ leaves up and to the right with its three waters; the corner is empty.
- `clWet`: the key gone; three waters at the upper left corner, pointing every way; the Na⁺ stays at the far right.
- `clTurn`: each turns one H toward the corner Cl⁻.
- `clOut`: the Cl⁻ leaves up and to the left with its three waters.
- `sum`: slide 13 only: one Na⁺ with five O ends inward, one Cl⁻ with five waters, one H of each inward.

**`shell`** (slide 12, a second host; its text is on the canvas)
- `na`: 3D, one fixed view from near a body diagonal, so no two waters stack: Na⁺ with six waters, O inward, every disc at least 84% visible; chips 243 pm and 102 pm; four short lines on what the model shows. The ions are drawn at 0.6 of their radii (the ratio 181 : 102 kept), H at 35 pm, O at 46 pm (`workshop/artifacts/01/check-shell-views.py`).
- `cl`: Cl⁻, larger, with six waters, one H inward, the same rules; chips 220 to 230 pm, about 320 pm, 181 pm. A third caption row under it asks what the model leaves out, so the picture stays on screen for the answer; the limits card follows.

**`sugar`** (slide 15; caption "A sketch, not to scale. A real sugar molecule has 45 atoms.")
- `crystal`: water behind; six shapes (a hexagon joined to a pentagon) in two rows.
- `leave`: three whole shapes have moved off into the water; three are left.
- `hold`: one large shape with eight O–H groups and four waters; two dashed lines from a sugar H to a water O, two from a water H to a sugar O.

**`tubes`** (slide 16; caption "A drawing of what is seen. Hexane and iodine: teacher only, in a fume hood.")
- `oil/still`: one tube in a rack, yellow drops through water.
- `oil`: the drops join: a yellow layer on top of water, both named.
- `iodine/still`: two tubes, water and hexane, dark crystals on both bottoms.
- `iodine`: water pale brown with most crystals left; hexane violet with none.
- `oilhex`: one tube, one clear yellow liquid.

## The Unit 8 color code

For decks 8.2 to 8.6. Shared tokens keep the meaning earlier units gave them; the new tokens are in `parts/lessons/8-1/css.css`, to be copied into each Unit 8 deck's css.

| meaning | token | light | dark | always with |
|---|---|---|---|---|
| positive ion | `--cat` | shared | shared | the charge in the label and a ring |
| negative ion | `--an` | shared | shared | the charge in the label and a ring |
| partly positive | `--dplus` | shared | shared | the letters δ+ |
| partly negative | `--dminus` | shared | shared | the letters δ− |
| solvent (a fill, never text) | `--solvent` | #d6eaf6 | #1d3f52 | the word, in --ink |
| solute (a fill, never text) | `--solute` | #f6e3c0 | #54431f | the word, in --ink |
| nonpolar liquid (a fill) | `--npliq` | #ecebe4 | #34382f | the word |
| mass | `--warm` | shared | shared | the unit g |
| attraction between particles | dashed line, `--muted` | shared | shared | |
| concentration, from 8.6 | `--e` | shared | #cc99ff | the unit M |
| temperature, from 8.3 | `--temp` | #b05500 | #ff9a52 | the unit °C; not declared in 8.1 |

Atoms by element, the same in both themes, never a charge: O #e3332a, H #f4f4f4, C #50565c, Na #9b5ce0, Cl #35c635, Ca #c9a227. Tints of 8.1 alone, each named in words where drawn: `--ethanol`, `--oil`, `--mud`, `--rock`.

Contrast, light and dark: --ink on solvent 11.24 and 9.61, on solute 11.05 and 8.23, on npliq 11.64 and 10.33. On the slide: --cat 5.36 and 7.68, --an 6.66 and 8.49, --dplus 4.50 and 9.94, --dminus 5.25 and 10.0, --warm 6.11 and 10.01, --muted 6.94 and 8.75, --temp 4.97 and 8.44. δ signs inside a liquid are badges, never plain colored text.

## Data

Every number is the page's; `facts.js` recomputes them and `chem.js` looks the page's own sentences up in `unit8/lesson-8-1.html`. One mismatch inside the page was left alone: its text says about 3.3 hydrogen bonds, a constant in its script (`WATER.hbonds`) says 3.4. The deck says 3.3.

## Bench and checks

- `build.py 8 1 --scratch --out <path>` makes the bench (45 slides, one per stage); `scratch-check.js` checks it (facts, sizes, margins, and the overlap rule at six moments of every change).
- `chem.js` (252 checks) and `zoomchecks.js` (15 checks) have the shape of 7.1's and are shorter, since nothing runs live.
- Blueprint form `"unit6"`, unchanged. `unit8/blueprint.html` has no deck line, no Slides column in the l81 objectives table and none in the matrix. They are added after the teacher gate; until then `xcheck` fails on the repo's blueprint. On a scratch copy with the three additions it passes 107 of 107.

## Rendered (step 01, cloud session)

- Bench: `scratch-check.js` PASS, 241 checks, in Chromium.
- Deck, light theme, matrix off: every audit of the suite; the results are in `workshop/status.md`'s gate message. Dark and the zoom matrix run in the final step.
- What the first render changed: slide 8's molecule and facts spread across the panel (it was 38% empty); slide 9's net arrow moved next to water and labeled; slide 12's shells seen from new views with the ions at 0.6 radius (two waters stacked in the old Na⁺ view); slide 12's limits prompt moved from a cover into the band; slide 7's rows 8 px tighter (the prediction card left its column by 21 px); a non-breaking space in the hydrogen bonding word card ("O" stood alone on a line).
- Seen and left: the crystal sketch is dense at its corners; the mine drawing's salt body is wide rather than tall; on the Cl⁻ shell one H half-covers the letter of its O.
