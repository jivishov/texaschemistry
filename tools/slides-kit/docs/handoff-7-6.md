# Unit 7 deck 7.6: handoff

**Deck.** `unit7/slides-7-6.html`, Lesson 7.6 Dalton's law of partial pressures (TEKS C.10(C)): 24 slides, 156 frames, 9 checks
(slides 6, 7, 8, 9, 10, 11, 14, 15 and 16, answer letters B, C, A, C, B, A, C, A, B) and 3 Predict-now questions on slide 4 (A, C, B;
revisited on slide 22); one and a half periods: period 1 = slides 1 to 12 (40.5 min), period 2 = 13 to 24 (41.75 min; the missions
fill the rest), per-slide minutes in `parts/lessons/7-6/budget.json` (period 1: 0.5, 2.5, 3.5, 2, 2.5, 4, 4.25, 4.75, 4.25, 5, 3.75,
3.5; period 2: 2.5, 5, 4.5, 4.5, 7.5, 1, 3.25, 3.25, 3.25, 5.5, 1, 0.5). Built by `python3 build.py 7 6` from `parts/shared/` and
`parts/lessons/7-6/` (markers `01-head-76`, `css-76`, `02-runtime`, `02b-shared`, `sims-76`, `slides-76`);
audited by `python3 suite.py 7 6 --theme both` (add `--matrix` once per workshop). Step 02's run with it, on md5
c0ae62169b880bb80a89c7ba9aa79f77 (338,565 bytes, 2,872 lines): 23 of 23 audit runs pass in both themes, xcheck 90 of 90, the zoom
matrix 0 fails in 2,652 measured states a theme, layout overlap 0 with no baseline, chem 195 checks in each theme
(`workshop/artifacts/02/`). The rejected older deck is `unit7/old-slides/slides-7-6.html` and was never read (nor hashed). 7.6 starts
from `docs/handoff-7-1.md` (the engine, the color code, the bench, the routines) and `docs/handoff-7-4.md` (the copied engine, the
chips, the side-column rule, the flask and bath drawings) and copies what it uses; lessons never import each other.

**Running it and the clicker map.** Exactly as `docs/handoff-4-1-4-2.md` ("Run a deck", "Clicker map"): the same runtime and keys.
In 7.6 the timers are on slides 3 (60 s, frame 7: the launch's starter "I think ____ of the gas is hydrogen, because ____." with its
bank "all, most, water vapor, mixture"), 10 (45 s, frame 4: "On your own", the helium's mole fraction in one balloon), 12 (90 s,
frame 7: the summary's Write card, bank "mole fraction, moles, mass, one third"), 13 (90 s, frame 1: the warm-up, "Answer in your
notebook." with three frames and the bank "4, 0.25, 0.7808, add, multiply"; the start of period 2), 17 (3 min, frame 10: the you do's
Write card with its frames and the units bank "kPa, L, K, mol, g"), 19 to 21 (30, 60 and 90 s on frames 1, 2 and 3 of each: think,
talk, write) and 22 (3 min, frame 4: the CER exit ticket). `chem.js` checks all fifteen.

**Animations** (`parts/lessons/7-6/sims.html`): eight animations, 33 stages on 12 hosts. Only the mixture box is a particle model (on
7.1's engine); the other seven are scripted drawings whose stage parameters tween with the runtime's cubic ease and end at rest. The
deck places all 33 stages, 34 placements (`chem.js`: every stage placed, the stage order per host, the hosts the plan's).

| Animation | Stages | Slides (hosts) |
|---|---|---|
| throw (3) | still, one, two (the hook, no numbers and no text: two friends, two buckets of balls, a garage door; balls 64 px; one: three tennis balls 1.5 s apart; two: the same three and two rubber balls between them, no two balls ever meet; 4.5 s each) | 2 (`s02-sim`) |
| tube (8) | wide: start, fizz, level; narrow: full, matched, bar; matched, w30, y18 (hydrogen collected over water, the reading's `U2.overWaterSim`, flat) | 3 (`s03-sim`: start, fizz, level), 16 (`s16-sim`: full, matched, bar), 17 (`s17-sim`: matched, w30, y18) |
| mix (7) | mix/still, mix, mix/bar, ar/still, ar; sum/still, sum (the mixture box) | 6 (`s06-sim`), 12 (`s12-sim`: sum/still, sum) |
| alone (4) | n2, o2, both, we1 (three boxes of one size and temperature: nitrogen alone, oxygen alone, both together, each with its bar) | 7 (`s07-sim`: n2, o2, both), 8 (`s08-sim`: both, we1) |
| share (3) | n, x, p (the mole fraction: a flask of 6 helium and 2 argon, the strip of four cells, the stacked bar) | 9 (`s09-sim`) |
| mass (3) | grams, moles, x (equal masses of helium and argon on a balance, the tallies of moles, one balloon) | 10 (`s10-sim`) |
| air (3) | sea, peak, reef (dry air's partial pressures at the coast, on Guadalupe Peak and 18 m under the Gulf) | 14 (`s14-sim`) |
| vapor (2) | v22, v30 (water vapor over water in a closed space) | 15 (`s15-sim`) |

The four live stages: mix, mix/bar, ar and sum. The scripted moves (plan section 4's times): throw one and two 4.5 s; tube fizz 3.0 s;
level, matched, w30 and y18 1.5 s; mass x 1.5 s; vapor v30 1.5 s; the bar, the share's x and p, the mass's moles, alone's we1 and the
fades 0.7 s; the air's peak 0.7 s and reef 0.9 s. A readout shows dashes ("V = --.- mL") while its picture moves.

## The mixture box: 7.1's `pbox`, two and three gases

**The copy.** `pbox`, `chainRun`, `ease`, `engine()` and `liveSim()` are copied from `parts/lessons/7-1/sims.html` byte for byte between
the markers `/*PBOX-BEGIN*/` and `/*PBOX-END*/` (9,134 bytes, md5 `9f563da26a677198386a9cfd90b27c78`, identical to 7.1's slice and to
7.4's; the assembler that wrote `sims-76` and `scratch-check.js` both assert it). Its error strings still say "sims-71": that is the
copy, not a slip. 7.1's handoff ("The `pbox` engine: the contract for 7.2 to 7.6") is the contract: event-driven elastic discs at the
drawn size, seeded starts (mulberry32), rest stages that draw the seeded start exactly, the 0.8 s ramp from rest, whole sub-steps of
1/120 s, a gap over 0.25 s counted as no time, the reduced-motion snapshot run from the seed.

**What 7.6 adds, outside the markers** (`MB`, `MXM` between `/*PBOX-END*/` and `/*MODELS-END*/`, and the `mix` drawing):
- **Three species in one box** at 7.1's gasBox geometry: 12 × 6.2 nm at 66 px per nm (792 × 409.2 px), 4 px `--ink` walls, discs at
  2.75 times the kinetic diameters (nitrogen 66.1 px, oxygen 62.8 px, argon 61.7 px, the smallest), 300 K. Counts: `mix` 9 N₂ + 3 O₂
  (area 12.4%), `ar` and `sum` 9 + 3 + 5 Ar (17.0%). Seeds: mix 7, ar 19, sum 31. `mix` → `mix/bar` keeps the same box (no restart).
- **The tallies.** Every wall hit is kept for 7.1's marks (`B.hits`) and counted per species (`B.nh`, `B.tally`) for the bench; the box
  prints no pressure and no hit count (plan call 8). Hits per second per nm of wall over 20 s (bench, nothing asserted): mix N₂ 0.262,
  O₂ 0.069; ar N₂ 0.301, O₂ 0.073, Ar 0.133.
- **The bars** (slide 6, mix/bar, ar/still, ar): one per gas, side by side on one baseline right of the box, in the species color with
  a 2 px `--ink` edge, 70 px wide, 24 px a particle (so 9, 3 and 5 particles), the count above (`--e`) and the name under it, the title
  "each gas's own push"; no kPa. The nitrogen and oxygen bars keep their heights when the argon comes in.
- **The thermostat's time constant, 0.03 s** (`MB.tau`, passed as a parameter to the copied `pbox.thermo`; 7.1 passes 0.25 s for its
  mixture box and 1 or 3 s elsewhere; plan section 4 said 1 s). With 1 s the three oxygen discs wandered about 25% above their rms
  target in 1 s windows, past the 320 px/s cap and the 5% temperature window. With 0.03 s the temperature stays within 0.29% of 300 K
  in every 1 s window (mix; mix/bar 0.2%, ar 0.06%, sum 0.07%). The engine's bytes are unchanged (report 01, deviation 1).

**Speeds and slowdown** (bench, 60 s per live stage at 60 frames a second, 3,750 paints):

| Stage | Box nm (px) | px/nm | Factor | Particles (area) | Discs | rms on screen, target (largest 1 s window) | Slowdown |
|---|---|---|---|---|---|---|---|
| mix, mix/bar | 12 × 6.2 (792 × 409.2) | 66 | 2.75 | 9 N₂ + 3 O₂ (12.4%) | 66.1, 62.8 px | N₂ 310.1 (313.0), O₂ 290.1 (301.2) px/s | about 110 billion |
| ar, sum | 12 × 6.2 (792 × 409.2) | 66 | 2.75 | 9 + 3 + 5 Ar (17.0%) | and 61.7 px | and Ar 259.7 (264.7) px/s | about 110 billion |

One slowdown, set by nitrogen at 300 K (the fastest of the three): 113.71 billion exact, rounded to two figures (110 billion) and used
as rounded, so nitrogen's screen rms is 310.1 px/s (cap 320). The caption prints it ("A model, slowed about 110 billion times, in a box
12 nm long. Particles drawn 2.75 times their real size, and closer than in air. Colors are a code."). Least gap 0 px on every run;
nothing outside the box; openings from rest 0.35, 0.37 and 0.40 px at 150 ms; `mix` → `mix/bar` without a jump (0.88 times the steady
step). The marks: 7.5 px or more from every disc, 3.5 px outside the walls; 10.6 to 16.2 seen at a time.

## The models and the numbers

Every kelvin, partial pressure, mole fraction, mole count, air value, vapor pressure, tube volume, band height, disc count and slowdown
is computed in `sims-76` from the lesson sheet's data (`workshop/lessons/7-6.md`, "Data the deck may use") and the reading's constants;
only the givens and the constants are typed in. K = °C + 273.15; R = 8.314 L·kPa/(mol·K) in every worked example (the reading's);
CODATA's 8.314 462 618 only for the model's speeds. `MIX` (P = nRT/V, totals, X = n/n_total, X × P_total, moles from grams) is the base.

**The tube** (`TUBE`, slides 3, 16 and 17). The reading's collection model (`U2.overWaterSim.at(t, matched, 99.2)`): 0.0500 g of
magnesium (n_H₂ = 0.0500 ÷ 24.305 = 0.0020572 mol), the barometer 99.2 kPa, the levels matched; P_H₂ = 99.2 − P_H₂O(t); V = nRT/P_H₂
to three figures: 51.3 mL at 18 °C (you do), 52.3 mL at 22 °C (I do), 54.6 mL at 30 °C (we do). `TUBE.at` equals the reading's own
`U2.overWaterSim.at` in its page to 1e-9 (`chem.js`), also at 26 °C (53.4 mL, not used in the deck). The worked answers: I do P_H₂ =
96.56 kPa, n = 0.002058 mol (0.002114 mol with the barometer's 99.2 kPa, 2.7% too much); we do P_H₂ = 94.95 kPa, n = 0.002057 mol; you do P_H₂ = 97.14 kPa,
n = 0.002059 mol, 0.0500 g (step 02, R1: every place that quotes the you do's moles says 0.002059).
- **Two layouts**, set by the stage. Wide (start, fizz and level, slide 3; drawn 1,440 px wide): the flask of hydrochloric acid (body 165 px, neck 52 px) with its ribbon
  and its chip "0.0500 g Mg", the stopper, the delivery tube (8 px `--muted`), the trough, the inverted tube (80 px wide, 4 px `--ink`,
  4.2 px a mL, marks every 10 mL from the closed end, labels at 20, 40 and 60 mL), the chips "water: 22 °C" and "barometer: 99.2 kPa".
  Narrow (full, matched, bar, w30 and y18, slides 16 and 17, in rooms of 717 px or less; 4.4 px a mL): the trough, the tube and its marks, the delivery tube coming in from the
  room's left edge above the trough's rim, the chips under the trough and, on bar, the stacked bar right of the trough.
- **The geometry** (step 02, R2; `scratch-check.js` asserts each rule on every tube stage from `meta().cur.geo`): the delivery tube
  starts 22 px inside the flask's neck, rises through the stopper and bends 40 px above it, outside the flask; it passes over the
  trough's rim (the wide run about 245 px above it, the narrow entry 22 px above it), goes down inside the trough 24 px (wide) or 20 px (narrow) from its
  wall, runs along the floor 18 px above it, passes under the inverted tube's mouth (12 px or more) and rises through the mouth to 24 px below
  the outside water line, inside the tube; it meets no glass (6 px or more between centre lines and glass, past half-widths); the
  tube's mouth is under the water surface on every stage (39.5 to 108.7 px); its scale counts 20, 40, 60 mL down from the closed end;
  the tube's gas and water are clipped to its chamfered outline.
- **The stages.** start: the tube full of water. fizz (3.0 s): bubbles from the ribbon through the neck, the delivery tube and up into
  the tube; the gas pushes the water down; the ribbon shrinks away; the water inside ends 60 px higher than outside. level and matched
  (1.5 s): the tube lowered until the levels meet; the dashed `--muted` line and "levels matched"; "V = 52.3 mL". full: the levels 60 px
  apart (schematic) with the bracket "levels not matched", no volume. bar (0.7 s): the stacked bar, 0 to 100 kPa (380 px for 99.2 kPa),
  the hydrogen band (`#e8e8e8`, 369.87 px) and the water-vapor band (`#4fc3dc`, 10.13 px, to scale) between 2 px edges in `--vring`, each
  named with its value ("water vapor 2.645 kPa", "hydrogen 96.6 kPa"), the total "99.2 kPa" on top. w30 and y18 (1.5 s): the water's
  temperature at once, the gas to the model's volume, the levels kept matched. Badge "Simulation only."

**Water's vapor pressure** (`VP`, `VPM`). The reading's `VP` (NIST Chemistry WebBook, SRD 69, IAPWS-95), whole degrees 15 to 30 °C;
printed to four figures: 2.065 kPa at 18 °C, 2.645 at 22, 3.364 at 26, 4.247 at 30 (slide 15's table, and the reading's
`U2.gas.vaporAt` gives the same). A temperature without a row throws.

**The vapor sketch** (`vapor`, slide 15). A closed gas space (300 px tall, 640 px wide or as wide as the room allows up to 820 px) over
100 px of water; water-vapor discs 64 px at seeded places, their number proportional to the vapor pressure: 2.645 kPa ÷ 5 a disc, so 5
at 22 °C and round(4.247 ÷ 0.529) = 8 at 30 °C; v30 (1.5 s): three more rise from the surface; the arrows "leave" and "return"; the chip
"water: 22 °C" then "water: 30 °C". Only the water vapor is drawn, not the hydrogen (the caption says so).

**Air** (`AIR`, `AIRM`, slides 11 and 14). The reading's `AIR` (NASA Goddard, Earth Fact Sheet, 2024): N₂ 78.08%, O₂ 20.95%, Ar
0.934%, CO₂ 0.042% by volume; the mole fraction is the percent ÷ 100. The three places: sea level 101.325 kPa (the U.S. Standard
Atmosphere); Guadalupe Peak, 2,667 m, 73.14 kPa (the reading's `ATM(2667)`, 73.139 kPa); the West Flower Garden Bank's reef cap, 18 m
down: 101.325 kPa + 1025 kg/m³ × 9.80665 m/s² × 18 m = 282.26 kPa (the reading's `SEA`). Oxygen: 21.23, 15.32 and 59.13 kPa. The
`air` drawing: horizontal stacked bars on one axis, 0 to 300 kPa at 3.3 px a kPa; nitrogen and oxygen in the species colors, argon and
carbon dioxide to scale with no outline (too thin to see; the caption says so); the chip "O₂ mole fraction: 0.2095".

**The sketches** (not to scale; the captions say so). `alone` (slides 7, 8): boxes 7 × 7 nm at 50 px per nm (350 × 350 px), discs 3.5
times their kinetic diameters with 40 px `--ink` motion tails, 6 nitrogen and 2 oxygen, each box's 60 px bar on one scale (43.75 px a
particle), box 3's bar the two stacked, short `--muted` ticks at its band edges; we1: 0.150 mol · 74.4 kPa, 0.0500 mol · 24.8 kPa,
0.200 mol · 99.2 kPa (5.00 L, 25 °C). `share` (slide 9): we2's 0.0300 mol helium and 0.0100 mol argon in 2.00 L at 25 °C, 49.58 kPa
(49.576 in the working), X 0.750 and 0.250, 37.18 and 12.39 kPa. `mass` (slide 10): 4.00 g of each, 0.99925 and 0.10013 mol (10 and 1
discs, 0.1 mol a disc), X_He = 0.9089.

**`facts.js` and the reading.** `facts.js` reads the reading's own `SP`, `ATM`, `VP`, `AIR` and `SEA` from `unit7/reading-7-6.html` and
recomputes every number independently (the kelvins, the worked examples, air at the three places, the vapor and the tube at 18, 22, 26
and 30 °C, the box's slowdown and speeds), with decimal rounding on printed digits. `chem.js` (195 checks) checks every printed and drawn
number against it (72 lines), then runs the reading's own functions in its page: `U2.overWaterSim.at` (51.3, 52.3, 53.4, 54.6 mL; P_H₂
97.13527, 96.55466, 95.83611, 94.95303 kPa; n 0.0020586, 0.0020579, 0.0020576, 0.0020570 mol), `U2.gas.vaporAt` (2.06473, 2.64534,
3.36389, 4.24697 kPa), `ATM` through `U2.U7.atm` (73.139 kPa), and the worked examples' `data-ans` (we2 49.58, we3 37.18, we5 12.39,
we6 0.9089, we8 15.32, we9 59.13, we11 0.002058, we12 0.05002). There was no disagreement. The bench runs the same stage table through
`meta()` that `chem.js` runs on the deck.

## The Unit 7 color code (7.1's, with water vapor)

Slide 5's legend prints 7.1's entries word for word with 7.1's swatches ("pressure (P)", "temperature (T)", "particles (number, speed,
energy)", "gas particle (color = which gas)") and 7.6's two ("moles (amount)", "grams (mass)"); the ethanol swatch with its ring is
7.1's (`chem.js` asserts the markup identical). The tokens are 7.1's (`--temp` and `--water` lesson tokens and `--e`'s dark rule,
copied into `css-76`) plus one lesson token of step 02, `--vring`:

| Token | Light | Dark | 7.6 uses |
|---|---|---|---|
| `--an` (pressure) | `#2b55b8` | `#8fb3ff` | the wall-hit marks, every pressure value or unit on canvas ("74.4 kPa", "49.58 kPa in all", "2.645 kPa", "O₂ 21.23 kPa of 101.325 kPa"), the barometer chip, the tables' kPa column |
| `--temp` (temperature) | `#b05500` | `#ff9a52` | the water's chips ("water: 22 °C") |
| `--e` (particles) | `#7a2fc0` | `#cc99ff` | the counts above slide 6's bars (9, 3, 5) |
| `--accent` (amount) | `#0b5951` | `#73c7b4` | the mole chips ("0.0300 mol helium", "0.99925 mol"), the mole fractions (X_He = 0.750, "O₂ mole fraction: 0.2095"), the slide 11 table's mole fractions |
| `--warm` (mass) | `#835811` | `#e6bd6c` | the gram chips ("4.00 g helium", "0.0500 g Mg") |
| `--ink` | `#1b302e` | `#e8f0ec` | every box, flask, trough, tube, jar and balloon outlined 4 px; every disc's 3 px outline; labels; the volume readout |
| `--vring` (step 02) | `--ink` (`#1b302e`) | the dark `--slide` (`#111a18`) | the water vapor's inner ring (the vapor sketch, slide 5's icon) and the tube bar's band edges |
| `--muted` | `#4b5c57` | `#a9bab3` | the delivery tube, the dashed level line, bar 3's ticks, leaders, the captions |
| `--water` | `#dbe7ec` | `#27414a` | the trough's, the flask's and the vapor sketch's water |
| species (`SP`, the reading's) | N₂ `#3050f8`, O₂ `#ff3020`, Ar `#9a5bd8`, He `#e8912d`, H₂ `#e8e8e8`, CO₂ `#8c8c8c` | the same | the discs (3 px `--ink` outline), the bars and bands |
| water vapor (7.6's) | `#4fc3dc` with an inner ring | the same | the vapor discs, slide 5's icon, the bar's vapor band |

**Water vapor's cyan and its ring** (plan calls 14 and 16). `#4fc3dc` is not a species of `SP`; it carries an inner ring so the disc
reads as water vapor without its color. CIEDE2000 distances: light against `--an` 40.4, `--accent` 40.7, nitrogen 38.6; dark 19.9,
16.2 and 38.6. The ring was `--ink` in step 01: 6.74 : 1 on the cyan in light but 1.78 : 1 in dark (and the hydrogen band's `--ink`
edges 1.06 : 1 in dark). Step 02 draws both in `--vring`: `--ink` in light (unchanged, 6.74 and 11.36), the dark `--slide` in dark
(8.59 and 14.47). Where the hydrogen band meets the vapor band the one edge separates them (dark: 14.47 on the hydrogen side, 8.59 on
the vapor side). The thin bands are drawn to scale (plan call 16): the vapor band 10.13 px of 380, argon and carbon dioxide on slide 14
too thin to see, as the captions say.

Contrast, measured on the final deck in both themes (`workshop/artifacts/02/contrast.txt`, step 02; WCAG; text 4.5 : 1, shapes and
strokes 3 : 1 or an outline that does). Light / dark:
- Text: no item under 4.5 in either theme. The DOM sweep of every frame (1,711 items a theme): lowest 5.07 / 6.96 (slide 5's white "T"
  on its `--temp` badge; slide 23's `--muted` "Review:" lines). Canvas labels: lowest the `--temp` chip 4.60 / 6.59; values `--an` on
  the panel 6.73 / 7.99; counts `--e` 6.95 / 7.60; amounts `--accent` 8.13 / 8.38. Picked options: wrong 11.55 / 13.12 (border 6.11 /
  7.17), right 11.60 / 12.19 (border 6.17 / 8.60), Predict now 8.04 / 8.91.
- Strokes: every `--ink` outline 11.04 / 9.33 or more (13.80 / 14.38 on the panel); the vapor ring and band edges as above; wall-hit
  marks 6.73 / 7.99; the dashed level line and ticks `--muted` 7.02 / 8.23.
- Reported fills, carried by their outlines: N₂ on the panel 5.74 / 2.88, O₂ 3.66 / 4.52, Ar 4.28 / 3.86, He 2.44 / 6.76, water vapor
  2.05 / 8.08, hydrogen 1.21 / 13.61, `--water` on `--card` 1.26 / 1.44 (inside the `--ink` glass), `--metal` 4.97 / 7.69.
- Under 3 : 1 and not carried by an outline: `--line` (light `#c6d2cc`, dark `#3a4a45`) on the panel 1.54 / 1.78, used for the
  panel's own border, the throw's bucket fill and door panels (inside `--ink` outlines) and slide 7's dashed outlines of the boxes not
  yet filled (plan section 4's "dashed --line outline"; see Known limitations).

## Animations, stages and the bench

**Motion rules.** Every stage that moves opens at rest on its own frame and moves on the next press; a picture covered by a card or a
check keeps its state (slide 6's live box resumes where it was after the rule card, the check and its answer: 0.00 px between the last
paint before and the first after, `chem.js`, motion on). Every scripted move starts within 0.5 px of the drawn state at 150 ms, has eased
ends (fizz: 1.4 and 2.2 px/s against a mean of 73.2), and is at rest when it ends (the throw's paints stop at 4,526 and 4,530 ms of
4,500).

**The bench** (`parts/lessons/7-6/gen_scratch.py` → `scratch.html`; `python3 build.py 7 6 --scratch --out <scratch>/scratch76.html`;
never in a repo deck): 34 scratch slides, one per stage in the room the deck gives it, plus `matched` in its second room (slide 17's
example column). `DECK=<bench> OUT=<folder> node parts/lessons/7-6/scratch-check.js`: 405 assertions, all PASS (step 02, both themes;
330 in step 01; step 02 added the dark bar and ring tests and the 72 geometry assertions of R2, eight on each of the nine tube
instances). It checks every stage's `meta()` against `facts.js`, labels 36 px, shapes 60 px, no canvas text cut, the 12 px panel
margin, the layout in its room (the tube's wide layout within 1,472 px and its narrow one within 760 px), both themes' contrast and the
`--vring` strokes, the reduced-motion snapshots, and every live stage for 60 s with motion on (least gap, the box, the rms in every 1 s
window, the temperature, the marks' clearances). The bench suite (`suite.py 7 6 --deck <bench> --only walk,back,fonts,layout,zoom
--theme both`) passes walk (34 states), back, fonts, zoom (124 zoomed states, min fill 64%) and layout (0 overlaps) in both themes;
extras by hand (Known limitations). The test clock is 7.1's: `clock.install` then `pauseAt`, so only `runFor` moves time.

**The end-state sheets** (`workshop/artifacts/02/sheets/endstates-light.jpg` and `endstates-dark.jpg`, step 02): the 35 frames where a
host enters a stage, at the end state reduced motion gives. The walk audit waits 1,100 ms after each press, so its contact sheets
catch an ease near its start (slide 3's fizz, slide 17's w30); these sheets show where each move ends. The bench sheets of step 01 are
`workshop/artifacts/01/bench/bench-sheet-1.jpg` to `-3.jpg`.

## Readability, checks and answers

**Answer letters** (plan section 5): B, C, A, C, B, A on slides 6 to 11 and C, A, B on slides 14, 15, 16 (never three times in a row);
Predict now A, C, B (Q1 "Air is mostly nitrogen, oxygen and argon. How do they share its pressure?", Q2 "On top of Guadalupe Peak, what
share of the air is oxygen?", Q3 "Hydrogen is collected over cool water and over warm water. Over which is there more water vapor in
the tube?"), each answer back on slide 22 with its reason and "Hands up if you predicted this.". `click` grades the 9 checks and the 3
Predict-now questions (47 assertions). Option layouts: one row on slides 6, 8, 9 and 16; stacked on slides 4, 7, 10, 11, 14 and 15.

**Checks stand alone** (7.1's rule): a check frame shows the check alone; the answer frame marks the right option with its answer line;
the answer's picture comes after it. `chem.js` asserts that no prediction's outcome is on the canvas, in the DOM or in the footer cue
before its frame (8 predictions; slide 3's fizz cue reads "the hydrogen", since its line's own words would name the outcome).

**The 35-word gate** (at most 35 words of prose visible a frame; no sentence over 14 words): slides 7, 14, 15 and 19 stand at 35. The
cuts (report 01, accepted in review 01 and at the gate; the meaning and every bank word kept):
- Slide 7's answer line: "C. The wall feels every hit: the pushes add." (the right option's feedback keeps the plan's whole line).
- Slides 19 to 21: the self-check criteria on screen as short questions; the full criteria in the notes.
- Slide 19's read frame: "Read the question. Do ideal gas particles pull or push each other?"
- Slide 17's answer frame: the you do's "Show each step with its units." steps back with the work card.
- Slide 12's review row 3: "X_A = n_A/n_total = P_A/P_total. Moles, not mass."
- Slide 15's feedback C: the bank's line in two sentences.
- Canvas text: 100 distinct texts and sub-unit labels, every sentence 14 words or fewer (`workshop/artifacts/01/tables/canvas-sentences.md`).

**No forbidden words**: no "STP", "effusion", "Graham" or ellipsis anywhere, notes included; "dissolve" only on slide 15 (`chem.js`);
every kelvin without a degree sign. The footers are one line each on every frame in both themes (step 02: slide 2's reference is
"Hook · Reading §7.6.1").

**Zoom.** Every animation host is a zoom unit on every frame that shows it (58 host-frames), with 6.6's crop rule (`fitCrops`, copied
through 7.1); `chem.js` checks every crop against every label's glyphs on every frame. `zoomchecks.js` adds 13 checks to the audit's 2
(each host's sub-units, the covers, slide 5's targets, word cards and legend, slide 11's rows, slide 15's rows and source line, slide
12's box, rows, thread and Write card, the warm-up rows, slide 17's steps and phases, the captions, the side cards, rules, routines and
checks). The audit: 553 zoomed states over 156 frames in each theme (re-flow 343, transform 210), min fill 63%, 17 Back tests. The matrix (12 viewport and
scale combinations, 221 states each) 2,652 states a theme, 0 fails (`workshop/artifacts/02/zoom-matrix.txt`).

## Known limitations

(Review 01 and the gate accepted the deck with two remarks, R1 and R2, handled in step 02; 7.1's limitations also apply.)
- **Short zoom units out of the cycle** (accepted by the teacher): the tube's one-badge caption ("Simulation only.") on slides 16 and 17
  and slide 22's three-step rail (Read, Write, Sample) cannot reach 60% fill at the 2.2 × ceiling; they are `data-zoom="none"` (6.2's
  precedent). Slide 15's vapor-pressure card is `data-zoom="none"` so its four rows and source line zoom one by one.
- **Table rows only as zoom units**: the runtime makes each `tbody tr` of a `.tbl` a unit and has no column unit (7.4's limitation).
- **The zoom audit measures boxes, not text**: a line joined by no-break spaces can run past a re-flowed clone unseen. A scratch check
  (`zclip.js`, step 01) found slide 10's caption rows; they now break only after "=" (0 of 553 states after the fix). A kit session is
  adding a text-overflow check to the audit.
- **The thin bands** (plan call 16): the vapor band is 10.13 px of the 380 px bar, argon (0.934%) and carbon dioxide (0.042%) on slide
  14 are too thin to see; the captions say so, and the values are printed.
- **`--line` strokes under 3 : 1** (step 02, item 5): slide 7's dashed outlines of the boxes not yet filled are `--line` (1.54 / 1.78
  on the panel), as plan section 4 asks; a box's size also shows by the filled boxes beside it and the caption ("the same size"). A
  `--muted` dash (7.02 / 8.23) would reach 3 : 1; not changed without a ruling (report 02, open question).
- **The water's surface** is the fill's own edge (`--water` on the panel 1.26 / 1.44); where the levels matter the dashed `--muted` line
  or the `--ink` bracket marks them.
- **The reading's 26 °C model** (53.4 mL) agrees with `facts.js` but is not used; slide 16's check uses only the bank's 3.364 kPa.
- **The bench extras run by hand**: the registry's `extras_cfg` names deck ids that the 34-slide bench does not have. Run by hand with
  `{"hash":"#14.0","canvas":"#x14-sim canvas","block":"x15-b12","slides":34}`: PASS. The deck's own `extras` passes.
- **The dark-only suite and xcheck**: xcheck reads `<out>/walk-light.json`, so `suite.py 7 6 --theme dark` alone fails xcheck with
  `ENOENT` on `<out>/walk-light.json` (7.1's limitation, the suite's); step 02's dark run passed the other 16 audits. Run dark with `--theme both`.
- The walk audit's shots catch eases near their start; the settled states are checked by layout (reduced motion), chem, zoom, the bench
  and the end-state sheets.
- **The teacher's small-screen rule** (phone and tablet cells of the zoom matrix and the layout audits do not count; never make the
  projected slide worse for them): the matrix's viewports are tablet 1024 × 768, laptop 1366 × 768 and 1536 × 864, projector
  1920 × 1080 (no phone size); step 02's run had no fail in any cell, so nothing is waived.

## For the next work (the case file and Unit 8)

- Slide 24's line: "Then the case file: Gas for the reef survey. Next unit: Unit 8, Solutions and Solubility."; the three mission
  cards Gas in the tube (4 tasks), Mixtures (4 cases), Up a mountain and under the Gulf (3 cases).
- **Reuse, by copy, never import.** The tube model (`TUBE`, `VP`, `VPM`, the `tube` drawing in both layouts with its geometry rules),
  the air model (`AIR`, `AIRM`, the three places, the `air` bars), the mixture box (`MB`, `MXM`, the per-species tallies and bars) and
  `MIX` are lesson code in `parts/lessons/7-6/sims.html` with their checks in `facts.js`, `chem.js` and `scratch-check.js`. A later deck
  copies them into its own `sims.html` and checks them against its reading's own functions, as `chem.js` does here; `pbox` itself is
  7.1's block, the same bytes in 7.1, 7.4 and 7.6.
- **The blueprint's shared lines list 7.6** (step 02 edits g and h): the package line "(26 in Lesson 7.1, 23 in Lesson 7.2, 25 in
  Lesson 7.4, 24 in Lesson 7.6)" and the unit-wide sentence "(slide 4 in decks 7.1, 7.2, 7.3, 7.4 and 7.6) are revisited on slide 19
  (slide 24 in deck 7.1, slide 21 in decks 7.2 and 7.3, slide 23 in deck 7.4, slide 22 in deck 7.6)". The 7.5 entries are 7.5's
  workshop's; the merge joins them.
- Unit 7 decks use the `unit6` xcheck form; 7.6's `next` is `case`, the case-file section.

## Blueprint form

`unit7/blueprint.html`, registry `blueprint.form` `"unit6"` (`{"section": "l76", "next": "case", "form": "unit6", "teks_rows":
{"C.10(C)": ["7.6.1", "7.6.2", "7.6.3"]}}`), as 7.1's and 7.4's. Only numbers changed, eight edits on eight lines (brief 02 item 3;
`git diff --numstat` 8 8; LF kept; md5 6f1572e162695a6028881e37340dc61b; `workshop/artifacts/02/blueprint-edits.diff`): in section
`l76` the deck line "Deck: 24 slides. Checkpoint 18 to 21, predictions revisited 22, CER exit ticket 22, self-rating 23." (the same old
line in the other lesson sections stays); the Slides cells of the objectives table (7.6.1 "6 to 8, 11"; 7.6.2 "9 to 11, 14"; 7.6.3 "15
to 17"; the objective wording stays); the matrix rows C.10(C) ("Deck 7.6, slides 6 to 11, 14 to 17") and C.9(C), its 7.6 entry only
("Deck 7.6, slide 17"); the package line and the unit-wide sentence (above). No xcheck change: the C.10(C) row's 7.6 slides equal the
union of 7.6.1 to 7.6.3, and its objectives cell ("§7.6.1 to §7.6.3") names them; slide 23's review lines name the same ranges; the
C.9(C) row is not in the registry's `teks_rows`, so xcheck does not read it. The blueprint prints no check count or period split: xcheck
asserts those against the registry and the deck (90 of 90). The dry run for `l76` is the README's 7.6 example.
