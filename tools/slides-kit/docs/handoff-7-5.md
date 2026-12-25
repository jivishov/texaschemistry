# Unit 7 deck 7.5: handoff

**Deck.** `unit7/slides-7-5.html`, Lesson 7.5 The ideal gas law (TEKS C.10(B), with Unit 6's C.9(C)): 26 slides, 174 frames, 12 checks
on 10 slides (6, 7, 8, 9, 10, 11, 15, 16 twice, 17, 18 twice; answer letters B, C, A, C, B, A on slides 6 to 11 and C, A, B, C, A, B on
slides 15, 16, 16, 17, 18, 18) and 3 Predict-now questions on slide 4 (A, C, B; revisited on slide 24). The registry's `checks` is 10
(the slides with a check). Two periods: period 1 = slides 1 to 13 (44.75 min), period 2 = 14 to 26 (46.75 min); per-slide minutes in `parts/lessons/7-5/budget.json` (period 1: 0.5, 2.5, 3.5, 2, 2.5, 5, 4.75, 4.5, 3.75, 4.5, 4.75, 3, 3.5; period
2: 2.5, 4.5, 4.75, 4.5, 4.75, 7.5, 1, 3.25, 3.25, 3.25, 5.5, 1.5, 0.5). Built by `python3 build.py 7 5` from `parts/shared/` and
`parts/lessons/7-5/` (markers `01-head-75`, `css-75`, `02-runtime`, `02b-shared`, `sims-75`, `slides-75`); audited by
`python3 suite.py 7 5 --theme both` (add `--matrix` once per workshop). Step 02's run with it, on md5 `a13faa8efd6605713ce56fb0f7738c3a` (348,098 bytes, 2,980
lines): 23 of 23 audit runs pass in both themes (17 audits; walk, back, zoom, layout, contact and zoomsheet in each
theme), xcheck 113 of 113, the zoom matrix 0 fails in 3,108 measured states a theme (12 combinations of 259), layout overlap 0
with no baseline in both themes, chem 216 checks (the suite runs `chem.js` once, on the light page; `node parts/lessons/7-5/chem.js dark` with the suite's
environment: 216 as well) (`workshop/artifacts/02-7-5/`). After the merge, the tube fix round (slide 17's delivery tube and slide 26's
icon; "The reaction" below): md5 `e9fea0b8700cb8a59d2344d22d318b84` (348,982 bytes, 2,985 lines), `suite.py 7 5 --theme both --matrix`
23 of 23, the zoom matrix 0 fails in 3,108 states a theme, layout overlap 0, chem 216, xcheck 113 of 113, the bench 400 PASS
(`workshop/reports/fix-7-5-tube.md`). The rejected older deck is `unit7/old-slides/slides-7-5.html` and was never opened, read or hashed. 7.5 is the third
rebuilt particle deck of Unit 7: it starts from `docs/handoff-7-1.md` (the engine, the color code, the bench, the routines) and
`docs/handoff-7-4.md`, and copies what it uses; 7.6 starts from this file and 7.1's.

**Running it and the clicker map.** Exactly as `docs/handoff-4-1-4-2.md` ("Run a deck", "Clicker map"): the same runtime and keys.
The timers, read from the deck (`Deck.slides[s].frames[f].timer`), 14 on 9 slides:
- slide 3, frame 5, 60 s: the launch's starter "I think the balloon bursts because ____." with its bank "air, gas, size, height";
- slide 13, frame 6, 90 s: the write step "Before using PV = nRT, change T to ____." and "Choose the R whose ____ match." with its bank
  "kelvins, units, Celsius, grams" (the end of period 1);
- slide 14, frame 1, 90 s: the warm-up, "Answer in your notebook." with three frames and the bank "constant, Boyle, Charles, 8.314,
  0.08206, 308.15" (the start of period 2);
- slide 19, frame 8, 240 s: the you-do, "Show each step with its units.";
- slides 21 to 23, frames 1, 2 and 3 of each, 30, 60 and 90 s: think, talk, write;
- slide 24, frame 5, 180 s: the CER exit ticket.
`chem.js` checks all fourteen.

**Animations** (`parts/lessons/7-5/sims.html`): eight animations, 34 stages on 13 hosts. Only `avo` is a particle model (on 7.1's
engine); the other seven are scripted drawings whose stage parameters tween with the runtime's cubic ease and end at rest. The deck
places all 34 stages, 35 placements (`vol` on slides 15 and 16; `chem.js`: every stage placed, the stage order per host, the hosts the
plan's).

| Animation | Stages | Slides (hosts) |
|---|---|---|
| party (2) | held, go (the hook, no numbers: two party balloons of one size, 220 px, helium and air; on `go` both are let go and over 2.5 s the helium one rises to the ceiling, the air one sinks to the floor) | 2 (`s02-sim`) |
| launch (2) | ground, up (the launch at Corpus Christi, a sketch: the balloon 160 px across with its radiosonde, "1.5 m" its only number; on `up` it climbs out of the top over 3.0 s) | 3 (`s03-sim`) |
| avo (7) | n6/still, add9 (6 helium atoms, then 3 more through the port; the free piston glides from 6 to 9 nm); pair/still, pair, pair/mass (two barrels of 6 helium; the right one's turn to argon in place; the mass chips); sum/still, sum (the summary cylinder, 9 helium) | 6 (`s06-sim`), 7 (`s07-sim`), 13 (`s13-sim`) |
| tiles (7) | launch, launch/n (we4: P, V, T given, n found); ido, ido/P (we5: P found); wedo, wedo/T (we6: T found); youdo (four "?" tiles, R "match the pressure unit") | 10 (`s10-sim`: launch, launch/n); 19 (`s19-sim`: the other five) |
| cube (5) | any, c0, c100 (one mole as a cube at 25 °C and 1 atm, 0 °C and 1 atm, 0 °C and 100 kPa); coast, peak (10 °C at 101.325 kPa and at Guadalupe Peak's 73.14 kPa) | 11 (`s11-sim`: any, c0, c100); 12 (`s12-sim`: coast, peak) |
| flight (5) | ground, rise, vol (the balloon from 0 to 30 km on the height axis, the 30 km chips); vol, size, burst (the width, ×4.05, and the burst at 6 to 8 m) | 15 (`s15-sim`: ground, rise, vol); 16 (`s16-sim`: vol, size, burst) |
| rxn (3) | start, fizz, read (we13: 0.486 g of magnesium in excess hydrochloric acid, the gas syringe from 0 to 499.5 mL over 3.0 s, "0.500 L of hydrogen") | 17 (`s17-sim`) |
| realWall (3) | apart, pull, pack (carbon dioxide at the wall, a sketch: 4, 7 and 16 molecules of 72 px; the push arrow 170, 90 and 0 px; hit marks 0, 0 and 4) | 18 (`s18-sim`) |

The four live stages: `add9`, `pair`, `pair/mass`, `sum`. The plays (plan section 4's times): party `go` 2.5 s, launch `up` 3.0 s,
flight `rise` 4.0 s (a steady climb after its eased start) and `burst` 1.2 s, rxn `fizz` 3.0 s; every other change is a 0.7 s tween
(the 17 tweens take 714 to 722 ms on the bench).

## The cylinder: 7.1's `pbox`, a scripted piston, a port and a swap

**The copy.** `pbox`, `chainRun`, `ease`, `engine()`, `liveSim()` and the helpers of 7.1's "What to copy" list are copied from
`parts/lessons/7-1/sims.html` byte for byte. Between the markers `/*PBOX-BEGIN*/ … /*PBOX-END*/` the text is 9,134 bytes, md5
`9f563da26a677198386a9cfd90b27c78` in both files; the helper segments A (`D`, `SANS`), B (`RGAS`, `PER_L`, `T25`), C (`kt`, `NB`,
`sig`, `dp`, `fix`, `grp`, `slowdown`, `vscr`), P (`pbox`, `ease`, `chainRun`) and H (`tw`, `lab`, `chip`, `disc`, `walls`, `MARK`,
`mark`, the crop helpers, `engine`, `liveSim`) each occur once in 7.5's file, byte for byte (`workshop/artifacts/02-7-5/engine/pbox-proof.txt`,
step 02's run on `sims.html` md5 `cd8667d953b77fec1d5fd22ac9ca781e`). Its error strings still say "sims-71": that is the copy, not a
slip. 7.1's handoff ("The `pbox` engine: the contract for 7.2 to 7.6") is the contract: event-driven elastic discs at the drawn size,
seeded starts (mulberry32), rest stages that draw the seeded start exactly, the 0.8 s ramp from rest, whole sub-steps of 1/120 s, a
gap over 0.25 s counted as no time, the reduced-motion snapshot run from the seed. Lessons never import each other: a 7.6 deck copies
the same block from 7.1, 7.4 or 7.5 (they are the same bytes).

**What 7.5 adds, outside the markers** (`AVM` between `/*PBOX-END*/` and `/*MODELS-END*/`, and the `avo` drawing):
- **The cylinder.** 300 K; helium (`SP` `#e8912d`, 0.26 nm) and argon (`#9a5bd8`, 0.340 nm) drawn at 3.5 times their kinetic
  diameters, 66 px per nm; 1 nm of stroke per atom (the reading's `avoBox`, W0·N/30, with its 20 and 30 particles cut to 6 and 9).
  Slides 6 and 13: 12 × 6.2 nm at full stroke (792 × 409.2 px); slide 7: two barrels of 7.5 × 5.5 nm (495 × 363 px each).
- **The scripted piston** (`add9`). 7.1's moving wall (`xR`, `wv`; a disc that meets it leaves at 2w − v), placed at every sub-step
  by `pistonAt`: it glides from 6 nm to 9 nm over 2.0 s, eased, starting 0.4 s after the third new atom is wholly inside. The glide
  ends at 9.22 s with the piston at 9.0000 nm (ratio 1.5000), inside the stage.
- **The port entries** (`add9`). A tube outside the left wall at mid-height, as long as a disc is wide. An atom is pushed into the box
  state wholly inside the tube only when the entry region is clear (no disc in the tube, none within 1.2 nm of the wall's inner face
  across the tube's width plus 0.8 nm), with an inward speed drawn from the 300 K distribution (one component, rms/√2, at least 0.7
  of it), at the first sub-step after prog times 0.5, 1.3 and 2.1 s. Bench: least gap 0.02 px over 60 s, entries included; an
  entering atom at most 0.51 px off the port's axis.
- **The in-place swap** (`pair` → its right barrel). The six helium discs grow to argon's radius over 0.6 s of the chain's time at
  their rest places (seeded at least 24 px apart and 12 px from the walls, so the growth never touches), then take argon's mass and
  rms (`pbox.scale`); the motion of both barrels eases in over the next 0.6 s. `pair/mass` keeps every disc where it is and adds the
  mass chips (24.02 u, 239.7 u, "about 10 times"; slide 7).
- **The 300 K thermostat.** 7.1's `pbox.thermo` on every sub-step, toward each species' 300 K rms (helium 300.8 px/s on screen,
  argon 95.2 px/s).
- **The slowdown.** One for the three cylinder slides, set by helium at 300 K: its real rms speed (1,367 m/s) over its on-screen rms,
  two figures, "about 300 billion times" (7.1's `slowdown()`). Argon runs at the same slowdown.
- **The hit ratio, measured.** Slide 7's piston hits over 30 s (2 s to 32 s of `pair`): helium 57, argon 23, a ratio of 2.48. Kinetic
  theory gives √(39.95 ÷ 4.003) = 3.16 for equal numbers at one temperature; the counts are small (a 25% band on the bench), so the
  ratio is not printed or drawn, only the equal pistons (largest difference 0 nm on every paint of `pair` and `pair/mass`).

## The models and the numbers

Every R, kelvin, molar volume, factor, width, edge, volume and slowdown is computed in `sims-75` from the lesson sheet's data
(`workshop/lessons/7-5.md`, "Data the deck may use") and the reading's constants; only the givens and the constants are typed in.

**`gl`, the gas module.** R from the exact constants as the reading's `U2.gas` builds it: N_A × k in whole numbers, 602214076 ×
1380649, so R = 8.314462618… L·kPa/(mol·K), ÷ 101.325 = 0.082057… L·atm/(mol·K), × 760 = 62.36… L·torr/(mol·K); printed to four
figures (8.314, 0.08206, 62.36). `gl.K` (°C + 273.15), `gl.n`, `gl.V`, `gl.P`, `gl.T` (PV = nRT four ways, R in the pressure's
units), `gl.vm(c, P)` (RT/P, L/mol, P in kPa), `gl.sphereL`, `gl.air(z)` (the reading's `ATM`), `gl.factor(z)` ((P₀/P) × (T/T₀)),
`gl.width(z)` (its cube root), `gl.edge(V)` (∛V in cm) and `gl.rxn()` (the reaction path).

**The tiles** (slides 10 and 19). we4: the launch balloon 1.50 m across at 101.325 kPa and 15 °C, 1,767 L, n = 74.7 mol; we5: 10.0 L,
4.00 mol, 25 °C, P = 9.79 atm; we6: 2.00 L, 0.0800 mol, 101.3 kPa, T = 304.61 K (31.5 °C). A tile shows "?" until its answer frame;
the R tile names the R that matches the pressure unit.

**The cube** (slides 11 and 12). One mole of an ideal gas, drawn to scale at 8 px per cm (one scale on both slides): edges 29.0 cm
(25 °C, 1 atm; 24.47 L), 28.2 cm (0 °C, 1 atm; 22.41 L), 28.3 cm (0 °C, 100 kPa; 22.71 L), 28.5 cm (10 °C, 101.325 kPa; 23.23 L),
31.8 cm (10 °C, 73.14 kPa, Guadalupe Peak; 32.19 L), each ∛V × 8 px within 0.5 px; the dashed comparison cube on `c0`, `c100` and
`peak` only.

**The flight** (slides 15 and 16). The U.S. Standard Atmosphere 1976 (the reading's `ATM`, copied with its constants): 0 km 101.325 kPa
and 288.15 K; 10 km 26.500 kPa, 223.25 K, width × 1.436; 20 km 5.529 kPa, 216.65 K, × 2.397; 30 km 1.197 kPa, 226.51 K, V/V₀ 66.54,
width × 4.052. The balloon is 1.50 m at 80 px, so 6.08 m is 324.2 px: widths to scale, heights not to scale (the caption says both).
The height axis's ticks mark the radiosonde's foot at 0, 10, 20 and 30 km (01a fix 2; the ground line 12 px up so "0 km" sits inside
the picture); the chips at 0 and 30 km only. The burst label is in the side card, not on the canvas (01a fix 3: "bursts at 6 to 8 m
across").

**The reaction** (slide 17). we13: Mg + 2HCl → MgCl₂ + H₂, 0.486 g of magnesium (0.019996 mol) and as many moles of hydrogen, the room
at 24 °C (297.15 K) and 98.9 kPa: V = nRT/P = 0.49952 L, printed "0.500 L", the plunger 499.5 mL on its 0 to 600 mL scale.
The apparatus: a stoppered flask; the delivery tube's open end in the headspace (34 px under the stopper, 70 px over the acid), up
through the stopper, bent outside the flask (44 px clear of the glass), down to the syringe's axis and into the barrel at its 0 end;
the piston starts at 0 on the flask side, the rod out to the right, the scale growing to the right (`rxnLay`'s `tin`, `ttop`, `tdx`,
`tr`; the flask's zoom unit reaches up over the tube's bend). Slide 26's mission icon `ic-m3` draws the same: acid in the lower part
of the flask, a stopper, the tube from the headspace up through it, bent, into the syringe's 0 end. Fix round after the merge (the
teacher's question, `workshop/reports/fix-7-5-tube.md`): before it, the tube started above the stopper, ran down the inside of the
neck and out sideways through the conical wall, and the icon's tube left through the neck's wall of a flask full of acid; nothing
else changed (numbers, text, stages, timing, scale).

**`facts.js` and the reading.** `facts.js` recomputes every number independently (its own R from N_A × k, its own `ATM` run from the
reading's constants, the molar volumes, the tiles, the flight factors and widths, the cube edges, the reaction, the slowdown) with
decimal rounding on printed digits, and holds the stage list. `chem.js` checks every printed and drawn number against it, then loads
`unit7/reading-7-5.html` and runs the reading's own `U2.gas` (`ideal`, `molarVolume`, `R`) and `U2.balloonSim.at` in its page: they
agree with `facts.js` to 1e-9 on all 22 cases they cover (R three ways; we4, we5, we6, we13, we14; six molar volumes; the balloon at
10, 20 and 30 km). There was no disagreement. The bench runs the same stage table through `meta()` that `chem.js` runs on the deck.

## The Unit 7 color code (7.1's, with moles and grams; plan section 3)

Slide 5's legend prints six entries: 7.1's four word for word ("pressure (P)", "temperature (T)", "particles (number, speed,
energy)", "gas particle (color = which gas)", with helium, argon and carbon dioxide discs, each with its 3 px `--ink` outline), then
"moles (amount)" (`--accent`) and "grams (mass)" (`--warm`). The equation's letters keep one color everywhere (the equation card,
the tables, the tiles): P `--an`, V `--ink`, n `--accent`, R `--muted`, T `--temp`.

| Token | Light | Dark | 7.5 uses |
|---|---|---|---|
| `--an` (pressure) | `#2b55b8` | `#8fb3ff` | P and pressure values ("101.325 kPa", "1.197 kPa"), the wall-hit marks, the push arrow on slide 18 |
| `--temp` (temperature) | `#b05500` | `#ff9a52` | T and the temperature chips and tile values ("from 15 °C", "from 25 °C") |
| `--e` (particles) | `#7a2fc0` | `#cc99ff` | the atom-count chips on the cylinder ("6 atoms", "9 atoms") |
| `--accent` (moles) | `#0b5951` | `#73c7b4` | n: the n tile, "1 mol" on the cube's face, the legend's "moles (amount)" |
| `--warm` (grams) | `#835811` | `#e6bd6c` | masses: the mass chips ("mass of the gas: 24.02 u", "239.7 u"), "0.486 g Mg", the legend's "grams (mass)" |
| `--ink` (volume, labels, outlines) | `#1b302e` | `#e8f0ec` | V and volume chips, every cylinder, cube, balloon, syringe and flask outlined; labels |
| `--muted` | `#4b5c57` | `#a9bab3` | R, label lines, the dashed comparison cube, the axis |
| `--water`, `--metal`, `--card2` | lesson / shared | lesson / shared | the acid; the syringe; the tiles and chips' fill |
| He, Ar, CO₂ (`SP`, the reading's) | `#e8912d`, `#9a5bd8`, `#8c8c8c` | the same | the discs, 3 px `--ink` outline |

The picked option of Predict now is 7.1's (`css-71`'s, copied): filled solid `--accent` with `--slide` text, its letter badge
inverted, the others at 0.4, no ✓ or ✗; graded checks keep the shared green and red style.

Contrast, measured on the final deck in both themes (`workshop/artifacts/02-7-5/contrast.txt`, step 02; WCAG; text 4.5 : 1, shapes and
strokes 3 : 1 or an outline that does). Light / dark:
- Text: no item under 4.5 in either theme at full opacity. The DOM sweep of every frame (1,985 text items a theme, notes out): lowest
  5.07 / 6.96 (light: slide 5's `--card` "T" on its `--temp` legend badge and `--temp` text on `--card`; dark: slide 25's `--muted`
  "Review: slides 6 to 9" on `--accent-soft`). The text tokens (`chem.js`): lowest `--temp` 4.60 / 7.43 (on `--card2` / on `--card`), `--warm`
  5.66 / 8.82; `--accent` 7.45 / 7.85 or more; `--ink` 12.65 / 13.46 or more. Canvas labels and chips: lowest the light
  `--temp` value on a tile (`--card2`) 4.60 and the dark `--e` chip 5.70; `--accent` "1 mol" on the panel 8.13 / 8.38; `--warm` chips
  5.25 / 6.83; `--ink` on the flight's darkest sky 6.87 / 12.04. Picked options: wrong 11.55 / 13.12, right 11.60 / 12.19, Predict now
  8.04 / 8.91; the feedback lines 6.11 / 7.17 (wrong) and 6.17 / 8.60 (right).
- Strokes: every `--ink` outline 11.04 / 9.33 or more (the acid on `--water` the lowest); wall-hit marks and the push arrow `--an`
  6.73 / 7.99; the dashed `--muted` lines 7.02 / 8.23; the wrong and right option borders 6.11 / 7.17 and 6.17 / 8.60.
- Reported, carried by an outline or a fill: the species discs (Known limitations); the shared style's unclicked option border
  (1.56 / 1.67) and the 0.4 dimming of the two wrong options on each answer frame (48 items a theme, 2.30 / 3.38 for their text) are
  every deck's.

## Animations, stages and the bench

**Motion rules.** Every stage that moves opens at rest on its own frame and moves on the next press. Bench openings (150 ms after the
press from the rest twin): `add9` 0.35 px, `pair` 0.00 px, `sum` 0.42 px (the rule is 3), all moving at 1.1 s and at 3 s; the
pistons moved 0.00 px at 150 ms; `pair` → `pair/mass` 1.02 (the largest step of a paint against the steady largest before; the rule
is 2). Every play starts within 0.6 px of the drawn state at 150 ms, has eased ends and is at rest after it ends. No disc leaves its
box; no label in a box or on a disc; the layout audit's overlap check every 5 s of every run, 0 each time.

**The bench** (`parts/lessons/7-5/gen_scratch.py` → `scratch.html`; `python3 build.py 7 5 --scratch --out <scratch>/scratch75.html`,
md5 `de549c259b0632f58bdc3001e88792f0`; never in a repo deck): 34 scratch slides, one per stage in the room the deck gives it.
`DECK=<bench> OUT=<folder> node parts/lessons/7-5/scratch-check.js`: 400 assertions, all PASS (step 02's run; report 01 had 382, 01a
added the axis, burst-label and crowd checks). It checks every stage's `meta()` against `facts.js`, labels 36 px, shapes 60 px, no
canvas text cut, the 12 px panel margin, the layout in its room, both themes' contrast, the reduced-motion snapshots, and every live
stage for 60 s with motion on (least gap, the box, the rms in every 1 s window, the piston, the port, the swap, the hits). The bench
suite (`suite.py 7 5 --deck <bench> --only walk,back,fonts,layout,zoom --theme light`) passes walk (34 states), back, fonts, zoom and
layout (0 overlaps). The test clock is 7.1's: `clock.install` then `pauseAt`, so only `runFor` moves time.

## Readability, checks and answers

**Answer letters** (plan section 5): B, C, A, C, B, A on slides 6 to 11 and C, A, B, C, A, B on slides 15, 16 (two), 17 and 18
(two); never three times in a row. Predict now A, C, B (Q1 "Two balloons of one size, at one temperature and pressure, hold helium
and argon. How do their masses compare?", Q2 "Does one mole of any gas always fill 22.4 L?", Q3 "A weather balloon grows to 66 times
its launch volume. How many times as wide is it?"), each answer back on slide 24. `click` grades the 12 checks and the 3 Predict-now
questions.

**Checks stand alone** (7.1's rule): a check frame shows the check alone; the answer frame marks the right option with its answer
line; the answer's picture comes after it. `chem.js` asserts that no prediction's outcome is on the canvas, in the DOM or in the footer
cue before its frame, and no answer picture before its answer frame: slide 7's mass chips (first on frame 5, answer frame 4), slide
11's 100 kPa cube (7; 6), slide 15's volume factor (8; 5), slide 16's burst (7; 6), slide 17's filled syringe (5; 4), slide 18's pull
sketch (4; 2). 41 frames of animation slides hide every host (the cards and rule cards over the picture, the driving question, the
checks that stand alone); 62 host-frames show one.

**The 35-word gate** (at most 35 words of prose visible a frame; no sentence over 14 words; rule, prompt and sample lines at grade 8 or
less): slides 4 (frame 0), 16 (5), 18 (1), 20 (0) and 21 (5) stand at 35. The cuts (reports 01 and 01a, accepted in reviews 01 and 01a; the meaning and every bank word kept):
- On ten answer frames the stem steps back and the marked options and the answer line stay; on the checkpoints the prompt steps back
  for the self-check; slide 24's answers stand without their questions (the slide-4 stems are said, not shown).
- Slide 7's options without the plan's "The" ("Nitrogen holds more particles: they are heavier."); slide 16's `u75-s5` answer line
  shortened; slide 20's prompt "Five checkpoint steps:".
- Lines added for the zoom fill: slide 6's "What is its new volume, V₂?", slide 17's "Watch: Mg + 2HCl → MgCl₂ + H₂".

**Every equation on one line** (01a fix 1). `gen_slides.py`'s `eqline` wraps a whole equation in one `span.nw`; `eqsteps` sets a chain
too long for its column one step per line, each later step starting with its operator; `eqwrap` wraps every other equation run and
chemical equation in the text (outside the notes, scripts, SVG and styles) and in every feedback line. `chem.js` section 14 checks it
on every frame and feedback line: no equation block breaks inside a step, none ends a line on an operator or an arrow, no word splits.
Step 02's counts: 216 visible no-wrap spans on 174 frames and 72 feedback lines (74 distinct), none on two lines; 211 visible blocks
with an operator (91 distinct, 23 on two lines or more, 115 line boxes), failing 0.

**No one-word last line** (step 02, R1 of review 01a). The same section checks every visible text block outside the notes, on every
frame and every feedback line: none that runs to two lines or more has a line box of a single word. Where one did (20 blocks: the 19
of review 01a and one feedback line, slide 7's option A), its last two words are joined by a non-breaking space in `gen_slides.py`;
slide 8's equation label keeps "kelvin temperature" together and its dot before it ("… · R / · kelvin temperature"). Step 02's counts: 1,609 visible blocks on 174
frames and 72 feedback lines (657 distinct; 103 on two lines or more, 772 line boxes), failing 0; the same check fails with 20 on the
01a deck. A second check asserts that no `.scale` or `.bank` chip holds a nested span (6 scale and 38 bank chips; see Known
limitations, slide 4).

**No forbidden words** (`chem.js`): no "effusion", "Graham", "van der Waals", "Horstmann", "density", "Dalton" or "partial pressure"
in the slides' text, feedback or canvas (slide 26's Next line names Dalton's law of partial pressures; the van der Waals equation is
in slide 18's notes, the Honors pointer); no ellipsis anywhere, notes included; "STP" only on slide 11's card and in its notes; "22.4"
only in a claim the slide corrects or beside "0 °C and 1 atm".

**Zoom.** Every animation host is a zoom unit on every frame that shows it, with 6.6's crop rule (`fitCrops`, copied through 7.1);
`chem.js` checks every crop against every label's glyphs on every frame. `zoomchecks.js` adds 15 explicit checks to the audit's 2.
The audit:
687 zoomed states over 174 frames in each theme (re-flow 457, transform 230), min fill 61%, 20 Back tests; the matrix (12 viewport
and scale combinations, 259 states each) 3,108 states a theme, 0 fails (`workshop/artifacts/02-7-5/zoom-matrix.txt`). The R1 check
reads the slide, not the zoomed clones: a re-flowed zoom can still end a block on one word (slide 10's rule card zoomed ends "… n
and / T.").

## Known limitations

(Reviews 01 and 01a; the teacher accepted the deck at the gate with no remarks; R1 is the orchestrator's, fixed in step 02; 7.1's
limitations also apply.)
- **Slide 6 has no dimension line** (deviation 1 of report 01): the barrel (409.2 px) and the plan's "6 nm" → "9 nm" line (42 px) do
  not fit above the 230 px band the caption rows and the Watch need; the code draws the line wherever the room holds it, no frame does,
  and the notes say 6 nm → 9 nm.
- **The flight caption breaks at its colon** ("A model of average air:" / "the U.S. Standard Atmosphere."), not at a sentence end.
- **Knots and arrowheads drawn straight to the context**: the balloon knots and 7.1's 20 px arrowheads are drawn with the canvas
  context, not through the recorded helpers, so the layout audit's shape list and the 60 px and 12 px rules do not see them.
- **The launch balloon is clipped at the top** at the end of `up`: it climbs out of the picture as the plan asks; the part crossing
  the edge is drawn straight to the context (above).
- **The hit ratio's small counts**: 57 and 23 hits in 30 s give 2.48 against 3.16 (above); nothing on screen states the ratio.
- **The bench extras run by hand**: the registry's `extras_cfg` names deck ids (`#s06-sim canvas`, `s06-c1`) that the 34-slide bench
  does not have, so the suite's bench `extras` stops on configuration alone (as 7.1's did). Run by hand with
  `{"hash":"#6.0","canvas":"#x06-sim canvas","block":"x06-h230","slides":34}`: PASS. The deck's own `extras` passes.
- **The dark-only suite and xcheck**: xcheck reads `<out>/walk-light.json`, so `suite.py 7 5 --theme dark` alone into a fresh folder
  fails xcheck with `ENOENT …/walk-light.json` (7.1's limitation, the suite's); run dark with `--theme both`, or read xcheck from a
  light run. Step 02's dark-only run passed the other 16 audits (`workshop/artifacts/02-7-5/suite-dark.txt`).
- **The species fills** (reported, carried by an outline): light He `#e8912d` 2.44, Ar `#9a5bd8` 4.28, CO₂
  `#8c8c8c` 3.33 on the panel, each carried by its 3 px `--ink` outline (13.80); dark the fills on the panel 6.76, 3.86 and 4.96 (each
  3 : 1 by itself; the outline 14.38), while `--ink` on the fill is 2.13, 3.72 and 2.90 (review 01: the outline stays, it is the
  boundary the rule is about); `--metal` on `--water` 3.98 / 4.99; `--water` on `--card` 1.26 / 1.44, the acid's `--ink` edge 11.04 /
  9.33.
- **The shared option styles**: the unclicked option border (1.56 / 1.67) and the 0.4 dimming of the other options on an answer frame
  and after a Predict-now pick (2.30 / 3.38 for their text) are every deck's.
- **Slide 4's finger chips** (step 02): fix 1's `eqwrap` had wrapped "A = 1" in a nested `span.nw` inside each `.scale span`, which the
  shared `.scale span` rule drew as a second pill; each chip is now one no-wrap span with the same text.
- The walk audit waits 1,100 ms after each press, so its shots (and the contact sheets) catch plays near their start; the settled
  states are checked by layout (reduced motion), chem, zoom and the bench.

## For the next work (7.6)

- Slide 26's line: "Next: Lesson 7.6 mixes gases, in Dalton's law of partial pressures." (the reading's Next, shortened); the three
  mission cards Launch day (5 tasks), Find the unknown (4 cases), Gas from a reaction (4 cases).
- **Reuse, by copy, never import.** `gl` (R from N_A × k, PV = nRT four ways, `vm`, `factor`, `width`, `edge`, `rxn`), the reading's
  `ATM`, the cube (`CUBE`, `CUBE_PX_CM`), the reaction (`RX`, the flask, tube and gas syringe) and the cylinder's port and swap are
  lesson code in `parts/lessons/7-5/sims.html` with their checks in `facts.js` and `chem.js`. A 7.6 deck that collects a gas over
  water or mixes gases copies what it uses into its own `sims.html` and checks the reading's numbers against `unit7/reading-7-6.html`'s
  own functions, as `chem.js` does here. `pbox` itself is 7.1's block, the same bytes in 7.1, 7.4 and 7.5.
- **The blueprint.** The C.9(C) row "gas volume relationships" now reads "Deck 7.5, slide 17; Deck 7.6, slide 13": its 7.6 entry is
  7.6's to set. xcheck does not read that row (the registry's `teks_rows` names only C.10(B) for 7.5), so it is kept by hand. The
  package line and the unit-wide sentence are in list form; each rebuilt Unit 7 deck adds its own entry to the parentheses.
- Unit 7 decks use the `unit6` xcheck form; each 7.x registry entry sets `blueprint.form` `"unit6"`, `section` `l7x`, `next` the next
  section's id.

## Blueprint form

`unit7/blueprint.html`, registry `blueprint.form` `"unit6"` (`{"section": "l75", "next": "l76", "form": "unit6", "teks_rows":
{"C.10(B)": ["7.5.1", "7.5.2", "7.5.3"]}}`), as 7.1's. Only numbers changed, nine edits on nine lines (brief 02 item 2; `git diff
--numstat` 9 9; LF kept; md5 `eec0a89dd6dfee2409ddaec7d7e1d9df`; `workshop/artifacts/02-7-5/blueprint-edits.diff`): in section `l75`
the deck line "Deck: 26 slides. Checkpoint 20 to 23, predictions revisited 24, CER exit ticket 24, self-rating 25. Honors: the van der
Waals equation, in slide 18's notes." (the same old line in the other lesson sections stays); the Slides cells of the objectives table
(7.5.1 "6 to 9"; 7.5.2 "10 to 12, 15, 16"; 7.5.3 "17, 18"; the objective wording stays); misconception row 2's
"0.082057 × 101.325 = 8.314"; the matrix rows "C.10(B) moles and PV = nRT" ("Deck 7.5, slides 6 to 12, 15 to 18") and "C.9(C) gas
volume relationships" ("Deck 7.5, slide 17; Deck 7.6, slide 13"); the package line "(26 in Lesson 7.1, 23 in Lesson 7.2, 25 in Lesson
7.4, 26 in Lesson 7.5)"; and the unit-wide sentence "(slide 4 in decks 7.1, 7.2, 7.3, 7.4 and 7.5) are revisited on slide 19 (slide
24 in decks 7.1 and 7.5, slide 21 in decks 7.2 and 7.3, slide 23 in deck 7.4)". No xcheck change: the C.10(B) row's 7.5 slides equal
the union of 7.5.1 to 7.5.3, and its objectives cell "§7.5.1 to §7.5.3" names them; slide 25's review lines name the same ranges. The
blueprint prints no check count or period split: xcheck asserts those against the registry and the deck (113 of 113). The dry run
for `l75` is the README's 7.5 example; the dry run of every registered deck before and after the edits differs only in 7.5's block
(`workshop/artifacts/02-7-5/xcheck-dry-all.txt`).
