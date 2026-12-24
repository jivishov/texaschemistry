# Unit 7 deck 7.4: handoff

**Deck.** `unit7/slides-7-4.html`, Lesson 7.4 Temperature: Charles's and Gay-Lussac's laws (TEKS C.10(A) and C.10(B)): 25 slides, 179
frames, 8 checks (slides 6, 7, 9, 10, 11, 12, 16 and 17, answer letters B, C, A, B, C, A, C, B) and 3 Predict-now questions on slide 4
(C, A, B; revisited on slide 23); one and a half periods: period 1 = slides 1 to 14 (43.75 min), period 2 = 15 to 25 (37.5 min; the
missions fill the rest, about 10 min), per-slide minutes in `parts/lessons/7-4/budget.json` (period 1: 0.5, 2.25, 3.25, 2, 2.5, 4.25,
3.5, 3.25, 4.75, 3.5, 3.5, 4, 4, 2.5; period 2: 2.5, 4.5, 5.5, 7.25, 1, 3.25, 3.25, 3.25, 5.5, 1, 0.5). Built by
`python3 build.py 7 4` from `parts/shared/` and `parts/lessons/7-4/` (markers `01-head-74`, `css-74`, `02-runtime`, `02b-shared`, `sims-74`,
`slides-74`);
audited by `python3 suite.py 7 4 --theme both` (add `--matrix` once per workshop). Step 02's run with it, on md5
9acd0f50167c1a662c060628022ab23a (337,862 bytes, 2,945 lines): 23 of 23 audit runs pass in both themes, xcheck 103 of 103, the zoom
matrix 0 fails in 2,700 measured states a theme, layout overlap 0 with no baseline, chem 207 checks in each theme
(`workshop/artifacts/02/`). The rejected older deck is `unit7/old-slides/slides-7-4.html` and was never read (nor hashed). 7.4 is the
second rebuilt Unit 7 deck: it starts from `docs/handoff-7-1.md` (the engine, the color code, the bench, the routines) and copies what
it uses; 7.5 starts from this file and 7.1's.

**Running it and the clicker map.** Exactly as `docs/handoff-4-1-4-2.md` ("Run a deck", "Clicker map"): the same runtime and keys.
In 7.4 the timers are on slides 3 (60 s, frame 7: the launch's starter "I think the warning comes on because ____." with its bank
"cold, air inside, pressure, slower"), 15 (90 s, frame 1: the warm-up, "Answer in your notebook." with three frames and the bank
"295.15, doubles, Gay-Lussac's, Charles's, halves"; the start of period 2), 18 (4 min, frame 10: the you-do, "Show each step with its
units."), 20 to 22 (30, 60 and 90 s on frames 1, 2 and 3 of each: think, talk, write) and 23 (3 min, frame 4: the CER exit ticket).
`chem.js` checks all thirteen.

**Animations** (`parts/lessons/7-4/sims.html`): seven animations, 35 stages on 15 hosts. Only the heat box is a particle model (on
7.1's engine); the other six are scripted drawings whose stage parameters tween with the runtime's cubic ease and end at rest. The deck
places all 35 stages, 40 placements (`chem.js`: every stage placed, the stage order per host, the hosts the plan's).

| Animation | Stages | Slides (hosts) |
|---|---|---|
| bottle (3) | still, hot, ice (the hook, no numbers: a balloon on an empty bottle, 150 × 290 px; hot tap water and three steam wisps, the balloon stands up over 2.0 s; ice water and four 62 px cubes, it is pulled into the neck) | 2 (`s02-sim`) |
| norther (3) | pm, front, am (the launch: a street, a house, a car 480 px long, the clock chip in the sky, the dashboard inset with the lamp; the slate cloud band sweeps in over 2.5 s with four wind lines and "the norther"; frost and the lamp lit at 6 AM) | 3 (`s03-sim`) |
| heat (9) | free: f200/still, f200, f300, f400; rigid: r300/still, r300, r400; summary: sum/still, sum | 6, 7, 14 (`s06-sim`, `s07-sim`, `s14-sim`) |
| bath (8) | v22, v0, v50, v80 (the flask and balloon); p22, p0, p50, p80 (the steel bulb and the sensor) | 8 and 12 (`s08-sim`, `s12-sim`: v22, v0); 10 and 13 (`s10-sim`, `s13-sim`: p22, p80) |
| plot (6) | vC, vC/fit; three, three/az, three/K; pK | 8 (`s08-sim2`: vC, vC/fit), 9 (`s09-sim`), 10 (`s10-sim2`: pK) |
| soft (2) | start, move (we10's soft bag, 4.00 L at 100.0 kPa and 27 °C to 4.50 L at 80.0 kPa and −3 °C) | 16 (`s16-sim`) |
| tire (4) | pm35, night35, low29, thr30 (the tire night of the reading's `tireSim`) | 17 (`s17-sim`: pm35, night35, low29), 18 (`s18-sim`: pm35, thr30) |

The six live stages: heat f200, f300, f400, r300, r400 and sum. The scripted moves (plan section 4's times): bottle hot and ice 2.0 s,
norther front 2.5 s (am 0.7 s, a fade), a bath change 1.5 s, soft move 1.5 s, a tire night 3.0 s; the plot stages change at once.

## The heat box: 7.1's `pbox`, a free and a pinned piston

**The copy.** `pbox`, `chainRun`, `ease`, `engine()` and `liveSim()` are copied from `parts/lessons/7-1/sims.html` byte for byte between
the markers `/*PBOX-BEGIN*/ … /*PBOX-END*/` (9,134 bytes, identical; the assembler that wrote `sims-74` asserts it). Its error strings
still say "sims-71": that is the copy, not a slip. 7.1's handoff ("The `pbox` engine: the contract for 7.2 to 7.6") is the contract:
event-driven elastic discs at the drawn size, seeded starts (mulberry32), rest stages that draw the seeded start exactly, the 0.8 s
ramp from rest, whole sub-steps of 1/120 s, a gap over 0.25 s counted as no time, the reduced-motion snapshot run from the seed. Lessons
never import each other: a 7.5 deck copies the same block from 7.1 or 7.4 (they are the same bytes).

**What 7.4 adds, outside the markers** (`HB`, `HM` between `/*PBOX-END*/` and `/*MODELS-END*/`, and the `heat` drawing):
- **The eased thermostat.** A stage that changes the temperature eases the thermostat's target from the target of the moment to the
  stage's temperature over 3.0 s (`ease`), τ 0.1 s while it eases and 0.5 s after (7.1's Berendsen `pbox.thermo`, per sub-step). The
  temperature stays within 0.03% of its target (bench, every 1 s window).
- **The free piston (f200, f300, f400, sum)** is the engine's moving right wall (`xR`, `wv`; a disc that meets it leaves at 2w − v, as
  on 7.1's realGas wall): at every sub-step it is placed where the gas space is proportional to the eased kelvin target,
  `xOfT(T) = 12 nm × T ÷ 400 K` (6, 9 and 12 nm at 200, 300 and 400 K), so V ∝ T on screen. The piston is a 28 px plate (`--card2`,
  4 px `--ink`), no rod; the push arrow (`--ink`, 110 px, head 60 px) points in at its outer face.
- **The pinned piston (r300, r400)** stays at 9 nm: "pinned" above the plate and two 60 px pins through the walls.
- **Marks on a moving face.** 7.1's `MARK` (the 6 px `--an` arc, 64 px chord, opaque 0.6 s and fading over 0.6 s) on every wall the
  discs hit, the piston's face included; a face mark rides on the plate, drawn where the face is now (7.5 px inside the plate's
  edges). Clearances on every paint of the bench's
  60 s runs: 7.5 px from a disc, 3.5 px from the wall, 7.5 px from the face, 12.4 px from the panel (13.4 on `sum`); about 7 to 9 marks
  seen at a time.
- **The chips.** In a column right of the cylinder on slides 6 and 7 (the room is too low for a row above it): "walls: N K" (`--temp`,
  the thermostat's target, changed when an ease ends, so a press during an ease never prints a temperature between stages), "10
  molecules" (`--e`), "volume: N% of full" (`--ink`), and under them the legend "nitrogen" (the N₂ disc). Slide 14 has no chips: the
  legend at the left and one label, "free piston, pushed in by the air outside", right-aligned above the plate and the arrow.
- **The warming finishes behind a cover.** When a card or check covers the box during an ease and the picture comes back, the ease has
  run on: slide 6 frame 8 shows 400 K, 100% and the piston at 12 nm 0.3 s after the press (`chem.js`, motion on).

**The model's push, and why the box prints no pressure.** The discs are hard (60 px, 2.5 times nitrogen's kinetic diameter), so the
box is a dense hard-disc gas, not an ideal one: on the free path its area share falls from 17.5% (6 nm) to 8.7% (12 nm), and the push
on the walls per nm falls with it. The bench measures it over 20 s a stage (`scratch-check.js`, "push"): f400 ÷ f200 = 0.789 on all
walls (0.81 on the face); Henderson's equation of state for hard discs predicts about 0.81. On the pinned path the area share stays
11.7% and r400 ÷ r300 = 1.293 on all walls (1.357 on the face; the ideal ratio is 4/3). So the box shows the mechanism only (faster
discs, harder and more frequent hits as marks, the volume share) and prints no pressure and no hit count; the pressures and volumes the
class reads come from the bath model. No text in the deck says that the box holds one pressure.

**Sizes and slowdown** (bench, 60 s per live stage at 60 frames a second, 3,750 paints):

| Stage | Gas space nm (px) | px/nm | Factor | Particles (area) | Disc | rms on screen (max of 1 s windows) | Slowdown |
|---|---|---|---|---|---|---|---|
| f200 | 6 × 6.2 (396 × 409.2) | 66 | 2.5 | 10 N₂ (17.5%) | 60.06 px | 214.3 px/s | 130 billion |
| f300, r300, r400 | 9 × 6.2 (594 × 409.2) | 66 | 2.5 | 10 N₂ (11.7%) | 60.06 px | 262.4 (300 K), 303 (400 K) px/s | 130 billion |
| f400, sum | 12 × 6.2 (792 × 409.2) | 66 | 2.5 | 10 N₂ (8.7%) | 60.06 px | 303 px/s | 130 billion |

One slowdown for slides 6, 7 and 14, set by the fastest stage (400 K), so speeds compare across them; the caption prints it ("A model,
slowed about 130 billion times, in a cylinder 12 nm long. Particles drawn 2.5 times their real size, and closer than in air. Colors are
a code."). Least gap 0 px on every run; farthest outside the gas space 0.01 px. Seeds: free 5, rigid 13, sum 31.

## The models and the numbers

Every kelvin, reading, ratio, fit, crossing, gauge value, volume, trace and slowdown is computed in `sims-74` from the lesson sheet's
data (`workshop/lessons/7-4.md`, "Data the deck may use") and the reading's constants; only the givens and the constants are typed in.
`TEMP` (K = °C + 273.15; K = (°F − 32) × 5/9 + 273.15) and `GAS` (Charles's, Gay-Lussac's and the combined law, which throw on a
temperature not in kelvins or a pressure not absolute; `toAbs` and `toGauge` with the air's 14.7 psi) are the base of all four models.

**The baths** (`BATH`, slides 8, 10, 12 and 13). The reading's `U2.bathSim` constants, copied (`unit7/reading-7-4.html` lines 7304
and 7305): the baths ice 0 °C, room 22 °C, warm 50 °C, hot 80 °C; V₀ 300 mL and P₀ 101.3 kPa at 22 °C; the fixed scatter NV
[0.8, 0, −0.6, 0.5] mL and NP [0.3, 0, −0.2, 0.2] kPa (the reading's, not random). `DATA` = V₀ × K(t) ÷ K(22 °C) + NV, to 0.1:
278.4, 300.0, 327.9, 359.5 mL; P: 94.0, 101.3, 110.7, 121.4 kPa. The flask holds 250 mL; the balloon holds the rest, its drawn area
proportional to its volume (50.0 mL is 120 px across). A press to a new bath swaps the water's look at once, the balloon eases over
1.5 s, and the readout ("V = 300.0 mL", `--ink` chip) or the sensor's window (48 px `--an` digits) shows dashes ("V = ---.- mL",
"---.- kPa") for those 1.5 s, then the bath's reading. The model caption: "A model of a school lab. Each reading scatters a little."
with the badge "Simulation only."; on v80 and p80 "Hot water: the teacher handles it." under the tub.

**The plots** (`plot`, slides 8, 9, 10). Least squares (the reading's `line()`): the V line's slope 1.013 mL per °C ("about 1 mL") and
its zero crossing −274.4 °C ("zero near −274 °C"); the P line's crossing −274.3 °C, −1.2 K ("close to zero at 0 K"); P/T per bath
0.344, 0.343, 0.343, 0.344 kPa/K. `three`: the reading's three samples, 300, 200 and 100 mL at 22 °C (V ∝ K), meet at −273.15 °C,
the crossing ring and its label in `--temp`; `three/K` adds the kelvin axis (0 to 373.15 K under −273.15 to 100 °C). The fits are drawn
solid across the data and dashed (`--muted`) back to zero. The y axes are 473 px (V, P) and 403 px (`three`, with the kelvin row).

**The tire night** (`TIRE`, slides 17 and 18). The reading's `U2.tireSim` constants, copied (lines 7388 and 7389): the night 4 PM
75 °F, 6 PM 50 °F, 9 PM 40 °F, Midnight 35 °F, 6 AM 30 °F; the placard 35 psi; the air 14.7 psi; `WARN` = max(75% of the placard,
20) = 26.25 psi (FMVSS No. 138). `tireAt(p0, i)`: Gay-Lussac's law on the absolute pressure from 4 PM to step i, back to gauge:
35 psi gives 35.00, 32.68, 31.75, 31.28, 30.82 (the full tire stays above the line, the lamp unlit); 29 psi gives 29.00, 26.96, 26.14,
25.73, 25.32 (lit from the ring at or below the line). **The threshold fill** (step 02, R1): `thr30` fills at `TIRE.threshold`, the
4 PM gauge reading that reaches `WARN` at 6 AM, computed, never typed: (26.25 + 14.7) psi × 297.04 K ÷ 272.04 K = 44.713 psi absolute,
gauge 30.013 psi. Its trace is 30.01, 27.92, 27.09, 26.67, 26.25 and ends on the warning line; the 4 PM chip reads "gauge: 30.0 psi"
(one decimal), the 6 AM chip "gauge: 26.25 psi" (two decimals on this stage's last step only, the warning point's own precision), and
the lamp is lit (the reading's rule, at or below the warning point). The I-do card and slide 18's notes print the same: 40.95 psi,
44.71 psi, "Gauge: 44.71 − 14.7 = 30.0 psi.", 26.25 psi at dawn. The lamp is the reading's tire-pressure symbol on a fixed dark panel
(`#1d2227`, an `--ink` edge) in both themes: unlit `#8a939b`, lit the reading's amber `#c47a12`.

**The soft bag** (`soft`, slide 16). we10: `combined()` gives 4.00 L × (100.0 ÷ 80.0) × (270.15 K ÷ 300.15 K) = 4.50 L. The bag is a
chip bag lying on its side (brief 01a fix 4): 600 px wide at 4.00 L, 0.74 as tall (444 px), its crimped seals 0.11 of the width (66 px)
with a zigzag edge and three crimp lines; on `move` both sides grow by √1.125 over 1.5 s, so the drawn area is × 1.125 (4.50 ÷ 4.00),
636 × 471 px with 70 px seals. "100.0 kPa" (`--an`) and "27 °C" (`--temp`) stand left of it, "4.00 L" (`--ink`) right, 56 px out at
4.50 L; the chips read "80.0 kPa" and "−3 °C" from the press and "4.50 L" when it stops.

**`facts.js` and the reading.** `facts.js` recomputes every number independently: the kelvins, the baths' `DATA`, the fits and
crossings, the laws' worked examples (27 cases: we2 to we16, u74-r8 and its slips, checkpoint 3's slip, the warm-up), the tire traces,
`WARN` and the threshold, the bag, the heat box's area shares and slowdown, with decimal rounding on printed digits. `chem.js` checks
every printed and drawn number against it (67 lines; the lesson sheet's 71 printed values), then loads `unit7/reading-7-4.html` and runs
the reading's own functions in its page: `U2.bathSim.DATA` equals `facts.js`'s (278.4, 300.0, 327.9, 359.5 mL; 94.0, 101.3, 110.7,
121.4 kPa), and `U2.tireSim.tireAt` for the fills 35, 29 and the threshold 30.013 psi equals it to 1e-9. There was no disagreement.
The bench runs the same `STAGES` table (`facts.js`) through `meta()` that `chem.js` runs on the deck.

## The Unit 7 color code (7.1's; plan section 3)

7.4 uses 7.1's code without a new legend entry: slide 5's legend prints 7.1's four entries word for word ("pressure (P)",
"temperature (T)", "particles (number, speed, energy)", "gas particle (color = which gas)"). Volume is `--ink` with an outlined shape.
The tokens are 7.1's (`--temp` and `--water` lesson tokens and `--e`'s dark rule, copied into `css-74`):

| Token | Light | Dark | 7.4 uses |
|---|---|---|---|
| `--an` (pressure) | `#2b55b8` | `#8fb3ff` | the wall-hit marks and the face marks, a pressure value or unit ("100.0 kPa", "gauge: 35.0 psi"), the sensor's digits, the P plot's rings and title, the tire plot's title, rings, active trace and warning label |
| `--temp` (temperature) | `#b05500` | `#ff9a52` | the temperature chips ("walls: 300 K", "Room · 22 °C", "4 PM · 75 °F", "27 °C"), the T axis titles, the zero labels and the crossing ring |
| `--e` (particles) | `#7a2fc0` | `#cc99ff` | "10 molecules"; the timeline's years on slide 11 (monospace, 7.1's timeline style) |
| `--ink` (volume, labels, outlines) | `#1b302e` | `#e8f0ec` | every cylinder, flask, bottle, bulb, tub, tire and bag outlined 4 px; the volume chips and readout; the V plot's rings; the push arrow and pins; labels |
| `--muted` | `#4b5c57` | `#a9bab3` | label lines, the clock labels, the dashed extrapolations and the dashed warning line, the 35 psi trace once it is the reference, the steam |
| `--water` (a neutral) | `#dbe7ec` | `#27414a` | the baths' and the bowl's water, one tint for every bath (the chip, the ice or the steam names the bath) |
| `--metal`, `--card2` | shared | shared | the steel bulb; the plate, the flask's gas, the balloon, the bag, the rings' fill |
| N₂ (`SP`, the reading's) | `#3050f8` | the same | the heat box's discs, 3 px `--ink` outline |
| lamp | lit `#c47a12`, unlit `#8a939b` on `#1d2227` | the same | the dashboard lamp (norther and tire) |

Chips are a 7% tint of their color over `--card` (`CHIPBG`; 7.1's 12% left `--temp` at 4.3 : 1 in light). The picked option of
Predict now is 7.1's (`css-71`'s, copied): filled solid `--accent` with `--slide` text, its letter badge inverted, the others at 0.4, no
✓ or ✗; graded checks keep the shared green and red style.

Contrast, measured on the final deck in both themes (`workshop/artifacts/02/contrast.txt`, step 02; WCAG; text 4.5 : 1, shapes and
strokes 3 : 1 or an outline that does). Light / dark:
- Text: no item under 4.5 in either theme. The DOM sweep of every frame (1,615 items a theme): lowest 5.07 / 6.96 (slide 5's white "T"
  on its `--temp` badge; slide 24's `--muted` "Review:" line). Canvas labels: lowest the `--temp` chip 4.60 / 6.59; "the norther" on
  the gray sky 7.52 / 5.20; the sensor's `--an` digits 6.17 / 7.92; "steel bulb" on `--water` 11.04 / 9.33. The timeline years `--e`
  7.01 / 7.11; the readings tables 6.43 / 7.70; the answer lines 6.17 / 6.96 or more; picked options: wrong 11.55 / 13.12, right
  11.60 / 12.19, Predict now 8.04 / 8.91.
- Strokes: every `--ink` outline 11.04 / 9.33 or more; rings `--an` 6.17 / 7.92, the zero ring `--temp` 4.60 / 7.87; wall-hit marks
  6.73 / 7.99, the face marks on the plate 6.17 / 7.92; dashed lines `--muted` 7.02 / 8.23; slide 16's strike lines `--bad` 6.11 /
  7.17; the wrong and right option borders 6.11 / 7.17 and 6.17 / 8.60; the lit lamp 4.69 (both); the frost rim on the tire 12.01.
- One token pair is under 4.5: light `--temp` on `--water` 4.02; no `--temp` text is drawn on the water. The shared style's unclicked
  option border (1.56 / 1.67) and the 0.4 dimming are every deck's.

## Animations, stages and the bench

**Motion rules.** Every stage that moves opens at rest on its own frame and moves on the next press. Bench openings (150 ms after the
press from the rest twin; step 02's run): f200 0.29 px, r300 0.40 px, sum 0.42 px (the rule is 3), all moving at 1.1 s and at 3 s;
changes between live stages without a jump (the largest step of a frame in the first 1.5 s against the steady largest before; the
rule is 2): f200 → f300 1.23, f300 → f400 1.01, r300 → r400 0.96. The openings vary a little between runs with the page's timing
(r300 0.63 px in step 01). Every scripted move starts within 0.5 px of the drawn state at 150 ms, has eased ends (under 5% of
its mean speed over the first and last 8%), and is at rest 0.8 s after it ends. No disc leaves its gas space; no label in the gas
space or on a disc; the layout audit's overlap check every 5 s of every run, 0 each time.

**The bench** (`parts/lessons/7-4/gen_scratch.py` → `scratch.html`; `python3 build.py 7 4 --scratch --out <scratch>/scratch74.html`;
never in a repo deck): 36 scratch slides, one per stage in the room the deck gives it, plus `pm35` in its second room (slide 18's
example column). `DECK=<bench> OUT=<folder> node parts/lessons/7-4/scratch-check.js`: 396 assertions, all PASS (step 02, after R1). It
checks every stage's `meta()` against `facts.js`'s `STAGES`, `ARITH`, `CAPTIONS` and `MOVES`, labels 36 px, shapes 60 px, no canvas
text cut, the 12 px panel margin, the layout in its room, both themes' contrast, the reduced-motion snapshots, the push record, and
every live stage for 60 s with motion on (least gap, the gas space, the rms in every 1 s window, the temperature, the marks'
clearances, the piston and arrow on every paint). The bench suite (`suite.py 7 4 --deck <bench> --only walk,back,fonts,layout,zoom
--theme light`) passes walk (36 states), back, fonts, zoom (88 zoomed states) and layout (0 overlaps). The test clock is 7.1's:
`clock.install` then `pauseAt`, so only `runFor` moves time.

**The end-state sheets** (`workshop/artifacts/01/sheets/endstates-reduced-motion-1.jpg` and `-2.jpg`, step 01): the 27 frames where a
picture enters a moving stage, at the end state reduced motion gives. The walk audit waits 1,100 ms after each press, so its contact
sheets catch an ease near its start (slide 6's f300 and f400 look like f200 there); these sheets show where each move ends.

## Readability, checks and answers

**Answer letters** (plan section 5): B, C, A, B, C, A on slides 6, 7, 9, 10, 11, 12 and C, B on slides 16, 17 (never three times in a
row); Predict now C, A, B (Q1 "Heat a gas. What happens to its particles?", Q2 "Compare the same gas at 20 °C and at 10 °C. How much
more average kinetic energy do its particles have at 20 °C?", Q3 "A full tire cools from 75 °F to 30 °F. Does the warning come on?"),
each answer back on slide 23 with "Hands up if you predicted this.". `click` grades the 8 checks and the 3 Predict-now questions (43
assertions). Option layouts: one row on slides 4 (q1, q2), 12 and 23; stacked elsewhere.

**Checks stand alone** (7.1's rule): a check frame shows the check alone; the answer frame marks the right option with its answer line;
the answer's picture comes after it. `chem.js` asserts that no prediction's outcome is on the canvas, in the DOM or in the footer cue
before its frame (11 predictions, the eight checks and the answer pictures: no absolute-zero label before slide 9's answer, no P/T
column before slide 10's, no `low29` before slide 17's).

**The 35-word gate** (at most 35 words of prose visible a frame; no sentence over 14 words; rule, prompt and sample lines at grade 8 or
less): slides 5 (frame 0), 18 (9), 19 (0) and 24 (0) stand at 35. The cuts (reports 01 and 01a, accepted in reviews 01 and 01a; the
meaning and every bank word kept):
- I-can 7.4.1 (slides 5 and 24) without the plan's "a" (36 → 35 words).
- Slide 7's band line shortened ("The same gas at 300 K. The piston is pinned: the box is rigid, fixed in size."); the plan's in the note.
- Slide 13's third rule line as the reading's two sentences ("The pressures must be absolute." "The temperatures must be in
  kelvins."); slide 13 frame 6 hides one caption line when the Finish-it card opens.
- Slide 18: "Fall = 49.7 psi − ____" (the capital, so the audit reads a new sentence); the we-do steps accumulate and the last reads
  "−23 °F: as cold as Texas's record low." (01a fix 3: with "Ask first" kept the frame reached 37 words).
- Slide 19's self-check line is the plan's added sentence only; 7.1's lead-in "tick each criterion;" is in the notes.
- Slides 20 to 23: the self-check cards show a short form of each criterion; the full criteria are in the notes. Slide 23's bank is two
  lines of four; the slide-4 stems are said, not shown.
- Canvas text: 71 distinct texts, the longest 8 words ("free piston, pushed in by the air outside"); the captions' longest sentence 11
  words.

**No forbidden words**: no "STP", "PV = nRT", "mole", "Avogadro", "R =", "effusion", "Graham", "partial pressure", "Dalton's law",
"calorimetry" or "°K" anywhere, and "ideal gas law" only in slide 25's Next line (`chem.js`); no ellipsis; every kelvin without a
degree sign. "Gay-Lussac" never breaks: every on-screen occurrence is in `span.gl` (nowrap; 01a fix 1).

**Zoom.** Every animation host is a zoom unit on every frame that shows it (76 host-frames), with 6.6's crop rule (`fitCrops`, copied
through 7.1); `chem.js` checks every crop against every label's glyphs on every frame. `zoomchecks.js` adds 15 explicit checks to the
audit's 2 (each host's sub-units, the readings table rows, the timeline and review rows, the caption bands of slides 9 and 10 as one
unit each, the rule, routine and check cards). The audit: 651 zoomed states over 179 frames in each theme (re-flow 454, transform 197),
min fill 62% (slide 15's warm-up row), 20 Back tests; the matrix (12 viewport and scale combinations, 225 states each) 2,700 states a
theme, 0 fails (`workshop/artifacts/02/zoom-matrix.txt`). The audit flags clipped text, not text that runs visibly out of a re-flowed
clone: see Known limitations, slide 22.

## Known limitations

(Reviews 01 and 01a; the teacher accepted the deck at the gate with one remark, R1, fixed in step 02; 7.1's limitations also apply.)
- **The heat readouts beside the cylinder** (deviation 1): the chips stand in a column right of the cylinder, not above it; the wide
  slide's room (1440 × 505) holds the label row and the 444 px cylinder only.
- **The plot heights** (deviation 3): the y axes are 473 px (V, P) and 403 px (`three`), not "500 px or more"; the band takes the rest.
- **Slide 18's small tire** (deviation 5): 128 px in the 803 × 565 I-do room, beside its plot; slide 17's is 260 px.
- **One water tint** (deviation 6): every bath is `--water`; the reading's per-bath tints are not drawn, so the `--ink` labels on the
  water keep 4.5 : 1 in every bath.
- **Table rows only as zoom units**: the runtime makes each `tbody tr` of a `.tbl` a unit and has no column unit; plan section 4's
  "each column" needs a runtime change (a shared part).
- **The readout chip inside the tub's zoom on v50 and v80** (slide 8 frames 4 and 5; 01a fix 5): the balloon rises above the chip's
  lower edge there and the tub's crop holds the whole balloon, so the chip lies whole inside it. Nothing is cut; on v22 and v0 the chip
  is 21.5 and 53.5 px clear of the crop.
- **The bench extras run by hand**: the registry's `extras_cfg` names deck ids (`#s06-sim canvas`, `s06-p4`) that the 36-slide bench
  does not have, so the suite's bench `extras` stops on configuration alone (as 7.1's did). Run by hand with
  `{"hash":"#9.0","canvas":"#x09-sim canvas","block":"x10-b12","slides":36}`: PASS. The deck's own `extras` passes.
- **The dark-only suite and xcheck**: xcheck reads `<out>/walk-light.json`, so `suite.py 7 4 --theme dark`
  alone fails xcheck with `ENOENT …/walk-light.json` (7.1's limitation, the suite's). Run dark with `--theme both`, or read xcheck
  from a light run; step 02's dark run passed the other 16 audits (`workshop/artifacts/02/suite-dark.txt`).
- **The species fill and other fills** (reported, carried by an outline; N₂ `#3050f8` on `--card` 5.79 / 2.70, its 3 px `--ink`
  outline 13.92 / 13.46; the dark lamp
  panel on the dark panel 1.04, its 4 px `--ink` edge 14.38; `--metal` on `--water` 3.98 / 4.99, its edge 11.04 / 9.33; the cloud band on
  the gray sky 4.32 / 1.32, its edge and wind lines 7.52 / 5.20; the dark tire on the dark panel 1.24, its edge 14.38; `--water` on
  `--card` 1.26 / 1.44, the tub's edge 13.92 / 13.46).
- **The zoom audit misses text that runs out of a re-flowed clone**: it flags clipped text (hidden overflow, an ellipsis), not text
  that overflows visibly. Step 02 found one case by eye: slide 22's prompt (frames 0 to 4), whose working was joined by `nb_text`'s
  no-break spaces, ran 465 px past the screen at 2.2 ×. The fix is lesson-only: the working sits in `span.eqz` with one plain space
  after its second "×", `nowrap` on the slide and `normal` in `.zflow` (`css.css`), so the slide's lines are unchanged and the zoom
  breaks it. A scratch probe over every zoomed state of both themes (each text element's box against the clone and the screen) found
  no other case: 0 of 651 states in each theme after the fix (5 before, all slide 22; `workshop/artifacts/02/zoom-overflow.txt`). A
  deck whose equations are `nb_text`-joined should check its
  zoomed prompts the same way.
- The walk audit's shots catch eases near their start (above); the settled states are checked by layout (reduced motion), chem, zoom,
  the bench and the end-state sheets.

## For the next work (7.5 and 7.6)

- Slide 25's line: "Next: Lesson 7.5 adds the amount of gas, in the ideal gas law." (the reading's Next, shortened); the three mission
  cards Four baths (4 tasks), Charles and Gay-Lussac (4 cases), A night in a norther (4 tasks).
- **Reuse, by copy, never import.** The tire model (`NIGHT`, `FILL`, `PLACARD`, `PATM`, `WARN`, `TIRE.tireAt`, `TIRE.threshold`, the
  lamp, the `tire` drawing and its plot) and the bath model (`BATHS`, `V0`, `P0`, `T0`, `NV`, `NP`, `BATH.DATA`, `BATH.line`, the tub,
  flask, bulb and sensor) are lesson code in `parts/lessons/7-4/sims.html` with their checks in `facts.js` and `chem.js`. A 7.5 deck
  that adds the amount of gas copies them into its own `sims.html` with `TEMP` and `GAS`, and keeps the reading's numbers (check them
  against `unit7/reading-7-5.html`'s own functions, as `chem.js` does here). The heat box's eased thermostat and free piston are 7.4's;
  `pbox` itself is 7.1's block, the same bytes in both decks.
- **The blueprint's shared lines are in list form for 7.1 and 7.4**: the package line "Teacher deck of 21 slides (26 in Lesson 7.1, 25
  in Lesson 7.4)." and the unit-wide sentence "The three predictions from slide 3 (slide 4 in decks 7.1 and 7.4) are revisited on slide
  19 (slide 24 in deck 7.1, slide 23 in deck 7.4), and the CER exit ticket returns to the driving question." Each rebuilt Unit 7 deck
  adds its own entry to the parentheses; the 7.2 and 7.3 workshops add theirs on their branches, and the merge joins them.
- Unit 7 decks use the `unit6` xcheck form; each 7.x registry entry sets `blueprint.form` `"unit6"`, `section` `l7x`, `next` the next
  section's id.

## Blueprint form

`unit7/blueprint.html`, registry `blueprint.form` `"unit6"` (`{"section": "l74", "next": "l75", "form": "unit6", "teks_rows":
{"C.10(A)": ["7.4.1"], "C.10(B)": ["7.4.1", "7.4.2", "7.4.3"]}}`), as 7.1's. Only numbers changed, eight edits on eight lines (brief 02
item 2; `git diff --numstat` 8 8; LF kept; md5 90f0d02cbf502135a97c9a442f91d49b; `workshop/artifacts/02/blueprint-edits.diff`): in
section `l74` the deck line "Deck: 25 slides. Checkpoint 19 to 22, predictions revisited 23, CER exit ticket 23, self-rating 24." (the
same old line in the other lesson sections stays); the Slides cells of the objectives table (7.4.1 "6, 7"; 7.4.2 "8 to 11"; 7.4.3 "12,
13, 16, 17"; the objective wording stays); the matrix rows "C.10(A) pressure from collisions", its 7.4 entry only ("Deck 7.4, slides 6,
7"), and "C.10(B) temperature" ("Deck 7.4, slides 6 to 13, 16, 17"); the package line and the unit-wide sentence (above). No xcheck
change: the C.10(A) row's 7.4 slides equal 7.4.1's, the C.10(B) row's equal the union of 7.4.1 to 7.4.3, and their objectives cells
("§7.2.1, §7.3.1, §7.4.1" and "§7.4.1 to §7.4.3") name them; slide 24's review lines name the same ranges. The blueprint prints no
check count or period split: xcheck asserts those against the registry and the deck (103 of 103). The dry run for `l74` is the
README's 7.4 example.
