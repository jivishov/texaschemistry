# Unit 7 deck 7.3: handoff

**Deck.** `unit7/slides-7-3.html`, Lesson 7.3 Pressure and volume: Boyle's law (TEKS C.10(B), with C.10(A) on slide 6): 23 slides,
166 frames, 8 checks (slides 6 to 13, answer letters B, C, A, C, B, A, C, B) and 3 Predict-now questions on slide 4 (B, A, C; revisited
on slide 21); period 1 = slides 1 to 14 (46.25 min), period 2 = 15 to 23 (28 min), per-slide minutes in `parts/lessons/7-3/budget.json`
(period 1: 0.5, 2, 3.5, 2, 2.5, 4.5, 4.5, 4, 4, 3.75, 4.25, 4, 4.25, 2.5; period 2: 2.5, 7.75, 1, 3.25, 3.25, 3.25, 5.5, 1, 0.5).
Built by `python3 build.py 7 3` from `parts/shared/` and `parts/lessons/7-3/` (markers `01-head-73`, `css-73`, `02-runtime`,
`02b-shared`, `sims-73`, `slides-73`); audited by `python3 suite.py 7 3 --theme both` (add `--matrix` once per workshop). Step 02's run
with it, on md5 dc327a29a4d8611327a7ff659e15eb22: 23 of 23 pass (`workshop/artifacts/02/`): walk and back in both themes (166
states, max empty 31%), fonts, keys 48, readability, print, render3d, extras, chem 205 checks (and 205 alone in dark), timing (46.25
and 28 min), supgap, zoom 589 states in each theme with the matrix 2,664 states and 0 fails in each, click 43, layout in both themes
(overlap 0 on 3,336 boxes, live moments included, no baseline), xcheck 104 of 104, and the contact and zoom sheets. The rejected older
deck is `unit7/old-slides/slides-7-3.html`. Its md5 is 1b57fc375b01b3e5d18cfc03f59b60dc, taken by the orchestrator before the move.
Neither workshop agent ever opened it. `unit7/old-slides/README.md` gives it this line: "The 7.3 deck is rebuilt: its earlier version
is `slides-7-3.html` in this folder, and the active one is `unit7/slides-7-3.html`." 7.3 is rebuilt after 7.1, alongside the 7.2 and
7.4 workshops: it starts from `docs/handoff-7-1.md` (the engine, the color code, the bench) and the earlier handoffs that file names.

**Running it and the clicker map.** Exactly as `docs/handoff-4-1-4-2.md` ("Run a deck", "Clicker map"): the same runtime and keys.
In 7.3 the timers are on slides 3 (60 s, the launch's starter "I think the bag puffs up because ____." with its bank "air outside,
pushes, less, gas inside"), 15 (90 s, the warm-up's three frames "A third of the volume: about ____ times the pressure.", "P against
____ is close to a straight line.", "In Boyle's law, P₁ is ____ psi, not 0." with the bank "3, 1/V, 14.7, V, one-third"), 16 (4 min,
the you-do's three tasks), 18 to 20 (30, 60 and 90 s each: think, talk, write) and 21 (3 min, the exit ticket's four frames with the
bank "pressure, volume, Boyle's law, inversely proportional, collisions, absolute pressure, taut, kPa, liters").

**Animations** (`parts/lessons/7-3/sims.html`): nine animations, 37 stages on 13 hosts (12 slides). The deck places all 37 (38 placed
instances: slide 6's `half` is shown twice; `chem.js`: every stage placed, the stage order per host).

| Animation | Stages | Slides (hosts) |
|---|---|---|
| seal (3) | still, push, let (the hook: a syringe sealed with a finger; the push arrow, the inner arrow "the air pushes back" growing as the air shortens, "let go") | 2 (`s02-sim`) |
| trip (3) | hou, drive, top (the launch: the road from Houston to McDonald Observatory, the car, the bag in the car growing until taut at 811 m, "car kept near one temperature") | 3 (`s03-sim`) |
| piston (5) | full/still, full, half (the box at 100% and 50% of full); sum/still, sum (the summary at half) | 6 (`s06-sim`), 14 (`s14-sim`) |
| lab (9) | v20, v18, v16, v14, v12, v10 (the plunger in 2.0 mL steps, the sensor's readings); tube (the 0.8 mL tube bracket); v15, v14t (the I do and we do marks) | 7 (`s07-sim`: v20 to v10), 9 (`s09-sim`: tube), 16 (`s16-sim`: v15, v14t) |
| plot (5) | pv, pv/curve (P against V), inv, inv/fit (P against 1/V and its fit), tube (1/V with the tube counted) | 8 (`s08-sim`: pv to inv/fit), 9 (`s09-sim2`: inv/fit, tube) |
| jtube (2) | start, pour (12 units of air at 1 atm; mercury poured until 6 units, "about 2 atm", "about 760 mm" of mercury) | 10 (`s10-sim`) |
| boyle (3) | v60, v40, ans (we7: 60.0 mL at 101.3 kPa pushed to 40.0 mL; P₂ = ? then 152 kPa) | 11 (`s11-sim`) |
| pump (3) | start, push, bars (we10: the gauge from 0 to 44 psi; the bar of gauge and air, 58.8 psi absolute) | 12 (`s12-sim`) |
| bag (4) | hou, free, taut, held (Houston's slack bag; the free 1.92 L outline; taut at 1.65 L; "inside: 91.9 kPa", "the taut film holds the difference") | 13 (`s13-sim`) |

The three live stages are the piston's `full`, `half` and `sum`. Every other stage is a still or a scripted move (the runtime's tween
from the drawn state, eased): seal push 1.5 s and let 0.8 s, trip drive 3.0 s, each lab move 1.9 s, plot inv 0.8 s, jtube pour 2.5 s,
boyle 1.5 s, pump push 2.5 s, the bag's free outline and taut film 1.0 s each. `seal let` and `plot inv` use a quintic ease in and
out over 0.8 s (report 01 deviation 1: an ease-out cannot open at rest, and the cubic would move `inv`'s points 26 px by 150 ms).

## The piston on 7.1's `pbox` engine

**What is copied.** The `pbox` block between `/*PBOX-BEGIN*/ … /*PBOX-END*/` is 7.1's, byte for byte (101 lines; `diff` against
`parts/lessons/7-1/sims.html` is empty). It still carries 7.1's error string "sims-71: no room to place" (never shown; review 01 kept it
so the block stays identical). The drawing helpers, `ease`, `chainRun`, `engine`, `liveSim`, `hidden` and the crop helpers are 7.1's,
with one change: the bench probe's names, `__T71REC` → `__T73REC` and `__t71log` → `__t73log`. The contract (the box, the event-driven
step, elastic contacts, seeds, the 1/120 s sub-step, rest twins, the 0.8 s ramp, the 0.25 s gap rule, reduced-motion snapshots) is
`docs/handoff-7-1.md`, "The `pbox` engine: the contract for 7.2 to 7.6"; it is not repeated here. `sims.html` is complete on its
own and is the file to edit.

**The piston model** (`PS`, `PSM`, between `/*MODELS-BEGIN*/ … /*MODELS-END*/`). 7.1's realGas squeeze pattern: the right wall is the
piston's face, `B.xR` (nm), moved by setting `B.wv` (nm per screen second) for each sub-step, so a disc that meets the moving face
reflects `v → 2w − v`. Chains: `run` (`full/still` its rest twin, then `full` and `half` continue the same molecules, seed 5) and `sum`
(`sum/still` its rest twin, a new seed 9, starting at half volume). On `half` the face eases (the runtime's cubic `ease`) from where it
is to 6 nm over 3.0 s of the chain's own time; the volume chip changes from "volume: 100% of full" to "volume: 50% of full" when it
stops. The thermostat `pbox.thermo` holds 300 K with τ = 0.1 s while the face moves and 0.5 s after. Each wall hit is pushed to
`B.hits` (the last 80, 7.1's marks) and counted in `B.cnt` (`L`, `R`, `T`, `B`); the counts are for the bench only (`hitRates()`): no
pressure value and no hit count is drawn. The one drawing change from 7.1: a mark on the face is drawn at the face's current x, so the
marks move with it.

**Sizes and the slowdown.** The cylinder is 12 × 6.2 nm at 66 px per nm (792 × 409.2 px), the same box as 7.1's gasBox; 10 N₂
molecules drawn 2.5 times the kinetic diameter (0.364 nm → 0.91 nm, 60.06 px at every moment); area 8.7% full and 17.5% at half
(0.0874 × 2 = 0.1748; the plan printed 17.4%). The slowdown is about 120 billion, not 7.1's 110 billion: at a 310 px/s target the
push on `half` warmed the gas to an rms of 330 px/s before the thermostat cooled it, so the target is 285 px/s (`slowdown(M, T, k,
285)`), and every 1 s window stays at 320 px/s or less (full 284.3, half 314.7, sum 284.3; within 0% of 284.3 after the move). The
caption: "A model, slowed about 120 billion times, in a cylinder 12 nm long. Particles drawn 2.5 times their real size, and closer
than in air. Colors are a code." with the nitrogen key.

**The hit ratio.** Over 20 s after settling, the face takes 1.35 hits a second at full and 3.45 at half: 2.56, not 2, because hard
discs of this size crowd (the free area falls by more than half); per nm of the top wall 0.242 and 0.55 (2.27). The deck never
prints a count: slide 6 argues "twice as many hits on each part of the wall" from the particle picture (same speeds, twice as
crowded), as the plan does.

**The probe.** With `window.__T73REC` set, every on-screen paint of a live stage logs `{c, s, live, n, rho, P}` plus the box, the face,
the marks and `tf` to `host.__t73log`, as 7.1's `__T71REC`. `scratch-check.js` and `chem.js` read it.

**Where it lives.** The piston is lesson code in `parts/lessons/7-3/sims.html`. It is ready for 7.4's heating at constant pressure
(a face that moves out as the set temperature rises: `PSM.wallAt` and `PSM.moving` are the two places to change). Moving it, or `pbox`,
to `parts/shared` needs the managing session's word; lessons copy, never import.

## The lesson modules and the numbers

Every number on a slide is computed in `sims-73` from the lesson sheet's data; only the givens and the constants are typed in.
- `boyle(o)`: P₁V₁ = P₂V₂ for the one unknown (`P2` or `V2`).
- `LAB`: the reading's `syringeSim` model, `READ` = P₀ × (20.0 + 0.8) ÷ (V + 0.8) + the reading's scatter `NOISE` (0, +0.3, −0.2, +0.4,
  −0.3, +0.2), so 101.3, 112.4, 125.2, 142.8, 164.3, 195.3 kPa at 20 to 10 mL; the products on the scale (`pv`) and with the 0.8 mL tube
  (`pvTube`), the step rises, 1/V with and without the tube, the tube's share, and the least-squares lines of P against 1/V (1,876
  kPa·mL with an 8.04 kPa intercept; 2,107 kPa·mL with 0.10 kPa once the tube is counted).
- `JT`, `JTM`: Boyle's J-tube, 12 units of air at 1 atm, 760 mm of mercury for one more atmosphere, 25.4 mm an inch (29.9 units).
- `PUMP`: absolute = 14.7 psi × 0.60 L ÷ V; gauge = absolute − 14.7 (we10: 58.8 psi absolute, 44 psi on the gauge).
- `BAG`, `BAGM`: 1.50 L in the bag, taut at 1.65 L; the air pressures at four figures (101.1 and 78.94 kPa), the free 1.92 L, the taut
  film's 91.9 kPa, and the height where the free volume reaches 1.65 L (bisection, 811 m).
- `atm(z)`: the U.S. Standard Atmosphere, 1976 (NOAA, NASA and the U.S. Air Force, NOAA-S/T 76-1562), copied from the reading's own
  `atm()` with its constants (288.15 K, 101 325 Pa, g₀ 9.806 65, M₀ 0.028 964 4, R* 8.314 32, r₀ 6 356 766 m; geopotential layers).

`facts.js` recomputes all of it independently (45 printed values, from the reading's constants `VOLS`, `TUBE`, `P0`, `NOISE`, `BAG`,
`PLACES`, the item bank, `LESSON.ag`, `GLOSS` and the worked examples). `chem.js` checks every printed and drawn number against it and
runs the reading's own code in the reading's page: `U2.syringeSim.READ` (the six readings and the 0.8 mL tube: equal), `U2.U7.atm` at
`PLACES` (Houston 101.1449 kPa, McDonald Observatory 78.9407 kPa: equal), and `U2.gas.solve('boyle', …)` for 11 cases (we3 135.1 kPa,
we7 152 kPa, we8 250 kPa, we9 20.0 mL, we10 58.8 and 44 psi, we11 1.92 L, we12 91.9 kPa, the J-tube's 2 atm, u73-r8's 67.5 kPa,
u73-r11's 1.17 L): all agree. None disagrees.

## The Unit 7 color code

7.1's code (`docs/handoff-7-1.md`, "The Unit 7 color code"): pressure `--an` (every pressure value and unit, the sensor's digits, the
gauge's needle and reading, the pump's bar, the plot's rings and its P axis title, the J-tube's atm labels, the wall-hit marks),
temperature `--temp` (the 300 K chip, the one-temperature chips), particles `--e` (the molecule count), volume `--ink` with its unit and an
outlined shape; captions, label lines, the dashed free outline and the best-fit line `--muted`; nitrogen 7.1's disc (`#3050f8`, 3 px
`--ink`). The lesson adds neutrals and one object color: `--card2`, `--line` (the skylines) and `--metal` (the mercury, named in
words), and the reading's gold film (`#e9b949`, its edge `#8a6a1c`) in a 4 px `--ink` outline, with "CHIPS" and the inside arrows in
the film's own dark ink `#3d2a00` (the arrows only where `--ink` reads under 3:1 on the gold, that is in dark; step 02). The 6.6 badge
"Simulation only." stands under `seal`, `lab`, `boyle`, `pump` and `bag`; `trip` and the J-tube carry their drawing captions instead,
and the J-tube adds the mercury safety line. Slide 5's legend is 7.1's four entries.

Contrast, measured on the final deck in both themes (`workshop/artifacts/02/contrast.txt`; WCAG ratio; text 4.5:1, shapes and
strokes 3:1 or an outline that does). Light / dark:
- Text (4.5:1): `--temp` on `--slide`, `--card`, `--card2` 4.97, 5.07, 4.60 / 8.44, 7.43, 7.87; `--an` 6.66, 6.79, 6.17 / 8.49,
  7.48, 7.92; `--e` 6.88, 7.01, 6.37 / 8.08, 7.11, 7.53; canvas text `--ink` and `--muted` on the panel 13.80 and 7.02 / 14.38 and
  8.23; the gauge's numbers 12.65 / 14.25; the bar's labels (`--an`) 6.73 / 7.99; "CHIPS" (`#3d2a00` on the gold) 7.52 in both;
  picked options: wrong 11.55 / 13.12, right 11.60 / 12.19, Predict now 8.04 / 8.91 (the shared styles, as in 7.1).
- Shapes and strokes (3:1): the hit marks on the plate and on the cylinder 6.17 and 6.79 / 7.92 and 7.48; the disc outline on the
  cylinder 13.92 / 13.46; the needle 6.17 / 7.92; the gauge segment 6.73 / 7.99 and the air segment's edge 4.61 / 4.45; the mercury on
  the panel 4.97 / 7.69 and against the trapped air 4.56 / 7.62; the skylines' `--ink` edge on the panel 13.80 / 14.38 and on their
  `--line` fill 8.94 / 8.06; the bag's ground line 13.80 / 14.38; trip's ridge edge 13.80 / 14.38 and its road on the ridge 12.65 /
  14.25; the bag's outside arrows 13.80 / 14.38 and inside arrows on the gold 7.62 (`--ink`) / 7.52 (`#3d2a00`); the dashed free outline
  7.02 / 8.23.
- Reported, carried by the other edge (fills unchanged): the N₂ disc on the cylinder 5.79 / 2.70 (its outline on it 2.40 / 4.99); the
  J-tube's glass on the mercury 2.78 / 1.87; the gold film on the panel 1.81 / 9.13 (its `--ink` outline on it 7.62 / 1.57); the
  skylines' `--line` fill on the panel 1.54 / 1.78 (its `--ink` edge carries it). Decoration: the film's darker edge 2.77, the bag's
  mountain ridge (`--line`, 3 px) 1.54 / 1.78, trip's `--card2` ridge fill 1.09 / 1.01 (its `--ink` edge carries it).

## Motion, the bench and its clock

**Motion rules.** Every stage that moves opens at rest on its own frame and plays on the next press. Openings (bench, 150 ms after
the press): seal push 1.33 px, let 1.19; trip drive 0.4; each lab move 0.4 or less; plot inv 2.25; jtube pour 0.12; boyle 1.24; pump
push 0.34; the piston full/still → full 0.38 and sum/still → sum 0.58 (the rule is 3 px). The piston's change full → half: a peak of
13.48 px a frame against 9.44 in steady motion (the rule is twice). Hosts that first show on a later frame get their first stage on
frame 0 while hidden (report 01 deviation 11: slide 9's `lab` at `tube`, `s09-sim2` at `inv/fit`, slide 16's `lab` at `v15`), because
the runtime tweens a host first shown on a stepped frame from its previous stage; this way each reveal opens at rest.

**The bench** (`parts/lessons/7-3/gen_scratch.py` → `scratch.html`; `python3 build.py 7 3 --scratch --out <scratch>/scratch73.html`;
never in a repo deck). 37 scratch slides, one per stage, each in the room the deck gives it. `DECK=<bench> OUT=<folder> node
parts/lessons/7-3/scratch-check.js light`: 367 assertions, all PASS. It checks every stage's `meta()` facts and captions, labels 36 px,
shapes 60 px, no canvas text cut, the 12 px panel margin, the layout in its room, both themes' contrast, the reduced-motion snapshots,
the openings, and the piston for 60 s of each live stage with motion on: least gap 0 (never negative), no disc outside (farthest
−0.01 px), the rms in every 1 s window, the marks, the hit rates; the products (the seal's inner arrow × the air's length constant
within 0.006%; the J-tube's P × L within 0.000% of 12; the pump's needle within 0.042% of its formula); the plot's least ring distance
64 px or more (pv 124.3, inv 71.6, tube 66.5); the bag's arrows in the ratio of the pressures (200, 156.16 and 181.82 px at 1.978 px per
kPa) and no solid bag above 1.65 L. The bench suite (`suite.py 7 3 --deck <bench> --only walk,back,fonts,layout,zoom --theme light`)
passes; `extras` runs by hand (below). The test clock is 7.1's (`clock.install`, then `pauseAt`; `docs/handoff-7-1.md`, "The test
clock").

## Readability, checks and answers

**Answer letters** (plan section 5): the checks are answered B, C, A, C, B, A, C, B in slide order; Predict now B, A, C (Q1 "Squeeze a
gas into half the space at one temperature. What happens to its pressure?", Q2 "Graph a gas's pressure against its volume, at one
temperature. What shape do you get?", Q3 "A sealed chip bag rides up a mountain. What does its gas do?"). `click` grades all 8 checks
and the 3 Predict-now questions (43 assertions). Option layouts: stacked on slides 4, 6, 7, 9, 10, 12 and 13; one row of three on 8
and 11; never 2 + 1.

**Checks stand alone** (7.1's rule): a check frame shows the check alone; the answer frame marks the right option with its answer
line. `chem.js` asserts that no answer is on the canvas or in the DOM before its answer frame and no outcome on a prediction frame.

**The 35-word gate** (at most 35 words of prose visible per frame; no sentence over 14 words; rule, prompt and sample lines at grade 8
or less). The prose cuts of report 01, accepted in review 01 (meaning and every bank word kept): slide 4 Q3 option B; slide 9's second
prediction; slide 10's J-tube caption ("short" moved to the notes); slide 14's review row 3; slide 16's we-do line; slide 17's
self-check (one "the"), with 7.1's prompt "Each checkpoint: five steps." and Compare row "read the sample, fix one line"; slide 18's
and slide 20's criteria; two feedback lines (u73-s3, u73-s7). On answer frames of slides 6 and 10 the question steps back for the
answer line; on slides 18 to 20 the question steps back for the sample; slide 21's second sample replaces the first.

**Hyphens and caption lines** (fix round 01a). A hyphenated word in the deck's own text is never broken at its hyphen: "J-tube"
(slide 10's title, its caption row and the J-tube's model caption) and "air-pump" (slide 10's first card) sit in a no-wrap span `.hy`
(`css-73`; `hyk()` in `gen_slides.py` for the slides, `hyCaps()` in `sims.html` for the model caption; notes are left alone). 7.1's
rail word "Self-check" still breaks when zoomed (excepted). Captions are broken at a sentence end where the last line would hold one
word: the bag's model caption after "1976." (two lines), slide 7's prediction after "2.0 mL.".

**Zoom.** Every animation host is a zoom unit on every frame that shows it (67 host-frames), with 7.1's crop rule; `zoomchecks.js` adds
18 explicit checks (word cards, the readings rows, the strips, the timeline rows, the review rows and slide 14's thread card, the
warm-up and you-do rows, the chips, the sensor, the gauge and the bar, every rule card, routine prompt and check card). Caption lines
of the J-tube and the bag are grouped (`.capgrp`) so each zooms whole.

## Known limitations

(Reviews 01 and 01a; the teacher accepted the deck at gate 1 with no remarks; 7.1's and the earlier handoffs' limitations also apply.)
- **The plot's P axis is 453 px**, not the plan's about 700: under its band the body leaves 687 px. The 8 kPa intercept is marked by an
  arrowhead and the label "about 8 kPa", not by its height.
- **The table columns are not zoom units**: the runtime makes a `.tbl`'s rows its units and has no column unit (a shared part). The
  rows of slide 7's readings table and slide 14's review table are units.
- **Em-box crop crossings**: every drawn glyph is wholly inside or outside each crop; only the font's em box crosses a crop edge, at
  slide 12 frame 9 (the bar's "0") and slide 16 frames 3 to 10 (the tube label against "room temperature").
- **The bench extras run by hand**: the registry's `extras_cfg` names deck ids (`#s06-sim canvas`, `s06-p2`) that the 37-slide bench
  does not have. Run by hand with `{"hash":"#8.0","canvas":"#x08-sim canvas","block":"x09-b22","slides":37}`: PASS.
- **"J-tube." alone on the last line of slide 10's zoomed caption** (re-flow at 2.2×): the word is whole; the caption is one sentence
  with no sentence end to break at.
- **Slide 14's thread card** zooms to 62.9% (re-flow at 2.2×; the gate is 60%).
- **Empty row boxes** on slides 10 (the timeline) and 14 (the review table) before each row's press: 7.1's pattern (hidden cells keep
  their size so the layout never jumps); they count as filled for the emptiness gate.
- **Colors carried by the other edge** (step 02, unchanged fills): the N₂ disc on the cylinder 5.79 / 2.70 (dark carried by its
  `--ink` outline, 13.46), the gold film's outline on the film 7.62 / 1.57 (dark carried by the film against the panel, 9.13), the
  J-tube's glass on the mercury 2.78 / 1.87 (the mercury meets the panel at 4.97 / 7.69). The bag's mountain ridge is a faint `--line`
  stroke (1.54 / 1.78), scenery kept as fix round 01a left it; the place label names the mountain.
- **The dark theme** (step 02): one lesson change, the bag's inside arrows (above). The dark suite (matrix off, on the 01a deck) passed
  every audit except xcheck, which reads the light walk's JSON and finds none in a dark-only run (7.1's note; run xcheck with `--theme
  light` or `both`). The dark sheets were read by eye for every animation and the picked options; the final suite and the contrast
  table cover both themes.

## For the next work (7.4 to 7.6)

- Slide 23's line: "Next: Lesson 7.4 holds the volume or the pressure and changes the temperature."; the three mission cards Syringe
  data (4 tasks), Boyle's law (4 cases), Free or taut (4 cases).
- **The piston** (above) is ready for 7.4: a face that moves out as the temperature rises at constant pressure, or a fixed face as the
  temperature rises at constant volume, on the same 12 × 6.2 nm box and marks.
- **The `lab` syringe** (the barrel, the scale, the sensor window with its dashes during a move, the tube bracket) can be reused for
  7.4's or 7.5's data, with that lesson's own readings.
- **The blueprint's unit-wide sentence** now lists 7.1 and 7.3: "The three predictions from slide 3 (slide 4 in decks 7.1 and 7.3) are
  revisited on slide 19 (slide 24 in deck 7.1, slide 21 in deck 7.3), and the CER exit ticket returns to the driving question." Each
  later deck adds its own entry. The `package` section's "Teach" line is unchanged by 7.3 (only the six edits below).
- Unit 7 decks use the `unit6` xcheck form; each 7.x registry entry sets `blueprint.form` `"unit6"`, `section` `l7x`, `next` the next
  section's id.

## Blueprint form

`unit7/blueprint.html`, registry `blueprint.form` `"unit6"` (`{"section": "l73", "next": "l74", "form": "unit6", "teks_rows":
{"C.10(A)": ["7.3.1"], "C.10(B)": ["7.3.1", "7.3.2", "7.3.3"]}}`): read as `"unit5"`, except that the deck line reads "Checkpoint".
Only numbers changed, six edits on six lines (brief 02 item 1; LF kept; md5 6013229bd76fc7beddf3df49e3642d74): in section `l73` the
deck line "Deck: 23 slides. Checkpoint 17 to 20, predictions revisited 21, CER exit ticket 21, self-rating 22." (the same old line in
the other lesson sections stays); the Slides cells of the objectives table (7.3.1 "6"; 7.3.2 "7 to 10", unchanged; 7.3.3 "11 to 13";
the objective wording stays); the matrix rows "C.10(A) pressure from collisions": "Deck 7.3, slide 6;" and "C.10(B) pressure and
volume": "Deck 7.3, slides 6 to 13"; and the unit-wide sentence (above). No xcheck change: the two rows that name Deck 7.3 equal the
union of their objectives' slides (C.10(A): 7.3.1 → 6; C.10(B): 7.3.1 to 7.3.3 → 6 to 13), and their objectives cells name them. Slide
22's review lines name the same ranges. The blueprint prints no check count or period split: xcheck asserts those against the registry
and the deck (104 of 104). The dry run for `l73` is the README's 7.3 example.
