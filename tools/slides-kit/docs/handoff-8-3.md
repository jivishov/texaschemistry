# Unit 8 deck 8.3: handoff

Deck `unit8/slides-8-3.html`, "Saturation and solubility curves", Lesson 8.3, TEKS C.11(B), C.11(C). 26 slides, 174 frames, two periods (slides 1 to 13, 46.0 min; slides 14 to 26, 46.5 min), 11 checks, 7 animations with 46 stages. Built from `workshop/plan/8-3.md` (revision 2) and `workshop/lessons/8-3.md` on deck 8.1's pattern; it adds `--temp`, mg/L in `--e` and seven curve tints to the Unit 8 color code.

**State at the final step (brief 02), 25 December 2026: accepted by the teacher at the gate after fix 01a; rendered in Chromium in both themes, with the zoom matrix; the blueprint lines are in `unit8/blueprint.html` (xcheck 106 of 106, and 8.1's 107 of 107 on the same blueprint). The final suite's tally is in `workshop/reports/02-final-8-3.md`.** Deck md5 27d7f5a58bda9ee656e469aee07c72a5, 308,260 bytes (01's deck was 63c27e0d…, 307,707 bytes; 01a moved slide 15's "crystals" label). The parts are in `parts/lessons/8-3/`, the settings in `registry.json`.

## Slides

| slides | what | animation |
|---|---|---|
| 1 | cover, the driving question | |
| 2 | hook: a full bus at a busy stop (riders change, the number stays) | `bus` |
| 3 | launch: fish at the surface of a stock pond; prediction (60 s); TPWD's sentence; the driving question | `pond` (`calm`, `gulp`) |
| 4 | Predict now: three questions, answered on slide 24 | |
| 5 | targets (two periods), seven words with Spanish cognates, the color legend | |
| 6 | solubility; the balance at the solid's surface | `sat` |
| 7 | one crystal tells unsaturated, saturated and supersaturated apart; the reading's table | `seed` |
| 8 to 12 | solubility curves: rise and flat (KNO₃, NaCl), the odd salts (Na₂SO₄, Ce₂(SO₄)₃), reading a curve both ways, a point below, scaling to 100 g and a point above | `curves` |
| 13 | period 1's summary: below, on and above the curve; the write card (90 s) | `curves` (`sum`) |
| 14 | warm-up (90 s) | |
| 15 | cooling a saturated solution: the mass that crystallizes | `curves` (`cool`) |
| 16 | a hand warmer: supersaturated, crystallizing releases heat, the reset | `warmer` |
| 17 | oxygen in cold and warm water; bubbles in a warming glass | `gas` |
| 18 | a pond's day and night; the Texas criteria | `pond` (`day` to `dawn`) |
| 19 | I do, we do, you do: crystals on cooling (4 min) | `curves` (`ex/ido`, `ex/wedo`) |
| 20 to 26 | routine, three checkpoints, exit ticket (3 min), rating, next | |

Check letters: 6 B, 7 C, 8 A, 9 C, 10 B, 11 A, 12 C, 15 B, 16 A, 17 C, 18 B. Predict now: B, C, A.
Timers: slide 3, 60 s; 13 and 14, 90 s; 19, 4 min; 21 to 23, 30, 60 and 90 s; 24, 3 min.
Objectives: 8.3.1 slides 6, 7, 12; 8.3.2 slides 8 to 12, 15; 8.3.3 slide 16; 8.3.4 slides 17, 18.
Checks beside their graph: slides 8, 10 and 11 keep the graph (`flat/q`, `read/q`, `below`) with the check in a side column (`div.sidecol`), its options stacked. Every other check stands alone on a cover.

## The animations, stage by stage

No stage runs live: every stage is a still picture, and a change of stage is one eased tween of **1,000 ms or less** (`dur` in `sims.html`; with reduced motion the new picture stands at once). What leaves fades out over the first 45% of a tween and what arrives fades in over the last 45%, so a leaving label and an arriving one never meet. A stage that moves opens at rest on its own frame and plays on the next press. Each `meta()` returns the facts that `facts.js` checks (46 stages). The captions are HTML lines in the band under each picture (`p.simcap[data-cap]`), written by the animation.

**`bus`** (slide 2; caption "An everyday model: a full bus at a busy stop.")
- `full` (500 ms): a bus from the side, eight windows, a rider's head (62 px) in each; a stop sign "bus stop" with two people waiting; chip "8 seats, all full".
- `swap` (1,000 ms): the riders at windows 7 and 8 step off, the two waiting step on, their heads in the second tint (`--ride2`); chip "8 riders".
- `again` (1,000 ms): two more swap at windows 5 and 6. No canvas word says the number stays the same (Predict now question 1 follows).

**`pond`** (slides 3 and 18)
- `calm` (500 ms): early sun low on the left, four fish below the surface. Caption "An illustration of a stock pond on a still August morning."
- `gulp` (1,000 ms): the fish rise and crowd the surface, mouths at the air.
- `day` (500 ms): the sun high; plants with small bubbles, "oxygen from plants"; an oxygen bar in `--e`, high, "more" at its top and "less" at its foot, no numbers. Caption on `day` to `dawn`: "A sketch of the daily pattern. It is not measured data."
- `night` (1,000 ms): a moon, no bubbles, "fish, algae and plants still use oxygen"; the bar falls.
- `dawn` (1,000 ms): the sun low again, the bar at its lowest, the fish at the surface.

**`sat`** (slide 6; caption "A model. Real solutions hold far more particles.")
- `one` (500 ms): a large beaker, a bowl of sugar beside it, a spoon over it, 4 particles (`--solute` discs, `--ink` edge).
- `more` (1,000 ms): 12 particles, the new ones from the spoon.
- `limit` (1,000 ms): a heap of solid at the bottom; the particles spread evenly.
- `close/still` (900 ms): the beaker narrows and steps left; a circle shows the solid's surface: a block of squares, nearby particles, counters "left the solid: 0" and "joined the solid: 0".
- `close` (1,000 ms): two squares leave and two particles join at once; counters 2 and 2; chip "dissolved: still 12". The moving four keep an `--accent` edge.

**`seed`** (slide 7)
- `drop` (500 ms): three clear beakers A, B and C, a 60 px crystal on each bottom.
- `A` (1,000 ms): A's crystal shrinks away, "A: it dissolves".
- `B` (700 ms): B's crystal stays, arrows "leave" and "join", "B: no more dissolves overall".
- `C` (1,000 ms): C's crystal grows and crystals spread, "C: it grows. Crystals spread." No beaker is named on the canvas (the check asks).

**`curves`** (slides 8 to 13, 15, 19): one painter, 19 stages, horizontal axis "Temperature (°C)" 0 to 100 in `--temp`, vertical "Solubility (g per 100 g of water)" in `--warm`. Chips: g in `--warm`, °C in `--temp`. Every plotted point is a table point; every chip a table value or a straight-line reading within 0.05 g. A curve new on a stage draws from left to right (1,000 ms); other changes 800 ms.
- `rise/still` (500 ms): the axes, 0 to 250 g, no curve. `rise`: KNO₃ draws; "13.6 g at 0 °C", "242.5 g at 100 °C".
- `flat`: NaCl added, nearly flat; "35.6 g at 0 °C", "39.0 g at 100 °C" (the curves cross near 23 °C, not labeled).
- `flat/q`: dashed guides up from 20 °C and 60 °C, a hollow ring where each guide meets each curve, no numbers (slide 8's check).
- `odd/still` (500 ms): the axes on 0 to 60 g, no curve. `odd`: Na₂SO₄ (rising to the page's peak, 32.4 °C and 50 g, then falling) and Ce₂(SO₄)₃ (0 to 65 °C, falling); "about 50 g at 32.4 °C". Caption "Sodium sulfate: USGS, 1923. Cerium(III) sulfate: data of 1904, 0 to 65 °C."
- `read`: 0 to 80 g, KCl, NaCl and NH₄Cl, KCl highlighted; up from 40 °C to the curve and across, "40.0 g". `readT`: NH₄Cl highlighted; across from 40 g, down to "about 26 °C". `read/q`: the three curves alone (slide 10's check).
- `below`: KNO₃ and NaNO₃; the point 50 g at 40 °C under the KNO₃ curve (62.9 g) and the bracket "12.9 g more", "could dissolve". Slide 11's side check (NaNO₃, 110 g at 60 °C) is read from this graph.
- `above/still`, `above`, `above/two`: 0 to 80 g, KCl; an inset of the mixture (30 g in 50 g of water; on `above`, "30 g in 50 g of water = 60 g per 100 g"), the point "60 g at 50 °C" over the curve's 42.9 g; then two flasks, "solid at the bottom" (about 8.6 g of solid) and "no solid".
- `sum`, `sum/blank`: KNO₃ and three points at 40 °C (20 g, on the curve, 120 g) with the words unsaturated, saturated, supersaturated; then the words gone (the write card fills them).
- `cool/still`, `cool`: KNO₃ and a beaker inset; the point at 60 °C (109.2 g) runs down the curve to 20 °C (31.9 g) over the first 55% of the change, then the bracket "109.2 g − 31.9 g =", "77.3 g crystallizes"; the beaker inset shows the temperature and, on `cool`, its crystals.
- `ex/ido`: NH₄Cl, readings at 80 °C (65.0 g) and 20 °C (37.5 g). `ex/wedo`: KCl, 90 °C (53.8 g) and 10 °C (30.9 g).
- The formulas of one slide's stages are placed once (`GROUPS`), so a formula never moves within a slide.

**`warmer`** (slide 16; caption "The pouch stays sealed. Only the teacher resets it, with tongs.")
- `clear` (500 ms): a sealed pouch (`--solvent`, an `--ink` seam), a metal disc inside, a thermometer chip "room temperature" in `--temp`.
- `flex` (1,000 ms): the disc bends; crystals (`--solute` squares) start on it.
- `spread` (1,000 ms): crystals fill the pouch; "one tested pouch: 51.8 °C after 1 minute".
- `max` (800 ms): "54.8 °C at most, after 8 minutes", "53.3 °C after 60 minutes".
- `reset` (1,000 ms): the pouch in a pot of boiling water, held by tongs; "crystals begin to dissolve above 58 °C", "all dissolved at 79 °C".

**`gas`** (slide 17)
- `curve/still` (500 ms): oxygen axes, 0 to 40 °C and 0 to 16 mg/L (title in `--e`), the 0 °C point alone, "14.62 mg/L at 0 °C".
- `curve` (1,000 ms): the eight points 0 to 35 °C and the line through them, drawn left to right; "7.56 mg/L at 30 °C". Caption "Fresh water in contact with air at sea-level pressure."
- `escape` (900 ms): two panels, cold and warm, O₂ molecules (two O discs, 60 px, symbol on each); one leaves the cold water, three leave the warm. Caption "A model. Real molecules are far smaller and more numerous."
- `glass/cold` (600 ms): a glass of chilled water, "chilled". `glass/warm` (1,000 ms): small bubbles inside the glass, "room temperature"; no word names them (the check asks).

Additions beyond the plan's wording: the bowl of sugar in `sat`; the "60 g at 50 °C" chip in `above`; the stop sign's "bus stop". `flat/q`'s four meeting points are hollow rings (at 20 °C the KNO₃ and NaCl points are 6 px apart).

## What 8.3 adds to the Unit 8 color code

Everything of `handoff-8-1.md`, "The Unit 8 color code", stays. 8.3 declares in `parts/lessons/8-3/css.css` (lines 11 and 12):

| meaning | token | light | dark | always with |
|---|---|---|---|---|
| temperature | `--temp` | #b05500 | #ff9a52 | the unit °C; the temperature axis title |
| concentration: dissolved oxygen | `--e` | #7a2fc0 (shared) | #cc99ff (8.1's dark value) | the unit mg/L; the oxygen axis title; the pond's oxygen bar |
| potassium nitrate curve | `--kno3` | #b8227f | #ff7ac4 | KNO₃ written at the curve |
| sodium nitrate curve | `--nano3` | #6b7500 | #c4cf3c | NaNO₃ |
| potassium chloride curve | `--kcl` | #1f7a3a | #62d384 | KCl |
| sodium chloride curve | `--nacl` | #0d6fa3 | #5cc0f5 | NaCl |
| ammonium chloride curve | `--nh4cl` | #c41f4f | #ff7a9c | NH₄Cl |
| sodium sulfate curve | `--na2so4` | #3f7f00 | #8fd94a | Na₂SO₄ |
| cerium(III) sulfate curve | `--ce` | #9b2a94 | #ee88e6 | Ce₂(SO₄)₃ |

Contrast (light, dark) on `--slide`: `--temp` 4.97, 8.44; `--e` 6.88, 8.08; `--warm` 6.11, 10.01; `--kno3` 5.76, 7.46; `--nano3` 4.94, 10.41; `--kcl` 5.28, 9.43; `--nacl` 5.39, 8.70; `--nh4cl` 5.63, 7.19; `--na2so4` 4.85, 10.29; `--ce` 6.53, 7.85. On `--card` every tint is 3 : 1 or more too (lowest: `--na2so4` 4.94 light, `--nh4cl` 6.33 dark). The table with the nearest code hue of each tint is `workshop/artifacts/01/contrast.txt`, measured again on the final deck in both themes in step 02 (`workshop/artifacts/02/contrast.txt`, every row unchanged; both files stay in the branch history after merge prep removes `workshop/artifacts/`); `chem.js` asserts contrast and a hue 15° or more from `--cat`, `--an`, `--dplus`, `--dminus`, `--temp`, `--warm`, `--e`, `--muted` and `--solute` (closest: `--kcl` and `--muted`, 17° dark).

Rules for 8.4 to 8.6:
- `--warm` and `--temp` are both browns, and `--temp` is 2° (light) to 6° (dark) from `--dplus`: never put a δ mark on a slide that shows `--temp`, and never let a color be the only sign (g, °C and mg/L are always written).
- mg/L is `--e`; from 8.6, M joins it (the Unit 8 row "concentration: mg/L from 8.3, M from 8.6").
- On the cards, number values stay `--ink` (as 8.1); the colors are on the canvas, the axis titles and the legend.
- The slide 5 legend gains badges: `i.i-t` (°C on `--temp`), `i.i-e` (mg/L on `--e`), and a curve swatch with "each salt has its own color and its name".

## Data

`facts.js` copies the lesson sheet's data ("Data the deck may use", from `U2.U8` of `unit8/lesson-8-3.html`): six curves at 0 to 100 °C (KNO₃, NaNO₃, KCl, NaCl, NH₄Cl, sodium acetate), Na₂SO₄ with its peak (32.4 °C, 50 g), Ce₂(SO₄)₃ (0 to 65 °C), sucrose, oxygen in mg/L (0 to 35 °C), the TCEQ criteria, AgriLife's 3 and 2 mg/L, carbon dioxide at 0, 20 and 40 °C, the hand warmer's readings. `chem.js` compares them with the page itself (`U2.U8`, `window.LIVE`: items, worked examples, glossary, anticipation guide, missions) and with the sheet's bold right options. Readings between table points are straight lines (`read()`). Tolerance ±2 g per 100 g (±1 g on `we9`).

Every number on a slide is on a `NUM` line of `facts.js` that recomputes from the data, or is not a quantity (a timer, a step or question number, an objective code, a slide list): `chem.js` fails on any other digit, in the text or a check's feedback.

## Bench and checks

- The bench (`gen_scratch.py` → `scratch.html`, `scratch-check.js`): one scratch slide per stage, in the room the deck gives it: 460 checks PASS; `suite.py 8 3 --deck <scratch> --only walk,layout,contact`: 3 of 3 (49 states, max empty 31%, 0 overlaps, 46 of 46 animations instrumented). Sheets in `workshop/artifacts/01/bench-*.jpg`.
- `chem.js`: 386 checks (69 host-frames, 174 frames): labels 36 px, shapes 60 px, the 12 px margin, a zoom sub-unit, the room, no label reached by a line, every plotted point its table value; the 46 stages' facts where placed and in the plan's order; every moving stage entered from its still; the numbers; predictions before outcomes and no cue naming an outcome; the checks (letters, one right option, feedback, the sheet's right option or a tightening of it); notes, timers, Honors, safety; contrast and hue.
- `zoomchecks.js`: 17 explicit checks on 645 zoom states (69 host-frames, 27 cover frames, 8 lone checks and 3 side checks, caption rows, model captions, the cards and rows of slides 2 to 5, 7, 13, 14, 19, 21 to 26, the sub-units of every animation).

## Blueprint lines this lesson added

In `unit8/blueprint.html` (Unit 6 form; the diff is `workshop/artifacts/02/blueprint-edits.diff` in the branch history), at the final step:
- the Teach line: "Lesson 8.1;" became "Lessons 8.1 and 8.3;" (8.2 and later lessons add themselves at their merges);
- the `l83` objectives table: a `<th style="width:12%">Slides</th>` header cell, and the last cells 8.3.1 "6, 7, 12", 8.3.2 "8 to 12, 15", 8.3.3 "16", 8.3.4 "17, 18";
- the `l83` "Models and missions" card: `<li>Deck: 26 slides. Checkpoint 20 to 23, predictions revisited 24, CER exit ticket 24, self-rating 25.</li>`;
- the matrix: "Deck 8.3, slides 6, 7, 12, 16" (C.11(B) unsaturated, saturated, supersaturated), "Deck 8.3, slides 8 to 12, 15" (C.11(C) solid solubility), "Deck 8.3, slides 17, 18" (C.11(C) gas solubility);
- the note under the matrix: "(Lesson 8.1 so far)" became "(Lessons 8.1 and 8.3 so far)".

The registry's `blueprint` entry: section `l83`, next `l84`, form `unit6`, `teks_rows` C.11(B) 8.3.1 and 8.3.3, C.11(C) 8.3.2 and 8.3.4. xcheck: 106 of 106; 8.1 on the same blueprint: 107 of 107.

## What 8.4 to 8.6 copy from 8.3, and what they replace

- **The `sim83` contract** (`sims.html`, "the wrapper every animation uses"): `sim83(name, stages, params, paint, o)` over `D.canvasSim`; `paint(g, p, I, R, st)` draws a stage in room R, reports primary shapes with `st.add` and returns its zoom sub-units as `[box, label]` pairs; `o.cap`, `o.facts` and `o.scene` give the captions, the `meta()` facts and the scene (a change of scene fades out over the first 45% of the tween and in over the last 45%); `dur` 1,000 ms or less. Copy it whole and rename it (`sim84`…); replace the seven animations and their stages.
- **The graph painter `curves`** (`gplan`, `axes`, `geo`, `obstacles`, `chipsOf`, `names`, `lay`, with the placer): one solubility graph for any set of curves from `CUR`, the table points joined by straight lines (`read`, `tempFor`, `crossing`), chips placed clear of every curve, guide and ring. Keep the painter and the tints' tokens; replace `CV` (the stages: which curves, the y range, the points, rings and guides) and `CUR` if a lesson draws other salts. A curve is only drawn from table data: never smooth it.
- **The curve tints** (`--kno3`, `--nano3`, `--kcl`, `--nacl`, `--nh4cl`, `--na2so4`, `--ce` in `css.css`, both themes): reuse them for the same salts, so a salt keeps its color across the unit. A new salt needs a new tint at 3 : 1 on `--slide` and `--card` in both themes and 15° or more from every code hue; `chem.js` checks this.
- **The crop fix in `fitCrops`** (8.1's function, copied unchanged) **with the chip box marked as a label**: `chipAt` calls `g.mark(x0,y0,x1,y1)` in the dry render, so a crop takes a chip whole or leaves it out (layout lesson 9). Copy `fitCrops`, `enclose`, `apart` and `chipAt` together. 8.1 keeps its own copy without the mark (the teacher's word at the 8.3 gate).
- **The `--temp` caution next to `--dplus`**: `--temp` is 2° (light) to 6° (dark) from `--dplus`, so never show a δ mark on a slide that shows `--temp`, and always write °C beside a temperature (the rules above).
- **The checks**: `facts.js` (`NUM` lines, rounding half up), `chem.js` and `zoomchecks.js` are 8.3's; copy the pattern, replace the data and the assertions.

## Layout lessons of this render

1. **The prose budget (35 words a frame) binds the checks.** Stem and options count together on the question frame, options and the answer line on the answer frame. Seven of 8.3's planned checks ran 36 to 61 words; each was tightened (stems first, then the wrong options to the bank's short forms). Plan a check at 30 words or fewer.
2. **A rAF time can precede `set()`.** The runtime's tween takes `q=(now-t0)/dur` with `now` the frame time, which can be a little earlier than `t0`, so an eased value dips just below its start. A curve drawn "to a share" indexed the point before the first and threw (slide 17's `curve`), and the walk stopped. Clamp any eased share used as an index.
3. **A card with one short line falls under the zoom's 60% fill.** On slide 19 the I do card held only "65.0 g − 37.5 g = 27.5 g" once its question hid (59.8%). The question now stays on the we-do frames: the worked example stays as the model.
4. **A cue must not name an outcome.** The cue shows the next block's `data-label`; labels such as "leave and join", "bubbles", "at dawn" gave away the open prediction. Use neutral labels ("watch the surface", "inside the glass", "the lowest time").
5. **Word banks are fragments.** Each bank word is a `span.term`, so the readability audit reads it as its own unit, not one long "sentence".
6. **Frames auto-hide stale caption rows**: a frame that should keep the first caption row must list it in `show` (slide 16, frames 2 and 3, else 37% empty).
7. **The warm-up fills the slide.** Three two-line questions, the notebook card (three frames and a seven-word bank) and the timer leave no room: the table's cells take 2 px of padding and 6 px of spacing.
8. **Nowrap text at the 2.2 zoom, checked by hand** (brief step 7; the report has the passes): every frame, unzoomed and at each zoom unit after the zoom settles (700 ms; at 150 ms a zoom is still moving and labels read as off the slide). The footer and every re-flowed text (the one-row options of slides 4 and 15, slide 24's rows) stay on screen. On the canvas, a curve name or tick label whose em box touches a crop edge keeps its ink (fitCrops' margin); a scan that tests the recorded em box flags it (15 such flags on slides 8, 10 and 11, each seen whole on its shot), so judge a flag on the screenshot.
9. **A chip's box is a label for the crops.** The dry render recorded a chip's rounded box as a shape and only its text as a label; `fitCrops` never slices a label but may slice a shape, so a sub-unit crop could keep a sliver of a neighbouring chip's border (s10 "40.0 g", s19 "53.8 g"). `chipAt` calls `g.mark(x0,y0,x1,y1)` in the dry render (the painter has none, so nothing is drawn): the crop now takes a chip whole or leaves it out. Copy this with `fitCrops` into 8.4 to 8.6.
10. **A label under a caption, in the same column and ink, reads as one phrase** (review 01: slide 15's "100 g of water" over "crystals" read "100 g of water crystals"): put the label beside what it names, with a short `--ink` leader (fix 01a).
